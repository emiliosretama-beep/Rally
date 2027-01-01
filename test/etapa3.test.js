// Pruebas de la etapa 3 (clasificación por tramo, coche y piso) en born-to-rally-DEV.html.
// Uso:  node test/etapa3.test.js   (desde la carpeta del juego; necesita Playwright y Chromium)
// TODA petición a Supabase se intercepta: la contesta la prueba o se corta. Ninguna llega al servidor real.
const {chromium}=require('playwright');
const path=require('path'),fs=require('fs');
const FILE=path.resolve(process.env.GAME||path.resolve(__dirname,'..','born-to-rally-DEV.html'));
const URL='file://'+FILE;
const OUT=process.env.SHOTS||path.resolve(__dirname,'shots');
let fails=0;const ok=(c,msg)=>{console.log((c?'  OK   ':'  FALLA ')+msg);if(!c)fails++;};
const J=JSON.stringify,sleep=ms=>new Promise(r=>setTimeout(r,ms));
const until=async(f,ms=60000)=>{const t=Date.now();while(!(await f())){if(Date.now()-t>ms)return false;await sleep(50);}return true;};
const CORS={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'POST, OPTIONS'};
const NOMBRES=['Maximiliano Q.','Ana Beatriz R.','Wwwwwwwwwwwwww','Jose Antonio P','Montserrat Vil','Guillermo Mmmm','<img src=x a>1','Kristoffersson','Emilio Retama.','Francisco Javi'];
const allErrs=[];

// Servidor falso. srv.modo[fn] = función(body) → {status,body} | 'abort' | promesa de eso
function servidor(){
  const srv={log:[],modo:{}};
  srv.def=(fn,body)=>{
    if(/submit/.test(fn))return {status:200,body:{rank:1,total:1,best_ms:body.p_time_ms,improved:true,name:body.p_name}};
    if(fn==='rally10_on'||fn==='rally12_on')return {status:200,body:true}; // las tablas de los tramos y carros nuevos ya están
    if(fn==='rally_rename')return {status:200,body:{name:body.p_name}};
    return {status:200,body:{top:[],me:null,total:0}};};
  srv.route=async r=>{
    const req=r.request(),fn=(req.url().match(/rpc\/([a-z0-9_]+)/)||[])[1];
    if(!fn)return r.abort();
    if(req.method()==='OPTIONS')return r.fulfill({status:204,headers:CORS});
    const body=JSON.parse(req.postData()||'{}');if(!/^rally1[02]_on$/.test(fn))srv.log.push({fn,body});
    const a=await (srv.modo[fn]?srv.modo[fn](body):srv.def(fn,body));
    if(a==='abort')return r.abort();
    return r.fulfill({status:a.status,headers:CORS,contentType:'application/json',body:J(a.body)});};
  srv.de=fn=>srv.log.filter(x=>x.fn===fn);
  return srv;
}

