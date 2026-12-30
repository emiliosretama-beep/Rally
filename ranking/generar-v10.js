// Escribe ranking/supabase-v10.sql: SUMA las tablas de los tramos nuevos (y del Serra das Fragas rehecho, 'portugal2') y de los cuatro carros nuevos.
// Uso: SOLO=v10 node test/medir-limites.js > test/limites-v10.json && node ranking/generar-v10.js
const fs=require('fs'),path=require('path'),R=f=>path.join(__dirname,'..',f),L=JSON.parse(fs.readFileSync(R('test/limites-v10.json'),'utf8')),V7=fs.readFileSync(R('ranking/supabase-v7.sql'),'utf8');
const RALLY=['bosque','nieve','asfalto','grecia','colinas'],NUEVOS=['yarara1','yarara2','mitico','lino206'],DESDE=2983,filas=[],min={},carros=new Set(),tramos=new Set();
for(const [k,m] of Object.entries(L).sort((a,b)=>a[0]<b[0]?-1:1)){let [st,car,w]=k.split(':');if(st==='portugal')st='portugal2';if(!(m.best<400&&m.cps>10))throw Error('medida rara: '+k);carros.add(car);tramos.add(st);min[st+car+w]=Math.floor(m.best*720/100)*100;
  filas.push(`  ('${st}', '${car}', ${w==='mojado'}, ${min[st+car+w]}, ${m.cps}, ${Math.round(m.first*700)}, ${Math.round(m.seg*600)}, ${Math.round(m.win*650)})`);}
for(const c of NUEVOS)for(const w of ['seco','mojado'])filas.push(`  ('rally2', '${c}', ${w==='mojado'}, ${RALLY.reduce((a,s)=>a+min[s+c+w],0)}, null, null, null, null)`);
// 14 tramos (13 nuevos y portugal2) x 16 carros + 10 tramos de antes x 4 carros nuevos, en seco y mojado, más el rally clásico
if(carros.size!==16||tramos.size!==24||filas.length!==(14*16+10*4+4)*2)throw Error(`${filas.length} filas, ${tramos.size} tramos, ${carros.size} carros`);
const i=V7.indexOf('create or replace function public.rally7_challenge('),reto=V7.slice(i,V7.indexOf('end $$;\n',i)+8),viejo="  car   := (array",nuevo=`  -- desde la semana ${DESDE}, Serra das Fragas es el tramo rehecho\n  if stage = 'portugal' and p_week >= ${DESDE} then stage := 'portugal2'; end if;\n  car   := (array`;if(reto.split(viejo).length!==2)throw Error('reto');
fs.writeFileSync(R('ranking/supabase-v10.sql'),`-- Born to Rally · tablas de los tramos y carros nuevos · PostgreSQL / Supabase
-- Pega este archivo en Supabase → SQL Editor → Run. Necesita supabase-v7.sql, v8 y v9 ya aplicados.
-- Qué hace: suma ${filas.length} filas a rally6_boards (14 tramos para los 16 carros, y los 4 carros nuevos en los otros 10 y en el Rally clásico),
-- crea rally10_on(), con la que el juego sabe que ya están, y hace que el reto semanal use el Serra das Fragas rehecho desde la semana ${DESDE} (marzo de 2027).
-- No borra nada y no toca ningún tiempo ni ningún límite de los que ya había. El Serra das Fragas de antes conserva su tabla: el nuevo es 'portugal2'.
-- Se puede repetir sin problema. Lo escribe ranking/generar-v10.js: no lo edites a mano.

insert into public.rally6_boards (stage, car, wet, min_ms, cp_count, first_ms, seg_ms, win_ms) values
${filas.join(',\n')}
on conflict (stage, car, wet) do update set
  min_ms = excluded.min_ms, cp_count = excluded.cp_count, first_ms = excluded.first_ms,
  seg_ms = excluded.seg_ms, win_ms = excluded.win_ms;

-- Reto semanal: igual que antes, salvo Portugal desde la semana ${DESDE}
${reto.replace(viejo,nuevo)}
revoke all on function public.rally7_challenge(int) from public, anon, authenticated;

-- El juego pregunta una vez si estas tablas ya están
create or replace function public.rally10_on() returns boolean
language sql immutable set search_path = public as $$ select true $$;
revoke all on function public.rally10_on() from public, anon, authenticated;
grant execute on function public.rally10_on() to anon, authenticated;
`);console.log(filas.length+' tablas nuevas');
