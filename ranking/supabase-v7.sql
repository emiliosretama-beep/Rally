-- Born to Rally · Petrovouni (Grecia) en lugar de Dunas rojas · PostgreSQL / Supabase
-- Pega este archivo en Supabase → SQL Editor → Run. Necesita que supabase-v6.sql ya esté aplicado.
-- Qué hace: suma 44 filas a rally6_boards (Grecia y el Rally clásico nuevo) y crea las funciones rally7_…
-- No borra nada (no hay drop, truncate ni delete) y no cambia ninguna función ni ningún tiempo: la versión anterior del juego
-- sigue funcionando igual, con Dunas rojas. Los tiempos de los otros diez tramos son los mismos para las dos versiones.
-- Se puede repetir sin perder tiempos. Lo escribe ranking/generar-v7.js: no lo edites a mano.

insert into public.rally6_boards (stage, car, wet, min_ms, cp_count, first_ms, seg_ms, win_ms) values
  ('grecia', 'centella', true, 103000, 66, 2562, 845, 11785),
  ('grecia', 'centella', false, 94100, 66, 2359, 805, 10693),
  ('grecia', 'coloso', true, 99000, 66, 2247, 800, 11317),
  ('grecia', 'coloso', false, 89300, 66, 2086, 760, 10329),
  ('grecia', 'coyote', true, 105600, 66, 2555, 875, 12090),
  ('grecia', 'coyote', false, 96700, 66, 2436, 835, 11018),
  ('grecia', 'fiera', true, 106500, 66, 2576, 905, 12142),
  ('grecia', 'fiera', false, 98100, 66, 2576, 875, 11200),
  ('grecia', 'lanza', true, 102000, 66, 2352, 850, 11648),
  ('grecia', 'lanza', false, 93900, 66, 2345, 825, 10732),
  ('grecia', 'lince', true, 94200, 66, 2149, 805, 10875),
  ('grecia', 'lince', false, 86700, 66, 2079, 770, 9991),
  ('grecia', 'lino', true, 111200, 66, 2828, 940, 12630),
  ('grecia', 'lino', false, 102000, 66, 2653, 910, 11622),
  ('grecia', 'r1', true, 94200, 66, 2142, 805, 10875),
  ('grecia', 'r1', false, 86500, 66, 2065, 770, 9978),
  ('grecia', 'r2', true, 102200, 66, 2387, 855, 11629),
  ('grecia', 'r2', false, 93800, 66, 2387, 830, 10738),
  ('grecia', 'rayo', true, 111100, 66, 2807, 940, 12597),
  ('grecia', 'rayo', false, 101500, 66, 2632, 905, 11577),
  ('grecia', 'saeta', true, 105600, 66, 2639, 870, 12045),
  ('grecia', 'saeta', false, 96700, 66, 2429, 830, 10959),
  ('rally2', 'centella', false, 417500, null, null, null, null),
  ('rally2', 'centella', true, 451300, null, null, null, null),
  ('rally2', 'coloso', false, 397900, null, null, null, null),
  ('rally2', 'coloso', true, 433900, null, null, null, null),
  ('rally2', 'coyote', false, 429200, null, null, null, null),
  ('rally2', 'coyote', true, 463700, null, null, null, null),
  ('rally2', 'fiera', false, 435800, null, null, null, null),
  ('rally2', 'fiera', true, 468700, null, null, null, null),
  ('rally2', 'lanza', false, 416700, null, null, null, null),
  ('rally2', 'lanza', true, 448600, null, null, null, null),
  ('rally2', 'lince', false, 385800, null, null, null, null),
  ('rally2', 'lince', true, 415500, null, null, null, null),
  ('rally2', 'lino', false, 452900, null, null, null, null),
  ('rally2', 'lino', true, 489100, null, null, null, null),
  ('rally2', 'r1', false, 385500, null, null, null, null),
  ('rally2', 'r1', true, 415500, null, null, null, null),
  ('rally2', 'r2', false, 417100, null, null, null, null),
  ('rally2', 'r2', true, 449300, null, null, null, null),
  ('rally2', 'rayo', false, 450900, null, null, null, null),
  ('rally2', 'rayo', true, 488000, null, null, null, null),
  ('rally2', 'saeta', false, 428100, null, null, null, null),
  ('rally2', 'saeta', true, 462000, null, null, null, null)
on conflict (stage, car, wet) do update set
  min_ms = excluded.min_ms, cp_count = excluded.cp_count, first_ms = excluded.first_ms,
  seg_ms = excluded.seg_ms, win_ms = excluded.win_ms;

-- Igual que rally6_submit; el Rally clásico nuevo se llama 'rally2' y lleva Grecia en vez de Dunas rojas
create or replace function public.rally7_submit(
  p_player uuid, p_name text, p_stage text, p_car text, p_wet boolean, p_time_ms int, p_cond text, p_cp int[]
) returns json
language plpgsql security definer set search_path = public as $$
declare
  b public.rally6_boards;
  pl public.rally_players;
  es_rally boolean := p_stage = 'rally2';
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
        where x.stage = (array['bosque','nieve','asfalto','grecia','colinas'])[k] and x.car = p_car and x.wet = p_wet;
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

