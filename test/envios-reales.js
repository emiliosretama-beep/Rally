// Guarda los envíos REALES que el juego DEV haría a rally5_submit: carreras completas con el piloto automático en los
// 11 tramos × 11 carros × seco/mojado (242), de día y con la estación por defecto. Sirven para comprobar en un PostgreSQL
// local que ranking/supabase-v5.sql los acepta (test/sql-v5.test.sh).
// Uso: node test/envios-reales.js [salida.json]     (PARTES=n cambia cuántos navegadores corren a la vez)
// TODA petición a Supabase se intercepta y se contesta aquí: nada llega al servidor real.
const {chromium}=require('playwright');const path=require('path'),fs=require('fs'),os=require('os');
const URL='file://'+path.resolve(__dirname,'..','born-to-rally-DEV.html');
const OUT=path.resolve(process.argv[2]||'envios.json');
const PARTES=Math.max(1,+process.env.PARTES||Math.min(4,os.cpus().length));
const CORS={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'POST, OPTIONS'};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));

async function parte(k,todos,errs){
  const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
  const ctx=await b.newContext({viewport:{width:240,height:104}});
  await ctx.addInitScript(()=>localStorage.setItem('tramo3d:tutSeen','1'));
  const got=[];
  await ctx.route(/supabase/,async r=>{const q=r.request();
    if(!/rpc\/rally5_submit/.test(q.url()))return r.abort();
    if(q.method()==='OPTIONS')return r.fulfill({status:204,headers:CORS});
    got.push(JSON.parse(q.postData()));
    return r.fulfill({status:200,headers:CORS,contentType:'application/json',body:'{"rank":1,"total":1,"improved":true,"name":"x"}'});});
  const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));
  await p.goto(URL);await p.waitForFunction(()=>typeof S!=='undefined'&&S.mode==='menu'&&!!S.W,null,{timeout:120000});
  const lista=await p.evaluate(()=>{window.requestAnimationFrame=()=>0;settings.gfx='baja';applyGfx();settings.season='verano';settings.night=false;settings.rev=false;
    playerInput=()=>botInput(S.car,S.st,S.trk,1.4);
    const o=[];for(const si of FREE)for(let car=0;car<CARS.length;car++)for(const wet of [false,true])o.push({si,car,wet,stage:STAGES[si].id,id:CARS[car].id});return o;});
  for(let i=k;i<lista.length;i+=PARTES){const c=lista[i],n=got.length;
    // con lluvia corre con más margen: a 1,4 se sale en Col des Lacets y el piloto automático no sabe dar reversa
    const fin=await p.evaluate(c=>{playerInput=()=>botInput(S.car,S.st,S.trk,c.wet?1.25:1.4);settings.car=c.car;settings.rain=c.wet;startRace(c.si);let n=0;while(S.mode!=='finish'&&n++<120*400)tick(FIX);
      const done=S.mode==='finish';toMenu('title');return done;},c);
    const t=Date.now();while(got.length===n&&Date.now()-t<30000)await sleep(20);
    const x=got[n];
    if(!fin||!x||x.p_stage!==c.stage||x.p_car!==c.id||x.p_wet!==c.wet){errs.push(`sin envío correcto: ${c.stage} ${c.id} ${c.wet?'mojado':'seco'}`);continue;}
    todos[i]=x;console.log(`${c.stage} ${c.id} ${c.wet?'mojado':'seco'}: ${(x.p_time_ms/1000).toFixed(2)} s, ${x.p_cp.length} parciales`);}
  await b.close();
}

(async()=>{
  const todos=[],errs=[];
  await Promise.all(Array.from({length:PARTES},(_,k)=>parte(k,todos,errs)));
  const out=todos.filter(Boolean);fs.writeFileSync(OUT,JSON.stringify(out));
  console.log(`${out.length} de 242 envíos guardados en ${OUT}`);
  if(errs.length)console.log('ERRORES:',JSON.stringify(errs.slice(0,10)));
  process.exit(out.length===242&&!errs.length?0:1);
})().catch(e=>{console.error(e);process.exit(1);});
