// Marca líneas de carácter en la carrocería. La malla se corta justo por cada línea y se desplaza con un campo continuo f(posición),
// igual para todas las piezas: pintura, juntas, manijas y faros se mueven juntos y la uv de la librea no cambia.
// Ejes del juego (+x delante, +y arriba, +z derecha); medidas en metros.
const clamp=(v,a,b)=>v<a?a:v>b?b:v,ss=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t);};
// curva suave por puntos [x,valor] con x creciente
const curva=P=>x=>{const n=P.length;if(x<=P[0][0])return P[0][1];if(x>=P[n-1][0])return P[n-1][1];let i=0;while(x>P[i+1][0])i++;const m=k=>k<=0||k>=n-1?(P[clamp(k+1,1,n-1)][1]-P[clamp(k,0,n-2)][1])/(P[clamp(k+1,1,n-1)][0]-P[clamp(k,0,n-2)][0]):(P[k+1][1]-P[k-1][1])/(P[k+1][0]-P[k-1][0]);
  const h=P[i+1][0]-P[i][0],t=(x-P[i][0])/h,t2=t*t,t3=t2*t;return (2*t3-3*t2+1)*P[i][1]+(t3-2*t2+t)*h*m(i)+(-2*t3+3*t2)*P[i+1][1]+(t3-t2)*h*m(i+1);};
// perfil: a en la línea; sube o baja hasta 0 con tangente nula (sin segunda arista). hueco: cuánto se hunde junto a la línea
const lado=(t,a,hueco)=>t>=1?0:a*(1-t)**3-hueco*6.75*t*(1-t)**2;
export const LINEAS={
 r1:{hombro:{y:[[-1.8,.800],[-.9,.835],[0,.815],[.8,.790],[1.3,.775],[1.7,.700]],x:[-1.75,-1.45,1.35,1.62],a:.021,arr:.105,aba:.19,hueco:.011},
     baja:{y:[[-.85,.610],[0,.510],[.85,.400]],x:[-.80,-.60,.60,.84],a:.017,arr:.17,aba:.09,hueco:.009},
     cofre:{z:[[1.0,.60],[1.5,.53],[1.95,.40]],x:[1.02,1.2,1.75,1.95],a:.019,den:.17,fue:.085,hueco:.007},
     aleta:{ejes:[[1.315,.322],[-1.315,.322]],r:.475,a:.017,den:.10,fue:.045},
     def:[{c:1.0,s:1,y:.455,a:.016,arr:.11,aba:.13,hueco:.008},{c:-1.05,s:-1,y:.545,a:.015,arr:.10,aba:.12,hueco:.008}]},
 r2:{hombro:{y:[[-1.8,.790],[-.9,.800],[0,.775],[.8,.765],[1.3,.760],[1.7,.700]],x:[-1.75,-1.45,1.3,1.6],a:.019,arr:.10,aba:.16,hueco:.011},
     baja:{y:[[-.85,.500],[0,.435],[.85,.370]],x:[-.78,-.55,.55,.82],a:.017,arr:.16,aba:.10,hueco:.009},
     cofre:{z:[[1.0,.56],[1.5,.50],[1.95,.36]],x:[1.02,1.2,1.7,1.92],a:.020,den:.18,fue:.085,hueco:.007},
     def:[{c:1.0,s:1,y:.505,a:.015,arr:.10,aba:.12,hueco:.008},{c:-1.05,s:-1,y:.600,a:.017,arr:.10,aba:.15,hueco:.010}]},
 lino:{hombro:{y:[[-1.8,.800],[-.9,.795],[0,.770],[.8,.755],[1.3,.745],[1.7,.690]],x:[-1.6,-1.3,1.3,1.6],a:.023,arr:.115,aba:.19,hueco:.012},
     baja:{y:[[-.85,.490],[0,.415],[.85,.340]],x:[-.76,-.52,.55,.80],a:.018,arr:.17,aba:.10,hueco:.009},
     cofre:{z:[[1.0,.58],[1.5,.53],[1.95,.40]],x:[1.08,1.25,1.7,1.92],a:.021,den:.19,fue:.085,hueco:.007},
     def:[{c:1.0,s:1,y:.530,a:.016,arr:.10,aba:.13,hueco:.008},{c:-1.0,s:-1,y:.640,a:.017,arr:.08,aba:.15,hueco:.010}]}};
