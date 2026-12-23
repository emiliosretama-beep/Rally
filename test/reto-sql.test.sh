#!/usr/bin/env bash
# Pasa por ranking/supabase-v4-reto.sql un envío REAL del juego y compara el calendario del juego con el del servidor.
# PostgreSQL 16 local; no se conecta a Supabase. Antes: VOLCADO=reto.json node test/reto.test.js
# Uso: bash test/reto-sql.test.sh reto.json
set -euo pipefail
J=$(readlink -f "$1");R=$(cd "$(dirname "$0")/.." && pwd);B=/usr/lib/postgresql/16/bin;D=$(mktemp -d);BAD=0
chown postgres "$D";pg(){ (cd "$D" && runuser -u postgres -- "$@"); }
trap 'pg $B/pg_ctl -D "$D/db" -m immediate stop >/dev/null 2>&1||true;rm -rf "$D"' EXIT
pg $B/initdb -D "$D/db" -A trust -E UTF8 --locale=C >/dev/null
pg $B/pg_ctl -D "$D/db" -o "-c listen_addresses='' -k $D" -l "$D/log" -w start >/dev/null
sql(){ pg $B/psql -h "$D" -d postgres -v ON_ERROR_STOP=1 -qAt "$@"; }
ok(){ if [[ "$2" == $3 ]];then echo "  OK    $1";else echo "  FALLA $1: $2";BAD=1;fi; }
sql -c "create role anon nologin;create role authenticated nologin;"
for f in supabase supabase-v3 supabase-v4-reto supabase-v4-reto;do sql < "$R/ranking/$f.sql" 2>/dev/null;done
sql -c "select w||'|'||c.stage||'|'||c.car||'|'||c.wet||'|'||c.cond from generate_series(2900,7519) w, public.rally4_challenge(w) c order by w" > "$D/sem"
ok "4620 semanas iguales en el juego y en el servidor" "$(cmp "$D/sem" "$J.semanas" && echo igual)" igual
ok "todas las semanas tienen límites en la tabla v3" "$(sql -c "select count(*) from generate_series(2900,7519) w, public.rally4_challenge(w) c left join public.rally3_boards b on b.stage=c.stage and b.car=c.car and b.wet=c.wet where b.stage is null")" 0
ok "la semana cambia el lunes a las 00:00 UTC" "$(sql -c "select public.rally4_week('2026-12-20 23:59:59+00')||' '||public.rally4_week('2026-12-21 00:00:00+00')")" "2972 2973"
read -r W T CP < <(python3 -I -c "import json,sys;b=json.load(open(sys.argv[1]));print(b['p_week'],b['p_time_ms'],','.join(map(str,b['p_cp'])))" "$J")
env_(){ sql -c "set role anon;select public.rally4_submit('00000000-0000-4000-8000-0000000000$1','$2',$3,$4,array[$CP]::int[])"; }
espera(){ sql -c "update public.rally_players set last_stage_at=now()-interval '5 minutes'"; }
ok "acepta el envío real del juego" "$(env_ aa Emilio $W $T)" '*"rank" : 1, "total" : 1,*"improved" : true*'
ok "un segundo envío inmediato se frena" "$(env_ aa Emilio $W $T)" '*rate*';espera
ok "un tiempo peor no cambia tu marca" "$(env_ aa Emilio $W $((T+900)))" "*\"best_ms\" : $T, \"improved\" : false*"
ok "otro piloto más lento va segundo" "$(env_ bb Rival $W $((T+500)))" '*"rank" : 2, "total" : 2*'
ok "rechaza una semana vieja" "$(env_ cc Viejo $((W-2)) $T)" '*week*'
ok "rechaza una semana futura" "$(env_ cc Futuro $((W+1)) $T)" '*week*'
ok "rechaza un tiempo imposible" "$(env_ cc Tramposo $W 20000)" '*time*'
ok "la pasada también cuenta en la tabla normal" "$(sql -c 'select count(*) from public.rally3_scores')" 2
ok "la clasificación marca al jugador" "$(sql -c "set role anon;select public.rally4_top($W,'00000000-0000-4000-8000-0000000000bb',10)")" '*"name" : "Emilio"*"me" : false*"name" : "Rival"*"me" : true*'
ok "con la clave pública no se lee la tabla" "$(sql -c 'set role anon;select * from public.rally4_weekly' 2>&1||true)" '*permission denied*'
[ $BAD = 0 ] && echo "TODO OK";exit $BAD
