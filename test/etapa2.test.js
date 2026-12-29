// Pruebas de la etapa 2 (daño entre tramos y asistencia del campeonato) en born-to-rally-DEV.html.
// Uso:  node test/etapa2.test.js   (desde la carpeta del juego; necesita Playwright y Chromium)
// Bloquea Supabase: ninguna prueba envía tiempos ni llega a la clasificación real.
const {chromium}=require('playwright');
const path=require('path'),fs=require('fs');
const URL='file://'+path.resolve(process.env.GAME||path.resolve(__dirname,'..','born-to-rally-DEV.html'));
const OUT=process.env.SHOTS||path.resolve(__dirname,'shots');
const KEY='tramo3d:champ:v4';
const CERO={f:0,b:0,l:0,r:0},TOPE={f:.5,b:.6,l:.5,r:.5};
const VIEJO={v:4,seed:1,car:1,i:3,res:[{t:100},{t:90},{t:75}],rt:[0,1,2].map(k=>[0,1,2,3,4,5,6,7,8].map(j=>95-k*8+j))};
let fails=0;const ok=(c,msg)=>{console.log((c?'  OK   ':'  FALLA ')+msg);if(!c)fails++;};
const same=(a,b)=>!!a&&!!b&&['f','b','l','r'].every(k=>Math.abs((a[k]||0)-(b[k]||0))<1e-6);
const J=JSON.stringify;
const allErrs=[];

// abre el juego en el título. quieto=true: sin bucle de dibujo (los cuadros se piden a mano con __cuadros)
async function open(b,{vp={width:844,height:390},touch=true,quieto=true}={}){
  const ctx=await b.newContext({viewport:vp,deviceScaleFactor:1,hasTouch:touch,isMobile:touch});
  await ctx.addInitScript(()=>localStorage.setItem('tramo3d:tutSeen','1'));
  const p=await ctx.newPage();
  p.on('pageerror',e=>allErrs.push(e.message));
  p.on('console',m=>{if(m.type()==='error'&&!/supabase|ERR_FAILED|Failed to load resource/i.test(m.text()))allErrs.push(m.text());});
  await p.route(/supabase/,r=>r.abort());
  await p.goto(URL);
  await p.waitForFunction(()=>typeof S!=='undefined'&&S.mode==='menu'&&!!S.W,null,{timeout:90000});
  await p.waitForFunction(()=>!document.getElementById('era-splash'),null,{timeout:30000}).catch(()=>{});
  await p.evaluate(q=>{settings.gfx='baja';applyGfx();settings.lang='es';applyLang();settings.damage=true;settings.dif=2; // Amateur: 12 tramos, dos por país
    if(q)window.requestAnimationFrame=()=>0;
    window.__cuadros=n=>{for(let i=0;i<(n||5);i++){tick(FIX);updateHUD();}};
    // corre el tramo en curso con el piloto automático; justo antes de la meta pone el daño pedido
    window.__race=dmg=>{playerInput=()=>botInput(S.car,S.st,S.trk,1.4);let n=0,put=false;
      while(S.mode!=='finish'&&n++<120*400){tick(FIX);if(!put&&dmg&&S.mode==='run'&&S.car.ti*SP>S.trk.finishD-60){S.dmg=Object.assign({v:5},dmg);put=true;}}
      const done=S.mode==='finish';let m=0;while(!S.finShown&&m++<120*30)tick(FIX);
      let g=0;while(S.podQ&&g++<5)podNext();__cuadros(5);return done;};
    window.__st=()=>({mode:S.mode,service:!$('service').hidden,finish:!$('finish').hidden,menu:!$('menu').hidden,scr:menuScr,p:champLoad(),
      dmg:Object.assign({},S.dmg),next:$('nextBtn').textContent,nextHidden:$('nextBtn').hidden,finCond:$('finCond').textContent,
      icon:getComputedStyle($('dmg')).display!=='none'&&$('dmg').getClientRects().length>0,alerta:$('dmgAlert').classList.contains('show'),
      left:+$('svLeft').textContent,cost:SV?svCost(SV.n):null,n:SV?Object.assign({},SV.n):null,
      foco:(document.activeElement.closest&&document.activeElement.closest('.svRow')?document.activeElement.closest('.svRow').dataset.k+(document.activeElement.dataset.d==='1'?'+':'-'):document.activeElement.id),
      out:$('svOut').textContent});
  },quieto);
  return {p,ctx};
}
const st=p=>p.evaluate(()=>__st());
const save=(p,c)=>p.evaluate(c=>{store.set(CH_KEY,c);},c);
const champGo=p=>p.evaluate(()=>{if(S.mode!=='menu')toMenu('title');$('btnChamp').click();$('champGo').click();__cuadros(5);});
const guardado=(i,extra)=>Object.assign({v:4,seed:1,car:1,i,res:Array.from({length:i},()=>({t:90})),rt:Array.from({length:i},()=>[91,92,93,94,95,96,97,98,99])},extra);

