// La cámara del menú no debe quedar detrás de muros, vallas o casas que tapen el coche. Recorre los 11 tramos, ida y regreso, en las dos vistas (detrás y "elige tu coche").
// Los bancos de nieve (kind 7) no cuentan: son bajos y la cámara ve por encima.
// Uso:  node test/camara-menu.test.js [archivo.html]
const {chromium}=require('playwright'),path=require('path');
const FILE=path.resolve(process.argv[2]||path.resolve(__dirname,'..','born-to-rally-DEV.html'));
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
const jobs=[...Array(11).keys()],R=[],errs=[];
await Promise.all([0,1,2,3].map(async()=>{const p=await b.newPage({viewport:{width:640,height:360}});p.on('pageerror',e=>errs.push(e.message));await p.route(/supabase/,r=>r.abort());await p.addInitScript(()=>localStorage.setItem('tramo3d:tutSeen','1'));
 await p.goto('file://'+FILE);await p.waitForFunction(()=>typeof S!=='undefined'&&S.mode==='menu'&&!!S.W,null,{timeout:120000});await p.evaluate(()=>{window.requestAnimationFrame=()=>0;effects=()=>{};});
 while(jobs.length){const si=jobs.shift();for(const rev of [false,true])for(const v of ['cond','car'])R.push(await p.evaluate(([si,rev,v])=>{settings.stage=si;settings.rev=rev;startAttract();setScr(v);
   let n=0,mal=0,salto=0,pe=null;const B=S.decor.bar,T=S.trk;
   for(let k=0;k<120*70;k++){tick(FIX);if(k%2)continue;updateCamera(1/60);const e=S.cam.eye,c=S.car;
     if(pe){const m=Math.hypot(e[0]-c.x*K-pe[0],e[2]-c.y*K-pe[1]);if(m>0.35)salto++;}pe=[e[0]-c.x*K,e[2]-c.y*K];n++;
     if(B){const i=nearestTrack(T,e[0]/K,e[2]/K,c.ti,40)[0],a=T.as[i],lat=(e[0]/K-T.xs[i])*-Math.sin(a)+(e[2]/K-T.ys[i])*Math.cos(a),j=i*2+(lat>0?1:0),off=S.decor.kind[j]===7?0:B[j];if(off&&Math.abs(lat)*K>off-0.15)mal++;}}
   return {t:STAGES[si].id,rev,v,pc:100*mal/n,salto};},[si,rev,v]));}}));
await b.close();const m=v=>{const a=R.filter(x=>x.v===v);return (a.reduce((s,x)=>s+x.pc,0)/a.length).toFixed(1)+' %';};
R.filter(x=>x.pc>1).sort((a,b)=>b.pc-a.pc).slice(0,8).forEach(x=>console.log(' ',x.t,x.rev?'regreso':'ida',x.v,x.pc.toFixed(1)+' %'));
console.log('detrás de un muro:  vista normal',m('cond'),'  elige tu coche',m('car'),'  tirones (más de 0,35 m en un cuadro):',R.reduce((s,x)=>s+x.salto,0));
const mal=errs.length||R.some(x=>x.pc>3);if(errs.length)console.log(errs.slice(0,3));console.log(mal?'FALLA: la cámara queda detrás de muros':'OK: la cámara del menú se queda en la carretera');process.exitCode=mal?1:0;})();
