-- Born to Rally · temporada con Harjuvaara, Bosque de pinos y Colinas del norte rehechos · PostgreSQL / Supabase
-- Pega este archivo en Supabase → SQL Editor → Run. Sólo necesita que supabase.sql ya esté aplicado (lo está si la
-- clasificación funcionaba). No hace falta aplicar antes ninguno de los otros (v3, v4-reto, v5).
-- Qué hace: crea las tablas rally6_boards, rally6_scores y rally6_weekly y las funciones rally6_…
-- No borra nada (no hay drop, truncate ni delete) y no cambia las tablas ni las funciones que ya existen.
-- Se puede repetir sin perder tiempos: todo usa "if not exists", "or replace" u "on conflict".
-- Los tiempos de antes se quedan guardados en sus tablas; no se copian porque el ritmo del juego cambió.
-- Este archivo lo escribe ranking/generar-v6.js: para cambiar los límites, no lo edites a mano.

create table if not exists public.rally6_boards (
  stage    text    not null,          -- tramo de ida ('bosque', ...) o 'rally' (el rally clásico de 5 tramos)
  car      text    not null,
  wet      boolean not null,          -- false = seco, true = mojado (lluvia o nieve cayendo)
  min_ms   int     not null,          -- tiempo mínimo creíble
  cp_count int,                       -- puntos de control de 40 m (null en 'rally')
  first_ms int,                       -- primer punto de control, desde parado
  seg_ms   int,                       -- 40 m más rápidos
  win_ms   int,                       -- 400 m más rápidos
  primary key (stage, car, wet)
);

-- Medidos con el piloto automático (test/medir-limites.js): mejor tiempo × 0,72; salida × 0,70; 40 m × 0,60; 400 m × 0,65
insert into public.rally6_boards (stage, car, wet, min_ms, cp_count, first_ms, seg_ms, win_ms) values
--FILAS--
on conflict (stage, car, wet) do update set
  min_ms = excluded.min_ms, cp_count = excluded.cp_count, first_ms = excluded.first_ms,
  seg_ms = excluded.seg_ms, win_ms = excluded.win_ms;

create table if not exists public.rally6_scores (
  stage      text        not null,
  car        text        not null,
  wet        boolean     not null,
  player     uuid        not null references public.rally_players(id) on delete cascade,
  time_ms    int         not null,
  cond       text        not null,
  created_at timestamptz not null default now(),
  primary key (stage, car, wet, player),
  foreign key (stage, car, wet) references public.rally6_boards (stage, car, wet)
);
create index if not exists rally6_scores_rank on public.rally6_scores (stage, wet, time_ms, created_at);

create table if not exists public.rally6_weekly (
  week       int         not null,    -- número de semana: cambia los lunes a las 00:00 UTC
  player     uuid        not null references public.rally_players(id) on delete cascade,
  time_ms    int         not null,
  created_at timestamptz not null default now(),
  primary key (week, player)
);
create index if not exists rally6_weekly_rank on public.rally6_weekly (week, time_ms, created_at);

-- Sin políticas: con la clave pública nadie puede tocar las tablas directamente
alter table public.rally6_boards enable row level security;
alter table public.rally6_scores enable row level security;
alter table public.rally6_weekly enable row level security;
revoke all on public.rally6_boards, public.rally6_scores, public.rally6_weekly from public, anon, authenticated;

-- Valida un envío y guarda el mejor tiempo del jugador en ese tramo, carro y clima.
-- Devuelve {rank, total, best_ms, improved, name, ahead, passed} o {error: board|time|cond|name|cp|rate}.
-- ahead: el que va justo delante {name, gap_ms}; passed: a cuántos rebasa esta pasada y el más rápido de ellos {name, n}
create or replace function public.rally6_submit(
  p_player uuid, p_name text, p_stage text, p_car text, p_wet boolean, p_time_ms int, p_cond text, p_cp int[]
) returns json
language plpgsql security definer set search_path = public as $$
declare
  b public.rally6_boards;
  pl public.rally_players;
  es_rally boolean := p_stage = 'rally';
  n text; k int; m int; d int; suma int := 0; lim int;
  dmax int := 0; dmin int := 2147483647;
  improved boolean := false; best int; antes int; rk int; tot int; ahead json; passed json;
