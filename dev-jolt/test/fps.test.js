// FPS en vista móvil (iPhone 13: 390×844) con las dos físicas, conduciendo con los controles táctiles reales del juego.
// Uso: node dev-jolt/test/fps.test.js   (JOLT_LOCAL=ruta a jolt-physics.wasm-compat.js 1.1.2 para no descargarla)
// Ojo: Chromium sin pantalla dibuja con la CPU (SwiftShader); los FPS sirven para comparar las dos físicas, no son los del iPhone.
const {chromium,devices}=require('playwright');const path=require('path'),fs=require('fs');
const URL='file://'+path.resolve(__dirname,'..','index.html');
const OUT=process.env.SHOTS||path.resolve(__dirname,'shots');fs.mkdirSync(OUT,{recursive:true});
let fails=0;const ok=(c,m)=>{console.log((c?'  OK   ':'  FALLA ')+m);if(!c)fails++;};
(async()=>{
  const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  const ctx=await b.newContext({...devices['iPhone 13']});const p=await ctx.newPage();
  const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/supabase|ERR_FAILED|Failed to load resource/i.test(m.text()))errs.push(m.text());});
  await p.route(/supabase/,r=>r.abort());
  if(process.env.JOLT_LOCAL)await p.route(/cdn\.jsdelivr\.net\/npm\/jolt-physics@1\.1\.2/,r=>r.fulfill({path:process.env.JOLT_LOCAL,contentType:'text/javascript',headers:{'access-control-allow-origin':'*'}}));
  const cdp=await ctx.newCDPSession(p);
  const center=async id=>{const bb=await p.locator('#'+id).boundingBox();return {x:bb.x+bb.width/2,y:bb.y+bb.height/2};};
  const touch=async(type,pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts});
  await p.goto(URL);await p.waitForFunction(()=>typeof S!=='undefined'&&S.mode==='menu'&&!!S.W,null,{timeout:30000});
  await p.evaluate(()=>{settings.stage=0;settings.car=1;settings.phys='classic';settings.cam=0;});
  await p.evaluate(()=>startRace());await p.waitForFunction(()=>S.mode==='run',null,{timeout:15000});
  const fps=async sec=>p.evaluate(s=>new Promise(res=>{let n=0;const t0=performance.now();const f=()=>{n++;if(performance.now()-t0<s*1000)requestAnimationFrame(f);else res(n/((performance.now()-t0)/1000));};requestAnimationFrame(f);}),sec);
  const drive=async(label)=>{ // sale del mismo punto de la carretera; gas sostenido con un dedo y toques de dirección con otro, como en el iPhone
    await p.evaluate(()=>{S.car=init3D(newCar(S.trk,S.trk.startI+20));S.stuckT=0;window.__tk=0;window.__tn=0;if(!window.__wrapped){window.__wrapped=1;const T=tick;tick=function(dt){const a=performance.now();T(dt);__tk+=performance.now()-a;__tn++;};}});
    const g=await center('bGas'),l=await center('bL'),r=await center('bR');
    await touch('touchStart',[{x:g.x,y:g.y,id:1}]);
    const t=Date.now();const res=[];const run=(async()=>{while(Date.now()-t<8000){
        const st=await p.evaluate(()=>{const i=S.lastInp||{};return {kmh:Math.hypot(S.car.vx,S.car.vy)*PX2KMH,steer:botInput(S.car,S.st,S.trk,1.4).steer,gas:i.gas,ti:S.car.ti};});res.push(st);
        const side=st.steer>0.25?r:st.steer<-0.25?l:null;
        await touch('touchMove',side?[{x:g.x,y:g.y,id:1},{x:side.x,y:side.y,id:2}]:[{x:g.x,y:g.y,id:1}]);
        await p.waitForTimeout(60);}})();
    const f=await fps(7.5);await run;await touch('touchEnd',[]);
    await p.screenshot({path:path.join(OUT,'fps-'+label+'.png')});
    const tk=await p.evaluate(()=>({ms:__tk/__tn}));
    return {tickMs:+tk.ms.toFixed(3),fps:f,maxKmh:Math.max(...res.map(x=>x.kmh)),gasSeen:res.some(x=>x.gas===1),moved:res[res.length-1].ti-res[0].ti};};
  await p.waitForTimeout(12000); // calentamiento: la resolución dinámica del juego se asienta antes de medir
  console.log('1. Física actual (390×844, controles táctiles)');
  const A=await drive('actual');console.log('   '+JSON.stringify(A));
  ok(A.gasSeen&&A.maxKmh>30,'el pedal táctil de gas mueve el coche ('+A.maxKmh.toFixed(0)+' km/h)');
  console.log('2. Cambio a Jolt con el botón del HUD (tocándolo)');
  const pb=await center('physBtn');const t0=Date.now();
  await touch('touchStart',[{x:pb.x,y:pb.y,id:3}]);await touch('touchEnd',[]);
  await p.waitForFunction(()=>JP.st==='ready',null,{timeout:60000});
  const ldMs=await p.evaluate(()=>Math.round(JP.loadMs));
  ok(await p.evaluate(()=>settings.phys==='jolt'&&$('physBtn').textContent==='JOLT'),'el botón cambia a JOLT (carga '+ldMs+' ms)');
  const B=await drive('jolt');console.log('   '+JSON.stringify(B));
  ok(await p.evaluate(()=>JP.steps>500),'Jolt simula el coche en la carrera dibujada ('+(await p.evaluate(()=>JP.steps))+' pasos)');
  ok(B.gasSeen&&B.maxKmh>30,'con Jolt los mismos controles táctiles mueven el coche ('+B.maxKmh.toFixed(0)+' km/h)');
  console.log('3. Vuelta a la física actual en marcha');
  await touch('touchStart',[{x:pb.x,y:pb.y,id:4}]);await touch('touchEnd',[]);await p.waitForTimeout(500);
  ok(await p.evaluate(()=>settings.phys==='classic'&&!JP.active),'el botón vuelve a ACTUAL y el coche sigue');
  const C=await drive('actual2');console.log('   '+JSON.stringify(C));
  ok(errs.length===0,'sin errores de consola '+(errs.length?JSON.stringify(errs.slice(0,3)):''));
  console.log(`\nFPS (SwiftShader, CPU): actual ${A.fps.toFixed(1)} · Jolt ${B.fps.toFixed(1)} · actual otra vez ${C.fps.toFixed(1)}`);
  console.log(`Física por paso (1/120 s): actual ${A.tickMs} ms · Jolt ${B.tickMs} ms`);
  fs.writeFileSync(path.join(OUT,'fps.json'),JSON.stringify({actual:A,jolt:B,actual2:C,loadMs:ldMs},null,1));
  await b.close();console.log(fails?'\n'+fails+' fallos':'\nTodo en verde');process.exit(fails?1:0);
})();
