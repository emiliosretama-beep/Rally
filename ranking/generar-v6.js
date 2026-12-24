// Escribe ranking/supabase-v6.sql con los límites medidos por test/medir-limites.js.
// Uso: node test/medir-limites.js > test/limites-v6.json && node ranking/generar-v6.js
const fs=require('fs'),path=require('path'),R=f=>path.join(__dirname,'..',f);
const L=JSON.parse(fs.readFileSync(R('test/limites-v6.json'),'utf8')),RALLY=['bosque','nieve','asfalto','desierto','colinas'];
const filas=[],min={},carros=new Set();
for(const [k,m] of Object.entries(L).sort((a,b)=>a[0]<b[0]?-1:1)){const [st,car,w]=k.split(':'),wet=w==='mojado';carros.add(car);
  min[k]=Math.floor(m.best*720/100)*100; // el mejor del piloto automático × 0,72
  filas.push(`  ('${st}', '${car}', ${wet}, ${min[k]}, ${m.cps}, ${Math.round(m.first*700)}, ${Math.round(m.seg*600)}, ${Math.round(m.win*650)})`);}
for(const car of [...carros].sort())for(const w of ['seco','mojado'])filas.push(`  ('rally', '${car}', ${w==='mojado'}, ${RALLY.reduce((a,s)=>a+min[s+':'+car+':'+w],0)}, null, null, null, null)`);
const t=fs.readFileSync(path.join(__dirname,'plantilla-v6.sql'),'utf8');if(t.split('--FILAS--').length!==2)throw Error('plantilla');
fs.writeFileSync(path.join(__dirname,'supabase-v6.sql'),t.replace('--FILAS--',filas.join(',\n')));console.log(filas.length+' tablas, '+carros.size+' carros');
