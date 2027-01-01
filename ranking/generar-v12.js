// Escribe ranking/supabase-v12.sql: SUMA las tablas de los tres tramos de Argentina para los 16 carros.
// Uso: SOLO=v12 node test/medir-limites.js > test/limites-v12.json && node ranking/generar-v12.js
const fs=require('fs'),path=require('path'),R=f=>path.join(__dirname,'..',f),L=JSON.parse(fs.readFileSync(R('test/limites-v12.json'),'utf8')),T=['condor','giulio','tala'],filas=[],carros=new Set(),tramos=new Set();
for(const [k,m] of Object.entries(L).sort((a,b)=>a[0]<b[0]?-1:1)){const [st,car,w]=k.split(':');if(!T.includes(st)||!(m.best>30&&m.best<400&&m.cps>10))throw Error('medida rara: '+k);carros.add(car);tramos.add(st);
  filas.push(`  ('${st}', '${car}', ${w==='mojado'}, ${Math.floor(m.best*720/100)*100}, ${m.cps}, ${Math.round(m.first*700)}, ${Math.round(m.seg*600)}, ${Math.round(m.win*650)})`);}
if(carros.size!==16||tramos.size!==3||filas.length!==96)throw Error(`${filas.length} filas, ${tramos.size} tramos, ${carros.size} carros`);
fs.writeFileSync(R('ranking/supabase-v12.sql'),`-- Born to Rally · tablas de récord mundial de Argentina · PostgreSQL / Supabase
-- Pega este archivo en Supabase → SQL Editor → Run. Necesita supabase-v7.sql a v10 ya aplicados.
-- Qué hace: suma ${filas.length} filas a rally6_boards (Vado del Tala, Paso del Cóndor y Cuesta Giulio, para los 16 carros, en seco y mojado)
-- y crea rally12_on(), con la que el juego sabe que ya están.
-- No borra nada y no toca ningún tiempo, límite, reto semanal ni liga de los que ya había.
-- Se puede repetir sin problema. Lo escribe ranking/generar-v12.js: no lo edites a mano.

insert into public.rally6_boards (stage, car, wet, min_ms, cp_count, first_ms, seg_ms, win_ms) values
${filas.join(',\n')}
on conflict (stage, car, wet) do update set
  min_ms = excluded.min_ms, cp_count = excluded.cp_count, first_ms = excluded.first_ms,
  seg_ms = excluded.seg_ms, win_ms = excluded.win_ms;

-- El juego pregunta una vez si estas tablas ya están
create or replace function public.rally12_on() returns boolean
language sql immutable set search_path = public as $$ select true $$;
revoke all on function public.rally12_on() from public, anon, authenticated;
grant execute on function public.rally12_on() to anon, authenticated;
`);console.log(filas.length+' tablas nuevas');
