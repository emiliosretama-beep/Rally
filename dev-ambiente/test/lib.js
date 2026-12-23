// Utilidades comunes de las pruebas: abre el juego sin red, para su bucle y lo maneja cuadro a cuadro (sin GPU va mucho más rápido).
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const DEV=path.resolve(__dirname,'..','index.html'),EST=path.resolve(__dirname,'..','..','index.html');
const IDS=['bosque','nieve','asfalto','desierto','colinas','riudecanyes','montecarlo','suecia','portugal','finlandia','vallserena'];
async function open(file,{w=844,h=390,gfx='media',init={},stop=true,dsf=1}={}){
  const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:dsf,hasTouch:true,isMobile:true});
  const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/ERR_FAILED|Failed to load/.test(m.text()))errs.push(m.text());});
  await p.route(u=>/^https?:/.test(u.href),r=>r.abort());
  await p.addInitScript(o=>{localStorage.setItem('tramo3d:settings',JSON.stringify(o));},Object.assign({gfx,lang:'es',car:1},init));
  await p.goto('file://'+file);
  await p.waitForFunction(()=>typeof S!=='undefined'&&S.mode==='menu'&&!!S.W,null,{timeout:60000,polling:100});
  if(stop)await p.evaluate(()=>{glLost=true;playerInput=function(){return botInput(S.car,S.st,S.trk,1.4);};});
  return {b,p,errs};
}
// lleva el coche con el piloto automático hasta frac (0..1) del tramo y pinta; devuelve un JPEG
const shot=(p,o)=>p.evaluate(o=>{
  const si=STAGES.findIndex(q=>q.id===o.id);Object.assign(settings,{season:o.season||'verano',night:!!o.night,rain:!!o.rain,rev:!!o.rev,cam:o.cam||0});
  let seed=7;Math.random=()=>{seed=seed*16807%2147483647;return seed/2147483647;};
  if(o.fresh!==false||S.si!==si||S.mode==='menu')startRace(si);
  const t=S.trk,goal=t.startD+(t.finishD-t.startD)*o.frac;let n=0;
  const D=()=>S.car.ti*SP;while(D()<goal&&S.mode!=='finish'&&n<48000){tick(FIX);n++;if(goal-D()<900&&n%4===0)updateCamera(FIX*4);}
  for(let k=0;k<3;k++)render(1/60);return cv.toDataURL('image/jpeg',0.9);
},o).then(u=>Buffer.from(u.split(',')[1],'base64'));
module.exports={open,shot,DEV,EST,IDS,fs,path};
