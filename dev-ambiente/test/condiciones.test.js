// Construye y pinta los 11 tramos en todas sus condiciones con el ambiente nuevo; comprueba que la imagen no sale negra ni con errores
const L=require('./lib');(async()=>{const T=[];for(const id of L.IDS)for(const season of (['nieve','suecia','montecarlo'].includes(id)?['invierno']:['primavera','verano','otono','invierno']))T.push([id,season]);
 let bad=0,n=0,min=1e9;const q=[...T];await Promise.all([0,1,2,3].map(async()=>{const {b,p,errs}=await L.open(L.DEV,{w:320,h:180});
  for(let j;j=q.shift();){const r=await p.evaluate(([id,season])=>{const o=[],si=STAGES.findIndex(q=>q.id===id);for(const night of [false,true])for(const rain of [false,true])for(const rev of [false,true]){if(rev&&rain)continue;
     Object.assign(settings,{season,night,rain,rev});startRace(si);const T_=S.trk;S.car=init3D(newCar(T_,Math.round(T_.startI+(T_.finishI-T_.startI)*0.35)));placeCamera();for(let i=0;i<40;i++)updateCamera(0.1);render(1/60);
     const gl=GL.gl,w=cv.width,h=cv.height,px=new Uint8Array(w*h*4);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,px);let s=0;for(let y=0;y<h*0.45;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;s+=px[i]+px[i+1]+px[i+2];}
     o.push({c:[id,season,night?'noche':'día',rain?'lluvia':'seco',rev?'regreso':'ida'].join(' '),l:s/(w*h*0.45*3),gl:gl.getError(),nan:JSON.stringify(S.env).includes('null,null')});}return o;},j);
   for(const x of r){n++;min=Math.min(min,x.l);if(x.l<6||x.gl||x.nan){bad++;console.log('  FALLA ',x);}}}
  if(errs.length){bad++;console.log(errs.slice(0,3));}await b.close();}));console.log(bad?bad+' FALLOS':`${n} condiciones pintadas sin errores (suelo más oscuro: ${min.toFixed(1)}/255)`);process.exit(bad?1:0);})();
