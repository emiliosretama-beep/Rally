// En el aire cuelgan las cuatro ruedas y al aterrizar vuelven a su sitio sin brincos ni hundirse, en todos los carros y en la repetición (salto del metro 829 de Harjuvaara; si se rediseña ese tramo, buscar otro). Uso: GAME=archivo node test/suspension.test.js
const {chromium}=require('playwright'),path=require('path');const F=path.resolve(process.env.GAME||__dirname+'/../born-to-rally-DEV.html');let mal=0;const ok=(c,t)=>{console.log((c?'  OK    ':'  FALLA ')+t);if(!c)mal++;};
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}),p=await b.newPage({viewport:{width:320,height:200}});p.on('pageerror',e=>ok(false,'error '+e.message));await p.route(/^https?:/,r=>r.abort());await p.addInitScript(()=>localStorage.setItem('tramo3d:tutSeen','1'));
await p.goto('file://'+F);await p.waitForFunction(()=>typeof S!=='undefined'&&S.mode==='menu'&&!!S.W,null,{timeout:90000});
const R=await p.evaluate(()=>{window.requestAnimationFrame=()=>0;settings.sound=false;settings.season='verano';settings.night=settings.rain=settings.rev=false;const out=[];
 // lo mismo que dibuja drawCarMesh: cuánto cuelga cada rueda respecto a la carrocería y cuánto se hunde en el suelo
 const mide=c=>{const [f,up,r]=carBasis(c.a,c.nrm);M4.basis(f,up,r,[c.x*K,c.h,c.y*K],TM);const wl=carMesh.wl,A=carMesh.wr,sv=c.sus>0.01||c.comp>0.001;if(sv)susPon(c,c.roll,c.pitch);
  M4.trs(0,sv?-c.comp:0,0,c.roll,0,sv?SUS.pitch:c.pitch,TT);M4.mul(TM,TT,TB);const L=S.W.prof.lift((c.td||0)*K),m=sv?SUS.wm:TM,q=(m,x,y,z)=>[m[0]*x+m[4]*y+m[8]*z+m[12],m[1]*x+m[5]*y+m[9]*z+m[13],m[2]*x+m[6]*y+m[10]*z+m[14]];
  return wl.map(([x,z],i)=>{const w=q(m,x,sv?SUS.y[i]:A,z),bo=q(TB,x,A,z),t=q(m,x,(sv?SUS.y[i]:A)-A,z),t0=q(TM,x,0,z);return {cae:bo[1]-w[1],hun:S.W.H(t[0],t[2])+L-t[1],hun0:S.W.H(t0[0],t0[2])+L-t0[1]};});};
 // la rueda apoyada se acerca a la carrocería a la velocidad de caída (a 12 m/s, 10 cm por paso): eso no es un tirón y se descuenta
 const nuevo=()=>({aire:0,min:9,max:-9,hun:-9,paso:0,pop:0,prev:null}),mira=(o,c)=>{const w=mide(c),g=c.h-groundLevel(c);if(c.air&&g>.45&&c.sus>.95){o.aire++;for(const q of w){o.min=Math.min(o.min,q.cae);o.max=Math.max(o.max,q.cae);}}
  for(const q of w){o.hun=Math.max(o.hun,q.hun-Math.max(0,q.hun0));o.pop=Math.min(o.pop,q.cae);}if(o.prev)w.forEach((q,i)=>o.paso=Math.max(o.paso,Math.abs(q.cae-o.prev[i])-Math.max(0,-o.vh)*FIX));o.prev=w.map(q=>q.cae);o.vh=c.vh;};
 const si=STAGES.findIndex(q=>q.id==='finlandia');
 for(let k=0;k<CARS.length;k++){settings.car=k;startRace(si);S.cd=.05;while(S.mode==='countdown')tick(FIX);playerInput=()=>botInput(S.car,S.st,S.trk,1.6);const m=SP*K,j=Math.round(690/m),c=S.car,T=S.trk,o=nuevo();
  c.ti=j;c.x=T.xs[j];c.y=T.ys[j];c.a=T.as[j];c.vx=Math.cos(c.a)*420;c.vy=Math.sin(c.a)*420;init3D(c);S.rec.d.length=0;S.rec.q=0;
  let n=0;while(c.ti*m<990&&n++<1800){tick(FIX);if(c.ti*m>800)mira(o,c);}out.push(['carrera '+CARS[k].id,o,c.sus,c.comp]);
  if(k===0){const o2=nuevo(),N=S.rec.d.length/REP_N;S.rep={t:0,pausa:false,ig:0};S.rec.golpes=[];c.sus=c.comp=c.susV=0;while(S.rep.t<(N-1.5)*REP_DT){const i=S.rep.t;S.rep.t+=FIX;repPon();susTick(S.car,FIX);if(i>1)mira(o2,S.car);}S.rep=null;out.push(['repetición '+CARS[k].id,o2,S.car.sus,S.car.comp]);}
  for(const [,q] of out)q.prev=null;}
 return out;});
for(const [t,o,s,c] of R){const f=v=>(v*100).toFixed(1);ok(o.aire>20&&o.min>.07&&o.max<.13,t.padEnd(20)+'en el aire cuelgan entre '+f(o.min)+' y '+f(o.max)+' cm');ok(o.hun<.01&&o.pop>-.17&&o.paso<.035&&s<.02&&c<.005,' '.repeat(20)+`al suelo: se hunde ${f(Math.max(0,o.hun))} cm, sube a la salpicadera ${f(-o.pop)} cm, mayor tirón (sin contar la caída) ${f(o.paso)} cm`);}
await b.close();console.log(mal?mal+' fallos':'TODO OK');process.exit(mal?1:0);})();
