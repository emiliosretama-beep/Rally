// Genera PRG_REF (tiempos del piloto automático para juzgar los récords viejos) con el propio juego.
// Uso:  node test/ref-medallas.js             COMPRUEBA que el HTML coincide con lo recalculado (sale con error si no)
//       node test/ref-medallas.js --escribe   lo calcula y lo inserta en el HTML entre las marcas /*PRG_REF*/
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const FILE=path.resolve(__dirname,'..','born-to-rally-DEV.html');
const RE=/\/\*PRG_REF\*\/[\s\S]*?\/\*FIN_PRG_REF\*\//;
(async()=>{
  const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
  const p=await b.newPage({viewport:{width:844,height:390}});
  const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.route(/supabase/,r=>r.abort());
  await p.goto('file://'+FILE);await p.waitForFunction(()=>typeof S!=='undefined'&&S.mode==='menu'&&!!S.W,null,{timeout:120000});
  await p.evaluate(()=>{window.requestAnimationFrame=()=>0;settings.night=false;});
  const ids=await p.evaluate(()=>STAGES.map(q=>q.id));
  const ref={};let n=0,malos=0;
  for(const id of ids){
    const r=await p.evaluate(id=>{const i=STAGES.findIndex(q=>q.id===id),out=[];let bad=0;
      for(const season of seasonLocked(id)?['invierno']:SEASONS)for(const rev of [false,true])for(const rain of [false,true])for(let car=0;car<CARS.length;car++){
        settings.season=season;settings.rev=rev;settings.rain=rain;settings.car=car;
        const c=getStage(i),e=effStage(c),C=CARS[car];let t=botTime(carStage(e,C),drvTrk(c));
        if(t==null)t=(botTime(carStage(e,CARS[1]),drvTrk(c))||400)*(CAR_REF_K[C.id]||1); // como medalsFor
        const v=Math.round(t/FIX*100)/100;out.push(v);
        for(const f of [1,1.03])if(JSON.stringify(refTime(null,null,f,prgRefSec(v)))!==JSON.stringify(refTime(null,null,f,t)))bad++;}
      return {out,bad};},id);
    ref[id]=r.out;n+=r.out.length;malos+=r.bad;
  }
  await b.close();
  const block='/*PRG_REF*/const PRG_REF='+JSON.stringify(ref).replace(/"([a-z]+)":/g,'$1:')+';/*FIN_PRG_REF*/';
  const src=fs.readFileSync(FILE,'utf8');
  if(errs.length||malos||!RE.test(src)){console.log('ERROR',errs,'redondeos distintos: '+malos);process.exit(1);}
  console.log(n+' tiempos de referencia ('+block.length+' bytes)');
  if(process.argv.includes('--escribe')){fs.writeFileSync(FILE,src.replace(RE,()=>block));console.log('escritos en '+path.basename(FILE));}
  else if(src.match(RE)[0]!==block){console.log('FALLA: PRG_REF del HTML no coincide con lo recalculado');process.exit(1);}
  else console.log('OK: PRG_REF coincide');
})();
