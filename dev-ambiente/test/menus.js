// Fotos de las pantallas nuevas: node menus.js carpeta [ancho alto] [idioma]
const L=require('./lib');const [,,out,w=844,h=390,lang='es']=process.argv;(async()=>{L.fs.mkdirSync(out,{recursive:true});const {b,p,errs}=await L.open(L.DEV,{w:+w,h:+h,dsf:1,gfx:'media',init:{lang}});
 const pinta=(n=2)=>p.evaluate(n=>{for(let i=0;i<n;i++){S.clock+=0.016;render(1/60);}},n),foto=async(n)=>{await pinta();// la foto del lienzo hace falta en el mismo cuadro
   await p.evaluate(()=>{const i=$('fotoLienzo')||document.body.insertBefore(Object.assign(new Image(),{id:'fotoLienzo'}),$('game').nextSibling);i.style.cssText='position:fixed;inset:0;width:100%;height:100%';render(1/60);i.src=cv.toDataURL('image/jpeg',0.93);return i.decode();});await p.waitForTimeout(60);await p.screenshot({path:`${out}/${n}.png`});};
 await p.evaluate(l=>{settings.lang=l;applyLang();renderMenu();window.ERASplash&&ERASplash.skip();},lang);await p.waitForTimeout(700);
 const toma=(k,t)=>p.evaluate(([k,t])=>{Cine.k=k;Cine.t=t;},[k,t]);
 for(const [k,t] of [[0,3],[1,4],[3,3],[5,5]]){await toma(k,t);await foto('1-portada-'+k);}
 await p.locator('#uiPlay').tap();await p.waitForTimeout(900);await foto('2-garaje-a');
 await p.evaluate(()=>{Gar.cambia(1);for(let i=0;i<60;i++)render(0.016);});await p.waitForTimeout(700);await foto('2-garaje-b');
 await p.evaluate(()=>{$('garGo').click();for(let i=0;i<40;i++)render(0.016);});await foto('3-puerta');await p.evaluate(()=>{for(let i=0;i<40;i++)render(0.016);});await p.waitForTimeout(700);
 await toma(0,3);await foto('4-afuera-a');await p.evaluate(()=>uiPaso(3));await p.waitForTimeout(1500);await p.evaluate(()=>{$('outSky').click();});await p.waitForTimeout(1500);await toma(2,3);await foto('4-afuera-b');
 console.log(errs.length?errs.slice(0,4):'sin errores',await p.evaluate(()=>menuScr));await b.close();})();
