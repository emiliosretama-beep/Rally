#!/usr/bin/env bash
# Prueba ranking/supabase-v8.sql (sobre la v7) en un PostgreSQL 16 local; no se conecta a Supabase.
# Pasa los 264 envíos REALES del juego (12 carros × 11 tramos × seco/mojado), el reto y los intentos de trampa, encima de una base con tiempos viejos.
# Antes: node test/envios-reales.js envios.json ; VOLCADO=reto.json node test/reto.test.js
# Uso: bash test/sql-v8.test.sh envios.json reto.json
set -euo pipefail
J=$(readlink -f "$1");K=$(readlink -f "$2");R=$(cd "$(dirname "$0")/.." && pwd);B=/usr/lib/postgresql/16/bin;D=$(mktemp -d);BAD=0
chown postgres "$D";pg(){ (cd "$D" && runuser -u postgres -- "$@"); }
trap 'pg $B/pg_ctl -D "$D/db" -m immediate stop >/dev/null 2>&1||true;rm -rf "$D"' EXIT
pg $B/initdb -D "$D/db" -A trust -E UTF8 --locale=C >/dev/null
pg $B/pg_ctl -D "$D/db" -o "-c listen_addresses='' -k $D" -l "$D/log" -w start >/dev/null
sql(){ pg $B/psql -h "$D" -d postgres -v ON_ERROR_STOP=1 -qAt "$@"; }
ok(){ if [[ "$2" == $3 ]];then echo "  OK    $1";else echo "  FALLA $1: ${2:0:300}";BAD=1;fi; }
P=00000000-0000-4000-8000-0000000000
sql -c "create role anon nologin;create role authenticated nologin;"
sql < "$R/ranking/supabase.sql" 2>/dev/null
sql -c "insert into rally_players(id,name) values('${P}01','Vieja');insert into rally_scores(board,player,time_ms,car,cond) values('s2:bosque','${P}01',90000,'r1','dia')"
huella(){ sql -c "select md5(string_agg(x,'|' order by x)) from (select proname||pg_get_functiondef(oid) x from pg_proc where proname ~ '^rally_' union all select t::text from rally_scores t union all select t::text from rally_boards t) q"; }
sql < "$R/ranking/supabase-v6.sql" 2>/dev/null
sql -c "insert into rally6_scores(stage,car,wet,player,time_ms,cond) values('desierto','r1',false,'${P}01',120000,'dia')"
viejo(){ sql -c "select md5(string_agg(x,'|' order by x)) from (select pg_get_functiondef(oid) x from pg_proc where proname ~ '^rally6_' union all select t::text from rally6_boards t where stage not in ('grecia','rally2') and car<>'subito' union all select t::text from rally6_scores t where player='${P}01') q"; }
H=$(huella);H6=$(viejo)
sql < "$R/ranking/supabase-v7.sql" 2>/dev/null
ok "la v7 no cambia nada de la v6 (funciones, límites y tiempos)" "$(viejo)" "$H6"
siete(){ sql -c "select md5(string_agg(x,'|' order by x)) from (select pg_get_functiondef(oid) x from pg_proc where proname ~ '^rally' union all select t::text from rally6_boards t where car<>'subito' union all select t::text from rally6_scores t union all select t::text from rally_players t) q"; }
H7=$(siete);sql < "$R/ranking/supabase-v8.sql" 2>/dev/null
ok "la v8 no cambia nada de la v7 (funciones, límites y tiempos)" "$(siete)" "$H7"
ok "se aplica encima de la v7" "$(sql -c 'select count(*)||$$ $$||count(distinct car) from rally6_boards')" "332 12"
python3 -I - "$J" "$K" "$D" <<'PY'
import json,sys,uuid
q=lambda s:"'"+str(s).replace("'","''")+"'"
arr=lambda c:"array[%s]::int[]"%','.join(map(str,c))
E=json.load(open(sys.argv[1]));D=sys.argv[3]
def envio(b,pl,**k):
    b=dict(b,**k);return "public.rally7_submit(%s,%s,%s,%s,%s,%d,%s,%s)"%(q(pl),q(b['p_name']),q(b['p_stage']),q(b['p_car']),str(b['p_wet']).lower(),b['p_time_ms'],q(b['p_cond']),arr(b['p_cp']))
