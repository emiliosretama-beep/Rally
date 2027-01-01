// Mide con el piloto automático los límites de la clasificación por coche y clima (ranking/supabase-v6.sql; lo escribe ranking/generar-v6.js).
// Uso: [CARRO=subito | SOLO=v10 | SOLO=v12] node test/medir-limites.js [archivo.html]   → JSON con, por tablero, el mejor tiempo del bot, los puntos de control
// y el tramo de 40 m y la ventana de 10 puntos (400 m) más rápidos.
const {chromium}=require('playwright');const path=require('path');
const FILE=path.resolve(process.argv[2]||path.resolve(__dirname,'..','born-to-rally-DEV.html'));
(async()=>{
  const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
  const W=+process.env.W||4,todo=Object.assign({},...await Promise.all([...Array(W).keys()].map(async w=>{const p=await b.newPage({viewport:{width:240,height:104}});await p.route(/supabase/,r=>r.abort());
  await p.goto('file://'+FILE);await p.waitForFunction(()=>typeof S!=='undefined'&&S.mode==='menu'&&!!S.W,null,{timeout:60000});
  return p.evaluate(([w,W,solo])=>{window.requestAnimationFrame=()=>0;const o={};let n=0;settings.rev=false;S.dmg={f:0,b:0,l:0,r:0,v:0};
    for(let i=0;i<STAGES.length;i++){const id=STAGES[i].id,c=getStage(i),trk=c.trk;
      for(let k=0;k<CARS.length;k++)for(const wet of [0,1]){if(solo==='v12'?!STAGES[i].sql12:solo==='v10'?STAGES[i].sql12||!(STAGES[i].nuevo||STAGES[i].sinTabla||CARS[k].nuevo):solo&&CARS[k].id!==solo)continue;if(n++%W!==w)continue;let best=1e9,seg=1e9,win=1e9,first=1e9,cps=0,slow=0;settings.car=k;settings.rain=!!wet;
        for(const s of seasonLocked(id)?['invierno']:SEASONS)for(const n of [false,true])for(const mg of [1.4,1.25]){settings.season=s;settings.night=n;
          const st=carStage(effStage(c)),car=newCar(trk,trk.startI-6);let t=0;const cp=[];
          while(t<400){physicsStep(car,botInput(car,st,trk,mg),st,trk,FIX);t+=FIX;const d=car.ti*SP;while(d>=trk.startD+(cp.length+1)*CPD)cp.push(t);if(d>=trk.finishD)break;}
          if(t>=400)continue;best=Math.min(best,t);slow=Math.max(slow,t);cps=Math.floor((trk.finishD-trk.startD)/CPD);first=Math.min(first,cp[0]);
          for(let q=1;q<cp.length;q++)seg=Math.min(seg,cp[q]-cp[q-1]);for(let q=10;q<cp.length;q++)win=Math.min(win,cp[q]-cp[q-10]);}
        o[id+':'+CARS[k].id+':'+(wet?'mojado':'seco')]={best:+best.toFixed(2),slow:+slow.toFixed(2),cps,seg:+seg.toFixed(3),win:+win.toFixed(2),first:+first.toFixed(2)};}}
    return o;},[w,W,process.env.CARRO||process.env.SOLO||'']);})));
  console.log(JSON.stringify(todo));await b.close();
})();
