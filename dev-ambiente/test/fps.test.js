// Coste de pintar, estable y DEV por turnos en el MISMO equipo (sin GPU: los FPS absolutos no valen, la comparación sí). node fps.test.js [gfx] [ids]
const L=require('./lib');const gfx=process.argv[2]||'media',ids=(process.argv[3]||'bosque,desierto,montecarlo,finlandia').split(',');
(async()=>{const P=[];for(const f of [L.EST,L.DEV])P.push(await L.open(f,{w:390,h:844,gfx}));let ta=0,tb=0;
 const med=(p,id)=>p.evaluate(async id=>{const si=STAGES.findIndex(q=>q.id===id);if(S.si!==si||S.mode==='menu'){Object.assign(settings,{season:'verano',night:false,rain:false,rev:false});startRace(si);let n=0;while(n++<120*13)tick(FIX);for(let k=0;k<60;k++)updateCamera(0.05);
    let c=0,tri=0;const g=GL.gl,w=(k,ix)=>{const o=g[k].bind(g);g[k]=(...a)=>{c++;tri+=a[1]*(k.includes('Inst')?a[a.length-1]:1)/3;return o(...a);};return ()=>{delete g[k];};};
    const dA=g.drawArrays,u=['drawArrays','drawElements','drawArraysInstanced','drawElementsInstanced'].map(k=>{const o=g[k];g[k]=function(...a){c++;const n=k.includes('Arrays')?a[2]:a[1];tri+=n*(k.includes('Instanced')?a[a.length-1]:1)/3;return o.apply(g,a);};return ()=>{g[k]=o;};});render(1/60);u.forEach(f=>f());S._d=[c,Math.round(tri)];}
   const px=new Uint8Array(4),t0=performance.now();for(let k=0;k<2;k++){for(let q=0;q<2;q++)tick(FIX);render(1/60);GL.gl.readPixels(0,0,1,1,GL.gl.RGBA,GL.gl.UNSIGNED_BYTE,px);}return {ms:(performance.now()-t0)/2,d:S._d};},id);
 for(const id of ids){const a=[],b=[];let da,db;for(let k=0;k<13;k++){const x=await med(P[0].p,id),y=await med(P[1].p,id);if(k){a.push(x.ms);b.push(y.ms);}da=x.d;db=y.d;}
  const m=v=>v.sort((x,y)=>x-y)[v.length>>2],A=m(a),B=m(b);ta+=A;tb+=B;console.log(id.padEnd(12),`estable ${(1000/A).toFixed(1)} fps · DEV ${(1000/B).toFixed(1)} fps (${((A/B-1)*100).toFixed(0)} %)  llamadas ${da[0]}→${db[0]}  triángulos ${da[1]}→${db[1]}`);}
 console.log(`TOTAL ${gfx}: ${((ta/tb-1)*100).toFixed(0)} % de FPS respecto a la estable`);for(const q of P)await q.b.close();})();
