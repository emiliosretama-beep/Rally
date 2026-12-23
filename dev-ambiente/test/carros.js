// Fotos de los carros: por delante, por detrás, cabina y los colores del menú. node carros.js carpeta [0,3,...]
const L=require('./lib');const out=process.argv[2];(async()=>{L.fs.mkdirSync(out,{recursive:true});await Promise.all((process.argv[3]||'0,1,2,3,4,5,6').split(',').map(Number).map(async car=>{const {b,p,errs}=await L.open(L.DEV,{init:{car},gfx:'alta'});
 const f=async(n,o)=>L.fs.writeFileSync(`${out}/${car}-${n}.jpg`,Buffer.from((await p.evaluate(async o=>{if(o.liv!=null){settings.libs={[curCar().id]:o.liv};ensureCar();await new Promise(r=>setTimeout(r,700));}
   if(S.mode==='menu'){settings.stage=0;startRace(STAGES.findIndex(q=>q.id===(o.id||'colinas')));for(let i=0;i<120*7;i++)tick(FIX);S.parts=[];S.flames=[];}settings.cam=o.cam||0;if(o.st)S.car.steer=o.st;for(let i=0;i<50;i++)updateCamera(0.05);
   const uc=updateCamera;if(o.a!=null)updateCamera=()=>{const c=S.car,X=c.x*K,Z=c.y*K,a=c.a+o.a;S.cam.eye=[X+Math.cos(a)*o.d,c.h+o.h,Z+Math.sin(a)*o.d];S.cam.tgt=[X,c.h+0.65,Z];S.cam.up=[0,1,0];S.cam.fov=0.8;};
   S.mode='pause';render(0);render(0);updateCamera=uc;return cv.toDataURL('image/jpeg',0.92);},o)).split(',')[1],'base64'));
 await f('delante',{liv:0,a:0.62,d:4.6,h:1.3});await f('detras',{a:2.5,d:4.6,h:1.5});await f('cabina',{cam:3});await f('cabina_giro',{cam:3,st:0.45});await f('color',{liv:1,a:0.7,d:6.2,h:2.2});
 if(errs.length)console.log(errs.slice(0,3));await b.close();}));console.log('listo');})();
