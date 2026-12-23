
// ===== ESTILO "FACETAS" (DEV): un tramo de prueba, Bosque de pinos =====
// Suelo y camino de triángulos planos, cada uno con su tono; tierra con roderas y manchas, borde irregular, pinos por pisos y hierba grande.
// Sólo se ve: la altura, el ancho y los choques del tramo son los de siempre. El dibujo del camino nunca es más estrecho que el real.
const FAC={bosque:Object.assign({},AMB.bosque,{n:['Mañana en facetas','Faceted morning'],el:29,az:4,zen:'#4f93b8',hor:'#e4e6cc',fog:'#bccdb8',sun:[1.52,1.26,0.86],sky:[0.27,0.34,0.44],gnd:[0.24,0.24,0.18],band:[0.2,0.15,0.05],mist:[1.6,8,0.42],
  g1:'#7a9a34',g2:'#a3a83e',tonos:['#5f8a2c','#8aa636','#b0b04a','#74963a'],tierra:['#c08a52','#a8713e','#d0a064','#8a5a34'],mount:'#567c80',cloud:0.26,cl:'#fff4dc',cd:'#a9bcc4',
  grass:1.3,gn:3,gh:1.5,gc:'#b4c650',bush:['#557a2c','#6c8c34','#46692a'],lo:[-0.006,0.004,0.016],hi:[0.018,0.012,-0.012]})};
// La misma LUZ en los demás tramos: sol cálido siempre de lado, sombras frías, cielo claro y poca bruma. Suelo, camino, árboles, sierras y sonido
// son los de cada tramo: aquí sólo hay luz, cielo, niebla y color. El rumbo del sol es el que más de lado cae a lo largo de cada trazado.
const FAC_AZ={nieve:6,asfalto:6,desierto:-2,colinas:-150,riudecanyes:-150,finlandia:-82,portugal:-20,suecia:-116,montecarlo:84,vallserena:-144},_fl={};
const facLuz=id=>FAC[id]||_fl[id]||(_fl[id]=(()=>{const A=AMB[id],F=FAC.bosque,o=Object.assign({},A);for(const k of ['el','zen','hor','sun','sky','gnd','band','cloud','cl','cd','lo','hi'])o[k]=F[k];
  const k={nieve:0.72,suecia:0.72,montecarlo:0.84,desierto:0.8}[id]; // suelos muy claros: menos sol, para que no se quemen y se lea la textura
  if(k){o.sun=F.sun.map(v=>v*k);if(id!=='desierto'){o.sky=F.sky.map((v,i)=>v*[1.12,1.18,1.3][i]);o.gnd=[0.32,0.35,0.42];}}
  return Object.assign(o,{n:['Mañana clara','Clear morning'],az:FAC_AZ[id],fog:toHex(mix3(hex(F.fog),hex(A.fog),0.4)),mist:[A.mist[0],A.mist[1],Math.min(A.mist[2],F.mist[2])]});})());
const facH=(x,z,k)=>{const s=Math.sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return s-Math.floor(s);};
const facJit=(x,z)=>[facH(x,z,1)-0.5,facH(x,z,2)-0.5]; // depende sólo del punto: las baldosas vecinas encajan
function facTono(c,x,z,A){const h=facH(x,z,3),i=Math.floor(h*3.999),t=hex(A.tonos[i]),w=c[0]>0.8&&c[2]>0.8?0.04:0.42,k=0.9+0.2*facH(x,z,4);return c.map((v,j)=>(v+(t[j]-v)*w)*k);} // sobre nieve casi no se tiñe
function facCanvas(st){const r=mulberry32(st.seed+61);return canvasTex(128,128,(g,w,h)=>{g.fillStyle='#f2f2f2';g.fillRect(0,0,w,h);for(let i=0;i<70;i++){g.fillStyle=r()<0.5?'rgba(0,0,0,0.035)':'rgba(255,255,255,0.12)';g.beginPath();g.ellipse(r()*w,r()*h,3+r()*12,2+r()*6,r()*3,0,7);g.fill();}});}
// camino y arcén de un trozo del tramo: sustituye la malla lisa por una de facetas
function facRoad(W,s0,s1,road,A,groundCol,rp,rn,rc,ru,ri,sp,sn,sc,su,si){for(const a of [rp,rn,rc,ru,ri,sp,sn,sc,su,si])a.length=0;
  const T=W.trk,H=W.H,hw=W.hw,snow=!!W.deco.winter,D=snow?null:A.tierra.map(hex),cols=[-1,-0.72,-0.46,-0.2,0.06,0.32,0.58,0.8,1],NC=cols.length,STEP=3;
  const rowIx=[];for(let i=s0;i<s1;i+=STEP)rowIx.push(i);rowIx.push(s1);const last=rowIx.length-1;
  rowIx.forEach((i,r)=>{const a=T.as[i],cx=T.xs[i]*K,cz=T.ys[i]*K,rx=-Math.sin(a),rz=Math.cos(a),fx=Math.cos(a),fz=Math.sin(a),edge=r===0||r===last; // los cortes entre trozos no se mueven: así encajan
    const put=(P,N,C,U,o,al,y,col)=>{const x=cx+rx*o+fx*al,z=cz+rz*o+fz*al;P.push(x,H(x,z)+y,z);N.push(0,1,0);C.push(...col);U.push(x/6,z/6);};
    cols.forEach((q,c)=>{const h=facH(i,c,5),h2=facH(i,c,6),bd=c===0||c===NC-1,o=q*hw+(bd?0:(h-0.5)*hw*0.16),al=edge||bd?0:(h2-0.5)*1.1;
      const rut=Math.max(0,1-Math.abs(Math.abs(q)-0.42)/0.24),pat=0.5+0.5*Math.sin(i*0.031+Math.sin(i*0.012)*3+c*0.7),h3=facH(i,c,7);let col=road.map(v=>v*(0.92+0.16*h3));
      if(D){const t=D[Math.floor(facH(i,c,8)*2.999)];col=col.map((v,j)=>v+(t[j]-v)*0.5);col=col.map((v,j)=>v+(D[3][j]-v)*Math.min(0.75,rut*0.55+(pat>0.74?0.45:0)));}
      put(rp,rn,rc,ru,o,al,0.25,col);});
    if(r)for(let c=0;c<NC-1;c++){const b=(r-1)*NC+c,d=r*NC+c;if((r+c)%2)ri.push(b,b+1,d,b+1,d,d+1);else ri.push(b,d+1,d,d+1,b,b+1);}
    // arcén: tierra, talud oscuro y hierba, con el borde ondulado hacia fuera
    for(const s of [-1,1]){const w=edge?0.35:facH(i,s,9)*0.7,L=[[hw,0.25],[hw+0.3+w*0.6,0.2],[hw+0.95+w,0.07],[hw+2.6,-0.22]],k=s>0?1:0;
      L.forEach(([d,y],q)=>{const x=cx+rx*d*s,z=cz+rz*d*s,g=facTono(groundCol(x,z,H(x,z),[0,1,0]),x+q,z,A),e=D?D[facH(i,q+k*7,10)<0.5?1:3]:road.map(v=>v*0.95),col=q===0?road.map((v,j)=>(v+(e[j]-v)*0.5)):q===1?e.map(v=>v*0.86):q===2?(D?e.map((v,j)=>v*0.45+g[j]*0.45):g):g;
        put(sp,sn,sc,su,d*s,0,y,col.map(v=>v*(0.93+0.14*facH(i,q+k*5,11))));});}
    if(r){const b=(r-1)*8,d=r*8;for(const k of [0,4])for(let q=0;q<3;q++){const m=b+k+q,n=d+k+q;if((r+q)%2)si.push(m,m+1,n,m+1,n,n+1);else si.push(m,n+1,n,n+1,m,m+1);}}});}
