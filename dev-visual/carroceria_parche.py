# Carrocerías nuevas: cada coche con su planta, perfil, faros y parrilla (usa r() y s de proto.py; va después de coche/cabina)
i=s.index("  // ===== casco por secciones ====="); j=s.index("  // ===== interior (vista de cabina)",i)
s=s[:i]+"""  const wr=D.wr,tw=D.tw,wz=D.wz;
  const {lights,Fz}=carroceria(b,L,D,C,model,{body,s1,s2,dark,glass,black,carbon,white,roof,skirt});
"""+s[j:]
i=s.index("  const C=D.cab,secs=D.secs.map("); j=s.index("  const box=(x0,x1,y0,y1,z0,z1,c)",i)
s=s[:i]+"  const C=D.cab,xF=D.F.plan[D.F.plan.length-1][0],xB=D.F.plan[0][0];\n"+s[j:]
r("  calcaUV(b,[[casco0,cascoA,0],[cascoA,casco1,1],[casco1,casco2,2]],xB,xF);suaviza(b,0.62);","  suaviza(b,0.7);")
r("tex:calcaTex(L,D,C,model,xB,xF)","tex:calcaTex(L,D,C,model,Fz)")
# definiciones
i=s.index("const CAR_DEF={"); j=s.index("// letras de 5x7 puntos",i)
s=s[:i]+"""// Medidas en metros, +x hacia delante. plan: contorno visto desde arriba, de la zaga al morro (media planta); top/bot: borde superior e inferior de la carrocería;
// capo: altura del capó en el centro; cab: cabina (xa base del parabrisas, xt/xr techo, xh base del portón, bp pilar B, xc fin de la ventanilla trasera)
const CAR_DEF={
 r2:{wr:0.335,tw:0.112,wz:0.80,wx:[1.29,-1.29],rim:'#ffffff',spokes:15,skirt:'#17191d',arch:0.375,
  F:{plan:[[-2.0,0],[-1.995,0.34],[-1.97,0.60],[-1.88,0.775],[-1.66,0.835],[-1.2,0.845],[-0.4,0.84],[0.5,0.84],[1.2,0.845],[1.62,0.83],[1.88,0.765],[2.01,0.62],[2.07,0.36],[2.085,0]],
   top:[[-2,1.015],[-1.3,1.0],[-0.3,0.965],[0.7,0.93],[1.2,0.893],[1.6,0.848],[1.9,0.80],[2.1,0.775]],bot:[[-2,0.25],[-1.6,0.2],[-0.9,0.155],[0.9,0.155],[1.6,0.155],[2.1,0.145]],
   capo:[[0.6,0.995],[1.0,0.972],[1.4,0.935],[1.75,0.877],[2.0,0.79]],fl:0.075,
   lado:[[0,0.075],[0.12,0.012],[0.28,0.02],[0.46,0.03],[0.60,0.014],[0.65,0],[0.70,0.006],[0.86,0.045],[1,0.105]],fr:[[0,0.055],[0.12,0.004],[0.5,0.012],[0.62,0.028],[0.86,0.05],[1,0.115]],rr:[[0,0.07],[0.2,0.0],[0.46,0.0],[0.52,0.03],[0.84,0.055],[1,0.105]]},
  cab:{xa:0.80,yb:0.93,xt:0.10,yr:1.385,wt:0.565,xr:-1.36,yr2:1.34,wr2:0.555,xh:-1.81,yh:1.0,bp:-0.36,xc:-1.10,gf:0.72}},
 r1:{wr:0.34,tw:0.12,wz:0.835,wx:[1.33,-1.32],rim:'#e9c45a',spokes:12,skirt:'#15171b',arch:0.385,
  F:{plan:[[-1.99,0],[-1.985,0.36],[-1.955,0.64],[-1.87,0.81],[-1.66,0.862],[-1.2,0.868],[-0.4,0.855],[0.5,0.855],[1.2,0.868],[1.64,0.858],[1.92,0.79],[2.05,0.64],[2.115,0.38],[2.135,0]],
   top:[[-2,1.01],[-1.3,0.995],[-0.3,0.955],[0.7,0.918],[1.2,0.876],[1.6,0.826],[1.9,0.775],[2.15,0.745]],bot:[[-2,0.23],[-1.6,0.185],[-0.9,0.145],[0.9,0.145],[1.6,0.14],[2.15,0.125]],
   capo:[[0.6,0.985],[1.0,0.96],[1.4,0.915],[1.75,0.85],[2.05,0.762]],fl:0.125,
   lado:[[0,0.08],[0.12,0.02],[0.28,0.028],[0.46,0.036],[0.60,0.016],[0.65,0],[0.70,0.006],[0.86,0.05],[1,0.12]],fr:[[0,0.05],[0.10,0.0],[0.42,0.01],[0.60,0.03],[0.86,0.06],[1,0.13]],rr:[[0,0.07],[0.2,0.0],[0.46,0.0],[0.52,0.035],[0.84,0.06],[1,0.11]]},
  cab:{xa:0.84,yb:0.92,xt:0.10,yr:1.352,wt:0.575,xr:-1.34,yr2:1.31,wr2:0.56,xh:-1.83,yh:0.99,bp:-0.36,xc:-1.08,gf:0.70}},
 lino:{wr:0.32,tw:0.106,wz:0.755,wx:[1.22,-1.23],rim:'#ffffff',spokes:8,skirt:null,arch:0.36,
  F:{plan:[[-1.88,0],[-1.872,0.33],[-1.84,0.57],[-1.74,0.73],[-1.5,0.79],[-1.1,0.80],[-0.4,0.80],[0.5,0.80],[1.1,0.80],[1.5,0.778],[1.77,0.69],[1.91,0.53],[1.985,0.29],[2.005,0]],
   top:[[-1.9,1.0],[-1.2,0.985],[-0.3,0.945],[0.7,0.912],[1.1,0.878],[1.5,0.805],[1.8,0.725],[2.02,0.68]],bot:[[-1.9,0.25],[-1.5,0.2],[-0.9,0.16],[0.9,0.16],[1.5,0.16],[2.05,0.15]],
   capo:[[0.6,0.98],[1.0,0.952],[1.35,0.90],[1.65,0.82],[1.9,0.715]],fl:0.085,
   lado:[[0,0.07],[0.14,0.008],[0.30,0.014],[0.48,0.024],[0.62,0.008],[0.67,0],[0.74,0.012],[0.88,0.05],[1,0.11]],fr:[[0,0.05],[0.14,0.0],[0.42,0.008],[0.56,0.03],[0.80,0.085],[1,0.17]],rr:[[0,0.06],[0.22,0.0],[0.46,0.0],[0.52,0.025],[0.84,0.06],[1,0.12]]},
  cab:{xa:0.80,yb:0.93,xt:0.14,yr:1.36,wt:0.535,xr:-1.18,yr2:1.32,wr2:0.525,xh:-1.71,yh:0.985,bp:-0.52,xc:-1.22,gf:0.74}}
};
// curva suave por puntos ordenados en x
function cur(P,x){const n=P.length;if(x<=P[0][0])return P[0][1];if(x>=P[n-1][0])return P[n-1][1];let i=0;while(x>P[i+1][0])i++;const [x0,y0]=P[i],[x1,y1]=P[i+1],h=x1-x0,t=(x-x0)/h,m0=i?(y1-P[i-1][1])/(x1-P[i-1][0]):(y1-y0)/h,m1=i<n-2?(P[i+2][1]-y0)/(P[i+2][0]-x0):(y1-y0)/h,t2=t*t,t3=t2*t;
  return (2*t3-3*t2+1)*y0+(t3-2*t2+t)*h*m0+(3*t2-2*t3)*y1+(t3-t2)*h*m1;}
// contorno en planta recorrido por longitud: s=0 en el centro de la zaga y S en el centro del morro
function contorno(P){const Q=[],n=P.length,q=i=>i<0?[P[0][0]+(P[0][0]-P[1][0])*0,-P[1][1]]:i>=n?[P[n-1][0],-P[n-2][1]]:P[i];
  for(let i=0;i<n-1;i++)for(let k=0;k<24;k++){const t=k/24,a=q(i-1),b=q(i),c=q(i+1),d=q(i+2),f=j=>0.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t);Q.push([f(0),Math.max(0,f(1))]);}
  Q.push(P[n-1].slice());const A=[0];for(let i=1;i<Q.length;i++)A.push(A[i-1]+Math.hypot(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1]));const S_=A[A.length-1];
  const at=s=>{s=clamp(s,0,S_);let a=0,b=A.length-1;while(b-a>1){const m=(a+b)>>1;if(A[m]<=s)a=m;else b=m;}const t=(s-A[a])/Math.max(1e-9,A[b]-A[a]),g=i=>{const u=Q[Math.max(0,i-2)],v=Q[Math.min(Q.length-1,i+2)],dx=v[0]-u[0],dz=v[1]-u[1],l=Math.hypot(dx,dz)||1;return [dz/l,-dx/l];};
    const n0=g(a),n1=g(b);let nx=-(n0[0]+(n1[0]-n0[0])*t),nz=-(n0[1]+(n1[1]-n0[1])*t);if(s<1e-6){nx=-1;nz=0;}if(s>S_-1e-6){nx=1;nz=0;}const l=Math.hypot(nx,nz)||1;return {x:Q[a][0]+(Q[b][0]-Q[a][0])*t,z:Q[a][1]+(Q[b][1]-Q[a][1])*t,nx:nx/l,nz:nz/l};};
  const de=x=>{let a=0,b=S_;for(let k=0;k<26;k++){const m=(a+b)/2;if(at(m).x<x)a=m;else b=m;}return (a+b)/2;};
  return {S:S_,at,de};}
// textura: costado entero desenrollado (dos filas), vista superior, ventanillas y piezas de la cabina
const CT={W:4096,H:2048,mx:2052,k:740,y1:1.02,h:636,tk:352,tx0:-2.02,tz0:-0.95,ty:1290,gk:425,gx:1470,gy:1290,gh:236,gx0:-1.98,gy1:1.44,rx:2984,ry:1562};
function carroceria(b,L,D,C,model,Q){const {body,s1,s2,glass,black,carbon,white,roof,skirt,dark}=Q,F=D.F,T=CT,CO=contorno(F.plan),S_=CO.S,mix=(p,q,t)=>p+(q-p)*t,ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);},wx=D.wx,Ra=D.arch,wr=D.wr;
  const UV=(sg,s,y)=>[(sg>0?s:S_-s)*T.k/T.W,((sg>0?0:T.h+4)+(T.y1-y)*T.k)/T.H],UT=(x,z)=>[(x-T.tx0)*T.tk/T.W,(T.ty+(z-T.tz0)*T.tk)/T.H],UG=(sg,x,y)=>[(T.gx+(sg>0?x-T.gx0:0.93-x)*T.gk)/T.W,(T.gy+(sg>0?0:T.gh+6)+(T.gy1-y)*T.gk)/T.H];
  // ensanche de las aletas: nace del arco y se funde con la puerta y el hombro
  const flare=(x,y)=>{let f=0;for(const w of wx){const dx=Math.abs(x-w),e=model==='r1'?ss(0.585,0.455,dx)*ss(0.885,0.795,y):ss(0.60,0.36,dx)*ss(0.90,0.70,y);f=Math.max(f,e);}return f*F.fl;};
  // hundidos del frontal (parrilla y tomas), en metros: vx desde el centro
  const hund=(vx,y)=>{let h=0;for(const [a,c,y0,y1,d] of HUNDE[model])h=Math.max(h,d*ss(a-0.03,a+0.02,vx)*ss(c+0.03,c-0.02,vx)*ss(y0-0.025,y0+0.02,y)*ss(y1+0.025,y1-0.02,y));return h;};
  const punto=(s,t)=>{const a=CO.at(s),y0=cur(F.bot,a.x),y1=cur(F.top,a.x),y=mix(y0,y1,t),wF=Math.max(0,a.nx),wR=Math.max(0,-a.nx),wS=Math.max(0,1-wF*wF-wR*wR);
    const L_=P=>{let k=0;while(k<P.length-2&&t>P[k+1][0])k++;return mix(P[k][1],P[k+1][1],(t-P[k][0])/(P[k+1][0]-P[k][0]));};
    let e=wS*L_(F.lado)+wF*L_(F.fr)+wR*L_(F.rr);
    if(wF>0.15)e+=hund(S_-s,y)*Math.min(1,wF*1.6);const f=flare(a.x,y)*Math.min(1,a.nz*1.3);return [a.x-a.nx*(e-f),y,Math.max(0,a.z-a.nz*(e-f))];};
  const zAt=(x,y)=>{const s=CO.de(x),y0=cur(F.bot,x),y1=cur(F.top,x);return punto(s,clamp((y-y0)/(y1-y0),0,1))[2];};
  // ---- costado desenrollado
  const EST=[];{const d=[[0,0.95,0.055],[0.95,S_-1.25,0.062],[S_-1.25,S_,0.030]];for(const [a,c,h] of d){const n=Math.round((c-a)/h);for(let k=0;k<n;k++)EST.push(a+(c-a)*k/n);}EST.push(S_);}
  const NV=22,G=EST.map(s=>{const col=[];for(let j=0;j<=NV;j++){const p=punto(s,j/NV);let ins=false;let ss_=s;if(CO.at(s).nz>0.55)for(const w of wx){const dx=p[0]-w,dy=p[1]-wr,d=Math.hypot(dx,dy);if(d<Ra){ins=true;const q=Ra/Math.max(d,1e-4);p[0]=w+dx*q;p[1]=Math.max(wr-Ra*0.35,wr+dy*q);p[2]=zAt(p[0],Math.max(p[1],cur(F.bot,p[0])));ss_=CO.de(p[0]);}}col.push({p,ins,s:ss_});}return col;});
  for(const sg of [1,-1])for(let i=0;i<G.length-1;i++)for(let j=0;j<NV;j++){const q=[G[i][j],G[i+1][j],G[i+1][j+1],G[i][j+1]];if(q.every(v=>v.ins))continue;const P=q.map(v=>[v.p[0],v.p[1],v.p[2]*sg]);
    b.quad(P[0],P[1],P[2],P[3],body,[clamp((P[0][0]+P[1][0])/2,-1.4,1.4),0.55,0],q.flatMap(v=>UV(sg,v.s,v.p[1])));}
  // ---- arcos: labio, paso de rueda y fondo
  for(const sg of [1,-1])for(const w of wx){const N=26,A=k=>-0.42+(Math.PI+0.84)*k/N,P=(k,r,z)=>[w+Math.cos(A(k))*r,wr+Math.sin(A(k))*r,z*sg],zs=k=>{const p=P(k,Ra,0);return zAt(p[0],Math.max(p[1],cur(F.bot,p[0])));};
    for(let k=0;k<N;k++){const z0=zs(k),z1=zs(k+1),c=[w,wr,0.7*sg],in_=[w,wr,2*sg];
      b.quad(P(k,Ra-0.004,z0+0.004),P(k+1,Ra-0.004,z1+0.004),P(k+1,Ra-0.012,z1-0.03),P(k,Ra-0.012,z0-0.03),black,[w,wr+2,0]);
      b.quad(P(k,Ra-0.012,z0-0.03),P(k+1,Ra-0.012,z1-0.03),P(k+1,Ra-0.012,0.42),P(k,Ra-0.012,0.42),black,[w,wr+3,0]);b.tri([w,wr,0.43*sg],P(k,Ra,0.43),P(k+1,Ra,0.43),black,[w,wr,-3*sg]);}}
  // ---- tapas: capó, hombro y remate trasero, siguiendo el borde superior
  const BT=G.map(c=>c[NV].p),borde=x=>{let i=0;while(i<BT.length-2&&BT[i+1][0]<x)i++;const a=BT[i],c=BT[i+1],t=clamp((x-a[0])/Math.max(1e-6,c[0]-a[0]),0,1);return [mix(a[1],c[1],t),mix(a[2],c[2],t)];},xm=BT[BT.length-1][0],xn=BT[0][0];
  const gw=x=>borde(x)[1]-0.03,yb=x=>borde(x)[0]+0.012,Wc=[-1,-0.93,-0.8,-0.6,-0.4,-0.2,0,0.2,0.4,0.6,0.8,0.93,1];
  const capoY=(x,w)=>{const [ye]=borde(x),yc=Math.max(ye,cur(F.capo,x)),a=Math.abs(w);let y=ye+(yc-ye)*(1-Math.pow(a,2.6));if(model!=='lino')y+=0.016*Math.max(0,1-Math.abs(a-0.62)/0.12)*ss(xm-0.05,xm-0.5,x);return y;};
  {const x0=C.xa-0.04,e0=borde(x0),fila=(B)=>Wc.map(w=>[B[0],B[2]<1e-4?B[1]:capoY(B[0],w)-(borde(B[0])[0]-B[1]),B[2]*w]),R=[[x0,e0[0],e0[1]]].concat(BT.filter(p=>p[0]>x0+0.005)).map(fila);
    for(let i=0;i<R.length-1;i++)for(let k=0;k<Wc.length-1;k++){const q=[R[i][k],R[i][k+1],R[i+1][k+1],R[i+1][k]];b.quad(...q,body,[q[0][0],0,0],q.flatMap(p=>UT(p[0],p[2])));}}
  {const e0=borde(C.xh),e1=borde(C.xa),B=[[C.xh,e0[0],e0[1]]].concat(BT.filter(p=>p[0]>C.xh+0.004&&p[0]<C.xa-0.004),[[C.xa,e1[0],e1[1]]]);for(const sg of [1,-1])for(let k=0;k<B.length-1;k++){const f=(v,i)=>i?[v[0],yb(v[0]),gw(v[0])*sg]:[v[0],v[1],v[2]*sg],q=[f(B[k],0),f(B[k+1],0),f(B[k+1],1),f(B[k],1)];b.quad(...q,body,[B[k][0],0,0],q.flatMap(p=>UT(p[0],p[2])));}}
  {const e0=borde(C.xh),R=BT.filter(p=>p[0]<C.xh-0.004).concat([[C.xh,e0[0]+0.012,e0[1]]]);for(let i=0;i<R.length-1;i++)for(let k=0;k<Wc.length-1;k++){const f=(v,w)=>[v[0],v[1],v[2]*w],q=[f(R[i],Wc[k]),f(R[i],Wc[k+1]),f(R[i+1],Wc[k+1]),f(R[i+1],Wc[k])];b.quad(...q,body,[R[i][0],0,0],q.flatMap(p=>UT(p[0],p[2])));}}
  for(let k=0;k<Wc.length-1;k++){const x=C.xa+0.05,z=w=>borde(x)[1]*w*0.985,y=w=>capoY(x,w)-0.004;b.quad([x,y(Wc[k]),z(Wc[k])],[x,y(Wc[k+1]),z(Wc[k+1])],[x-0.10,0.86,z(Wc[k+1])],[x-0.10,0.86,z(Wc[k])],body,[x,-3,0],[[Wc[k],0.17],[Wc[k+1],0.17],[Wc[k+1],0.29],[Wc[k],0.29]].flatMap(([w,d])=>UT(C.xa+d,z(w))));} // torpedo: desde la cabina no se ve el hueco del motor
  // bajos
  for(let i=0;i<G.length-1;i++){const a=CO.at(EST[i]),c=CO.at(EST[i+1]),y=x=>cur(F.bot,x)+0.004;if(wx.some(w=>Math.abs(a.x-w)<Ra-0.02))continue;for(const sg of [1,-1]){const p=G[i][0].p,q=G[i+1][0].p;b.quad([p[0],y(p[0]),p[2]*sg],[q[0],y(q[0]),q[2]*sg],[q[0],y(q[0]),0],[p[0],y(p[0]),0],black,[p[0],3,0]);}}
  // ---- cabina
  const malla=(U,W,f,col,uv)=>{for(let i=0;i<U.length-1;i++)for(let j=0;j<W.length-1;j++){const q=[f(U[i],W[j]),f(U[i],W[j+1]),f(U[i+1],W[j+1]),f(U[i+1],W[j])];b.quad(...q,col((U[i]+U[i+1])/2,(W[j]+W[j+1])/2),[(C.xa+C.xh)/2,0.95,0],uv?q.flatMap(uv):null);}};
  const VW_=[-1,-0.93,-0.7,-0.45,-0.2,0,0.2,0.45,0.7,0.93,1],bow=0.15,wa=gw(C.xa),wh=gw(C.xh),ya=yb(C.xa),yh=yb(C.xh),ut=p=>UT(p[0],p[2]);
  const fPar=(u,w)=>[mix(C.xa,C.xt,u)+bow*(1-w*w)*(1-0.5*u),mix(ya,C.yr,u)+0.03*(1-w*w)*u+0.03*Math.sin(Math.PI*u),w*mix(wa,C.wt,Math.pow(u,0.9))];
  malla([0,0.05,0.2,0.4,0.6,0.8,0.87,1],VW_,fPar,(u,w)=>Math.abs(w)>0.93||u<0.05?black:u>0.87?dark:glass,ut);
  const fTe=(u,w)=>[mix(C.xt,C.xr,u)+bow*0.5*(1-w*w)*(1-u)-0.05*(1-w*w)*u,mix(C.yr,C.yr2,u)+0.03*(1-w*w)+0.028*Math.sin(Math.PI*Math.min(1,u*1.05)),w*mix(C.wt,C.wr2,u)*(1+0.02*Math.sin(Math.PI*u))];
  malla([0,0.1,0.25,0.4,0.55,0.7,0.85,1],VW_,fTe,()=>roof,ut);
  const fPo=(u,w)=>[mix(C.xr,C.xh,Math.pow(u,1.25))-0.07*(1-w*w),mix(C.yr2,yh,u)+0.03*(1-w*w)*(1-u),w*mix(C.wr2,wh,Math.pow(u,0.8))];
  malla([0,0.09,0.3,0.5,C.gf,(C.gf+1)/2,1],VW_,fPo,(u,w)=>u<C.gf&&u>0.09?(Math.abs(w)<0.86?glass:black):u<0.09?roof:body,ut);
  for(const sg of [1,-1]){const arr=x=>{if(x>=C.xt)return fPar((C.xa-x)/(C.xa-C.xt),1);if(x>=C.xr)return fTe((C.xt-x)/(C.xt-C.xr),1);return fPo(Math.pow((C.xr-x)/(C.xr-C.xh),0.8),1);};
    const st=[C.xa,C.xa-0.09,C.xa-0.2,mix(C.xa,C.xt,0.55),mix(C.xa,C.xt,0.8),C.xt,mix(C.xt,C.bp,0.5),C.bp+0.04,C.bp-0.04,mix(C.bp,C.xc,0.35),mix(C.bp,C.xc,0.7),C.xc+0.03,C.xc,mix(C.xc,C.xr,0.5),C.xr,mix(C.xr,C.xh,0.3),mix(C.xr,C.xh,0.6),mix(C.xr,C.xh,0.85),C.xh].sort((p,q)=>q-p);
    const fila=x=>{const A=arr(x),y0=yb(x),h=A[1]-y0,k=h>0.16?1:Math.max(0,h/0.16),Y=[y0,y0+0.022*k,y0+0.022*k+(h-0.092*k)*0.5,A[1]-0.07*k,A[1]-0.048*k,A[1]-0.018*k,A[1]];return Y.map((y,n)=>{const t=h>1e-4?(y-y0)/h:0;return [mix(x,A[0],t),y,(mix(gw(x),A[2],t)+0.03*Math.sin(Math.PI*Math.min(1,t))+(n===5?0.006*k:0))*sg];});};
    for(let k=0;k<st.length-1;k++){const A=fila(st[k]),B=fila(st[k+1]),x=(st[k]+st[k+1])/2,pB=Math.abs(x-C.bp)<0.04,pC=x<C.xc,go=x<C.xc+0.03&&!pC;
      for(let q=0;q<6;q++){const P=[A[q],A[q+1],B[q+1],B[q]];b.quad(...P,pC?(model==='r2'?roof:body):q>=4?roof:q===3||q===0||pB||go?black:glass,[(C.xa+C.xh)/2,1.05,0],P.flatMap(p=>UG(sg,p[0],p[1])));}}
    // espejo aerodinámico con brazo
    const mx=C.xa-0.2,mz=gw(mx)+0.12;elip(b,mx,yb(mx)+0.115,sg*mz,0.075,0.058,0.1,model==='lino'?body:s2);barra(b,[mx-0.01,yb(mx)+0.02,sg*(mz-0.11)],[mx,yb(mx)+0.09,sg*(mz-0.02)],0.05,0.025,black,3,8);b.box(mx-0.074,mx-0.068,yb(mx)+0.08,yb(mx)+0.15,sg*(mz-0.07),sg*(mz+0.07),glass);
    // limpiaparabrisas y taloneras
    const zt=x=>zAt(x,0.24);b.hexa([[-0.86,0.135,sg*(zt(-0.86)-0.14)],[0.86,0.135,sg*(zt(0.86)-0.14)],[0.86,0.135,sg*(zt(0.86)+(model==='r1'?0.07:0.02))],[-0.86,0.135,sg*(zt(-0.86)+(model==='r1'?0.07:0.02))],[-0.86,0.225,sg*(zt(-0.86)-0.1)],[0.86,0.225,sg*(zt(0.86)-0.1)],[0.86,model==='r1'?0.165:0.215,sg*(zt(0.86)+(model==='r1'?0.07:0.012))],[-0.86,model==='r1'?0.165:0.215,sg*(zt(-0.86)+(model==='r1'?0.07:0.012))]],model==='lino'?body:carbon);
    const xf=wx[1]-Ra-0.06;b.hexa([[xf,0.07,sg*(D.wz-0.11)],[xf+0.012,0.07,sg*(D.wz-0.11)],[xf+0.012,0.07,sg*(D.wz+0.1)],[xf,0.07,sg*(D.wz+0.1)],[xf+0.05,0.36,sg*(D.wz-0.11)],[xf+0.062,0.36,sg*(D.wz-0.11)],[xf+0.062,0.36,sg*(D.wz+0.1)],[xf+0.05,0.36,sg*(D.wz+0.1)]],model==='lino'?s1:carbon);}
  for(const [z0,z1] of [[-0.42,-0.02],[0.16,0.56]])barra(b,[C.xa+0.13,ya+0.02,z0],[C.xa-0.0,ya+0.06,z1],0.014,0.012,black,3,6);
  // toma de techo
  {const x=C.xt-0.2,y=C.yr+0.045;if(model==='lino'){for(const z of [-0.13,0.13])b.hexa([[x-0.2,y-0.01,z-0.09],[x+0.06,y-0.01,z-0.09],[x+0.06,y-0.01,z+0.09],[x-0.2,y-0.01,z+0.09],[x-0.2,y+0.004,z-0.07],[x+0.04,y+0.045,z-0.075],[x+0.04,y+0.045,z+0.075],[x-0.2,y+0.004,z+0.07]],Q.white);}
   else{b.hexa([[x-0.34,y-0.015,-0.15],[x+0.1,y-0.02,-0.2],[x+0.1,y-0.02,0.2],[x-0.34,y-0.015,0.15],[x-0.34,y+0.0,-0.1],[x+0.05,y+0.082,-0.165],[x+0.05,y+0.082,0.165],[x-0.34,y+0.0,0.1]],carbon);b.quad([x+0.098,y-0.006,-0.17],[x+0.098,y-0.006,0.17],[x+0.062,y+0.066,0.15],[x+0.062,y+0.066,-0.15],black,[x-1,y,0]);}
   barra(b,[C.xr+0.35,C.yr2+0.05,0],[C.xr+0.27,C.yr2+0.32,0],0.007,0.007,black,2,6);}
  // splitter, difusor y alerones
  {const cs=(d,y,dy,col,xmin)=>{for(let i=0;i<EST.length-1;i++){const a=CO.at(EST[i]),c=CO.at(EST[i+1]);if(a.x<xmin)continue;for(const sg of [1,-1]){const p=[a.x+a.nx*d,a.z+a.nz*d*0.6],q=[c.x+c.nx*d,c.z+c.nz*d*0.6],A=[p[0],y,p[1]*sg],B=[q[0],y,q[1]*sg],e=[a.x-0.1,y,Math.max(0,a.z-0.1)*sg],f=[c.x-0.1,y,Math.max(0,c.z-0.1)*sg],up=v=>[v[0],y+dy,v[2]];b.quad(up(A),up(B),up(f),up(e),col,[a.x,0,0]);b.quad(A,B,up(B),up(A),col,[0,y,0]);b.quad(A,B,f,e,black,[a.x,3,0]);}}};
   const yF=cur(F.bot,2);if(model==='r1'){cs(0.075,yF-0.03,0.028,s1,wx[0]+Ra-0.02);cs(0.05,yF,0.045,s2,wx[0]+Ra-0.02);}else if(model==='r2')cs(0.045,yF-0.028,0.03,carbon,wx[0]+Ra-0.02);else cs(0.02,yF-0.02,0.025,dark,wx[0]+Ra);
   const X=xn-0.02;b.hexa([[X-0.01,0.17,-0.56],[X+0.3,0.15,-0.56],[X+0.3,0.15,0.56],[X-0.01,0.17,0.56],[X-0.01,0.27,-0.56],[X+0.3,0.26,-0.56],[X+0.3,0.26,0.56],[X-0.01,0.27,0.56]],carbon);for(let k=-3;k<=3;k++)b.box(X-0.035,X+0.1,0.14,0.255,k*0.15-0.006,k*0.15+0.006,black);
   const ala=(xa,xc,y,al,w,gr,col,n)=>{n=n||14;const f=(k,z)=>{const t=k/n;return [mix(xa,xc,t),y+al*t*t+gr*(z?Math.sin(Math.PI*Math.pow(t,0.6))*1.0:0)*(1),0];};for(let k=0;k<n;k++){const a=f(k,1),c=f(k+1,1),d=f(k,0),e=f(k+1,0),h=0.012;for(const [p,q,m] of [[a,c,-1],[d,e,1]])b.quad([p[0],p[1]+(m<0?h:0),-w],[p[0],p[1]+(m<0?h:0),w],[q[0],q[1]+(m<0?h:0),w],[q[0],q[1]+(m<0?h:0),-w],m<0?col:carbon,[p[0],y+m*3,0]);}b.box(xc-0.006,xc+0.004,y+al-0.002,y+al+0.03,-w,w,col);b.box(xa-0.004,xa+0.012,y,y+0.014,-w,w,col);};
   if(model==='r1'){const y=1.285;ala(-1.72,-2.06,y,0.055,0.80,0.028,s2);ala(-1.98,-2.17,y+0.12,0.06,0.80,0.02,s1,8);
     for(const sg of [1,-1]){b.hexa([[-1.66,y-0.13,sg*0.80],[-2.16,y-0.10,sg*0.80],[-2.16,y-0.10,sg*0.815],[-1.66,y-0.13,sg*0.815],[-1.74,y+0.09,sg*0.80],[-2.22,y+0.23,sg*0.80],[-2.22,y+0.23,sg*0.815],[-1.74,y+0.09,sg*0.815]],s2);barra(b,[-1.60,1.15,sg*0.36],[-1.86,y+0.02,sg*0.36],0.03,0.10,carbon,4,10);}}
   else if(model==='r2'){const y=1.345;ala(-1.38,-1.86,y,0.035,0.64,0.03,roof);for(const sg of [1,-1])b.hexa([[-1.44,y-0.11,sg*0.64],[-1.90,y-0.07,sg*0.66],[-1.90,y-0.07,sg*0.672],[-1.44,y-0.11,sg*0.652],[-1.44,y+0.03,sg*0.64],[-1.92,y+0.10,sg*0.66],[-1.92,y+0.10,sg*0.672],[-1.44,y+0.03,sg*0.652]],body);for(const z of [-0.3,0.3])barra(b,[-1.42,1.28,z],[-1.62,y+0.02,z],0.02,0.07,carbon,4,8);}
   else{const y=1.34;ala(-1.30,-1.80,y+0.02,0.075,0.60,0.035,body);for(const sg of [1,-1]){b.hexa([[-1.30,y-0.16,sg*0.56],[-1.74,y-0.20,sg*0.64],[-1.74,y-0.20,sg*0.67],[-1.30,y-0.16,sg*0.59],[-1.32,y+0.045,sg*0.56],[-1.84,y+0.13,sg*0.60],[-1.84,y+0.13,sg*0.63],[-1.32,y+0.045,sg*0.59]],body);}}}
  { // piezas en relieve pegadas a la chapa del frontal: marcos, lamas, lámparas y aletas
    const en=(sg,d,y,f)=>{const s=S_-d,a=CO.at(s),y0=cur(F.bot,a.x),y1=cur(F.top,a.x),p=punto(s,clamp((y-y0)/(y1-y0),0,1));return [p[0]+a.nx*f,y,(p[2]+a.nz*f)*sg];},tira=(P,w,h,col,f,e)=>{for(const sg of [1,-1])for(let k=0;k<P.length-1;k++)barra(b,en(sg,P[k][0],P[k][1],f),en(sg,P[k+1][0],P[k+1][1],f),w,h,col,e||3,8);},cromo=hex('#aab0b9');
    if(model==='r2'){tira([[0,0.757],[0.20,0.757],[0.385,0.752],[0.478,0.712],[0.415,0.605],[0.30,0.583],[0.15,0.580],[0,0.580]],0.02,0.02,hex('#3b3f47'),0.008);for(let d=0.016;d<0.42;d+=0.033){const u=d<0.36?0.742:0.742-(d-0.36)*0.5;for(const sg of [1,-1])barra(b,en(sg,d,0.592,0.030),en(sg,d*1.02,u,0.030),0.022,0.007,hex('#5b616b'),4,8);}
      for(const y of [0.335,0.385,0.435])tira([[0,y],[0.3,y],[0.56,y]],0.012,0.008,hex('#2a2d33'),0.03,3);tira([[0,0.503],[0.32,0.503],[0.57,0.498],[0.675,0.41],[0.60,0.28],[0.32,0.265],[0,0.265]],0.014,0.014,body,0.004);}
    else if(model==='r1'){tira([[0,0.705],[0.24,0.705],[0.405,0.70],[0.492,0.60],[0.425,0.36],[0.29,0.322],[0,0.318]],0.026,0.024,s2,0.006);for(const y of [0.40,0.47,0.54,0.61])tira([[0,y],[0.22,y],[0.42,y]],0.012,0.009,hex('#23262c'),0.035,3);
      for(const sg of [1,-1]){const A=en(sg,0.80,0.255,0.0),B=en(sg,1.06,0.33,0.0),C2=en(sg,1.06,0.33,0.075),D2=en(sg,0.84,0.255,0.075);b.quad(A,B,C2,D2,s2,[A[0],2,0]);b.quad(A,B,C2,D2,s2,[A[0],-2,0]);}}
    else{for(const y of [0.31,0.36,0.405])tira([[0,y],[0.24,y],[0.46,y]],0.012,0.008,hex('#2a2d33'),0.03,3);tira([[0,0.451],[0.26,0.451],[0.42,0.446],[0.54,0.395],[0.465,0.272],[0.30,0.258],[0,0.258]],0.012,0.012,body,0.004);for(const sg of [1,-1]){const p=en(sg,0,0.60,0.006);if(sg>0)elip(b,p[0],p[1],0,0.012,0.036,0.036,cromo);}}
  }
  // escape y luces
  const ex=[xn-0.03,0.30,model==='r1'?0.0:model==='r2'?0.0:0.42];{const m=b.mark();b.cyl(0.05,0.05,ex[0]-0.06,ex[0]+0.2,16,hex('#8b8f96'));b.xform(m,(v,n)=>n?[v[1],v[0],v[2]]:[v[1],v[0]+ex[1],v[2]+ex[2]]);disco(b,ex[0]-0.063,ex[1],ex[2],0.041,black,-1);}
  const fl_=FARO[model],pf=v=>{const s=S_-v[0],a=CO.at(s);return [a.x+0.03,v[1],a.z];},h=pf(fl_.c),tr=PILOTO[model],at_=CO.at(tr[0]);
  const lights={head:[[h[0],h[1],h[2],0.5],[h[0],h[1],-h[2],0.5]],pod:[],tail:[[at_.x-0.05,tr[1],at_.z,0.34],[at_.x-0.05,tr[1],-at_.z,0.34]],exh:ex};
  return {lights,Fz:{CO,zAt,borde}};}
"""+s[j:]
# ---------- pintura ----------
i=s.index("function calcaUV(g,R,xB,xF){"); j=s.index("function suaviza(g,ct){",i)
s=s[:i]+"""// frontal y zaga, en metros desde el centro (d, siguiendo la chapa) y altura. HUNDE: tomas hundidas [d0,d1,y0,y1,fondo]
const HUNDE={r1:[[-1,0.44,0.355,0.675,0.075],[0.66,0.88,0.285,0.48,0.06]],r2:[[-1,0.40,0.605,0.735,0.05],[-1,0.59,0.30,0.475,0.075],[0.79,0.93,0.33,0.48,0.055]],lino:[[-1,0.46,0.285,0.43,0.07]]};
const FARO={r1:{c:[0.74,0.67],p:[[0.515,0.628],[0.535,0.692],[0.72,0.712],[0.93,0.742],[1.07,0.768],[1.01,0.716],[0.88,0.668],[0.70,0.630]]},
 r2:{c:[0.72,0.70],p:[[0.505,0.662],[0.512,0.735],[0.70,0.750],[0.90,0.770],[1.02,0.788],[0.985,0.735],[0.88,0.690],[0.70,0.660]]},
 lino:{c:[0.60,0.62],p:[[0.375,0.558],[0.415,0.622],[0.58,0.668],[0.78,0.728],[0.94,0.792],[0.925,0.728],[0.82,0.645],[0.65,0.572],[0.49,0.540]]}};
const PILOTO={r1:[0.76,0.87,[[0.48,0.835],[0.50,0.895],[0.88,0.915],[1.03,0.895],[0.93,0.845],[0.68,0.822]]],r2:[0.70,0.86,[[0.46,0.82],[0.48,0.90],[0.82,0.918],[1.02,0.892],[0.95,0.83],[0.76,0.826],[0.70,0.785],[0.50,0.785]]],lino:[0.72,0.79,[[0.57,0.66],[0.585,0.90],[0.74,0.93],[0.90,0.915],[0.87,0.74],[0.77,0.645]]]};
function calcaTex(L,D,C,model,Fz){const T=CT,{CO}=Fz,S_=CO.S,rnd=mulberry32(5),f='"Saira Condensed","Arial Narrow",sans-serif',lum=c=>{c=hex(c);return c[0]*0.3+c[1]*0.59+c[2]*0.11;},ct=c=>lum(c)>0.45?'#14161a':'#ffffff',tinta=ct(L.body),esc=/baja|media/.test(gfxLevel())?0.5:1,N9='7';
  const cv=canvasTex(T.W*esc,T.H*esc,g=>{g.scale(esc,esc);
    const txt=(t,x,y,px,col,al,peso)=>{g.font=(peso||'italic 900')+' '+px+'px '+f;g.fillStyle=col;g.textAlign=al||'center';g.textBaseline='middle';g.fillText(t,x,y);},
     camino=(P,cerrar)=>{g.beginPath();P.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));if(cerrar)g.closePath();},
     suave=P=>{const n=P.length;g.beginPath();for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n],c=P[(i+2)%n],m=[(a[0]+b[0])/2,(a[1]+b[1])/2],q=[(b[0]+c[0])/2,(b[1]+c[1])/2];if(!i)g.moveTo(m[0],m[1]);const r=0.72,p1=[m[0]+(b[0]-m[0])*r,m[1]+(b[1]-m[1])*r],p2=[b[0]+(q[0]-b[0])*(1-r),b[1]+(q[1]-b[1])*(1-r)];g.lineTo(p1[0],p1[1]);g.quadraticCurveTo(b[0],b[1],p2[0],p2[1]);g.lineTo(q[0],q[1]);}g.closePath();},
     peg=(t,x,y,px,fo,tc)=>{g.font='italic 800 '+px+'px '+f;const w=g.measureText(t).width+px*0.7,k=px*0.16;camino([[x-w/2+k,y-px*0.6],[x+w/2+k,y-px*0.6],[x+w/2-k,y+px*0.6],[x-w/2-k,y+px*0.6]],1);g.fillStyle=fo;g.fill();txt(t,x,y+px*0.05,px,tc,'center','italic 800');},
     malla=(x,y,w,h,p,c)=>{g.strokeStyle=c;g.lineWidth=2;for(let q=-h;q<w+h;q+=p){g.beginPath();g.moveTo(x+q,y);g.lineTo(x+q+h,y+h);g.moveTo(x+q+h,y);g.lineTo(x+q,y+h);g.stroke();}};
    for(const sg of [1,-1]){const y0=sg>0?0:T.h+4,Y=y=>y0+(T.y1-y)*T.k,PS=s=>(sg>0?s:S_-s)*T.k,X=x=>PS(CO.de(x)),FD=d=>PS(S_-d),RD=d=>PS(d),W=S_*T.k,q=P=>P.map(([x,y])=>[X(x),Y(y)]),qf=P=>P.map(([d,y])=>[FD(d),Y(y)]),qr=P=>P.map(([d,y])=>[RD(d),Y(y)]);
      const pol=(P,c)=>{camino(P,1);g.fillStyle=c;g.fill();},linea=(P,w,c)=>{camino(P);g.lineJoin='round';g.lineWidth=w;g.strokeStyle=c;g.stroke();},junta=P=>{linea(P.map(([x,y])=>[x+2,y+2]),2.5,'rgba(255,255,255,0.22)');linea(P,4.5,'rgba(6,7,9,0.88)');};
      g.save();g.beginPath();g.rect(0,y0,W,T.h);g.clip();
      // --- gráficos de cada coche
      if(model==='r1'){ // celeste delante, azul marino detrás, llamarada naranja que nace en el faro y rodea la rueda
        pol(q([[2.2,0.1],[2.2,0.60],[1.95,0.60],[1.80,0.56],[1.70,0.46],[0.95,0.42],[0.72,0.50],[0.10,0.62],[-0.36,0.98],[-0.30,1.03],[-2.1,1.03],[-2.1,0.1]]),L.s2);
        pol(q([[1.92,0.80],[1.70,0.865],[1.10,0.905],[0.88,0.80],[0.72,0.50],[0.56,0.31],[0.20,0.24],[0.55,0.24],[0.86,0.34],[1.02,0.62],[1.16,0.79],[1.42,0.79],[1.62,0.66],[1.80,0.56],[1.95,0.62]]),L.s1);
        pol(q([[-0.80,0.24],[-0.62,0.24],[-0.84,0.62],[-1.02,0.86],[-1.12,1.03],[-1.86,1.03],[-1.72,0.93],[-1.52,0.86],[-1.78,0.60],[-1.80,0.44],[-1.68,0.44],[-1.62,0.62],[-1.32,0.80],[-1.02,0.62]]),L.s1);
        linea(q([[0.86,0.90],[0.66,0.52],[0.48,0.36],[0.10,0.29],[-0.55,0.29]]),9,L.body);linea(q([[-0.36,0.94],[0.06,0.60],[0.66,0.475]]),12,L.s1);
        g.strokeStyle=L.body;g.lineJoin='miter';for(const [w,P] of [[8,[[-0.86,0.82],[-0.70,0.82],[-0.62,0.755],[-0.40,0.755]]],[8,[[-0.80,0.72],[-0.66,0.72],[-0.58,0.66],[-0.20,0.66],[-0.14,0.61]]],[6,[[-0.56,0.92],[-0.44,0.92],[-0.36,0.85],[-0.22,0.85]]],[6,[[-0.60,0.56],[-0.44,0.56],[-0.38,0.51],[-0.08,0.51]]],[6,[[-0.74,0.64],[-0.68,0.59],[-0.68,0.50],[-0.58,0.42],[-0.30,0.42]]],[5,[[-0.30,0.72],[-0.18,0.72],[-0.10,0.79]]]]){g.lineWidth=w;camino(q(P));g.stroke();const e=q(P)[P.length-1];g.beginPath();g.arc(e[0],e[1],w*1.7,0,7);g.stroke();}
        for(const [x,y,r] of [[-0.62,0.50,40],[-0.62,0.50,24],[-0.48,0.80,24]]){g.lineWidth=7;g.beginPath();g.arc(X(x),Y(y),r,0,7);g.stroke();}
        g.fillStyle=L.s2;for(let k=0;k<13;k++)pol(q([[0.82-k*0.034,0.90-k*0.058],[0.80-k*0.034,0.90-k*0.058],[0.70-k*0.03,0.83-k*0.052],[0.72-k*0.03,0.83-k*0.052]]),L.s2);
        txt('NORTE',X(-0.18),Y(0.385),84,ct(L.s2),'center','italic 900');peg('VOLTA',X(-1.60),Y(0.36),40,'#ffcc00','#14161a');txt('KAIRO',X(0.42),Y(0.86),44,L.s2===L.body?tinta:L.s2,'center','italic 900');txt('ERA',X(-1.40),Y(0.925),78,ct(L.s1));
      }else if(model==='r2'){ // verde con cuña negra que sube hacia la zaga, filetes paralelos y rótulos grandes
        const N=L.s1===L.body?tinta:L.s1;pol(q([[0.92,0.1],[0.92,0.225],[0.38,0.265],[-0.20,0.42],[-0.62,0.60],[-0.98,0.74],[-1.20,0.86],[-1.44,0.955],[-2.1,1.03],[-2.1,0.90],[-1.70,0.86],[-1.20,0.70],[-0.92,0.56],[-0.86,0.30],[-0.80,0.1]]),N);
        for(const [a,w] of [[0.045,10],[0.085,5]])linea(q([[0.90,0.225+a],[0.38,0.265+a],[-0.20,0.42+a],[-0.62,0.60+a],[-0.98,0.74+a],[-1.44,0.955+a*0.6]]),w,N);
        linea(q([[0.80,0.895],[0.30,0.855],[-0.30,0.90],[-0.9,0.985]]),12,N);
        pol(q([[0.78,0.83],[0.66,0.83],[0.44,0.37],[0.56,0.36]]),N);pol(q([[0.625,0.83],[0.585,0.83],[0.365,0.38],[0.405,0.375]]),N);
        txt('ERA',X(0.06),Y(0.665),236,N);txt('NORTE',X(-0.34),Y(0.31),118,L.body,'center','italic 900');txt('GAMES',X(-0.56),Y(0.86),64,N,'center','italic 900');peg('COSTA ROCA',X(1.72),Y(0.56),34,N,L.body);peg('KAIRO',X(-1.74),Y(0.62),36,N,L.body);
      }else{ // plata con ola roja que barre los bajos y sube a la aleta trasera
        pol(q([[0.93,0.1],[0.93,0.36],[0.70,0.385],[0.36,0.44],[0.02,0.54],[-0.32,0.60],[-0.62,0.585],[-0.88,0.62],[-1.10,0.80],[-1.42,0.84],[-1.62,0.70],[-1.72,0.62],[-2,0.62],[-2,0.40],[-1.7,0.36],[-0.80,0.1]]),L.s1);
        linea(q([[0.93,0.385],[0.70,0.41],[0.36,0.465],[0.02,0.565],[-0.32,0.625],[-0.62,0.61],[-0.86,0.64],[-1.08,0.815],[-1.42,0.862],[-1.64,0.72]]),6,'#ffffff');
        const N=L.s2===L.body?tinta:L.s2;txt('LINO',X(-1.12),Y(0.905),150,N);txt('ERA GAMES',X(-0.18),Y(0.745),58,N,'center','900');txt('AUDIO',X(-0.18),Y(0.685),32,L.s1,'center','800');peg('KAIRO',X(1.50),Y(0.70),30,N,'#fff');
        let x=0.74;for(const t of ['VOLTA','NORTE','COSTA ROCA','TRAMO 3D']){txt(t,X(x),Y(0.285),44,ct(L.s1),'center','italic 800');x-=0.36;}
      }
      // dorsal
      {const [nx,ny,w,h]=model==='r1'?[0.14,0.80,0.34,0.24]:model==='r2'?[0,0,0,0]:[0.42,0.66,0.42,0.42],a=X(nx),c=Y(ny);if(w){const pw=w*T.k,ph=h*T.k;g.fillStyle='#f7f7f4';g.fillRect(a-pw/2,c-ph/2,pw,ph);g.strokeStyle='#14161a';g.lineWidth=5;g.strokeRect(a-pw/2,c-ph/2,pw,ph);g.fillStyle='#e10600';g.fillRect(a-pw/2+3,c-ph/2+3,pw-6,ph*0.2);txt('BORN TO RALLY',a,c-ph*0.39,ph*0.17,'#fff','center','italic 800');txt(N9,a,c+ph*0.12,ph*0.82,'#14161a','center','900');}}
      // juntas de puertas, tirador, tapa de gasolina, aletas
      {const f1=C.xa-0.06,b1=C.bp-(model==='lino'?0.02:0.0),cp=model==='lino'?0.80:0.795;
        junta(q([[f1-0.06,1.0],[f1,0.86],[f1+0.015,0.60],[f1-0.03,0.36],[f1-0.10,0.285],[b1+0.06,0.275],[b1+0.005,0.33],[b1,0.60],[b1,1.0]]));
        if(model!=='lino'){const r=D.wx[1]+D.arch;junta(q([[b1-0.012,0.275],[r+0.06,0.285],[r+0.045,0.40],[r-0.03,0.56],[r-0.16,0.70],[C.xc+0.0,0.82],[C.xc-0.02,1.0]]));}
        for(const x of model==='lino'?[b1+0.16]:[b1+0.15,C.xc+0.2]){g.fillStyle='#0c0d10';g.beginPath();g.ellipse(X(x),Y(cp),52,17,0,0,7);g.fill();g.fillStyle=lum(L.body)>0.5?'#30333a':'#50545c';g.fillRect(X(x)-46,Y(cp)-9,92,8);}
        g.beginPath();g.arc(X(D.wx[1]-0.12),Y(0.845),46,0,7);g.lineWidth=4;g.strokeStyle='rgba(6,7,9,0.8)';g.stroke();
        if(model!=='lino'){const u=D.wx[0]-D.arch-0.05;for(let k=0;k<4;k++){linea(q([[u-0.0,0.70-k*0.05],[u-0.09,0.715-k*0.05]]),16,'#0b0c0f');}}}
      // --- frontal
      const oscuro='#0a0b0e';
      if(model==='r1'){
        pol(qf([[-0.1,0.205],[0.60,0.212],[0.95,0.25],[1.20,0.36],[1.24,0.30],[1.0,0.185],[0.60,0.158],[-0.1,0.155]]),L.s1);
        suave(qf([[-0.3,0.70],[0.40,0.70],[0.49,0.60],[0.42,0.36],[0.29,0.322],[-0.3,0.32]]));g.fillStyle='#050608';g.fill();g.save();g.clip();malla(FD(0)-420,Y(0.72),840,310,15,'rgba(96,104,118,0.42)');g.restore();
        camino(qf([[0.645,0.265],[0.90,0.295],[0.88,0.50],[0.70,0.42]]),1);g.fillStyle='#050608';g.fill();txt('ERA',FD(0),Y(0.505),138,'#8b93a1','center','italic 900');peg('VOLTA',FD(1.02),Y(0.50),30,'#ffcc00','#14161a');}
      else if(model==='r2'){
        suave(qf([[-0.3,0.757],[0.385,0.757],[0.478,0.712],[0.415,0.602],[0.30,0.582],[-0.3,0.582]]));g.fillStyle='#060709';g.fill();
        suave(qf([[-0.3,0.503],[0.57,0.503],[0.675,0.41],[0.60,0.278],[0.38,0.265],[-0.3,0.265]]));g.fillStyle='#050608';g.fill();g.save();g.clip();malla(FD(0)-560,Y(0.52),1120,210,14,'rgba(120,128,140,0.4)');g.restore();txt('ERA GAMES',FD(0),Y(0.385),104,'#c3c9d2','center','900');
        camino(qf([[0.765,0.29],[0.985,0.325],[0.93,0.525],[0.80,0.455]]),1);g.fillStyle='#050608';g.fill();junta(qf([[0.49,0.60],[0.72,0.575],[1.02,0.60],[1.28,0.66]]));}
      else{pol(qf([[-0.1,0.225],[0.95,0.235],[0.95,0.1],[-0.1,0.1]]),'#15171b');junta(qf([[-0.1,0.505],[0.30,0.503],[0.45,0.495],[0.80,0.545],[1.12,0.68]]));
        suave(qf([[-0.3,0.451],[0.42,0.451],[0.54,0.395],[0.465,0.27],[0.3,0.258],[-0.3,0.258]]));g.fillStyle='#050608';g.fill();g.save();g.clip();malla(FD(0)-420,Y(0.46),840,170,14,'rgba(120,128,140,0.42)');g.restore();txt('LINO',FD(0),Y(0.355),112,'#c3c9d2','center','italic 900');
        g.beginPath();g.arc(FD(0.72),Y(0.36),30,0,7);g.fillStyle='#15171b';g.fill();g.beginPath();g.arc(FD(0.72),Y(0.36),21,0,7);g.fillStyle='#dfe5ea';g.fill();}
      { // faro: carcasa, reflectores, lámparas y tira de luz; lleva "barniz" de cristal (alfa 0,86) y lo blanco puro se enciende
        const P=qf(FARO[model].p),li=model==='lino';suave(P);g.fillStyle=li?'#5d6671':'#0b0d11';g.fill();g.save();suave(P);g.clip();
        const x0=Math.min(...P.map(v=>v[0])),x1=Math.max(...P.map(v=>v[0])),ya=Math.min(...P.map(v=>v[1])),yb_=Math.max(...P.map(v=>v[1])),dir=FD(1)>FD(0)?1:-1;
        const gr=g.createLinearGradient(0,ya,0,yb_);if(li){gr.addColorStop(0,'#7e8894');gr.addColorStop(0.45,'#c9d0d8');gr.addColorStop(1,'#5a636e');}else{gr.addColorStop(0,'#15181d');gr.addColorStop(0.6,'#2a2f37');gr.addColorStop(1,'#0c0e12');}g.fillStyle=gr;g.fillRect(x0,ya,x1-x0,yb_-ya);
        g.strokeStyle=li?'rgba(255,255,255,0.35)':'rgba(150,160,175,0.20)';g.lineWidth=2;for(let k=0;k<26;k++){const x=x0+(x1-x0)*k/26;g.beginPath();g.moveTo(x,ya);g.lineTo(x+dir*26,yb_);g.stroke();}
        for(const [d,y,r] of li?[[0.50,0.592,24],[0.645,0.632,30],[0.79,0.69,18]]:model==='r2'?[[0.60,0.704,17],[0.70,0.710,17],[0.80,0.720,15]]:[[0.62,0.668,16],[0.72,0.676,16],[0.82,0.690,14]]){const x=FD(d),y_=Y(y);g.beginPath();g.arc(x,y_,r*1.3,0,7);g.fillStyle='#07080a';g.fill();g.lineWidth=3;g.strokeStyle='#8f98a5';g.stroke();const rg=g.createRadialGradient(x-r*0.3,y_-r*0.3,1,x,y_,r);rg.addColorStop(0,'#f4f8fc');rg.addColorStop(0.55,'#8fa0b2');rg.addColorStop(1,'#2b323b');g.beginPath();g.arc(x,y_,r,0,7);g.fillStyle=rg;g.fill();g.beginPath();g.arc(x,y_,r*0.42,0,7);g.fillStyle='#ffffff';g.fill();}
        g.lineCap='round';if(model==='r1'){linea(qf([[0.548,0.682],[0.72,0.700],[0.93,0.730],[1.03,0.752]]),8,'#ffffff');linea(qf([[0.545,0.640],[0.69,0.643]]),6,'#ffffff');}else if(model==='r2'){linea(qf([[0.528,0.676],[0.530,0.722],[0.70,0.737],[0.90,0.757],[0.98,0.770]]),8,'#ffffff');linea(qf([[0.90,0.712],[0.965,0.742]]),7,'#ff9d2a');}else linea(qf([[0.86,0.715],[0.915,0.765]]),13,'#ff9d2a');
        g.globalCompositeOperation='destination-out';g.fillStyle='rgba(0,0,0,0.14)';g.fillRect(x0-4,ya-4,x1-x0+8,yb_-ya+8);g.restore();suave(P);g.lineWidth=3.5;g.strokeStyle='rgba(4,5,7,0.9)';g.stroke();}
      // --- zaga
      pol(qr([[0,0.355],[0.70,0.355],[0.95,0.33],[0.95,0.1],[0,0.1]]),'#15171b');junta(qr([[0,0.60],[0.46,0.60],[0.62,0.655],[0.98,0.66]]));junta(qr([[0.60,0.98],[0.56,0.66],[0.46,0.61],[0,0.61]]));
      {const P=PILOTO[model][2];suave(qr(P));g.fillStyle='#16080a';g.fill();g.save();const cx=P.reduce((a,p)=>a+p[0],0)/P.length,cy=P.reduce((a,p)=>a+p[1],0)/P.length;suave(qr(P.map(([d,y])=>[cx+(d-cx)*0.92,cy+(y-cy)*0.86])));g.clip();const x0=Math.min(RD(0.4),RD(1.1)),gr=g.createLinearGradient(0,Y(0.92),0,Y(0.6));gr.addColorStop(0,'#c30d18');gr.addColorStop(1,'#7d0710');g.fillStyle=gr;g.fillRect(x0-50,y0,900,T.h);
        g.lineWidth=11;g.strokeStyle='#ff5a52';if(model==='lino'){g.fillStyle='#f3f4f6';g.fillRect(Math.min(RD(0.5),RD(1)),Y(0.765),0.5*T.k,0.045*T.k);g.fillStyle='#ffab3a';g.fillRect(Math.min(RD(0.5),RD(1)),Y(0.718),0.5*T.k,0.032*T.k);camino(qr([[0.62,0.865],[0.86,0.88]]));g.stroke();}else{camino(qr(model==='r1'?[[0.53,0.875],[0.86,0.893],[0.98,0.885],[0.92,0.86],[0.70,0.842]]:[[0.51,0.88],[0.82,0.897],[0.97,0.882],[0.92,0.85],[0.74,0.846],[0.68,0.805],[0.53,0.805]]));g.stroke();}g.globalCompositeOperation='destination-out';g.fillStyle='rgba(0,0,0,0.14)';g.fillRect(x0-50,y0,900,T.h);g.restore();}
      g.fillStyle='#f4f4f0';g.fillRect(Math.min(RD(0),RD(0.26)),Y(0.535),0.26*T.k,0.115*T.k);if(sg<0){g.fillStyle='#1d3fa3';g.fillRect(RD(0.26),Y(0.535),24,0.115*T.k);}
      {const w=0.26*T.k;g.save();g.beginPath();g.rect(Math.min(RD(0),RD(0.26)),Y(0.535),w,0.115*T.k);g.clip();txt('ERA 07',RD(0)+8,Y(0.475),84,'#14161a','center','800');g.restore();}
      txt(model==='r1'?'ERA GAMES':model==='r2'?'BORN TO RALLY':'LINO 206 RALLY'.replace(' 206',''),RD(0),Y(0.735),92,ct(model==='r1'?L.s2:L.body),'center','italic 900');
      // polvo suave en los bajos y tras las ruedas
      {const gr=g.createLinearGradient(0,Y(0.16),0,Y(0.58));gr.addColorStop(0,'rgba(140,114,78,0.55)');gr.addColorStop(0.5,'rgba(142,116,80,0.16)');gr.addColorStop(1,'rgba(142,116,80,0)');g.fillStyle=gr;g.fillRect(0,y0,W,T.h);
       for(const w of D.wx)for(let k=0;k<170;k++){const t=rnd(),x=w-D.arch-t*0.55,y=0.2+rnd()*0.34*(1-t*0.4);if(x<-1.8)continue;g.fillStyle=`rgba(128,102,68,${0.05+0.22*rnd()*(1-t)})`;g.beginPath();g.ellipse(X(x),Y(y),3+rnd()*16,2+rnd()*6,0,0,7);g.fill();}
       for(let k=0;k<900;k++){g.fillStyle=`rgba(112,88,58,${0.1+rnd()*0.25})`;const e=rnd();g.fillRect(rnd()*W,Y(0.18+e*e*0.6),1+rnd()*3,1+rnd()*3);}}
      g.restore();}
    { // vista superior
      const X=x=>(x-T.tx0)*T.tk,Z=z=>T.ty+(z-T.tz0)*T.tk,q=P=>P.map(([x,z])=>[X(x),Z(z)]),pol=(P,c)=>{camino(q(P),1);g.fillStyle=c;g.fill();},del=(t,x,z,px,c,fr,w)=>{g.save();g.translate(X(x),Z(z));g.rotate(fr?-Math.PI/2:Math.PI/2);txt(t,0,0,px,c,'center',w);g.restore();},junta=P=>{camino(q(P));g.lineJoin='round';g.lineWidth=3;g.strokeStyle='rgba(6,7,9,0.85)';g.stroke();};
      g.save();g.beginPath();g.rect(0,T.ty,1440,672);g.clip();const xm=2.02,cab=C.xa+0.16;
      for(const e of [1,-1]){const m=P=>P.map(([x,z])=>[x,z*e]);
        if(model==='r1'){pol(m([[1.30,0.95],[cab-0.1,0.95],[cab-0.1,0.60],[1.10,0.50],[1.55,0.66],[1.75,0.95]]),L.s1);pol(m([[cab-0.1,0.60],[1.10,0.50],[1.55,0.66],[1.55,0.62],[1.12,0.44],[cab-0.1,0.52]]),L.s2);pol(m([[1.14,0.20],[1.46,0.13],[1.50,0.40],[1.24,0.46]]),'#0b0c0f');for(let k=0;k<4;k++)pol(m([[1.19+k*0.075,0.20-k*0.016],[1.205+k*0.075,0.195-k*0.016],[1.245+k*0.066,0.44-k*0.012],[1.23+k*0.066,0.445-k*0.012]]),'#3c414a');}
        else if(model==='r2'){pol(m([[1.02,0.42],[1.30,0.40],[1.22,0.70],[1.10,0.70]]),'#0b0c0f');for(let k=0;k<3;k++)pol(m([[1.08+k*0.07,0.43],[1.095+k*0.07,0.43],[1.125+k*0.045,0.68],[1.11+k*0.045,0.68]]),'#3c414a');pol(m([[cab-0.1,0.95],[cab+0.05,0.95],[1.0,0.74],[cab-0.1,0.70]]),L.s1);}
        junta(m([[C.xa+0.02,0.70],[1.5,0.655],[xm-0.22,0.52],[xm-0.12,0.25],[xm-0.10,0]]));
        g.fillStyle='#aab0b8';g.beginPath();g.arc(X(xm-0.40),Z(0.44*e),9,0,7);g.fill();g.fillStyle='#14161a';g.beginPath();g.arc(X(xm-0.40),Z(0.44*e),4,0,7);g.fill();}
      if(model==='r1'){del('ERA',1.62,0,96,ct(L.body)==='#ffffff'?'#fff':L.s2,true);del('BORN TO RALLY',1.05,0,46,L.s1,true);}
      else if(model==='r2'){del('NORTE',1.52,0,104,L.s1===L.body?tinta:L.s1,true);del('BORN TO RALLY',1.80,0,34,tinta,true,'italic 800');}
      else{pol([[2.1,-0.95],[2.1,0.95],[1.52,0.95],[1.36,0.70],[1.30,0.40],[1.40,0.33],[1.27,0.10],[1.36,-0.05],[1.26,-0.30],[1.38,-0.45],[1.33,-0.70],[1.50,-0.95]],L.s1);camino(q([[1.52,0.95],[1.36,0.70],[1.30,0.40],[1.40,0.33],[1.27,0.10],[1.36,-0.05],[1.26,-0.30],[1.38,-0.45],[1.33,-0.70],[1.50,-0.95]]));g.lineWidth=6;g.strokeStyle='#fff';g.stroke();del('VOLTA',1.56,0,132,ct(L.s1),true,'900');}
      { // parasol del parabrisas, techo y luneta
        const xs=C.xt+0.055*(C.xa-C.xt)+0.082;g.fillStyle=model==='r1'?L.s1:'#14161a';g.fillRect(X(C.xt+0.02),Z(-0.6),(xs-C.xt+0.03)*T.tk,1.2*T.tk);del(model==='lino'?'LINO RALLY':'BORN TO RALLY',xs-0.018,0,34,'#fff',true,'italic 900');
        const cr=ct(L.roof||L.body);del(N9,-0.86,-0.27,150,cr,false,'900');del(N9,-0.86,0.27,150,cr,false,'900');del('ERA',-0.72,0,60,cr,false);
        const xl=C.xr+(C.xh-C.xr)*0.42;del('ERA GAMES',xl-0.02,0,40,'#ffffff',false,'italic 800');}
      g.fillStyle='rgba(150,126,90,0.10)';for(let k=0;k<700;k++)g.fillRect(rnd()*1440,T.ty+rnd()*672,1+rnd()*2,1+rnd()*2);g.restore();}
    for(const sg of [1,-1]){ // ventanillas: nombres y dorsal
      const y0=T.gy+(sg>0?0:T.gh+6),X=x=>T.gx+(sg>0?x-T.gx0:0.93-x)*T.gk,Y=y=>y0+(T.gy1-y)*T.gk;g.save();g.beginPath();g.rect(T.gx,y0,1238,T.gh);g.clip();
      {g.lineCap='round';const l=(P,w,c)=>{camino(P.map(([x,y])=>[X(x),Y(y)]));g.lineWidth=w;g.strokeStyle=c;g.stroke();};const jl='rgba(176,186,200,0.30)';l([[0.62,0.98],[0.06,1.36],[-1.0,1.37]],10,jl);l([[C.bp+0.02,1.38],[C.bp-0.55,0.95]],10,jl);l([[C.bp-0.1,0.98],[C.xc-0.1,1.36]],10,jl);l([[-0.28,0.95],[-0.34,1.16],[-0.24,1.27],[-0.12,1.24],[-0.08,1.1],[0.06,0.98]],22,'rgba(12,13,16,0.75)');}
      const wx_=(C.bp+C.xc)/2-0.02;if(model==='lino'){txt(N9,X(-0.86),Y(1.13),88,'#ffffff','center','900');}else{txt(N9,X(wx_-0.12),Y(1.12),96,'#d9ff3a','center','900');txt('EQUIPO ERA',X(wx_+0.14),Y(1.19),26,'#fff','center','italic 800');}
      txt('BORN TO RALLY',X(0.02),Y(1.28),20,'#fff','center','italic 800');g.restore();}
    { // cara de la rueda: llanta con letras, freno detrás y rin
      const cx=T.rx,cy=T.ry,R=256,rim=L.rim||D.rim,arc=(r,c)=>{g.beginPath();g.arc(cx,cy,r*R,0,7);g.fillStyle=c;g.fill();};g.save();
      arc(1.03,'#101114');for(let k=0;k<60;k++){g.strokeStyle='rgba(60,63,70,0.5)';g.lineWidth=2;const a=k/60*6.283;g.beginPath();g.moveTo(cx+Math.cos(a)*R*0.97,cy+Math.sin(a)*R*0.97);g.lineTo(cx+Math.cos(a)*R*1.02,cy+Math.sin(a)*R*1.02);g.stroke();}
      g.strokeStyle='rgba(90,94,102,0.6)';g.lineWidth=2;for(const r of [0.835,0.965]){g.beginPath();g.arc(cx,cy,r*R,0,7);g.stroke();}
      const letras=(t,a0,c,px)=>{g.font='italic 900 '+px+'px '+f;g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';let w=0;for(const h of t)w+=g.measureText(h).width+1;let a=a0-w/2/(0.9*R);for(const h of t){const q=(g.measureText(h).width+1)/(0.9*R);a+=q/2;g.save();g.translate(cx+Math.cos(a)*0.9*R,cy+Math.sin(a)*0.9*R);g.rotate(a+Math.PI/2);g.fillText(h,0,1);g.restore();a+=q/2;}};
      for(const [t,a,c] of [['VOLTA',-1.57,'#ffd21a'],['RALLY 18"',0.52,'#e8eaee'],['VOLTA',2.62,'#ffd21a']])letras(t,a,c,30);
      arc(0.80,'#0a0b0d');arc(0.60,'#6d727b');arc(0.57,'#8b9099');for(let k=0;k<24;k++){const a=k/24*6.283;g.beginPath();g.arc(cx+Math.cos(a)*0.47*R,cy+Math.sin(a)*0.47*R,3.4,0,7);g.fillStyle='#2b2e34';g.fill();}arc(0.36,'#1a1c21');
      g.beginPath();g.arc(cx,cy,0.62*R,-0.75,0.35);g.arc(cx,cy,0.40*R,0.35,-0.75,true);g.closePath();g.fillStyle=model==='r2'?'#22252b':'#d32a1c';g.fill();
      // rin: plato macizo con ventanas recortadas
      const n=model==='r1'?12:model==='r2'?15:8,r0=model==='r2'?0.45:0.27,r1=0.735,fr_=model==='r1'?0.60:model==='r2'?0.62:0.62;const c2=canvasTex(520,520,h=>{h.translate(260,260);const gr=h.createRadialGradient(-60,-90,20,0,0,215);const m=(c,k)=>{c=hex(c);return `rgb(${c.map(v=>Math.round(clamp(v*k,0,1)*255)).join(',')})`;};gr.addColorStop(0,m(rim,1.12));gr.addColorStop(0.7,m(rim,1.0));gr.addColorStop(1,m(rim,0.84));h.fillStyle=gr;h.beginPath();h.arc(0,0,0.80*R,0,7);h.fill();
        h.globalCompositeOperation='destination-out';for(let k=0;k<n;k++){h.save();h.rotate(k/n*6.28319);const w1=Math.PI/n*r1*R*fr_*2,w0=Math.PI/n*r0*R*fr_*(model==='r2'?1.5:1.7),a=r0*R,b_=r1*R,e=Math.min(w0,w1)*0.42;h.beginPath();h.moveTo(a+e,-w0/2);h.lineTo(b_-e*1.5,-w1/2);h.quadraticCurveTo(b_,-w1/2,b_,-w1/2+e*1.5);h.lineTo(b_,w1/2-e*1.5);h.quadraticCurveTo(b_,w1/2,b_-e*1.5,w1/2);h.lineTo(a+e,w0/2);h.quadraticCurveTo(a,w0/2,a,0);h.quadraticCurveTo(a,-w0/2,a+e,-w0/2);h.fill();h.restore();
          if(model==='lino'){h.save();h.rotate((k+0.5)/n*6.28319);h.beginPath();h.ellipse(0.60*R,0,0.11*R,0.022*R,0,0,7);h.fill();h.restore();}}
        h.globalCompositeOperation='source-atop';h.strokeStyle='rgba(0,0,0,0.28)';h.lineWidth=5;h.beginPath();h.arc(0,0,0.755*R,0,7);h.stroke();h.strokeStyle='rgba(255,255,255,0.55)';h.lineWidth=4;h.beginPath();h.arc(0,0,0.785*R,0,7);h.stroke();
        for(let k=0;k<260;k++){h.fillStyle='rgba(120,94,60,0.16)';const a=k*2.4,r=0.8*R*Math.sqrt((k%97)/97);h.beginPath();h.arc(Math.cos(a)*r,Math.sin(a)*r,2+(k%5),0,7);h.fill();}});
      g.shadowColor='rgba(0,0,0,0.75)';g.shadowBlur=10*esc;g.shadowOffsetY=4*esc;g.drawImage(c2,cx-260,cy-260);g.shadowColor='transparent';
      arc(0.215,'#2a2d33');arc(0.20,'#3b3f47');for(let k=0;k<5;k++){const a=k/5*6.283-1.57;g.beginPath();g.arc(cx+Math.cos(a)*0.135*R,cy+Math.sin(a)*0.135*R,9,0,7);g.fillStyle='#c3c8d0';g.fill();g.lineWidth=2;g.strokeStyle='#15171b';g.stroke();}arc(0.06,'#15171b');g.restore();}
    g.save();g.translate(T.mx,0); // piezas de la cabina: fibra, hoja de notas y pantalla
      g.save();g.beginPath();g.rect(668,1854,304,190);g.clip();for(let y=0;y<48;y++)for(let x=0;x<76;x++){const o=(x+y)%4<2;g.fillStyle=o?'rgba(16,18,22,0.5)':'rgba(130,138,150,0.1)';g.fillRect(668+x*4,1854+y*4,4,4);}g.restore();
      g.fillStyle='#f3ecd2';g.fillRect(983,1854,304,190);g.strokeStyle='rgba(70,110,170,0.35)';g.lineWidth=1.5;for(let y=0;y<7;y++){g.beginPath();g.moveTo(985,1880+y*25);g.lineTo(1285,1880+y*25);g.stroke();}
      g.font='700 25px Kalam,cursive';g.textAlign='left';g.fillStyle='#1b2556';['L4 long  60','! HP right','R3 into L5','80  crest','L2  dont cut','R6 long 100'].forEach((t_,k)=>g.fillText(t_,1000+(k%2)*8,1868+k*30));
      g.fillStyle='#0b0f14';g.fillRect(1621,1854,423,190);g.fillStyle='#12202b';g.fillRect(1630,1862,405,40);txt('BORN TO RALLY',1735,1884,26,'#ffcc00','center','italic 900');txt('STAGE',1980,1884,24,'#7f93a5','center','800');
      [['OIL','92°',0.62,'#5fd38d'],['H2O','88°',0.55,'#5fd38d'],['FUEL','31 L',0.48,'#ffcc00'],['BOOST','1.4',0.8,'#ff5a3c']].forEach(([a,v,k,c],i)=>{const x=1640+(i%2)*200,y=1922+(i>>1)*58;txt(a,x,y,21,'#8ea2b4','left','700');txt(v,x+178,y,27,'#eef3f7','right','800');g.fillStyle='#1d2a35';g.fillRect(x,y+17,178,10);g.fillStyle=c;g.fillRect(x,y+17,178*k,10);});
    g.restore();g.clearRect(0,0,6,6);
  });
  const gl=GL.gl;gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);const t=GL.tex(cv,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);return t;}
"""+s[j:]
i=s.index("function placa(g,x){") if "function placa(g,x){" in s else -1
if i>=0: j=s.index("\n",i); s=s[:i]+s[j+1:]
i=s.index("const CT={W:2048,"); j=s.index("\n",i); s=s[:i]+s[j+1:]
for a,b in [("(672+(k%5)*48","(CT.mx+672+(k%5)*48"),("const U0=1627/CT.W,U1=2038/CT.W","const U0=(CT.mx+1627)/CT.W,U1=(CT.mx+2038)/CT.W"),("[987/CT.W,2040/CT.H,1283/CT.W,2040/CT.H,1283/CT.W,1858/CT.H,987/CT.W,1858/CT.H]","[(CT.mx+987)/CT.W,2040/CT.H,(CT.mx+1283)/CT.W,2040/CT.H,(CT.mx+1283)/CT.W,1858/CT.H,(CT.mx+987)/CT.W,1858/CT.H]")]: r(a,b)
# brillo según lo que se ve (pintura o plástico), no según el color de base
r("osc=(1.0-smoothstep(0.12,0.24,max(vC.r,max(vC.g,vC.b))))*(1.0-vid)","osc=(1.0-smoothstep(0.06,0.17,max(b.r,max(b.g,b.b))))*(1.0-vid)")
r("*(1.0-0.45*calca);b*=","*(1.0-0.12*calca);b*=")
# decoración de equipo: distinta para cada coche
r("function buildCar(L,model){model=CAR_DEF[model]?model:'r2';","function buildCar(L,model){model=CAR_DEF[model]?model:'r2';if(L.por)L=Object.assign({},L,L.por[model]);")
r("rimC=hex(D.rim)","rimC=hex(L.rim||D.rim)")
r(" {id:'granate',need:['c',4],body:'#7a0f2b',s1:'#d8b23a',s2:'#fff3c4',roof:'#d8b23a'},"," {id:'granate',need:['c',4],body:'#7a0f2b',s1:'#d8b23a',s2:'#fff3c4',roof:'#d8b23a'},\n {id:'equipo',body:'#8fb6e6',s1:'#ff4a2a',s2:'#141d3d',por:{r1:{body:'#74a6e6',s1:'#ff3a1c',s2:'#0f1838',roof:'#0f1838',rim:'#ff3a1c'},r2:{body:'#a9dc08',s1:'#14171a',s2:'#14171a',roof:'#14171a',rim:'#f4f5f7'},lino:{body:'#8f96a0',s1:'#dc1a14',s2:'#22252b',rim:'#f4f5f7'}}}, // la de cada equipo, según el coche")
r("'Rosa','Lima','Granate');","'Rosa','Lima','Granate','Equipo');"); r("'Pink','Lime','Maroon');","'Pink','Lime','Maroon','Works team');")