begin
  -- 1. Tabla (tramo, carro y clima)
  select * into b from public.rally6_boards where stage = p_stage and car = p_car and wet = p_wet;
  if not found then return json_build_object('error', 'board'); end if;

  -- 2. Tiempo total
  if p_player is null or p_time_ms is null or p_time_ms < b.min_ms or p_time_ms > 3600000 then
    return json_build_object('error', 'time'); end if;

  -- 3. Condición: texto limpio, sin tramos de regreso y de acuerdo con el clima ('noche-lluvia-otono'; en el rally, 'otono:nr')
  if p_cond is null or p_cond !~ '^[a-z0-9:\-]{1,40}$' or p_cond like '%regreso%' then
    return json_build_object('error', 'cond'); end if;
  if (case when es_rally then split_part(p_cond, ':', 2) like '%r%' else p_cond like '%lluvia%' end) <> p_wet then
    return json_build_object('error', 'cond'); end if;

  -- 4. Nombre
  n := public.rally_clean_name(p_name);
  if n is null then return json_build_object('error', 'name'); end if;

  -- 5. Parciales
  if p_cp is null or coalesce(array_ndims(p_cp), 0) <> 1 or coalesce(array_lower(p_cp, 1), 0) <> 1
     or array_position(p_cp, null) is not null then return json_build_object('error', 'cp'); end if;
  m := cardinality(p_cp);
  if es_rally then
    -- los cinco tramos, cada uno creíble con ese carro y ese clima, y que sumen el total
    if m <> 5 then return json_build_object('error', 'cp'); end if;
    for k in 1 .. 5 loop
      select x.min_ms into lim from public.rally6_boards x
        where x.stage = (array['bosque','nieve','asfalto','desierto','colinas'])[k] and x.car = p_car and x.wet = p_wet;
      if lim is null or p_cp[k] < lim or p_cp[k] > 3600000 then return json_build_object('error', 'cp'); end if;
      suma := suma + p_cp[k];
    end loop;
    if abs(suma - p_time_ms) > 10 then return json_build_object('error', 'cp'); end if;
  else
    -- un tiempo acumulado cada 40 m, en orden y a velocidad posible
    if m < 2 or abs(m - b.cp_count) > 1 or p_cp[1] < b.first_ms or p_cp[m] > p_time_ms then
      return json_build_object('error', 'cp'); end if;
    for k in 2 .. m loop
      if p_cp[k] <= p_cp[k - 1] then return json_build_object('error', 'cp'); end if;
      d := p_cp[k] - p_cp[k - 1];
      if d < b.seg_ms then return json_build_object('error', 'cp'); end if;
      dmax := greatest(dmax, d); dmin := least(dmin, d);
      if k > 10 and p_cp[k] - p_cp[k - 10] < b.win_ms then return json_build_object('error', 'cp'); end if;
    end loop;
    -- un carro de verdad acelera y frena: los parciales no pueden ser todos iguales
    if dmax - dmin < 150 then return json_build_object('error', 'cp'); end if;
  end if;

  -- 6. Ritmo: nadie termina dos tramos (o dos rallies) en menos tiempo del que dura uno.
  --    El último tramo y el total del rally llegan a la vez, por eso llevan relojes distintos
  insert into public.rally_players (id, name) values (p_player, n) on conflict (id) do nothing;
  select * into pl from public.rally_players where id = p_player for update;
  if not es_rally and pl.last_stage_at > now() - make_interval(secs => 40) then return json_build_object('error', 'rate'); end if;
  if es_rally and pl.last_rally_at > now() - make_interval(secs => b.min_ms / 1000 * 0.9) then return json_build_object('error', 'rate'); end if;
  update public.rally_players set name = n,
    last_stage_at = case when es_rally then last_stage_at else now() end,
    last_rally_at = case when es_rally then now() else last_rally_at end
    where id = p_player;

  -- 7. Sólo se guarda el mejor tiempo del jugador en cada tramo, carro y clima
  select s.time_ms into best from public.rally6_scores s
    where s.stage = p_stage and s.car = p_car and s.wet = p_wet and s.player = p_player;
  antes := best;
  if best is null or p_time_ms < best then
    insert into public.rally6_scores (stage, car, wet, player, time_ms, cond)
      values (p_stage, p_car, p_wet, p_player, p_time_ms, p_cond)
      on conflict (stage, car, wet, player) do update
        set time_ms = excluded.time_ms, cond = excluded.cond, created_at = now();
    best := p_time_ms; improved := true;
  end if;

  -- Posición con ese carro: en un empate va primero el que llegó antes
  select count(*) + 1 into rk from public.rally6_scores s
    where s.stage = p_stage and s.car = p_car and s.wet = p_wet
      and (s.time_ms < best or (s.time_ms = best and s.created_at <
        (select s2.created_at from public.rally6_scores s2
          where s2.stage = p_stage and s2.car = p_car and s2.wet = p_wet and s2.player = p_player)));
  select count(*) into tot from public.rally6_scores s where s.stage = p_stage and s.car = p_car and s.wet = p_wet;
  -- El que va justo delante y, si mejoró, a quién acaba de rebasar
  select json_build_object('name', p.name, 'gap_ms', best - s.time_ms) into ahead
    from public.rally6_scores s join public.rally_players p on p.id = s.player
    where s.stage = p_stage and s.car = p_car and s.wet = p_wet and s.player <> p_player and s.time_ms < best
    order by s.time_ms desc, s.created_at desc limit 1;
  if improved then
    select json_build_object('n', count(*), 'name', (array_agg(q.name order by q.time_ms, q.created_at))[1]) into passed from (
      select p.name, s.time_ms, s.created_at from public.rally6_scores s join public.rally_players p on p.id = s.player
      where s.stage = p_stage and s.car = p_car and s.wet = p_wet and s.player <> p_player
        and s.time_ms > best and (antes is null or s.time_ms <= antes)) q;
  end if;
  return json_build_object('rank', rk, 'total', tot, 'best_ms', best, 'improved', improved, 'name', n, 'ahead', ahead, 'passed', passed);