async function open(b,srv){
  const ctx=await b.newContext({viewport:{width:844,height:390},deviceScaleFactor:1});
  await ctx.addInitScript(()=>localStorage.setItem('tramo3d:tutSeen','1'));
  await ctx.route(/supabase/,srv.route);
  const p=await ctx.newPage();
  p.on('pageerror',e=>allErrs.push(e.message));
  p.on('console',m=>{if(m.type()==='error'&&!/supabase|ERR_FAILED|Failed to load resource/i.test(m.text()))allErrs.push(m.text());});
  await p.goto(URL);
  await p.waitForFunction(()=>typeof S!=='undefined'&&S.mode==='menu'&&!!S.W,null,{timeout:120000});
  await p.waitForFunction(()=>!document.getElementById('era-splash'),null,{timeout:30000}).catch(()=>{});
  await p.evaluate(()=>{window.requestAnimationFrame=()=>0; // sin dibujar: los cuadros se piden a mano
    settings.gfx='baja';applyGfx();settings.lang='es';applyLang();settings.car=1;settings.rain=false;settings.night=false;settings.season='verano';settings.rev=false;
    // termina el tramo en curso con parciales inventados
    window.__meta=t=>{S.mode='run';S.t=t||90;S.pen=0;const n=Math.floor((S.trk.finishD-S.trk.startD)/CPD);S.cpT=Array.from({length:n},(_,k)=>(k+1)*1.7);finishRace();return n;};
    window.__fin=(si,t)=>{startRace(si);return __meta(t);};
    // hasta que se enseña la tarjeta de meta
    window.__card=()=>{let n=0;while(!S.finShown&&n++<120*40)tick(FIX);if(S.podQ){let g=0;while(S.podQ&&g++<5)podNext();}};
    window.__lb=()=>({scr:menuScr,v:LB.lista,title:$('lbTitle').textContent,msg:$('lbMsg').textContent,
      rows:[...$('lbList').querySelectorAll('li:not(.gap)')].map(li=>({nm:li.querySelector('.nm').firstChild.textContent,small:li.querySelector('small').textContent,tm:li.querySelector('.tm').textContent})),
      car:!$('lbCar').hidden&&$('lbCar').getClientRects().length>0,wet:!$('lbWet').hidden&&$('lbWet').getClientRects().length>0,cls:$('lbCls').getClientRects().length>0,
      on:[...document.querySelectorAll('#scrLb [aria-pressed="true"]')].map(x=>x.textContent).join('|'),
      foco:document.activeElement.closest&&document.activeElement.closest('.seg')?document.activeElement.closest('.seg').id+':'+document.activeElement.textContent:document.activeElement.id,
      aj:J2()});
    window.J2=()=>JSON.stringify([settings.car,settings.rain,settings.stage,settings.night,settings.season]);
    window.__abrir=()=>{toMenu('title');$('btnLb').click();};
  });
  return {p,ctx};
}
const lb=p=>p.evaluate(()=>__lb());
const txt=(p,id)=>p.evaluate(id=>$(id).textContent,id);
const espera=(p,f,arg)=>p.waitForFunction(f,arg,{timeout:60000,polling:50}).then(()=>true,()=>false);
const msgIs=(p,re)=>espera(p,re=>new RegExp(re).test($('lbMsg').textContent),re);
const lista=(p,n)=>espera(p,n=>$('lbList').querySelectorAll('li:not(.gap)').length===n,n);
const cargada=p=>espera(p,()=>!/Cargando|Loading/.test($('lbMsg').textContent));
const fila=(rank,name,car,cond,me)=>({rank,name,time_ms:90000+rank*1234,car,cond,me:!!me});
const diez=(car,cond)=>NOMBRES.map((n,i)=>fila(i+1,n,car,cond,i===4));
const top=rows=>({status:200,body:{top:rows,me:null,total:rows.length}});

