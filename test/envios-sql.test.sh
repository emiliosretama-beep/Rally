#!/usr/bin/env bash
# Pasa envíos REALES del juego (test/envios-reales.js) por ranking/supabase-v3.sql en un PostgreSQL 16 local:
# el servidor tiene que aceptar los 66 (11 tramos × 3 coches × seco/mojado). No se conecta a Supabase.
# Uso: bash test/envios-sql.test.sh envios.json
set -euo pipefail
J=$(readlink -f "$1");R=$(cd "$(dirname "$0")/.." && pwd);B=/usr/lib/postgresql/16/bin;D=$(mktemp -d)
chown postgres "$D";pg(){ (cd "$D" && runuser -u postgres -- "$@"); }
trap 'pg $B/pg_ctl -D "$D/db" -m immediate stop >/dev/null 2>&1||true;rm -rf "$D"' EXIT
pg $B/initdb -D "$D/db" -A trust -E UTF8 --locale=C >/dev/null
pg $B/pg_ctl -D "$D/db" -o "-c listen_addresses='' -k $D" -l "$D/log" -w start >/dev/null
sql(){ pg $B/psql -h "$D" -d postgres -v ON_ERROR_STOP=1 -qAt "$@"; }
sql -c "create role anon nologin;create role authenticated nologin;"
sql < "$R/ranking/supabase.sql";sql < "$R/ranking/supabase-v3.sql"
python3 -I - "$J" > "$D/in.sql" <<'PY'
import json,sys,uuid
q=lambda s:"'"+str(s).replace("'","''")+"'"
print("set role anon;")
for b in json.load(open(sys.argv[1])):
    print("select %s||' '||public.rally3_submit(%s,%s,%s,%s,%s,%d,%s,array[%s]::int[])::text;"%(q(f"{b['p_stage']} {b['p_car']} {'mojado' if b['p_wet'] else 'seco'}"),q(uuid.uuid4()),q(b['p_name']),q(b['p_stage']),q(b['p_car']),str(b['p_wet']).lower(),b['p_time_ms'],q(b['p_cond']),','.join(map(str,b['p_cp']))))
PY
sql < "$D/in.sql" > "$D/out";OK=$(grep -c '"improved" : true' "$D/out"||true);N=$(wc -l < "$D/out")
grep -v '"improved" : true' "$D/out"||true
echo "aceptados $OK de $N; tablas con tiempos: $(sql -c 'select count(*) from (select distinct stage,car,wet from public.rally3_scores) x')"
[ "$OK" = 66 ] && [ "$N" = 66 ]
