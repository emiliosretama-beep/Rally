// Pruebas de la progresión (docs/DISENO-PROGRESION.md, secciones 7 y 8) en born-to-rally-DEV.html.
// Uso:  node test/progresion.test.js   (desde la carpeta del juego; necesita Playwright, Chromium y git)
// TODA petición a Supabase se intercepta y la contesta la prueba. Ninguna llega al servidor real.
const {chromium}=require('playwright');
const path=require('path'),fs=require('fs'),os=require('os'),cp=require('child_process');
const ROOT=path.resolve(__dirname,'..'),FILE=path.resolve(process.env.GAME||path.join(ROOT,'born-to-rally-DEV.html')),URL='file://'+FILE;
const OUT=process.env.SHOTS||path.resolve(__dirname,'shots');
const BASE='92e8e3b'; // el juego de antes de la progresión, para comparar "igual que hoy"
let fails=0;const ok=(c,msg)=>{console.log((c?'  OK   ':'  FALLA ')+msg);if(!c)fails++;};
const J=JSON.stringify,same=(a,b)=>J(a)===J(b);
const CORS={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'POST, OPTIONS'};
const errs=[],sent=[];
const supa=async r=>{const q=r.request(),fn=(q.url().match(/rpc\/([a-z0-9_]+)/)||[])[1];if(!fn)return r.abort();
  if(q.method()==='OPTIONS')return r.fulfill({status:204,headers:CORS});
  const body=JSON.parse(q.postData()||'{}');sent.push({fn,body});
  return r.fulfill({status:200,headers:CORS,contentType:'application/json',body:J(/submit/.test(fn)?{rank:1,total:1,best_ms:body.p_time_ms,improved:true,name:'Test'}:{top:[],me:null,total:0})});};

// quieto: sin bucle de dibujo (los cuadros y pasos se piden a mano). perfil: localStorage de partida, puesto una sola vez
async function open(b,{url=URL,vp={width:844,height:390},touch=false,quieto=true,perfil={tutSeen:1},preinit=null,lang='es',espera=true}={}){
  const ctx=await b.newContext({viewport:vp,deviceScaleFactor:1,hasTouch:touch,isMobile:touch});
  await ctx.route(/supabase/,supa);
  await ctx.addInitScript(perfil=>{
    if(!sessionStorage.getItem('__puesto')){sessionStorage.setItem('__puesto','1');for(const k in perfil)localStorage.setItem('tramo3d:'+k,perfil[k]==='{basura'?perfil[k]:JSON.stringify(perfil[k]));}
  },perfil);
  await ctx.addInitScript(()=>{ // ayudas de la prueba
    window.__meta=t=>{S.mode='run';S.t=t;S.pen=0;finishRace();};
    window.__fin=(si,t)=>{startRace(si);__meta(t);};
    window.__card=()=>{let n=0;while(!S.finShown&&n++<120*40)tick(FIX);if(S.podQ){let g=0;while(S.podQ&&g++<5)podNext();}};
    window.__cond=()=>$('finCond').textContent;
    window.__prg=()=>store.get('prg:v1',null);
  });
  if(preinit)await ctx.addInitScript(preinit);
  const p=await ctx.newPage();
  p.on('pageerror',e=>errs.push(e.message));
  p.on('console',m=>{if(m.type()==='error'&&!/supabase|ERR_FAILED|Failed to load resource/i.test(m.text()))errs.push(m.text());});
  await p.goto(url);
  await p.waitForFunction(()=>typeof S!=='undefined'&&S.mode==='menu'&&!!S.W,null,{timeout:120000});
  await p.waitForFunction(()=>!document.getElementById('era-splash'),null,{timeout:60000});
  if(url===URL&&espera)await p.waitForFunction(()=>prgReady,null,{timeout:60000,polling:100});
  await p.addStyleTag({content:'.scr{animation:none!important}'}); // para medir sin la entrada deslizante
  await p.evaluate(([lang,quieto])=>{if(quieto)window.requestAnimationFrame=()=>0; // sin dibujar
    settings.gfx='baja';applyGfx();settings.lang=lang;applyLang();renderMenu();
  },[lang,quieto]);
  return {p,ctx};
}
const reload=async p=>{await p.reload();await p.waitForFunction(()=>typeof S!=='undefined'&&S.mode==='menu'&&!!S.W&&prgReady,null,{timeout:120000,polling:100});
  await p.waitForFunction(()=>!document.getElementById('era-splash'),null,{timeout:60000});};

// comprueba la pantalla visible: botones de 44 px dentro de la ventana, sin solaparse entre sí y con el texto a la vista
const revisa=(p,sel)=>p.evaluate(sel=>{const root=document.querySelector(sel),bad=[];
  const vis=el=>el.getClientRects().length&&getComputedStyle(el).visibility!=='hidden';
  // recorte de cada elemento por sus contenedores con desplazamiento
  const clip=el=>{let r=el.getBoundingClientRect(),o={l:r.left,t:r.top,r:r.right,b:r.bottom};for(let q=el.parentElement;q;q=q.parentElement){const s=getComputedStyle(q);if(s.overflowX!=='visible'||s.overflowY!=='visible'){const c=q.getBoundingClientRect();o={l:Math.max(o.l,c.left),t:Math.max(o.t,c.top),r:Math.min(o.r,c.right),b:Math.min(o.b,c.bottom)};}}return o;};
  const bs=[...root.querySelectorAll('button')].filter(vis);
  for(const b of bs){const r=b.getBoundingClientRect(),id=b.id||b.textContent.trim().slice(0,18);
    if((r.width<43.5||r.height<43.5)&&!b.classList.contains('mbtn'))bad.push('pequeño '+id+' '+Math.round(r.width)+'x'+Math.round(r.height));
    if(b.closest('.panel,#liveries'))continue;
    if(r.left<-1||r.right>innerWidth+1||r.top<-1||r.bottom>innerHeight+1)bad.push('fuera '+id);
    const h=document.elementFromPoint((r.left+r.right)/2,(r.top+r.bottom)/2);if(!b.contains(h))bad.push('tapado '+id);}
  for(let i=0;i<bs.length;i++)for(let j=i+1;j<bs.length;j++){const a=clip(bs[i]),c=clip(bs[j]);if(Math.min(a.r,c.r)-Math.max(a.l,c.l)>15&&Math.min(a.b,c.b)-Math.max(a.t,c.t)>2)bad.push('solape '+(bs[i].id||bs[i].textContent.slice(0,12))+' / '+(bs[j].id||bs[j].textContent.slice(0,12)));}
  for(const e of root.querySelectorAll('.difBtn b,.difBtn small,.prgCard small,.prgCard .st,.prgCard b,.prgRow b,#prgSum span,.cupRow span,h2,.step'))if(vis(e)&&e.scrollWidth>e.clientWidth+1&&e.clientWidth)bad.push('recortado "'+e.textContent+'"');
  for(const e of root.querySelectorAll('.panel'))if(vis(e)&&e.scrollWidth>e.clientWidth+1)bad.push('panel con desborde horizontal '+e.id);
  for(const e of root.querySelectorAll('.panel'))if(vis(e)){const r=e.getBoundingClientRect();if(r.bottom>innerHeight+1||r.right>innerWidth+1)bad.push('panel fuera '+e.id);}
  return bad;},sel);

