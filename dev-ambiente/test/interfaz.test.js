// Controles y HUD a 360 px y en horizontal, interruptor de ambiente en Opciones y en Pausa, daños y decoraciones. Capturas en SHOTS.
const L=require('./lib');const OUT=process.env.SHOTS||'/tmp/interfaz';L.fs.mkdirSync(OUT,{recursive:true});let bad=0;const ok=(c,m)=>{console.log((c?'  OK    ':'  FALLA ')+m);if(!c)bad++;};
(async()=>{for(const [w,h] of [[360,740],[740,360]]){const {b,p,errs}=await L.open(L.DEV,{w,h,dsf:2,init:{lang:'es'}});const T=`${w}×${h}`;
 await p.evaluate(()=>{settings.lang='es';applyLang();setTouchUI(true);setScr('opts');const e=$('segAmb');e.scrollIntoView({block:'center'});});await p.waitForTimeout(3500);await p.screenshot({path:`${OUT}/opciones-${w}.png`});
 const seg=await p.evaluate(()=>[...document.querySelectorAll('#segAmb button')].map(b=>{const r=b.getBoundingClientRect();return {t:b.textContent,h:r.height,in:r.left>=0&&r.right<=innerWidth,cut:b.scrollWidth>b.clientWidth+1};}));
 ok(seg.length===3&&seg.every(s=>s.in&&!s.cut&&s.h>=34),`${T}: Opciones → Ambiente ${seg.map(s=>s.t).join(' / ')} (${Math.round(seg[0].h)} px de alto)`);
 await p.locator('#segAmb button[data-v=old]').tap();ok(await p.evaluate(()=>!ambOn()&&!S.W.amb&&!S.env.amb),`${T}: "Original" se aplica desde el menú`);await p.locator('#segAmb button[data-v=new]').tap();ok(await p.evaluate(()=>ambOn()&&S.W.amb&&!!S.env.amb),`${T}: "Nuevo" vuelve a aplicarse`);
 await p.evaluate(()=>{startRace(0);let n=0;while(n++<120*12)tick(FIX);for(let k=0;k<60;k++)updateCamera(0.05);updateHUD();drawMap(1);render(1/60);});await p.waitForTimeout(700);
 await p.evaluate(()=>{render(1/60);updateHUD();});await p.screenshot({path:`${OUT}/carrera-${w}.png`});
 const ui=await p.evaluate(()=>{const v=e=>{const r=e.getBoundingClientRect();return {id:e.id,x:r.left,y:r.top,r:r.right,b:r.bottom,w:r.width,h:r.height};};return ['bL','bR','bGas','bBrake','bHand','pauseBtn','camBtn'].map(i=>$(i)).filter(e=>e&&!e.hidden&&e.getClientRects().length).map(v);});
 const cruz=ui.some((a,i)=>ui.some((c,j)=>j>i&&a.x<c.r-1&&c.x<a.r-1&&a.y<c.b-1&&c.y<a.b-1));
 ok(ui.length>=6&&ui.every(e=>e.w>=42&&e.h>=42&&e.x>=0&&e.r<=w+1&&e.y>=0&&e.b<=h+1)&&!cruz,`${T}: ${ui.length} botones táctiles dentro de la pantalla, ≥42 px (como la estable) y sin encimarse (${ui.map(e=>e.id+' '+Math.round(e.w)+'×'+Math.round(e.h)).join(', ')})`);
 const sw=await p.evaluate(()=>{const st=()=>JSON.stringify([S.car.x,S.car.y,S.car.vx,S.car.vy,S.car.a,S.car.h,S.t,S.pen,S.car.ti,S.ghostRec.length]);pauseGame();const a=st(),l0=$('ambBtn').textContent;$('ambBtn').click();render(0);const m=S.W.amb,b_=st(),l1=$('ambBtn').textContent;$('ambBtn').click();render(0);return {same:a===b_&&a===st(),m,on:S.W.amb,l0,l1,worlds:Object.values(cache).filter(c=>c.W).length};});
 await p.waitForTimeout(300);await p.screenshot({path:`${OUT}/pausa-${w}.png`});
 ok(sw.same&&!sw.m&&sw.on==='fac'&&sw.worlds===1,`${T}: el botón de Pausa cambia "${sw.l0}" ↔ "${sw.l1}" sin mover el coche ni el crono, y sólo hay un mundo en memoria`);
 const pz=await p.evaluate(()=>{const c=document.querySelector('#pause .card').getBoundingClientRect(),bs=[...document.querySelectorAll('#pause button')].map(b=>b.getBoundingClientRect());return {top:c.top,bot:c.bottom,sc:document.querySelector('#pause .card').scrollHeight-document.querySelector('#pause .card').clientHeight,min:Math.min(...bs.map(r=>r.height)),last:Math.max(...bs.map(r=>r.bottom))};});
 ok(pz.top>=0&&pz.last<=h+1&&pz.min>=38,`${T}: la tarjeta de pausa cabe entera (${Math.round(pz.top)}–${Math.round(pz.last)} px)`);
 const dm=await p.evaluate(()=>{resumeGame();const a=Object.assign({},S.dmg);hitDamage(S.car,1,0,900);const d=carMesh.body.dirty;render(1/60);const n=[];for(let k=0;k<5;k++)for(let c=0;c<3;c++){settings.car=c;settings.livery=k;ensureCar();render(0);n.push(GL.gl.getError());}return {f:S.dmg,d,n};});
 ok(dm.d&&dm.n.every(e=>e===0),`${T}: los golpes abollan los carros nuevos y las 5 decoraciones × 3 carros se pintan sin errores de WebGL`);
 await p.evaluate(()=>{settings.car=0;settings.livery=4;ensureCar();toMenu('title');setScr('car');});await p.waitForTimeout(900);await p.evaluate(()=>{for(let i=0;i<40;i++)updateCamera(0.1);render(1/60);});await p.screenshot({path:`${OUT}/coche-${w}.png`});
 {const q=await p.evaluate(()=>[...document.querySelectorAll('#scrCar .swatch')].map(e=>e.getBoundingClientRect().right));ok(q.length===5&&Math.max(...q)<=w,`${T}: las 5 decoraciones caben`);}
 ok(errs.length===0,`${T}: consola sin errores ${errs.slice(0,2).join(' ')}`);await b.close();}
 console.log(bad?bad+' FALLOS':'Interfaz correcta');process.exit(bad?1:0);})();
