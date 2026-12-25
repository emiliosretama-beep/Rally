// Escribe ranking/supabase-v7.sql: añade Petrovouni (Grecia) y el Rally clásico nuevo SIN tocar nada de lo que ya hay.
// Las funciones rally7_… se sacan del propio supabase-v6.sql, así que validan exactamente igual.
// Uso: node test/medir-limites.js > test/limites-v7.json && node ranking/generar-v7.js
const fs=require('fs'),path=require('path'),R=f=>path.join(__dirname,'..',f),V6=fs.readFileSync(R('ranking/supabase-v6.sql'),'utf8');
const L=JSON.parse(fs.readFileSync(R('test/limites-v7.json'),'utf8')),RALLY=['bosque','nieve','asfalto','grecia','colinas'],filas=[],min={},carros=new Set();
const v6=JSON.parse(fs.readFileSync(R('test/limites-v6.json'),'utf8'));for(const k in L)if(!k.startsWith('grecia:')&&JSON.stringify(L[k])!==JSON.stringify(v6[k]))throw Error('cambió un tramo que ya tiene tabla: '+k);
for(const [k,m] of Object.entries(L).sort((a,b)=>a[0]<b[0]?-1:1)){const [st,car,w]=k.split(':');carros.add(car);min[k]=Math.floor(m.best*720/100)*100;
  if(st==='grecia')filas.push(`  ('grecia', '${car}', ${w==='mojado'}, ${min[k]}, ${m.cps}, ${Math.round(m.first*700)}, ${Math.round(m.seg*600)}, ${Math.round(m.win*650)})`);}
for(const car of [...carros].sort())for(const w of ['seco','mojado'])filas.push(`  ('rally2', '${car}', ${w==='mojado'}, ${RALLY.reduce((a,s)=>a+min[s+':'+car+':'+w],0)}, null, null, null, null)`);
const saca=n=>{const i=V6.indexOf('create or replace function public.rally6_'+n+'(');if(i<0)throw Error(n);const j=Math.min(...['\nend $$;\n','\n$$;\n'].map(f=>V6.indexOf(f,i)).filter(k=>k>0));return V6.slice(i,V6.indexOf(';\n',j+1)+1);};
const cambia=(s,L)=>{for(const [a,b,n=1] of L){if(s.split(a).length!==n+1)throw Error((s.split(a).length-1)+' veces: '+a);s=s.split(a).join(b);}return s;};
const submit=cambia(saca('submit'),[['public.rally6_submit','public.rally7_submit'],["p_stage = 'rally'","p_stage = 'rally2'"],["'desierto'","'grecia'"]]);
const reto=cambia(saca('challenge'),[['public.rally6_challenge','public.rally7_challenge'],["'desierto'","'grecia'"]]);
const wsub=cambia(saca('week_submit'),[['public.rally6_week_submit','public.rally7_week_submit'],['public.rally6_challenge','public.rally7_challenge'],['public.rally6_submit','public.rally7_submit'],['improved boolean := false; rk int','improved boolean := false; wk int := public.rally7_week_key(p_week); rk int'],['s.week = p_week','s.week = wk',3],['s2.week = p_week','s2.week = wk'],['values (p_week, p_player','values (wk, p_player']]);
const wtop=cambia(saca('week_top'),[['public.rally6_week_top','public.rally7_week_top'],['s.week = p_week','s.week = public.rally7_week_key(p_week)']]);
const F=['rally7_submit(uuid, text, text, text, boolean, int, text, int[])','rally7_week_submit(uuid, text, int, int, int[])','rally7_week_top(int, uuid, int)'];
fs.writeFileSync(R('ranking/supabase-v7.sql'),`-- Born to Rally · Petrovouni (Grecia) en lugar de Dunas rojas · PostgreSQL / Supabase
-- Pega este archivo en Supabase → SQL Editor → Run. Necesita que supabase-v6.sql ya esté aplicado.
-- Qué hace: suma ${filas.length} filas a rally6_boards (Grecia y el Rally clásico nuevo) y crea las funciones rally7_…
-- No borra nada (no hay drop, truncate ni delete) y no cambia ninguna función ni ningún tiempo: la versión anterior del juego
-- sigue funcionando igual, con Dunas rojas. Los tiempos de los otros diez tramos son los mismos para las dos versiones.
-- Se puede repetir sin perder tiempos. Lo escribe ranking/generar-v7.js: no lo edites a mano.

insert into public.rally6_boards (stage, car, wet, min_ms, cp_count, first_ms, seg_ms, win_ms) values
${filas.join(',\n')}
on conflict (stage, car, wet) do update set
  min_ms = excluded.min_ms, cp_count = excluded.cp_count, first_ms = excluded.first_ms,
  seg_ms = excluded.seg_ms, win_ms = excluded.win_ms;

-- Igual que rally6_submit; el Rally clásico nuevo se llama 'rally2' y lleva Grecia en vez de Dunas rojas
${submit}

-- Reto semanal. TIENE QUE SER IGUAL que retoDe() del juego (lo comprueba test/sql-v7.test.sh)
${reto}

-- Las semanas que antes eran de Dunas rojas se guardan aparte, para no mezclar tiempos de dos tramos distintos
create or replace function public.rally7_week_key(p_week int) returns int
language sql immutable set search_path = public as $$
  select case when p_week % 11 = 5 then p_week + 1000000 else p_week end $$;

${wsub}

${wtop}

-- Permisos: con la clave pública sólo se pueden llamar las tres funciones del juego
revoke all on function public.rally7_challenge(int) from public, anon, authenticated;
revoke all on function public.rally7_week_key(int) from public, anon, authenticated;
${F.map(f=>`revoke all on function public.${f} from public, anon, authenticated;\ngrant execute on function public.${f} to anon, authenticated;`).join('\n')}
`);console.log(filas.length+' tablas nuevas');
