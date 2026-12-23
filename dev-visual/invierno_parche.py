# Invierno con el estilo nuevo (usa r() y s de proto.py; va después de movil_parche.py)
# ---------- pinos nevados: mismas ramas, con la nieve en las puntas y arriba ----------
r("function geoPine2(vr,lo){const g=new Geo(),A=5,rnd=mulberry32(300+vr),tip=hex(['#93a868','#8aa25e','#9caa6c'][vr]),bark=hex('#5d4937');",
  "function geoPine2(vr,lo,nv){const g=new Geo(),A=5,rnd=mulberry32(300+vr),tip=hex((nv?['#5f7a58','#587252','#67805c']:['#93a868','#8aa25e','#9caa6c'])[vr]),bark=hex(nv?'#4d4036':'#5d4937'),NV=[1.5,1.54,1.6],mez=(a,b,t)=>a.map((v,k)=>v+(b[k]-v)*t);")
r("const in_=escC(tip,0.46+0.12*t),out=escC(tip,0.86+rnd()*0.22);","let in_=escC(tip,0.46+0.12*t),out=escC(tip,0.86+rnd()*0.22);if(nv){const q1=0.35+rnd()*0.6;in_=mez(in_,NV,0.10+0.25*t);out=mez(out,NV,Math.min(1,q1+0.15*t));}")
r("0,[0.3,A,0.2],escC(tip,0.6),tip);\n  return g;}","0,[0.3,A,0.2],escC(tip,0.6),nv?NV:tip);\n  return g;}")
r("add(sn?'snowpine':'pine'+Math.floor(v*2.999),lo=>sn?geoPine(sn):geoPine2(Math.floor(v*2.999),lo),x,z,yaw,R*(sn?1:1.15),h*(sn?1:1.2),R*(sn?1:1.15),","add((sn?'snowpine':'pine')+Math.floor(v*2.999),lo=>geoPine2(Math.floor(v*2.999),lo,sn),x,z,yaw,R*1.15,h*1.2,R*1.15,")
r("const FOL=new Set(['pine0',","const FOL=new Set(['snowpine0','snowpine1','snowpine2','pine0',")
r("const SWAYK={pine:0.18,snowpine:0.15,","const SWAYK={pine:0.18,snowpine0:0.12,snowpine1:0.12,snowpine2:0.12,")
# ---------- árboles sin hojas: ramas que se dividen y ramitas finas ----------
r("&&!k.endsWith('bare0')&&!k.endsWith('bare1')&&!k.endsWith('bare2'))","   )".replace(' ',''))
r("lo=>sty==='bare'?geoTree(sty,vr):geoTree2(sty,vr,lo)","lo=>sty==='bare'?geoPelado(vr,lo,0,dc.winter):geoTree2(sty,vr,lo)")
r("lo=>sty==='bare'?geoBirch(sty,vr):geoBirch2(sty,vr,lo)","lo=>sty==='bare'?geoPelado(vr,lo,1,dc.winter):geoBirch2(sty,vr,lo)")
r("function geoBush2(lo){","""function geoPelado(vr,lo,abedul,nieve){const g=new Geo(),A=5,rnd=mulberry32(1500+vr*7+abedul*50),bark=hex(abedul?'#dcd8cf':['#5d5046','#66584b','#54483f'][vr]),fina=hex(abedul?'#7d6d64':'#6a5a4d'),NV=[1.35,1.38,1.44];
  // x y z en radios de copa, y de 0 a 1 en altura; los cálculos de dirección van en metros relativos (y por A)
  const alto=abedul?0.92:0.62,punta=[(rnd()-0.5)*0.2,alto,(rnd()-0.5)*0.2];g.beam([0,0,0],[punta[0]*0.5,alto*0.55,punta[2]*0.5],abedul?0.17:0.27,abedul?0.11:0.17,bark);g.beam([punta[0]*0.5,alto*0.55,punta[2]*0.5],punta,abedul?0.11:0.17,0.03,bark);
  if(abedul&&!lo){const dk=hex('#3a3734');for(let k=0;k<9;k++){const y=0.04+rnd()*0.45,a=rnd()*6.28,m=g.mark();g.box(-0.035,0.035,y,y+0.004+rnd()*0.012,0.07,0.095,dk);g.xform(m,rotY(a));}}
  const ramita=(p,d,l)=>{const h=Math.hypot(d[0],d[2])||1,ox=-d[2]/h,oz=d[0]/h,w=l*0.62,q=[p[0]+d[0]*l,p[1]+d[1]*l/A,p[2]+d[2]*l],n=[d[0]*0.4,A*0.8,d[2]*0.4],mz=0.2+rnd()*0.3,cb=fina,ct=nieve?fina.map((v,k)=>v+(NV[k]-v)*mz):fina;
    card(g,[p[0]-ox*w*0.7,p[1],p[2]-oz*w*0.7],[p[0]+ox*w*0.7,p[1],p[2]+oz*w*0.7],[q[0]+ox*w,q[1],q[2]+oz*w],[q[0]-ox*w,q[1],q[2]-oz*w],4+(rnd()<0.5?1:0),n,cb,ct);
    if(!lo){const u=w*0.9/A;card(g,[p[0],p[1]-u*0.7,p[2]],[p[0],p[1]+u*0.7,p[2]],[q[0],q[1]+u,q[2]],[q[0],q[1]-u,q[2]],4+(rnd()<0.5?1:0),n,cb,ct);}};
  const NR=lo?7:abedul?13:10;for(let k=0;k<NR;k++){const t=k/(NR-1),y0=(abedul?0.28:0.2)+(alto-(abedul?0.3:0.22))*t,a=k*2.4+rnd()*0.7,L=(abedul?0.95:1.75)*(1-0.55*t)*(0.8+rnd()*0.4),up=(abedul?1.1:0.55)+0.75*t+rnd()*0.25,d=[Math.cos(a),up,Math.sin(a)],b=[punta[0]*y0/alto,y0,punta[2]*y0/alto],m=[b[0]+d[0]*L*0.5,b[1]+d[1]*L*0.42/A,b[2]+d[2]*L*0.5],e=[b[0]+d[0]*L*0.95+(rnd()-0.5)*0.2,b[1]+d[1]*L*1.05/A,b[2]+d[2]*L*0.95+(rnd()-0.5)*0.2],w=(abedul?0.055:0.1)*(1-0.4*t);
    g.beam(b,m,w,w*0.6,abedul?fina:bark);g.beam(m,e,w*0.6,0.012,fina);
    const hijos=lo?1:3;for(let q=0;q<hijos;q++){const s=0.45+0.5*(q+rnd())/hijos,p=[b[0]+(e[0]-b[0])*s,b[1]+(e[1]-b[1])*s,b[2]+(e[2]-b[2])*s],aa=a+(q%2?1:-1)*(0.6+rnd()*0.6),dd=[Math.cos(aa),up*0.8+0.3,Math.sin(aa)],l=L*(lo?0.75:0.52);
      if(!lo)g.beam(p,[p[0]+dd[0]*l*0.45,p[1]+dd[1]*l*0.45/A,p[2]+dd[2]*l*0.45],w*0.4,0.008,fina);ramita(p,dd,l);}
    ramita(e,[d[0]*0.8,up+0.3,d[2]*0.8],L*0.5);}
  return g;}
// ventisquero: loma suave que muere a ras de suelo
function geoDuna(){const g=new Geo(),rnd=mulberry32(61),f=[rnd()*6,rnd()*6,rnd()*6],NA=18,NR=5,Y=(q,a)=>{const k=Math.pow(1-Math.pow(q,2.4),1.7);return -0.12+1.05*k*(0.9+0.1*q*Math.sin(a*2+f[0])*2)+0.06*k*q*Math.sin(a*5+f[1]);},P=(j,i)=>{const q=j/NR,a=i/NA*6.28319,rr=q*(1+0.12*Math.sin(a*3+f[2]));return [Math.cos(a)*rr,Y(q,a),Math.sin(a)*rr];};
  for(let j=0;j<NR;j++)for(let i=0;i<NA;i++){const a=P(j,i),b=P(j,i+1),c=P(j+1,i+1),d=P(j+1,i);g.quad(a,b,c,d,[1,1,1],[0,-2,0]);}suaviza(g,0.2);return g;}
function geoBush2(lo){""")
# montículos: la forma nueva, y ninguno en paredes (antes quedaban como losas flotando en Montecarlo)
assert s.count("add('mound',geoIco,")==4
s=s.replace("add('mound',geoIco,","monton(")
r("  const cdI=st.cd?cdItemFn(","  const monton=(x,z,yaw,sx,sy,sz,col,yo)=>{if(terrainNormal(H,x,z,2)[1]<0.9)return;add('mound',geoDuna,x,z,yaw,sx*1.25,sy,sz*1.25,col,yo);};\n  const cdI=st.cd?cdItemFn(")
# ---------- sierra nevada ----------
r("function geoSierra(seed,mc){","function geoSierra(seed,mc,nv){const kh=nv?nv.h:1;")
r("(20+s*125)*(0.55+0.75*n2(x*0.0023+7,z*0.0023));};","(20+s*125)*(0.55+0.75*n2(x*0.0023+7,z*0.0023))*kh;};")
r("Q.push({p:[x,y,z],n,c:[0,1,2].map(q=>(bo[q]+(rk[q]-bo[q])*ro)*k)});}","if(nv){const mn=n2(x*0.035+3,z*0.035)*0.5+n2(x*0.11,z*0.11)*0.5,nie=Math.min(1,Math.max(0,(n[1]-nv.c)*5+(mn-0.5)*1.5+y*nv.y)),W0=[0.93,0.95,0.99],R0=nv.b;Q.push({p:[x,y,z],n,c:[0,1,2].map(q=>(R0[q]+(W0[q]-R0[q])*nie)*k)});}\n    else Q.push({p:[x,y,z],n,c:[0,1,2].map(q=>(bo[q]+(rk[q]-bo[q])*ro)*k)});}")
r("W.mount=GL.instOf(geoHill());GL.setInst(W.mount,new Float32Array(md),46);}}","W.mount=GL.instOf(geoHill());GL.setInst(W.mount,new Float32Array(md),46);}}\n  if(dc.winter){const N0={nieve:{h:1,c:0.80,y:0.0010,b:[0.42,0.46,0.52]},montecarlo:{h:1.35,c:0.76,y:0.0008,b:[0.40,0.42,0.46]},suecia:{h:0.34,c:0.93,y:-0.004,b:[0.27,0.34,0.31]}}[st.id]||{h:0.85,c:0.84,y:0.0010,b:[0.38,0.43,0.45]};GL.free(W.mount);W.mount=GL.instOf(geoSierra(st.seed,mc,N0));GL.setInst(W.mount,new Float32Array([0,0,0,0,1,1,1,1,1,1]),1);}")
# ---------- bancos de nieve (Suecia): perfil suave, irregular y con la textura de la nieve ----------
i=s.index("        const prof7=[["); j=s.index("      else if(k===6)continue;",i)
s=s[:i]+"""        const gb=(bancos[Math.floor(xa/CELLS)+':'+Math.floor(za/CELLS)]||(bancos[Math.floor(xa/CELLS)+':'+Math.floor(za/CELLS)]={g:new Geo(),cx:(Math.floor(xa/CELLS)+0.5)*CELLS,cz:(Math.floor(za/CELLS)+0.5)*CELLS})).g;
        const PF=[[-0.25,-0.14],[0.02,0.2],[0.3,0.56],[0.62,0.86],[1.0,1.0],[1.45,0.82],[1.95,0.42],[2.6,-0.3]],bul=(m,q)=>1+(q>0&&q<7?0.10*Math.sin(m*0.23+q*1.7+sd*3)+0.08*Math.sin(m*0.61+q*2.9)+0.05*Math.sin(m*1.37+q):0);
        const pt=(m,q)=>{const [d,h]=PF[q],[x,z]=sideP(m,sd,off+d),[x0,z0]=sideP(m,sd,off),lk=H.LK?Math.max(H.LK(x0,z0),0):0,y0=H(x0,z0)+prof.lift(off),b=(1.2+0.35*Math.sin(m*0.011+sd*2)+0.14*Math.sin(m*0.07+sd))*(1-0.5*lk);let y=y0+h*b*bul(m,q);if(q===7)y=Math.min(y,H(x,z)-0.05);return [x,y,z];};
        for(let q=0;q<7;q++){const c=q<1?[0.86,0.88,0.92]:q<2?[0.93,0.95,0.98]:[1,1.01,1.03],A0=pt(i,q),B0=pt(i+2,q),C0=pt(i+2,q+1),D0=pt(i,q+1),n0=gb.p.length/3;gb.quad(A0,B0,C0,D0,c,[xr,ya-1.5,zr]);
          for(let v=n0;v<gb.p.length/3;v++){if(gb.n[v*3+1]<0)for(let e=0;e<3;e++)gb.n[v*3+e]*=-1;gb.u[v*2]=(gb.p[v*3]+gb.p[v*3+1])/3.2;gb.u[v*2+1]=(gb.p[v*3+2]+gb.p[v*3+1])/3.2;}}}
"""+s[j:]
r("  const kind=decor.kind;\n  for(const sd of [0,1]){","  const kind=decor.kind,bancos={};\n  for(const sd of [0,1]){")
r("  W.statics=[];W.nightLights=[];","  W.statics=[];W.nightLights=[];\n  for(const k in bancos){const C=bancos[k];suaviza(C.g,-0.2);const m=GL.fromGeo(C.g);m.cx=C.cx;m.cz=C.cz;m.rad=CELLS*0.71+10;m.nie=true;W.statics.push(m);}")
r("if(W.statics){for(const m of W.statics)if(vis(m.cx,m.cz,m.rad))GL.draw(m);if(E.stars","if(W.statics){for(const m of W.statics)if(!m.nie&&vis(m.cx,m.cz,m.rad))GL.draw(m);\n    gl.uniform1f(u.uUseTex,1);gl.uniform1f(u.uDet,2);gl.bindTexture(gl.TEXTURE_2D,W.groundTex);for(const m of W.statics)if(m.nie&&vis(m.cx,m.cz,m.rad))GL.draw(m);gl.uniform1f(u.uUseTex,0);gl.uniform1f(u.uDet,0);if(E.stars")
# ---------- asfalto nevado: roderas con borde de nieve derretida, sin cuadritos ----------
i=s.index("function paintSnowTarmac(g,w,h,rnd){"); j=s.index("// Nieve compacta (Suecia)",i)
s=s[:i]+"""function paintSnowTarmac(g,w,h,rnd){
  g.fillStyle='#e4e9ef';g.fillRect(0,0,w,h);
  const disco=(x,y,rx,ry,c)=>{g.fillStyle=c;for(const o of [0,-h,h]){if(y+o<-ry*2||y+o>h+ry*2)continue;g.beginPath();g.ellipse(x,y+o,rx,ry,0,0,7);g.fill();}};
  for(let i=0;i<1500;i++)disco(rnd()*w,rnd()*h,1+rnd()*3.5,1+rnd()*5,rnd()<0.55?'rgba(255,255,255,0.5)':'rgba(160,176,198,0.18)');
  const T=Math.PI*2/h,X=(cx,y)=>cx+Math.sin(y*T*2+cx*7)*0.012+Math.sin(y*T*5+cx*3)*0.006,AN=(cx,y,s)=>0.074+Math.sin(y*T*3+cx*11)*0.012+Math.sin(y*T*13+s*2+cx*5)*0.005+Math.sin(y*T*29+s*4)*0.003;
  const banda=(cx,e,c)=>{g.fillStyle=c;g.beginPath();for(let y=-4;y<=h+4;y+=2)g.lineTo((X(cx,y)-AN(cx,y,1)-e)*w,y);for(let y=h+4;y>=-4;y-=2)g.lineTo((X(cx,y)+AN(cx,y,2)+e)*w,y);g.fill();};
  for(const cx of [0.28,0.72]){for(const [e,c] of [[0.05,'rgba(196,204,214,0.35)'],[0.034,'rgba(168,176,186,0.4)'],[0.02,'rgba(128,134,142,0.5)'],[0.009,'rgba(92,97,105,0.7)'],[0,'#3d424a']])banda(cx,e,c);
    for(let i=0;i<260;i++){const y=rnd()*h,s=rnd()<0.5?-1:1,x=(X(cx,y)+s*(AN(cx,y,1)+(rnd()-0.6)*0.035))*w;disco(x,y,0.8+rnd()*3,1.5+rnd()*7,rnd()<0.45?'rgba(70,75,83,0.55)':'rgba(226,232,239,0.6)');}
    for(let i=0;i<700;i++){const y=rnd()*h;g.fillStyle=rnd()<0.5?'rgba(255,255,255,0.09)':'rgba(0,0,0,0.16)';g.fillRect((X(cx,y)+(rnd()-0.5)*0.13)*w,y,1.2,1.2);}}
  for(let i=0;i<12;i++)disco((0.44+rnd()*0.12)*w,rnd()*h,3+rnd()*7,10+rnd()*30,'rgba(110,117,128,0.16)');
}
"""+s[j:]
r("    if(style==='snowtarmac')paintSnowTarmac(g,w,h,rnd);","    if(style==='snowtarmac'){paintSnowTarmac(g,w,h,rnd);}")
# hierba seca que asoma en la nieve
r("  if(!dc.winter&&!st.cd&&st.deco!=='cactus')hierba(W,trk,H,hw,st,groundCol);","  if(!st.cd&&st.deco!=='cactus')hierba(W,trk,H,hw,st,groundCol,dc.winter);")
r("function hierba(W,trk,H,hw,st,gc){","function hierba(W,trk,H,hw,st,gc,nv){")
r("    if(rnd()>0.55+0.5*mt||!libre(x,z,i))continue;","    if(rnd()>(nv?0.22*mt*mt:0.55+0.5*mt)||!libre(x,z,i))continue;")
r("(cells[ck]||(cells[ck]=[])).push(x,y-0.02,z,","if(nv){const q=0.75+rnd()*0.35;(cells[ck]||(cells[ck]=[])).push(x,y-0.04,z,rnd()*6.28,h*1.5,h*0.9,h*1.5,0.52*q,0.47*q,0.40*q);continue;}\n    (cells[ck]||(cells[ck]=[])).push(x,y-0.02,z,")

