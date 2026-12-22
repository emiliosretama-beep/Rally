-- Born to Rally · clasificación justa (etapa 3) · PostgreSQL / Supabase
-- Pega este archivo en Supabase → SQL Editor → Run, DESPUÉS de haber ejecutado supabase.sql.
-- Qué hace: crea las tablas rally3_boards (límites de cada tramo, por coche y clima) y rally3_scores
-- (el mejor tiempo de cada jugador en cada tramo), y las funciones rally3_submit y rally3_top.
-- No borra nada: no hay drop, truncate ni delete, y no cambia las tablas ni las funciones de supabase.sql.
-- Se puede repetir sin perder datos: todo usa "if not exists", "or replace" o "on conflict".
-- Las tablas y funciones viejas siguen igual; solo se añade la clasificación nueva.

create table if not exists public.rally3_boards (
  stage    text    not null,          -- tramo ('bosque', 'nieve', ...), sentido de ida
  car      text    not null check (car in ('r1', 'r2', 'lino')),
  wet      boolean not null,          -- false = seco, true = mojado
  min_ms   int     not null,          -- tiempo mínimo creíble
  cp_count int     not null,          -- puntos de control de 40 m
  first_ms int     not null,          -- mínimo del primer parcial
  seg_ms   int     not null,          -- mínimo de cada parcial (diferencia entre dos puntos)
  win_ms   int     not null,          -- mínimo de cada ventana de 10 parciales
  primary key (stage, car, wet)
);