end $$;

-- Los mejores de un tramo y clima con los carros de la lista (uno, los de una categoría o null = todos) y la posición
-- del jugador. Cada piloto sale una vez, con su mejor carro. No enseña los id de los demás
create or replace function public.rally6_top(p_stage text, p_cars text[], p_wet boolean, p_player uuid, p_limit int default 10)
returns json
language sql stable security definer set search_path = public as $$
  with b as (
    select distinct on (s.player) s.player, s.car, s.time_ms, s.cond, s.created_at
    from public.rally6_scores s
    where s.stage = p_stage and s.wet = p_wet and (p_cars is null or s.car = any(p_cars))
    order by s.player, s.time_ms, s.created_at),
  r as (
    select row_number() over (order by b.time_ms, b.created_at) as rank, p.name, b.time_ms, b.car, b.cond,
           coalesce(b.player = p_player, false) as me
    from b join public.rally_players p on p.id = b.player)
  select json_build_object(
    'top',   coalesce((select json_agg(json_build_object('rank', rank, 'name', name, 'time_ms', time_ms, 'car', car, 'cond', cond, 'me', me) order by rank)
                       from r where rank <= least(greatest(coalesce(p_limit, 10), 1), 50)), '[]'::json),
    'me',    (select json_build_object('rank', rank, 'name', name, 'time_ms', time_ms, 'car', car, 'cond', cond, 'me', true) from r where me),
    'total', (select count(*) from r));
$$;

-- ===== Reto semanal =====
-- Semana de un momento (la 0 empezó el lunes 29 de diciembre de 1969)
create or replace function public.rally6_week(p_at timestamptz) returns int
language sql immutable set search_path = public as $$
  select floor((extract(epoch from p_at) / 86400 + 3) / 7)::int $$;

