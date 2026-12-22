// Calidad automática: con el tope de 30 cuadros del aparato (bajo consumo) no se queda bajada; si de verdad va lento, baja; si el tope se quita, vuelve a lo normal.
// También comprueba que el aviso de parcial no tape el freno de mano en pantallas bajas. Uso: node test/calidad-auto.test.js [archivo.html]
const {chromium}=require('playwright'),path=require('path');let mal=0;const ok=(c,m)=>{console.log((c?'  OK   ':'  FALLA ')+m);if(!c)mal++;};
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:800,height:335},deviceScaleFactor:1.5,hasTouch:true,isMobile:true});const err=[];p.on('pageerror',e=>err.push(e.message));await p.route(/supabase/,r=>r.abort());await p.addInitScript(()=>localStorage.setItem('tramo3d:tutSeen','1'));
await p.goto('file://'+path.resolve(process.argv[2]||path.resolve(__dirname,'..','born-to-rally-DEV.html')));await p.waitForFunction(()=>typeof S!=='undefined'&&S.mode==='menu'&&!!S.W,null,{timeout:60000});
const r=await p.evaluate(()=>{const real=requestAnimationFrame;window.requestAnimationFrame=()=>0;render=()=>{};tick=()=>{};updateHUD=()=>{};drawMap=()=>{};let now=performance.now()+1e4;
  const corre=(f,seg)=>{const ms=typeof f==='function'?f:()=>f;let t=0,k=0,min=9;while(t<seg*1000){const d=ms(k++);now+=d;t+=d;frame(now);min=Math.min(min,PR);}return {q:gfxLevel(),PR,min,tope:!!S.tope30};};
  const cero=()=>{S.tope30=false;S.antes=null;gfxCap=null;settings.gfx='alta';applyGfx();perfT=perfN=0;frame(now+=16);};const o={};
  cero();o.ini={q:gfxLevel(),PR};o.tope=corre(1000/30,40);o.quita=corre(1000/60,20);cero();o.lento=corre(k=>38+(k%5)*2,40);cero();o.bien=corre(1000/60,20);cero();corre(1000/30,40);o.topeLento=corre(k=>44+(k%4),30);return o;});
ok(r.tope.tope&&r.tope.q===r.ini.q&&r.tope.PR===r.ini.PR,'30 cuadros fijos: detecta el tope y conserva la calidad '+JSON.stringify(r.tope));
ok(!r.quita.tope&&r.quita.PR===r.ini.PR,'al quitar el tope vuelve a vigilar '+JSON.stringify(r.quita));
ok(!r.lento.tope&&r.lento.q==='media'&&r.lento.PR<=1,'si va lento de verdad, baja '+JSON.stringify(r.lento));
ok(r.bien.q===r.ini.q&&r.bien.PR===r.ini.PR,'a 60 no toca nada');ok(r.topeLento.PR<r.ini.PR,'con tope y además lento, también baja '+JSON.stringify(r.topeLento));
for(const h of [320,335,360,390]){await p.setViewportSize({width:800,height:h});const s=await p.evaluate(()=>{setTouchUI(true);document.body.dataset.mode='race';for(const q of document.querySelectorAll('#menu,.overlay'))q.hidden=true;$('split').textContent='Split 2  1:23.45';$('split').className='show';const a=$('split').getBoundingClientRect(),c=$('bHand').getBoundingClientRect();return {v:c.width>0&&a.width>0,s:a.right>c.left&&a.left<c.right&&a.bottom>c.top&&a.top<c.bottom};});ok(s.v&&!s.s,'a 800x'+h+' el parcial no tapa el freno de mano');}
ok(!err.length,'sin errores '+err.slice(0,2));await b.close();process.exitCode=mal?1:0;})();
