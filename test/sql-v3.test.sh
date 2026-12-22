#!/usr/bin/env bash
# Prueba de ranking/supabase-v3.sql (clasificación justa, etapa 3).
# Arranca un PostgreSQL 16 propio (socket en un directorio temporal, sin TCP), crea los roles anon y
# authenticated, aplica supabase.sql y supabase-v3.sql (dos veces) y comprueba las reglas.
# Al salir para ese servidor y borra su directorio temporal. Sale con código distinto de 0 si algo falla.
# Uso: bash test/sql-v3.test.sh
set -u
ROOT=$(cd "$(dirname "$0")/.." && pwd)
PGBIN=/usr/lib/postgresql/16/bin
TMP=$(mktemp -d)
PGDATA="$TMP/data"
chown postgres "$TMP"
cd "$TMP" || exit 1
cleanup() {
  if [ -f "$PGDATA/postmaster.pid" ]; then
    runuser -u postgres -- "$PGBIN/pg_ctl" -D "$PGDATA" -m fast stop -w >/dev/null 2>&1
  fi
  rm -rf "$TMP"
}
trap cleanup EXIT
trap 'exit 130' INT TERM

runuser -u postgres -- "$PGBIN/initdb" -D "$PGDATA" -U postgres --auth=trust --no-locale -E UTF8 >"$TMP/initdb.log" 2>&1 \
  || { echo "FALLA initdb"; cat "$TMP/initdb.log"; exit 1; }
printf "listen_addresses = ''\nunix_socket_directories = '%s'\n" "$TMP" >> "$PGDATA/postgresql.conf"
runuser -u postgres -- "$PGBIN/pg_ctl" -D "$PGDATA" -l "$TMP/server.log" -w start >/dev/null \
  || { echo "FALLA arranque del servidor"; cat "$TMP/server.log"; exit 1; }

PSQL=("$PGBIN/psql" -X -q -A -t -v ON_ERROR_STOP=1 -h "$TMP" -U postgres -d postgres)
psu() { runuser -u postgres -- "${PSQL[@]}"; }

# Variables de psql: arrays de parciales y UUID de jugadores de prueba
PRE=$(cat <<'PRE_EOF'
\set V '{1900,3529,5258,7087,9016,10795,12424,14153,15982,17911,19690,21319,23048,24877,26806,28585,30214,31943,33772,35701,37480,39109,40838,42667,44596,46375,48004,49733,51562,53491,55270,56899,58628,60457,62386,64165,65794,67523,69352,71281,73060,74689,76418,78247,80176,81955,83584,85313}'
\set W '{2100,3948,5896,7944,10092,12090,13938,15886,17934,20082,22080,23928,25876,27924,30072,32070,33918,35866,37914,40062,42060,43908,45856,47904,50052,52050,53898,55846,57894,60042,62040,63888,65836,67884,70032,72030,73878,75826,77874,80022,82020,83868,85816,87864,90012,92010,93858,95806}'
\set R2 '{2050,3835,5720,7705,9790,11725,13510,15395,17380,19465,21400,23185,25070,27055,29140,31075,32860,34745,36730,38815,40750,42535,44420,46405,48490,50425,52210,54095,56080,58165,60100,61885,63770,65755,67840,69775,71560,73445,75430,77515,79450,81235,83120,85105,87190,89125,90910,92795}'
\set F45 '{1900,3529,5258,7087,9016,10795,12424,14153,15982,17911,19690,21319,23048,24877,26806,28585,30214,31943,33772,35701,37480,39109,40838,42667,44596,46375,48004,49733,51562,53491,55270,56899,58628,60457,62386,64165,65794,67523,69352,71281,73060,74689,76418,78247,80176}'
\set DES '{1900,3529,5258,7087,9016,10795,12424,14153,15982,19690,17911,21319,23048,24877,26806,28585,30214,31943,33772,35701,37480,39109,40838,42667,44596,46375,48004,49733,51562,53491,55270,56899,58628,60457,62386,64165,65794,67523,69352,71281,73060,74689,76418,78247,80176,81955,83584,85313}'
\set SEG '{1900,3529,5258,7087,9016,10795,12424,14153,15982,17911,19690,21319,23048,24877,26806,28585,30214,31943,33772,33872,37480,39109,40838,42667,44596,46375,48004,49733,51562,53491,55270,56899,58628,60457,62386,64165,65794,67523,69352,71281,73060,74689,76418,78247,80176,81955,83584,85313}'
\set WIN '{2000,2800,3750,4550,5500,6300,7250,8050,9000,9800,10750,11550,12500,13300,14250,15050,16000,16800,17750,18550,19500,20300,21250,22050,23000,23800,24750,25550,26500,27300,28250,29050,30000,30800,31750,32550,33500,34300,35250,36050,37000,37800,38750,39550,40500,41300,42250,43050}'
\set UNI '{1900,3100,4300,5500,6700,7900,9100,10300,11500,12700,13900,15100,16300,17500,18700,19900,21100,22300,23500,24700,25900,27100,28300,29500,30700,31900,33100,34300,35500,36700,37900,39100,40300,41500,42700,43900,45100,46300,47500,48700,49900,51100,52300,53500,54700,55900,57100,58300}'
\set PA '00000000-0000-4000-8000-00000000000a'
\set PB '00000000-0000-4000-8000-00000000000b'
\set PC '00000000-0000-4000-8000-00000000000c'
\set PD '00000000-0000-4000-8000-00000000000d'
\set PE '00000000-0000-4000-8000-00000000000e'
\set PF '00000000-0000-4000-8000-00000000000f'
PRE_EOF
)

