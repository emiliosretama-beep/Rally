#!/usr/bin/env bash
# Prueba ranking/supabase-v12.sql (tablas de Argentina) en un PostgreSQL 16 local; no se conecta a Supabase. Uso: bash test/sql-v12.test.sh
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
for f in supabase supabase-v6 supabase-v7 supabase-v8 supabase-v9 supabase-v10 supabase-v11;do sql < "$R/ranking/$f.sql" 2>/dev/null;done
sql -c "insert into rally_players(id,name) values('$(U 1)','Marta');insert into rally6_scores(stage,car,wet,player,time_ms,cond) values('bosque','r2',false,'$(U 1)',99000,'dia')"
# todo lo de antes: funciones, límites, tiempos, permisos y el reto de 200 semanas
antes(){ sql -c "select md5(string_agg(x,'|' order by x)) from (select pg_get_functiondef(oid)||coalesce(proacl::text,'') x from pg_proc where proname ~ '^rally[0-9]*_' and proname<>'rally12_on' union all select t::text from rally6_boards t where stage not in ('tala','condor','giulio') union all select s::text from rally6_scores s union all select rally7_challenge(w)::text from generate_series(2900,3100) w) q"; }
H=$(antes);N=$(sql -c "select count(*) from rally6_boards")
CP0='{1,2}'
ok "antes, Argentina no tiene tabla" "$(an "rally7_submit('$(U 1)','Marta','tala','r1',false,90000,'dia','$CP0')")" '*"error" : "board"*'
ok "antes no existe rally12_on" "$(sql -c "select count(*) from pg_proc where proname='rally12_on'")" 0
for k in 1 2;do sql < "$R/ranking/supabase-v12.sql" 2>/dev/null;done
ok "aplicado dos veces, nada de lo de antes cambia" "$(antes)" "$H"
ok "suma 96 tablas" "$(sql -c "select count(*)-$N from rally6_boards")" 96
ok "los tres tramos, con 16 carros y dos pisos" "$(sql -c "select string_agg(stage||n,',' order by stage) from (select stage,count(*) n from rally6_boards where stage in ('tala','condor','giulio') group by stage) q")" 'condor32,giulio32,tala32'
ok "el juego puede preguntar" "$(an 'rally12_on()')" t
ok "límites con sentido" "$(sql -c "select count(*) from rally6_boards where stage in ('tala','condor','giulio') and not (min_ms>30000 and cp_count>20 and first_ms>1000 and seg_ms>300 and win_ms>seg_ms*8)")" 0
J=10;for T3 in tala:yarara1:seco condor:fiera:mojado giulio:r2:seco;do J=$((J+1));IFS=: read -r ST CA CL <<<"$T3";W=false;CO=dia;[ $CL = mojado ]&&W=true&&CO=dia-lluvia
P=$(python3 - "$R/test/limites-v12.json" "$T3" <<'P'
import json,sys
m=json.load(open(sys.argv[1]))[sys.argv[2]];n=m['cps'];t=m['best']*1050;a=m['first']*1000+300;d=(t-a-400)/(n-1);c=[int(a+d*i+(120 if i%2 else -120)) for i in range(n)];print(int(t),'{'+','.join(map(str,c))+'}')
P
);read -r T CP <<<"$P"
ok "$ST con $CA: un tiempo creíble entra" "$(an "rally7_submit('$(U $J)','Marta','$ST','$CA',$W,$T,'$CO','$CP')")" '*"rank" : 1, "total" : 1*'
ok "$ST: y sale en su tabla" "$(an "rally6_top('$ST',array['$CA'],$W,'$(U $J)',10)")" "*Marta*$T*"
ok "$ST: uno imposible no" "$(an "rally7_submit('$(U 2)','Luca','$ST','$CA',$W,30000,'$CO','$CP')")" '*"error" : "time"*'
ok "$ST: uno de regreso tampoco" "$(an "rally7_submit('$(U 2)','Luca','$ST','$CA',$W,$T,'$CO-regreso','$CP')")" '*"error" : "cond"*';done
[ $BAD = 0 ]&&echo "TODO OK"
exit $BAD