with open(D+'/in.sql','w') as f:
    print('set role anon;',file=f)
    for i,b in enumerate(E):print("select %s||' '||%s::text;"%(q(b['p_stage']+' '+b['p_car']+' '+str(b['p_wet'])),envio(b,uuid.uuid4(),p_name='P%d'%i)),file=f)
b=next(x for x in E if x['p_stage']=='bosque' and x['p_car']=='coloso' and not x['p_wet']);T='00000000-0000-4000-8000-0000000000cc';cp=b['p_cp'];t=b['p_time_ms']
d=[y-x for x,y in zip([0]+cp,cp)];u=[int(t/len(cp)*.98*(i+1)) for i in range(len(cp))]
casos={'tiempo imposible':(dict(p_time_ms=40000),'time'),'carro inventado':(dict(p_car='ferrari'),'board'),'tramo inventado':(dict(p_stage='luna'),'board'),'faltan parciales':(dict(p_cp=cp[:20]),'cp'),
 'parciales iguales':(dict(p_cp=u),'cp'),'parciales desordenados':(dict(p_cp=cp[:9]+[cp[10],cp[9]]+cp[11:]),'cp'),'salida imposible':(dict(p_cp=[900]+cp[1:]),'cp'),'40 m imposibles':(dict(p_cp=cp[:20]+[cp[19]+100]+cp[21:]),'cp'),
 'clima que no cuadra':(dict(p_cond='dia-lluvia'),'cond'),'tramo de regreso':(dict(p_cond='dia-regreso'),'cond'),'nombre grosero':(dict(p_name='puto amo'),'name')}
with open(D+'/malos.sql','w') as f:
    print('set role anon;',file=f)
    for n,(k,e) in casos.items():print("select %s||'|'||%s||'|'||(%s->>'error');"%(q(n),q(e),envio(b,T,**k)),file=f)
