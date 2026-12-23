// Tiempo del piloto automático con los siete carros en los 11 tramos: todos terminan y cada uno queda en su clase.
const L=require('./lib');const N=4;
(async()=>{const R=await Promise.all([...Array(N).keys()].map(async k=>{const {b,p,errs}=await L.open(L.DEV,{w:320,h:180,gfx:'baja'});const o=await p.evaluate(([k,N])=>{render=function(){};const o=[];let j=0;
  for(let i=0;i<STAGES.length;i++)for(let c=0;c<CARS.length;c++){if(j++%N!==k)continue;Object.assign(settings,{season:'verano',night:false,rain:false,rev:false,car:c});let sd=11;Math.random=()=>{sd=sd*16807%2147483647;return sd/2147483647;};
   startRace(i);let n=0;while(S.mode!=='finish'&&n<60000){tick(FIX);n++;}o.push([STAGES[i].id,CARS[c].id,S.mode==='finish'?S.finishTotal:null,S.hits,medalsFor(i)]);}return o;},[k,N]);await b.close();return {o,errs};}));
 const T={};let bad=0;for(const r of R){if(r.errs.length){bad++;console.log(r.errs.slice(0,3));}for(const [s,c,t,h,m] of r.o){(T[s]=T[s]||{})[c]=t;if(t==null){bad++;console.log('NO TERMINA',s,c);}}}
 const O=['r1','lince','r2','lanza','fiera','lino','rayo'];console.log('tramo'.padEnd(13)+O.map(c=>c.padStart(8)).join(''));for(const s in T)console.log(s.padEnd(13)+O.map(c=>(T[s][c]||0).toFixed(1).padStart(8)).join(''));
 const m=Object.fromEntries(O.map(c=>[c,Object.values(T).reduce((a,t)=>a+t[c]/t.r2,0)/Object.keys(T).length]));console.log('media/r2'.padEnd(13)+O.map(c=>m[c].toFixed(3).padStart(8)).join(''));
 const ok=Math.max(m.r1,m.lince)<Math.min(m.r2,m.lanza)&&Math.max(m.r2,m.lanza)<m.fiera&&m.fiera<Math.min(m.lino,m.rayo);if(!ok){bad++;console.log('FALLA el orden de las clases');}
 console.log(bad?bad+' FALLOS':'Los siete carros terminan los 11 tramos y cada uno queda en su clase');process.exit(bad?1:0);})();