// perfil a medias: 9 medallas y 1 copa
const MEDIO={v:1,m:{bosque:3,'bosque~r':2,nieve:1,asfalto:2,grecia:3,colinas:1,montecarlo:1,suecia:2,vallserena:1},w:[1],seen:['pizarra'],mig:1};
const CASI={v:1,m:{},w:[1,2,3,4],seen:[],mig:1};
const TAM=[['1440x900',1440,900,false],['1180x820',1180,820,true],['844x390',844,390,true],['667x375',667,375,true],['390x844',390,844,true]];

(async()=>{
  fs.mkdirSync(OUT,{recursive:true});
  const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
  const orig=path.join(fs.mkdtempSync(path.join(os.tmpdir(),'prg-')),'antes.html');
  fs.writeFileSync(orig,cp.execFileSync('git',['show',BASE+':born-to-rally-DEV.html'],{cwd:ROOT,maxBuffer:1<<26}));

  console.log('1. Dificultad: rivales');
  const rivales=()=>{const o={};for(const car of [0,1,2]){settings.car=car;const p={v:3,seed:123456,car,i:0,res:[],rt:[]};
    o[car]=CHAMP.map((C,k)=>{champCond(C);const r=champRivalTimes(p,k);champRestore();return r;});}return o;};
  {
    const A=await open(b,{url:'file://'+orig}),B=await open(b);
    const antes=await A.p.evaluate(rivales),ahora=await B.p.evaluate(rivales);
    // con el ritmo de diciembre de 2026 (RITMO) los tramos duran más: los rivales, al paso del piloto automático
    let mx=-9,mn=9;for(const c in antes)antes[c].forEach((r,k)=>/* Montecarlo y Finlandia se rehicieron, y la segunda ronda de Suecia y España es otro tramo: ya no se comparan */k<2||k===3||k===7||k===6||k===9||r.forEach((v,i)=>{const q=ahora[c][k<8?k:k+2][i]/v-1;mx=Math.max(mx,q);mn=Math.min(mn,q);}));
    ok(mx<0.62&&mn>0.05,`sin dif en el guardado, los rivales van al ritmo nuevo, más pausado (de ${(mn*100).toFixed(1)} a ${(mx*100).toFixed(1)} %)`);    const r=await B.p.evaluate(()=>{const out={raros:[],ratio:{},med:[]},C=CHAMP[0];settings.car=1;champCond(C);const p={seed:5},base=champRivalTimes(p,0),g=J2();
      function J2(){return JSON.stringify(medalsFor(C.si));}
      for(const d of [undefined,0,5,'2',null,2.5,{}])out.raros.push(JSON.stringify(champRivalTimes({seed:5,dif:d},0))===JSON.stringify(base));
      for(const d of [1,2,3,4]){const x=champRivalTimes({seed:5,dif:d},0);out.ratio[d]=Math.max(...x.map((v,i)=>Math.abs(v-base[i]*DIF[d])));settings.dif=d;out.med.push(J2()===g);}
      champRestore();settings.dif=1;return Object.assign(out,{DIF});});
    ok(same(r.DIF,{1:1.34,2:1.18,3:1.07,4:1}),'DIF = 1,34 / 1,18 / 1,07 / 1');
    ok(r.raros.every(Boolean),'dif ausente o raro = Leyenda');
    ok(Object.entries(r.ratio).every(([d,x])=>x<=0.005*r.DIF[d]+0.0051) // los dos lados van redondeados a 0,01
      ,'con dif 1 a 4, p.rt = el de hoy por su multiplicador (±0,01): '+J(r.ratio));
    ok(r.med.every(Boolean),'la dificultad no cambia las medallas');
    await A.ctx.close();
    // un campeonato a medias sin dif carga y sigue
    await B.p.evaluate(()=>{store.set(CH_KEY,{v:4,seed:123456,car:1,i:2,res:[{t:90},{t:90}],rt:[[91,92,93,94,95,96,97,98,99],[91,92,93,94,95,96,97,98,99]]});toMenu('title');$('btnChamp').click();});
    const c=await B.p.evaluate(()=>({dif:$('champDif').textContent,go:$('champGo').textContent}));
    await B.p.evaluate(()=>{$('champGo').click();});
    const s=await B.p.evaluate(()=>({mode:S.mode,dif:S.champ&&S.champ.dif}));
    ok(c.dif==='Leyenda'&&/Continuar/.test(c.go)&&s.mode==='countdown'&&s.dif===undefined,'un campeonato sin dif a medias dice "Leyenda", continúa y no se le inventa dificultad');
    const env=()=>sent.map(x=>J(x));
    sent.length=0;
    await B.p.evaluate(()=>{toMenu('title');settings.dif=1;settings.car=1;store.set(CH_KEY,null);champStartNew();__meta(80);});await B.p.waitForTimeout(1200);ok(!sent.some(x=>/submit/.test(x.fn)),'un tramo sin tabla mundial (Col de la Brise) no manda tiempos en el campeonato');sent.length=0;
    for(const d of [1,4])await B.p.evaluate(d=>{toMenu('title');settings.dif=d;settings.car=1;const q={v:4,seed:5,car:1,dif:d,i:0,res:[],rt:[]};store.set(CH_KEY,q);champRun(q);__meta(80);},d); // con el calendario de antes: Col des Lacets sí tiene tabla
    await B.p.waitForTimeout(1500);
    const subs=sent.filter(x=>/submit/.test(x.fn)).map(x=>{const o=Object.assign({},x.body);return o;});
    ok(subs.length===2&&same(subs[0],subs[1]),'el envío online es idéntico en Debutante y en Leyenda ('+subs.length+' envíos)');
    await B.ctx.close();
  }

  console.log('2. Flujo de la dificultad');
  {
    const {p,ctx}=await open(b,{perfil:{tutSeen:1,settings:{dif:'x',lang:'es'}}});
    const st=()=>p.evaluate(()=>({scr:menuScr,step:($(SCR[menuScr]).querySelector('.step')||{}).textContent,foco:document.activeElement.dataset.v||document.activeElement.id,dif:settings.dif}));
    await p.evaluate(()=>{$('btnChamp').click();$('champGo').click();});let s=await st();
    ok(s.scr==='diff'&&s.step==='1/2'&&s.foco==='1'&&s.dif===1,'"Empezar" abre Dificultad (1/2) con Debutante preseleccionado (settings.dif raro = 1)');
    await p.keyboard.press('ArrowRight');await p.keyboard.press('Enter');s=await st(); // en horizontal bajo, 2x2
    ok(s.scr==='car'&&s.step==='2/2'&&s.dif===2,'teclado: → y Enter eligen Amateur y pasan al coche (2/2)');
    await p.keyboard.press('Escape');s=await st();ok(s.scr==='diff'&&s.foco==='2','Atrás desde el coche vuelve a Dificultad, en la elegida');
    await p.keyboard.press('Escape');s=await st();ok(s.scr==='champ','Atrás desde Dificultad vuelve al campeonato');
    await p.evaluate(()=>{$('champGo').click();padUI('ArrowDown');padUI('ArrowLeft');padUI('A');});s=await st();ok(s.scr==='car'&&s.dif===3,'mando: cruceta y A eligen Profesional');
    await p.evaluate(()=>{padUI('B');padUI('B');});ok((await st()).scr==='champ','mando: B, B vuelve al campeonato');
    await p.evaluate(()=>{$('champGo').click();$('difList').children[3].click();$('go').click();});
    s=await p.evaluate(()=>({mode:S.mode,dif:store.get(CH_KEY).dif,saved:store.get('settings').dif}));
    ok(s.mode==='countdown'&&s.dif===4&&s.saved===4,'el campeonato guarda p.dif y settings.dif recuerda la última');
    await p.evaluate(()=>{toMenu('champ');menuChamp=true;$('champNew').click();$('champNew').click();});s=await st();
    ok(s.scr==='diff'&&s.foco==='4','"Nuevo campeonato" (dos toques) pasa por Dificultad');
    await p.evaluate(()=>{store.set(CH_KEY,{v:4,seed:1,car:1,dif:2,i:11,res:Array(11).fill({t:10}),rt:Array(11).fill([91,92,93,94,95,96,97,98,99])});toMenu('champ');menuChamp=true;$('champGo').click();__meta(10);__card();$('againBtn').click();$('champGo').click();});
    ok((await st()).scr==='diff','al acabar, "Nuevo campeonato" y "Empezar" pasan por Dificultad');
    const libre=await p.evaluate(()=>{toMenu('title');$('btnStart').click();document.querySelector('.mode[data-v="single"]').click();const a=$('scrStage').querySelector('.step').textContent;$('toCond').click();$('toCar').click();return [a,$('scrCar').querySelector('.step').textContent,menuScr];});
    ok(same(libre,['1/4','3/4','car']),'el juego libre no cambia: '+libre.join(' '));
    await ctx.close();
  }

  console.log('3. Claves de récord y migración');
  {
    const {p,ctx}=await open(b);
    const rt=await p.evaluate(()=>{let n=0,bad=[];for(const st of STAGES)for(const car of [0,1,2])for(const season of SEASONS)for(const night of [false,true])for(const rain of [false,true])for(const rev of [false,true]){
        Object.assign(settings,{car,season,night,rain,rev});const k=bestKey(st.id).replace('best:v4:','best:v3:').replace(/@\d/,''),q=prgKey(k);n++;
        if(!q||q.id!==st.id||q.car!==CARS[car].id||q.season!==seasonOf(st.id)||q.night!==night||q.rain!==rain||q.rev!==rev)bad.push(k);}
      const malas=['best:v2:bosque','best:v1:bosque','best:v3:nada','best:v3:bosque:dia','best:v3:bosque:dia-verano','best:v3:nieve:dia-invierno','best:v3:suecia:dia-otono','best:v3:bosque:noche:r2','best:v3:bosque:r1:lino','rally:v3:verano:d:r2','best:v3:bosque:tarde'].filter(k=>prgKey(k));
      Object.assign(settings,{car:1,season:'verano',night:false,rain:false,rev:false});return {n,bad:bad.slice(0,5),malas};});
    ok(!rt.bad.length,`ida y vuelta bestKey → prgKey en las ${rt.n} combinaciones ${J(rt.bad)}`);
    ok(!rt.malas.length,'claves que el juego no genera no se leen '+J(rt.malas));
    // muestra de récords viejos justo en cada umbral y justo por encima: la medalla que da el juego de entonces, frente a la de la tabla fija
    const V=await open(b,{url:'file://'+orig});
    const m=await V.p.evaluate(()=>{const ids=STAGES.map(q=>q.id),out=[],recs={};
      for(let n=0;n<77;n++){const si=n%ids.length,id=ids[si],o={car:n%3,season:SEASONS[(n>>1)%4],night:!!(n%5<2),rain:!!(n%7<3),rev:!!(n%4<2)};Object.assign(settings,o);
        const k=bestKey(id);if(recs[k]!==undefined)continue;const meds=medalsFor(si),t=[meds.gold,meds.gold+0.01,meds.silver,meds.silver+0.01,meds.bronze,meds.bronze+0.01][(n+(n/6|0))%6];
        recs[k]=t;out.push({k,slot:id+(o.rev?'~r':''),med:{gold:3,silver:2,bronze:1}[medalOf(si,t)]||0,car:o.car,night:o.night,rain:o.rain,rev:o.rev,season:seasonOf(id)});}
      return {out,recs};});
    await V.ctx.close();
    Object.assign(m,await p.evaluate(({out,recs})=>{
      // cada récord por separado, para que el máximo de una casilla no tape un fallo
      for(const r of out){const q=prgKey(r.k),x=medalFor(recs[r.k],prgRefMeds(q));r.ref={gold:3,silver:2,bronze:1}[x]||0;store.set(r.k,{t:recs[r.k],at:1});}
      store.set('best:v2:bosque',{t:1});store.set('best:v3:bosque:dia-lluvia-primavera',{t:'x'});localStorage.removeItem('tramo3d:prg:v1');
      const want={};for(const r of out)if(r.med>(want[r.slot]||0))want[r.slot]=r.med;return {out,want};},m));
    const malas=m.out.filter(r=>r.med!==r.ref),uniq=k=>new Set(m.out.map(r=>r[k])).size;
    ok(m.out.length>=20&&!malas.length&&uniq('car')===3&&uniq('season')===4&&uniq('night')===2&&uniq('rain')===2&&uniq('rev')===2&&uniq('med')===4,
      `${m.out.length} récords de antes (3 coches, 4 estaciones, noche, lluvia, regreso; 0 a 3) dan la medalla que daba el juego de entonces ${J(malas.slice(0,3))}`);
    await reload(p);
    let g=await p.evaluate(()=>__prg());
    ok(g&&g.mig===1&&same(Object.entries(g.m).sort(),Object.entries(m.want).sort()),'al recargar, la migración deja las casillas esperadas ('+Object.keys(g.m).length+') y mig=1');
    await p.evaluate(()=>{for(const k of Object.keys(localStorage))if(k.includes('best:'))localStorage.removeItem(k);});await reload(p);
    ok(same((await p.evaluate(()=>__prg())).m,g.m),'borrar récords a mano no quita medallas');
    await ctx.close();
  }
  { // campeonatos viejos
    const gana=(v,n,extra)=>Object.assign({v,seed:1,car:1,i:n,res:Array(n).fill({t:80}),rt:Array(n).fill([91,92,93,94,95,96,97,98,99])},extra);
    const casos=[['v1 ganado (5 tramos)',{'champ:v1':gana(1,5)},[4]],['v2 ganado',{'champ:v2':gana(2,10)},[4]],['v3 ganado sin dif',{'champ:v3':gana(3,10)},[4]],['v3 ganado en Amateur',{'champ:v3':gana(3,10,{dif:2})},[2]],
      ['v3 perdido',{'champ:v3':gana(3,10,{res:Array(10).fill({t:200})})},[]],['v3 sin terminar',{'champ:v3':gana(3,9)},[]],
      ['roto: sin rt',{'champ:v3':gana(3,10,{rt:[]}),'champ:v2':gana(2,10,{res:Array(10).fill(null)}),'champ:v1':{v:1,i:5,res:'x',rt:5}},[]],['roto: texto',{'champ:v1':'hola','champ:v3':gana(3,10,{rt:Array(10).fill([1,2])})},[]]];
    for(const [n,pf,w] of casos){const {p,ctx}=await open(b,{perfil:Object.assign({tutSeen:1},pf)});const g=await p.evaluate(()=>__prg());ok(g&&same(g.w,w),`campeonato ${n}: copas ${J(g&&g.w)}`);await ctx.close();}
  }
  { // 200 récords con CPU x4: ningún bloque pasa de 50 ms y no se ejecuta botTime
    const {p,ctx}=await open(b);
    await p.evaluate(()=>{let n=0;const ghost=Array.from({length:1600},(_,k)=>1234.5+k);
      for(const st of STAGES)for(const car of [0,1,2])for(const night of [false,true])for(const rain of [false,true])for(const rev of [false,true]){
        if(n>=200)break;Object.assign(settings,{car,night,rain,rev,season:'verano'});const k=bestKey(st.id).replace('best:v4:','best:v3:').replace(/@\d/,'');if(store.set(k,{t:60+n%90,ghost,at:n}))n++;}
      Object.assign(settings,{car:1,season:'verano',night:false,rain:false,rev:false});localStorage.removeItem('tramo3d:prg:v1');});
    const cdp=await ctx.newCDPSession(p);await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
    const r=await p.evaluate(()=>new Promise(res=>{PRG={v:1,m:{},w:[],seen:[]};prgReady=false;let bot=0;const b0=window.botTime;window.botTime=(...a)=>{bot++;return b0(...a);};
      const T=[],st0=window.setTimeout,n=Object.keys(localStorage).filter(k=>k.startsWith('tramo3d:best:v3:')).length;
      window.setTimeout=(f,ms)=>st0(()=>{const t=performance.now();f();T.push(performance.now()-t);if(prgReady){window.setTimeout=st0;window.botTime=b0;res({n,bot,blocks:T.length,max:Math.max(...T),slots:Object.keys(PRG.m).length});}},ms);
      const t=performance.now();prgMigrate();T.push(performance.now()-t);}));
    await cdp.send('Emulation.setCPUThrottlingRate',{rate:1});
    ok(r.n>=200&&r.slots>0&&r.bot===0,`${r.n} récords migrados en ${r.blocks} bloques sin botTime (${r.slots} casillas)`);
    ok(r.max<=50,`bloque más largo con CPU x4: ${r.max.toFixed(1)} ms`);
    const w=await p.evaluate(()=>new Promise(res=>{PRG={v:1,m:{},w:[],seen:[]};prgReady=false;localStorage.removeItem('tramo3d:prg:v1');S.mode='run';prgMigrate();
      setTimeout(()=>{const a=prgReady||!!__prg();S.mode='menu';const t=setInterval(()=>{if(prgReady){clearInterval(t);res({a,b:!!__prg().mig});}},100);},700);}));
    ok(!w.a&&w.b,'en carrera la migración espera; al volver al menú termina');
    await ctx.close();
  }

  console.log('4. Medallas en carrera, avisos y premios');
  {
    const {p,ctx}=await open(b);
    const bos=await p.evaluate(()=>STAGES.findIndex(q=>q.id==='bosque'));
    let r=await p.evaluate(si=>{const m=medalsFor(si);__fin(si,m.bronze);__card();const a={c:__cond(),g:__prg(),col:getComputedStyle($('finCond').querySelector('.prgL')).color,vis:$('finCond').querySelector('.prgL').getClientRects().length>0};
      __fin(si,m.bronze);__card();a.rep=__cond();__fin(si,m.bronze+9);__card();a.peor=__prg().m.bosque;__fin(si,m.silver);__card();a.pl=__cond();__fin(si,m.gold);__card();a.oro=__prg().m.bosque;
      settings.rev=true;const mr=medalsFor(si);__fin(si,mr.bronze);__card();a.rev=__cond();settings.rev=false;toMenu('title');return a;},bos);
    ok(/Decoración nueva: Pizarra/.test(r.c)&&!/Medalla nueva/.test(r.c)&&r.g.m.bosque===1&&r.col==='rgb(255, 204, 0)'&&r.vis,'un bronce nuevo enseña Pizarra en amarillo en la tarjeta: "'+r.c.split('\n').pop()+'"');
    ok(!/nueva/.test(r.rep)&&r.peor===1,'repetirlo no vuelve a avisar y un tiempo peor no baja la casilla');
    ok(/Medalla nueva: 1\/54/.test(r.pl)&&r.oro===3&&/Medalla nueva: 2\/54/.test(r.rev),'mejorar avisa "Medalla nueva: n/54"; el regreso es otra casilla');
    r=await p.evaluate(()=>{const g=__prg();g.m={bosque:1};localStorage.setItem('tramo3d:prg:v1',JSON.stringify({v:1,m:{bosque:3,'nieve~r':2},w:[2],seen:[],mig:1}));
      const si=STAGES.findIndex(q=>q.id==='grecia');__fin(si,medalsFor(si).bronze);const x=__prg();toMenu('title');return x;});
    ok(r.m.bosque===3&&r.m['nieve~r']===2&&r.m.grecia===1&&r.w.includes(2),'dos pestañas: se relee y se une por máximo');
    // tramo guiado
    r=await p.evaluate(()=>{const a=localStorage.getItem('tramo3d:prg:v1');startTut();__meta(10);const z=localStorage.getItem('tramo3d:prg:v1');toMenu('title');return a===z;});
    ok(r,'el tramo guiado no escribe prg');
    // rally: la línea sobrevive a las reescrituras, también en el último tramo
    r=await p.evaluate(()=>{PRG={v:1,m:{},w:[],seen:[],mig:1};localStorage.removeItem('tramo3d:prg:v1');settings.car=1;startRally();const out=[];
      for(let k=0;k<5;k++){__meta(medalsFor(S.si).bronze);out.push(__cond());__card();if(k<4)$('nextBtn').click();}toMenu('title');return out;});
    ok(/Rally 1\/5\nDecoración nueva: Pizarra$/.test(r[0]),'rally, primer tramo: condiciones y premio');
    ok(/Rally 5\/5\nDecoración nueva: Turquesa$/.test(r[4]),'rally, último tramo: "'+r[4].replace('\n',' | ')+'"');
    // campeonato: medalla, asistencia y premio al ganar
    r=await p.evaluate(()=>{PRG={v:1,m:{},w:[],seen:['pizarra'],mig:1};localStorage.removeItem('tramo3d:prg:v1');settings.damage=true;settings.dif=3;store.set(CH_KEY,null);champStartNew();
      __meta(medalsFor(S.si).bronze);const a=__cond();__card();
      const otros=[91,92,93,94,95,96,97,98,99].map(x=>x*3);
      store.set(CH_KEY,{v:4,seed:1,car:1,dif:3,i:1,res:[{t:80}],rt:[otros]});champRun(champLoad());__meta(200);const s=__cond();__card();
      PRG.m={bosque:1};store.set(CH_KEY,{v:4,seed:1,car:1,dif:3,i:11,res:Array(11).fill({t:10}),rt:Array(11).fill(otros)});champRun(champLoad());__meta(10);const g=__cond(),tag=S.podQ[1].tag;__card();
      toMenu('champ');return {a,s,g,tag,w:__prg().w,title:$('finTitle').textContent,dif:$('champDif').textContent};});
    ok(/Campeonato 1\/18\nDecoración nueva|Campeonato 1\/18\nMedalla nueva/.test(r.a),'campeonato, tramo normal: la línea sobrevive ("'+r.a.replace(/\n/g,' | ')+'")');
    ok(/Carro intacto/.test(r.s)&&/Campeonato 2\/12/.test(r.s),'con "Coche intacto" la tarjeta conserva sus líneas ("'+r.s.replace(/\n/g,' | ')+'")');
    ok(same(r.w,[3])&&/3 decoraciones nuevas\. Míralas en Premios\./.test(r.g),'ganar en Profesional: copa 3 y las 3 decoraciones de 1 a 3 ("'+r.g.replace(/\n/g,' | ')+'")');
    ok(r.tag==='Clasificación final · Profesional'&&r.dif==='Profesional','el podio final y el campeonato dicen la dificultad');
    r=await p.evaluate(()=>{PRG={v:1,m:{},w:[],seen:[],mig:1};localStorage.removeItem('tramo3d:prg:v1');settings.lang='en';applyLang();const si=STAGES.findIndex(q=>q.id==='bosque');__fin(si,medalsFor(si).bronze);const a=__cond();__card();__fin(si,medalsFor(si).silver);const z=__cond();toMenu('title');settings.lang='es';applyLang();return [a,z,__prg()];});
    ok(/New livery: Slate$/.test(r[0])&&/New medal: 1\/54$/.test(r[1])&&!/Pizarra|Slate/.test(J(r[2])),'en inglés; prg guarda ids, no textos');
    await ctx.close();
  }

  console.log('5. Decoraciones');
  {
    const B=await open(b);
    const z=await B.p.evaluate(()=>{const o=[];for(let i=0;i<LIVERIES.length;i++){settings.livery=i;ensureCar();o.push(carLivery+'|'+carMesh.L);}return {n:new Set(o).size,t:LIVERIES.length,e:GL.gl.getError()};}).catch(e=>({e:e.message}));
    ok(z.n===15&&z.t===15&&!z.e,'15 decoraciones, cada una repinta el carro '+J(z));
    const d=await B.p.evaluate(()=>({need:LIVERIES.slice(5).map(L=>L.id+':'+L.need),es:T.es.liv,en:T.en.liv}));
    ok(d.need.join(' ')==='pizarra:m,1 turquesa:m,5 morado:m,11 naranja:m,22 plata:s,11 oro:g,22 celeste:c,1 rosa:c,2 lima:c,3 granate:c,4'&&d.es.length===15&&d.en.length===15&&d.es[10]==='Oro'&&d.en[10]==='Gold','premios, umbrales y nombres en orden');
    await B.ctx.close();
  }
  { // settings.livery inválido o sin ganar
    for(const [liv,prg,want,n] of [[99,null,0,'inexistente'],[9,null,0,'sin ganar'],[-1,null,0,'negativa'],[4,MEDIO,4,'ganada'],[2,null,2,'gratis']]){
      const {p,ctx}=await open(b,{perfil:Object.assign({tutSeen:1,settings:{livery:liv,lang:'es'}},prg?{'prg:v1':prg}:{})});
      const r=await p.evaluate(()=>[settings.livery,store.get('settings').livery]);ok(r[0]===want&&r[1]===want,`decoración ${n} (${liv}) al abrir: ${r[0]}`);await ctx.close();}
    // durante la migración no se toca: se gana con los récords viejos
    const {p,ctx}=await open(b,{perfil:{tutSeen:1,settings:{livery:4,lang:'es'},'best:v3:bosque':{t:60}},preinit:()=>{window.__liv=[];const s=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k==='tramo3d:settings')__liv.push(JSON.parse(v).livery);return s.call(this,k,v);};}});
    const r=await p.evaluate(()=>({l:settings.livery,all:__liv}));ok(r.l===4&&!r.all.includes(0),'una decoración que la migración concede no se pierde al abrir ('+r.l+')');
    await ctx.close();
  }

  console.log('6. Datos rotos, sin sitio y sin almacenamiento');
  for(const [n,v] of [['texto roto','{basura'],['un número',7],['sin v',{m:{bosque:3}}],['v:2',{v:2,m:{bosque:3},mig:1}],['null',null],['campos raros',{v:1,m:{bosque:9,nada:1,nieve:'3',asfalto:2},w:[0,7,'1',2],seen:[5,'x','oro'],mig:1}]]){
    const {p,ctx}=await open(b,{perfil:{tutSeen:1,'prg:v1':v,'best:v3:desierto':{t:50}}});
    const r=await p.evaluate(()=>{$('btnPilot').click();return {g:__prg(),c:$('prgCount').textContent};});
    const good=n==='campos raros'?same(r.g.m,{asfalto:2})&&same(r.g.w,[2])&&r.c==='1/54':same(r.g.m,{desierto:3})&&r.g.mig===1&&r.c==='1/54';
    ok(good,`prg ${n}: ${J(r.g.m)}`);await ctx.close();}
  { const {p,ctx}=await open(b,{perfil:{tutSeen:1,'best:v3:desierto':{t:50}},preinit:()=>{const s=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k==='tramo3d:prg:v1')throw new DOMException('lleno','QuotaExceededError');return s.call(this,k,v);};}});
    const r=await p.evaluate(()=>{const si=STAGES.findIndex(q=>q.id==='bosque');__fin(si,medalsFor(si).bronze);__card();const c=__cond();toMenu('title');$('btnPilot').click();return {c,n:$('prgCount').textContent,g:__prg()};});
    ok(r.n==='2/54'&&r.g===null&&/nueva/.test(r.c),'cuota llena: las medallas viven en memoria, sin mig y sin errores');await ctx.close(); }
  { // cuota llena de verdad: se podan fantasmas como con los récords
    const {p,ctx}=await open(b);
    const r=await p.evaluate(()=>{store.set('best:v3:bosque',{t:60,ghost:Array(40000).fill(1234.5),at:1});let s='x'.repeat(1<<18),i=0;localStorage.removeItem('tramo3d:prg:v1');while(s.length>0){try{localStorage.setItem('relleno'+(i++),s);}catch(e){s=s.slice(Math.ceil(s.length/2));}}
      PRG.m.nieve=2;prgSave();return {g:__prg(),ghost:!!store.get('best:v3:bosque').ghost,t:store.get('best:v3:bosque').t};});
    ok(r.g&&r.g.m.nieve===2&&!r.ghost&&r.t===60,'sin sitio: prg se guarda podando fantasmas y los tiempos se conservan');await ctx.close(); }
  { const {p,ctx}=await open(b,{perfil:{},preinit:()=>{for(const k of ['getItem','setItem','key','removeItem'])Storage.prototype[k]=()=>{throw new DOMException('no','SecurityError');};}});
    const r=await p.evaluate(()=>{const si=STAGES.findIndex(q=>q.id==='bosque');__fin(si,medalsFor(si).bronze);__card();toMenu('title');$('btnPilot').click();return $('prgCount').textContent;});
    ok(r==='1/54','sin almacenamiento (modo privado): funciona en la sesión');await ctx.close(); }
  { const {p,ctx}=await open(b,{perfil:{}});
    const r=await p.waitForFunction(()=>!$('tutAsk').hidden,null,{timeout:30000}).then(()=>true,()=>false);
    ok(r,'perfil limpio: la oferta del tutorial sigue saliendo (con prg ya escrito)');await ctx.close(); }

  console.log('7. Piloto y Dificultad en los 5 tamaños (con capturas)');
  for(const [nom,w,h,touch] of TAM){
    const {p,ctx}=await open(b,{vp:{width:w,height:h},touch,perfil:{tutSeen:1,'prg:v1':MEDIO,settings:{lang:'es',gfx:'baja'}}});
    const shot=async n=>{await p.evaluate(()=>{for(let i=0;i<3;i++)render(1);});await p.waitForTimeout(400); // sin bucle: tres dibujos bastan para asentar la cámara
      await p.screenshot({path:path.join(OUT,'prg-'+n+'-'+nom+'.png')});};
    const toca=async sel=>touch?p.tap(sel,{timeout:120000}):p.click(sel,{timeout:120000});
    const t0=await p.evaluate(()=>({n:$('btnPilot').textContent.trim(),dot:!$('btnPilot').querySelector('i').hidden,r:$('btnPilot').getBoundingClientRect().toJSON(),fs:$('fsBtn').hidden?null:$('fsBtn').getBoundingClientRect().toJSON()}));
    ok(t0.n==='9/54'&&t0.dot&&t0.r.height>=44&&t0.r.width>=44&&Math.abs(w-22-t0.r.right)<2&&(!t0.fs||t0.r.top>=t0.fs.bottom),`${nom}: placa "9/54" con punto, arriba a la derecha`);
    let bad=await revisa(p,'#scrTitle');ok(!bad.length,`${nom}: título sin solapes ${J(bad)}`);await shot('titulo');
    for(const lang of ['en','es']){
      await p.evaluate(l=>{toMenu('title');settings.lang=l;applyLang();renderMenu();PRG.seen=['pizarra'];store.set('prg:v1',PRG);},lang);
      await toca('#btnPilot');
      bad=await revisa(p,'#scrPilot');
      const f=await p.evaluate(()=>({scr:menuScr,foco:document.activeElement.closest('#scrPilot')?document.activeElement.dataset.v||document.activeElement.dataset.liv:null,tabs:$('prgTabs').getClientRects().length>0,
        filas:[...$('prgGrid').querySelectorAll('.prgRow[data-st]')].filter(x=>x.getClientRects().length).length,h:Math.min(...[...$('prgGrid').querySelectorAll('.prgRow[data-st]')].map(x=>x.getBoundingClientRect().height)),
        des:getComputedStyle($('prgGrid')).overflowY==='auto',g:[$('prgGrid').scrollHeight-$('prgGrid').clientHeight,$('prgRew').scrollHeight-$('prgRew').clientHeight],letras:[...$('prgGrid').querySelectorAll('.medal:not(.none)')].map(x=>x.textContent).join('')}));
      const ancho=w>=900&&h>=620;
      ok(f.scr==='pilot'&&f.tabs===!ancho&&f.filas===27&&(ancho||f.foco==='m')&&f.foco!=null,`${nom} ${lang}: Piloto ${ancho?'en dos columnas':'con pestañas'}, 27 tramos y foco inicial`);
      ok(f.letras.length===9&&new RegExp(lang==='es'?'^[OPB]+$':'^[GSB]+$').test(f.letras),`${nom} ${lang}: medallas con letra ${f.letras}`);
      if(ancho)ok(f.g[0]<=1&&f.g[1]<=1,`${nom} ${lang}: sin deslizar (${f.g})`);else if(!(w<h))ok(f.g[0]<=1||f.des,`${nom} ${lang}: las medallas caben o se deslizan (${f.g[0]})`);
      ok(!bad.length,`${nom} ${lang}: Piloto medallas sin solapes ni recortes ${J(bad)}`);
      if(lang==='es')await shot(ancho?'piloto':'piloto-medallas');
      if(!ancho){await toca('#prgTabs [data-v="r"]');bad=await revisa(p,'#scrPilot');ok(!bad.length,`${nom} ${lang}: Piloto premios sin solapes ni recortes ${J(bad)}`);if(lang==='es')await shot('piloto-premios');}
      const c=await p.evaluate(()=>[...$('prgRew').children].map(x=>({t:x.innerText.replace(/\s+/g,' '),vis:x.getClientRects().length>0,h:x.getBoundingClientRect().height})));
      ok(c.length===10&&c.every(x=>x.vis&&x.h>=44)&&new RegExp(lang==='es'?'Pizarra 1 medalla (Usar)':'Slate 1 medal (Use)','i').test(c[0].t)&&/9\/11/.test(c[2].t)&&new RegExp(lang==='es'?'Nuevo':'New','i').test(c[1].t)&&!new RegExp(lang==='es'?'Nuevo':'New','i').test(c[0].t),
        `${nom} ${lang}: 10 premios con avance y "Nuevo" en los no vistos`);
      // usar un premio
      await toca('#prgRew [data-liv="6"]');
      const u=await p.evaluate(()=>({l:settings.livery,t:$('prgRew').querySelector('[data-liv="6"]').innerText,foco:document.activeElement.dataset.liv,mesh:carLivery.startsWith('turquesa:')}));
      ok(u.l===6&&new RegExp(lang==='es'?'En uso':'In use','i').test(u.t)&&u.foco==='6'&&u.mesh,`${nom} ${lang}: "Usar" pone la decoración en el coche`);
      await p.evaluate(()=>$('prgRew').querySelector('[data-liv="13"]').click());
      ok(await p.evaluate(()=>settings.livery===6),`${nom} ${lang}: un premio bloqueado no se puede usar`);
      // teclado y mando
      await p.keyboard.press('Escape');
      ok(await p.evaluate(()=>menuScr==='title'&&document.activeElement===$('btnPilot')&&$('btnPilot').querySelector('i').hidden),`${nom} ${lang}: Esc vuelve a la placa, ya sin punto`);
      await p.evaluate(()=>{settings.livery=0;saveSettings();ensureCar();});
      await p.keyboard.press('ArrowDown');const d1=await p.evaluate(()=>document.activeElement.id);await p.keyboard.press('ArrowUp');const d2=await p.evaluate(()=>document.activeElement.id);
      await p.keyboard.press('Enter');
      const k=await p.evaluate(()=>{const key=c=>menuKey({code:c,target:document.activeElement,preventDefault(){}}),ui=['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'];
        const seen=new Set(),mira=()=>{const q=[document.activeElement];seen.add(q[0]);while(q.length){const el=q.shift();for(const c of ui){el.focus();key(c);const z=document.activeElement;if(!seen.has(z)){seen.add(z);q.push(z);}}}};
        mira();const atras=seen.has($('scrPilot').querySelector('.back'));
        if($('prgTabs').getClientRects().length){prgTab('r');$('prgTabs').querySelector('[data-v="r"]').focus();seen.clear();mira();}
        const cards=[...seen].filter(x=>x.dataset.liv).length;padUI('B');return {cards,atras,scr:menuScr,foco:document.activeElement.id};});
      ok(d1==='btnChamp'&&d2==='btnPilot',`${nom} ${lang}: ↓ a Campeonato y ↑ de vuelta a la placa`);
      ok(k.cards===10&&k.atras&&k.scr==='title'&&k.foco==='btnPilot',`${nom} ${lang}: flechas/mando recorren los 10 premios (${k.cards}) y B vuelve`);
      // dificultad
      await p.evaluate(()=>{store.set(CH_KEY,null);$('btnChamp').click();});await toca('#champGo');
      bad=await revisa(p,'#scrDiff');
      const tx=await p.evaluate(()=>$('scrDiff').innerText.toUpperCase().replace(/\s+/g,' '));
      const want=lang==='es'?['DIFICULTAD','DEBUTANTE','RIVALES TRANQUILOS','AMATEUR','PARA RITMO DE PLATA','PROFESIONAL','CASI SIN ERRORES','LEYENDA','PARA RITMO DE ORO','1/2']:['DIFFICULTY','ROOKIE','RELAXED RIVALS','AMATEUR','FOR SILVER PACE','PRO','FEW MISTAKES ALLOWED','LEGEND','FOR GOLD PACE','1/2'];
      ok(!bad.length&&want.every(x=>tx.includes(x)),`${nom} ${lang}: Dificultad sin solapes y con sus textos ${J(bad)}`);
      if(lang==='es')await shot('dificultad');
      await toca('#difList [data-v="1"]');
      ok(await p.evaluate(()=>menuScr==='car'),`${nom} ${lang}: tocar una dificultad pasa al coche`);
    }
    // coche con las ganadas
    const car=await p.evaluate(()=>{PRG.m={};for(const q of STAGES){PRG.m[q.id]=2;PRG.m[q.id+'~r']=2;}PRG.w=[1,2,3];settings.livery=13;ensureCar();renderMenu();
      const lv=$('liveries'),sel=lv.querySelector('.sel'),a=sel.getBoundingClientRect(),c=lv.getBoundingClientRect();
      return {n:lv.children.length,in:a.left>=c.left-1&&a.right<=c.right+1,w:c.right<=innerWidth+1,sw:lv.scrollWidth>lv.clientWidth};});
    bad=await revisa(p,'#scrCar');
    ok(car.n===13&&car.in&&car.w&&!bad.length,`${nom}: coche con 13 decoraciones (5 + 8 ganadas), la elegida a la vista ${car.sw?'(se desliza)':''} ${J(bad)}`);
    await shot('coche');
    ok(await p.evaluate(()=>{setScr('pilot');prgTab('r');const c=[...document.querySelectorAll('.prgCard')];const r=c.length===10&&c.every(x=>{const w=x.firstElementChild,a=w.getBoundingClientRect(),n=x.querySelector('b').getBoundingClientRect();return getComputedStyle(w,'::after').content==='none'&&(a.bottom<=n.top+1||a.right<=n.left);});setScr('car');return r;}),`${nom}: muestras de color limpias y sin tocar el nombre`);
    // tarjeta de meta con premio
    await p.evaluate(()=>{PRG={v:1,m:{},w:[],seen:[],mig:1};localStorage.removeItem('tramo3d:prg:v1');settings.livery=0;const si=STAGES.findIndex(q=>q.id==='bosque');settings.stage=si;const t=medalsFor(si).bronze;startRace(si);__meta(t);S.finShown=true;S.mode='finish';show('finish');});
    const fin=await p.evaluate(()=>{const e=$('finCond').querySelector('.prgL'),r=e.getBoundingClientRect(),c=$('finish').querySelector('.card').getBoundingClientRect();return {vis:r.height>0&&r.top>=c.top&&r.bottom<=Math.min(c.bottom,innerHeight),t:e.textContent};});
    ok(fin.vis,`${nom}: la línea del premio se ve en la tarjeta de meta ("${fin.t}")`);await shot('meta');
    await ctx.close();
  }

  ok(!errs.length,'sin errores de consola '+J(errs.slice(0,4)));
  await b.close();
  console.log(fails?'FALLAN '+fails:'TODO OK');process.exit(fails?1:0);
})();