PASS=0
FAIL=0
ok()  { PASS=$((PASS + 1)); printf 'OK     %s\n' "$1"; }
bad() { FAIL=$((FAIL + 1)); printf 'FALLA  %s  (%s)\n' "$1" "$2"; }

# sql_out <su|anon> <sql>: ejecuta el SQL y deja la salida en stdout y el error en $TMP/err
sql_out() {
  local rolesql=""
  [ "$1" = anon ] && rolesql="set role anon;"
  { printf '%s\n' "$PRE" "$rolesql" "$2"; } | psu 2>"$TMP/err"
}

# check <etiqueta> <esperado> <su|anon> <sql>: la salida debe ser exactamente <esperado>
check() {
  local out rc
  out=$(sql_out "$3" "$4"); rc=$?
  if [ $rc -ne 0 ]; then bad "$1" "psql: $(head -c 200 "$TMP/err" | tr '\n' ' ')"; return; fi
  if [ "$out" = "$2" ]; then ok "$1"; else bad "$1" "esperaba '$2', salió '$out'"; fi
}

# denied <etiqueta> <sql>: como anon debe fallar por permisos
denied() {
  sql_out anon "$2" >/dev/null
  local rc=$?
  if [ $rc -ne 0 ] && grep -q 'permission denied' "$TMP/err"; then ok "$1"; else bad "$1" "debía dar permission denied (rc=$rc)"; fi
}

# apply <etiqueta> <archivo>: ejecuta un archivo SQL como superusuario
apply() {
  if psu <"$2" >"$TMP/out" 2>"$TMP/err"; then ok "$1"; else bad "$1" "$(head -c 300 "$TMP/err" | tr '\n' ' ')"; fi
}

# Salidas de consulta: 'rank total improved best_ms' y 'error' de rally3_submit
jq4() { printf "select format('%%s %%s %%s %%s', r->>'rank', r->>'total', r->>'improved', r->>'best_ms') from (select %s as r) x;\n" "$1"; }
err3() { printf "select rally3_submit%s->>'error';\n" "$1"; }

# Instantánea de las tablas viejas y de las 4 funciones viejas (para comparar antes y después)
snapshot() {
  psu <<'SQL'
select 'rally_boards|' || count(*) || '|' || md5(coalesce(string_agg(x, chr(10) order by x), '')) from (select b::text as x from public.rally_boards b) t
union all select 'rally_players|' || count(*) || '|' || md5(coalesce(string_agg(x, chr(10) order by x), '')) from (select p::text as x from public.rally_players p) t
union all select 'rally_scores|' || count(*) || '|' || md5(coalesce(string_agg(x, chr(10) order by x), '')) from (select s::text as x from public.rally_scores s) t
union all select 'fn ' || p.proname || '|' || md5(pg_get_functiondef(p.oid)) from pg_proc p join pg_namespace n on n.oid = p.pronamespace
  where n.nspname = 'public' and p.proname in ('rally_clean_name', 'rally_submit', 'rally_top', 'rally_rename')
order by 1;
SQL
}

