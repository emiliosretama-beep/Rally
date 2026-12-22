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
 r2:{wr:0.33,tw:0.108,wz:0.775,wx:[1.27,-1.29],rim:'#f4f5f7',spokes:15,skirt:'#17191d',arch:0.375,
  F:{plan:[[-1.99,0],[-1.985,0.30],[-1.955,0.56],[-1.86,0.735],[-1.66,0.80],[-1.2,0.815],[-0.4,0.815],[0.5,0.815],[1.2,0.81],[1.62,0.785],[1.86,0.69],[2.0,0.50],[2.06,0.26],[2.075,0]],
   top:[[-2,1.01],[-1.3,0.995],[-0.3,0.955],[0.7,0.92],[1.2,0.872],[1.6,0.798],[1.9,0.725],[2.1,0.70]],bot:[[-2,0.25],[-1.6,0.21],[-0.9,0.165],[0.9,0.165],[1.6,0.165],[2.1,0.155]],
   capo:[[0.6,0.995],[1.0,0.965],[1.4,0.905],[1.75,0.822],[1.98,0.73]],fl:0.085,sh:0.10,fr:[0.13,0.5],rr:[0.09,0.6]},
  cab:{xa:0.80,yb:0.905,xt:0.08,yr:1.405,wt:0.53,xr:-1.36,yr2:1.355,wr2:0.52,xh:-1.80,yh:0.985,bp:-0.36,xc:-1.10,gf:0.72}},
 r1:{wr:0.335,tw:0.118,wz:0.815,wx:[1.31,-1.32],rim:'#e9c45a',spokes:12,skirt:'#15171b',arch:0.385,
  F:{plan:[[-1.98,0],[-1.975,0.32],[-1.94,0.60],[-1.85,0.78],[-1.66,0.84],[-1.2,0.85],[-0.4,0.84],[0.5,0.84],[1.2,0.85],[1.62,0.83],[1.88,0.735],[2.04,0.54],[2.11,0.28],[2.13,0]],
   top:[[-2,1.005],[-1.3,0.99],[-0.3,0.95],[0.7,0.91],[1.2,0.85],[1.6,0.775],[1.9,0.705],[2.15,0.665]],bot:[[-2,0.24],[-1.6,0.2],[-0.9,0.155],[0.9,0.155],[1.6,0.15],[2.15,0.135]],
   capo:[[0.6,0.985],[1.0,0.95],[1.4,0.878],[1.75,0.79],[2.02,0.695]],fl:0.125,sh:0.12,fr:[0.15,0.46],rr:[0.10,0.6]},
  cab:{xa:0.86,yb:0.89,xt:0.10,yr:1.385,wt:0.535,xr:-1.34,yr2:1.335,wr2:0.52,xh:-1.82,yh:0.965,bp:-0.36,xc:-1.08,gf:0.70}},
 lino:{wr:0.32,tw:0.104,wz:0.745,wx:[1.22,-1.25],rim:'#f1f2f4',spokes:8,skirt:null,arch:0.362,
  F:{plan:[[-1.88,0],[-1.87,0.30],[-1.83,0.54],[-1.72,0.70],[-1.5,0.765],[-1.1,0.78],[-0.4,0.78],[0.5,0.78],[1.1,0.775],[1.5,0.735],[1.76,0.62],[1.92,0.43],[1.99,0.22],[2.005,0]],
   top:[[-1.9,0.99],[-1.2,0.98],[-0.3,0.94],[0.7,0.905],[1.1,0.85],[1.5,0.765],[1.8,0.655],[2.02,0.60]],bot:[[-1.9,0.27],[-1.5,0.23],[-0.9,0.2],[0.9,0.2],[1.5,0.19],[2.05,0.175]],
   capo:[[0.6,0.965],[1.0,0.93],[1.35,0.865],[1.65,0.765],[1.88,0.645]],fl:0.09,sh:0.115,fr:[0.17,0.5],rr:[0.09,0.6]},
  cab:{xa:0.80,yb:0.90,xt:0.14,yr:1.385,wt:0.50,xr:-1.18,yr2:1.34,wr2:0.49,xh:-1.70,yh:0.955,bp:-0.52,xc:-1.22,gf:0.74}}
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
const CT={W:4096,H:2048,mx:2052,k:740,y1:1.02,h:636,tk:352,tx0:-2.02,tz0:-0.95,ty:1290,gk:425,gx:1470,gy:1290,gh:236,gx0:-1.98,gy1:1.44};
function carroceria(b,L,D,C,model,Q){const {body,s1,s2,glass,black,carbon,white,roof,skirt,dark}=Q,F=D.F,T=CT,CO=contorno(F.plan),S_=CO.S,mix=(p,q,t)=>p+(q-p)*t,ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);},wx=D.wx,Ra=D.arch,wr=D.wr;
  const UV=(sg,s,y)=>[(sg>0?s:S_-s)*T.k/T.W,((sg>0?0:T.h+4)+(T.y1-y)*T.k)/T.H],UT=(x,z)=>[(x-T.tx0)*T.tk/T.W,(T.ty+(z-T.tz0)*T.tk)/T.H],UG=(sg,x,y)=>[(T.gx+(sg>0?x-T.gx0:0.93-x)*T.gk)/T.W,(T.gy+(sg>0?0:T.gh+6)+(T.gy1-y)*T.gk)/T.H];
  // ensanche de las aletas: nace del arco y se funde con la puerta y el hombro
  const flare=(x,y)=>{let f=0;for(const w of wx){const dx=Math.abs(x-w),e=model==='r1'?ss(0.62,0.40,dx)*ss(0.865,0.74,y):ss(0.66,0.30,dx)*ss(0.88,0.62,y);f=Math.max(f,e);}return f*F.fl;};
  // hundidos del frontal (parrilla y tomas), en metros: vx desde el centro
  const hund=(vx,y)=>{let h=0;for(const [a,c,y0,y1,d] of HUNDE[model])h=Math.max(h,d*ss(a-0.03,a+0.02,vx)*ss(c+0.03,c-0.02,vx)*ss(y0-0.025,y0+0.02,y)*ss(y1+0.025,y1-0.02,y));return h;};
  const punto=(s,t)=>{const a=CO.at(s),y0=cur(F.bot,a.x),y1=cur(F.top,a.x),y=mix(y0,y1,t),wF=Math.max(0,a.nx),wR=Math.max(0,-a.nx),wS=Math.max(0,1-wF*wF-wR*wR);
    let e=wS*(0.055*Math.pow(Math.max(0,1-t/0.2),2)+F.sh*Math.pow(Math.max(0,(t-0.7)/0.3),2.2)+0.022*Math.exp(-Math.pow((t-0.38)/0.17,2))-0.012*Math.exp(-Math.pow((t-0.66)/0.07,2)));
    e+=wF*(0.05*Math.pow(Math.max(0,1-t/0.22),2)+F.fr[0]*Math.pow(Math.max(0,(t-F.fr[1])/(1-F.fr[1])),1.5));e+=wR*(0.06*Math.pow(Math.max(0,1-t/0.3),2)+F.rr[0]*Math.pow(Math.max(0,(t-F.rr[1])/(1-F.rr[1])),1.4)-0.02*ss(0.42,0.5,t)*ss(0.62,0.54,t));
    if(wF>0.15)e+=hund(S_-s,y)*Math.min(1,wF*1.6);const f=flare(a.x,y)*Math.min(1,a.nz*1.3);return [a.x-a.nx*(e-f),y,Math.max(0,a.z-a.nz*(e-f))];};
  const zAt=(x,y)=>{const s=CO.de(x),y0=cur(F.bot,x),y1=cur(F.top,x);return punto(s,clamp((y-y0)/(y1-y0),0,1))[2];};
  // ---- costado desenrollado
  const EST=[];{const d=[[0,0.95,0.055],[0.95,S_-1.25,0.062],[S_-1.25,S_,0.034]];for(const [a,c,h] of d){const n=Math.round((c-a)/h);for(let k=0;k<n;k++)EST.push(a+(c-a)*k/n);}EST.push(S_);}
  const NV=20,G=EST.map(s=>{const col=[];for(let j=0;j<=NV;j++){const p=punto(s,j/NV);let ins=false;let ss_=s;if(CO.at(s).nz>0.55)for(const w of wx){const dx=p[0]-w,dy=p[1]-wr,d=Math.hypot(dx,dy);if(d<Ra){ins=true;const q=Ra/Math.max(d,1e-4);p[0]=w+dx*q;p[1]=Math.max(wr-Ra*0.35,wr+dy*q);p[2]=zAt(p[0],Math.max(p[1],cur(F.bot,p[0])));ss_=CO.de(p[0]);}}col.push({p,ins,s:ss_});}return col;});
  for(const sg of [1,-1])for(let i=0;i<G.length-1;i++)for(let j=0;j<NV;j++){const q=[G[i][j],G[i+1][j],G[i+1][j+1],G[i][j+1]];if(q.every(v=>v.ins))continue;const P=q.map(v=>[v.p[0],v.p[1],v.p[2]*sg]);
    b.quad(P[0],P[1],P[2],P[3],body,[clamp((P[0][0]+P[1][0])/2,-1.4,1.4),0.55,0],q.flatMap(v=>UV(sg,v.s,v.p[1])));}
  // ---- arcos: labio, paso de rueda y fondo
  for(const sg of [1,-1])for(const w of wx){const N=26,A=k=>-0.42+(Math.PI+0.84)*k/N,P=(k,r,z)=>[w+Math.cos(A(k))*r,wr+Math.sin(A(k))*r,z*sg],zs=k=>{const p=P(k,Ra,0);return zAt(p[0],Math.max(p[1],cur(F.bot,p[0])));};
    for(let k=0;k<N;k++){const z0=zs(k),z1=zs(k+1),c=[w,wr,0.7*sg],in_=[w,wr,2*sg];
      b.quad(P(k,Ra-0.004,z0+0.004),P(k+1,Ra-0.004,z1+0.004),P(k+1,Ra-0.012,z1-0.03),P(k,Ra-0.012,z0-0.03),model==='r1'?s2:body,[w,wr+2,0]);
      b.quad(P(k,Ra-0.012,z0-0.03),P(k+1,Ra-0.012,z1-0.03),P(k+1,Ra-0.012,0.42),P(k,Ra-0.012,0.42),black,[w,wr+3,0]);b.tri([w,wr,0.43*sg],P(k,Ra,0.43),P(k+1,Ra,0.43),black,[w,wr,-3*sg]);}}
  // ---- tapas: capó, hombro y remate trasero, siguiendo el borde superior
  const BT=G.map(c=>c[NV].p),borde=x=>{let i=0;while(i<BT.length-2&&BT[i+1][0]<x)i++;const a=BT[i],c=BT[i+1],t=clamp((x-a[0])/Math.max(1e-6,c[0]-a[0]),0,1);return [mix(a[1],c[1],t),mix(a[2],c[2],t)];},xm=BT[BT.length-1][0],xn=BT[0][0];
  const gw=x=>borde(x)[1]-0.03,yb=x=>borde(x)[0]+0.012,Wc=[-1,-0.93,-0.8,-0.6,-0.4,-0.2,0,0.2,0.4,0.6,0.8,0.93,1];
  const capoY=(x,w)=>{const [ye]=borde(x),yc=Math.max(ye,cur(F.capo,x)),a=Math.abs(w);let y=ye+(yc-ye)*(1-Math.pow(a,2.6));if(model!=='lino')y+=0.012*Math.exp(-Math.pow((a-0.62)/0.09,2))*ss(xm-0.05,xm-0.5,x);return y;};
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
   if(model==='r1'){const y=1.33;ala(-1.72,-2.06,y,0.055,0.80,0.028,s2);ala(-1.98,-2.17,y+0.12,0.06,0.80,0.02,s1,8);
     for(const sg of [1,-1]){b.hexa([[-1.66,y-0.13,sg*0.80],[-2.16,y-0.10,sg*0.80],[-2.16,y-0.10,sg*0.815],[-1.66,y-0.13,sg*0.815],[-1.74,y+0.09,sg*0.80],[-2.22,y+0.23,sg*0.80],[-2.22,y+0.23,sg*0.815],[-1.74,y+0.09,sg*0.815]],s2);barra(b,[-1.60,1.17,sg*0.36],[-1.86,y+0.02,sg*0.36],0.03,0.10,carbon,4,10);}}
   else if(model==='r2'){const y=1.375;ala(-1.38,-1.86,y,0.035,0.64,0.03,roof);for(const sg of [1,-1])b.hexa([[-1.44,y-0.11,sg*0.64],[-1.90,y-0.07,sg*0.66],[-1.90,y-0.07,sg*0.672],[-1.44,y-0.11,sg*0.652],[-1.44,y+0.03,sg*0.64],[-1.92,y+0.10,sg*0.66],[-1.92,y+0.10,sg*0.672],[-1.44,y+0.03,sg*0.652]],body);for(const z of [-0.3,0.3])barra(b,[-1.42,1.30,z],[-1.62,y+0.02,z],0.02,0.07,carbon,4,8);}
   else{const y=1.36;ala(-1.30,-1.80,y+0.02,0.075,0.60,0.035,body);for(const sg of [1,-1]){b.hexa([[-1.30,y-0.16,sg*0.56],[-1.74,y-0.20,sg*0.64],[-1.74,y-0.20,sg*0.67],[-1.30,y-0.16,sg*0.59],[-1.32,y+0.045,sg*0.56],[-1.84,y+0.13,sg*0.60],[-1.84,y+0.13,sg*0.63],[-1.32,y+0.045,sg*0.59]],body);}}}
  // escape y luces
  const ex=[xn-0.03,0.30,model==='r1'?0.0:model==='r2'?0.0:0.42];{const m=b.mark();b.cyl(0.05,0.05,ex[0]-0.06,ex[0]+0.2,16,hex('#8b8f96'));b.xform(m,(v,n)=>n?[v[1],v[0],v[2]]:[v[1],v[0]+ex[1],v[2]+ex[2]]);disco(b,ex[0]-0.063,ex[1],ex[2],0.041,black,-1);}
  const fl_=FARO[model],pf=v=>{const s=S_-v[0],a=CO.at(s);return [a.x+0.03,v[1],a.z];},h=pf(fl_.c),tr=PILOTO[model],at_=CO.at(tr[0]);
  const lights={head:[[h[0],h[1],h[2],0.5],[h[0],h[1],-h[2],0.5]],pod:[],tail:[[at_.x-0.05,tr[1],at_.z,0.34],[at_.x-0.05,tr[1],-at_.z,0.34]],exh:ex};
  return {lights,Fz:{CO,zAt,borde}};}
