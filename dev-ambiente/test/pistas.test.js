// Las 11 pistas del DEV (ambiente nuevo) son las de la estable: trazado, sólidos, notas, agarre, medallas y tiempo exacto del piloto automático, ida y regreso.
const L=require('./lib');const NB=2;
const job=async(file,k)=>{const {b,p,errs}=await L.open(file,{w:320,h:180,gfx:'baja'});const o=await p.evaluate(([k,NB])=>{
  const fnv=a=>{let f=2166136261;const s=JSON.stringify(a,(q,v)=>v instanceof Map?[...v.entries()]:ArrayBuffer.isView(v)?Array.from(v):v);for(let i=0;i<s.length;i++)f=Math.imul(f^s.charCodeAt(i),16777619);return f>>>0;};
  const out={};render=function(){};
  for(let i=0;i<STAGES.length;i++){if(i%NB!==k)continue;const st=STAGES[i],c=getStage(i);for(const rev of [false,true]){
    Object.assign(settings,{season:'verano',night:false,rain:false,rev,car:1});const e=effStage(c),T=drvTrk(c),d=rev?revOf(c).run:c.decor;
    const r={nombre:stName(st.id),largo:((T.finishD-T.startD)*PX2M).toFixed(1),trazado:fnv([T.xs,T.ys,T.as,T.N,T.startI,T.finishI,T.splits,T.stopI]),notas:fnv(T.notes),datos:fnv(st),fisica:fnv(['grip','drag','offGrip','offDrag','accel','maxSpeed','brake','surface'].map(q=>e[q])),
      solidos:fnv([d.items.map(o=>[o.x,o.y,o.r,o.t,o.c]),d.solids||0,d.bar||0,d.kind||0]),placas:fnv([T.ice||0,T.snow||0,T.wet||0]),medallas:fnv(medalsFor(i)),clave:bestKey(st.id)};
    let sd=11;Math.random=()=>{sd=sd*16807%2147483647;return sd/2147483647;};startRace(i);let n=0;while(S.mode!=='finish'&&n<48000){tick(FIX);n++;}r.tiempo=S.finishTotal;r.golpes=S.hits;
    const H=S.W.H,h=[];for(let q=0;q<T.N;q+=9)h.push(+H(T.xs[q]*K,T.ys[q]*K).toFixed(4));r.relieve=fnv(h);out[st.id+(rev?' (regreso)':'')]=r;}}
  return out;},[k,NB]);await b.close();return {o,errs};};
(async()=>{const R=await Promise.all([[L.EST,0],[L.EST,1],[L.DEV,0],[L.DEV,1]].map(([f,k])=>job(f,k)));const A={...R[0].o,...R[1].o},D={...R[2].o,...R[3].o};let bad=0;
 for(const id in A){const dif=Object.keys(A[id]).filter(q=>A[id][q]!==D[id]?.[q]);if(dif.length)bad++;console.log(dif.length?'  FALLA ':'  OK   ',id.padEnd(24),A[id].nombre.padEnd(20),A[id].largo+' m','piloto',A[id].tiempo?.toFixed(3)+' s',dif.join(','));}
 const er=[...R[2].errs,...R[3].errs];if(er.length){bad++;console.log(er.slice(0,3));}
 console.log(bad?bad+' FALLOS':Object.keys(A).length+' recorridos iguales a la estable (11 pistas, ida y regreso)');process.exit(bad?1:0);})();