echo "== Preparación: roles y supabase.sql"
psu <<'SQL' || { echo "FALLA roles"; exit 1; }
do $$ begin
  if not exists (select 1 from pg_roles where rolname = 'anon') then create role anon nologin; end if;
  if not exists (select 1 from pg_roles where rolname = 'authenticated') then create role authenticated nologin; end if;
end $$;
SQL
apply "supabase.sql aplicado" "$ROOT/ranking/supabase.sql"
check "tiempo válido en el tablero viejo (rally_submit, anon)" "1 1 true 70000" anon \
  "$(jq4 "rally_submit(gen_random_uuid(), 'Tester', 'bosque', 70000, 'r1', 'seco', array(select floor(70000.0 * g / 48)::int from generate_series(1, 48) g))")"
snapshot > "$TMP/snap0"

echo "== Aplicar supabase-v3.sql dos veces"
apply "supabase-v3.sql aplicado (1.ª vez)" "$ROOT/ranking/supabase-v3.sql"
apply "supabase-v3.sql aplicado (2.ª vez)" "$ROOT/ranking/supabase-v3.sql"
snapshot > "$TMP/snap1"
if diff "$TMP/snap0" "$TMP/snap1" >"$TMP/diff" 2>&1; then ok "datos y funciones viejos idénticos antes y después"; else bad "datos y funciones viejos idénticos antes y después" "$(head -c 300 "$TMP/diff")"; fi
check "66 filas en rally3_boards (11 tramos x 3 coches x 2 climas)" "66" su "select count(*) from public.rally3_boards;"
check "RLS activado en rally3_boards y rally3_scores" "true true" su \
  "select string_agg(relrowsecurity::text, ' ' order by relname) from pg_class where relnamespace = 'public'::regnamespace and relname in ('rally3_boards', 'rally3_scores');"
check "sin políticas RLS en las tablas nuevas" "0" su \
  "select count(*) from pg_policies where schemaname = 'public' and tablename in ('rally3_boards', 'rally3_scores');"

echo "== Envíos válidos y separación por coche y clima"
check "primer tiempo válido (anon) queda como mejora" "1 1 true 87000" anon \
  "$(jq4 "rally3_submit(:'PA'::uuid, 'Ana', 'bosque', 'r1', false, 87000, 'seco', :'V'::int[])")"
check "mismo jugador otra vez en menos de 40 s: rate" "rate" anon \
  "$(err3 "(:'PA'::uuid, 'Ana', 'bosque', 'r1', false, 87000, 'seco', :'V'::int[])")"
check "coche r2 tiene su propia tabla" "1 1 true 94200" anon \
  "$(jq4 "rally3_submit(:'PB'::uuid, 'Bruno', 'bosque', 'r2', false, 94200, 'seco', :'R2'::int[])")"
check "r1 y r2 no comparten tabla (total 1/1)" "1/1" anon \
  "select (rally3_top('bosque', 'r1', false, :'PB'::uuid)->>'total') || '/' || (rally3_top('bosque', 'r2', false, :'PB'::uuid)->>'total');"
check "clima mojado tiene su propia tabla" "1 1 true 97000" anon \
  "$(jq4 "rally3_submit(:'PC'::uuid, 'Carla', 'bosque', 'r1', true, 97000, 'lluvia', :'W'::int[])")"
check "seco y mojado no comparten tabla (total 1/1)" "1/1" anon \
  "select (rally3_top('bosque', 'r1', false, :'PC'::uuid)->>'total') || '/' || (rally3_top('bosque', 'r1', true, :'PC'::uuid)->>'total');"