i=s.index("  const annulus=(rIn,rOut,y,col,s)=>"); j=s.index("  w.xform(0,v=>[v[0],v[2],v[1]]);",i)
s=s[:i]+"""  for(const sg of [1,-1]){const N=36,PF=[[1.0,-0.035],[0.985,-0.012],[0.95,0.0],[0.82,0.002],[0.805,0.009],[0.775,0.006],[0.74,-0.016],[0.30,-0.050],[0.24,-0.030],[0,-0.026]],P=(k,q)=>{const a=k/N*6.28319;return [Math.cos(a)*PF[q][0]*wr,sg*(tw+PF[q][1]),Math.sin(a)*PF[q][0]*wr];},U=(k,q)=>{const a=k/N*6.28319,r=PF[q][0]*256;return [(CT.rx+sg*Math.cos(a)*r)/CT.W,(CT.ry-Math.sin(a)*r)/CT.H];};
    for(let q=0;q<PF.length-1;q++)for(let k=0;k<N;k++){const e=[[k,q],[k+1,q],[k+1,q+1],[k,q+1]];w.quad(...e.map(v=>P(...v)),[0.2,0.2,0.2],[0,-sg,0],e.flatMap(v=>U(...v)));}}
"""+s[j:]
r("  w.cyl(wr*0.7,wr*0.7,-tw+0.045,tw-0.045,22,well,well);","")
i=s.index("  w.cyl(wr,wr,-tw+0.035,tw-0.035,30,tyre"); j=s.index("\n",i); s=s[:i]+"  {const N=36;for(let k=0;k<N;k++){const a0=k/N*6.28319,a1=(k+1)/N*6.28319,t=tw-0.035;w.quad([Math.cos(a0)*wr,-t,Math.sin(a0)*wr],[Math.cos(a1)*wr,-t,Math.sin(a1)*wr],[Math.cos(a1)*wr,t,Math.sin(a1)*wr],[Math.cos(a0)*wr,t,Math.sin(a0)*wr],tyre,[0,0,0]);}}"+s[j:]
i=s.index("  for(const [wx,wz,fr] of carMesh.wl){"); j=s.index("}\n}",i)
s=s[:i]+"  if(p.u.uGloss){gl.uniform1f(p.u.uGloss,0.7);gl.uniform1f(p.u.uUseTex,1);gl.uniform1f(p.u.uDet,4);gl.bindTexture(gl.TEXTURE_2D,carMesh.tex);}\n"+s[i:j]+"}\n  if(p.u.uGloss){gl.uniform1f(p.u.uGloss,0);gl.uniform1f(p.u.uUseTex,0);gl.uniform1f(p.u.uDet,0);}\n}"+s[j+3:]

