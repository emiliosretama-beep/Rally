#!/usr/bin/env bash
# Prueba ranking/supabase-v10.sql (tablas de tramos y carros nuevos) en un PostgreSQL 16 local; no se conecta a Supabase. Uso: bash test/sql-v10.test.sh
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
for f in supabase supabase-v6 supabase-v7 supabase-v8 supabase-v9;do sql < "$R/ranking/$f.sql" 2>/dev/null;done
sql -c "insert into rally_players(id,name) values('$(U 1)','Marta');insert into rally6_scores(stage,car,wet,player,time_ms,cond) values('portugal','r2',false,'$(U 1)',99000,'dia')"
antes(){ sql -c "select md5(string_agg(x,'|' order by x)) from (select pg_get_functiondef(oid) x from pg_proc where proname ~ '^rally[679]?_' and proname<>'rally7_challenge' union all select t::text from rally6_boards t where not (stage in ('aalto','bjork','brise','cerdeiro','coed','corneilles','cwm','elatos','kakia','portugal2','steinplatte','terra','weinhalde','xisto') or car in ('yarara1','yarara2','mitico','lino206')) union all select t::text from rally6_scores t) q"; }
reto(){ sql -c "select md5(string_agg(rally7_challenge(w)::text,'|' order by w)) from generate_series($1,$2) w"; }
H=$(antes);C=$(reto 2900 2982);N=$(sql -c "select count(*) from rally6_boards")
ok "antes no existe rally10_on" "$(sql -c "select count(*) from pg_proc where proname='rally10_on'")" 0
for k in 1 2;do sql < "$R/ranking/supabase-v10.sql" 2>/dev/null;done
ok "aplicado dos veces, nada de lo de antes cambia" "$(antes)" "$H"
ok "el reto es el mismo hasta la semana 2982" "$(reto 2900 2982)" "$C"
ok "la semana 2983 es el Portugal rehecho y el resto no cambia" "$(sql -c "select string_agg(distinct (rally7_challenge(w)).stage,',' order by (rally7_challenge(w)).stage) from generate_series(2983,3060) w")" 'asfalto,bosque,colinas,finlandia,grecia,montecarlo,nieve,portugal2,riudecanyes,suecia,vallserena'
ok "suma 536 tablas" "$(sql -c "select count(*)-$N from rally6_boards")" 536
ok "los 24 tramos y el rally clásico, con 16 carros y dos pisos" "$(sql -c "select count(*) from (select stage from rally6_boards group by stage having count(*)=32) q")" 25
ok "el juego puede preguntar" "$(an 'rally10_on()')" t
ok "límites con sentido" "$(sql -c "select count(*) from rally6_boards where stage not in ('rally','rally2') and not (min_ms>30000 and cp_count>20 and first_ms>1000 and seg_ms>300 and win_ms>seg_ms*8)")" 0
P=$(python3 - "$R/test/limites-v10.json" <<'P'
import json,sys
m=json.load(open(sys.argv[1]))['terra:yarara1:seco'];n=m['cps'];t=m['best']*1050;a=m['first']*1000+300;d=(t-a-400)/(n-1);c=[int(a+d*i+(120 if i%2 else -120)) for i in range(n)];print(int(t),'{'+','.join(map(str,c))+'}')
P
);read -r T CP <<<"$P"
ok "un tiempo creíble en Terra Blanca con el Yarará R1 entra" "$(an "rally7_submit('$(U 1)','Marta','terra','yarara1',false,$T,'dia','$CP')")" '*"rank" : 1, "total" : 1*'
ok "y sale en su tabla" "$(an "rally6_top('terra',array['yarara1'],false,'$(U 1)',10)")" "*Marta*$T*"
ok "uno imposible no" "$(an "rally7_submit('$(U 2)','Luca','terra','yarara1',false,30000,'dia','$CP')")" '*"error" : "time"*'
exit $BAD