echo "== Errores de validación (cada uno debe devolver su código)"
check "board: tramo inexistente" "board" anon "$(err3 "(gen_random_uuid(), 'Ana', 'nope', 'r1', false, 87000, 'seco', :'V'::int[])")"
check "board: coche inexistente" "board" anon "$(err3 "(gen_random_uuid(), 'Ana', 'bosque', 'xx', false, 87000, 'seco', :'V'::int[])")"
check "board: clima nulo" "board" anon "$(err3 "(gen_random_uuid(), 'Ana', 'bosque', 'r1', null::boolean, 87000, 'seco', :'V'::int[])")"
check "time: por debajo del mínimo" "time" anon "$(err3 "(gen_random_uuid(), 'Ana', 'bosque', 'r1', false, 60000, 'seco', :'V'::int[])")"
check "time: por encima de 3600000" "time" anon "$(err3 "(gen_random_uuid(), 'Ana', 'bosque', 'r1', false, 3600001, 'seco', :'V'::int[])")"
check "time: tiempo nulo" "time" anon "$(err3 "(gen_random_uuid(), 'Ana', 'bosque', 'r1', false, null::int, 'seco', :'V'::int[])")"
check "time: jugador nulo" "time" anon "$(err3 "(null::uuid, 'Ana', 'bosque', 'r1', false, 87000, 'seco', :'V'::int[])")"
check "cond: texto no válido" "cond" anon "$(err3 "(gen_random_uuid(), 'Ana', 'bosque', 'r1', false, 87000, 'Seco!', :'V'::int[])")"
check "cond: contiene regreso" "cond" anon "$(err3 "(gen_random_uuid(), 'Ana', 'bosque', 'r1', false, 87000, 'seco-regreso', :'V'::int[])")"
check "cond: nula" "cond" anon "$(err3 "(gen_random_uuid(), 'Ana', 'bosque', 'r1', false, 87000, null::text, :'V'::int[])")"
check "cond: lluvia en tramo seco" "cond" anon "$(err3 "(gen_random_uuid(), 'Ana', 'bosque', 'r1', false, 87000, 'lluvia', :'V'::int[])")"
check "cond: seco en tramo mojado" "cond" anon "$(err3 "(gen_random_uuid(), 'Ana', 'bosque', 'r1', true, 97000, 'seco', :'W'::int[])")"
check "name: demasiado corto" "name" anon "$(err3 "(gen_random_uuid(), 'a', 'bosque', 'r1', false, 87000, 'seco', :'V'::int[])")"
check "name: palabrota" "name" anon "$(err3 "(gen_random_uuid(), 'puta', 'bosque', 'r1', false, 87000, 'seco', :'V'::int[])")"
check "cp: faltan parciales" "cp" anon "$(err3 "(gen_random_uuid(), 'Ana', 'bosque', 'r1', false, 87000, 'seco', :'F45'::int[])")"
check "cp: desorden" "cp" anon "$(err3 "(gen_random_uuid(), 'Ana', 'bosque', 'r1', false, 87000, 'seco', :'DES'::int[])")"
check "cp: segmento imposible" "cp" anon "$(err3 "(gen_random_uuid(), 'Ana', 'bosque', 'r1', false, 87000, 'seco', :'SEG'::int[])")"
check "cp: ventana imposible" "cp" anon "$(err3 "(gen_random_uuid(), 'Ana', 'bosque', 'r1', false, 90000, 'seco', :'WIN'::int[])")"
check "cp: parciales uniformes" "cp" anon "$(err3 "(gen_random_uuid(), 'Ana', 'bosque', 'r1', false, 90000, 'seco', :'UNI'::int[])")"
check "cp: último parcial mayor que el tiempo total" "cp" anon "$(err3 "(gen_random_uuid(), 'Ana', 'bosque', 'r1', false, 85000, 'seco', :'V'::int[])")"
check "cp: nulo" "cp" anon "$(err3 "(gen_random_uuid(), 'Ana', 'bosque', 'r1', false, 87000, 'seco', null::int[])")"
check "cp: con un elemento nulo" "cp" anon \
  "$(err3 "(gen_random_uuid(), 'Ana', 'bosque', 'r1', false, 87000, 'seco', (select array_agg(case when i = 5 then null::int else x end order by i) from unnest(:'V'::int[]) with ordinality t(x, i)))")"
check "cp: multidimensional" "cp" anon "$(err3 "(gen_random_uuid(), 'Ana', 'bosque', 'r1', false, 87000, 'seco', '{{1,2},{3,4}}'::int[])")"
check "cp: no empieza en 1" "cp" anon "$(err3 "(gen_random_uuid(), 'Ana', 'bosque', 'r1', false, 87000, 'seco', '[0:1]={1,2}'::int[])")"

echo "== Solo mejora, empate y ranking"
su_sql() { printf "update public.rally_players set last_stage_at = now() - interval '1 hour' where id = :'%s'::uuid;\n" "$1"; }
check "reset del ritmo de PA (superusuario)" "" su "$(su_sql PA)"
check "tiempo peor no mejora la marca" "1 1 false 87000" anon \
  "$(jq4 "rally3_submit(:'PA'::uuid, 'Ana', 'bosque', 'r1', false, 88000, 'seco', :'V'::int[])")"
