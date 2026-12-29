// Mide cuándo llega cada nota del copiloto respecto a la curva, con el juego real y varios ritmos (piloto automático, voz simulada con la duración real de los clips).
// Uso:  node test/medir-notas.js [archivo.html] [es|en]
//   margen = segundos entre que se termina de oír la nota y el momento de actuar (empezar a frenar una vez pasada la curva anterior, o llegar a la curva)
//   adelanto = segundos entre que se termina de oír y la llegada a la curva
const {chromium}=require('playwright'),path=require('path');
const FILE=path.resolve(process.argv[2]||path.resolve(__dirname,'..','born-to-rally-DEV.html')),LANG=process.argv[3]||'es';
const PIL=[['rapido (Rally 1)',0,1e9],['normal (Rally 2)',1,1e9],['70 km/h',1,241],['45 km/h',1,155],['25 km/h',1,86]];
(async()=>{
  const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
  const jobs=[];for(const s of process.env.TRAMOS?process.env.TRAMOS.split(',').map(Number):Array.from({length:13},(_,k)=>k))jobs.push(s);const R=[],errs=[];
  await Promise.all([0,1,2,3].map(async()=>{
    const c=await b.newContext({viewport:{width:320,height:180}});await c.route(/supabase/,r=>r.abort());await c.addInitScript(()=>localStorage.setItem('tramo3d:tutSeen','1'));
    const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+FILE);
    await p.waitForFunction(()=>typeof S!=='undefined'&&S.mode==='menu'&&!!S.W,null,{timeout:120000});
    await p.evaluate(async lang=>{
      window.requestAnimationFrame=()=>0;settings.lang=lang;settings.voice=true;settings.voiceName='';settings.damage=false;effects=()=>{};fansDodge=()=>{};finishRace=()=>{S.mode='finish';};
      const c=new OfflineAudioContext(1,44100,44100),D=VO_DATA[lang],B={};
      for(const k in D){const u=Uint8Array.from(atob(D[k]),x=>x.charCodeAt(0));B[k]=await c.decodeAudioData(u.buffer);}
      let now=1e6;performance.now=()=>now;let fin=null,dicho=new Set(),log=null;
      VO.buf[lang]=B;VO.load=()=>{};VO.ready=ks=>!!ks&&ks.every(k=>B[k]);VO.stop=()=>{fin=null;};
      const say=Voice.say;Voice.say=function(tx,o){const nw=[...S.spoken].filter(k=>!dicho.has(k));nw.forEach(k=>dicho.add(k));if(o&&o.clips)o.clips.ns=nw;return say.call(this,tx,o);};
      VO.play=(keys,onend)=>{let t=0.03,seg=0;const ns=keys.ns||[],ks=[];
        for(let i=0;i<keys.length;i++){const n=keys[i+1];if(keys[i]==='chain'&&n&&B['y'+n]){ks.push(['y'+n,1]);i++;}else ks.push([keys[i],keys[i]==='chain']);}
        ks.forEach(([k,ch],i)=>{if(ch)seg++;const a=t;t+=B[k].duration+(k==='chain'||ks[i+1]&&ks[i+1][0]==='chain'?0.01:0.05);
          if(ns[seg]!=null&&!/^d\d/.test(k)){const L=log[ns[seg]]||(log[ns[seg]]={a:now/1000+a});L.b=now/1000+t;}});
        fin={t:now+t*1000,f:onend};return t;};
      window.__run=(si,rev,car,cap)=>{settings.car=car;settings.rev=rev;log={};dicho=new Set();fin=null;Voice.stop();startRace(si);
        const N=typeof notasVoz==='function'?notasVoz(S.trk):S.trk.notes,vis={},arr={},sal={},br=[];let j=0,e=0,n=0;
        playerInput=()=>{const q=botInput(S.car,S.st,S.trk,1.4);if((S.car.vf||0)>cap)q.gas=0;if((S.car.vf||0)>cap*1.15)q.brake=1;return q;};
        while(S.mode!=='finish'&&n++<120*600){now+=1000*FIX;if(fin&&now>=fin.t){const f=fin.f;fin=null;f();}tick(FIX);
          const T=now/1000,d=S.car.ti*SP;{let i;if(typeof noteShow==='function')i=N.indexOf(S.trk.notes[noteShow(d)]);else{i=S.noteI;while(i<N.length&&N[i].e<d)i++;}if(vis[i]==null)vis[i]=T;}if(S.mode==='run'&&S.lastInp.brake)br.push(T);
          while(j<N.length&&N[j].s<=d){arr[j]=T;j++;}while(e<N.length&&N[e].e<=d){sal[e]=T;e++;}}
        return N.map((q,i)=>{if(!arr[i]||q.s<S.trk.startD)return null;const A=arr[i],act=q.sev&&br.find(x=>x>A-4&&x>(sal[i-1]||0)&&x<=A)||A,L=log[i];
          return {sev:q.sev,hair:q.hair,i,ant:L?A-L.b:null,mar:L?act-L.b:null,fren:A-act,ficha:vis[i]==null?-1:act-vis[i]};}).filter(Boolean);};
    },LANG);
    while(jobs.length){const s=jobs.shift();for(const rev of [false,true])for(let q=0;q<PIL.length;q++){const r=await p.evaluate(([a,b,c,d])=>__run(a,b,c,d),[s,rev,PIL[q][1],PIL[q][2]]);r.forEach(x=>R.push({...x,q,s,rev}));}}
    await c.close();}));
  await b.close();
  const pc=(a,p)=>a.length?a.sort((x,y)=>x-y)[Math.floor((a.length-1)*p)].toFixed(1):'-',po=(n,m)=>(100*n/m).toFixed(1).padStart(5)+' %';
  console.log(`${path.basename(FILE)} (${LANG})\nritmo               notas  sin decir  tarde(margen<0,3s)  muy pronto(adelanto>6s)  adelanto p5/p50/p95   ficha: con menos de 1 s, p5/p50`);
  const out=PIL.map(([n],q)=>{const a=R.filter(x=>x.q===q&&x.sev),v=a.filter(x=>x.ant!=null);
    const o={n:a.length,no:a.length-v.length,tarde:v.filter(x=>x.mar<0.3).length,pronto:v.filter(x=>x.ant>6).length};
    console.log(n.padEnd(18),String(o.n).padStart(6),po(o.no,o.n).padStart(10),po(o.tarde,o.n).padStart(17),po(o.pronto,o.n).padStart(22),'   ',pc(v.map(x=>x.ant),.05),'/',pc(v.map(x=>x.ant),.5),'/',pc(v.map(x=>x.ant),.95),'  ',po(o.ficha=a.filter(x=>x.ficha<1).length,o.n),pc(a.map(x=>x.ficha),.05),'/',pc(a.map(x=>x.ficha),.5));return o;});
  if(process.env.PEORES)R.filter(x=>x.sev&&x.mar!=null&&x.q===2).sort((a,b)=>a.mar-b.mar).slice(0,14).forEach(x=>console.log(x.s,x.rev?'regreso':'ida','nota',x.i,'n'+x.sev,'margen',x.mar.toFixed(1)));
  if(errs.length)console.log('ERRORES',errs.slice(0,5));
  const mal=errs.length||out.some(o=>o.n<700||(o.no+o.tarde)/o.n>0.04||o.pronto/o.n>0.02);console.log(mal?'FALLA: notas fuera de tiempo':'OK: menos del 4 % tarde o sin decir y del 2 % demasiado pronto');process.exitCode=mal?1:0;
})();
