// Foto de una categoría para la pantalla «Elige categoría»: el garaje del juego con dos o tres carros.
// Uso: node tools/ver/foto-clase.js juego.html SALIDA id1,id2,id3   (el primero va delante). Deja SALIDA_h.jpg (900×375) y SALIDA_v.jpg (450×705)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');const [,,F,OUT,IDS]=process.argv;
const VISTA={h:{w:900,h:375,eye:[-2.6,1.75,6.6],tgt:[-0.75,0.62,0],fov:33,car:[[0.1,1.15,2.3],[-1.75,-1.7,2.0],[2.55,-1.0,2.45]]},v:{w:450,h:705,eye:[-1.7,2.3,7.6],tgt:[0.1,0.1,0],fov:47,car:[[0.4,1.35,2.05],[-1.15,-1.45,1.95],[2.0,-2.3,2.15]]}};
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
for(const k in VISTA){const v=VISTA[k],p=await b.newPage({viewport:{width:v.w,height:v.h}});p.on('pageerror',e=>console.log('ERR',e.message));await p.route(/^https?:/,r=>r.abort());
 await p.addInitScript(()=>{localStorage.setItem('tramo3d:tutSeen','1');localStorage.setItem('tramo3d:settings',JSON.stringify({lang:'es',langSet:true,gfx:'ultra',sound:false}));});
 await p.goto('file://'+path.resolve(F));await p.waitForFunction(()=>typeof S!=='undefined'&&S.mode==='menu'&&!!S.W,null,{timeout:60000});
 await p.evaluate(ids=>{window.requestAnimationFrame=()=>0;settings.libs={};settings.ext={};settings.gfx='ultra';gfxCap=null;applyGfx();Post.esc=1;resize();setScr('gar');Gar.va(1,true);window.__M=ids.map(id=>buildCar(libDe(id),id));},IDS.split(','));await p.waitForTimeout(1500);
 const u=await p.evaluate(v=>{const L=M4.lookAt,P=M4.persp;M4.lookAt=(e,t,u,o)=>L.call(M4,v.eye,v.tgt,u,o);M4.persp=(f,a,n,z,o)=>P.call(M4,v.fov*Math.PI/180,a,n,z,o);
  Gar.carro=function(p){const m=carMesh;v.car.forEach(([x,z,a],i)=>{if(!__M[i])return;carMesh=__M[i];drawCarMesh(p,a,[0,1,0],x,0.1,z,0,0,0.12,0,false);});carMesh=m;};
  Gar.sw=null;for(let k=0;k<4;k++){S.cam.eye=v.eye.slice();render(1/60);}return cv.toDataURL('image/png');},v);
 fs.writeFileSync(`${OUT}_${k}.png`,Buffer.from(u.split(',')[1],'base64'));await p.close();}
await b.close();})().catch(e=>{console.log('FALLO',e.message.slice(0,400));process.exit(1);});
