-- Born to Rally · repetición del ganador del reto semanal · PostgreSQL / Supabase
-- Pega este archivo en Supabase → SQL Editor → Run. Necesita supabase-v7.sql (y los demás) ya aplicados.
-- Qué hace: guarda UNA sola repetición por semana, la de quien va primero. Si alguien lo rebasa, la nueva la reemplaza;
-- al terminar el reto, la que queda es la del ganador. Sólo se conservan la semana en curso y la anterior: lo más viejo se borra solo.
-- No toca tiempos, tablas ni límites de los que ya había. Se puede repetir sin problema.

create table if not exists public.rally11_replay (
  week       int primary key,
  player     uuid not null references public.rally_players (id) on delete cascade,
  time_ms    int not null,
  data       text not null check (length(data) between 200 and 400000),
  created_at timestamptz not null default now()
);
alter table public.rally11_replay enable row level security;
revoke all on public.rally11_replay from public, anon, authenticated;

-- Quién va primero en una semana, con el mismo orden que la tabla del reto. Interna
create or replace function public.rally11_first(p_week int, out player uuid, out name text, out time_ms int)
language sql stable security definer set search_path = public as $$
  select s.player, p.name, s.time_ms from public.rally6_weekly s join public.rally_players p on p.id = s.player
  where s.week = public.rally7_week_key(p_week) order by s.time_ms, s.created_at limit 1 $$;

-- La manda el juego de quien acaba de ponerse primero. Sólo entra si su tiempo es, de verdad, el primero de la tabla
create or replace function public.rally11_put(p_player uuid, p_week int, p_time_ms int, p_data text) returns json
language plpgsql security definer set search_path = public as $$
declare f record;
begin
  if p_player is null or p_time_ms is null or p_week is null or p_week > public.rally6_week(now()) or p_week < public.rally6_week(now() - interval '2 hours') then
    return json_build_object('error', 'week'); end if;
  if p_data is null or length(p_data) not between 200 and 400000 or p_data !~ '^[zr][A-Za-z0-9+/]+=*$' then
    return json_build_object('error', 'data'); end if;
  perform pg_advisory_xact_lock(1100000000 + p_week);
  select * into f from public.rally11_first(p_week);
  if f.player is distinct from p_player or f.time_ms is distinct from p_time_ms then return json_build_object('error', 'first'); end if;
  insert into public.rally11_replay (week, player, time_ms, data) values (p_week, p_player, p_time_ms, p_data)
    on conflict (week) do update set player = excluded.player, time_ms = excluded.time_ms, data = excluded.data, created_at = now();
  delete from public.rally11_replay where week < p_week - 1;
  return json_build_object('ok', true);
end $$;

-- La del ganador, sólo cuando el reto ya terminó (dos horas después, que es lo que se espera a los tiempos rezagados).
-- 'data' va vacía si el ganador corrió con una versión del juego que todavía no mandaba la repetición
create or replace function public.rally11_get(p_week int) returns json
language plpgsql stable security definer set search_path = public as $$
declare f record; d text;
begin
  if p_week is null or p_week >= public.rally6_week(now() - interval '2 hours') then return json_build_object('error', 'open'); end if;
  select * into f from public.rally11_first(p_week);
  if f.player is null then return json_build_object('error', 'empty'); end if;
  select r.data into d from public.rally11_replay r where r.week = p_week and r.player = f.player and r.time_ms = f.time_ms;
  return json_build_object('name', f.name, 'time_ms', f.time_ms, 'data', d);
end $$;

-- Permisos: con la clave pública sólo se pueden llamar las dos funciones del juego
revoke all on function public.rally11_first(int) from public, anon, authenticated;
revoke all on function public.rally11_put(uuid, int, int, text) from public, anon, authenticated;
revoke all on function public.rally11_get(int) from public, anon, authenticated;
grant execute on function public.rally11_put(uuid, int, int, text) to anon, authenticated;
grant execute on function public.rally11_get(int) to anon, authenticated;
