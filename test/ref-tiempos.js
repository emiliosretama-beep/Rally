// Tiempos del piloto automático (Rally 2, verano, seco, de día; Montecarlo y Suecia en invierno) en los 11 tramos, de ida y de regreso.
// Uso: node test/ref-tiempos.js [archivo.html]   → imprime JSON. Sirve para comprobar que la física no cambió.
const {chromium}=require('playwright');const path=require('path');
const FILE=path.resolve(process.argv[2]||path.resolve(__dirname,'..','born-to-rally-DEV.html'));
(async()=>{
  const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
  const p=await b.newPage({viewport:{width:844,height:390}});
  const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.route(/supabase/,r=>r.abort());
  await p.goto('file://'+FILE);await p.waitForFunction(()=>typeof S!=='undefined'&&S.mode==='menu'&&!!S.W,null,{timeout:60000});
  const res=await p.evaluate(()=>{const o={};settings.car=1;settings.night=false;settings.rain=false;
    playerInput=function(){return botInput(S.car,S.st,S.trk,1.4);};
    for(const rev of [false,true])for(let i=0;i<STAGES.length;i++){const id=STAGES[i].id;settings.season=seasonLocked(id)?'invierno':'verano';settings.rev=rev;
      startRace(i);let n=0;while(S.mode!=='finish'&&n<120*400){tick(FIX);n++;}
      o[id+(rev?':regreso':'')]=+S.t.toFixed(2);}
    settings.rev=false;toMenu('title');return o;});
  console.log(JSON.stringify({res,errs}));await b.close();
})();