"""+s[j:]
# ---------- pintura ----------
i=s.index("function calcaUV(g,R,xB,xF){"); j=s.index("function suaviza(g,ct){",i)
s=s[:i]+"""// frontal y zaga, en metros desde el centro (d, siguiendo la chapa) y altura. HUNDE: tomas hundidas [d0,d1,y0,y1,fondo]
const HUNDE={r1:[[-1,0.47,0.30,0.585,0.05],[0.64,0.88,0.26,0.46,0.045]],r2:[[-1,0.42,0.535,0.665,0.035],[-1,0.62,0.27,0.42,0.05],[0.76,0.94,0.29,0.45,0.04]],lino:[[-1,0.48,0.26,0.405,0.055]]};
const FARO={r1:{c:[0.78,0.62],p:[[0.49,0.555],[0.53,0.62],[0.78,0.655],[1.08,0.725],[1.36,0.775],[1.18,0.685],[0.96,0.60],[0.70,0.54]]},
 r2:{c:[0.74,0.635],p:[[0.485,0.585],[0.49,0.662],[0.72,0.68],[0.98,0.722],[1.13,0.735],[1.06,0.665],[0.92,0.605],[0.70,0.575]]},
 lino:{c:[0.62,0.56],p:[[0.33,0.50],[0.39,0.565],[0.62,0.628],[0.90,0.712],[1.13,0.785],[1.08,0.68],[0.92,0.57],[0.70,0.485],[0.47,0.455]]}};
