// Saca fotos exactas del juego. Uso: node foto.js tomas.json carpeta [escala] [trabajadores] [filtro]
// Toma: {id,st,car,o:{season,night,rain,rev},m (metro),ex (cuadros extra),w,h,mud,limpia,danos,cams:[{n,e:[adelante,lado,alto],t:[...],f(fov rad),mundo}]}
const path=require('path'),fs=require('fs');const R=path.resolve(__dirname,'../..');process.env.GAME=process.env.GAME||R+'/born-to-rally-DEV.html';
const {chromium}=require('playwright');
const [,,F,OUT,E0,W0,FIL]=process.argv;const ESC=+E0||.5,W=+W0||4;let J=[];
if(require.main===module){fs.mkdirSync(OUT,{recursive:true});J=JSON.parse(fs.readFileSync(F));if(FIL)J=J.filter(j=>FIL.split(',').some(f=>j.id.startsWith(f)));}
exports.abre=abre;async function abre(w,h,dsf){const {abre:A}=require(R+'/tools/video/base.js');const {b,p}=await A({dsf});await p.setViewportSize({width:w,height:h});
 await p.evaluate(pr=>{for(const k in GFX)GFX[k].prMax=pr;settings.gfx='ultra';settings.lang='en';applyLang();applyGfx();resize();
  // cámara fija respecto al carro (rumbo real) o a la pista
  window.punto=(m,off,y)=>{const T=S.trk,i=clamp(Math.round(T.startI+m/(SP*K)),1,T.N-2),a=T.as[i],x=T.xs[i]*K-Math.sin(a)*off,z=T.ys[i]*K+Math.cos(a)*off;return [x,S.W.H(x,z)+y,z];};
  window.metro=()=>(S.car.ti-S.trk.startI)*SP*K;
  window.pose=q=>{const c=S.car,X=c.x*K,Z=c.y*K,f=[Math.cos(c.a),Math.sin(c.a)],v=([a,l,y])=>[X+f[0]*a-f[1]*l,c.h+y,Z+f[1]*a+f[0]*l];const cam=S.cam;const e=q.pe?punto(...q.pe):v(q.e),t=q.pt?punto(...q.pt):v(q.t);e[1]=Math.max(e[1],S.W.H(e[0],e[2])+.25);cam.eye=e;cam.tgt=t;cam.up=[Math.sin(q.r||0)*-f[1],Math.cos(q.r||0),Math.sin(q.r||0)*f[0]];cam.fov=q.f;};
  window.upd0=updateCamera;window.QC=null;updateCamera=d=>QC?pose(QC):upd0(d);},dsf);return {b,p};}
if(require.main===module)(async()=>{
 // tomas del mismo tramo, carro y condiciones salen de una sola carrera, en orden de metro
 const G={};for(const j of J){const k=[j.st,j.car,JSON.stringify(j.o||{}),j.w||960,j.h||540,j.x||1,j.mano||j.choque||j.danos||j.ex||j.mg?j.id:''].join();(G[k]=G[k]||[]).push(j);}
 const L=Object.values(G).sort((a,b)=>b.length-a.length);L.forEach(g=>g.sort((a,b)=>a.m-b.m));
 await Promise.all([...Array(Math.min(W,L.length)).keys()].map(async()=>{let g,pg=null,tam='';while(g=L.shift()){const a=g[0],w=a.w||960,h=a.h||540,z=ESC*(a.x||1),tm=[w,h,z].join();
  try{if(tam!==tm){if(pg)await pg.b.close();pg=await abre(w,h,z);tam=tm;}const p=pg.p;p.errs.length=0;
  await p.evaluate(j=>{QC=null;settings.cam=0;va(j.st,j.car,j.o||{});},a);await p.waitForTimeout(1500);await p.evaluate(()=>{ensureCar();S.cd=.05;});
  for(const j of g){const t=Date.now();
   const inf=await p.evaluate(j=>{let n=0;window.MG=j.mg||1.3;while((S.mode==='countdown'||metro()<j.m)&&S.mode!=='finish'&&n++<120*250)tick(FIX);
    if(j.mano){const b=playerInput;playerInput=()=>{const i=b();i.hand=1;i.steer=j.mano;return i;};for(let i=0;i<(j.mt||60);i++)tick(FIX);playerInput=b;}
    for(let i=0;i<(j.ex||0);i++)tick(FIX);
    if(j.choque){const b=playerInput,h=S.hits;let k=0;playerInput=()=>({steer:j.choque[0]*.55,gas:1,brake:0,hand:0,sens:'normal',analog:true,manual:false,up:false,dn:false});while(S.hits===h&&k++<360)tick(FIX);for(let i=0;i<j.choque[1];i++)tick(FIX);playerInput=b;}
    if(j.danos){const c=S.car,f=[Math.cos(c.a),Math.sin(c.a)];hitDamage(c,f[0],f[1],900);hitDamage(c,f[0]*.85-f[1]*.5,f[1]*.85+f[0]*.5,900);hitDamage(c,f[0]*.8+f[1]*.6,f[1]*.8-f[0]*.6,800);S.mode='run';}
    if(j.limpia)S.parts.length=0;QC=j.cams[0];render(1/60);return [metro()|0,(Math.hypot(S.car.vx,S.car.vy)*PX2KMH)|0,S.parts.length,+(S.car.h-S.W.H(S.car.x*K,S.car.y*K)).toFixed(2)];},j);
   await p.waitForTimeout(400);
   for(const q of j.cams){if(q.lib!=null){await p.evaluate(([j,q])=>{for(const L of libLista(j.car))delete L.need;settings.libs=Object.assign({},settings.libs,{[j.car]:q.lib});ensureCar();render(1/600);},[j,q]);await p.waitForTimeout(700);await p.evaluate(()=>ensureCar());}const u=await p.evaluate(([j,q])=>{QC=q;const m0=S.mud,mu=q.mud??j.mud;if(mu!=null){S.mud=mu;S.mudC=j.mudC||sucioCol(S.st);}for(let i=0;i<(PR>1?3:2);i++)render(1/600);S.mud=m0;return cv.toDataURL('image/png');},[j,q]);
    fs.writeFileSync(`${OUT}/${j.id}${q.n?'-'+q.n:''}.png`,Buffer.from(u.split(',')[1],'base64'));}
   console.log(j.id,'m,kmh,part,alto',inf.join(' '),((Date.now()-t)/1000).toFixed(0)+'s',p.errs.slice(0,2).join('|'));}}catch(e){console.log(a.id,'ERR',e.message.slice(0,300));tam='';if(pg)await pg.b.close().catch(()=>0);pg=null;}}
  if(pg)await pg.b.close();}));})();