-- Reto semanal. TIENE QUE SER IGUAL que retoDe() del juego (lo comprueba test/sql-v7.test.sh)
create or replace function public.rally7_challenge(p_week int, out stage text, out car text, out wet boolean, out cond text)
language plpgsql immutable set search_path = public as $$
declare sea text;
begin
  stage := (array['bosque','suecia','portugal','asfalto','finlandia','grecia','montecarlo','vallserena','colinas','nieve','riudecanyes'])[p_week % 11 + 1];
  car   := (array['r2','r1','lino'])[p_week % 3 + 1];
  sea   := (array['verano','otono','invierno','primavera'])[p_week % 4 + 1];
  wet   := p_week % 7 in (2, 5);
  cond  := case when p_week % 5 = 3 then 'noche' else 'dia' end || case when wet then '-lluvia' else '' end
        || case when stage in ('nieve', 'montecarlo', 'suecia') or sea = 'verano' then '' else '-' || sea end;
end $$;

-- Las semanas que antes eran de Dunas rojas se guardan aparte, para no mezclar tiempos de dos tramos distintos
create or replace function public.rally7_week_key(p_week int) returns int
language sql immutable set search_path = public as $$
  select case when p_week % 11 = 5 then p_week + 1000000 else p_week end $$;

create or replace function public.rally7_week_submit(p_player uuid, p_name text, p_week int, p_time_ms int, p_cp int[]) returns json
language plpgsql security definer set search_path = public as $$
declare c record; r json; best int; improved boolean := false; wk int := public.rally7_week_key(p_week); rk int; tot int;
begin
  if p_week is null or p_week > public.rally6_week(now()) or p_week < public.rally6_week(now() - interval '2 hours') then
    return json_build_object('error', 'week'); end if;
  select * into c from public.rally7_challenge(p_week);
  r := public.rally7_submit(p_player, p_name, c.stage, c.car, c.wet, p_time_ms, c.cond, p_cp);
  if r->>'error' is not null then return r; end if;
  select s.time_ms into best from public.rally6_weekly s where s.week = wk and s.player = p_player;
  if best is null or p_time_ms < best then
    insert into public.rally6_weekly (week, player, time_ms) values (wk, p_player, p_time_ms)
      on conflict (week, player) do update set time_ms = excluded.time_ms, created_at = now();
    best := p_time_ms; improved := true;
  end if;
  select count(*) + 1 into rk from public.rally6_weekly s
    where s.week = wk and (s.time_ms < best or (s.time_ms = best and s.created_at <
      (select s2.created_at from public.rally6_weekly s2 where s2.week = wk and s2.player = p_player)));
  select count(*) into tot from public.rally6_weekly s where s.week = wk;
  return json_build_object('week', p_week, 'rank', rk, 'total', tot, 'best_ms', best, 'improved', improved, 'name', r->>'name');
end $$;

create or replace function public.rally7_week_top(p_week int, p_player uuid, p_limit int default 10) returns json
language sql stable security definer set search_path = public as $$
  with r as (
    select row_number() over (order by s.time_ms, s.created_at) as rank, p.name, s.time_ms, coalesce(s.player = p_player, false) as me
    from public.rally6_weekly s join public.rally_players p on p.id = s.player where s.week = public.rally7_week_key(p_week))
  select json_build_object(
    'top',   coalesce((select json_agg(json_build_object('rank', rank, 'name', name, 'time_ms', time_ms, 'me', me) order by rank)
                       from r where rank <= least(greatest(coalesce(p_limit, 10), 1), 50)), '[]'::json),
    'me',    (select json_build_object('rank', rank, 'name', name, 'time_ms', time_ms, 'me', true) from r where me),
    'total', (select count(*) from r));
$$;

-- Permisos: con la clave pública sólo se pueden llamar las tres funciones del juego
revoke all on function public.rally7_challenge(int) from public, anon, authenticated;
revoke all on function public.rally7_week_key(int) from public, anon, authenticated;
revoke all on function public.rally7_submit(uuid, text, text, text, boolean, int, text, int[]) from public, anon, authenticated;
grant execute on function public.rally7_submit(uuid, text, text, text, boolean, int, text, int[]) to anon, authenticated;
revoke all on function public.rally7_week_submit(uuid, text, int, int, int[]) from public, anon, authenticated;
grant execute on function public.rally7_week_submit(uuid, text, int, int, int[]) to anon, authenticated;
revoke all on function public.rally7_week_top(int, uuid, int) from public, anon, authenticated;
grant execute on function public.rally7_week_top(int, uuid, int) to anon, authenticated;