// árboles y piedras con más forma; mismo radio de copa y de choque
const facIr=(g,m,r,k)=>{const o=new Map();for(let i=m;i<g.p.length;i+=3){const q=[0,1,2].map(j=>Math.round(g.p[i+j]*500)).join();let v=o.get(q);if(!v)o.set(q,v=[r()-0.5,r()-0.5,r()-0.5]);for(let j=0;j<3;j++)g.p[i+j]+=v[j]*k[j];}
  for(let i=m;i<g.p.length;i+=9){const P=g.p,u=[P[i+3]-P[i],P[i+4]-P[i+1],P[i+5]-P[i+2]],v=[P[i+6]-P[i],P[i+7]-P[i+1],P[i+8]-P[i+2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n)||1,s=n[0]*g.n[i]+n[1]*g.n[i+1]+n[2]*g.n[i+2]<0?-1:1;
    const t=0.86+r()*0.28;for(let q=0;q<9;q++){g.n[i+q]=n[q%3]/l*s;g.c[i+q]*=t;}}};
function facPino(v){const g=new Geo(),r=mulberry32(700+v),T=[['#2f6a34','#3c7a38'],['#3a7434','#4a853a'],['#2a6040','#357048']][v].map(hex);g.cyl(0.12,0.07,0,0.5,6,hex('#7a4a2c'));const N=5;
  for(let k=0;k<N;k++){const t=k/(N-1),m=g.mark(),y=0.17+t*0.62,R=(1-t*0.72)*(k%2?0.94:1),h=0.3-0.07*t;g.cyl(R,0,y,Math.min(1.03,y+h),7,T[k%2],T[0].map(q=>q*0.72));facIr(g,m,r,[0.2*R,0.035,0.2*R]);}return g;}
function facHoja(v){const g=new Geo(),r=mulberry32(740+v),T=[['#5f9236','#74a540'],['#6f9a34','#8cae44'],['#4f8438','#669640']][v].map(hex),br=hex('#7d5434');g.cyl(0.15,0.09,0,0.55,6,br);g.beam([0,0.36,0],[0.6,0.6,0.25],0.1,0.012,br);g.beam([0,0.4,0],[-0.55,0.62,-0.3],0.1,0.012,br);
  [[0,0.78,0,1.2,0.19],[0.78,0.66,0.3,0.92,0.13],[-0.6,0.67,-0.6,0.95,0.13],[-0.25,0.64,0.8,0.88,0.12]].forEach(([x,y,z,R,h],i)=>{const m=g.mark();g.ico(1,T[i%2]);g.xform(m,(q,n)=>n?[q[0]/R,q[1]/h,q[2]/R]:[q[0]*R+x,q[1]*h+y,q[2]*R+z]);facIr(g,m,r,[0.34,0.045,0.34]);});return g;}
function facRoca(v){const g=new Geo(),r=mulberry32(780+v);g.ico(1,[1,1,1]);facIr(g,0,r,[0.5,0.4,0.5]);return g;}
function facGeo(key,x,z){if(key==='pine')return ['pineF',()=>facPino(1)];if(key.startsWith('tree_summer'))return ['tree_F',()=>facHoja(0)];if(key==='rock'||key==='bush'||key==='x_mata')return [key+'F',()=>facRoca(1)];return null;}