S=['bosque','nieve','asfalto','grecia','colinas'];g=lambda c,w:[next(x for x in E if x['p_stage']==s and x['p_car']==c and x['p_wet']==w)['p_time_ms'] for s in S]
r=g('subito',True);ry=dict(p_name='Rallista',p_stage='rally2',p_car='subito',p_wet=True,p_time_ms=sum(r),p_cond='otono:nr',p_cp=r)
open(D+'/rally.sql','w').write('set role anon;select '+envio(ry,T)+';')
open(D+'/rallymal.sql','w').write('set role anon;select '+envio(ry,T,p_time_ms=sum(r)-5000)+';')
w=json.load(open(sys.argv[2]));open(D+'/w','w').write('%d %d %s\n'%(w['p_week'],w['p_time_ms'],','.join(map(str,w['p_cp']))))
PY
sql < "$D/in.sql" > "$D/out";ok "acepta los 264 envíos reales" "$(grep -c '"improved" : true' "$D/out") de $(wc -l < "$D/out")" "264 de 264";{ grep -v '"improved" : true' "$D/out"||true; } | head -5
sql < "$D/malos.sql" > "$D/m";while IFS='|' read -r n e g;do ok "rechaza: $n ($e)" "$g" "$e";done < "$D/m"
ok "las trampas no dejan ni jugador ni tiempo" "$(sql -c "select count(*) from rally_players where id='${P}cc'")" 0
ok "un carro: sólo él" "$(sql -c "set role anon;select t->>'total'||' '||(t->'top'->0->>'car') from public.rally6_top('bosque',array['saeta'],false,null) t")" "1 saeta"
ok "una categoría: los cinco Legend, el más rápido arriba" "$(sql -c "set role anon;select t->>'total'||' '||(t->'top'->0->>'car') from public.rally6_top('bosque',array['coloso','centella','subito','saeta','coyote'],false,null) t")" "5 coloso"
ok "todos: los doce" "$(sql -c "set role anon;select t->>'total' from public.rally6_top('bosque',null,false,null) t")" 12
sql -c "insert into rally_players(id,name) values('${P}dd','Doble');insert into rally6_scores(stage,car,wet,player,time_ms,cond) values('bosque','r1',false,'${P}dd',90000,'dia'),('bosque','lino',false,'${P}dd',150000,'dia')"
ok "quien corre con dos carros sale una vez, con el mejor" "$(sql -c "set role anon;select t->>'total'||' '||(t->'me'->>'car')||' '||(t->'me'->>'rank') from public.rally6_top('bosque',null,false,'${P}dd') t")" "13 r1 1"
V=$(sql -c "set role anon;select public.rally7_submit('${P}ee','Nueva','bosque','r1',false,p.t,'dia',p.c)::text from (select $(sed -n "s/^select 'bosque r1 False'.*,\([0-9]*\),'dia',\(array[^)]*\)).*/\1 t, \2 c/p" "$D/in.sql")) p")
ok "la meta dice quién va delante y por cuánto" "$V" '*"ahead" : {"name" : "Doble", "gap_ms" : *'
ok "y no se enseña ningún id" "$(sql -c "set role anon;select public.rally6_top('bosque',null,false,'${P}dd')::text ~ '[0-9a-f]{8}-'")" f
ok "rally: un total que no suma se rechaza" "$(sql < "$D/rallymal.sql")" '*"cp"*'
ok "rally de cinco con el Súbito, mojado" "$(sql < "$D/rally.sql")" '*"rank" : 1, "total" : 1*'
sql -c "select w||'|'||c.stage||'|'||c.car||'|'||c.wet||'|'||c.cond from generate_series(2900,7519) w, public.rally7_challenge(w) c order by w" > "$D/sem"
ok "reto: 4620 semanas iguales en el juego y en el servidor" "$(cmp "$D/sem" "$K.semanas" && echo igual)" igual
read -r W T CP < "$D/w";env_(){ sql -c "set role anon;select public.rally7_week_submit('${P}$1','$2',$3,$4,array[$CP]::int[])"; }
ok "reto: acepta el envío real" "$(env_ aa Emi $W $T)" '*"rank" : 1, "total" : 1,*"improved" : true*'
ok "reto: un segundo envío inmediato se frena" "$(env_ aa Emi $W $T)" '*rate*'
sql -c "update rally_players set last_stage_at=now()-interval '5 minutes'";ok "reto: otro piloto va segundo" "$(env_ bb Rival $W $((T+500)))" '*"rank" : 2, "total" : 2*'
ok "reto: rechaza una semana vieja y una futura" "$(env_ cc X1 $((W-2)) $T)$(env_ cc X1 $((W+1)) $T)" '*week*week*'
ok "reto: la lista marca al jugador" "$(sql -c "set role anon;select public.rally7_week_top($W,'${P}bb')")" '*"Emi"*"me" : false*"Rival"*"me" : true*'
for t in rally6_boards rally6_scores rally6_weekly rally_players;do ok "con la clave pública no se lee $t" "$(sql -c "set role anon;select * from public.$t" 2>&1||true)" '*permission denied*';done
ok "ni se llama a las funciones internas" "$(sql -c 'set role anon;select public.rally7_challenge(3000)' 2>&1||true)" '*permission denied*'
N=$(sql -c 'select md5(string_agg(t::text,$$|$$ order by t::text)) from rally6_scores t');sql < "$R/ranking/supabase-v8.sql" 2>/dev/null
ok "aplicarlo dos veces no pierde tiempos" "$(sql -c 'select md5(string_agg(t::text,$$|$$ order by t::text)) from rally6_scores t')" "$N"
ok "lo de antes sigue idéntico (tiempos, límites y funciones)" "$(huella)" "$H"
ok "y la v6 también" "$(viejo)" "$H6"
ok "la semana de Dunas rojas se guarda aparte" "$(sql -c 'select rally7_week_key(2975)||$$ $$||rally7_week_key(2974)')" "1002975 2974"
[ $BAD = 0 ] && echo "TODO OK";exit $BAD