-- Tramo, carro y clima de una semana. TIENE QUE SER IGUAL que retoDe() del juego (lo comprueba test/sql-v6.test.sh).
create or replace function public.rally6_challenge(p_week int, out stage text, out car text, out wet boolean, out cond text)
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

-- Guarda una pasada del reto. rally6_submit la valida entera y la guarda también en la tabla normal del tramo. La semana la
-- decide el servidor: acepta la actual y, durante dos horas, la que acaba de terminar.
-- Devuelve {week, rank, total, best_ms, improved, name} o {error: week|board|time|cond|name|cp|rate}.
create or replace function public.rally6_week_submit(p_player uuid, p_name text, p_week int, p_time_ms int, p_cp int[]) returns json
language plpgsql security definer set search_path = public as $$
declare c record; r json; best int; improved boolean := false; rk int; tot int;
begin
  if p_week is null or p_week > public.rally6_week(now()) or p_week < public.rally6_week(now() - interval '2 hours') then
    return json_build_object('error', 'week'); end if;
  select * into c from public.rally6_challenge(p_week);
  r := public.rally6_submit(p_player, p_name, c.stage, c.car, c.wet, p_time_ms, c.cond, p_cp);
  if r->>'error' is not null then return r; end if;
  select s.time_ms into best from public.rally6_weekly s where s.week = p_week and s.player = p_player;
  if best is null or p_time_ms < best then
    insert into public.rally6_weekly (week, player, time_ms) values (p_week, p_player, p_time_ms)
      on conflict (week, player) do update set time_ms = excluded.time_ms, created_at = now();
    best := p_time_ms; improved := true;
  end if;
  select count(*) + 1 into rk from public.rally6_weekly s
    where s.week = p_week and (s.time_ms < best or (s.time_ms = best and s.created_at <
      (select s2.created_at from public.rally6_weekly s2 where s2.week = p_week and s2.player = p_player)));
  select count(*) into tot from public.rally6_weekly s where s.week = p_week;
  return json_build_object('week', p_week, 'rank', rk, 'total', tot, 'best_ms', best, 'improved', improved, 'name', r->>'name');
end $$;

create or replace function public.rally6_week_top(p_week int, p_player uuid, p_limit int default 10) returns json
language sql stable security definer set search_path = public as $$
  with r as (
    select row_number() over (order by s.time_ms, s.created_at) as rank, p.name, s.time_ms, coalesce(s.player = p_player, false) as me
    from public.rally6_weekly s join public.rally_players p on p.id = s.player where s.week = p_week)
  select json_build_object(
    'top',   coalesce((select json_agg(json_build_object('rank', rank, 'name', name, 'time_ms', time_ms, 'me', me) order by rank)
                       from r where rank <= least(greatest(coalesce(p_limit, 10), 1), 50)), '[]'::json),
    'me',    (select json_build_object('rank', rank, 'name', name, 'time_ms', time_ms, 'me', true) from r where me),
    'total', (select count(*) from r));
$$;

-- El juego sólo puede llamar a estas cuatro
revoke all on function public.rally6_submit(uuid, text, text, text, boolean, int, text, int[]) from public, anon, authenticated;
revoke all on function public.rally6_top(text, text[], boolean, uuid, int) from public, anon, authenticated;
revoke all on function public.rally6_week(timestamptz) from public, anon, authenticated;
revoke all on function public.rally6_challenge(int) from public, anon, authenticated;
revoke all on function public.rally6_week_submit(uuid, text, int, int, int[]) from public, anon, authenticated;
revoke all on function public.rally6_week_top(int, uuid, int) from public, anon, authenticated;
grant execute on function public.rally6_submit(uuid, text, text, text, boolean, int, text, int[]) to anon, authenticated;
grant execute on function public.rally6_top(text, text[], boolean, uuid, int) to anon, authenticated;
grant execute on function public.rally6_week_submit(uuid, text, int, int, int[]) to anon, authenticated;
grant execute on function public.rally6_week_top(int, uuid, int) to anon, authenticated;
