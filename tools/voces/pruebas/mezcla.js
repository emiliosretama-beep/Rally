// Encadena los clips como VO.play y los mezcla con el motor por la MISMA cadena del juego (compresor final y bajada a 0.9, la de la 29.12-T del motor)
// node mezcla.js trabajos.json  → [{sal, clips:[b64...], pausas:[s...], motor:bool}]
const {chromium}=require('playwright'),fs=require('fs');
(async()=>{const J=JSON.parse(fs.readFileSync(process.argv[2])),M=fs.readFileSync('motor.f32').toString('base64');
const b=await chromium.launch();const p=await b.newPage();
await p.evaluate(m=>{const u=Uint8Array.from(atob(m),x=>x.charCodeAt(0));window.mot=new Float32Array(u.buffer);},M);
for(const j of J){const r=await p.evaluate(async j=>{const sr=44100,dc=new OfflineAudioContext(1,sr,sr),B=[];
  for(const c of j.clips)B.push(await dc.decodeAudioData(Uint8Array.from(atob(c),x=>x.charCodeAt(0)).buffer));
  const ini=j.motor?1.3:0.1;let d=0;B.forEach((b,i)=>d+=b.duration+j.pausas[i]);const c=new OfflineAudioContext(1,Math.ceil(sr*(ini+d+(j.motor?1.2:0.25))),sr);
  const k=c.createDynamicsCompressor();k.threshold.value=-14;k.knee.value=10;k.ratio.value=4;k.attack.value=.004;k.release.value=.18;k.connect(c.destination);
  const vz=c.createGain(),F=(tp,f,q,g)=>{const b=c.createBiquadFilter();b.type=tp;b.frequency.value=f;b.Q.value=q;b.gain.value=g||0;return b;};
  const cv=c.createDynamicsCompressor();cv.threshold.value=-18;cv.knee.value=6;cv.ratio.value=3;cv.attack.value=.005;cv.release.value=.1;
  const ws=c.createWaveShaper(),W=new Float32Array(1025);for(let i=0;i<1025;i++)W[i]=Math.tanh((i-512)/512*1.4)/Math.tanh(1.4);ws.curve=W;const sal=c.createGain();sal.gain.value=j.casco||1;
  let nn=vz;for(const x of [F('highpass',180,.7),F('lowpass',6000,.7),F('peaking',2600,1,3),F('peaking',800,1.1,-2),cv,ws,sal]){nn.connect(x);nn=x;}nn.connect(k);
  let t=ini;for(let i=0;i<B.length;i++){const s=c.createBufferSource();s.buffer=B[i];s.connect(j.casco?vz:k);s.start(t);t+=B[i].duration+j.pausas[i];}
  if(j.motor){const s=c.createBufferSource(),g=c.createGain(),mb=c.createBuffer(1,mot.length-sr*2,sr);mb.getChannelData(0).set(mot.subarray(sr*2));s.buffer=mb;g.gain.setValueAtTime(1,0);g.gain.setTargetAtTime(.9,ini-.03,.12);g.gain.setTargetAtTime(1,t,.12);s.connect(g);g.connect(k);s.start(0);}
  const o=(await c.startRendering()).getChannelData(0);let pk=0;for(const x of o)pk=Math.max(pk,Math.abs(x));
  const by=new Uint8Array(o.buffer);let z='';for(let i=0;i<by.length;i+=32768)z+=String.fromCharCode.apply(null,by.subarray(i,i+32768));return {b:btoa(z),pk,d};},j);
 fs.writeFileSync(j.sal+'.f32',Buffer.from(r.b,'base64'));console.log(j.sal,'voz',r.d.toFixed(2)+'s','pico',r.pk.toFixed(2));}
await b.close();})();
