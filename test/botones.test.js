// Algunos Safari traen los <button> con align-items:flex-start: el contenido no se estira y las fotos de los tramos quedan a 0 px de ancho.
// Compara el tamaño de todo lo que hay dentro de los botones, en todas las pantallas del menú, con y sin ese estilo de fábrica.
// Uso:  node test/botones.test.js [archivo.html]
const {chromium}=require('playwright'),path=require('path');
const FILE=path.resolve(process.argv[2]||path.resolve(__dirname,'..','born-to-rally-DEV.html'));
// sim: lo que haría un navegador cuyos <button> traen align-items:flex-start de fábrica (mínima especificidad, antes de los estilos del juego)
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
for(const sim of [0,1]){const p=await b.newPage({viewport:{width:1260,height:720}});await p.route(/supabase/,r=>r.abort());await p.addInitScript(()=>localStorage.setItem('tramo3d:tutSeen','1'));
await p.goto('file://'+FILE);await p.waitForFunction(()=>typeof S!=='undefined'&&S.mode==='menu'&&!!S.W&&!document.getElementById('era-splash'),null,{timeout:90000});
if(sim)await p.evaluate(()=>{const e=document.createElement('style');e.textContent=':where(button){align-items:flex-start;justify-items:start}';document.head.prepend(e);});
const med=()=>p.evaluate(()=>[...document.querySelectorAll('button')].filter(x=>x.offsetParent&&/flex|grid/.test(getComputedStyle(x).display)).flatMap(x=>[...x.querySelectorAll('*')].concat(x).map((y,i)=>{const r=y.getBoundingClientRect();return (x.id||x.className||x.parentElement.id)+'>'+y.tagName+i+':'+Math.round(r.width)+'x'+Math.round(r.height);})));
const R={};for(const s of ['title','free','stage','cond','car','diff','pilot','sum','champ','lb','opts','help']){await p.evaluate(s=>{if(s==='pilot')$('btnPilot').click();else setScr(s);},s);await p.waitForTimeout(450);R[s]=await med();}
if(!sim)global.A=R;else{let n=0;for(const s in R){const d=R[s].filter((x,i)=>x!==A[s][i]);if(d.length){n+=d.length;console.log(s,d.length,'distintos, p. ej.',d.slice(0,3).join('  '));}}console.log(n?'FALLA: el menú depende de que los botones estiren su contenido':'OK: el menú se ve igual aunque los botones no estiren su contenido');process.exitCode=n?1:0;}
await p.close();}await b.close();})();