-- Valores medidos con el piloto automático del juego (test/medir-limites.js → test/limites.json): cada coche
-- por separado, en todas las estaciones, de día y de noche, y se toma lo más rápido. Cálculo: min_ms = mejor tiempo × 0,72 redondeado a 100 ms; first_ms = primer
-- parcial × 0,7; seg_ms = max(600, parcial más rápido × 0,6); win_ms = ventana de 10 parciales (400 m) más rápida × 0,65. Todo en ms enteros.
-- Columnas: stage, car, wet, min_ms, cp_count, first_ms, seg_ms, win_ms.
insert into public.rally3_boards (stage, car, wet, min_ms, cp_count, first_ms, seg_ms, win_ms) values
  ('bosque', 'r1', false, 62600, 48, 1708, 765, 10511),  -- best 86.95 s, primer parcial 2.44 s, parcial más rápido 1.275 s, ventana 16.17 s
  ('bosque', 'r1', true, 69800, 48, 1834, 800, 11466),  -- best 96.98 s, primer parcial 2.62 s, parcial más rápido 1.333 s, ventana 17.64 s
  ('bosque', 'r2', false, 67800, 48, 1918, 860, 11440),  -- best 94.2 s, primer parcial 2.74 s, parcial más rápido 1.433 s, ventana 17.6 s
  ('bosque', 'r2', true, 75700, 48, 2030, 895, 12487),  -- best 105.19 s, primer parcial 2.9 s, parcial más rápido 1.492 s, ventana 19.21 s
  ('bosque', 'lino', false, 73900, 48, 2275, 945, 12402),  -- best 102.59 s, primer parcial 3.25 s, parcial más rápido 1.575 s, ventana 19.08 s
  ('bosque', 'lino', true, 83800, 48, 2464, 980, 13585),  -- best 116.32 s, primer parcial 3.52 s, parcial más rápido 1.633 s, ventana 20.9 s
  ('nieve', 'r1', false, 69800, 50, 1827, 795, 11167),  -- best 96.88 s, primer parcial 2.61 s, parcial más rápido 1.325 s, ventana 17.18 s
  ('nieve', 'r1', true, 72100, 50, 1862, 805, 11492),  -- best 100.08 s, primer parcial 2.66 s, parcial más rápido 1.342 s, ventana 17.68 s
  ('nieve', 'r2', false, 75600, 50, 2044, 880, 12097),  -- best 105.03 s, primer parcial 2.92 s, parcial más rápido 1.467 s, ventana 18.61 s
  ('nieve', 'r2', true, 78200, 50, 2079, 890, 12474),  -- best 108.65 s, primer parcial 2.97 s, parcial más rápido 1.483 s, ventana 19.19 s
  ('nieve', 'lino', false, 83600, 50, 2506, 975, 13169),  -- best 116.11 s, primer parcial 3.58 s, parcial más rápido 1.625 s, ventana 20.26 s
  ('nieve', 'lino', true, 86800, 50, 2569, 980, 13559),  -- best 120.49 s, primer parcial 3.67 s, parcial más rápido 1.633 s, ventana 20.86 s
  ('asfalto', 'r1', false, 67200, 53, 1561, 750, 10290),  -- best 93.35 s, primer parcial 2.23 s, parcial más rápido 1.25 s, ventana 15.83 s
  ('asfalto', 'r1', true, 73700, 53, 1750, 820, 11297),  -- best 102.32 s, primer parcial 2.5 s, parcial más rápido 1.367 s, ventana 17.38 s
  ('asfalto', 'r2', false, 72900, 53, 1764, 820, 11180),  -- best 101.27 s, primer parcial 2.52 s, parcial más rápido 1.367 s, ventana 17.2 s
  ('asfalto', 'r2', true, 80300, 53, 1946, 895, 12233),  -- best 111.49 s, primer parcial 2.78 s, parcial más rápido 1.492 s, ventana 18.82 s
  ('asfalto', 'lino', false, 79300, 53, 2107, 895, 12175),  -- best 110.19 s, primer parcial 3.01 s, parcial más rápido 1.492 s, ventana 18.73 s
  ('asfalto', 'lino', true, 88800, 53, 2394, 975, 13429),  -- best 123.33 s, primer parcial 3.42 s, parcial más rápido 1.625 s, ventana 20.66 s
  ('desierto', 'r1', false, 75100, 58, 1764, 735, 10654),  -- best 104.32 s, primer parcial 2.52 s, parcial más rápido 1.225 s, ventana 16.39 s
  ('desierto', 'r1', true, 79600, 58, 1834, 745, 11258),  -- best 110.61 s, primer parcial 2.62 s, parcial más rápido 1.242 s, ventana 17.32 s
  ('desierto', 'r2', false, 81700, 58, 1967, 820, 11590),  -- best 113.49 s, primer parcial 2.81 s, parcial más rápido 1.367 s, ventana 17.83 s
  ('desierto', 'r2', true, 86600, 58, 2044, 835, 12240),  -- best 120.23 s, primer parcial 2.92 s, parcial más rápido 1.392 s, ventana 18.83 s
  ('desierto', 'lino', false, 90800, 58, 2401, 905, 12558),  -- best 126.16 s, primer parcial 3.43 s, parcial más rápido 1.508 s, ventana 19.32 s
  ('desierto', 'lino', true, 96900, 58, 2534, 920, 13533),  -- best 134.54 s, primer parcial 3.62 s, parcial más rápido 1.533 s, ventana 20.82 s
  ('colinas', 'r1', false, 62600, 52, 1638, 675, 10095),  -- best 86.96 s, primer parcial 2.34 s, parcial más rápido 1.125 s, ventana 15.53 s
  ('colinas', 'r1', true, 70200, 52, 1736, 735, 11147),  -- best 97.52 s, primer parcial 2.48 s, parcial más rápido 1.225 s, ventana 17.15 s
  ('colinas', 'r2', false, 68200, 52, 1848, 750, 10998),  -- best 94.68 s, primer parcial 2.64 s, parcial más rápido 1.25 s, ventana 16.92 s
  ('colinas', 'r2', true, 76300, 52, 1939, 805, 12149),  -- best 105.98 s, primer parcial 2.77 s, parcial más rápido 1.342 s, ventana 18.69 s
  ('colinas', 'lino', false, 74900, 52, 2226, 830, 11928),  -- best 104.04 s, primer parcial 3.18 s, parcial más rápido 1.383 s, ventana 18.35 s
  ('colinas', 'lino', true, 85100, 52, 2422, 880, 13410),  -- best 118.19 s, primer parcial 3.46 s, parcial más rápido 1.467 s, ventana 20.63 s
  ('riudecanyes', 'r1', false, 57300, 52, 1554, 650, 8801),  -- best 79.57 s, primer parcial 2.22 s, parcial más rápido 1.083 s, ventana 13.54 s
  ('riudecanyes', 'r1', true, 71700, 52, 1778, 715, 10348),  -- best 99.63 s, primer parcial 2.54 s, parcial más rápido 1.192 s, ventana 15.92 s
  ('riudecanyes', 'r2', false, 62300, 52, 1764, 730, 9555),  -- best 86.5 s, primer parcial 2.52 s, parcial más rápido 1.217 s, ventana 14.7 s
  ('riudecanyes', 'r2', true, 78000, 52, 1967, 790, 11278),  -- best 108.37 s, primer parcial 2.81 s, parcial más rápido 1.317 s, ventana 17.35 s
  ('riudecanyes', 'lino', false, 68000, 52, 2107, 785, 10400),  -- best 94.45 s, primer parcial 3.01 s, parcial más rápido 1.308 s, ventana 16 s
  ('riudecanyes', 'lino', true, 86900, 52, 2492, 865, 12266),  -- best 120.72 s, primer parcial 3.56 s, parcial más rápido 1.442 s, ventana 18.87 s
  ('finlandia', 'r1', false, 40200, 50, 1610, 620, 6806),  -- best 55.82 s, primer parcial 2.3 s, parcial más rápido 1.033 s, ventana 10.47 s
  ('finlandia', 'r1', true, 40900, 50, 1694, 620, 6806),  -- best 56.74 s, primer parcial 2.42 s, parcial más rápido 1.033 s, ventana 10.47 s
  ('finlandia', 'r2', false, 42500, 50, 1827, 640, 7014),  -- best 59.01 s, primer parcial 2.61 s, parcial más rápido 1.067 s, ventana 10.79 s
  ('finlandia', 'r2', true, 43500, 50, 1904, 640, 7027),  -- best 60.46 s, primer parcial 2.72 s, parcial más rápido 1.067 s, ventana 10.81 s
  ('finlandia', 'lino', false, 46600, 50, 2184, 700, 7657),  -- best 64.74 s, primer parcial 3.12 s, parcial más rápido 1.167 s, ventana 11.78 s
  ('finlandia', 'lino', true, 47900, 50, 2352, 700, 7670),  -- best 66.57 s, primer parcial 3.36 s, parcial más rápido 1.167 s, ventana 11.8 s
  ('portugal', 'r1', false, 47400, 49, 1659, 655, 7144),  -- best 65.77 s, primer parcial 2.37 s, parcial más rápido 1.092 s, ventana 10.99 s
  ('portugal', 'r1', true, 50000, 49, 1757, 655, 7326),  -- best 69.44 s, primer parcial 2.51 s, parcial más rápido 1.092 s, ventana 11.27 s
  ('portugal', 'r2', false, 51500, 49, 1883, 675, 7514),  -- best 71.51 s, primer parcial 2.69 s, parcial más rápido 1.125 s, ventana 11.56 s
  ('portugal', 'r2', true, 54600, 49, 1974, 675, 7755),  -- best 75.89 s, primer parcial 2.82 s, parcial más rápido 1.125 s, ventana 11.93 s
  ('portugal', 'lino', false, 56700, 49, 2261, 735, 8203),  -- best 78.76 s, primer parcial 3.23 s, parcial más rápido 1.225 s, ventana 12.62 s
  ('portugal', 'lino', true, 60500, 49, 2443, 740, 8444),  -- best 83.96 s, primer parcial 3.49 s, parcial más rápido 1.233 s, ventana 12.99 s
  ('suecia', 'r1', false, 47100, 50, 1743, 675, 7488),  -- best 65.37 s, primer parcial 2.49 s, parcial más rápido 1.125 s, ventana 11.52 s
  ('suecia', 'r1', true, 47800, 50, 1771, 675, 7534),  -- best 66.32 s, primer parcial 2.53 s, parcial más rápido 1.125 s, ventana 11.59 s
  ('suecia', 'r2', false, 50400, 50, 1960, 695, 7917),  -- best 70.04 s, primer parcial 2.8 s, parcial más rápido 1.158 s, ventana 12.18 s
  ('suecia', 'r2', true, 51400, 50, 1988, 695, 7976),  -- best 71.32 s, primer parcial 2.84 s, parcial más rápido 1.158 s, ventana 12.27 s
  ('suecia', 'lino', false, 55300, 50, 2387, 760, 8632),  -- best 76.86 s, primer parcial 3.41 s, parcial más rápido 1.267 s, ventana 13.28 s
  ('suecia', 'lino', true, 56300, 50, 2443, 760, 8697),  -- best 78.18 s, primer parcial 3.49 s, parcial más rápido 1.267 s, ventana 13.38 s
  ('montecarlo', 'r1', false, 60400, 51, 1575, 670, 9549),  -- best 83.89 s, primer parcial 2.25 s, parcial más rápido 1.117 s, ventana 14.69 s
  ('montecarlo', 'r1', true, 77900, 51, 1834, 780, 12084),  -- best 108.13 s, primer parcial 2.62 s, parcial más rápido 1.3 s, ventana 18.59 s
  ('montecarlo', 'r2', false, 66800, 51, 1778, 740, 10433),  -- best 92.83 s, primer parcial 2.54 s, parcial más rápido 1.233 s, ventana 16.05 s
  ('montecarlo', 'r2', true, 85500, 51, 2016, 860, 13085),  -- best 118.72 s, primer parcial 2.88 s, parcial más rápido 1.433 s, ventana 20.13 s
  ('montecarlo', 'lino', false, 73600, 51, 2149, 800, 11460),  -- best 102.26 s, primer parcial 3.07 s, parcial más rápido 1.333 s, ventana 17.63 s
  ('montecarlo', 'lino', true, 102200, 51, 2590, 945, 14612),  -- best 141.9 s, primer parcial 3.7 s, parcial más rápido 1.575 s, ventana 22.48 s
  ('vallserena', 'r1', false, 57000, 55, 1554, 600, 7001),  -- best 79.15 s, primer parcial 2.22 s, parcial más rápido 0.975 s, ventana 10.77 s
  ('vallserena', 'r1', true, 67400, 55, 1764, 635, 8210),  -- best 93.56 s, primer parcial 2.52 s, parcial más rápido 1.058 s, ventana 12.63 s
  ('vallserena', 'r2', false, 62100, 55, 1764, 650, 7703),  -- best 86.26 s, primer parcial 2.52 s, parcial más rápido 1.083 s, ventana 11.85 s
  ('vallserena', 'r2', true, 73300, 55, 1960, 705, 8964),  -- best 101.85 s, primer parcial 2.8 s, parcial más rápido 1.175 s, ventana 13.79 s
  ('vallserena', 'lino', false, 67500, 55, 2107, 710, 8353),  -- best 93.75 s, primer parcial 3.01 s, parcial más rápido 1.183 s, ventana 12.85 s
  ('vallserena', 'lino', true, 80900, 55, 2492, 765, 9770)  -- best 112.37 s, primer parcial 3.56 s, parcial más rápido 1.275 s, ventana 15.03 s