# ---------- tercera fila del atlas de follaje: ramitas sin hojas ----------
r("const u0=(cell%2)*0.5+0.004,u1=u0+0.492,v0=(cell>>1)*0.5+0.004,v1=v0+0.492,","const u0=(cell%2)*0.5+0.004,u1=u0+0.492,v0=((cell>>1)*0.5+0.004)*2/3,v1=v0+0.492*2/3,")
r("  const cv=canvasTex(1024,1024,(g)=>{\n    const gris","  const cv=canvasTex(1024,1536,(g)=>{\n    const gris")
r("    g.clearRect(0,0,28,28);g.fillStyle='#fff';g.fillRect(0,0,24,24);","""    for(const ox of [0,C]){g.save();g.beginPath();g.rect(ox+4,2*C+4,C-8,C-4);g.clip();g.lineCap='round';
      const palo=(x,y,a,l,w,n)=>{let px=x,py=y,b=a;const K1=6;for(let k=0;k<K1;k++){b+=(rnd()-0.5)*0.22;const qx=px+Math.cos(b)*l/K1,qy=py+Math.sin(b)*l/K1;g.strokeStyle=gris(0.55,1);g.lineWidth=Math.max(2.6,w*(1-k/K1*0.6));g.beginPath();g.moveTo(px,py);g.lineTo(qx,qy);g.stroke();px=qx;py=qy;
          if(n>0&&(k>0||n<3))for(const sg of (n>2?[-1,1]:[rnd()<0.5?-1:1]))if(rnd()<0.85)palo(px,py,b+sg*(0.5+rnd()*0.45),l*(0.36+rnd()*0.2)*(1-k/K1*0.35),w*0.55,n-1);}};
      palo(ox+C/2,3*C,-Math.PI/2,C*0.86,9,3);palo(ox+C/2,3*C,-Math.PI/2-0.42,C*0.62,6,2);palo(ox+C/2,3*C,-Math.PI/2+0.42,C*0.62,6,2);g.restore();}
    g.clearRect(0,0,28,28);g.fillStyle='#fff';g.fillRect(0,0,24,24);""")

# sin tonos raros en los bordes finos del follaje (poca opacidad = color poco fiable)
r("tx.rgb/=max(tx.a,0.05);","tx.rgb/=max(tx.a,0.05);tx.rgb=mix(vec3(dot(tx.rgb,vec3(0.3333))),tx.rgb,smoothstep(0.25,0.7,tx.a));")
# horquillas: la franja de terreno de una pasada no se monta sobre el asfalto de la otra (sólo dibujo; la física usa H)
r("h=Math.min(h,H.nat(x,z)); // puente: fuera del tablero, el cauce","h=Math.min(h,H.nat(x,z)); // puente: fuera del tablero, el cauce\n        if(vg&&q>1){const R=H.road(x,z);if(R&&R[1]<hw+6&&Math.abs(R[2]-i)>40)h-=1.8;}")
