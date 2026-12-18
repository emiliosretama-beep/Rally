// Pruebas del prototipo Jolt (DEV). Uso: node dev-jolt/test/jolt.test.js
// La librería se sirve desde una copia local idéntica a la del CDN (JOLT_LOCAL); sin ella se descarga del CDN.
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const URL='file://'+path.resolve(__dirname,'..','index.html');
const OUT=process.env.SHOTS||path.resolve(__dirname,'shots');fs.mkdirSync(OUT,{recursive:true});
const LOCAL=process.env.JOLT_LOCAL;
let fails=0;const ok=(c,m)=>{console.log((c?'  OK   ':'  FALLA ')+m);if(!c)fails++;};
(async()=>{
  const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  const p=await b.newPage({viewport:{width:844,height:390},hasTouch:true,isMobile:true});
  const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/supabase|ERR_FAILED|Failed to load resource/i.test(m.text()))errs.push(m.text());});
  await p.route(/supabase/,r=>r.abort());
  if(LOCAL)await p.route(/cdn\.jsdelivr\.net\/npm\/jolt-physics@1\.1\.2/,r=>r.fulfill({path:LOCAL,contentType:'text/javascript',headers:{'access-control-allow-origin':'*'}}));
  await p.goto(URL);await p.waitForFunction(()=>typeof S!=='undefined'&&S.mode==='menu'&&!!S.W,null,{timeout:30000});
  console.log('1. Carga de Jolt');
  const ld=await p.evaluate(async()=>{setPhys('jolt');await JP.p;return {st:JP.st,ms:Math.round(JP.loadMs)};});
  ok(ld.st==='ready','Jolt cargado ('+ld.ms+' ms)');
  console.log('2. Maniobras con las dos físicas (Bosque de pinos, grava, Rally 2)');
  const man=await p.evaluate(()=>{
    const out={};
    for(const ph of ['classic','jolt']){settings.phys=ph;settings.car=1;settings.stage=0;settings.rev=false;startRace();
      while(S.mode==='countdown')tick(FIX);
      let I={steer:0,gas:0,brake:0,hand:0};playerInput=function(){return Object.assign({sens:'normal',analog:false,manual:false,up:false,dn:false},I);};
      const car=()=>S.car,kmh=()=>Math.hypot(car().vx,car().vy)*PX2KMH,run=(sec,f)=>{for(let n=0;n<sec*120;n++){if(f)f(n/120);tick(FIX);}};
      // la recta más larga del tramo (para medir aceleración y frenada sin curvas)
      let bi=S.trk.startI,bl=0;for(let i=S.trk.startI;i<S.trk.finishI;i+=4){let j=i;while(j<S.trk.finishI&&Math.abs(angNorm(S.trk.as[j]-S.trk.as[i]))<0.06)j++;if(j-i>bl){bl=j-i;bi=i;}}
      const r={straightM:bl*SP*PX2M};S.car=init3D(newCar(S.trk,bi));const keep=collide,bot=()=>botInput(S.car,S.st,S.trk,1.4).steer;
      // aceleración en recta (el coche sale recto)
      I={steer:0,gas:1,brake:0,hand:0};let t100=null;run(6,t=>{I.steer=bot();if(t100==null&&kmh()>=100)t100=t;});r.t100=t100;r.v6=kmh();
      // frenada a fondo
      const v0=kmh(),x0=car().x,y0=car().y;I={steer:0,gas:0,brake:1,hand:0};let tb=null,bm=0;run(5,t=>{I.steer=bot();if(tb==null&&kmh()<3){tb=t;bm=Math.hypot(car().x-x0,car().y-y0)*PX2M;}if(tb!=null)I.brake=0;});
      r.brakeFrom=v0;r.brakeT=tb;r.brakeM=bm;
      // giro: a ~60 km/h, volante a la derecha 1,2 s
      S.car=init3D(newCar(S.trk,S.trk.startI));I={steer:0,gas:1,brake:0,hand:0};run(8,t=>{I.steer=bot();I.gas=kmh()<60?1:0;});collide=function(){}; // giro y derrape sin árboles: sólo la dinámica del coche
      let yawT=0,pt=car().a;r.v60=kmh();I={steer:1,gas:0.6,brake:0,hand:0};let bMax=0;run(1.2,()=>{yawT+=angNorm(car().a-pt);pt=car().a;const c=car(),fx=Math.cos(c.a),fy=Math.sin(c.a),vf=c.vx*fx+c.vy*fy,vr=-c.vx*fy+c.vy*fx;bMax=Math.max(bMax,Math.abs(Math.atan2(vr,Math.abs(vf)+1e-3)));});
      r.turnDeg=yawT*180/Math.PI;r.turnBeta=bMax*180/Math.PI;
      // derrape con freno de mano a ~70 km/h
      I={steer:0,gas:1,brake:0,hand:0};collide=keep;S.car=init3D(newCar(S.trk,S.trk.startI));run(8,()=>{I.steer=bot();I.gas=kmh()<70?1:0;});collide=function(){};
      let yaw=0,pa=car().a;const acc=()=>{yaw+=angNorm(car().a-pa);pa=car().a;};r.v70=kmh();I={steer:-1,gas:1,brake:0,hand:1};let b2=0;run(0.8,()=>{acc();const c=car(),fx=Math.cos(c.a),fy=Math.sin(c.a),vf=c.vx*fx+c.vy*fy,vr=-c.vx*fy+c.vy*fx;b2=Math.max(b2,Math.abs(Math.atan2(vr,Math.abs(vf)+1e-3)));});
      I={steer:0,gas:1,brake:0,hand:0};run(1.5,acc);
      collide=keep;r.hbDeg=yaw*180/Math.PI;r.hbBeta=b2*180/Math.PI;r.endKmh=kmh();
      r.joltSteps=JP.steps;
      out[ph]=r;}
    return out;});
  for(const ph of ['classic','jolt']){const r=man[ph];console.log('   '+ph+': '+JSON.stringify(Object.fromEntries(Object.entries(r).map(([k,v])=>[k,typeof v==='number'?+v.toFixed(2):v]))));}
  const J=man.jolt;
  ok(J.joltSteps>1000,'Jolt de verdad simuló el coche ('+J.joltSteps+' pasos)');
  ok(J.t100!=null&&J.t100<6,'Jolt acelera: 0-100 km/h en '+(J.t100==null?'-':J.t100.toFixed(2))+' s (actual '+(man.classic.t100||0).toFixed(2)+' s)');
  ok(J.brakeT!=null&&J.brakeT<4.5,'Jolt frena: de '+J.brakeFrom.toFixed(0)+' km/h a 0 en '+(J.brakeT||0).toFixed(2)+' s y '+J.brakeM.toFixed(1)+' m');
  ok(Math.abs(J.turnDeg)>20&&J.turnDeg>0,'Jolt gira a la derecha: '+J.turnDeg.toFixed(0)+'º en 1,2 s a '+J.v60.toFixed(0)+' km/h');
  ok(J.hbBeta>12&&J.hbDeg<-20&&J.hbDeg>-200,'Jolt derrapa con freno de mano: ángulo de deriva '+J.hbBeta.toFixed(0)+'º, giro '+J.hbDeg.toFixed(0)+'º');
  ok(errs.length===0,'sin errores de consola '+(errs.length?JSON.stringify(errs.slice(0,3)):''));
  await b.close();console.log(fails?'\n'+fails+' fallos':'\nTodo en verde');process.exit(fails?1:0);
})();
