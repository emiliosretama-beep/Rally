-- Born to Rally · Ligas de amigos · PostgreSQL / Supabase
-- Pega este archivo en Supabase → SQL Editor → Run. Necesita que supabase-v7.sql ya esté aplicado.
-- Qué hace: crea 2 tablas (ligas y sus pilotos) y 5 funciones rally9_…
-- No borra nada de lo que hay y no cambia ninguna tabla, función ni tiempo: la versión anterior del juego sigue igual.
-- Se puede repetir sin perder ligas.
--
-- Cómo cuenta: la liga usa los tiempos del reto semanal que rally7_week_submit ya validó. Cada semana reparte puntos según
-- el puesto DENTRO de la liga (25, 18, 15, 12, 10, 8, 6, 4, 2 y 1 para los demás que terminen). Una temporada son 4 semanas
-- desde la semana en que se creó. A cada piloto le cuentan las semanas desde que entró.

create table if not exists public.rally9_leagues (
  code       text        primary key check (code ~ '^[2-9A-HJKMNP-Z]{6}$'),  -- sin 0, 1, I, L ni O: se dicta sin errores
  name       text        not null,
  owner      uuid        references public.rally_players(id) on delete set null,
  start_week int         not null,
  created_at timestamptz not null default now()
);
create index if not exists rally9_leagues_new on public.rally9_leagues (created_at);
create index if not exists rally9_leagues_owner on public.rally9_leagues (owner);

create table if not exists public.rally9_members (
  code        text        not null references public.rally9_leagues(code) on delete cascade,
  player      uuid        not null references public.rally_players(id) on delete cascade,
  joined_week int         not null,
  joined_at   timestamptz not null default now(),
  primary key (code, player)
);
create index if not exists rally9_members_player on public.rally9_members (player);

-- Sin políticas: con la clave pública nadie puede leer ni tocar las tablas directamente
alter table public.rally9_leagues enable row level security;
alter table public.rally9_members enable row level security;
revoke all on public.rally9_leagues, public.rally9_members from public, anon, authenticated;

-- Tabla de una temporada (interna)
create or replace function public.rally9_table(p_code text, p_from int)
returns table (player uuid, pts int, wins int, rank int)
language sql stable security definer set search_path = public as $$
  with t as (
    select m.player, g.w, rank() over (partition by g.w order by s.time_ms) as r
    from public.rally9_members m
    cross join generate_series(p_from, p_from + 3) as g(w)
    join public.rally6_weekly s on s.player = m.player and s.week = public.rally7_week_key(g.w)
    where m.code = p_code and g.w >= m.joined_week),
  p as (
    select m.player,
      coalesce(sum(coalesce((array[25,18,15,12,10,8,6,4,2])[t.r::int], 1)) filter (where t.r is not null), 0)::int as pts,
      (count(*) filter (where t.r = 1))::int as wins
    from public.rally9_members m left join t on t.player = m.player where m.code = p_code group by m.player)
  select p.player, p.pts, p.wins, (rank() over (order by p.pts desc, p.wins desc))::int from p;
$$;

-- La liga, sólo para quien está dentro: {code, name, season, week_no, last_week, total, rows, champ} o {error: 'league'}
create or replace function public.rally9_league(p_player uuid, p_code text) returns json
language plpgsql stable security definer set search_path = public as $$
declare l public.rally9_leagues; w int := public.rally6_week(now()); s int; f int;
begin
  select g.* into l from public.rally9_leagues g join public.rally9_members m on m.code = g.code
    where g.code = p_code and m.player = p_player;
  if not found then return json_build_object('error', 'league'); end if;
  s := greatest(w - l.start_week, 0) / 4; f := l.start_week + s * 4;
  return json_build_object('code', l.code, 'name', l.name, 'season', s + 1, 'week_no', w - f + 1, 'last_week', f + 3,
    'total', (select count(*) from public.rally9_members where code = l.code),
    'rows', (select json_agg(json_build_object('rank', t.rank, 'name', p.name, 'pts', t.pts, 'wins', t.wins,
               'week_ms', case when w >= m.joined_week then k.time_ms end, 'me', t.player = p_player)
               order by t.rank, k.time_ms nulls last, m.joined_at)
             from public.rally9_table(l.code, f) t join public.rally_players p on p.id = t.player
             join public.rally9_members m on m.code = l.code and m.player = t.player
             left join public.rally6_weekly k on k.player = t.player and k.week = public.rally7_week_key(w)),
    'champ', (select json_agg(p.name order by m.joined_at) from public.rally9_table(l.code, f - 4) t
              join public.rally_players p on p.id = t.player
              join public.rally9_members m on m.code = l.code and m.player = t.player
              where s > 0 and t.rank = 1 and t.pts > 0));
end $$;

