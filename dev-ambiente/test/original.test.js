// "Ambiente original" del DEV = la estable, píxel a píxel (mismo punto, mismo reloj, mismo azar)
const L=require('./lib');(async()=>{let bad=0;
 const C=[['bosque',{}],['nieve',{}],['asfalto',{season:'otono'}],['desierto',{rain:true}],['colinas',{season:'invierno'}],['riudecanyes',{}],['montecarlo',{night:true}],['suecia',{}],['portugal',{rev:true}],['finlandia',{night:true}],['vallserena',{rain:true}]];
 const run=async file=>{const {b,p,errs}=await L.open(file,{w:480,h:270,init:{amb:'old',carros:'old',livery:0}});const o=[];
  for(const [id,x] of C){await p.evaluate(()=>{S.clock=5;S.flash=0;S.flash2=0;S.lightT=99;S.shake=0;S.cam.fov=1;S.mc=null;});o.push(await p.evaluate(async a=>{const si=STAGES.findIndex(q=>q.id===a.id);Object.assign(settings,{season:a.season||'verano',night:!!a.night,rain:!!a.rain,rev:!!a.rev,cam:0});
    let sd=7;Math.random=()=>{sd=sd*16807%2147483647;return sd/2147483647;};startRace(si);S.clock=5;for(let i=0;i<120*14;i++){tick(FIX);if(i%4==0)updateCamera(FIX*4);}
    render(1/60);const gl=GL.gl,w=cv.width,h=cv.height,px=new Uint8Array(w*h*4);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,px);let s=0;for(let i=0;i<px.length;i+=997)s+=px[i];
    const d=await crypto.subtle?.digest('SHA-256',px).catch(()=>null);let f=2166136261;for(let i=0;i<px.length;i++)f=Math.imul(f^px[i],16777619);return {h:f>>>0,s,t:S.t};},{id,...x}));}
  await b.close();return {o,errs};};
 const [a,d]=await Promise.all([run(L.EST),run(L.DEV)]);
 C.forEach(([id,x],i)=>{const ok=a.o[i].h===d.o[i].h&&a.o[i].s>0;if(!ok)bad++;console.log(ok?'  OK   ':'  FALLA ',id,JSON.stringify(x),a.o[i].h,d.o[i].h);});
 if(d.errs.length){bad++;console.log(d.errs.slice(0,3));}console.log(bad?`${bad} FALLOS`:'Ambiente original idéntico a la estable en los 11 tramos');process.exit(bad?1:0);})();
