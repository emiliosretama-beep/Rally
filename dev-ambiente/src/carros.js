
// ===== CARROS NUEVOS (DEV): los tres GLB low-poly de ERAGames (src/carros/empacar.py) =====
// Sólo es la carrocería que se ve: potencia, agarre, peso, medidas de choque y tiempos siguen siendo los de CARS.
const _cm={};
// ---- libreas de cada carro: la principal y las suyas; los que aún no tienen otras conservan los cuatro colores lisos. La elegida se guarda por carro (settings.libs) ----
for(const k in LIBREAS)for(const L of LIBREAS[k])[L.body,L.s1,L.s2]=L.col;
const libClasica=()=>settings.ui==='old'||settings.carros==='old';
const libLista=id=>[LIVERIES[4],...(LIBREAS[id]||LIVERIES.slice(0,4))];
const libDe=id=>{if(libClasica())return LIVERIES[settings.livery]||LIVERIES[0];const L=libLista(id);return L[(settings.libs||{})[id]]||L[0];};
const libNombre=L=>L.n||t('liv')[LIVERIES.indexOf(L)];
const CAR_FAB={r1:['#e9261f','#14235a','#a8c4e8'],r2:['#a4d61a','#11151d','#f2f2f2'],lino:['#e8e9ee','#3b3f4a','#ee2f24'],lince:['#3c3a9e','#12122b','#ffc800'],lanza:['#f5f4ee','#17181d','#d8142c'],fiera:['#3a3c42','#1c1d21','#f0542a'],rayo:['#15171a','#f6d60f','#9aa3b2']}; // colores de cada librea: esquirlas de los golpes y botón del garaje
function carroGeo(D,cols){const B=(s,T)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new T(u.buffer);};
  const p=B(D.p,Uint16Array),n=B(D.n,Int8Array),u=B(D.u,Uint16Array),m=B(D.m,Uint8Array),ix=B(D.i,Uint16Array),g=new Geo(),C=D.L.map(k=>cols[k]);g.m=[];
  if(D.L.includes('vidrio')){const q=D.L.indexOf('vidrio'),a=[],b=[];for(let i=0;i<ix.length;i+=3)(m[ix[i]]===q?b:a).push(ix[i],ix[i+1],ix[i+2]);ix.set(a.concat(b));g.nv=a.length;} // cristales al final: desde la cabina no se pintan
  for(const i of ix){for(let k=0;k<3;k++){g.p.push(D.a[k]+p[i*3+k]/65535*(D.z[k]-D.a[k]));g.n.push(n[i*3+k]/127);}g.c.push(...C[m[i]]);const pt=D.L[m[i]]==='pintura';g.m.push(D.L[m[i]]);
    if(pt)g.u.push(u[i*2]/65535,u[i*2+1]/65535*LIB_K);else g.u.push(0.5,LIB_W);}
  return g;}
// la textura lleva abajo una franja blanca: ahí apunta todo lo que no es pintura, y el carro entero se pinta de una sola vez
const LIB_K=0.94,LIB_W=0.985;
// libreas descomprimidas a mano: solo las 3 últimas, para no llenar la memoria del teléfono. Pedirla antes evita ver el carro en blanco
const _lib=new Map();
function libreaPide(model,L){const id=model+(L&&L.n||'');let e=_lib.get(id);if(e)_lib.delete(id);else{e={im:new Image(),ok:false};const x=e;x.im.onload=()=>{x.ok=true;};x.im.src='data:image/png;base64,'+(L&&L.img||CARROS[model].librea);}
  _lib.set(id,e);if(_lib.size>3)_lib.delete(_lib.keys().next().value);return e;}