on conflict (stage, car, wet) do update set
  min_ms = excluded.min_ms, cp_count = excluded.cp_count, first_ms = excluded.first_ms,
  seg_ms = excluded.seg_ms, win_ms = excluded.win_ms;

create table if not exists public.rally3_scores (
  stage      text        not null,
  car        text        not null,
  wet        boolean     not null,
  player     uuid        not null references public.rally_players(id) on delete cascade,
  time_ms    int         not null,
  cond       text        not null,
  created_at timestamptz not null default now(),
  primary key (stage, car, wet, player),
  foreign key (stage, car, wet) references public.rally3_boards (stage, car, wet)
);
create index if not exists rally3_scores_rank on public.rally3_scores (stage, car, wet, time_ms, created_at);

-- Sin políticas: con la clave pública nadie puede tocar las tablas directamente
alter table public.rally3_boards enable row level security;
alter table public.rally3_scores enable row level security;
revoke all on public.rally3_boards, public.rally3_scores from public, anon, authenticated;

-- Valida un envío y guarda el mejor tiempo del jugador en ese tramo, coche y clima.
-- Devuelve {rank, total, best_ms, improved, name} o {error: board|time|cond|name|cp|rate}.
create or replace function public.rally3_submit(
  p_player uuid, p_name text, p_stage text, p_car text, p_wet boolean, p_time_ms int, p_cond text, p_cp int[]
) returns json
language plpgsql security definer set search_path = public as $$
declare
  b public.rally3_boards;
  pl public.rally_players;
  n text;
  k int;
  m int;
  d int;
  dmax int := 0;
  dmin int := 2147483647;
  prev int;
  improved boolean := false;
  best int;
  rk int;
  tot int;
