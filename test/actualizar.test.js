// Quien ya jugaba con la estable anterior abre la nueva: conserva medallas, ajustes y campeonato, y no se manda nada a la clasificación.
// Uso: node test/actualizar.test.js [vieja.html] [nueva.html]
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const R=f=>path.resolve(__dirname,'..',f),A=process.argv[2]||R('respaldos/born-to-rally-ESTABLE-2026-11-15.html'),B=process.argv[3]||R('index.html');
let mal=0;const ok=(c,t)=>{console.log((c?'  OK    ':'  FALLA ')+t);if(!c)mal++;};
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
const cx=await b.newContext({viewport:{width:320,height:180}});let cual=A;const red=[],errs=[];
await cx.route('**/*',r=>{const u=r.request().url();if(u==='http://juego.test/')return r.fulfill({contentType:'text/html',body:fs.readFileSync(cual,'utf8')});if(/^(data|blob):/.test(u))return r.continue();if(!/favicon/.test(u))red.push([cual===A?'vieja':'nueva',u]);return r.abort();});
const abre=async()=>{const p=await cx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto('http://juego.test/');await p.waitForFunction(()=>typeof S!=='undefined'&&S.mode==='menu'&&!!S.W,null,{timeout:60000});await p.evaluate(()=>{window.requestAnimationFrame=()=>0;settings.voice=false;});return p;};
const corre=(p,id,k,champ)=>p.evaluate(([id,k,champ])=>{const pi=window.playerInput;playerInput=()=>botInput(S.car,S.st,S.trk,1);settings.car=k;settings.night=settings.rain=settings.rev=false;settings.season=seasonLocked(id)?'invierno':'verano';if(champ)champStartNew();else startRace(STAGES.findIndex(q=>q.id===id));S.cd=.05;let n=0;while(S.mode!=='finish'&&n++<120*220)tick(FIX);const t=S.t;return [S.mode,+t.toFixed(2)];},[id,k,champ]);
let p=await abre();const v1=await corre(p,'bosque',0),v2=await corre(p,'portugal',1);let c=await corre(p,'montecarlo',2,true);
await p.evaluate(()=>{for(let i=0;i<40;i++)tick(FIX);Object.assign(settings,{lang:'es',vol:0.35,steerSens:'low',car:1});saveSettings();});
const antes=await p.evaluate(()=>({ch:store.get('champ:v4',null)||store.get('champ:v3',null),n:Object.keys(localStorage).length,best:Object.keys(localStorage).filter(k=>/best:v\d/.test(k))}));console.log('partida vieja:',v1,v2,c,'claves',antes.n,antes.best.join(' '));
ok(v1[0]==='finish'&&v2[0]==='finish'&&antes.best.length>=2,'la partida vieja se generó');await p.close();
cual=B;p=await abre();const d=await p.evaluate(()=>({m:prgCount().m,med:Object.entries(PRG.m).filter(q=>q[1]).map(q=>q.join('=')).join(' '),vol:settings.vol,sens:settings.steerSens,car:curCar().id,lang:settings.lang,amb:settings.amb,on:LB.on,btn:$('btnLb').hidden,ui:!$('uiRank')||$('uiRank').hidden,ch:champLoad(),viejos:Object.keys(localStorage).filter(k=>/best:v\d/.test(k)).length}));
console.log('   nueva:',JSON.stringify({...d,ch:undefined}));
ok(d.m>=2,'conserva las medallas ya ganadas: '+d.med);ok(d.vol===0.35&&d.sens==='low'&&d.car==='r2'&&d.lang==='es','conserva volumen, dirección, carro e idioma');ok(d.viejos===antes.best.length,'los récords viejos no se borran');
ok(JSON.stringify(d.ch)===JSON.stringify(Object.assign({},antes.ch,{v:4})),'el campeonato a medias sigue ahí, con sus tiempos y sus daños');
ok(d.on?!d.btn:d.btn&&d.ui,d.on?'la clasificación online está encendida':'la clasificación online está en pausa y no se ofrece en los menús');
const h=await p.evaluate(()=>{const r={};try{toMenu('home');}catch(e){r.e=e.message;}const g=store.get('champ:v4',null)||store.get('champ:v3',null);r.res=g&&(g.res||g.r||[]).length;return r;});console.log('   campeonato:',JSON.stringify(h),JSON.stringify(antes.ch).slice(0,600));
const n1=await corre(p,'bosque',0),n2=await corre(p,'suecia',9);await p.evaluate(()=>{for(let i=0;i<200;i++)tick(FIX);});ok(n1[0]==='finish'&&n2[0]==='finish','se corre y se llega a la meta: '+n1[1]+' s y '+n2[1]+' s');
const r2=await p.evaluate(()=>[$('finRank').hidden,Object.keys(localStorage).filter(k=>/best:v4/.test(k)).length]);ok((d.on||r2[0])&&r2[1]>=2,'guarda los récords nuevos aparte'+(d.on?'':' y la meta no enseña puesto online'));
await new Promise(r=>setTimeout(r,500));ok(!red.some(q=>q[0]==='nueva'&&!(d.on&&/rpc\/rally[67]_/.test(q[1]))),'la nueva no manda nada a las tablas de antes '+JSON.stringify(red.filter(q=>q[0]==='nueva').slice(0,3)));ok(!errs.length,'sin errores '+errs.slice(0,3).join(' | '));
await b.close();console.log(mal?mal+' fallos':'TODO OK');process.exit(mal?1:0);})();