(async()=>{
  fs.mkdirSync(OUT,{recursive:true});
  const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});

  console.log('0. El archivo');
  const src=fs.readFileSync(FILE,'utf8');
  ok(!/sb_secret|service_role/.test(src),'no aparece ninguna clave sb_secret ni service_role');
  const keys=[...new Set((src.match(/sb_[a-z]+_[A-Za-z0-9_]{10,}/g)||[]).concat(src.match(/eyJ[\w-]{10,}\.eyJ[\w-]{10,}\.[\w-]{20,}/g)||[]))],publica=k=>/^sb_publishable_/.test(k)||/^eyJ/.test(k)&&JSON.parse(Buffer.from(k.split('.')[1],'base64url')).role==='anon';
  ok(keys.length===1&&publica(keys[0]),'la única clave es la pública ('+keys.length+')');

  const srv=servidor();
  const {p,ctx}=await open(b,srv);

  console.log('1. Envío: 27 tramos x 16 carros x seco/mojado');
  const combos=await p.evaluate(()=>FREE.filter(hasBoard).map(i=>({si:i,id:STAGES[i].id})));
  const CID=await p.evaluate(()=>CARS.map(c=>c.id)),esperado=[];
  for(const c of combos)for(let car=0;car<16;car++)for(const wet of [false,true]){
    const n=await p.evaluate(([si,car,wet])=>{settings.car=car;settings.rain=wet;return __fin(si);},[c.si,car,wet]);
    esperado.push({stage:c.id,car:CID[car],wet,n});}
  await p.evaluate(()=>toMenu('title'));
  await until(()=>srv.de('rally7_submit').length>=864);
  const env=srv.de('rally7_submit').map(x=>x.body);
  ok(env.length===864&&srv.log.every(x=>x.fn==='rally7_submit'),`864 envíos a rally7_submit (${env.length}) y ninguno a las tablas de antes`);
  const malos=esperado.filter((e,i)=>{const x=env[i]||{};return !(x.p_stage===(e.stage==='portugal'?'portugal2':e.stage)&&x.p_car===e.car&&x.p_wet===e.wet&&/lluvia/.test(x.p_cond)===e.wet&&!/regreso/.test(x.p_cond)&&
    x.p_time_ms===90000&&x.p_cp.length===e.n&&x.p_name&&x.p_player&&Object.keys(x).sort().join()==='p_car,p_cond,p_cp,p_name,p_player,p_stage,p_time_ms,p_wet');});
  ok(combos.length===27&&malos.length===0,'p_stage, p_car, p_wet, p_cond y p_cp correctos en las 864 combinaciones (el Portugal rehecho, a su tabla nueva) '+J(malos.slice(0,3)));
  ok(new Set(env.map(x=>x.p_stage+x.p_car+x.p_wet)).size===864,'864 tablas distintas');

  console.log('2. Lo que no envía y el rally clásico');
  srv.log.length=0;
  await p.evaluate(()=>{settings.car=1;settings.rain=false;settings.rev=true;__fin(0);});
  const regreso=await p.evaluate(()=>{__card();const h=!$('finRank').hidden&&/De regreso no hay tabla mundial/.test($('finRank').textContent);settings.rev=false;toMenu('title');return h;});
  await p.evaluate(()=>{startTut();S.mode='run';S.t=50;finishRace();__card();toMenu('title');});
  await sleep(500);
  ok(regreso&&srv.log.length===0,'ni el regreso (la tarjeta dice por qué) ni el tramo guiado envían nada ('+srv.log.map(x=>x.fn)+')');
  await p.evaluate(()=>{settings.car=1;startRally();for(let k=0;k<RALLY.length;k++){__meta(90+k);if(k<RALLY.length-1)$('nextBtn').click();}});
  await until(()=>srv.de('rally7_submit').length>=6);
  const rs=srv.de('rally7_submit').map(x=>x.body),ry=rs.filter(x=>x.p_stage==='rally2');
  ok(ry.length===1&&ry[0].p_car==='r2'&&ry[0].p_wet===false&&ry[0].p_cp.length===5&&ry[0].p_time_ms===ry[0].p_cp.reduce((a,c)=>a+c,0)&&/^[a-z]+:[dn]r?$/.test(ry[0].p_cond),'el rally clásico envía el total con su carro y clima ('+J(ry[0]&&[ry[0].p_car,ry[0].p_cond])+')');
  ok(rs.length===6&&srv.log.every(x=>x.fn==='rally7_submit'),'y sus 5 tramos, todo a las tablas nuevas');
  await espera(p,()=>/Mundial|Récord/.test($('finRank').textContent));
  await p.evaluate(()=>{__card();$('finRank').click();});await cargada(p);
  let s=await lb(p);const qr=srv.de('rally6_top').pop().body;
  ok(s.scr==='lb'&&s.cls&&s.wet&&/Nopal R2 · Seco$/.test(s.title)&&qr.p_stage==='rally2'&&J(qr.p_cars)==='["r2"]','el puesto del rally abre su tabla: '+s.title);

  console.log('3. finRank abre la tabla exacta de esa pasada');
  await p.evaluate(()=>{toMenu('title');LB.cache={};});srv.log.length=0;
  await p.evaluate(()=>{settings.car=2;settings.rain=true;__fin(STAGES.findIndex(q=>q.id==='asfalto'));__card();});
  await espera(p,()=>/Mundial|Récord/.test($('finRank').textContent));
  await p.evaluate(()=>{settings.car=0;settings.rain=false;settings.stage=0;$('finRank').click();});await cargada(p);
  s=await lb(p);let q=srv.de('rally6_top').map(x=>x.body).pop();
  ok(q&&q.p_stage==='asfalto'&&J(q.p_cars)==='["lino"]'&&q.p_wet===true&&q.p_limit===10,'pide asfalto, Lino 208, mojado ('+J(q&&[q.p_stage,q.p_cars,q.p_wet])+')');
  ok(/^Rebental · Alemania · Lino 208 · Mojado$/.test(s.title)&&/\|Rebental\|R4\|Lino 208\|Mojado/.test(s.on),'título y filtros de esa pasada: '+s.title);
  ok(await p.evaluate(()=>settings.car===0&&!settings.rain&&settings.stage===0),'sin tocar los ajustes');
  ok(s.msg==='Aún no hay tiempos con este carro. ¡Sé el primero!','tabla vacía: '+s.msg);

  console.log('4. Lectura con cada filtro');
  await p.evaluate(()=>{LB.cache={};settings.stage=0;settings.car=1;settings.rain=false;});
  srv.modo.rally6_top=body=>top([fila(1,'<img src=x onerror="window.__xss=1">',(body.p_cars||['r1'])[0],body.p_wet?'dia-lluvia':'noche',false),fila(2,(body.p_cars||['todos']).join('+')+body.p_wet,(body.p_cars||['r1'])[0],'dia',true)]);
  srv.log.length=0;
  await p.evaluate(()=>__abrir());await lista(p,2);
  s=await lb(p);q=srv.de('rally6_top').pop().body;
  ok(q.p_stage==='bosque'&&J(q.p_cars)==='["r2"]'&&q.p_wet===false&&q.p_player,'Clasificación abre con el tramo, coche y clima de los ajustes');
  ok(/^Mäntymäki · Finlandia · Nopal R2 · Seco2 pilotos$/.test(s.title),'título: '+s.title);
  ok(s.rows[0].small==='Verano · De noche'&&!/Rally/.test(s.rows[0].small),'la fila solo lleva condiciones ('+s.rows[0].small+')');
  ok(s.rows[0].nm.startsWith('<img')&&await p.evaluate(()=>!window.__xss&&!$('lbList').querySelector('img')),'un nombre con HTML se escapa');
  const aj=s.aj;let bien=true;
  for(const [sel,k,campo,valor] of [['#lbTabs',1,'p_stage','bjork'],['#lbSt',1,'p_stage','nieve'],['#lbCls',0,'p_cars',null],['#lbCls',1,'p_cars',['r1','lince','yarara1']],['#lbCar',1,'p_cars',['lince']],['#lbCar',1,'p_cars',['r1','lince','yarara1']],['#lbCar',2,'p_cars',['yarara1']],['#lbCls',3,'p_cars',['fiera']],['#lbCls',5,'p_cars',['subito','lino206','mitico']],['#lbCls',6,'p_cars',['coloso','centella','saeta','coyote']],['#lbCar',3,'p_cars',['coyote']],['#lbCls',4,'p_cars',['lino','rayo']],['#lbCar',0,'p_cars',['lino']],['#lbWet',1,'p_wet',true],['#lbTabs',6,'p_stage','riudecanyes'],['#lbTabs',3,'p_stage','xisto'],['#lbSt',1,'p_stage','portugal2'],['#lbWet',0,'p_wet',false]]){
    const n=srv.de('rally6_top').length;
    await p.evaluate(()=>{LB.cache={};});await p.click(`${sel} button >> nth=${k}`);await until(()=>srv.de('rally6_top').length>n);await lista(p,2);
    const x=srv.de('rally6_top').pop().body,v=valor;s=await lb(p);
    const foco=await p.evaluate(([sel,k])=>document.activeElement===document.querySelectorAll(sel+' button')[k],[sel,k]);
    const varios=!x.p_cars||x.p_cars.length>1,bueno=J(x[campo])===J(v)&&foco&&s.rows[1].nm===(x.p_cars||['todos']).join('+')+x.p_wet&&varios===/^(Titán|Coloso|Lino|Súbito)/.test(s.rows[1].small);if(!bueno)console.log('       ',sel,k,J(x),s.foco);bien=bien&&bueno;}
  ok(bien,'cada tramo, categoría, carro y piso pide lo suyo, el foco se queda y la fila dice el carro sólo si hay varios');
  s=await lb(p);ok(s.on==='|Serra das Fragas|R4|Lino 208|Seco','cambiar de tramo conserva coche y piso ('+s.on+')');
  ok(s.aj===aj,'los filtros no cambian los ajustes del juego');
  await p.click('#lbTabs button >> nth=0');await lista(p,2);await p.click('#lbTabs button >> nth=3');await lista(p,2);const n0=srv.de('rally6_top').length;await p.click('#lbTabs button >> nth=0');await lista(p,2);
  await p.click('#lbTabs button >> nth=3');await lista(p,2);
  ok(srv.de('rally6_top').length===n0,'una tabla ya leída sale de la caché (tramo, coche y piso)');

  console.log('5. Una respuesta lenta y vieja no pisa la nueva');
  await p.evaluate(()=>{toMenu('title');LB.cache={};settings.car=0;});
  let soltar;const lenta=new Promise(r=>soltar=r);let contestada=false;
  srv.modo.rally6_top=async body=>{if(!body.p_cars||body.p_cars.length>1||body.p_cars[0]!=='r1')return top([fila(1,'NUEVA','lino','dia')]);{await lenta;contestada=true;return top([fila(1,'VIEJA','r1','dia')]);}};
  await p.evaluate(()=>__abrir());await p.click('#lbCls button >> nth=4');await lista(p,1);
  soltar();await until(()=>contestada);await sleep(700);s=await lb(p);
  ok(s.rows.length===1&&s.rows[0].nm==='NUEVA'&&/Rally 4/.test(s.title),'se queda la del filtro actual ('+s.rows.map(r=>r.nm)+')');
  delete srv.modo.rally6_top;

  console.log('6. Teclado');
  await p.evaluate(()=>{settings.car=1;LB.cache={};__abrir();});await cargada(p);
  const foco=async()=>(await lb(p)).foco;
  const hasta=async(tecla,re)=>{const v=[];for(let i=0;i<8;i++){await p.keyboard.press(tecla);v.push(await foco());if(re.test(v[v.length-1]))return true;}console.log('       ',v.join(' > '));return false;};
  ok(await foco()==='lbTabs:','el foco entra en la pestaña pulsada ('+await foco()+')');
  ok(await hasta('ArrowDown',/^lbCls:/),'flecha abajo llega a la categoría');
  ok(await hasta('ArrowDown',/^lbCar:/),'y luego al carro');
  ok(await foco()==='lbCar:Lanza R2'||await hasta('ArrowRight',/^lbCar:Lanza/),'flechas entre carros');await p.keyboard.press('Enter');await cargada(p);
  s=await lb(p);ok(/Lanza R2/.test(s.title)&&s.foco==='lbCar:Lanza R2','Enter cambia de coche y el foco sigue en él ('+s.foco+')');
  ok(await hasta('ArrowDown',/^lbWet:/),'flecha abajo llega al piso');
  ok((await foco()==='lbWet:Seco'||await hasta('ArrowLeft',/^lbWet:Seco/))&&await hasta('ArrowRight',/^lbWet:Mojado/),'flechas entre seco y mojado');await p.keyboard.press('Enter');await cargada(p);
  s=await lb(p);ok(/Mojado$/.test(s.title)&&s.foco==='lbWet:Mojado','Enter cambia el piso ('+s.title+')');
  ok(await hasta('ArrowUp',/^lbTabs:/),'flecha arriba vuelve a los tramos');
  await p.keyboard.press('Escape');ok(await p.evaluate(()=>menuScr==='title'),'Esc vuelve al título');

  console.log('7. Textos en inglés');
  await p.evaluate(()=>{settings.lang='en';applyLang();settings.car=1;settings.rain=false;LB.cache={};__abrir();});await cargada(p);
  s=await lb(p);
  ok(s.msg==='No times with this car yet. Be the first!'&&/^Mäntymäki · Finland · Nopal R2 · Dry$/.test(s.title),'vacía y título: '+s.title);
  ok(await p.evaluate(()=>$('lbCar').getAttribute('aria-label')==='Car'&&$('lbWet').getAttribute('aria-label')==='Surface'&&$('lbWet').textContent==='DryWet'),'Car, Surface, Dry, Wet');
  await p.click('#lbTabs button >> nth=8');await p.click('#lbCls button >> nth=0');await cargada(p);s=await lb(p);
  ok(/All cars · Dry$/.test(s.title)&&s.msg==='No times yet. Be the first!','rally: '+s.title);
  await p.evaluate(()=>{settings.lang='es';applyLang();toMenu('title');});
  ok(await p.evaluate(()=>$('lbCar').getAttribute('aria-label')==='Carro'&&$('lbWet').getAttribute('aria-label')==='Piso'),'y en español Carro y Piso');

  console.log('8. Error 500 y sin conexión: no se reintenta ni se cambia de versión');
  for(const [nombre,modo] of [['500',()=>({status:500,body:{}})],['abort',()=>'abort']]){
    srv.modo.rally7_submit=srv.modo.rally6_top=modo;srv.log.length=0;
    await p.evaluate(()=>{LB.cache={};settings.car=1;settings.rain=false;__fin(0);__card();});
    await espera(p,()=>$('finRank').textContent==='Sin conexión con la clasificación');await sleep(300);
    ok(await txt(p,'finRank')==='Sin conexión con la clasificación'&&srv.log.map(x=>x.fn).join()==='rally7_submit',nombre+' al enviar: mensaje sin conexión y un solo intento ('+srv.log.map(x=>x.fn)+')');
    srv.log.length=0;await p.evaluate(()=>__abrir());await msgIs(p,'Sin conexión');await sleep(300);s=await lb(p);
    ok(s.msg==='Sin conexión con la clasificación'&&s.v===true&&s.car&&s.wet&&srv.log.map(x=>x.fn).join()==='rally6_top',nombre+' al leer: lbOff, y lo volverá a intentar ('+srv.log.map(x=>x.fn)+')');
    await p.evaluate(()=>toMenu('title'));await sleep(500);} // al salir, el menú repinta la clasificación una vez más
  delete srv.modo.rally7_submit;delete srv.modo.rally6_top;

  console.log('9. El puesto en la tarjeta de meta y tamaños de la pantalla');
  const rows=diez('r2','noche-lluvia-otono');
  srv.modo.rally6_top=body=>({status:200,body:body.p_stage==='rally2'?{top:diez('lino','otono:nr'),me:null,total:341}:{top:rows,me:fila(27,'Piloto Lejano.','r2','dia',true),total:341}});
  for(const [rank,tot,imp] of [[1,1,false],[1,3,true],[128,4321,true]]){
    srv.modo.rally7_submit=()=>({status:200,body:{rank,total:tot,improved:imp,name:'X'}});
    await p.setViewportSize({width:667,height:375});
    await p.evaluate(()=>{toMenu('title');settings.car=1;settings.rain=false;__fin(0);__card();});
    await espera(p,()=>/Mundial|Récord/.test($('finRank').textContent));
    const r=await p.evaluate(()=>{const el=$('finRank'),x=el.querySelector('.lbx'),h=el.offsetHeight,v=!x.hidden;x.hidden=true;const h0=el.offsetHeight;x.hidden=!v;
      el.style.whiteSpace='nowrap';const una=el.offsetHeight;el.style.whiteSpace='';return {v,h,h0,una,txt:el.innerText};});
    ok(r.v?r.h===r.una:r.h===r.h0,`667x375: "${r.txt}" ${r.v?'con coche y piso, en una sola línea':'sin coche y piso (no cabían)'} [alto ${r.h}, una línea ${r.una}]`);
    await p.screenshot({path:path.join(OUT,`lb-meta-${rank}-${tot}.png`)});}
  srv.modo.rally7_submit=()=>({status:200,body:{rank:2,total:5,improved:false,name:'X'}});
  await p.setViewportSize({width:1440,height:900});
  await p.evaluate(()=>{toMenu('title');__fin(0);__card();});await espera(p,()=>/Mundial/.test($('finRank').textContent));
  ok(await p.evaluate(()=>!$('finRank').querySelector('.lbx').hidden&&/· Nopal R2 · Seco/.test($('finRank').innerText)),'donde cabe, el puesto añade "· Nopal R2 · Seco"');
  delete srv.modo.rally7_submit;
  for(const [w,h] of [[1440,900],[1180,820],[844,390],[667,375],[390,844],[360,640]]){
    await p.setViewportSize({width:w,height:h});
    for(const [tab,nombre] of [[0,'tramo'],[8,'rally']]){
      await p.evaluate(tab=>{toMenu('title');LB.cache={};settings.car=8;settings.rain=false;$('btnLb').click();if(tab)$('lbTabs').children[tab].click();},tab);
      await lista(p,tab?10:11);await sleep(400);
      const m=await p.evaluate(()=>{const P=document.querySelector('.lbPanel'),C=P.querySelector('.lbCtl'),M=P.querySelector('.lbMain'),R=P.getBoundingClientRect(),out=[];
        const vis=el=>el.getClientRects().length>0;
        for(const el of document.querySelectorAll('#scrLb .topbar *,#scrLb .lbPanel *')){if(!vis(el))continue;const r=el.getBoundingClientRect();
          if(r.left<-.5||r.right>innerWidth+.5)out.push('fuera '+(el.id||el.tagName));}
        for(const el of [P,C,M,...P.querySelectorAll('.seg,#lbList li,.lbName')])if(vis(el)&&el.scrollWidth>el.clientWidth+5)out.push('ancho '+(el.id||el.className||el.tagName)+' '+el.scrollWidth+'>'+el.clientWidth);
        for(const el of P.querySelectorAll('.seg button'))if(vis(el)&&el.scrollWidth>el.clientWidth+1)out.push('texto cortado '+el.textContent);
        const bajos=[...document.querySelectorAll('#scrLb button,#scrLb input')].filter(el=>vis(el)&&el.offsetHeight<44).map(el=>(el.id||el.textContent)+' '+el.offsetHeight);
        const tabs=[...$('lbTabs').children],cols=new Set(tabs.map(x=>x.offsetLeft)).size;
        return {out,bajos,cols,abajo:R.bottom<=innerHeight+.5,dos:M.getBoundingClientRect().left>C.getBoundingClientRect().right-1,
          izqCabe:C.scrollHeight<=C.clientHeight+1,izq:Math.round(C.getBoundingClientRect().width),scroll:getComputedStyle(P).overflowY+'/'+getComputedStyle(M).overflowY};});
      const port=h>w;
      ok(m.out.length===0&&m.abajo,`${w}x${h} ${nombre}: nada se sale ${m.out.slice(0,4).join('; ')}`);
      ok(m.bajos.length===0,`${w}x${h} ${nombre}: botones de 44 px o más ${m.bajos.join('; ')}`);
      ok(port?(!m.dos&&m.cols===5):(m.dos&&m.cols===5&&m.izqCabe),`${w}x${h} ${nombre}: ${port?'una columna, países en dos filas':'dos columnas ('+m.izq+' px), países en dos filas, sin scroll a la izquierda'} [${m.dos} ${m.cols} ${m.scroll}]`);
      await p.screenshot({path:path.join(OUT,`lb-${w}x${h}-${nombre}.png`)});
      // el nombre (abajo del todo) se puede alcanzar desplazando
      ok(await p.evaluate(()=>{$('lbNameOk').scrollIntoView({block:'nearest'});const r=$('lbNameOk').getBoundingClientRect();const v=r.top>=0&&r.bottom<=innerHeight;
        for(const el of document.querySelectorAll('.lbPanel,.lbMain'))el.scrollTop=0;return v;}),`${w}x${h} ${nombre}: el campo del nombre se alcanza`);
    }}
  delete srv.modo.rally6_top;
  await ctx.close();

  console.log('9b. Con el SQL v10 y el v12 sin aplicar: lo nuevo no se manda y se explica');
  {const srv=servidor();srv.modo.rally10_on=srv.modo.rally12_on=()=>({status:404,body:{}});const {p,ctx}=await open(b,srv),F=(id,c)=>p.evaluate(([id,c])=>{toMenu('title');settings.car=CARS.findIndex(q=>q.id===c);__fin(STAGES.findIndex(q=>q.id===id));__card();},[id,c]);
    for(const [id,c] of [['terra','r2'],['portugal','r1'],['bosque','mitico'],['tala','r2'],['giulio','yarara1']]){await F(id,c);await espera(p,()=>/abre pronto/.test($('finRank').textContent));ok(!srv.log.length&&/abre pronto/.test(await txt(p,'finRank')),`${id} con ${c}: «${await txt(p,'finRank')}» y 0 envíos`);}
    await F('bosque','r2');await until(()=>srv.log.length>0);ok(srv.log.map(x=>x.fn).join()==='rally7_submit','lo de siempre sí se manda');
    await p.evaluate(()=>{settings.stage=STAGES.findIndex(q=>q.id==='terra');settings.car=1;__abrir();});await msgIs(p,'abre pronto');ok(/abre pronto/.test((await lb(p)).msg),'y en Tiempos se lee lo mismo');await ctx.close();}

  console.log('10. Servidor sin la temporada nueva (404): se avisa y NUNCA se escribe en las tablas de antes');
  {
    const srv=servidor();const {p,ctx}=await open(b,srv),no=()=>({status:404,body:{code:'PGRST202'}});
    for(const f of ['rally7_submit','rally6_submit','rally6_week_submit','rally6_week_top','rally6_top','rally7_week_submit','rally7_week_top'])srv.modo[f]=no;
    await p.evaluate(()=>{__fin(0);__card();});await espera(p,()=>/abre pronto/.test($('finRank').textContent));
    ok(/Tu tiempo se guarda aquí/.test(await txt(p,'finRank')),'la meta lo dice: '+await txt(p,'finRank'));
    await p.evaluate(()=>{toMenu('title');__fin(1);__card();});await espera(p,()=>/abre pronto/.test($('finRank').textContent));
    await p.evaluate(()=>__abrir());await msgIs(p,'abre pronto');await sleep(300);
    ok(srv.log.map(x=>x.fn).join()==='rally7_submit,rally6_submit','pregunta por la función nueva y por la de antes, y nada más en toda la sesión ('+srv.log.map(x=>x.fn)+')');
    await ctx.close();
  }

  ok(allErrs.length===0,'sin errores de consola '+(allErrs.length?J(allErrs.slice(0,3)):''));
  await b.close();
  console.log(fails?`\n${fails} prueba(s) fallaron`:'\nTodo en verde');process.exit(fails?1:0);
})().catch(e=>{console.error(e);process.exit(1);});