begin
  -- 1. Tabla (tramo, coche y clima). Clima nulo = tabla inexistente
  if p_wet is null then return json_build_object('error', 'board'); end if;
  select * into b from public.rally3_boards where stage = p_stage and car = p_car and wet = p_wet;
  if not found then return json_build_object('error', 'board'); end if;

  -- 2. Tiempo total
  if p_player is null or p_time_ms is null or p_time_ms < b.min_ms or p_time_ms > 3600000 then
    return json_build_object('error', 'time'); end if;

  -- 3. Condición: texto limpio, sin tramos de regreso, y de acuerdo con el clima
  if p_cond is null or p_cond !~ '^[a-z0-9:\-]{1,40}$' or p_cond like '%regreso%' then
    return json_build_object('error', 'cond'); end if;
  if (p_cond like '%lluvia%') <> p_wet then return json_build_object('error', 'cond'); end if;

  -- 4. Nombre
  n := public.rally_clean_name(p_name);
  if n is null then return json_build_object('error', 'name'); end if;

  -- 5. Parciales: un tiempo acumulado cada 40 m, en orden y a velocidad posible
  if p_cp is null or coalesce(array_ndims(p_cp), 0) <> 1 or coalesce(array_lower(p_cp, 1), 0) <> 1 then
    return json_build_object('error', 'cp'); end if;
  m := coalesce(cardinality(p_cp), 0);
  if m < 2 or abs(m - b.cp_count) > 1 then return json_build_object('error', 'cp'); end if;
  for k in 1 .. m loop
    if p_cp[k] is null then return json_build_object('error', 'cp'); end if;
  end loop;
  if p_cp[1] < b.first_ms then return json_build_object('error', 'cp'); end if;
  for k in 2 .. m loop
    d := p_cp[k] - p_cp[k - 1];
    if d < b.seg_ms then return json_build_object('error', 'cp'); end if;
    if d > dmax then dmax := d; end if;
    if d < dmin then dmin := d; end if;
  end loop;
  for k in 11 .. m loop
    if p_cp[k] - p_cp[k - 10] < b.win_ms then return json_build_object('error', 'cp'); end if;
  end loop;
  if p_cp[m] > p_time_ms then return json_build_object('error', 'cp'); end if;
  -- Un coche de verdad acelera y frena: las diferencias entre parciales no pueden ser todas iguales
  if dmax - dmin < 150 then return json_build_object('error', 'cp'); end if;

  -- 6. Ritmo: nadie termina dos tramos en menos tiempo del que dura uno (igual que rally_submit)
  insert into public.rally_players (id, name) values (p_player, n) on conflict (id) do nothing;
  select * into pl from public.rally_players where id = p_player for update;
  if pl.last_stage_at > now() - make_interval(secs => 40) then
    return json_build_object('error', 'rate'); end if;
  update public.rally_players set name = n, last_stage_at = now() where id = p_player;

  -- 7. Solo se guarda el mejor tiempo del jugador en cada tramo, coche y clima
  select s.time_ms into best from public.rally3_scores s
    where s.stage = p_stage and s.car = p_car and s.wet = p_wet and s.player = p_player;
  if best is null or p_time_ms < best then
    insert into public.rally3_scores (stage, car, wet, player, time_ms, cond)
      values (p_stage, p_car, p_wet, p_player, p_time_ms, p_cond)
      on conflict (stage, car, wet, player) do update
        set time_ms = excluded.time_ms, cond = excluded.cond, created_at = now();
    best := p_time_ms; improved := true;
  end if;

  -- Posición: el que tiene el mismo tiempo que llegó antes va primero (igual que rally_submit)
  select count(*) + 1 into rk from public.rally3_scores s
    where s.stage = p_stage and s.car = p_car and s.wet = p_wet
      and (s.time_ms < best or (s.time_ms = best and s.created_at <
        (select s2.created_at from public.rally3_scores s2
          where s2.stage = p_stage and s2.car = p_car and s2.wet = p_wet and s2.player = p_player)));
  select count(*) into tot from public.rally3_scores s
    where s.stage = p_stage and s.car = p_car and s.wet = p_wet;
  return json_build_object('rank', rk, 'total', tot, 'best_ms', best, 'improved', improved, 'name', n);
