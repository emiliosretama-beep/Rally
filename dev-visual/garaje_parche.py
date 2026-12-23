# Carros de ERA Garaje (GLB de Emilio, convertidos con dev-visual/convertir.mjs) y sus libreas como premio. Usa r() y s de proto.py
_datos=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'carros.json'),encoding='utf8').read()
r('<script id="thumb-data">','<script id="carros-data">/* carros de ERA Garaje: generado por convertir.mjs, no editar a mano */const CARROS='+_datos+';</script>\n<script id="thumb-data">')
# ---------- geometría: fuera la carrocería y las ruedas hechas con código ----------
i=s.index("  // ===== casco por secciones ====="); j=s.index("  // ===== interior (vista de cabina)",i)
s=s[:i]+"  const GB=carroGLB(model);\n"+s[j:]
i=s.index("  const C=D.cab,secs=D.secs.map("); j=s.index("  // ===== interior (vista de cabina)",i)
s=s[:i]+"  const GB=carroGLB(model);\n"+s[j:]
i=s.index("const CAR_DEF={"); j=s.index("// letras de 5x7 puntos",i); s=s[:i]+"const CAR_DEF=CARROS;\n"+s[j:]
i=s.index("  // de la carrocería, en la cabina sólo se ve"); j=s.index("  ck.p.push(...ci.p);",i); s=s[:i]+"  suaviza(ci,0.72);suaviza(sw,0.6);const ck=new Geo();\n"+s[j:]
i=s.index("  // ===== ruedas: neumático y llanta"); j=s.index("  const crM=GL.fromGeo(cr);",i); s=s[:i]+s[j:]
i=s.index("  const wl=[[D.wx[0],-wz,1]"); j=s.index("    ck:{mesh:GL.fromGeo(ck)",i)
s=s[:i]+"  return Object.assign(GB,{tex:cabinaTex(),L,col:hex(L.body),librea:L.solo?libreaTex(model):null,\n"+s[j:]
i=s.index("eye:[-0.28*ckS[0]"); j=s.index("}};\n}",i); s=s[:j]+"}});\n}"+s[j+5:]
r("function buildCar(L,model){model=CAR_DEF[model]?model:'r2';","function buildCar(L,model){model=CARROS[model]?model:'r2';")
i=s.index("  const D=CAR_DEF[model],b=new Geo(),body=hex(L.body),"); j=s.index("\n",i); s=s[:i]+"  const s1=hex(L.s1),s2=hex(L.s2);"+s[j:]
i=s.index("  const HEAD=[0.6,0.66,0.72]"); j=s.index("\n",i); s=s[:i]+s[j+1:]
# textura de la cabina: sólo fibra, notas y pantalla
i=s.index("const CT={W:2048,H:2048,"); j=s.index("function suaviza(g,ct){",i)
_c=s[i:j]; a=_c.index("    { // fibra de carbono, hoja de notas"); b=_c.index("    g.clearRect(0,0,6,6);",a)
s=s[:i]+"""const CT={W:1400,H:200,x:-656,y:-1848};
function cabinaTex(){const f='"Saira Condensed","Arial Narrow",sans-serif',txt=(g,t,x,y,px,col,al,peso)=>{g.font=(peso||'italic 900')+' '+px+'px '+f;g.fillStyle=col;g.textAlign=al||'center';g.textBaseline='middle';g.fillText(t,x,y);};
  const cv=canvasTex(CT.W,CT.H,g=>{g.translate(CT.x,CT.y);
"""+_c[a:b].replace("txt('","txt(g,'").replace("txt(a,","txt(g,a,").replace("txt(v,","txt(g,v,")+"""  });
  const gl=GL.gl;gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);const t=GL.tex(cv,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);return t;}
// ---------- carros de ERA Garaje ----------
// por vértice: posición, normal, uv y color. En la pintura el color guarda la posición en el carro (para las franjas) y la uv la librea;
// en lo demás el color es el del material y la uv lleva x=-1-rugosidad, y=metal (o 2+brillo propio, o -1 si es el rin)
const _glb={};
function carroMalla(g,mats){const b64=(x,T)=>{const q=atob(x),u=new Uint8Array(q.length);for(let i=0;i<u.length;i++)u[i]=q.charCodeAt(i);return new T(u.buffer);};const n=g.n,P=b64(g.p,Uint16Array),N=b64(g.nn,Int16Array),U=b64(g.u,Uint16Array),M=b64(g.m,Uint8Array),I=b64(g.i,n<65536?Uint16Array:Uint32Array);
  const p=new Float32Array(n*3),nn=new Float32Array(n*3),c=new Float32Array(n*3),u=new Float32Array(n*2);
  for(let i=0;i<n;i++){const m=g.L[M[i]],q=mats[m];for(let k=0;k<3;k++){p[i*3+k]=g.a[k]+P[i*3+k]/65535*(g.z[k]-g.a[k]);nn[i*3+k]=N[i*3+k]/32767;}if(Math.hypot(nn[i*3],nn[i*3+1],nn[i*3+2])<0.2)nn[i*3+1]=1; // sin normal clara: hacia arriba
    if(m==='pintura'){c[i*3]=p[i*3]/5+0.5;c[i*3+1]=p[i*3+1]/2;c[i*3+2]=p[i*3+2]/2.4+0.5;u[i*2]=U[i*2]/65535;u[i*2+1]=U[i*2+1]/65535;}
    else{c.set(q[0].map(v=>Math.min(1,v)),i*3);u[i*2]=-1-Math.max(0.02,q[1]);u[i*2+1]=/^rin/.test(m)?-1:q[3]?2+({faro_luz:0.75,calavera:0.55}[m]||0.35):q[2];}}
  return {p,n:nn,c,u,i:new Uint32Array(I),M,L:g.L};}
// cofre para la vista de cabina: sólo la cara de arriba, algo menos inclinado que el real (desde el asiento se vería por debajo) y con un cierre negro contra el tablero
function cofreCabina(G,xp,id){const e=id==='lino'?[-0.24,1.145]:[-0.28,1.18],tri=[];let xf=-9,yb=0,yf=9;
  for(let i=0;i<G.i.length;i+=3){const v=[G.i[i],G.i[i+1],G.i[i+2]],ny=v.reduce((a,k)=>a+G.n[k*3+1],0)/3,x=Math.min(...v.map(k=>G.p[k*3])),y=Math.min(...v.map(k=>G.p[k*3+1]));if(x<xp-0.06||y<0.6||ny<0.5||/^(vidrio|faro|lente|malla|barra)/.test(G.L[G.M[v[0]]]))continue;tri.push(...v);
    for(const k of v)if(Math.abs(G.p[k*3+2])<0.3){const X=G.p[k*3],Y=G.p[k*3+1];if(X<xp+0.12)yb=Math.max(yb,Y);if(X>xf){xf=X;yf=Y;}}}
  const baja=Math.min(0,e[1]-0.17*(xp-e[0])-yb),mira=(yb+baja-e[1])/(xp-e[0]),real=(yf-yb)/Math.max(0.2,xf-xp),k=Math.max(0,mira*0.4-real),mp=new Map(),o={p:[],n:[],c:[],u:[],idx:[]};
  for(const v of tri){let r=mp.get(v);if(r===undefined){r=o.p.length/3;mp.set(v,r);const X=G.p[v*3];o.p.push(X,G.p[v*3+1]+baja+k*Math.max(0,X-xp),G.p[v*3+2]);for(const q of ['n','c'])o[q].push(G[q][v*3],G[q][v*3+1],G[q][v*3+2]);o.u.push(G.u[v*2],G.u[v*2+1]);}o.idx.push(r);}
  const N=14,alto=Array(N+1).fill(0);for(let i=0;i<o.p.length;i+=3)if(o.p[i]<xp+0.3){const b=Math.round((o.p[i+2]/1.7+0.5)*N);if(b>=0&&b<=N)alto[b]=Math.max(alto[b],o.p[i+1]);}
  for(let b=0;b<=N;b++){const y=alto[b]||yb+baja-0.05,r=o.p.length/3,z=(b/N-0.5)*1.7;for(const Y of [y-0.004,0.45]){o.p.push(xp-0.02,Y,z);o.n.push(-0.6,0.8,0);o.c.push(0.02,0.022,0.026);o.u.push(-1.9,0);}if(b<N)o.idx.push(r,r+1,r+2,r+1,r+3,r+2);}
  return {p:new Float32Array(o.p),n:new Float32Array(o.n),c:new Float32Array(o.c),u:new Float32Array(o.u),idx:new Uint32Array(o.idx)};}
function carroGLB(id){const D=CARROS[id];if(!_glb[id]){const G=carroMalla(D.cuerpo,D.mats),R=carroMalla(D.rueda,D.mats),cen=(ms,f)=>{const s=[0,0,0];let n=0;for(let i=0;i<G.M.length;i++)if(ms.includes(G.L[G.M[i]])&&f(G.p[i*3],G.p[i*3+2])){for(let k=0;k<3;k++)s[k]+=G.p[i*3+k];n++;}return n?s.map(v=>v/n):null;};
    let xp=-9;for(let i=0;i<G.M.length;i++)if(G.L[G.M[i]]==='vidrio'&&Math.abs(G.p[i*3+2])<0.35&&G.p[i*3]>0&&G.p[i*3+1]>0.78&&G.p[i*3]<1.25)xp=Math.max(xp,G.p[i*3]); // base del parabrisas
    const cap=cofreCabina(G,xp,id);
    const h=cen(['faro_luz'],(x,z)=>x>0&&z>0.2)||[1.8,0.65,0.6],t_=cen(['calavera'],(x,z)=>x<0&&z>0.3)||[-1.9,0.85,0.6],e=cen(['metal'],x=>x<-1.5)||[-2,0.3,0.4];
    _glb[id]={G,R,cap,lights:{head:[[h[0]+0.06,h[1],h[2],0.5],[h[0]+0.06,h[1],-h[2],0.5]],pod:[],tail:[[t_[0]-0.08,t_[1],t_[2],0.34],[t_[0]-0.08,t_[1],-t_[2],0.34]],exh:[e[0]-0.1,e[1],e[2]]}};}
  const {G,R,cap,lights}=_glb[id],m=g=>({p:g.p,n:g.n,c:g.c,u:g.u,idx:g.i}),[A,B]=D.ejes;
  return {body:makeDentable(G),clean:GL.mesh(m(G)),wheel:GL.mesh(m(R)),capo:GL.mesh(cap),lights,wr:A[1],wl:[[A[0],-A[2],1],[A[0],A[2],1],[B[0],-B[2],0],[B[0],B[2],0]],D};}
// libreas: la imagen se decodifica una vez; mientras llega, el carro sale con su color liso
const _lib={};
function libreaTex(id){if(_lib[id])return _lib[id];const o=_lib[id]={t:null},im=new Image();im.onload=()=>{o.t=GL.tex(im,false);};im.src='data:image/png;base64,'+CARROS[id].librea;return o;}
let _blanca=null;
// pinta con los materiales de los GLB: mode 5 del sombreador
function garajeMat(p,rin){const gl=GL.gl,u=p.u,L=carMesh.L,lib=L.solo&&carMesh.librea&&carMesh.librea.t;if(!_blanca)_blanca=GL.tex(canvasTex(2,2,g=>{g.fillStyle='#fff';g.fillRect(0,0,2,2);}),false);
  const R=carMesh.D.mats,c=rin==='t'&&R.rin_tras?R.rin_tras:R.rin,rc=L.solo&&c[4]?c[4]:L.rin?hex(L.rin):c[0];
  gl.uniform1f(u.uGloss,0);gl.uniform1f(u.uUseTex,1);gl.uniform1f(u.uDet,5);gl.bindTexture(gl.TEXTURE_2D,lib||_blanca);gl.uniform1f(u.uFran,lib?2:L.solo||L.liso?0:1);
  gl.uniform3fv(u.uPint,hex(L.body));gl.uniform3fv(u.uF1,hex(L.s1));gl.uniform3fv(u.uF2,hex(L.s2));gl.uniform3fv(u.uTecho,hex(L.roof||L.body));gl.uniform3fv(u.uFald,hex(L.skirt||L.body));gl.uniform3fv(u.uRin,rc);}
function garajeFin(p){const gl=GL.gl;gl.uniform1f(p.u.uUseTex,0);gl.uniform1f(p.u.uDet,0);}
"""+s[j:]
for a,b in [("(672+(k%5)*48","(CT.x+672+(k%5)*48"),("(1862+(q%3)*48","(CT.y+1862+(q%3)*48"),("const U0=1627/CT.W,U1=2038/CT.W,V0=1858/CT.H,V1=2040/CT.H;","const U0=(CT.x+1627)/CT.W,U1=(CT.x+2038)/CT.W,V0=(CT.y+1858)/CT.H,V1=(CT.y+2040)/CT.H;"),("[987/CT.W,2040/CT.H,1283/CT.W,2040/CT.H,1283/CT.W,1858/CT.H,987/CT.W,1858/CT.H]","[(CT.x+987)/CT.W,(CT.y+2040)/CT.H,(CT.x+1283)/CT.W,(CT.y+2040)/CT.H,(CT.x+1283)/CT.W,(CT.y+1858)/CT.H,(CT.x+987)/CT.W,(CT.y+1858)/CT.H]")]: r(a,b)
# ---------- abolladuras sobre malla con índices ----------
i=s.index("function makeDentable(b){"); j=s.index("  m.undent=()=>",i)
s=s[:i]+"""function makeDentable(g){
  const p0=g.p,n0=g.n,c0=g.c,I=g.i,V=p0.length/3,p=new Float32Array(p0),n=new Float32Array(n0),c=new Float32Array(c0),off=new Float32Array(p0.length);
  const m=GL.mesh({p,n,c,u:g.u,idx:I},{dyn:true});
  let hx=0,hz=0;for(let i=0;i<p0.length;i+=3){hx=Math.max(hx,Math.abs(p0[i]));hz=Math.max(hz,Math.abs(p0[i+2]));}
  m.hx=hx*0.96;m.hz=hz*0.94;m.dirty=false;
  const hsh=(x,y,z)=>{const s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s);},q1=v=>Math.round(v*12)/12; // el azar va por zonas de 8 cm: con tantos triángulos, por vértice saldría arena
  m.dent=(P,D,R,depth)=>{const toca=new Uint8Array(V);
    for(let i=0;i<p0.length;i+=3){
      const dx=p0[i]-P[0],dy=(p0[i+1]-P[1])*1.3,dz=p0[i+2]-P[2],d=Math.hypot(dx,dy,dz);if(d>=R)continue;
      const a=q1(p0[i]),b=q1(p0[i+1]),e=q1(p0[i+2]),w=(1-d/R)*(1-d/R),h=0.6+0.4*hsh(a,b,e),k=depth*w*h;
      let ox=off[i]+D[0]*k,oy=off[i+1]-k*0.25*hsh(e,a,b),oz=off[i+2]+D[2]*k;
      const l=Math.hypot(ox,oy,oz);if(l>0.3){ox*=0.3/l;oy*=0.3/l;oz*=0.3/l;}
      off[i]=ox;off[i+1]=oy;off[i+2]=oz;p[i]=p0[i]+ox;p[i+1]=p0[i+1]+oy;p[i+2]=p0[i+2]+oz;toca[i/3]=1;
      if(g.L[g.M[i/3]]!=='pintura'){const sc=1-Math.min(0.28,Math.hypot(ox,oy,oz)*1.8);c[i]=c0[i]*sc;c[i+1]=c0[i+1]*sc;c[i+2]=c0[i+2]*sc;}
    }
    // normales nuevas sólo donde se hundió, sumando las caras que tocan cada vértice
    const N=new Map();for(let i=0;i<I.length;i+=3){const a=I[i],b=I[i+1],e=I[i+2];if(!(toca[a]||toca[b]||toca[e]))continue;
      const ux=p[b*3]-p[a*3],uy=p[b*3+1]-p[a*3+1],uz=p[b*3+2]-p[a*3+2],vx=p[e*3]-p[a*3],vy=p[e*3+1]-p[a*3+1],vz=p[e*3+2]-p[a*3+2];let x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;
      if(x*n0[a*3]+y*n0[a*3+1]+z*n0[a*3+2]<0){x=-x;y=-y;z=-z;}for(const v of [a,b,e])if(toca[v]){let q=N.get(v);if(!q)N.set(v,q=[0,0,0]);q[0]+=x;q[1]+=y;q[2]+=z;}}
    for(const [v,q] of N){const l=Math.hypot(q[0],q[1],q[2]);if(l>1e-9)for(let k=0;k<3;k++)n[v*3+k]=q[k]/l;}
    m.dirty=true;
  };
"""+s[j:]
# ---------- sombreador: materiales de los GLB ----------
r("uniform float uDet;uniform float uATC;","uniform float uDet;uniform float uFran;uniform vec3 uPint;uniform vec3 uF1;uniform vec3 uF2;uniform vec3 uTecho;uniform vec3 uFald;uniform vec3 uRin;uniform float uATC;")
r("vec4 tx=texture(uTex,vUV);if(uDet>3.5){","""vec4 tx=texture(uTex,vUV);if(uDet>4.5){
   if(vUV.x<-0.5){mR=-vUV.x-1.0;mM=vUV.y;if(mM<-0.5){b=uRin;mM=0.0;mB=0.6;}else if(mM>1.5){mE=mM-2.0;mM=0.0;}}
   else{mB=1.0;mR=0.3;if(uFran>1.5){b=tx.rgb;b=clamp(mix(b,b*vec3(0.94,1.15,1.3),clamp((b.g-max(b.r,b.b))*6.0,0.0,1.0)),0.0,1.0);}else{b=uPint;vec3 q=vec3((vC.r-0.5)*5.0,vC.g*2.0,(vC.b-0.5)*2.4);float a=0.006+length(fwidth(q))*0.5,az=abs(q.z);
     b=mix(b,uTecho,smoothstep(1.19,1.21,q.y));b=mix(b,uFald,1.0-smoothstep(0.27,0.29,q.y));
     if(uFran>0.5){float ly=q.y-0.47+q.x*0.035,la=smoothstep(0.52,0.56,az);b=mix(b,uF1,la*smoothstep(-0.05-a,-0.05+a,ly)*(1.0-smoothstep(0.045-a,0.045+a,ly)));b=mix(b,uF2,la*smoothstep(0.06-a,0.06+a,ly)*(1.0-smoothstep(0.085-a,0.085+a,ly)));
       float c1=smoothstep(-0.24-a,-0.24+a,q.z)*(1.0-smoothstep(-0.05-a,-0.05+a,q.z)),c2=smoothstep(0.05-a,0.05+a,q.z)*(1.0-smoothstep(0.24-a,0.24+a,q.z));b=mix(mix(b,uF1,c1),uF2,c2);}}}
  }else if(uDet>3.5){""")
