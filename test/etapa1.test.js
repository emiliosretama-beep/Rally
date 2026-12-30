// Pruebas de la etapa 1 (tutorial guiado "Aprende a correr") en born-to-rally-DEV.html.
// Uso:  node test/etapa1.test.js   (desde la carpeta del juego; necesita Playwright y Chromium)
// Bloquea Supabase: ninguna prueba envía tiempos ni llega a la clasificación real.
const {chromium}=require('playwright');
const path=require('path');
const URL='file://'+path.resolve(process.env.GAME||path.resolve(__dirname,'..','born-to-rally-DEV.html'));
const BEST='tramo3d:best:v4:bosque';
const WEIRD={car:2,night:true,rain:true,rev:true,season:'invierno',damage:true};
let fails=0;const ok=(c,msg)=>{console.log((c?'  OK   ':'  FALLA ')+msg);if(!c)fails++;};

// abre el juego en el título; devuelve la página, sus errores y las peticiones a Supabase bloqueadas
async function open(b,{vp={width:844,height:390},touch=true,init=null}={}){
  const ctx=await b.newContext({viewport:vp,deviceScaleFactor:1,hasTouch:touch,isMobile:touch});
  if(init)await ctx.addInitScript(init);
  const p=await ctx.newPage();const errs=[],reqs=[];
  p.on('pageerror',e=>errs.push(e.message));
  p.on('console',m=>{if(m.type()==='error'&&!/supabase|ERR_FAILED|Failed to load resource/i.test(m.text()))errs.push(m.text());});
  await p.route(/supabase/,r=>{reqs.push(r.request().url());return r.abort();});
  await p.goto(URL);
  await p.waitForFunction(()=>typeof S!=='undefined'&&S.mode==='menu'&&!!S.W,null,{timeout:60000});
  await p.waitForFunction(()=>!document.getElementById('era-splash'),null,{timeout:30000}).catch(()=>{});
  await p.waitForTimeout(900);
  return {p,ctx,errs,reqs};
}
const offered=p=>p.evaluate(()=>!$('tutAsk').hidden);
// espera a que la oferta esté abierta (want=true) o cerrada (want=false); devuelve si se cumplió a tiempo
async function waitOffer(p,want,ms=4000){
  return p.waitForFunction(w=>(!$('tutAsk').hidden)===w,want,{timeout:ms}).then(()=>true,()=>false);
}

// Recorre el tutorial entero con el piloto automático del juego (sin dibujar). Un tutTick cada 2 pasos de 1/120 s (= 1/60 s reales).
const RUN_TUT=()=>{
  const log=[];let last=null,guard=0;const shown=()=>{const b=$('tut');return b.hidden?null:b.children[0].textContent+'|'+b.children[1].textContent;};
  playerInput=function(){return botInput(S.car,S.st,S.trk,1.4);};
  const st0={car:settings.car,season:settings.season,night:settings.night,rain:settings.rain,rev:settings.rev,damage:settings.damage};
  let forced=null;
  while(!S.finShown&&guard<120*400){
    guard++;
    if(S.mode==='menu')break;
    tick(FIX);
    if(S.mode==='run'){if(guard%2===0)tutTick(1/60);
      if(!forced)forced={car:settings.car,season:settings.season,night:settings.night,rain:settings.rain,rev:settings.rev,damage:settings.damage,stage:S.st.id};}
    const cur=shown();if(cur!==last){log.push({t:+S.t.toFixed(2),cur});last=cur;}
  }
  const finTime=$('finTime')?getComputedStyle($('finTime')).display:null;
  return {log,st0,forced,finShown:S.finShown,mode:S.mode,finTitle:$('finTitle').textContent,finTime,finCond:$('finCond').textContent,
    menuVisible:!$('finish').hidden,tutSkipLabel:$('tutSkip').textContent,guard};
};

