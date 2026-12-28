#!/usr/bin/env bash
# Prueba ranking/supabase-v9.sql (ligas de amigos) en un PostgreSQL 16 local; no se conecta a Supabase. Uso: bash test/sql-v9.test.sh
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
for f in supabase supabase-v6 supabase-v7 supabase-v8;do sql < "$R/ranking/$f.sql" 2>/dev/null;done
sql -c "insert into rally_players(id,name) select ('00000000-0000-4000-8000-'||lpad(k::text,12,'0'))::uuid,'P'||k||'x' from generate_series(1,60) k"
antes(){ sql -c "select md5(string_agg(x,'|' order by x)) from (select pg_get_functiondef(oid) x from pg_proc where proname ~ '^rally[67]?_' union all select t::text from rally6_boards t union all select t::text from rally_players t) q"; }
H=$(antes);sql < "$R/ranking/supabase-v9.sql" 2>/dev/null
ok "no cambia funciones, límites ni pilotos de antes" "$(antes)" "$H"
W=$(sql -c "select rally6_week(now())");k(){ sql -c "select rally7_week_key($1)"; }
L=$(an "rally9_create('$(U 1)','Marta','Los del Barrio')");C=$(sed -n 's/.*"code" : "\([^"]*\)".*/\1/p' <<<"$L")
ok "crear devuelve la liga y su código" "$L" '*"name" : "Los del Barrio", "season" : 1, "week_no" : 1,*"total" : 1*"Marta"*"me" : true*'
ok "nombre de liga grosero" "$(an "rally9_create('$(U 1)','Marta','Puto el ultimo')")" '*league_name*'
ok "nombre de liga con código HTML" "$(an "rally9_create('$(U 1)','Marta','<b>x</b>')")" '*league_name*'
ok "nombre de liga largo" "$(an "rally9_create('$(U 1)','Marta','Una liga demasiado larga')")" '*league_name*'
ok "nombre de piloto inválido" "$(an "rally9_create('$(U 1)','x','Bien')")" '*"error" : "name"*'
ok "código que no existe" "$(an "rally9_join('$(U 2)','Luca','ZZZZZZ')")" '*"error" : "league"*'
ok "sin código" "$(an "rally9_join('$(U 2)','Luca',null)")" '*"error" : "league"*'
ok "entrar en minúsculas y con espacios" "$(an "rally9_join('$(U 2)','Luca',' ${C,,} ')")" '*"total" : 2*'
ok "entrar dos veces no duplica" "$(an "rally9_join('$(U 2)','Luca','$C')")" '*"total" : 2*'
ok "un piloto que nunca ha corrido puede entrar" "$(an "rally9_join('$(U 900)','Nando','$C')")" '*"total" : 3*'
ok "quien no está dentro no la ve" "$(an "rally9_league('$(U 5)','$C')")" '*"error" : "league"*'
ok "mis ligas" "$(an "rally9_mine('$(U 2)')")" "*\"code\" : \"$C\"*\"total\" : 3*"
ok "quien no tiene ligas" "$(an "rally9_mine('$(U 7)')")" '[]'
ok "no se enseña ningún id" "$(sql -c "set role anon;select rally9_league('$(U 1)','$C')::text||rally9_mine('$(U 1)')::text ~ '[0-9a-f]{8}-'")" f
# puntos: la liga lleva 5 semanas; la temporada 1 (4 semanas) terminó
S=$((W-4));sql -c "update rally9_leagues set start_week=$S where code='$C';update rally9_members set joined_week=$S where code='$C'"
t(){ sql -c "insert into rally6_weekly(week,player,time_ms) values(rally7_week_key($1),'$(U $2)',$3)"; }
t $S 1 90000;t $S 2 91000;t $S 5 80000;t $((S+1)) 1 91000;t $((S+1)) 2 90000;t $((S+1)) 900 95000;t $((S+2)) 2 90000;t $W 900 88000;t $W 2 89000
ok "temporada 1: Luca 68 y dos victorias, Marta 43, Nando 15; el de fuera no cuenta" "$(sql -c "select string_agg(p.name||' '||pts||' '||wins||' '||rank,', ' order by rank) from rally9_table('$C',$S) t join rally_players p on p.id=t.player")" "Luca 68 2 1, Marta 43 1 2, Nando 15 0 3"
ok "temporada 2 empieza de cero, con el campeón anterior" "$(an "rally9_league('$(U 1)','$C')")" '*"season" : 2, "week_no" : 1,*"rank" : 1, "name" : "Nando", "pts" : 25, "wins" : 1, "week_ms" : 88000*"rank" : 2, "name" : "Luca", "pts" : 18*"rank" : 3, "name" : "Marta", "pts" : 0, "wins" : 0, "week_ms" : null, "me" : true*"champ" : \["Luca"\]*'
sql -c "update rally9_members set joined_week=$((S+2)) where player='$(U 2)'"
ok "sólo cuentan las semanas desde que entraste" "$(sql -c "select string_agg(p.name||' '||pts,', ' order by rank,p.name) from rally9_table('$C',$S) t join rally_players p on p.id=t.player")" "Marta 50, Luca 25, Nando 18"
t $((S+3)) 1 99000;sql -c "insert into rally6_weekly select week,'$(U 900)',time_ms from rally6_weekly where week=rally7_week_key($((S+3)))"
ok "empate exacto: los dos se llevan los puntos del puesto" "$(sql -c "select string_agg(p.name||' '||pts,', ' order by rank,p.name) from rally9_table('$C',$S) t join rally_players p on p.id=t.player")" "Marta 75, Nando 43, Luca 25"
# topes
for i in $(seq 10 36);do an "rally9_join('$(U $i)','P$i','$C')" >/dev/null;done
ok "caben 30" "$(an "rally9_mine('$(U 1)')")" '*"total" : 30*';ok "el 31 no entra" "$(an "rally9_join('$(U 40)','Tarde','$C')")" '*full*'
for i in 1 2 3 4;do an "rally9_create('$(U 1)','Marta','Liga $i')" >/dev/null;done
ok "máximo 5 ligas por piloto" "$(an "rally9_create('$(U 1)','Marta','Liga 6')")" '*many*'
X=$(an "rally9_create('$(U 50)','Ana','Otra')"|sed -n 's/.*"code" : "\([^"]*\)".*/\1/p');ok "tampoco entrando a otra" "$(an "rally9_join('$(U 1)','Marta','$X')")" '*many*'
ok "nadie saca a otro: salir sólo te quita a ti" "$(an "rally9_leave('$(U 51)','$X')")$(an "rally9_mine('$(U 50)')")" '*"total" : 1*'
an "rally9_leave('$(U 50)','$X')" >/dev/null;ok "la liga vacía se quita" "$(sql -c "select count(*) from rally9_leagues where code='$X'")" 0
N=$(sql -c "select count(*) from rally6_weekly");an "rally9_leave('$(U 2)','$C')" >/dev/null;ok "salir no toca los tiempos" "$(sql -c "select count(*) from rally6_weekly")" "$N"
an "rally9_leave('$(U 1)','$C')" >/dev/null;ok "si se va quien la creó, la liga sigue" "$(an "rally9_mine('$(U 900)')")" '*"total" : 28*'
sql -c "insert into rally9_leagues(code,name,start_week) select 'AAA'||translate(lpad(k::text,3,'0'),'01','XY'),'L',1 from generate_series(1,130) k"
ok "tope general de ligas por hora" "$(an "rally9_create('$(U 55)','Eva','Nueva')")" '*busy*'
for q in rally9_leagues rally9_members;do ok "con la clave pública no se lee $q" "$(sql -c "set role anon;select * from $q" 2>&1||true)" '*permission denied*';done
ok "ni se llama a la función interna" "$(an "count(*) from rally9_table('$C',1)" 2>&1||true)" '*permission denied*'
M=$(sql -c "select count(*) from rally9_members");sql < "$R/ranking/supabase-v9.sql" 2>/dev/null;ok "aplicarlo dos veces no pierde ligas" "$(sql -c "select count(*) from rally9_members")" "$M"
[[ $BAD = 0 ]] && echo "TODO OK" || { echo "HAY FALLOS";exit 1; }
