-- Born to Rally · reto semanal · PostgreSQL / Supabase
-- Pega este archivo en Supabase → SQL Editor → Run, DESPUÉS de supabase.sql y supabase-v3.sql.
-- Qué hace: crea la tabla rally4_weekly (el mejor tiempo de cada jugador en cada semana) y las funciones
-- rally4_week, rally4_challenge, rally4_submit y rally4_top.
-- No borra nada (no hay drop, truncate ni delete) y no cambia las tablas ni las funciones anteriores. Se puede repetir.

create table if not exists public.rally4_weekly (
  week       int         not null,    -- número de semana: cambia los lunes a las 00:00 UTC
  player     uuid        not null references public.rally_players(id) on delete cascade,
  time_ms    int         not null,
  created_at timestamptz not null default now(),
  primary key (week, player)
);
create index if not exists rally4_weekly_rank on public.rally4_weekly (week, time_ms, created_at);

-- Sin políticas: con la clave pública nadie puede tocar la tabla directamente
alter table public.rally4_weekly enable row level security;
revoke all on public.rally4_weekly from public, anon, authenticated;

-- Semana de un momento (la 0 empezó el lunes 29 de diciembre de 1969)
create or replace function public.rally4_week(p_at timestamptz) returns int
language sql immutable set search_path = public as $$
  select floor((extract(epoch from p_at) / 86400 + 3) / 7)::int $$;

-- Tramo, coche y clima de una semana. TIENE QUE SER IGUAL que retoDe() del juego (lo comprueba test/reto.test.js).
create or replace function public.rally4_challenge(p_week int, out stage text, out car text, out wet boolean, out cond text)
language plpgsql immutable set search_path = public as $$
declare sea text;
begin
  stage := (array['bosque','suecia','portugal','asfalto','finlandia','desierto','montecarlo','vallserena','colinas','nieve','riudecanyes'])[p_week % 11 + 1];
  car   := (array['r2','r1','lino'])[p_week % 3 + 1];
  sea   := (array['verano','otono','invierno','primavera'])[p_week % 4 + 1];
  wet   := p_week % 7 in (2, 5);
  cond  := case when p_week % 5 = 3 then 'noche' else 'dia' end || case when wet then '-lluvia' else '' end
        || case when stage in ('nieve', 'montecarlo', 'suecia') or sea = 'verano' then '' else '-' || sea end;
end $$;

-- Guarda una pasada del reto. rally3_submit la valida entera (parciales, tiempo mínimo, nombre y ritmo) y la guarda
-- también en la tabla normal de ese tramo; aquí solo se añade la semana. La semana la decide el servidor: se acepta la
-- actual y, durante dos horas, la que acaba de terminar (para quien empezó a correr antes del cambio).
-- Devuelve {week, rank, total, best_ms, improved, name} o {error: week|board|time|cond|name|cp|rate}.
create or replace function public.rally4_submit(p_player uuid, p_name text, p_week int, p_time_ms int, p_cp int[]) returns json
language plpgsql security definer set search_path = public as $$
declare
  c record;
  r json;
  best int;
  improved boolean := false;
  rk int;
  tot int;
begin
  if p_week is null or p_week > public.rally4_week(now()) or p_week < public.rally4_week(now() - interval '2 hours') then
    return json_build_object('error', 'week'); end if;
  select * into c from public.rally4_challenge(p_week);
  r := public.rally3_submit(p_player, p_name, c.stage, c.car, c.wet, p_time_ms, c.cond, p_cp);
  if r->>'error' is not null then return r; end if;

  select s.time_ms into best from public.rally4_weekly s where s.week = p_week and s.player = p_player;
  if best is null or p_time_ms < best then
    insert into public.rally4_weekly (week, player, time_ms) values (p_week, p_player, p_time_ms)
      on conflict (week, player) do update set time_ms = excluded.time_ms, created_at = now();
    best := p_time_ms; improved := true;
  end if;
  select count(*) + 1 into rk from public.rally4_weekly s
    where s.week = p_week and (s.time_ms < best or (s.time_ms = best and s.created_at <
      (select s2.created_at from public.rally4_weekly s2 where s2.week = p_week and s2.player = p_player)));
  select count(*) into tot from public.rally4_weekly s where s.week = p_week;
  return json_build_object('week', p_week, 'rank', rk, 'total', tot, 'best_ms', best, 'improved', improved, 'name', r->>'name');
end $$;

-- Los mejores de una semana y la posición del jugador (sin exponer los id de los demás)
create or replace function public.rally4_top(p_week int, p_player uuid, p_limit int default 10) returns json
language sql stable security definer set search_path = public as $$
  with r as (
    select row_number() over (order by s.time_ms, s.created_at) as rank, p.name, s.time_ms, s.player = p_player as me
    from public.rally4_weekly s join public.rally_players p on p.id = s.player where s.week = p_week)
  select json_build_object(
    'top',   coalesce((select json_agg(json_build_object('rank', rank, 'name', name, 'time_ms', time_ms, 'me', me) order by rank)
                       from r where rank <= least(greatest(coalesce(p_limit, 10), 1), 50)), '[]'::json),
    'me',    (select json_build_object('rank', rank, 'name', name, 'time_ms', time_ms, 'me', true) from r where me),
    'total', (select count(*) from r));
$$;

revoke all on function public.rally4_week(timestamptz) from public, anon, authenticated;
revoke all on function public.rally4_challenge(int) from public, anon, authenticated;
revoke all on function public.rally4_submit(uuid, text, int, int, int[]) from public, anon, authenticated;
revoke all on function public.rally4_top(int, uuid, int) from public, anon, authenticated;
grant execute on function public.rally4_submit(uuid, text, int, int, int[]) to anon, authenticated;
grant execute on function public.rally4_top(int, uuid, int) to anon, authenticated;
