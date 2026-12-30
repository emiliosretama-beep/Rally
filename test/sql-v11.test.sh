#!/usr/bin/env bash
# Prueba ranking/supabase-v11.sql (repetición del ganador del reto) en un PostgreSQL 16 local; no se conecta a Supabase. Uso: bash test/sql-v11.test.sh
set -euo pipefail
R=$(cd "$(dirname "$0")/.." && pwd);B=/usr/lib/postgresql/16/bin;D=$(mktemp -d);BAD=0
chown postgres "$D";pg(){ (cd "$D" && runuser -u postgres -- "$@"); }
trap 'pg $B/pg_ctl -D "$D/db" -m immediate stop >/dev/null 2>&1||true;rm -rf "$D"' EXIT
pg $B/initdb -D "$D/db" -A trust -E UTF8 --locale=C >/dev/null
pg $B/pg_ctl -D "$D/db" -o "-c listen_addresses='' -k $D" -l "$D/log" -w start >/dev/null
sql(){ pg $B/psql -h "$D" -d postgres -v ON_ERROR_STOP=1 -qAt "$@"; }
an(){ sql -c "set role anon;select $1"; }
ok(){ if [[ "$2" == $3 ]];then echo "  OK    $1";else echo "  FALLA $1: ${2:0:400}";BAD=1;fi; }
U(){ printf '00000000-0000-4000-8000-%012d' "$1"; }
sql -c "create role anon nologin;create role authenticated nologin;"
for f in supabase supabase-v6 supabase-v7 supabase-v8 supabase-v9 supabase-v10;do sql < "$R/ranking/$f.sql" 2>/dev/null;done
sql -c "insert into rally_players(id,name) values('$(U 1)','Marta'),('$(U 2)','Luca'),('$(U 3)','Ana')"
W=$(sql -c "select rally6_week(now())");A=$((W-1));V=$((W-2))
H=$(sql -c "select md5(string_agg(pg_get_functiondef(oid),'|' order by oid)) from pg_proc where proname ~ '^rally[679]?_' or proname='rally10_on'")
for k in 1 2;do sql < "$R/ranking/supabase-v11.sql" 2>/dev/null;done
ok "aplicado dos veces, las funciones de antes no cambian" "$(sql -c "select md5(string_agg(pg_get_functiondef(oid),'|' order by oid)) from pg_proc where proname ~ '^rally[679]?_' or proname='rally10_on'")" "$H"
t(){ sql -c "insert into rally6_weekly(week,player,time_ms) values(rally7_week_key($1),'$(U $2)',$3) on conflict(week,player) do update set time_ms=excluded.time_ms"; }
D(){ printf 'z';printf "$1%.0s" $(seq 300); }
put(){ an "rally11_put('$(U $1)',$2,$3,'$4')"; }
t $W 1 100000;t $W 2 101000
ok "quien va primero la guarda" "$(put 1 $W 100000 "$(D A)")" '*"ok" : true*'
ok "el segundo no puede" "$(put 2 $W 101000 "$(D B)")" '*"error" : "first"*'
ok "ni inventando que hizo mejor tiempo" "$(put 2 $W 90000 "$(D B)")" '*"error" : "first"*'
t $W 2 99000;ok "si alguien lo rebasa, la nueva reemplaza a la anterior" "$(put 2 $W 99000 "$(D C)")" '*"ok" : true*'
ok "sólo queda una, la del más rápido" "$(sql -c "select count(*)||' '||max(time_ms)||' '||max(substr(data,2,1)) from rally11_replay")" "1 99000 C"
ok "mientras el reto sigue, nadie la puede ver" "$(an "rally11_get($W)")" '*"error" : "open"*'
ok "datos raros no entran" "$(put 2 $W 99000 "z<script>$(D A)")" '*"error" : "data"*'
ok "ni demasiado grandes" "$(sql -c "set role anon;select rally11_put('$(U 2)',$W,99000,'z'||repeat('A',400001))")" '*"error" : "data"*'
ok "ni semanas pasadas o futuras" "$(put 2 $((W-3)) 99000 "$(D A)")$(put 2 $((W+1)) 99000 "$(D A)")" '*"week"*"week"*'
t $A 3 98000;t $V 1 97000;sql -c "insert into rally11_replay values($A,'$(U 3)',98000,'$(D G)'),($V,'$(U 1)',97000,'$(D V)')"
ok "al terminar, sale la del ganador con su nombre" "$(an "rally11_get($A)")" '*"name" : "Ana", "time_ms" : 98000, "data" : "zGGG*'
t $A 2 97500;ok "si el ganador corrió con la versión vieja, sale quién fue pero sin repetición" "$(an "rally11_get($A)")" '*"name" : "Luca", "time_ms" : 97500, "data" : null*'
put 2 $W 99000 "$(D C)" >/dev/null;ok "lo de hace dos semanas se borra solo" "$(sql -c "select string_agg((week-$W)::text,',' order by week) from rally11_replay")" "-1,0"
ok "semana sin nadie" "$(an "rally11_get($((W-9)))")" '*"empty"*'
ok "con la clave pública no se lee la tabla" "$(an "count(*) from rally11_replay" 2>&1||true)" '*permission denied*'
ok "ni la función interna" "$(an "rally11_first($W)" 2>&1||true)" '*permission denied*'
exit $BAD
