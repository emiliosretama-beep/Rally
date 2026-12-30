// «Toca para entrar»: el toque que quita el logo (o la pantalla de carga) no aprieta el botón que queda debajo; el siguiente toque sí funciona.
// Uso: GAME=archivo node test/entrar.test.js
const {chromium}=require('playwright'),path=require('path');const F=path.resolve(process.env.GAME||__dirname+'/../born-to-rally-DEV.html');let mal=0;const ok=(c,t)=>{console.log((c?'  OK    ':'  FALLA ')+t);if(!c)mal++;};
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); // sin permiso de sonido: así pide el toque, como un teléfono
const uno=async(sinLogo,id,ms,w=393,h=738)=>{const c=await b.newContext({viewport:{width:w,height:h},hasTouch:true,isMobile:true}),p=await c.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));await p.route(/^https?:/,r=>r.abort());
 await p.addInitScript(sinLogo=>{localStorage.setItem('tramo3d:tutSeen','1');localStorage.setItem('tramo3d:langEn','true');localStorage.setItem('tramo3d:settings','{"lang":"es","gfx":"baja"}');if(sinLogo)new MutationObserver(()=>{const e=document.getElementById('era-splash');if(e)e.remove();}).observe(document,{childList:true,subtree:true});},sinLogo);
 await p.goto('file://'+F);await p.waitForFunction(s=>s?document.getElementById('carga').classList.contains('toca'):!!document.querySelector('.es-toca'),sinLogo,{timeout:60000});
 const q=await p.evaluate(id=>{const r=$(id).getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};},id),cdp=await c.newCDPSession(p),toca=async(x,y,t)=>{await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});await p.waitForTimeout(t);await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});};
 await toca(q.x,q.y,ms);await p.waitForTimeout(900);const s1=await p.evaluate(()=>[menuScr,S.mode,!document.getElementById('era-splash'),!!Snd.ctx]);
 await toca(q.x,q.y,60);await p.waitForTimeout(700);const s2=await p.evaluate(()=>menuScr);
 ok(s1[0]==='home'&&s1[1]==='menu'&&s1[2]&&s1[3],`${sinLogo?'carga':'logo'}, encima de ${id}, ${ms} ms: queda en el inicio (${s1[0]})`);ok(s2!=='home','  y el siguiente toque sí aprieta ('+s2+')');if(err.length)ok(false,err.join(' | ').slice(0,200));await c.close();};
const L=[[false,'uiRally',70],[false,'uiChamp',700],[false,'uiPlay',70,844,390],[true,'uiRally',70],[true,'uiPlay',500]];for(let i=0;i<L.length;i+=2)await Promise.all(L.slice(i,i+2).map(a=>uno(...a).catch(e=>ok(false,a.join()+' '+e.message.slice(0,200)))));
await b.close();console.log(mal?mal+' fallos':'TODO OK');process.exit(mal?1:0);})();
