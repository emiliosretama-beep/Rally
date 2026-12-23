
// ===== CABINAS NUEVAS (DEV): los tres GLB de ERAGames (src/carros/empacar_cabinas.py) =====
// Se ven con la cámara de cabina, junto con la carrocería (abolladuras incluidas) sin los cristales. Sólo aspecto.
const CAB_PT=[256,160]; // cada pantalla, en píxeles; la textura lleva las dos, una encima de otra
function cabGeo(D){const B=(s,T)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new T(u.buffer);},p=B(D.p,Uint16Array),n=B(D.n,Int8Array),c=B(D.c,Uint8Array),t=B(D.u,Uint16Array),ix=B(D.i,Uint16Array),g=new Geo();
  for(const i of ix){for(let k=0;k<3;k++){g.p.push(D.a[k]+p[i*3+k]/65535*(D.z[k]-D.a[k]));g.n.push(n[i*3+k]/127);g.c.push(c[i*3+k]/255);}g.u.push(t[i*2]/65535,t[i*2+1]/65535);}return g;}
function cabBuild(model,cr){const D=CABINAS[model],o={ojo:D.ojo,fijo:GL.fromGeo(cabGeo(D.fijo)),mov:{},est:{gear:1,sh:0},T:-1};
  for(const k in D.mov)o.mov[k]={m:GL.fromGeo(cabGeo(D.mov[k])),M:new Float32Array(D.mov[k].M)};
  {const g=new Geo();for(const k in D.pant){const q=D.pant[k],v0=k==='tablero'?0:0.5;for(let i=0;i<q.p.length/3;i++){g.p.push(q.p[i*3],q.p[i*3+1],q.p[i*3+2]);g.n.push(...q.n);g.c.push(1,1,1);g.u.push(q.u[i*2],v0+(1-q.u[i*2+1])*0.5);}}o.pant=GL.fromGeo(g);}
  o.cv=canvasTex(CAB_PT[0],CAB_PT[1]*2,g=>{g.fillStyle='#05070a';g.fillRect(0,0,999,999);});o.pt=GL.tex(o.cv,false);
  o.tex=GL.tex(canvasTex(2,2,q=>{q.fillStyle='#fff';q.fillRect(0,0,2,2);}),false);
  const im=new Image();im.onload=()=>{if(o.fin)return;GL.gl.deleteTexture(o.tex);o.tex=GL.tex(im,false);};im.src='data:image/png;base64,'+D.rotulos;
  // el parabrisas estrellado de siempre, llevado al parabrisas de este carro
  const G=_cm[model].b;let a=null,b=null;for(let i=0;i<G.m.length;i++){if(G.m[i]!=='vidrio'||G.n[i*3]<0.3||Math.abs(G.p[i*3+2])>0.45)continue;const q=[G.p[i*3],G.p[i*3+1]];if(!a||q[1]<a[1])a=q;if(!b||q[1]>b[1])b=q;}
  if(cr&&a&&b){const g=new Geo();g.c=cr.c;g.u=cr.u;g.n=cr.n;for(let i=0;i<cr.p.length;i+=3){const t=clamp((0.95-cr.p[i])/0.75,0,1);g.p.push(a[0]+(b[0]-a[0])*t-0.05,a[1]+(b[1]-a[1])*t-0.03,cr.p[i+2]*0.85);}o.crack=GL.fromGeo(g);o.crack.full=o.crack.count;}
  return o;}
function cabFree(o){if(!o)return;o.fin=true;for(const m of [o.fijo,o.pant,o.crack,...Object.values(o.mov).map(q=>q.m)])GL.free(m);GL.gl.deleteTexture(o.tex);GL.gl.deleteTexture(o.pt);}
// pantallas: marcha, velocidad y vueltas; en la central, el tramo y el crono
function cabPant(o,c){const t=Math.floor(S.clock*12);if(o.T===t)return;o.T=t;const g=o.cv.getContext('2d'),[w,h]=CAB_PT,F='"Saira Condensed",sans-serif',rpm=clamp(c.rpm||0,0,1.05),kmh=Math.round(Math.hypot(c.vx,c.vy)*PX2KMH),gr=(c.vf||0)<-8?'R':String(c.gearN||1);
  g.fillStyle='#06080c';g.fillRect(0,0,w,h*2);for(let k=0;k<14;k++){const on=rpm>0.3+k*0.05;g.fillStyle=on?(k<7?'#38e07a':k<11?'#ffcf33':'#ff3b30'):'#1a2028';g.fillRect(8+k*17.3,8,14,20);}
  g.textBaseline='alphabetic';g.textAlign='center';g.fillStyle=rpm>0.97&&t%2?'#ff3b30':'#ffffff';g.font='900 112px '+F;g.fillText(gr,62,134);g.textAlign='right';g.fillStyle='#ffcf33';g.font='900 74px '+F;g.fillText(kmh,w-12,104);g.fillStyle='#9fb0c0';g.font='700 26px '+F;g.fillText('km/h',w-12,136);
  g.save();g.translate(0,h);g.fillStyle='#ffcf33';g.fillRect(0,0,w,34);g.fillStyle='#111318';g.textAlign='left';g.font='800 25px '+F;g.fillText(stName(STAGES[S.si].id),10,26,w-20);g.fillStyle='#fff';g.textAlign='center';g.font='900 62px '+F;g.fillText(fmt(S.t||0),w/2,96,w-16);
  {const T=S.trk,k=clamp((c.ti*SP-T.startD)/(T.finishD-T.startD),0,1);g.fillStyle='#1a2028';g.fillRect(12,118,w-24,16);g.fillStyle='#38e07a';g.fillRect(12,118,(w-24)*k,16);}g.restore();
  const gl=GL.gl;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,o.pt);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,o.cv);gl.generateMipmap(gl.TEXTURE_2D);}