# en la prueba, la primera vez se estrena la decoración de equipo
r("applyLang();applyGasBtn();prgFixLivery();","if(!store.get('equipoPrueba',0)){store.set('equipoPrueba',1);settings.livery=LIVERIES.length-1;saveSettings();}\n  applyLang();applyGasBtn();prgFixLivery();")

r("if(uDet>3.5){calca=tx.a;","if(uDet>3.5){calca=tx.a;len=smoothstep(0.80,0.83,tx.a)*(1.0-smoothstep(0.89,0.93,tx.a));luz=max(luz,len*smoothstep(0.80,0.85,min(tx.r,min(tx.g,tx.b)))*vec3(1.25,1.28,1.32));")
r("calca=0.0;vec3 luz","calca=0.0,len=0.0;vec3 luz")
r("max(b.r,max(b.g,b.b))))*(1.0-vid)","max(b.r,max(b.g,b.b))))*(1.0-vid)*(1.0-len)")
r("brl=uGloss*mix(mix(1.0,0.3,osc),1.5,vid)","brl=uGloss*mix(mix(1.35,0.3,osc),1.5,max(vid,len))")
r("mix(0.085,0.2,vid)+0.6*fr","mix(0.05,0.2,max(vid,len*0.8))+mix(0.36,0.6,max(vid,len))*fr")
r("suaviza(b,0.7);","suaviza(b,0.86);")
r("mix(90.0,320.0,vid))*mix(0.8,2.2,vid)","mix(140.0,320.0,vid))*mix(0.55,2.2,vid)")
r("*vec3(1.25,1.28,1.32));","*vec3(1.25,1.28,1.32));if(len>0.0&&tx.r>tx.g+0.25){luz=max(luz,len*tx.rgb*0.75);len*=0.35;}")
# el cristal sólo existe en la zona de faros y pilotos (si no, los bordes suavizados de las franjas brillaban a puntitos)
r("uniform float uDet;uniform float uATC;","uniform float uDet;uniform vec4 uLen;uniform vec2 uLenV;uniform float uATC;")
r("*(1.0-smoothstep(0.89,0.93,tx.a));luz=","*(1.0-smoothstep(0.89,0.93,tx.a));{float fila=step(uLenV.x,vUV.y),v=vUV.y-fila*uLenV.x,up=mix(vUV.x,uLenV.y-vUV.x,fila);len*=step(v,0.19)*max(step(uLen.x,up)*step(up,uLen.y),step(uLen.z,up)*step(up,uLen.w));}luz=")
r("return {lights,Fz:{CO,zAt,borde}};}","return {lights,Fz:{CO,zAt,borde,len:[0.44,1.06,S_-1.12,S_-0.36].map(v=>v*T.k/T.W),lenV:[(T.h+4)/T.H,S_*T.k/T.W]}};}")
r("return {tex:calcaTex(L,D,C,model,Fz),","return {len:Fz.len,lenV:Fz.lenV,tex:calcaTex(L,D,C,model,Fz),")
r("gl.uniform1f(p.u.uGloss,1);gl.uniform1f(p.u.uUseTex,1);gl.uniform1f(p.u.uDet,4);","gl.uniform1f(p.u.uGloss,1);gl.uniform4fv(p.u.uLen,carMesh.len);gl.uniform2fv(p.u.uLenV,carMesh.lenV);gl.uniform1f(p.u.uUseTex,1);gl.uniform1f(p.u.uDet,4);")
r("{gl.uniform1f(p.u.uGloss,0.7);","{gl.uniform1f(p.u.uGloss,0.7);gl.uniform4f(p.u.uLen,9,9,9,9);")
r("CM3);\n  gl.uniform1f(p.u.uUseTex,1);gl.uniform1f(p.u.uDet,4);","CM3);\n  gl.uniform4f(p.u.uLen,9,9,9,9);gl.uniform1f(p.u.uUseTex,1);gl.uniform1f(p.u.uDet,4);")