const vent=(x,v)=>ss(v[0],v[1],x)*(1-ss(v[2],v[3],x));
export function marca(tris,id){const D=LINEAS[id];if(!D)return tris;const H=D.hombro,B=D.baja,C=D.cofre,A=D.aleta,yh=H&&curva(H.y),yb=B&&curva(B.y),zc=C&&curva(C.z);
  // cada línea: función que vale 0 encima de ella y zona donde se corta
  const L=[];if(H)L.push({pon:(p,g)=>[p[0],p[1]-g,p[2]],g:p=>p[1]-yh(p[0]),z:p=>Math.abs(p[2])>.5&&p[0]>H.x[0]&&p[0]<H.x[3]});if(B)L.push({pon:(p,g)=>[p[0],p[1]-g,p[2]],g:p=>p[1]-yb(p[0]),z:p=>Math.abs(p[2])>.6&&p[0]>B.x[0]&&p[0]<B.x[3]});
  if(C)L.push({pon:(p,g)=>[p[0],p[1],p[2]-g*Math.sign(p[2])],g:p=>Math.abs(p[2])-zc(p[0]),z:p=>p[1]>.5&&p[0]>C.x[0]&&p[0]<C.x[3]&&Math.abs(p[2])>.1});if(A)for(const e of A.ejes)for(const R of [A.r,A.r+.011,A.r+.024,A.r+A.fue,A.r-.02,A.r-.045])L.push({pon:(p,g)=>{const r=g+R;return [p[0]-(p[0]-e[0])*g/r,p[1]-(p[1]-e[1])*g/r,p[2]];},g:p=>Math.hypot(p[0]-e[0],p[1]-e[1])-R,z:p=>Math.abs(p[2])>.62&&p[1]>e[1]-.06}); // los cortes de más siguen la curva corta del borde
  for(const d of D.def||[])L.push({pon:(p,g)=>[p[0],p[1]-g,p[2]],g:p=>p[1]-d.y,z:p=>(p[0]-d.c)*d.s>.42});
  // corte
  const mez=(a,b,t)=>({p:a.p.map((v,k)=>v+(b.p[k]-v)*t),n:a.n.map((v,k)=>v+(b.n[k]-v)*t),u:a.u.map((v,k)=>v+(b.u[k]-v)*t)}),menor=(a,b)=>a.p[0]-b.p[0]||a.p[1]-b.p[1]||a.p[2]-b.p[2];
  for(const l of L){const out=[];for(const T of tris)for(const v of T.v){const g=l.g(v.p);if(g!==0&&Math.abs(g)<2.2e-3&&l.z(v.p))v.p=l.pon(v.p,g);}
   for(const T of tris){const V=T.v,G=V.map(v=>{const g=l.g(v.p);return Math.abs(g)<4e-4?0:g;}),c=[null,null,null];let k=0;
      for(let i=0;i<3;i++){const j=(i+1)%3;if(G[i]*G[j]<0&&l.z(V[i].p)&&l.z(V[j].p)){const inv=menor(V[i],V[j])>0,a=inv?V[j]:V[i],b=inv?V[i]:V[j],pt=t=>a.p.map((v,q)=>v+(b.p[q]-v)*t);let t0=0,t1=1;const s0=Math.sign(l.g(a.p));for(let q=0;q<22;q++){const m=(t0+t1)/2;if(Math.sign(l.g(pt(m)))===s0)t0=m;else t1=m;}c[i]=mez(a,b,(t0+t1)/2);k++;}}
      if(!k){out.push(T);continue;}const add=(...v)=>out.push({m:T.m,v});
      if(k===1){const i=c.findIndex(Boolean),j=(i+1)%3,o=(i+2)%3;add(V[i],c[i],V[o]);add(c[i],V[j],V[o]);}
      else{const o=c.findIndex(q=>!q),i=(o+1)%3,j=(o+2)%3;add(c[i],V[j],c[j]);add(V[o],V[i],c[i]);add(V[o],c[i],c[j]);}}
    tris=out;}
  // desplazamiento; el lado de cada línea lo decide el centro del triángulo, así la normal queda bien en ambos bordes
  const f=(p,q)=>{const [x,y,z]=p,az=Math.abs(z),sg=Math.sign(z)||1;let dz=0,dy=0,dx=0;const ws=ss(.56,.68,az);
    if(ws>0){let s=0;if(H){let w=vent(x,H.x);if(A)w*=ss(.475,.64,Math.hypot(x-A.ejes[0][0],y-A.ejes[0][1]))*ss(.455,.56,Math.hypot(x-A.ejes[1][0],y-A.ejes[1][1]));if(w>0){const g=y-yh(x),up=q[1]>yh(q[0]);s+=w*(up?lado(Math.max(0,g)/H.arr,H.a,0):lado(Math.max(0,-g)/H.aba,H.a,H.hueco));}}
      if(B){const w=vent(x,B.x);if(w>0){const g=y-yb(x),up=q[1]>yb(q[0]);s+=w*(up?lado(Math.max(0,g)/B.arr,B.a,B.hueco):lado(Math.max(0,-g)/B.aba,B.a,0));}}
      if(A)for(const e of A.ejes){const w=ss(e[1]-.04,e[1]+.10,y)*(e[0]>0?1-ss(.24,.40,x-e[0]):1-ss(.30,.44,e[0]-x));if(w>0){const g=Math.hypot(x-e[0],y-e[1])-A.r,ou=Math.hypot(q[0]-e[0],q[1]-e[1])>A.r;s+=w*(ou?lado(Math.max(0,g)/A.fue,A.a,.003):lado(Math.max(0,-g)/A.den,A.a,0)*.999);}}
      dz=s*ws;}
    if(C){const w=vent(x,C.x)*ss(.52,.62,y);if(w>0){const g=az-zc(x),fu=Math.abs(q[2])>zc(q[0]);dy=w*(fu?lado(Math.max(0,g)/C.fue,C.a,C.hueco):lado(Math.max(0,-g)/C.den,C.a,0));}}
    dz*=sg;for(const d of D.def||[]){const ax=(x-d.c)*d.s,r=Math.hypot(ax,z);if(ax<=0||r<.6)continue;const co=ax/r,w=ss(.60,.76,co)*ss(.62,.76,r);if(w<=0)continue;const g=y-d.y,up=q[1]>d.y,v=w*(up?lado(Math.max(0,g)/d.arr,d.a,0):lado(Math.max(0,-g)/d.aba,d.a,d.hueco));dx+=v*co*d.s;dz+=v*z/r;}
    return [dx,dy,dz];};
  let mx=0;const h=2e-4;for(const T of tris){const q=[0,1,2].map(k=>(T.v[0].p[k]+T.v[1].p[k]+T.v[2].p[k])/3);T.v=T.v.map(v=>{const d=f(v.p,q);
      // derivadas hacia el interior del triángulo
      const g=[0,1,2].map(k=>{const s=q[k]>=v.p[k]?h:-h,w=v.p.slice();w[k]+=s;const e=f(w,q);return e.map((u,m)=>(u-d[m])/s);});
      if(d.every(e=>e===0)&&g.every(e=>e.every(u=>u===0)))return v;mx=Math.max(mx,Math.hypot(...d));
      const J=[1+g[0][0],g[1][0],g[2][0],g[0][1],1+g[1][1],g[2][1],g[0][2],g[1][2],1+g[2][2]],n=v.n; // normal nueva = cofactores(J)·n
      const a=[(J[4]*J[8]-J[5]*J[7])*n[0]+(J[5]*J[6]-J[3]*J[8])*n[1]+(J[3]*J[7]-J[4]*J[6])*n[2],(J[2]*J[7]-J[1]*J[8])*n[0]+(J[0]*J[8]-J[2]*J[6])*n[1]+(J[1]*J[6]-J[0]*J[7])*n[2],(J[1]*J[5]-J[2]*J[4])*n[0]+(J[2]*J[3]-J[0]*J[5])*n[1]+(J[0]*J[4]-J[1]*J[3])*n[2]],l=Math.hypot(...a)||1;
      return {p:v.p.map((c,k)=>c+d[k]),n:a.map(e=>e/l),u:v.u};});}
  console.log('  líneas marcadas en',id,': triángulos',tris.length,'desplazamiento máx mm',(mx*1000).toFixed(1));return tris;}