(async()=>{
  const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
  const allErrs=[];let allReqs=0;

  console.log('1. Oferta');
  {
    const {p,ctx,errs,reqs}=await open(b,{touch:false,vp:{width:1280,height:720}});
    ok(await waitOffer(p,true,8000),'perfil limpio: aparece la oferta una vez');
    const t1=await p.evaluate(()=>[$('tutYes').textContent,$('tutNo').textContent,document.querySelector('#tutAsk h2').textContent,document.querySelector('#tutAsk p').textContent]);
    ok(t1.every(x=>x&&x.trim()),'la oferta tiene sus textos ('+t1.join(' / ')+')');
    await p.keyboard.press('Escape');
    ok(await waitOffer(p,false,3000),'Esc = "Ahora no": la oferta se cierra');
    ok(await p.evaluate(()=>store.get('tutSeen',null)===1),'Esc guarda tutSeen=1');
    await p.reload();await p.waitForFunction(()=>typeof S!=='undefined'&&S.mode==='menu'&&!!S.W,null,{timeout:60000});
    await p.waitForTimeout(2500);
    ok(!(await offered(p)),'tras recargar no vuelve a ofrecerla');
    allErrs.push(...errs);allReqs+=reqs.length;await ctx.close();
  }
  {
    const {p,ctx,errs,reqs}=await open(b,{touch:false,vp:{width:1280,height:720},init:`if(!localStorage.getItem('tramo3d:bosqueTest')){localStorage.setItem('${BEST}',JSON.stringify({t:99,splits:[],cp:[],ghost:[]}));localStorage.setItem('tramo3d:bosqueTest','1');}`});
    await p.waitForTimeout(2500);
    ok(!(await offered(p)),'con un récord guardado en '+BEST+' no aparece');
    allErrs.push(...errs);allReqs+=reqs.length;await ctx.close();
  }
  {
    const {p,ctx,errs,reqs}=await open(b,{touch:false,vp:{width:1280,height:720}});
    ok(await waitOffer(p,true,8000),'Enter en la oferta (teclado): aparece');
    await p.keyboard.press('Enter');
    const started=await p.waitForFunction(()=>S.mode==='countdown'||S.mode==='run',null,{timeout:8000}).then(()=>true,()=>false);
    ok(started&&await p.evaluate(()=>!!S.tut&&S.st.id===TUT_T.id&&TUT_T.id==='kakia'),'Enter con teclado arranca el tutorial en Kakia Petra');
    allErrs.push(...errs);allReqs+=reqs.length;await ctx.close();
  }

  console.log('2. Tutorial completo con el piloto automático');
  let fullLog=null;
  {
    const {p,ctx,errs,reqs}=await open(b,{vp:{width:844,height:390},touch:true,init:null});
    await waitOffer(p,true,8000);
    const storeBefore=await p.evaluate(()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/best|rally|champ/.test(k))o[k]=localStorage.getItem(k);}return o;});
    await p.click('#tutYes');
    await p.waitForTimeout(100);
    const r=await p.evaluate(RUN_TUT);
    fullLog=r;
    const plates=[];for(const e of r.log){if(!e.cur)continue;const pl=e.cur.split('|')[0]+'';plates.push(pl);}
    const seq=[];for(const e of r.log)if(e.cur){const key=e.cur.split('|')[0];if(!seq.length||seq[seq.length-1]!==key)seq.push(key);}
    console.log('     secuencia de avisos: '+seq.join(' → '));
    const firstAt=n=>r.log.findIndex(e=>e.cur&&e.cur.startsWith(n+'/5'));
    const order=[1,2,3,4,5].map(firstAt);
    ok(order.every(i=>i>=0)&&order.every((v,k)=>k===0||v>order[k-1]),'salen las 5 lecciones en orden');
    ok(r.log.every(e=>e.cur===null||e.cur.split('|').length===2),'cada aviso es uno solo (una caja, un título y un texto)');
    const freeWord=(/Ahora tú|Your turn/).test(r.log.map(e=>e.cur||'').join(' '));
    ok(freeWord,'al final sale el aviso de tutFree');
    ok(r.finShown&&r.mode==='finish','el tramo acaba con la tarjeta de meta del tutorial');
    ok(/¡Ya sabes correr!|You\'re ready to rally!/.test(r.finTitle),'la tarjeta de meta dice "¡Ya sabes correr!"');
    ok(r.finTime==='none','la tarjeta de meta oculta el tiempo ('+r.finTime+')');
    ok(r.forced&&r.forced.car===5&&r.forced.season==='verano'&&r.forced.night===false&&r.forced.rain===false&&r.forced.rev===false&&r.forced.damage===false&&r.forced.stage==='kakia','durante el tutorial: el Rally3 (coche 5), verano, de día, seco, ida, sin daños, en Kakia Petra');
    const storeAfter=await p.evaluate(()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/best|rally|champ/.test(k))o[k]=localStorage.getItem(k);}return o;});
    ok(JSON.stringify(storeBefore)===JSON.stringify(storeAfter),'no se crea ni cambia ninguna clave best, rally o champ');
    ok(reqs.length===0,'0 peticiones a Supabase durante el tutorial ('+reqs.length+')');
    await p.click('#menuBtn');
    await p.waitForTimeout(300);
    ok(await p.evaluate(()=>S.mode==='menu'&&!S.tut),'"Ir al menú" vuelve al título sin tutorial');
    allErrs.push(...errs);allReqs+=reqs.length;await ctx.close();
  }

  console.log('2b. Salida de pista, pausa y volver a la pista');
  {
    const {p,ctx,errs,reqs}=await open(b,{vp:{width:844,height:390},touch:true});
    await waitOffer(p,true,8000);
    const r=await p.evaluate(()=>{const o={};
      $('tutYes').click();
      let i=0;while(S.mode!=='run'&&i<5000){tick(FIX);i++;}
      for(let k=0;k<60;k++)tutTick(1/60);
      o.l1=S.tut.L&&S.tut.L.key;
      pauseGame();o.pauseBoxHidden=$('tut').hidden;o.pauseRestart=!$('restartBtn').hidden;o.pauseQuit=$('quitBtn').textContent;
      o.pauseQuitOk=$('quitBtn').textContent===t('tutQuit');
      resumeGame();
      S.car.td=S.st.roadW;                       // fuera de la pista
      for(let k=0;k<60;k++)tutTick(1/60);       // 1 s
      o.l5x=S.tut.L&&S.tut.L.key;o.resetShown=!$('resetBtn').hidden;o.boxShown=!$('tut').hidden;
      resetToTrack();o.reset5=!!S.tut.reset5;
      for(let k=0;k<80;k++)tutTick(1/60);      // se aprende a partir de 1,2 s de lección (1,33 s aquí)
      o.okText=$('tut').children[1].textContent;o.okWant=t('tutOk');
      for(let k=0;k<60;k++)tutTick(1/60);
      o.l5xAfter=S.tut.L?S.tut.L.key:null;o.end5=S.tut.end5;o.freeOn=S.tut.fs;
      return o;});
    ok(r.l1==='1','la lección 1 empieza al ¡Ya!');
    ok(r.pauseBoxHidden===true,'en pausa el aviso se oculta');
    ok(r.pauseRestart===true,'en pausa "Reiniciar" está visible en el tutorial');
    ok(r.pauseQuitOk,'en pausa "Salir" dice "Salir del tutorial"');
    ok(r.l5x==='5x'&&r.resetShown&&r.boxShown,'fuera de la pista 1 s: sale la lección 5 con el botón Volver a la pista');
    ok(r.reset5===true&&r.okText===r.okWant,'volver a la pista la cuenta como aprendida y muestra "¡Eso!"');
    ok(r.l5xAfter===null&&r.end5===true&&r.freeOn===1,'al cerrarse, la lección 5 deja paso a tutFree');
    ok(reqs.length===0,'0 peticiones a Supabase en la prueba de pausa ('+reqs.length+')');
    allErrs.push(...errs);allReqs+=reqs.length;await ctx.close();
  }

  console.log('3. Ajustes raros: saltar, salir y terminar');
  for(const how of ['saltar','salir','terminar']){
    const {p,ctx,errs,reqs}=await open(b,{vp:{width:844,height:390},touch:true,init:null});
    await p.evaluate(w=>{const s=Object.assign({},settings,w);s.car=Math.min(2,CARS.length-1);localStorage.setItem('tramo3d:settings',JSON.stringify(s));},WEIRD);
    await p.reload();await p.waitForFunction(()=>typeof S!=='undefined'&&S.mode==='menu'&&!!S.W,null,{timeout:60000});
    await p.waitForTimeout(1200);
    const before=await p.evaluate(()=>({mem:JSON.stringify(settings),ls:localStorage.getItem('tramo3d:settings'),keys:Object.keys(localStorage).filter(k=>/best|rally|champ/.test(k)).sort()}));
    await p.evaluate(()=>{$('tutReplay').click();});
    await p.waitForTimeout(200);
    if(how==='saltar'){
      await p.waitForFunction(()=>S.mode==='run'&&S.t>3,null,{timeout:20000}).catch(()=>{});
      await p.evaluate(()=>{for(let i=0;i<600;i++){tick(FIX);if(i%2===0&&S.mode==='run')tutTick(1/60);}}); // avanza en el tramo
      await p.click('#tutSkip');
    }else if(how==='salir'){
      await p.waitForFunction(()=>S.mode==='run'&&S.t>3,null,{timeout:20000}).catch(()=>{});
      await p.evaluate(()=>{for(let i=0;i<600;i++){tick(FIX);if(i%2===0&&S.mode==='run')tutTick(1/60);}});
      await p.evaluate(()=>{pauseGame();});
      await p.click('#quitBtn');
    }else{
      await p.evaluate(RUN_TUT);
      await p.click('#menuBtn');
    }
    await p.waitForTimeout(300);
    const after=await p.evaluate(()=>({mem:JSON.stringify(settings),ls:localStorage.getItem('tramo3d:settings'),keys:Object.keys(localStorage).filter(k=>/best|rally|champ/.test(k)).sort(),tut:!!S.tut,mode:S.mode}));
    ok(after.mode==='menu'&&!after.tut,how+': vuelve al título sin tutorial');
    ok(after.mem===before.mem,how+': ajustes en memoria iguales a los de antes ('+(after.mem===before.mem?'sí':'no')+')');
    ok(after.ls===before.ls,how+': ajustes en localStorage iguales a los de antes');
    ok(JSON.stringify(after.keys)===JSON.stringify(before.keys),how+': ninguna clave best, rally o champ nueva'+(JSON.stringify(after.keys)===JSON.stringify(before.keys)?'':' (antes '+JSON.stringify(before.keys)+', después '+JSON.stringify(after.keys)+')'));
    ok(reqs.length===0,how+': 0 peticiones a Supabase ('+reqs.length+')');
    allErrs.push(...errs);allReqs+=reqs.length;await ctx.close();
  }

  console.log('4. Textos por idioma y dispositivo');
  {
    const {p,ctx,errs}=await open(b,{vp:{width:844,height:390},touch:true});
    const res=await p.evaluate(()=>{const out=[];const keep={lang:settings.lang,manual:settings.manual,autoGas:settings.autoGas},kd=lastDev;
      for(const lang of ['es','en'])for(const dev of ['T','K','P'])for(const man of [false,true])for(const auto of [false,true]){
        settings.lang=lang;settings.manual=man;settings.autoGas=auto;lastDev=dev;
        for(const key of ['1','1m','2','3','3r','4','4r','5x','5i']){const L=tutMake(key);const tx=[t(L.tit),...L.body().map(k=>t(k))];
          out.push({lang,dev,man,auto,key,ok:tx.length>0&&tx.every(s=>typeof s==='string'&&s.trim()!==''&&!/^tut/.test(s))});}}
      settings.lang=keep.lang;settings.manual=keep.manual;settings.autoGas=keep.autoGas;lastDev=kd;
      const html=['es','en'].map(l=>['tutReplay','tutSkip','tutAskT','tutAskP','tutYes','tutNo'].every(k=>HTML_T[l][k]&&HTML_T[l][k].trim())).every(Boolean);
      return {out,html};});
    const bad=res.out.filter(x=>!x.ok);
    ok(bad.length===0,'textos de las lecciones no vacíos en es/en, T/K/P, manual y automático ('+res.out.length+' comprobaciones'+(bad.length?', fallan: '+JSON.stringify(bad.slice(0,3)):'')+')');
    ok(res.html,'los textos con data-i18n existen en es y en');
    allErrs.push(...errs);await ctx.close();
  }

  console.log('5. Caja del aviso sin tapar controles');
  for(const vp of [{width:667,height:375},{width:844,height:390},{width:390,height:844}]){
    const {p,ctx,errs}=await open(b,{vp,touch:true});
    const worst=await p.evaluate(()=>{const keep=document.body.dataset.mode;document.body.dataset.mode='race';
      const bad=[];const U=tutNew();S.tut=U;
      const boxes=()=>{const r=$('tut').getBoundingClientRect();return r;};
      for(const lang of ['es','en'])for(const key of ['1','2','3','4','5i']){settings.lang=lang;settings.manual=true;lastDev='T';
        U.L=tutMake(key);U.L.n=U.L.n||1;U.drawn='';tutDraw(U);$('tut').hidden=false;
        const r=boxes();
        for(const id of ['pace','clock','bL','bR','bGas','bBrake','bHand','bUp','bDn']){const el=$(id);const q=el.getBoundingClientRect();if(!q.width||!q.height)continue;
          const hit=r.left<q.right&&r.right>q.left&&r.top<q.bottom&&r.bottom>q.top;if(hit)bad.push(lang+' '+key+' tapa #'+id);}
      }
      S.tut=null;$('tut').hidden=true;document.body.dataset.mode=keep;return bad;});
    ok(worst.length===0,'en '+vp.width+'x'+vp.height+' el aviso no tapa las notas, el tablero ni ningún botón'+(worst.length?': '+worst.slice(0,4).join('; '):''));
    allErrs.push(...errs);await ctx.close();
  }

  const uniqErrs=[...new Set(allErrs)];
  ok(uniqErrs.length===0,'consola sin errores'+(uniqErrs.length?': '+JSON.stringify(uniqErrs.slice(0,3)):''));
  ok(allReqs===0,'0 peticiones a Supabase en toda la prueba ('+allReqs+')');
  await b.close();
  console.log(fails?('\n'+fails+' comprobaciones fallan'):'\nTodo OK');
  process.exit(fails?1:0);
})().catch(e=>{console.error('ERROR',e);process.exit(2);});