end $$;

-- Top N de un tramo, coche y clima, y la posición del jugador (sin exponer los id de los demás)
create or replace function public.rally3_top(p_stage text, p_car text, p_wet boolean, p_player uuid, p_limit int default 10)
returns json
language sql stable security definer set search_path = public as $$
  with r as (
    select row_number() over (order by s.time_ms, s.created_at) as rank, p.name, s.time_ms, s.car, s.cond,
           s.player = p_player as me
    from public.rally3_scores s join public.rally_players p on p.id = s.player
    where s.stage = p_stage and s.car = p_car and s.wet = p_wet)
  select json_build_object(
    'top',   coalesce((select json_agg(json_build_object('rank', rank, 'name', name, 'time_ms', time_ms, 'car', car, 'cond', cond, 'me', me) order by rank)
                       from r where rank <= least(greatest(coalesce(p_limit, 10), 1), 50)), '[]'::json),
    'me',    (select json_build_object('rank', rank, 'name', name, 'time_ms', time_ms, 'car', car, 'cond', cond, 'me', true) from r where me),
    'total', (select count(*) from r));
$$;

revoke all on function public.rally3_submit(uuid, text, text, text, boolean, int, text, int[]) from public, anon, authenticated;
revoke all on function public.rally3_top(text, text, boolean, uuid, int) from public, anon, authenticated;
grant execute on function public.rally3_submit(uuid, text, text, text, boolean, int, text, int[]) to anon, authenticated;
grant execute on function public.rally3_top(text, text, boolean, uuid, int) to anon, authenticated;

-- ===== Copia opcional (COMENTADA: no se ejecuta hasta que la descomentes) =====
-- Cada jugador solo tenía UN tiempo por tramo en la temporada 2 (rally_scores tiene una fila por tablero y jugador),
-- así que se copia ese tiempo: el tramo sale de 's2:...', el clima de si la condición lleva 'lluvia'.
-- Solo copia tiempos válidos para la tabla nueva (>= min_ms) y sin tramos de regreso. No borra nada y se puede repetir.
-- INICIO BLOQUE OPCIONAL
-- insert into public.rally3_scores (stage, car, wet, player, time_ms, cond, created_at)
-- select substr(s.board, 4), s.car, (s.cond like '%lluvia%'), s.player, s.time_ms, s.cond, s.created_at
-- from public.rally_scores s
-- join public.rally3_boards b on b.stage = substr(s.board, 4) and b.car = s.car and b.wet = (s.cond like '%lluvia%')
-- where s.board like 's2:%' and s.board <> 's2:rally' and s.time_ms >= b.min_ms and s.cond not like '%regreso%'
-- on conflict (stage, car, wet, player) do nothing;
-- FIN BLOQUE OPCIONAL