-- Mis ligas: [{code, name, total}]
create or replace function public.rally9_mine(p_player uuid) returns json
language sql stable security definer set search_path = public as $$
  select coalesce(json_agg(json_build_object('code', g.code, 'name', g.name,
    'total', (select count(*) from public.rally9_members x where x.code = g.code)) order by m.joined_at), '[]'::json)
  from public.rally9_members m join public.rally9_leagues g on g.code = m.code where m.player = p_player;
$$;

-- Crear: devuelve la liga o {error: name | league_name | many | busy}
create or replace function public.rally9_create(p_player uuid, p_name text, p_league text) returns json
language plpgsql security definer set search_path = public as $$
declare n text := public.rally_clean_name(p_name); g text := public.rally_clean_name(p_league); c text; w int := public.rally6_week(now());
        a constant text := '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
begin
  if p_player is null or n is null then return json_build_object('error', 'name'); end if;
  if g is null then return json_build_object('error', 'league_name'); end if;
  -- tope general por hora: que nadie pueda llenar la base de datos con ligas falsas
  if (select count(*) from public.rally9_leagues where created_at > now() - interval '1 hour') >= 120 then
    return json_build_object('error', 'busy'); end if;
  insert into public.rally_players (id, name) values (p_player, n) on conflict (id) do update set name = excluded.name;
  perform 1 from public.rally_players where id = p_player for update;
  if (select count(*) from public.rally9_members where player = p_player) >= 5
     or (select count(*) from public.rally9_leagues where owner = p_player and created_at > now() - interval '1 day') >= 5 then
    return json_build_object('error', 'many'); end if;
  loop
    select string_agg(substr(a, 1 + floor(random() * length(a))::int, 1), '') into c from generate_series(1, 6);
    -- que el código al azar tampoco forme una palabra fea
    continue when public.rally_clean_name(c) is null;
    insert into public.rally9_leagues (code, name, owner, start_week) values (c, g, p_player, w) on conflict do nothing;
    exit when found;
  end loop;
  insert into public.rally9_members (code, player, joined_week) values (c, p_player, w);
  return public.rally9_league(p_player, c);
end $$;

-- Entrar con el código: devuelve la liga o {error: name | league | many | full}
create or replace function public.rally9_join(p_player uuid, p_name text, p_code text) returns json
language plpgsql security definer set search_path = public as $$
declare n text := public.rally_clean_name(p_name); c text := upper(btrim(coalesce(p_code, '')));
begin
  if p_player is null or n is null then return json_build_object('error', 'name'); end if;
  perform 1 from public.rally9_leagues where code = c for update;
  if not found then return json_build_object('error', 'league'); end if;
  if exists (select 1 from public.rally9_members where code = c and player = p_player) then return public.rally9_league(p_player, c); end if;
  if (select count(*) from public.rally9_members where code = c) >= 30 then return json_build_object('error', 'full'); end if;
  insert into public.rally_players (id, name) values (p_player, n) on conflict (id) do update set name = excluded.name;
  perform 1 from public.rally_players where id = p_player for update;
  if (select count(*) from public.rally9_members where player = p_player) >= 5 then return json_build_object('error', 'many'); end if;
  insert into public.rally9_members (code, player, joined_week) values (c, p_player, public.rally6_week(now()));
  return public.rally9_league(p_player, c);
end $$;

-- Salir. La liga que se queda sin nadie se quita. Los tiempos del piloto no se tocan
create or replace function public.rally9_leave(p_player uuid, p_code text) returns json
language plpgsql security definer set search_path = public as $$
begin
  perform 1 from public.rally9_leagues where code = p_code for update;
  delete from public.rally9_members where code = p_code and player = p_player;
  if found and not exists (select 1 from public.rally9_members where code = p_code) then
    delete from public.rally9_leagues where code = p_code; end if;
  return json_build_object('ok', true);
end $$;

-- Permisos: con la clave pública sólo se pueden llamar las cinco funciones del juego
revoke all on function public.rally9_table(text, int) from public, anon, authenticated;
revoke all on function public.rally9_league(uuid, text) from public, anon, authenticated;
revoke all on function public.rally9_mine(uuid) from public, anon, authenticated;
revoke all on function public.rally9_create(uuid, text, text) from public, anon, authenticated;
revoke all on function public.rally9_join(uuid, text, text) from public, anon, authenticated;
revoke all on function public.rally9_leave(uuid, text) from public, anon, authenticated;
grant execute on function public.rally9_league(uuid, text) to anon, authenticated;
grant execute on function public.rally9_mine(uuid) to anon, authenticated;
grant execute on function public.rally9_create(uuid, text, text) to anon, authenticated;
grant execute on function public.rally9_join(uuid, text, text) to anon, authenticated;
grant execute on function public.rally9_leave(uuid, text) to anon, authenticated;