check "reset del ritmo de PA (superusuario)" "" su "$(su_sql PA)"
check "tiempo mejor sí mejora la marca" "1 1 true 86500" anon \
  "$(jq4 "rally3_submit(:'PA'::uuid, 'Ana', 'bosque', 'r1', false, 86500, 'seco', :'V'::int[])")"
check "empate: el que llega después queda detrás (rank 2)" "2 2 true 86500" anon \
  "$(jq4 "rally3_submit(:'PD'::uuid, 'Dani', 'bosque', 'r1', false, 86500, 'seco', :'V'::int[])")"
check "top: orden, posición y total del jugador" "Ana Dani 2 2" anon \
  "select (r->'top'->0->>'name') || ' ' || (r->'top'->1->>'name') || ' ' || (r->'me'->>'rank') || ' ' || (r->>'total') from (select rally3_top('bosque', 'r1', false, :'PD'::uuid) r) x;"
check "top: respeta el límite" "1" anon \
  "select json_array_length(rally3_top('bosque', 'r1', false, :'PD'::uuid, 1)->'top');"
check "top: no expone ningún uuid" "sin uuid" anon \
  "select case when (rally3_top('bosque', 'r1', false, :'PD'::uuid))::text ~ '[0-9a-f]{8}-[0-9a-f]{4}-' then 'con uuid' else 'sin uuid' end;"

echo "== Permisos directos"
denied "anon no puede leer rally3_scores" "select count(*) from public.rally3_scores;"
denied "anon no puede escribir en rally3_scores" \
  "insert into public.rally3_scores (stage, car, wet, player, time_ms, cond) values ('bosque', 'r1', false, gen_random_uuid(), 87000, 'seco');"
denied "anon no puede leer rally3_boards" "select count(*) from public.rally3_boards;"
denied "anon no puede borrar de rally3_boards" "delete from public.rally3_boards;"

echo "== Copia opcional de la temporada 2 (bloque comentado, extraído y ejecutado)"
check "rally_submit viejo en s2:bosque (Eva)" "1 1 true 70000" anon \
  "$(jq4 "rally_submit(:'PE'::uuid, 'Eva', 's2:bosque', 70000, 'r1', 'seco', array(select floor(70000.0 * g / 48)::int from generate_series(1, 48) g))")"
check "rally_submit viejo en s2:nieve con regreso (Fito)" "1 1 true 80000" anon \
  "$(jq4 "rally_submit(:'PF'::uuid, 'Fito', 's2:nieve', 80000, 'r1', 'seco-regreso', array(select floor(80000.0 * g / 50)::int from generate_series(1, 50) g))")"
RS_BEFORE=$(psu <<'SQL'
select count(*) || ' ' || md5(coalesce(string_agg(x, chr(10) order by x), '')) from (select s::text as x from public.rally_scores s) t;
SQL
)
sed -n '/^-- INICIO BLOQUE OPCIONAL/,/^-- FIN BLOQUE OPCIONAL/p' "$ROOT/ranking/supabase-v3.sql" \
  | grep -v 'BLOQUE OPCIONAL' | sed 's/^-- //' > "$TMP/bloque.sql"
if grep -q '^insert into public.rally3_scores' "$TMP/bloque.sql"; then ok "el bloque opcional está comentado y se puede extraer"; else bad "el bloque opcional está comentado y se puede extraer" "no se encontró el insert"; fi
apply "bloque opcional ejecutado" "$TMP/bloque.sql"
check "copia el tiempo de Eva (r1 seco, 70000)" "1" su \
  "select count(*) from public.rally3_scores where player = :'PE'::uuid and stage = 'bosque' and car = 'r1' and wet = false and time_ms = 70000;"
check "no copia el tramo de regreso de Fito" "0" su "select count(*) from public.rally3_scores where player = :'PF'::uuid;"
check "no borra ni cambia rally_scores" "$RS_BEFORE" su \
  "select count(*) || ' ' || md5(coalesce(string_agg(x, chr(10) order by x), '')) from (select s::text as x from public.rally_scores s) t;"
apply "bloque opcional se puede repetir" "$TMP/bloque.sql"
check "repetir el bloque no duplica filas" "1" su \
  "select count(*) from public.rally3_scores where player = :'PE'::uuid;"

echo
echo "RESULTADO: $PASS OK, $FAIL FALLA"
[ "$FAIL" -eq 0 ]