r("float al=uAlpha,calca=0.0;","float al=uAlpha,calca=0.0,mR=0.5,mM=0.0,mB=0.0,mE=0.0;")
r(" vec3 c=mix(b*lt+sp,vC,em)"," if(uDet>4.5){em=0.0;lt*=min(1.0,1.12/max(lt.r,max(lt.g,lt.b)));float nv=clamp(dot(n,V),0.0,1.0),fr=pow(1.0-nv,5.0);vec3 Hs=normalize(uSun+V),Rf=reflect(-V,n);float nh=clamp(dot(n,Hs),0.0001,1.0),az=atan(Rf.z,Rf.x)*5.0,hr=0.06+0.10*nq(vec2(az*0.6,1.0));\n  vec3 liso=mix(uGnd*0.6+uFog*0.10,mix(uFog*1.05,uSky*1.5,smoothstep(0.1,0.8,Rf.y)),smoothstep(-0.07,0.07,Rf.y-hr)),difu=mix(uGnd,uSky,Rf.y*0.5+0.5)*0.9,env=mix(liso,difu,smoothstep(0.15,0.75,mR));\n  vec3 f0=mix(vec3(0.045),b,mM);sp+=env*(f0+(1.0-mR)*0.55*fr)*(1.0-0.6*mR)+uSunCol*sh*pow(nh,mix(260.0,10.0,sqrt(mR)))*mix(1.3,0.10,mR)*mix(vec3(1.0),b,mM);\n  if(mB>0.0)sp+=(liso*(0.035+0.42*fr)+uSunCol*sh*pow(nh,240.0)*0.7)*mB;b*=1.0-0.75*mM;if(mB>0.9)b*=0.74+0.34*smoothstep(-0.55,0.45,n.y);if(mB>0.9){vec3 Ng=normalize(cross(dFdx(vW),dFdy(vW)));if(dot(Ng,V)<0.0)Ng=-Ng;if(dot(normalize(vN),Ng)<-0.6){b=vec3(0.012);sp=vec3(0.0);}}luz+=b*mE*2.0;}\n vec3 c=mix(b*lt+sp,vC,em)")
# ---------- dibujo ----------
i=s.index("  if(clean)GL.draw(carMesh.clean);else{carMesh.body.upload();"); j=s.index("}\n}",i)
s=s[:i]+"""  const lit=!!p.u.uGloss&&!clean;if(lit)garajeMat(p,'d');if(clean)GL.draw(carMesh.clean);else{carMesh.body.upload();GL.draw(carMesh.body);}
  for(const [wx,wz,fr] of carMesh.wl){const d=wz>0; // la rueda es la izquierda; a la derecha va girada media vuelta
    if(lit)gl.uniform3fv(p.u.uRin,(()=>{const R=carMesh.D.mats,c=!fr&&R.rin_tras?R.rin_tras:R.rin,L=carMesh.L;return L.solo&&c[4]?c[4]:c[0];})());
    M4.trs(wx,carMesh.wr,wz,0,(fr?-steer*0.45:0)+(d?Math.PI:0),d?spin:-spin,TT);M4.mul(TM,TT,TW);gl.uniformMatrix4fv(p.u.uModel,false,TW);GL.draw(carMesh.wheel);}
  if(lit)garajeFin(p);
}"""+s[j+3:]
r("gl.bindTexture(gl.TEXTURE_2D,carMesh.tex);GL.draw(C.mesh);gl.uniform1f(p.u.uUseTex,0);","gl.bindTexture(gl.TEXTURE_2D,carMesh.tex);GL.draw(C.mesh);garajeMat(p,'d');GL.draw(carMesh.capo);garajeFin(p);gl.uniform1f(p.u.uUseTex,0);")
# ---------- decoraciones: blanco abierto y tres libreas de premio, una por carro ----------
r(" {id:'granate',need:['c',4],body:'#7a0f2b',s1:'#d8b23a',s2:'#fff3c4',roof:'#d8b23a'},",""" {id:'granate',need:['c',4],body:'#7a0f2b',s1:'#d8b23a',s2:'#fff3c4',roof:'#d8b23a'},
 {id:'blanco',liso:1,body:'#eef0f3',s1:'#eef0f3',s2:'#eef0f3'}, // el blanco de ERA Garaje, abierto
 // libreas completas (imagen): sólo para su carro (solo) y se ganan con un campeonato en él (k: carro con el que se ganó)
 {id:'lib_r1',solo:'r1',need:['k','r1'],body:'#1b2450',s1:'#e8261c',s2:'#a9bfe3'},
 {id:'lib_r2',solo:'r2',need:['k','r2'],body:'#a5d61a',s1:'#101a2c',s2:'#ffffff'},
 {id:'lib_lino',solo:'lino',need:['k','lino'],body:'#e9eaee',s1:'#3c414b',s2:'#ef3126'},""")
