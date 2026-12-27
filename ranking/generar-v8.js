// Escribe ranking/supabase-v8.sql: sólo SUMA las tablas del carro nuevo (subito); no toca funciones, tiempos ni lo demás.
// Uso: CARRO=subito node test/medir-limites.js > test/limites-v8.json && node ranking/generar-v8.js
const fs=require('fs'),path=require('path'),R=f=>path.join(__dirname,'..',f),CAR='subito';
const L=JSON.parse(fs.readFileSync(R('test/limites-v8.json'),'utf8')),RALLY=['bosque','nieve','asfalto','grecia','colinas'],filas=[],min={};
for(const [k,m] of Object.entries(L).sort((a,b)=>a[0]<b[0]?-1:1)){const [st,car,w]=k.split(':');if(car!==CAR)throw Error('sobra '+k);min[st+w]=Math.floor(m.best*720/100)*100;
  filas.push(`  ('${st}', '${car}', ${w==='mojado'}, ${min[st+w]}, ${m.cps}, ${Math.round(m.first*700)}, ${Math.round(m.seg*600)}, ${Math.round(m.win*650)})`);}
for(const w of ['seco','mojado'])filas.push(`  ('rally2', '${CAR}', ${w==='mojado'}, ${RALLY.reduce((a,s)=>a+min[s+w],0)}, null, null, null, null)`);
if(filas.length!==24)throw Error(filas.length+' filas');
fs.writeFileSync(R('ranking/supabase-v8.sql'),`-- Born to Rally · carro nuevo: Súbito Imperio · PostgreSQL / Supabase
-- Pega este archivo en Supabase → SQL Editor → Run. Necesita que supabase-v7.sql ya esté aplicado.
-- Qué hace: suma ${filas.length} filas a rally6_boards (los 11 tramos y el Rally clásico, en seco y mojado) para el carro nuevo.
-- No borra nada, no cambia ninguna función y no toca ningún tiempo ni los límites de los otros 11 carros.
-- Se puede repetir sin problema. Lo escribe ranking/generar-v8.js: no lo edites a mano.

insert into public.rally6_boards (stage, car, wet, min_ms, cp_count, first_ms, seg_ms, win_ms) values
${filas.join(',\n')}
on conflict (stage, car, wet) do update set
  min_ms = excluded.min_ms, cp_count = excluded.cp_count, first_ms = excluded.first_ms,
  seg_ms = excluded.seg_ms, win_ms = excluded.win_ms;
`);console.log(filas.length+' tablas nuevas');
