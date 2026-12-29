// Opciones: volumen del motor, «Cámara al frenar» y el efecto de casco del copiloto.  GAME=archivo node test/opciones-sonido.test.js
const {chromium}=require('playwright');const path=require('path');const F=path.resolve(process.env.GAME||process.argv[2]||__dirname+'/../born-to-rally-DEV.html');let bad=0;const ok=(c,t)=>{console.log((c?'  OK    ':'  FALLA ')+t);if(!c)bad++;};
(async()=>{/* por http, como en la web: abriendo el archivo directo, el navegador de pruebas a veces devuelve el almacén vacío al recargar, antes de que corra el juego */
const srv=require('http').createServer((q,r)=>{r.setHeader('content-type','text/html; charset=utf-8');if(q.url==='/juego.html')require('fs').createReadStream(F).pipe(r);else{r.statusCode=404;r.end();}});await new Promise(k=>srv.listen(0,'127.0.0.1',k));const U='http://127.0.0.1:'+srv.address().port+'/juego.html';
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});const p=await b.newPage({viewport:{width:640,height:300}});const err=[];p.on('pageerror',e=>err.push(e.message));await p.route(/supabase/,r=>r.abort());
await p.addInitScript(()=>{localStorage.setItem('tramo3d:tutSeen','1');if(!localStorage.getItem('tramo3d:settings'))localStorage.setItem('tramo3d:settings',JSON.stringify({lang:'es',gfx:'baja'}));});
const abre=async()=>{await p.goto(U,{timeout:90000});await p.waitForFunction(()=>typeof S!=='undefined'&&S.mode==='menu'&&!!S.W,null,{timeout:90000});};await abre();
const r=await p.evaluate(async()=>{window.requestAnimationFrame=()=>0;Snd.init&&Snd.init();const o={},e=ms=>new Promise(r=>setTimeout(r,ms)),sl=document.getElementById('carSl'),tg=document.getElementById('opt_brakeCam');
 o.ini=[+sl.value,settings.carVol,Snd.volCarro(),tg.checked,settings.brakeCam];
 const pon=async v=>{sl.value=v;sl.dispatchEvent(new Event('input',{bubbles:true}));sl.dispatchEvent(new Event('change',{bubbles:true}));await e(500);return [settings.carVol,Snd.mv?Snd.mv.gain.value:null,document.getElementById('carV').textContent];};
 const m0=Snd.master&&Snd.master.gain.value;o.cero=await pon(0);o.med=await pon(40);o.master=[m0,Snd.master&&Snd.master.gain.value];tg.click();o.tg=settings.brakeCam;
 o.txt=[...document.querySelectorAll('[data-i18n="oCar"],[data-i18n="oBrakeCam"]')].map(x=>x.textContent);
 const c=Snd.ctx;if(c){const g=c.createGain();const a=VO.casco(g),b2=VO.casco(g);o.casco=a!==g&&a===b2;}return o;});
await abre();const q=await p.evaluate(()=>[settings.carVol,settings.brakeCam,+document.getElementById('carSl').value,document.getElementById('opt_brakeCam').checked]);
ok(r.ini[0]===80&&r.ini[2]===1&&r.ini[3]&&r.ini[4],'de fábrica: motor al 80 % (igual que antes) y cámara al frenar encendida '+JSON.stringify(r.ini));
ok(r.cero[1]!==null&&r.cero[1]<0.01&&Math.abs(r.med[1]-0.5)<0.02,'la barra sólo mueve el carro: 0 lo calla y 40 % lo deja a la mitad '+JSON.stringify([r.cero,r.med]));
ok(Math.abs(r.master[0]-r.master[1])<0.01,'el volumen general no cambia');ok(r.tg===false&&q[0]===0.4&&q[1]===false&&q[2]===40&&!q[3],'se guardan al volver a abrir '+JSON.stringify(q));
ok(r.casco,'el efecto de casco se arma una sola vez');ok(r.txt.length===2&&r.txt.every(x=>x&&x.length>5),'con sus nombres: '+r.txt.join(' / '));
ok(!err.length,'sin errores '+err.slice(0,3));await b.close();console.log(bad?bad+' fallos':'TODO OK');process.exit(bad?1:0);})().catch(e=>{console.log('  FALLA excepción '+e.message.slice(0,400));process.exit(1);});