r("'Rosa','Lima','Granate');","'Rosa','Lima','Granate','Blanco','Relampo 11','Nopalub 23','ERA Games 44');"); r("'Pink','Lime','Maroon');","'Pink','Lime','Maroon','White','Relampo 11','Nopalub 23','ERA Games 44');")
r("prgNeedC:'Gana en {d}',","prgNeedC:'Gana en {d}',prgNeedK:'Gana un campeonato con el {c}',"); r("prgNeedC:'Win on {d}',","prgNeedC:'Win on {d}',prgNeedK:'Win a championship in the {c}',")
r("function prgClean(o){const r={v:1,m:{},w:[],seen:[]};if(","function prgClean(o){const r={v:1,m:{},w:[],k:[],seen:[]};if(")
r("  if(Array.isArray(o.seen))r.seen=","  if(Array.isArray(o.k))r.k=CARS.map(c=>c.id).filter(c=>o.k.includes(c));\n  if(Array.isArray(o.seen))r.seen=")
r("PRG.seen=[...new Set(PRG.seen.concat(d.seen))];","PRG.k=CARS.map(c=>c.id).filter(c=>(PRG.k||[]).includes(c)||d.k.includes(c));PRG.seen=[...new Set(PRG.seen.concat(d.seen))];")
r("const prgHas=L=>!L.need||prgCount()","const prgHas=L=>!L.need?true:L.need[0]==='k'?(PRG.k||[]).includes(L.need[1]):prgCount()")
r("function prgCup(d){","function prgCar(i){const c=CARS[i];PRG.k=PRG.k||[];if(!c||PRG.k.includes(c.id))return;PRG.k.push(c.id);prgSave();}\nfunction prgCup(d){")
r("  if(last&&my===1)prgCup(champDif(p));","  if(last&&my===1){prgCup(champDif(p));prgCar(p.car);}")
r("k==='c'?t('prgNeedC').replace('{d}',t('prgD'+x)):","k==='k'?t('prgNeedK').replace('{c}',CARS.find(c=>c.id===x).name):k==='c'?t('prgNeedC').replace('{d}',t('prgD'+x)):")
r(":k==='c'?'':`<em>",":k==='c'||k==='k'?'':`<em>")
# un campeonato ya ganado y guardado también cuenta
r("function prgMigrate(){if(prgReady)return;","function prgMigrate(){for(const [v,len] of [[1,5],[2,10],[3,10]]){const p=store.get('champ:v'+v,null);if(prgChampWon(p,v,len))prgCar(p.car);}\n  if(prgReady)return;")
# elegir: cada carro enseña sólo su librea; con otro carro sale el blanco
r("function ensureCar(){const k=settings.livery+':'+curCar().id;","const livIdx=()=>{const L=LIVERIES[settings.livery];return !L?0:L.solo&&L.solo!==curCar().id?LIVERIES.findIndex(q=>q.id==='blanco'):settings.livery;};\nfunction ensureCar(){const k=livIdx()+':'+curCar().id;")
r("buildCar(LIVERIES[settings.livery]||LIVERIES[0],curCar().id)","buildCar(LIVERIES[livIdx()],curCar().id)")
r("  LIVERIES.forEach((L,i)=>{if(!prgHas(L)&&!(i===settings.livery&&!prgReady))return;","  const act=livIdx();LIVERIES.forEach((L,i)=>{if(!prgHas(L)&&!(i===settings.livery&&!prgReady)||L.solo&&L.solo!==curCar().id)return;")
r("b.className='swatch'+(i===settings.livery?' sel':'');","b.className='swatch'+(i===act?' sel':'');"); r("b.setAttribute('aria-pressed',i===settings.livery);","b.setAttribute('aria-pressed',i===act);")
r("use=has&&settings.livery===i;","use=has&&livIdx()===i;")
r("settings.livery=+b.dataset.liv;saveSettings();ensureCar();","settings.livery=+b.dataset.liv;{const L=LIVERIES[settings.livery];if(L.solo)settings.car=CARS.findIndex(c=>c.id===L.solo);}saveSettings();ensureCar();")
# en la prueba, la primera vez se estrena el blanco
r("applyLang();applyGasBtn();prgFixLivery();","if(!store.get('garajePrueba',0)){store.set('garajePrueba',1);settings.livery=LIVERIES.findIndex(L=>L.id==='blanco');saveSettings();}\n  applyLang();applyGasBtn();prgFixLivery();")
# el modelo es un 208: sólo cambia el nombre visible; récords, premios y clasificación usan el id 'lino'
r("{id:'lino',name:'Lino 206',","{id:'lino',name:'Lino 208',")
