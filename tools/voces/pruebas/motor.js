// Graba 24 s del motor real del juego (salida de Snd.master, antes del compresor). Sin carrera: se mueven las vueltas a mano.
const {chromium}=require('playwright'),fs=require('fs');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
const c=await b.newContext({viewport:{width:320,height:180}});await c.route(/supabase/,r=>r.abort());await c.addInitScript(()=>localStorage.setItem('tramo3d:tutSeen','1'));
const p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file:///home/user/Rally/born-to-rally-DEV.html');
await p.waitForFunction(()=>typeof S!=='undefined'&&S.mode==='menu'&&!!S.W,null,{timeout:120000});
const r=await p.evaluate(async()=>{window.requestAnimationFrame=()=>0;settings.sound=true;Snd.init();await Snd.ctx.resume();const x=Snd.ctx;
 const n=x.createScriptProcessor(16384,1,1),o=[];n.onaudioprocess=e=>o.push(new Float32Array(e.inputBuffer.getChannelData(0)));Snd.master.connect(n);const z=x.createGain();z.gain.value=0;n.connect(z);z.connect(x.destination);
 await new Promise(f=>{const t0=performance.now();const h=setInterval(()=>{const t=(performance.now()-t0)/1000;if(t>25){clearInterval(h);f();return;}
  const g=t%4.2,lift=g>3.4;Snd.engine(lift?0.62-0.1*(g-3.4):0.55+0.42*(g/3.4),lift?0:1,lift?0.22:0.05,true,900,0.62,true,false);},16);});
 const L=o.reduce((a,b)=>a+b.length,0),u=new Float32Array(L);let q=0;for(const a of o){u.set(a,q);q+=a.length;}
 let s='';const by=new Uint8Array(u.buffer);for(let i=0;i<by.length;i+=32768)s+=String.fromCharCode.apply(null,by.subarray(i,i+32768));return {sr:x.sampleRate,b:btoa(s),base:Snd.base()};});
fs.writeFileSync('motor.f32',Buffer.from(r.b,'base64'));fs.writeFileSync('motor.json',JSON.stringify({sr:r.sr,base:r.base}));console.log(r.sr,r.base,r.b.length);await b.close();})();