function libreaPinta(L,model,g,done){const D=CARROS[model],s=/^(alta|ultra)$/.test(gfxLevel())?1:0.5,w=Math.round(D.tam[0]*s),h=Math.round(D.tam[1]*s),H=Math.round(h/LIB_K);
  const c=canvasTex(w,H,q=>{q.fillStyle='#fff';q.fillRect(0,0,w,H);}),q=c.getContext('2d');
  if(L.fab){const e=libreaPide(model,L),f=()=>{q.drawImage(e.im,0,0,w,h);done(c);};if(e.ok)f();else e.im.addEventListener('load',f);return;}
  // colores del menú: fondo liso y franjas calculadas sobre la forma del carro (capó y techo a lo largo, y una línea en los costados)
  q.fillStyle=L.body;q.fillRect(0,0,w,h);q.lineWidth=1.5;q.lineJoin='round';
  const cut=(P,a,sg)=>{const o=[];for(let i=0;i<P.length;i++){const A=P[i],B=P[(i+1)%P.length],x=(A[2]-a)*sg,y=(B[2]-a)*sg;if(x>=0)o.push(A);if(x>=0!==y>=0){const t=x/(x-y);o.push([A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t,a]);}}return o;};
  for(let i=0;i<g.m.length;i+=3){if(g.m[i]!=='pintura')continue;const ny=(g.n[i*3+1]+g.n[i*3+4]+g.n[i*3+7])/3,nz=Math.abs(g.n[i*3+2]+g.n[i*3+5]+g.n[i*3+8])/3,k=ny>0.6?2:nz>0.6?1:0;if(!k)continue;
    const T=[0,1,2].map(j=>[g.u[(i+j)*2]*w,g.u[(i+j)*2+1]/LIB_K*h,g.p[(i+j)*3+k]]);
    for(const [a,b,col] of (k===2?[[-0.24,-0.05,L.s1],[0.05,0.24,L.s2]]:[[0.46,0.58,L.s1],[0.60,0.635,L.s2]])){const P=cut(cut(T,a,1),b,-1);if(P.length<3)continue;q.fillStyle=q.strokeStyle=col;q.beginPath();P.forEach((v,j)=>j?q.lineTo(v[0],v[1]):q.moveTo(v[0],v[1]));q.closePath();q.fill();q.stroke();}}
  done(c);}
function carroNuevo(L,model,old){const D=CARROS[model],G=_cm[model]||(_cm[model]={b:carroGeo(D.cuerpo,D.col),d:carroGeo(D.del,D.col),t:carroGeo(D.tra,D.col)}),b=G.b;
  // la rueda derecha es la izquierda en espejo
  const espejo=g=>{const o=new Geo();o.c=g.c;o.u=g.u;o.p=g.p.map((v,i)=>i%3===2?-v:v);o.n=g.n.map((v,i)=>i%3===2?-v:v);return o;};
  for(const m of [old.body,old.clean,old.wheel])GL.free(m);
  const o=Object.assign({},old,{nuevo:true,body:makeDentable(b),clean:GL.fromGeo(b),wr:D.ejes[0][1],col:hex(L.fab?(L.col||CAR_FAB[model])[0]:L.body)});
  o.body.nv=b.nv;o.cab=cabBuild(model,old.ck.crG);o.ck=Object.assign({},old.ck,{eye:o.cab.ojo});
  const RN=L.rin?{...D.col,rin:L.rin}:null,GR=RN?(_cm[model+L.rin]||(_cm[model+L.rin]={d:carroGeo(D.del,RN),t:carroGeo(D.tra,RN)})):G; // cada librea trae su color de rines
  const W=[GR.d,GR.t].map(g=>[GL.fromGeo(g),GL.fromGeo(espejo(g))]);o.mine=[...W.flat()];o.wheel=W[0][0];
  o.wl=[];D.ejes.forEach((e,k)=>{o.wl.push([e[0],-e[2],k?0:1,W[k][0]],[e[0],e[2],k?0:1,W[k][1]]);});
  const xB=D.largo[0];o.lights={head:[[D.faro[0]+0.1,D.faro[1],D.faro[2],0.5],[D.faro[0]+0.1,D.faro[1],-D.faro[2],0.5]],pod:[],tail:[[D.cala[0]-0.14,D.cala[1],D.cala[2],0.36],[D.cala[0]-0.14,D.cala[1],-D.cala[2],0.36]],exh:[xB-0.05,D.escape[1],D.escape[2]]};
  o.tex=GL.tex(canvasTex(2,2,q=>{q.fillStyle='#ffffff';q.fillRect(0,0,2,2);}),false);
  libreaPinta(L,model,b,c=>{if(o.fin)return;GL.gl.deleteTexture(o.tex);o.tex=GL.tex(c,false);});
  return o;}
function carroFree(m){if(!m||!m.nuevo)return;m.fin=true;for(const q of [m.body,m.clean,...m.mine,m.ck.mesh,m.ck.ledOff,m.ck.ledOn,m.ck.wheel,m.ck.cracks])GL.free(q);GL.gl.deleteTexture(m.tex);cabFree(m.cab);}
function carroTex(p,on){const u=p.u,m=carMesh;if(!m.nuevo||!u.uUseTex)return;const gl=GL.gl;gl.uniform1f(u.uUseTex,on?1:0);if(on){gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,m.tex);}
  if(S.env.amb&&S.env.sunP)gl.uniform3fv(u.uSunCol,on?S.env.sunCol.map(v=>v*0.7):S.env.sunCol);} // la luz baja da de lleno en los costados: sin esto la pintura se quema