const PILOTO={r1:[0.72,0.84,[[0.42,0.80],[0.44,0.875],[0.86,0.90],[1.04,0.88],[0.92,0.82],[0.62,0.785]]],r2:[0.66,0.84,[[0.40,0.79],[0.42,0.885],[0.80,0.905],[1.04,0.875],[0.96,0.80],[0.74,0.80],[0.68,0.76],[0.44,0.76]]],lino:[0.70,0.76,[[0.52,0.62],[0.54,0.89],[0.72,0.92],[0.92,0.90],[0.88,0.70],[0.76,0.60]]]};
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
      if(model==='r1'){
        pol(q([[2.2,0.1],[2.2,0.47],[1.80,0.47],[1.70,0.40],[1.0,0.30],[-0.6,0.30],[-1.15,0.62],[-1.02,1.02],[-2.1,1.02],[-2.1,0.1]]),L.s2);
        pol(q([[1.75,0.80],[1.05,0.90],[0.66,0.92],[0.40,0.52],[-0.10,0.345],[-0.72,0.335],[-1.16,0.68],[-1.05,1.02],[-1.20,1.02],[-1.34,0.70],[-0.86,0.27],[0.0,0.265],[0.62,0.36],[0.98,0.78],[1.30,0.82]]),L.s1);
        pol(q([[0.60,0.92],[0.545,0.92],[0.30,0.56],[-0.16,0.40],[-0.66,0.385],[-0.95,0.62],[-0.98,0.56],[-0.70,0.355],[-0.12,0.362],[0.36,0.53]]),L.s2);
        g.strokeStyle=L.s2;g.lineWidth=7;g.lineJoin='miter';for(const P of [[[-0.94,0.86],[-0.74,0.86],[-0.66,0.80],[-0.50,0.80]],[[-0.94,0.81],[-0.78,0.81],[-0.68,0.735],[-0.44,0.735]],[[-0.90,0.70],[-0.72,0.70],[-0.66,0.655],[-0.52,0.655],[-0.46,0.61]],[[-0.28,0.88],[-0.12,0.88],[-0.06,0.835],[0.04,0.835]],[[-0.30,0.62],[-0.18,0.62],[-0.10,0.68],[0.06,0.68]],[[-0.82,0.61],[-0.62,0.61],[-0.56,0.565],[-0.36,0.565]]]){camino(q(P));g.stroke();for(const e of [q(P)[P.length-1]]){g.beginPath();g.arc(e[0],e[1],11,0,7);g.stroke();}}
        g.beginPath();g.arc(X(-0.34),Y(0.72),58,0,7);g.lineWidth=9;g.stroke();g.beginPath();g.arc(X(-0.34),Y(0.72),36,0,7);g.fillStyle=L.s1;g.fill();
        txt('BORN TO RALLY',X(-0.42),Y(0.455),62,ct(L.body)==='#ffffff'?'#fff':L.s2,'center','italic 900');txt('ERA',X(-1.46),Y(0.915),92,ct(L.s2));
      }else if(model==='r2'){
        pol(q([[0.92,0.1],[0.92,0.30],[0.45,0.34],[0.02,0.47],[-0.60,0.80],[-1.05,0.94],[-2.1,1.02],[-2.1,0.83],[-1.55,0.80],[-1.02,0.70],[-0.86,0.50],[-0.60,0.24],[-0.60,0.1]]),L.s1);
        for(const [a,w] of [[0.055,9],[0.095,5]])linea(q([[0.90,0.30+a],[0.45,0.34+a],[0.02,0.47+a],[-0.58,0.80+a*0.8]]),w,L.s1);
        pol(q([[0.86,0.88],[0.62,0.44],[0.50,0.46],[0.62,0.62],[0.30,0.48],[0.62,0.80],[0.52,0.80],[0.74,0.90]]),L.s1);
        txt('ERA',X(-0.02),Y(0.70),214,L.s1===L.body?tinta:L.s1);txt('NORTE',X(-0.52),Y(0.345),104,L.body);peg('COSTA ROCA',X(1.60),Y(0.62),38,L.s1,L.body);
      }else{
        pol(q([[0.92,0.1],[0.92,0.33],[0.55,0.365],[0.10,0.46],[-0.28,0.62],[-0.62,0.82],[-1.0,0.965],[-2,1.0],[-2,0.62],[-1.66,0.60],[-1.60,0.44],[-0.85,0.42],[-0.72,0.1]]),L.s1);
        linea(q([[0.92,0.35],[0.55,0.385],[0.10,0.48],[-0.28,0.64],[-0.62,0.84],[-1.0,0.985]]),7,'#ffffff');
        txt('LINO',X(-1.30),Y(0.83),150,L.s2===L.s1?'#fff':'#17191d');txt('ERA GAMES',X(-0.98),Y(0.52),46,ct(L.s1),'center','italic 800');peg('KAIRO',X(1.36),Y(0.80),34,L.s2,'#fff');
        let x=0.72;for(const t of ['VOLTA','NORTE','COSTA ROCA','TRAMO 3D']){txt(t,X(x),Y(0.275),40,ct(L.s1),'center','800');x-=0.34;}
      }
      // dorsal
      {const [nx,ny,w,h]=model==='r1'?[0.33,0.70,0.36,0.30]:model==='r2'?[-1.68,0.90,0.0,0.0]:[0.40,0.655,0.50,0.40],a=X(nx),c=Y(ny);if(w){const pw=w*T.k,ph=h*T.k;g.fillStyle='#f7f7f4';g.fillRect(a-pw/2,c-ph/2,pw,ph);g.strokeStyle='#14161a';g.lineWidth=5;g.strokeRect(a-pw/2,c-ph/2,pw,ph);g.fillStyle='#e10600';g.fillRect(a-pw/2+3,c-ph/2+3,pw-6,ph*0.2);txt('BORN TO RALLY',a,c-ph*0.39,ph*0.17,'#fff','center','italic 800');txt(N9,a,c+ph*0.12,ph*0.82,'#14161a','center','900');}}
      // juntas de puertas, tirador, tapa de gasolina, aletas
      {const f1=C.xa-0.06,b1=C.bp-(model==='lino'?0.02:0.0),cp=model==='lino'?0.80:0.795;
        junta(q([[f1-0.06,1.0],[f1,0.86],[f1+0.015,0.60],[f1-0.03,0.36],[f1-0.10,0.285],[b1+0.06,0.275],[b1+0.005,0.33],[b1,0.60],[b1,1.0]]));
        if(model!=='lino'){const r=D.wx[1]+D.arch;junta(q([[b1-0.012,0.275],[r+0.06,0.285],[r+0.045,0.40],[r-0.03,0.56],[r-0.16,0.70],[C.xc+0.0,0.82],[C.xc-0.02,1.0]]));}
        for(const x of model==='lino'?[b1+0.16]:[b1+0.15,C.xc+0.2]){g.fillStyle='#0c0d10';g.beginPath();g.ellipse(X(x),Y(cp),52,17,0,0,7);g.fill();g.fillStyle=lum(L.body)>0.5?'#30333a':'#50545c';g.fillRect(X(x)-46,Y(cp)-9,92,8);}
        g.beginPath();g.arc(X(D.wx[1]-0.12),Y(0.845),46,0,7);g.lineWidth=4;g.strokeStyle='rgba(6,7,9,0.8)';g.stroke();
        if(model!=='lino'){const u=D.wx[0]-D.arch-0.05;for(let k=0;k<4;k++){linea(q([[u-0.0,0.70-k*0.05],[u-0.09,0.715-k*0.05]]),16,'#0b0c0f');}}}
      // --- frontal
      const oscuro='#0a0b0e';
      if(model==='r1'){pol(qf([[0,0.62],[0.47,0.62],[0.52,0.54],[0.98,0.50],[1.25,0.36],[1.25,0.1],[0,0.1]]),L.s2);
        pol(qf([[0,0.205],[0.60,0.215],[0.98,0.27],[1.22,0.40],[1.22,0.335],[0.98,0.205],[0.60,0.165],[0,0.155]]),L.s1);
        suave(qf([[-0.3,0.60],[0.44,0.60],[0.515,0.515],[0.44,0.30],[0.30,0.275],[-0.3,0.27]]));g.fillStyle=oscuro;g.fill();g.save();g.clip();malla(FD(0)-420,Y(0.62),840,270,17,'rgba(120,128,142,0.5)');g.restore();g.lineWidth=7;g.strokeStyle=L.s2;g.stroke();
        camino(qf([[0.62,0.245],[0.90,0.275],[0.88,0.47],[0.68,0.40]]),1);g.fillStyle=oscuro;g.fill();txt('ERA',FD(0),Y(0.44),130,'#8e96a4','center','italic 900');peg('VOLTA',FD(0.98),Y(0.55),32,'#ffcc00','#14161a');}
      else if(model==='r2'){
        suave(qf([[-0.3,0.705],[0.40,0.705],[0.505,0.665],[0.42,0.515],[0.3,0.505],[-0.3,0.505]]));g.fillStyle='#1a1c21';g.fill();g.save();g.clip();for(let d=0.012;d<0.5;d+=0.031){g.fillStyle='#08090b';g.fillRect(Math.min(FD(d),FD(d+0.021)),Y(0.71),0.021*T.k,170);g.fillStyle='#868d98';g.fillRect(FD(d+0.026)-2,Y(0.71),4,170);}g.restore();g.lineWidth=9;g.strokeStyle='#2b2e35';g.stroke();g.lineWidth=3;g.strokeStyle='#a4abb6';g.stroke();
        suave(qf([[-0.3,0.455],[0.58,0.455],[0.70,0.37],[0.62,0.245],[0.4,0.235],[-0.3,0.235]]));g.fillStyle=oscuro;g.fill();g.save();g.clip();malla(FD(0)-560,Y(0.47),1120,190,15,'rgba(150,158,170,0.45)');g.restore();txt('ERA GAMES',FD(0),Y(0.355),92,'#c9ced6','center','900');
        camino(qf([[0.75,0.26],[0.99,0.295],[0.93,0.475],[0.785,0.415]]),1);g.fillStyle=oscuro;g.fill();}
      else{pol(qf([[0,0.215],[0.95,0.225],[0.95,0.1],[0,0.1]]),'#1b1d22');junta(qf([[0,0.462],[0.30,0.460],[0.45,0.448],[0.92,0.50],[1.12,0.62]]));
        suave(qf([[-0.3,0.425],[0.40,0.425],[0.545,0.375],[0.47,0.25],[0.3,0.24],[-0.3,0.24]]));g.fillStyle=oscuro;g.fill();g.save();g.clip();malla(FD(0)-420,Y(0.44),840,170,14,'rgba(150,158,170,0.5)');g.restore();g.lineWidth=5;g.strokeStyle='rgba(0,0,0,0.5)';g.stroke();txt('LINO',FD(0),Y(0.335),104,'#c9ced6','center','italic 900');
        g.beginPath();g.arc(FD(0.70),Y(0.335),34,0,7);g.fillStyle='#15171b';g.fill();g.beginPath();g.arc(FD(0.70),Y(0.335),23,0,7);g.fillStyle='#dfe5ea';g.fill();
        g.beginPath();g.ellipse(FD(0),Y(0.535),44,40,0,0,7);g.fillStyle='#2a2d33';g.fill();g.lineWidth=5;g.strokeStyle='#d6dae0';g.stroke();txt('L',FD(0),Y(0.533),56,'#e8ebef');}
      { // faro: carcasa negra, óptica y tira de luz
        const P=FARO[model].p,cx=P.reduce((a,p)=>a+p[0],0)/P.length,cy=P.reduce((a,p)=>a+p[1],0)/P.length,mini=k=>qf(P.map(([d,y])=>[cx+(d-cx)*k,cy+(y-cy)*k]));
        suave(qf(P));g.fillStyle='#07080a';g.fill();g.lineWidth=5;g.strokeStyle='rgba(0,0,0,0.9)';g.stroke();g.save();suave(mini(model==='lino'?0.93:0.9));g.clip();
        const gr=g.createLinearGradient(0,Y(0.78),0,Y(0.46));gr.addColorStop(0,model==='lino'?'#aeb8c4':'#4a525e');gr.addColorStop(0.5,model==='lino'?'#e9eef3':'#1d2127');gr.addColorStop(1,model==='lino'?'#8a94a1':'#5b6470');g.fillStyle=gr;g.fillRect(0,y0,W,T.h);
        for(const [d,y,r] of model==='lino'?[[0.50,0.525,34],[0.72,0.575,40],[0.92,0.655,26]]:model==='r2'?[[0.60,0.628,20],[0.75,0.641,21]]:[[0.64,0.596,19],[0.80,0.624,20]]){const x=FD(d),yy=Y(y);g.beginPath();g.arc(x,yy,r,0,7);g.fillStyle='#2a3038';g.fill();const rg=g.createRadialGradient(x-r*0.2,yy-r*0.25,r*0.1,x,yy,r*0.86);rg.addColorStop(0,'#ffffff');rg.addColorStop(0.5,'#dfe9f2');rg.addColorStop(1,'#6b7785');g.beginPath();g.arc(x,yy,r*0.84,0,7);g.fillStyle=rg;g.fill();}
        g.restore();if(model==='r1'){linea(qf([[0.545,0.612],[0.78,0.644],[1.08,0.712],[1.27,0.752]]),9,'#ffffff');linea(qf([[0.56,0.565],[0.70,0.553],[0.93,0.605]]),7,'#ffffff');}else if(model==='r2'){linea(qf([[0.505,0.60],[0.51,0.65],[0.72,0.668],[0.98,0.71]]),9,'#ffffff');linea(qf([[0.93,0.622],[1.04,0.676]]),8,'#ffb13c');}
        else linea(qf([[0.98,0.63],[1.06,0.70]]),12,'#ffb13c');}
      // --- zaga
      pol(qr([[0,0.355],[0.70,0.355],[0.95,0.33],[0.95,0.1],[0,0.1]]),'#15171b');junta(qr([[0,0.60],[0.46,0.60],[0.62,0.655],[0.98,0.66]]));junta(qr([[0.60,0.98],[0.56,0.66],[0.46,0.61],[0,0.61]]));
      {const P=PILOTO[model][2];suave(qr(P));g.fillStyle='#16080a';g.fill();g.save();const cx=P.reduce((a,p)=>a+p[0],0)/P.length,cy=P.reduce((a,p)=>a+p[1],0)/P.length;suave(qr(P.map(([d,y])=>[cx+(d-cx)*0.92,cy+(y-cy)*0.86])));g.clip();const x0=Math.min(RD(0.4),RD(1.1)),gr=g.createLinearGradient(0,Y(0.92),0,Y(0.6));gr.addColorStop(0,'#c30d18');gr.addColorStop(1,'#7d0710');g.fillStyle=gr;g.fillRect(x0-50,y0,900,T.h);
        g.lineWidth=11;g.strokeStyle='#ff5a52';if(model==='lino'){g.fillStyle='#f3f4f6';g.fillRect(Math.min(RD(0.5),RD(1)),Y(0.735),0.5*T.k,0.05*T.k);g.fillStyle='#ffab3a';g.fillRect(Math.min(RD(0.5),RD(1)),Y(0.685),0.5*T.k,0.035*T.k);camino(qr([[0.60,0.85],[0.86,0.86]]));g.stroke();}else{camino(qr([[0.46,0.86],[0.80,0.878],[0.98,0.865],[0.90,0.825],[0.64,0.80]]));g.stroke();}g.restore();}
      g.fillStyle='#f4f4f0';g.fillRect(Math.min(RD(0),RD(0.26)),Y(0.535),0.26*T.k,0.115*T.k);if(sg<0){g.fillStyle='#1d3fa3';g.fillRect(RD(0.26),Y(0.535),24,0.115*T.k);}
      {const w=0.26*T.k;g.save();g.beginPath();g.rect(Math.min(RD(0),RD(0.26)),Y(0.535),w,0.115*T.k);g.clip();txt('ERA 07',RD(0)+8,Y(0.475),84,'#14161a','center','800');g.restore();}
      txt(model==='r1'?'ERA GAMES':model==='r2'?'BORN TO RALLY':'LINO 206 RALLY'.replace(' 206',''),RD(0),Y(0.735),92,ct(model==='lino'?L.s1:model==='r1'?L.s2:L.body),'center','italic 900');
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
      else{pol([[2.1,-0.95],[2.1,0.95],[1.52,0.95],[1.36,0.70],[1.30,0.40],[1.40,0.33],[1.27,0.10],[1.36,-0.05],[1.26,-0.30],[1.38,-0.45],[1.33,-0.70],[1.50,-0.95]],L.s1);camino(q([[1.52,0.95],[1.36,0.70],[1.30,0.40],[1.40,0.33],[1.27,0.10],[1.36,-0.05],[1.26,-0.30],[1.38,-0.45],[1.33,-0.70],[1.50,-0.95]]));g.lineWidth=6;g.strokeStyle='#fff';g.stroke();del('RALLY',1.58,0,128,ct(L.s1),true,'900');}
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
r(" {id:'granate',need:['c',4],body:'#7a0f2b',s1:'#d8b23a',s2:'#fff3c4',roof:'#d8b23a'},"," {id:'granate',need:['c',4],body:'#7a0f2b',s1:'#d8b23a',s2:'#fff3c4',roof:'#d8b23a'},\n {id:'equipo',body:'#8fb6e6',s1:'#ff4a2a',s2:'#141d3d',por:{r1:{body:'#8fb6e6',s1:'#ff4a2a',s2:'#141d3d',roof:'#141d3d',rim:'#ff4a2a'},r2:{body:'#b4dc1c',s1:'#14171a',s2:'#14171a',roof:'#14171a',rim:'#f4f5f7'},lino:{body:'#a4aab3',s1:'#d8231b',s2:'#22252b',rim:'#f4f5f7'}}}, // la de cada equipo, según el coche")
r("'Rosa','Lima','Granate');","'Rosa','Lima','Granate','Equipo');"); r("'Pink','Lime','Maroon');","'Pink','Lime','Maroon','Works team');")

