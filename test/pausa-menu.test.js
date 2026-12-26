// Al salir al menú no se queda pegado el botón «Volver a la pista», y el aviso de daño no tapa la pausa. Uso: GAME=archivo node test/pausa-menu.test.js
const {chromium}=require('playwright'),path=require('path');const F=path.resolve(process.env.GAME||__dirname+'/../born-to-rally-DEV.html');let mal=0;const ok=(c,t)=>{console.log((c?'  OK    ':'  FALLA ')+t);if(!c)mal++;};
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}),p=await b.newPage({viewport:{width:844,height:390}});p.on('pageerror',e=>ok(false,'error '+e.message));await p.route(/^https?:/,r=>r.abort());await p.addInitScript(()=>{localStorage.setItem('tramo3d:tutSeen','1');});
await p.goto('file://'+F);await p.waitForFunction(()=>typeof S!=='undefined'&&S.mode==='menu'&&!!S.W,null,{timeout:90000});
const r=await p.evaluate(()=>{window.requestAnimationFrame=()=>0;settings.sound=false;const ve=e=>getComputedStyle($(e)).display!=='none',o={};
 startRace(0);S.cd=.05;while(S.mode==='countdown')tick(FIX);
 const c=S.car,T=S.trk,j=c.ti,a=T.as[j],D=S.st.roadW/2+40;c.x=T.xs[j]-Math.sin(a)*D;c.y=T.ys[j]+Math.cos(a)*D;playerInput=()=>({steer:0,gas:0,brake:0,hand:0,sens:'normal',analog:true,manual:false,up:false,dn:false});
 for(let i=0;i<120*2.5;i++){c.vx=c.vy=0;tick(FIX);}
 o.sale=ve('resetBtn');dmgAlert('pullR');o.aviso=$('dmgAlert').classList.contains('show');pauseGame();o.pausa=S.mode;o.avisoP=$('dmgAlert').classList.contains('show');
 $('resumeBtn').click();o.sigue=S.mode;dmgAlert('pullL');o.aviso2=$('dmgAlert').classList.contains('show');pauseGame();$('quitBtn').click();o.menu=S.mode;o.pegado=ve('resetBtn');
 startRace(0);o.nueva=ve('resetBtn');return o;});
ok(r.sale,'atorado fuera de la pista sale «Volver a la pista»');ok(r.aviso&&r.pausa==='pause'&&!r.avisoP,'el aviso de daño se quita al pausar');ok(r.sigue!=='pause'&&r.aviso2,'al continuar, los avisos de daño siguen funcionando');ok(r.menu==='menu'&&!r.pegado,'en el menú ya no está el botón');ok(!r.nueva,'ni al empezar otra carrera');
await b.close();console.log(mal?mal+' fallos':'TODO OK');process.exit(mal?1:0);})();
