// Fotos de las cuatro categorías (src/clases.json), hechas en el garaje del propio juego. node clases.js ; después, construir.py otra vez
const L=require('./lib'),{execFileSync}=require('child_process'),os=require('os');(async()=>{const out={};const D=L.fs.mkdtempSync(L.path.join(os.tmpdir(),'cl-'));
 await Promise.all([['v',300,470],['h',600,250]].map(async([k,w,h])=>{const {b,p,errs}=await L.open(L.DEV,{w,h,gfx:'alta',dsf:2});
  for(const c of ['Rally1','Rally2','Rally3','Rally4']){const u=await p.evaluate(async([c,k])=>{settings.libs={};window._ec=window._ec||ensureCar;ensureCar=window._ec;const gc=window._gc=window._gc||Gar.carro;const M=[];for(const i of claseCarros(c)){settings.car=i;carLivery='';ensureCar();await new Promise(r=>setTimeout(r,900));M.push(carMesh);carMesh=null;}
    menuScr='gar';S.mode='menu';if(!Gar.m){Gar.build();const v=new Geo();v.quad([0,-9,0],[0.01,-9,0],[0.01,-9,0.01],[0,-9,0.01],[0,0,0]);Gar.m.aro=GL.fromGeo(v);const d=new Geo();d.quad([-3.1,0,-3.1],[3.1,0,-3.1],[3.1,0,3.1],[-3.1,0,3.1],[0.2,0.21,0.23]);Gar.m.disco=GL.fromGeo(d);
     const la=M4.lookAt,pe=M4.persp;M4.lookAt=(e,t,...r)=>{if(e===S.cam.eye){e=window._e;t=window._t;S.cam.eye=e;}return la(e,t,...r);};M4.persp=(f,...r)=>pe(window._f,...r);}
    const V=k==='v';_e=V?[-1.2,3.3,9.4]:[-2.6,1.9,8.2];_t=V?[0.15,0.15,0]:[-0.95,0.62,0];_f=(V?40:23)*Math.PI/180;const P=M.length>1?(V?[[0.75,1.5,2.0],[-0.75,-2.3,2.0]]:[[-0.6,1.0,2.25],[1.9,-1.7,2.25]]):(V?[[0,1.0,2.0]]:[[0.5,0.4,2.3]]);
    ensureCar=()=>{};carMesh=M[0];Gar.sw=null;Gar.out=0;Gar.carro=q=>{M.forEach((m,i)=>{carMesh=m;drawCarMesh(q,P[i][2],[0,1,0],P[i][0],0,P[i][1],0,0,0.25,0,false);});carMesh=M[0];};
    for(let i=0;i<3;i++)Gar.render(0);const r=cv.toDataURL('image/png');Gar.carro=window._gc;ensureCar=window._ec;return r;},[c,k]).catch(e=>{throw e;});L.fs.writeFileSync(`${D}/${c}-${k}.png`,Buffer.from(u.split(',')[1],'base64'));}
  if(errs.length)console.log(errs.slice(0,3));await b.close();}));
 console.log(execFileSync('python3',['-I','-c',`
import sys,io,json,base64
from PIL import Image
D,o=sys.argv[1:];R={}
for c in ('Rally1','Rally2','Rally3','Rally4'):
    R[c]={}
    for k in 'vh':
        im=Image.open(f'{D}/{c}-{k}.png').convert('RGB');im.thumbnail((900,760));b=io.BytesIO();im.save(b,'JPEG',quality=80,optimize=True,progressive=True);R[c][k]=base64.b64encode(b.getvalue()).decode();im.save(f'{D}/{c}-{k}.jpg');print(c,k,im.size,len(b.getvalue())//1024,'KB')
json.dump(R,open(o,'w'),separators=(',',':'))`,D,L.path.resolve(__dirname,'..','src','clases.json')]).toString(),D);})();