r("w.cyl(wr*0.7,wr*0.7,-tw+0.045,tw-0.045,22,well,well);","w.cyl(wr*0.80,wr*0.80,-tw+0.05,tw-0.05,30,well,well);")
r("annulus(wr*0.62,wr*0.7,s*(tw+0.01),rimC,s);annulus(wr*0.7,wr*0.76,s*(tw+0.004),side,s);","annulus(wr*0.715,wr*0.80,s*(tw+0.008),rimC,s);annulus(wr*0.80,wr*0.84,s*(tw+0.002),tyre,s);annulus(wr*0.70,wr*0.725,s*(tw-0.012),rimC,s);")
r("[wr*0.65,y0,-a],[wr*0.65,y0,a]","[wr*0.74,y0,-a],[wr*0.74,y0,a]")
r("[wr*0.65,y1,-a*0.7],[wr*0.65,y1,a*0.7]","[wr*0.74,y1,-a*0.7],[wr*0.74,y1,a*0.7]")
r("w.cyl(0.07,0.06,s>0?tw+0.004:-tw-0.022,s>0?tw+0.022:-tw-0.004,8,rimC,hex('#5a5f68'));","w.cyl(0.06,0.055,s>0?tw-0.02:-tw-0.012,s>0?tw+0.012:-tw+0.02,16,rimC,hex('#2b2e34'));for(let k=0;k<5;k++){const a=k/5*6.283;elip(w,Math.cos(a)*0.032,s*(tw+0.012),Math.sin(a)*0.032,0.007,0.006,0.007,hex('#b9bec6'));}")

# en la prueba, la primera vez se estrena la decoración de equipo
r("applyLang();applyGasBtn();prgFixLivery();","if(!store.get('equipoPrueba',0)){store.set('equipoPrueba',1);settings.livery=LIVERIES.length-1;saveSettings();}\n  applyLang();applyGasBtn();prgFixLivery();")