const CabP=new Float32Array(16),CabVP=new Float32Array(16);
function cabDraw(p,c){const gl=GL.gl,u=p.u,o=carMesh.cab,E=S.env,inp=S.lastInp||{},m=carMesh.body;cabPant(o,c);
  // proyección propia (se ve desde 2 cm) y siempre por delante del mundo
  M4.persp(S.cam.fov,VW/VH,0.02,60,CabP);M4.mul(CabP,V,CabVP);gl.uniformMatrix4fv(u.uVP,false,CabVP);gl.depthRange(0.04,0.08);
  carXf(c,CM3);gl.uniformMatrix4fv(u.uModel,false,CM3);gl.uniform1f(u.uWet,0);
  m.upload();const n=m.count;m.count=m.nv||n;gl.uniform1f(u.uGloss,2);carroTex(p,true);GL.draw(m);carroTex(p,false);gl.uniform1f(u.uGloss,0);m.count=n;gl.depthRange(0,0.04); // el interior, siempre por delante de la chapa de fuera: están a milímetros y se mezclaban
  gl.uniform1f(u.uUseTex,1);gl.bindTexture(gl.TEXTURE_2D,o.tex);if(E.amb&&E.sunP)gl.uniform3fv(u.uSunCol,E.sunCol.map(v=>v*0.75));
  if(!(E.stars||E.lightning)){gl.uniform3fv(u.uSky,E.ambSky.map(v=>v*0.9+0.3));gl.uniform3fv(u.uGnd,E.ambGnd.map(v=>v*0.8+0.24));} // luz que rebota dentro del carro
  gl.uniform1f(u.uDos,1);GL.draw(o.fijo);
  // la palanca da un tirón al cambiar; pedales y freno de mano siguen los mandos
  const e=o.est,dt=clamp(S.clock-(e.t||S.clock),0,0.1);e.t=S.clock;if((c.gearN||1)!==e.gear){e.sh=((c.gearN||1)>e.gear?1:-1);e.gear=c.gearN||1;}e.sh*=Math.exp(-dt*11);const ap=(k,v)=>e[k]=(e[k]||0)+(v-(e[k]||0))*Math.min(1,dt*16);
  const R={volante:[0,0,-(c.steer||0)*2.3],palanca_cambios:[e.sh*0.24,0,0],freno_mano:[ap('h',inp.hand?0.42:0),0,0],pedal_embrague:[Math.abs(e.sh)*0.3,0,0],pedal_freno:[ap('b',(inp.brake||0)*0.28),0,0],pedal_acelerador:[ap('g',(inp.gas||0)*0.3),0,0]};
  for(const k in o.mov){const q=o.mov[k],r=R[k];M4.mul(CM3,q.M,CM4);M4.trs(0,0,0,r[0],r[1],r[2],CM1);M4.mul(CM4,CM1,CM5);gl.uniformMatrix4fv(u.uModel,false,CM5);GL.draw(q.m);}
  gl.uniformMatrix4fv(u.uModel,false,CM3);
  gl.bindTexture(gl.TEXTURE_2D,o.pt);gl.uniform3f(u.uSky,0.95,0.95,0.95);gl.uniform3f(u.uGnd,0.95,0.95,0.95);gl.uniform3f(u.uSunCol,0,0,0);GL.draw(o.pant); // encendidas: no dependen del sol
  gl.uniform1f(u.uUseTex,0);const fr=settings.damage?clamp((S.dmg.f-0.28)/0.55,0,1):0;if(fr>0&&o.crack){const q=o.crack;q.count=Math.max(6,Math.floor(q.full/6*fr)*6);GL.draw(q);q.count=q.full;}
  gl.uniform3fv(u.uSunCol,E.sunCol);gl.uniform1f(u.uDos,0);gl.depthRange(0,1);gl.uniformMatrix4fv(u.uVP,false,VP);gl.uniformMatrix4fv(u.uModel,false,MI);}
const cabOn=()=>settings.cam===3&&!camExt()&&!!(carMesh&&carMesh.cab);