(async()=>{
  fs.mkdirSync(OUT,{recursive:true});
  const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});

  console.log('1. Funciones puras (ejemplos de 2.3 y datos corruptos)');
  {
    const {p,ctx}=await open(b);
    const r=await p.evaluate(()=>{
      const ej=[{f:.18,b:.20,l:.25,r:0},{f:.30,b:.30,l:0,r:.50},{f:.50,b:.60,l:.40,r:.10}];
      const cost=ej.map(d=>svCost(svSteps(d)));
      const ap=[svApply(ej[0],svSteps(ej[0])),svApply(ej[1],{eng:2,steer:5,rear:0}),svApply(ej[1],{eng:3,steer:2,rear:3}),
        svApply(ej[2],{eng:5,steer:1,rear:0}),svApply(ej[2],{eng:3,steer:3,rear:1})];
      const nums=[svCost({eng:2,steer:5,rear:0}),svCost({eng:3,steer:2,rear:3}),svCost({eng:5,steer:1,rear:0}),svCost({eng:3,steer:3,rear:1})];
      const d={f:.3,b:.3,l:.2,r:.4},copia=JSON.stringify(d);svApply(d,{eng:3,steer:6,rear:3});
      const raro=[svClean({f:NaN,b:-1,l:5,r:null}),svClean({f:'x',b:5,l:.019,r:Infinity}),svClean(null),svClean(undefined),svClean('x'),svClean({})];
      return {cost,ap,nums,intacta:JSON.stringify(d)===copia,raro,const:[SV_CAP,SV_MIN,SV_COST,CHAMP.map((_,i)=>i).filter(i=>svToca({v:4,i}))]};});
    ok(J(r.cost)==='[26,41,57]','los tres ejemplos cuestan 26, 41 y 57 min ('+r.cost+')');
    ok(same(r.ap[0],CERO),'tramo bueno: se arregla todo');
    ok(J(r.nums)==='[30,29,29,29]','opciones de 2.3: 30, 29, 29 y 29 min ('+r.nums+')');
    ok(same(r.ap[1],{f:.1,b:.3})&&same(r.ap[2],{r:.3}),'tramo medio: A deja motor .10 y trasera .30; B deja r .30');
    ok(same(r.ap[3],{b:.6,l:.3,r:.1})&&same(r.ap[4],{f:.2,b:.5,l:.1,r:.1}),'tramo malo: la dirección baja primero el lado más dañado ('+J(r.ap[4])+')');
    ok(r.intacta,'svApply no cambia la entrada');
    ok(same(r.raro[0],{l:.5})&&same(r.raro[1],{b:.6})&&r.raro.slice(2).every(x=>same(x,CERO)),'corruptos (NaN, -1, 5, null, "x", <0.02) se sanean');
    ok(J(r.const)===J([{f:.5,l:.5,r:.5,b:.6},30,{eng:5,steer:4,rear:2},[2,4,6,8,10]]),'constantes SV_CAP, SV_MIN, SV_COST y asistencia al cambiar de país');
    await ctx.close();
  }

  console.log('2. Campeonato completo de 12 tramos con el piloto automático');
  {
    const {p,ctx}=await open(b);
    await p.evaluate(()=>{settings.car=1;champStartNew();__cuadros(5);});
    let s=await st(p);
    ok(s.mode==='countdown'&&same(s.dmg,CERO)&&!s.icon&&!('dmg' in s.p)&&!s.p.sv,'campeonato nuevo: sin daño ni asistencia');
    const danos=[[.2,.1,.3,0],[.3,.3,0,.5],[.1,0,.1,0],[.5,.6,.4,.1],[0,.2,.25,0],[.9,1,1,.8],[.15,0,0,0],[.5,.6,.5,.5],[.33,.11,.2,0],[.4,.4,.4,.4],[.2,.3,0,.15],[.4,.4,.4,.4]].map(([f,bb,l,r])=>({f,b:bb,l,r}));
    const conAsistencia=[];
    for(let k=1;k<=12;k++){
      const prev=(await st(p)).p;
      const done=await p.evaluate(d=>__race(d),danos[k-1]);
      s=await st(p);
      const lim=await p.evaluate(d=>svClean(d),danos[k-1]);
      const toca=[2,4,6,8,10].includes(k);
      if(k<12){
        ok(done&&s.finish&&s.p.i===k&&same(s.p.dmg,lim)&&!!s.p.sv===toca,`tramo ${k}: guarda el daño de salida (con tope) y ${toca?'pone':'no pone'} asistencia`);
        ok(toca?s.next==='Ir a la asistencia':/^Siguiente/.test(s.next),`tramo ${k}: el botón dice "${s.next}"`);
      }else{
        ok(done&&s.p.i===12&&J(s.p.dmg)===J(prev.dmg)&&!s.p.sv&&s.nextHidden&&!s.service,'tramo 12: ni daño nuevo, ni asistencia, ni botón siguiente');
        break;
      }
      await p.evaluate(()=>{$('nextBtn').click();__cuadros(8);});
      s=await st(p);
      if(s.service){
        conAsistencia.push(k);
        ok(!s.finish&&s.left===30&&s.cost===0,`asistencia tras el tramo ${k}: 30 min libres y la meta oculta`);
        if(k===4){
          await p.evaluate(()=>{document.querySelector('#svRows [data-k="eng"] [data-d="1"]').click();$('svLater').click();__cuadros(5);});
          const a=await st(p);
          ok(a.menu&&a.scr==='champ'&&!a.service&&a.p.sv===true&&same(a.p.dmg,lim),'"Guardar y salir" vuelve al campeonato sin aplicar nada');
          await p.evaluate(()=>{$('champGo').click();__cuadros(5);});
          s=await st(p);
          ok(s.service&&!s.menu&&s.cost===0&&s.left===30&&same(s.p.dmg,lim),'"Continuar" reabre la asistencia intacta');
        }
        // intenta gastar de más: + en todas las filas muchas veces
        const g=await p.evaluate(()=>{let max=0,neg=false;for(let q=0;q<40;q++)for(const k of ['eng','steer','rear']){
            const b=document.querySelector('#svRows [data-k="'+k+'"] [data-d="1"]');b.click();max=Math.max(max,svCost(SV.n));if(+$('svLeft').textContent<0)neg=true;}
          return {max,neg,now:svApply(SV.p.dmg,SV.n)};});
        ok(g.max<=30&&!g.neg,`asistencia tras el tramo ${k}: no se gasta más de 30 (máximo ${g.max})`);
        await p.evaluate(()=>{$('svOut').click();if(SV)$('svOut').click();__cuadros(8);});
        s=await st(p);
        ok(s.mode==='countdown'&&!s.service&&same(s.p.dmg,g.now)&&!s.p.sv&&same(s.dmg,g.now),`tramo ${k+1}: sale con el daño reparado ${J(g.now)} y sin asistencia pendiente`);
      }else{
        ok(s.mode==='countdown'&&same(s.dmg,lim),`tramo ${k+1}: el daño entra tal cual`);
      }
      const hay=['f','b','l','r'].some(x=>s.dmg[x]>0);
      ok(s.icon===hay&&!s.alerta&&!s.finish,`tramo ${k+1}: icono de daño ${hay?'visible':'oculto'} en la cuenta atrás y sin aviso por el daño de entrada`);
      if(k===3){ // salir a medio tramo conserva el daño de entrada aunque choques
        const antes=await p.evaluate(k=>localStorage.getItem(k),KEY);
        await p.evaluate(()=>{playerInput=()=>botInput(S.car,S.st,S.trk,1.4);let n=0;while(n++<120*20)tick(FIX);
          S.car.vx=900*Math.cos(S.car.a);for(let q=0;q<6;q++)hitDamage(S.car,1,0,700);pauseGame();$('quitBtn').click();__cuadros(5);});
        const despues=await p.evaluate(k=>localStorage.getItem(k),KEY);
        ok(antes===despues,'salir a medio tramo no toca lo guardado, aunque haya choques');
        await champGo(p);s=await st(p);
        ok(s.mode==='countdown'&&same(s.dmg,lim),'al volver, el tramo arranca con el daño de entrada');
      }
    }
    ok(J(conAsistencia)==='[2,4,6,8,10]','asistencia sólo tras los tramos 2, 4, 6, 8 y 10 ('+conAsistencia+')');
    await ctx.close();
  }

  console.log('3. Coche intacto, daños apagados, guardado viejo y corrupto');
  {
    const {p,ctx}=await open(b);
    await save(p,guardado(1));await champGo(p);
    await p.evaluate(c=>__race(c),CERO);let s=await st(p);
    ok(s.p.sv===true&&/Carro intacto\. No hace falta asistencia\./.test(s.finCond)&&/^Siguiente/.test(s.next),'intacto tras el tramo 2: la meta lo dice y el botón sigue siendo "Siguiente"');
    await p.evaluate(()=>{$('nextBtn').click();__cuadros(5);});s=await st(p);
    ok(s.mode==='countdown'&&!s.service&&!s.p.sv,'intacto: pasa directo al tramo y borra la asistencia pendiente');

    await p.evaluate(()=>{toMenu('title');settings.damage=false;});
    await save(p,guardado(1,{dmg:{f:.4,b:.2,l:0,r:0},sv:true}));await champGo(p);s=await st(p);
    ok(s.mode==='countdown'&&!s.service&&same(s.dmg,CERO)&&!s.icon&&s.p.sv===true,'daños apagados: corre sin daño y sin asistencia; p.sv queda dormido');
    await p.evaluate(c=>__race(c),TOPE);s=await st(p);
    ok(s.p.i===2&&same(s.p.dmg,{f:.4,b:.2})&&s.p.sv===true&&/^Siguiente/.test(s.next)&&!/intacto/.test(s.finCond),'daños apagados: al terminar no toca p.dmg ni p.sv');
    await save(p,guardado(1));await champGo(p);await p.evaluate(c=>__race(c),TOPE);s=await st(p);
    ok(!('dmg' in s.p)&&!('sv' in s.p),'daños apagados tras el tramo 2: no crea p.dmg ni p.sv');
    await p.evaluate(()=>{toMenu('title');settings.damage=true;});

    await save(p,VIEJO);await champGo(p);s=await st(p);
    ok(s.mode==='countdown'&&!s.service&&same(s.dmg,CERO)&&s.p.i===3&&s.p.v===4,'guardado sin daños {v:4, i:3} carga y corre sin daño');
    await p.evaluate(()=>__race({f:.2,b:0,l:0,r:0}));s=await st(p);
    ok(s.p.i===4&&s.p.sv===true&&s.p.res.length===4&&s.next==='Ir a la asistencia','guardado viejo: la asistencia llega en el siguiente número par');

    await p.evaluate(()=>toMenu('title'));
    await save(p,guardado(2,{dmg:{f:'x',b:99,l:-1,r:null},sv:'x'}));await champGo(p);s=await st(p);
    ok(s.service&&s.left===30,'guardado corrupto: abre la asistencia');
    await p.evaluate(()=>{$('svOut').click();if(SV)$('svOut').click();__cuadros(5);});s=await st(p);
    ok(s.mode==='countdown'&&same(s.dmg,{b:.6})&&same(s.p.dmg,{b:.6}),'corrupto saneado al usarlo: sólo queda la trasera, con su tope .6 '+J(s.dmg));
    await p.evaluate(()=>toMenu('title'));
    await save(p,guardado(3,{dmg:'basura'}));await champGo(p);s=await st(p);
    ok(s.mode==='countdown'&&same(s.dmg,CERO),'p.dmg que no es un objeto: entra con 0');

    console.log('4. Fuera del campeonato y medallas');
    await p.evaluate(()=>toMenu('title'));
    await save(p,guardado(3,{dmg:TOPE}));await champGo(p);
    const f=await p.evaluate(()=>{toMenu('title');const o={};startRace();o.tramo=Object.assign({},S.dmg);toMenu('title');startRally();o.rally=Object.assign({},S.dmg);toMenu('title');startTut();o.tut=Object.assign({},S.dmg);toMenu('title');return o;});
    ok([f.tramo,f.rally,f.tut].every(d=>same(d,CERO)),'tramo único, rally y tutorial arrancan con daño 0');
    const m=await p.evaluate(d=>[0,1,2].map(i=>{const c=getStage(i);S.dmg=Object.assign({v:0},ZDMG);const a=botTime(c.st,c.trk),ma=medalsFor(i);
      S.dmg=Object.assign({v:1},d);const bb=botTime(c.st,c.trk),mb=medalsFor(i),queda=S.dmg.f===d.f;return {a,b:bb,med:JSON.stringify(ma)===JSON.stringify(mb),queda};}),TOPE);
    ok(m.every(x=>x.a===x.b&&x.med&&x.queda),'medallas y tiempo de referencia iguales con y sin S.dmg ('+m.map(x=>x.a.toFixed(2)+'='+x.b.toFixed(2)).join(', ')+')');

    console.log('5. Con el daño al tope el piloto automático termina los 12 tramos');
    const res=[];
    for(let i=0;i<12;i++){
      await p.evaluate(()=>toMenu('title'));await save(p,guardado(i,{dmg:TOPE}));await champGo(p);
      res.push(await p.evaluate(()=>{const e=Object.assign({},S.dmg);const done=__race(null);return {done,e,t:+S.finishTotal.toFixed(1)};}));
    }
    ok(res.every(r=>r.done&&same(r.e,TOPE)),'12 de 12 terminados ('+res.map(r=>r.t).join(', ')+' s)');
    await ctx.close();
  }

  console.log('6. Teclado, mando y textos');
  {
    const {p,ctx}=await open(b,{touch:false,vp:{width:1280,height:720},quieto:false}); // con el bucle del juego en marcha
    await save(p,guardado(2,{dmg:{f:.3,b:.1,l:0,r:.5},sv:true}));
    await p.evaluate(()=>{$('btnChamp').click();$('champGo').focus();});
    await p.keyboard.press('Enter');await p.waitForTimeout(700);let s=await st(p);
    ok(s.service&&!s.menu&&s.foco==='eng+'&&s.cost===0,'Enter en "Continuar" abre la asistencia, foco en el primer + y nada reparado ('+s.foco+', '+s.cost+')');
    const tecla=async k=>{await p.keyboard.press(k);await p.waitForTimeout(60);return st(p);};
    s=await tecla('Enter');ok(s.n.eng===1&&s.left===25,'Enter activa el + (1 paso de motor)');
    s=await tecla('ArrowRight');ok(s.n.eng===2&&s.foco==='eng+','→ pone otro paso');
    s=await tecla('ArrowLeft');ok(s.n.eng===1&&s.foco==='eng-','← lo quita');
    s=await tecla('ArrowDown');ok(s.foco==='steer-'||s.foco==='steer+','↓ cambia a la fila de dirección ('+s.foco+')');
    for(let i=0;i<5;i++)s=await tecla('ArrowRight');
    ok(s.n.steer===5&&s.left===5&&s.foco==='steer-','al agotar el daño el + se apaga y el foco pasa al − ('+s.foco+', quedan '+s.left+')');
    s=await tecla('ArrowLeft');s=await tecla('ArrowRight');
    s=await tecla('ArrowUp');s=await tecla('ArrowRight'); // motor: segundo paso, deja 0 min
    ok(s.n.eng===2&&s.left===0,'gasta justo los 30 minutos');
    s=await tecla('ArrowRight');await p.waitForTimeout(400);
    const sin=await p.evaluate(()=>{const r=document.querySelector('#svRows [data-k="eng"] small');return [r.textContent,r.getClientRects().length>0,SV.n.eng];});
    ok(sin[0]==='No alcanza el tiempo'&&sin[1]&&sin[2]===2,'sin tiempo: la fila dice "No alcanza el tiempo" y no gasta más');
    s=await tecla('ArrowDown');s=await tecla('ArrowDown');s=await tecla('ArrowDown');
    ok(s.foco==='svOut'||s.foco==='svLater','↓ llega a los botones ('+s.foco+')');
    if(s.foco==='svLater')s=await tecla('ArrowUp');
    s=await tecla('ArrowDown');ok(s.foco==='svLater','↓ desde "Salir al tramo" va a "Guardar y salir"');
    s=await tecla('Escape');await p.waitForTimeout(300);s=await st(p);
    ok(!s.service&&s.menu&&s.scr==='champ'&&s.p.sv===true&&s.p.dmg.f===.3,'Esc = guardar y salir: nada aplicado');
    await p.evaluate(()=>$('champGo').focus());s=await tecla('Enter');
    ok(s.service&&s.cost===0,'reabre sin lo elegido antes');
    s=await tecla('Enter'); // 1 paso de motor
    for(let i=0;i<4;i++)s=await tecla('ArrowDown');
    if(s.foco==='svLater')s=await tecla('ArrowUp');
    s=await tecla('Enter');await p.waitForTimeout(500);s=await st(p);
    ok(s.service&&s.out==='¿Salir así? Pulsa otra vez','queda daño: pide confirmar, texto de teclado ("'+s.out+'")');
    await p.waitForTimeout(3200);s=await st(p);
    ok(s.out==='Salir al tramo','a los 3 s vuelve a "Salir al tramo"');
    s=await tecla('Enter');s=await tecla('Enter');await p.waitForTimeout(500);s=await st(p);
    ok(!s.service&&(s.mode==='countdown'||s.mode==='run')&&!s.p.sv&&same(s.p.dmg,{f:.2,b:.1,r:.5})&&same(s.dmg,{f:.2,b:.1,r:.5}),'segunda pulsación: aplica, guarda y corre el tramo');
    await p.waitForTimeout(800);s=await st(p);
    ok(s.icon&&!s.alerta,'con el bucle en marcha: icono de daño visible y sin aviso');

    // mando
    await p.evaluate(()=>toMenu('title'));await save(p,guardado(2,{dmg:{f:.2,b:0,l:0,r:0},sv:true}));
    await p.evaluate(()=>{$('btnChamp').click();$('champGo').click();lastDev='P';padUI('A');});s=await st(p);
    ok(s.n.eng===1,'mando: A activa el + enfocado');
    s=await p.evaluate(()=>{padUI('ArrowRight');return __st();});ok(s.n.eng===2&&s.foco==='eng-','mando: cruceta derecha pone un paso');
    s=await p.evaluate(()=>{padUI('ArrowLeft');padUI('B');return __st();});ok(!s.service&&s.scr==='champ'&&s.p.sv===true,'mando: B guarda y sale');
    s=await p.evaluate(()=>{$('champGo').click();lastDev='P';padUI('Start');return __st();});ok(s.service&&s.out==='¿Salir así? Pulsa otra vez','mando: Start = salir al tramo, con confirmación');
    s=await p.evaluate(()=>{padUI('Start');return __st();});ok(!s.service&&s.mode==='countdown','mando: segunda vez, sale');

    // textos
    for(const [lang,w] of [['es',['Asistencia','30 minutos. Elige qué reparar.','Minutos libres','Motor','Dañado: corre menos','Dirección','Dañada: el carro tira de lado','Trasera','Como nuevo','Salir al tramo','Guardar y salir','0 min']],
      ['en',['Service','30 minutes. Choose what to fix.','Minutes left','Engine','Damaged: less speed','Steering','Damaged: the car pulls','Rear','Good as new','Drive out','Save and quit','0 min']]]){
      await p.evaluate(()=>toMenu('title'));await save(p,guardado(2,{dmg:{f:.2,b:0,l:0,r:.4},sv:true}));
      const tx=await p.evaluate(l=>{settings.lang=l;applyLang();$('btnChamp').click();$('champGo').click();return $('service').innerText.toLowerCase().replace(/\s+/g,' ');},lang);
      const faltan=w.filter(x=>!tx.includes(x.toLowerCase()));
      ok(!faltan.length,lang+': textos visibles de la tabla 2.5'+(faltan.length?' — faltan '+J(faltan)+' en '+tx:''));
    }
    const rest=await p.evaluate(()=>['es','en'].map(l=>['svRearH','svNoTime','svSure','svSureK','svGo','svClean'].map(k=>T[l][k])));
    ok(J(rest)===J([['Dañada: pierde fuerza','No alcanza el tiempo','¿Salir así? Toca otra vez','¿Salir así? Pulsa otra vez','Ir a la asistencia','Carro intacto. No hace falta asistencia.'],
      ['Damaged: less power','Not enough time','Leave it like this? Tap again','Leave it like this? Press again','Go to service','Car is fine. No service needed.']]),'resto de textos exactos en es y en');
    await ctx.close();
  }

  console.log('7. Tamaños: nada se sale, sin scroll y botones de 44 px o más');
  for(const [n,w,h,touch] of [['1440x900',1440,900,false],['1180x820',1180,820,true],['844x390',844,390,true],['667x375',667,375,true],['390x844',390,844,true]]){
    const {p,ctx}=await open(b,{vp:{width:w,height:h},touch});
    await save(p,guardado(2,{dmg:{f:.3,b:.6,l:.4,r:.1},sv:true}));
    const medir=()=>p.evaluate(()=>{const bad=[],card=$('service').querySelector('.card'),c=card.getBoundingClientRect();
      if(c.left<-.5||c.top<-.5||c.right>innerWidth+.5||c.bottom>innerHeight+.5)bad.push('la tarjeta se sale');
      if(card.scrollHeight>card.clientHeight+1||card.scrollWidth>card.clientWidth+1)bad.push('scroll '+card.scrollWidth+'x'+card.scrollHeight+' en '+card.clientWidth+'x'+card.clientHeight);
      for(const el of card.querySelectorAll('h2,p,b,small,em,span,button')){const r=el.getBoundingClientRect();if(!r.width)continue;
        if(r.left<c.left-1||r.right>c.right+1||r.top<c.top-1||r.bottom>c.bottom+1)bad.push('fuera: '+(el.id||el.textContent));
        if(el.scrollWidth>el.clientWidth+1&&el.clientWidth&&!el.matches('h2,#svLeft'))bad.push('texto cortado: '+el.textContent);}
      for(const el of card.querySelectorAll('button')){const r=el.getBoundingClientRect();if(r.width<44||r.height<44)bad.push('botón pequeño '+(el.id||el.getAttribute('aria-label'))+' '+r.width.toFixed(0)+'x'+r.height.toFixed(0));
        const q=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);if(q!==el)bad.push('tapado: '+(el.id||el.getAttribute('aria-label')));}
      for(const [x,y] of [[2,2],[innerWidth-3,2],[2,innerHeight-3],[innerWidth-3,innerHeight-3]])if(!$('service').contains(document.elementFromPoint(x,y)))bad.push('algo detrás recibe clics en '+x+','+y);
      if(getComputedStyle($('svRows').querySelector('button'),'::after').display!=='none')bad.push('− lleva la flecha de .btn2');
      return bad;});
    const bad=[];
    for(const lang of ['en','es']){
      await p.evaluate(l=>{toMenu('title');settings.lang=l;applyLang();$('btnChamp').click();$('champGo').click();__cuadros(5);},lang);
      bad.push(...await medir());
      await p.evaluate(()=>{const q=k=>document.querySelector('#svRows [data-k="'+k+'"] [data-d="1"]');for(let i=0;i<5;i++)q('eng').click();q('steer').click();q('steer').click();__cuadros(5);});
      bad.push(...await medir()); // con "No alcanza el tiempo"
      await p.evaluate(()=>{document.querySelector('#svRows [data-k="eng"] [data-d="-1"]').click();$('svOut').click();__cuadros(5);});
      bad.push(...await medir()); // con la confirmación
    }
    // captura en español: motor y dirección a medias, sobre el fondo 3D dibujado
    await p.evaluate(()=>{toMenu('title');$('btnChamp').click();$('champGo').click();
      const q=k=>document.querySelector('#svRows [data-k="'+k+'"] [data-d="1"]');q('eng').click();q('eng').click();q('steer').click();q('steer').click();q('steer').click();render(0.001);});
    await p.waitForTimeout(300);
    await p.screenshot({path:path.join(OUT,'asistencia-'+n+'.png')});
    ok(!bad.length,n+': cabe y los botones miden 44 px o más'+(bad.length?' — '+[...new Set(bad)].slice(0,6).join('; '):''));
    // desde la meta, con clics reales
    await p.evaluate(()=>{toMenu('title');});await save(p,guardado(1));await champGo(p);
    await p.evaluate(()=>__race({f:.3,b:.2,l:0,r:.3}));
    await p.click('#nextBtn');await p.evaluate(()=>{__cuadros(8);render(0.001);});
    const s=await st(p),badF=await medir();
    await p.screenshot({path:path.join(OUT,'asistencia-meta-'+n+'.png')});
    await p.click('#svRows [data-k="rear"] [data-d="1"]');const t1=await st(p);
    ok(s.service&&!s.finish&&!badF.length&&t1.n.rear===1,n+': desde la meta, "Ir a la asistencia" y + con clic real'+(badF.length?' — '+badF.slice(0,4).join('; '):''));
    await ctx.close();
  }

  const uniq=[...new Set(allErrs)];
  ok(!uniq.length,'consola sin errores'+(uniq.length?': '+J(uniq.slice(0,3)):''));
  await b.close();
  console.log(fails?('\n'+fails+' comprobaciones fallan'):'\nTodo OK');
  process.exit(fails?1:0);
})().catch(e=>{console.error('ERROR',e);process.exit(2);});
