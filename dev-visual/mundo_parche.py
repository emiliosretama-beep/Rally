# Resto del mundo con el estilo nuevo (usa r() y s de proto.py; va después de invierno_parche.py)
import re as _re
# ---------- follaje general: celda del atlas, varios colores y copas aplastadas ----------
r("function copa(g,bl,A,col,rnd,n,sz){for(const [cx,cy,cz,cr] of bl)","function copa(g,bl,A,col,rnd,n,sz,cel=1){for(const [cx,cy,cz,cr,ap=1] of bl)")
r("py=cy+dy*cr*q/A,pz=","py=cy+dy*cr*q*ap/A,pz=")
r("c=escC(col,kk);\n    card(g,P(-1,-1),P(1,-1),P(1,1),P(-1,1),1,","c=escC(Array.isArray(col[0])?col[k%col.length]:col,kk);\n    card(g,P(-1,-1),P(1,-1),P(1,1),P(-1,1),cel,")
r("function geoBush2(lo){","""// ---------- plantas de los tramos del campeonato ----------
const cH=L=>L.map(hex);
function geoOlive2(style,vr,lo){const g=new Geo(),A=2.2,rnd=mulberry32(2100+vr),bark=hex('#75685a'),C=cH({spring:['#aab58c','#b8c09c','#9caa7e'],autumn:['#a3a884','#b2b594','#959c78'],winter:['#9ca384','#aab094','#8f9878']}[style]||['#a4ad8a','#b2ba9a','#97a27e']);
  g.beam([0,0,0],[0.1,0.26,0.05],0.34,0.24,bark);g.beam([0.1,0.24,0.05],[0.42,0.55,0.2],0.18,0.07,bark);g.beam([0.1,0.24,0.05],[-0.34,0.56,-0.16],0.18,0.07,bark);if(!lo)g.beam([0.1,0.26,0.05],[0.02,0.6,0.42],0.14,0.05,bark);
  copa(g,[[0.05,0.72,0,0.72],[0.55,0.62,0.24,0.55],[-0.52,0.64,-0.2,0.58],[0.08,0.64,0.55,0.5],[-0.12,0.66,-0.55,0.46]].slice(0,lo?3:5),A,C,rnd,lo?6:14,lo?1.0:0.56);return g;}
function geoAleppo2(vr,lo){const g=new Geo(),A=3.7,rnd=mulberry32(2200+vr),bark=hex('#7a6252'),C=cH(['#8fa368','#9cae74','#82975e']),L=[[0.14,0.05],[-0.12,0.08],[0.06,-0.12]][vr%3];
  g.beam([0,0,0],[L[0]*0.5,0.35,L[1]*0.4],0.13,0.1,bark);g.beam([L[0]*0.5,0.35,L[1]*0.4],[L[0],0.86,L[1]],0.1,0.03,bark);
  const B=[[L[0]+0.32,0.62,L[1]+0.12,0.62,0.62],[L[0]-0.42,0.7,L[1]-0.1,0.6,0.62],[L[0]+0.1,0.74,L[1]-0.42,0.5,0.6],[L[0]+0.28,0.84,L[1]+0.3,0.5,0.65],[L[0]-0.05,0.93,L[1]-0.05,0.46,0.75],[L[0]-0.2,0.58,L[1]+0.45,0.45,0.6]].slice(0,lo?5:6);
  if(!lo)for(const q of B)g.beam([L[0]*0.8,q[1]-0.14,L[1]*0.8],[q[0],q[1],q[2]],0.045,0.012,bark);
  copa(g,B,A,C,rnd,lo?6:19,lo?0.95:0.5);return g;}
function geoUPine2(vr,lo){const g=new Geo(),A=3,rnd=mulberry32(2300+vr),bark=hex('#8a604a'),C=cH(['#7f9656','#8ba262','#73894e']),l=[0.08,-0.07,0.03][vr%3];
  g.beam([0,0,0],[l,0.66,0.03],0.16,0.12,bark);for(const [x,z] of [[0.5,0.12],[-0.46,-0.16],[0.08,-0.5],[-0.12,0.48]])g.beam([l,0.58,0.03],[l+x,0.82,z],0.07,0.02,bark);
  copa(g,[[l,0.88,0,0.62,0.5],[l+0.55,0.82,0.14,0.5,0.45],[l-0.54,0.83,-0.18,0.5,0.45],[l+0.1,0.82,-0.56,0.48,0.45],[l-0.14,0.82,0.55,0.48,0.45]],A,C,rnd,lo?6:22,lo?0.95:0.48);return g;}
function geoCypress2(lo){const g=new Geo(),A=8,rnd=mulberry32(2400),bark=hex('#6a5444'),C=cH(['#647d50','#587146','#6e875a']);g.cyl(0.12,0.05,0,0.5,5,bark);
  const NV=lo?7:15;for(let k=0;k<NV;k++){const t=k/(NV-1),y=0.05+0.88*t,R=0.72*Math.pow(Math.sin(Math.PI*(0.16+0.80*t)),0.8),n=lo?4:9;for(let q=0;q<n;q++){const a=(q+rnd()*0.6+k*0.41)/n*6.283,ca=Math.cos(a),sa=Math.sin(a),w=R*(lo?1.0:0.62),L=(lo?0.30:0.17)*(0.85+rnd()*0.3),r0=R*0.62,r1=R*(0.92+rnd()*0.16),P=(r,o,yy)=>[ca*r-sa*o,yy,sa*r+ca*o],c=C[(q+k)%3],kk=0.8+rnd()*0.35;
      card(g,P(r0,-w,y),P(r0,w,y),P(r1,w*0.8,y+L),P(r1,-w*0.8,y+L),0,[ca*1.2,0.9,sa*1.2],escC(c,0.55*kk),escC(c,1.15*kk));}}
  card(g,[-0.2,0.88,0],[0.2,0.88,0],[0.1,1.03,0],[-0.1,1.03,0],0,[0,1,0.4],C[0],C[1]);card(g,[0,0.88,-0.2],[0,0.88,0.2],[0,1.03,0.1],[0,1.03,-0.1],0,[0.4,1,0],C[0],C[1]);return g;}
function geoGarriga(lo){const g=new Geo(),rnd=mulberry32(2500),C=[[1.75,1.75,1.6],[1.5,1.52,1.4],[1.95,1.9,1.7]];copa(g,lo?[[0,0.42,0,0.62]]:[[0.12,0.42,0,0.55],[-0.4,0.3,-0.15,0.45],[0.1,0.28,0.4,0.42]],0.8,C,rnd,lo?6:8,lo?0.95:0.62);return g;}
function geoOak2(vr,lo){const g=new Geo(),A=3.1,rnd=mulberry32(2600+vr),bark=hex('#5f5246'),C=cH(['#7f9360','#8b9f6a','#728655']);g.beam([0,0,0],[0.06,0.34,0.03],0.2,0.14,bark);
  const B=[[0.04,0.68,0,0.78],[0.52,0.56,0.24,0.56],[-0.48,0.58,-0.22,0.58],[0.1,0.56,-0.55,0.52],[-0.1,0.6,0.52,0.52]];if(!lo)for(const b of B)g.beam([0.06,0.3,0.03],[b[0]*0.8,b[1],b[2]*0.8],0.09,0.02,bark);
  copa(g,B,A,C,rnd,lo?6:17,lo?1.0:0.56);return g;}
function geoPoplar2(style,vr,lo){const g=new Geo(),A=9,rnd=mulberry32(2700+vr),bark=hex('#8d8272'),C=cH({spring:['#c0d67a','#cce08a','#b2ca6c'],autumn:['#e4c04a','#ecd062','#d2a93c']}[style]||['#a6b966','#b2c472','#98ad5a']);g.cyl(0.14,0.04,0,0.9,6,bark);
  const B=[];for(let k=0;k<(lo?5:8);k++){const t=k/(lo?4:7);B.push([(rnd()-0.5)*0.25,0.2+0.74*t,(rnd()-0.5)*0.25,0.75*Math.sin(Math.PI*(0.25+0.68*t))+0.08,lo?1.9:1.4]);}copa(g,B,A,C,rnd,lo?5:11,lo?1.0:0.66);return g;}
function geoAdelfa(fl,lo){const g=new Geo(),rnd=mulberry32(2800);copa(g,[[0,0.45,0,0.62],[-0.38,0.34,0.2,0.46],[0.34,0.32,-0.24,0.44]],0.9,cH(['#8cab66','#98b672','#7f9e5a']),rnd,lo?4:10,lo?1.0:0.6);
  if(fl){const P=cH(['#f28ab0','#f6a8c4','#fbeef2']);for(let k=0;k<(lo?4:14);k++){const a=k*2.4,q=0.25+0.4*rnd();copa(g,[[Math.cos(a)*q,0.72+0.25*rnd()-q*0.3,Math.sin(a)*q,lo?0.16:0.1]],0.9,P[k%3],rnd,2,1.2);}}return g;}
function geoCana(){const g=new Geo();for(let k=0;k<3;k++){const a=k*1.05,c=Math.cos(a)*0.55,q=Math.sin(a)*0.55;card(g,[-c,-0.02,-q],[c,-0.02,q],[c,1,q],[-c,1,-q],k===1?3:2,[0.1,1,0.1],[1.0,1.0,0.9],[1.6,1.6,1.45]);}return g;}
function geoEuca2(vr,lo){const g=new Geo(),A=5.1,rnd=mulberry32(2900+vr),bark=hex('#d8d0c0'),b2=hex('#a89880'),C=cH(['#9db586','#abc192','#8da678']),L=[[0.05,0.03],[-0.04,0.05],[0.03,-0.05]][vr%3];
  g.beam([0,0,0],[L[0]*0.4,0.2,L[1]*0.4],0.075,0.06,b2);g.beam([L[0]*0.4,0.2,L[1]*0.4],[L[0],0.9,L[1]],0.06,0.018,bark);
  const B=[[L[0]+0.3,0.66,L[1]+0.12,0.4,1.1],[L[0]-0.32,0.74,L[1]-0.14,0.42,1.1],[L[0]+0.1,0.8,L[1]+0.32,0.4,1.1],[L[0]-0.05,0.72,L[1]-0.36,0.38,1.1],[L[0]+0.04,0.92,L[1],0.38,1.2],[L[0]-0.2,0.58,L[1]+0.24,0.32,1]].slice(0,lo?5:6);
  if(!lo)for(const q of B)g.beam([L[0]*0.8,q[1]-0.16,L[1]*0.8],[q[0],q[1],q[2]],0.03,0.008,bark);copa(g,B,A,C,rnd,lo?5:13,lo?1.05:0.68);return g;}
function geoAlmond2(style,vr,lo){if(!style)return geoPelado(vr,lo,0,0);const g=new Geo(),A=3,rnd=mulberry32(3000+vr),bark=hex('#5d4e45'),C=cH({spring:['#fbeef2','#f8d8e2','#fdf6f8'],autumn:['#d2b85a','#dcc468','#bca24a']}[style]||['#a2b86a','#afc478','#94aa5c']).map(c=>style==='spring'?c.map(v=>v*1.45):c);g.cyl(0.13,0.09,0,0.32,6,bark);
  const B=[[0,0.74,0,0.72],[0.6,0.64,0.24,0.56],[-0.55,0.66,0.26,0.56],[0.05,0.66,-0.6,0.54]];for(const b of B)g.beam([0,0.28,0],[b[0]*0.8+0.05,b[1],b[2]*0.8],0.09,0.02,bark);copa(g,B,A,C,rnd,lo?6:14,lo?1.0:0.56);return g;}
function geoVina(style,vr,lo){const P=VINE_PAL[style];if(!P)return geoVineRow(style,vr,lo);const g=new Geo(),rnd=mulberry32(3100+vr),stock=hex('#6b5342'),C=(style==='autumn'?P[vr%4]:P).map(c=>hex(c).map(v=>Math.min(1.5,v*1.55)));if(!lo)g.box(-3,-2.94,0,1.15,-0.03,0.03,hex('#8b7f6c'));
  for(let k=0;k<(lo?2:4);k++){const x=lo?-1.5+k*3:-2.25+k*1.5;if(!lo)g.beam([x,0,0],[x+0.06,0.6,0.02],0.07,0.04,stock);}
  const B=[];for(let k=0;k<(lo?3:7);k++)B.push([lo?-2+k*2:-2.7+k*0.9,0.8+rnd()*0.14,(rnd()-0.5)*0.1,lo?0.55:0.4,style==='spring'?0.6:0.85]);copa(g,B,1,C,rnd,lo?5:8,lo?1.1:0.7);return g;}
// peñasco: bloques de roca encajados, con caras planas y vetas
function geoCrag2(vr){const g=new Geo(),rnd=mulberry32(3200+vr*9);for(const [cx,cy,cz,sx,sy,sz] of [[0,0.42,0,1,0.72,0.82],[0.6,0.26,0.28,0.6,0.5,0.6],[-0.55,0.32,-0.2,0.68,0.58,0.58]]){const pl=[];
    for(let k=0;k<13;k++){const u=k<2?(k?0.96:-0.9):(rnd()-0.5)*0.9,a=k*2.4+rnd()*0.8,q=Math.sqrt(1-u*u);pl.push([q*Math.cos(a),u,q*Math.sin(a),0.68+rnd()*0.24]);}
    const f=(a,b)=>{const d=[Math.cos(b)*Math.cos(a),Math.sin(b),Math.cos(b)*Math.sin(a)];let q=1;for(const p of pl){const c=d[0]*p[0]+d[1]*p[1]+d[2]*p[2];if(c>0.01)q=Math.min(q,p[3]/c);}q*=1+0.025*Math.sin(a*7+b*11);return [d[0]*q*sx+cx,d[1]*q*sy+cy,d[2]*q*sz+cz];};
    const NA=12,NB=7;for(let j=1;j<NB;j++)for(let i=0;i<NA;i++){const a0=i/NA*6.2832,a1=(i+1)/NA*6.2832,b0=(j/NB-0.5)*3.1416,b1=((j+1)/NB-0.5)*3.1416,k=(0.84+0.2*rnd())*(0.86+0.2*j/NB);g.quad(f(a0,b0),f(a1,b0),f(a1,b1),f(a0,b1),[k,k,k*0.98],[cx,cy,cz]);}}return g;}
// cactus con costillas y puntas redondas
function geoCactus2(){const g=new Geo(),c=hex('#6d8a58'),d=hex('#41583a'),tubo=(P,R)=>{const N=10;for(let j=0;j<P.length-1;j++)for(let i=0;i<N;i++){const V=(q,m)=>{const a=m/N*6.2832,w=R[q]*(m%2?0.8:1);const [x,y,z,ex,ez]=P[q];return [x+Math.cos(a)*w*ex,y+(P[q][5]||0)*Math.cos(a)*w,z+Math.sin(a)*w*ez];},A0=V(j,i),B0=V(j,i+1),C0=V(j+1,i+1),D0=V(j+1,i);
      const m=[0,1,2].map(k=>(P[j][k]+P[j+1][k])/2),n0=g.p.length/3;g.quad(A0,B0,C0,D0,c,m);for(let v=n0;v<g.p.length/3;v++){const dx=g.p[v*3]-m[0],dy=g.p[v*3+1]-m[1],dz=g.p[v*3+2]-m[2];void dy;const h=Math.hypot(dx,dz);const q=h<0.9*Math.max(R[j],R[j+1])?d:c;g.c[v*3]=q[0];g.c[v*3+1]=q[1];g.c[v*3+2]=q[2];}}};
  tubo([[0,-0.02,0,1,1],[0,0.5,0,1,1],[0,0.88,0,1,1],[0,0.96,0,1,1],[0,1.0,0,1,1]],[0.1,0.115,0.1,0.066,0.005]);
  for(const [s,y0,y1,rr] of [[1,0.4,0.76,0.07],[-1,0.53,0.84,0.062]]){tubo([[s*0.06,y0,0,0.2,1,rr*0+1],[s*0.18,y0+0.01,0,0.5,1,s*-0.8],[s*0.26,y0+0.07,0,0.9,1,s*-0.35],[s*0.27,y0+0.16,0,1,1],[s*0.27,y1-0.06,0,1,1],[s*0.27,y1-0.015,0,1,1],[s*0.27,y1,0,1,1]],[rr,rr,rr,rr,rr,rr*0.66,0.004]);}
  return g;}
// mesetas del desierto: paredes con estratos y taludes
function geoMesas(seed,mc){const g=new Geo(),r=mulberry32(seed+41),p0=r()*100,p1=r()*100,h2=(a,b)=>{const t=Math.sin(a*127.1+b*311.7+seed*0.013)*43758.5453;return t-Math.floor(t);},n2=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,h=y-j,u=f*f*(3-2*f),v=h*h*(3-2*h);return (h2(i,j)*(1-u)+h2(i+1,j)*u)*(1-v)+(h2(i,j+1)*(1-u)+h2(i+1,j+1)*u)*v;};
  const NA=360,C=[];for(let i=0;i<=NA;i++){const a=(i%NA)/NA*6.28319,x=Math.cos(a),z=Math.sin(a),m=n2(x*2.6+p0,z*2.6)*0.65+n2(x*7+p1,z*7)*0.35,al=m>0.47?Math.round((26+(m-0.47)*230)/16)*16+n2(x*30,z*30)*3:6+n2(x*9,z*9)*8,su=(n2(x*22+3,z*22)-0.5)*26+(n2(x*60,z*60)-0.5)*12;C.push([x,z,al,su]);}
  const PF=[[0,-30],[62,-6],[96,0.34],[104,0.36],[109,0.62],[118,0.64],[123,0.97],[135,1.0],[300,1.0]],BC=[1.0,0.96,0.9,0.98,0.8,1.04,0.84,1.06,1.0];
  const V=(i,j)=>{const [x,z,al,su]=C[i],[d,y]=PF[j],D=470+d+su*(j>0&&j<8?1:0.3);return [x*D,j<2?y:y*al,z*D];};
  for(let i=0;i<NA;i++)for(let j=0;j<PF.length-1;j++){const k=BC[j]*(0.93+0.14*n2(i*0.3,j*3)),c=mc.map((v,q)=>v*k*(q?1:1.02));g.quad(V(i,j),V(i+1,j),V(i+1,j+1),V(i,j+1),c,[C[i][0]*900,-300,C[i][1]*900]);}
  return g;}
// público: ropa, brazos y calzado; dos posturas (mirando y animando). x hacia delante
function vara(g,a,b,ra,rb,c,N=7){const d=b.map((v,k)=>v-a[k]),l=Math.hypot(...d),u=d.map(v=>v/l),t=Math.abs(u[1])<0.9?[0,1,0]:[1,0,0];let x=[u[1]*t[2]-u[2]*t[1],u[2]*t[0]-u[0]*t[2],u[0]*t[1]-u[1]*t[0]];const m=Math.hypot(...x);x=x.map(v=>v/m);const y=[u[1]*x[2]-u[2]*x[1],u[2]*x[0]-u[0]*x[2],u[0]*x[1]-u[1]*x[0]],P=(o,r,i)=>{const w=i/N*6.2832,p=Math.cos(w)*r,q=Math.sin(w)*r;return [0,1,2].map(k=>o[k]+x[k]*p+y[k]*q);},mid=a.map((v,k)=>(v+b[k])/2);
  for(let i=0;i<N;i++){g.quad(P(a,ra,i),P(a,ra,i+1),P(b,rb,i+1),P(b,rb,i),c,mid);g.tri(P(b,rb,i),P(b,rb,i+1),b.map((v,k)=>v+u[k]*rb*0.6),c,mid);}}
const POSE=anima=>[-1,1].map(s=>{const h=[0,1.27,s*0.2],c=anima?[0.1,1.46,s*0.32]:[0.02,1.04,s*0.27],m=anima?[0.14,1.72,s*0.24]:s>0?[0.2,1.0,s*0.1]:[0.08,0.8,s*0.25];return {h,c,m,p:m.map((v,k)=>v+(v-c[k])*0.26)};});
function geoFan(anima,lo){const g=new Geo(),NB=lo?4:7,J=[1,1,1],P=[0.2,0.22,0.28],Z=[0.09,0.09,0.1];
  for(const z of [-0.085,0.085]){if(lo){g.beam([0,0.84,z],[-0.01,0,z*1.25],0.15,0.1,P);continue;}vara(g,[0,0.84,z],[0.01,0.44,z*1.15],0.088,0.064,P);vara(g,[0.01,0.46,z*1.15],[-0.02,0.06,z*1.25],0.064,0.052,P);g.box(-0.08,0.17,0,0.08,z*1.25-0.05,z*1.25+0.05,Z);}
  const an=lo?[[0.78,0.13,0.17],[1.24,0.135,0.205],[1.36,0.05,0.06]]:[[0.78,0.13,0.17],[0.92,0.125,0.165],[1.08,0.14,0.19],[1.24,0.135,0.205],[1.32,0.1,0.16],[1.36,0.05,0.06]],N=lo?6:10;
  for(let j=0;j<an.length-1;j++)for(let i=0;i<N;i++){const V=(q,m)=>{const a=m/N*6.2832;return [Math.cos(a)*an[q][1],an[q][0],Math.sin(a)*an[q][2]];};g.quad(V(j,i),V(j,i+1),V(j+1,i+1),V(j+1,i),j===0?J.map(v=>v*0.8):J,[0,(an[j][0]+an[j+1][0])/2,0]);}
  for(const o of POSE(anima)){if(lo){g.beam(o.h,o.c,0.1,0.09,J);g.beam(o.c,o.m,0.09,0.07,J);continue;}vara(g,o.h,o.c,0.062,0.05,J);vara(g,o.c,o.m,0.05,0.036,J);}
  suaviza(g,0.45);return g;}
function geoCabeza(anima,lo){const g=new Geo();if(lo){for(const o of POSE(anima))g.beam([o.m[0],o.m[1]-1.48,o.m[2]],[o.p[0],o.p[1]-1.48,o.p[2]],0.07,0.07,[1,1,1]);}else for(const o of POSE(anima)){const y=v=>[v[0],v[1]-1.48,v[2]];vara(g,y(o.m),y(o.p),0.034,0.04,[1,1,1],6);}vara(g,[0,-0.2,0],[0,-0.1,0],0.055,0.05,[0.9,0.9,0.9],7);const N=lo?6:10,R=lo?[[-0.15,0.05],[-0.06,0.1],[0.02,0.11],[0.08,0.1],[0.145,0.02]]:[[-0.13,0.05],[-0.1,0.085],[-0.02,0.108],[0.06,0.11],[0.11,0.085],[0.145,0.02]];for(let j=0;j<R.length-1;j++)for(let i=0;i<N;i++){const V=(q,m)=>{const a=m/N*6.2832;return [Math.cos(a)*R[q][1]*1.06+0.01,R[q][0],Math.sin(a)*R[q][1]];},cx=Math.cos((i+0.5)/N*6.2832),pelo=j>2||j>0&&cx<0.15;g.quad(V(j,i),V(j,i+1),V(j+1,i+1),V(j+1,i),pelo?[0.24,0.2,0.18]:[1,1,1],[0,(R[j][0]+R[j+1][0])/2,0]);}
  suaviza(g,0.4);return g;}
function geoBush2(lo){""")
# ---------- colocación ----------
i=s.index("function cdItemFn(add,"); j=s.index("// Eucalipto (Portugal)",i); c=s[i:j]
def rc(a,b,n=1):
    global c
    assert c.count(a)==n,(c.count(a),a); c=c.replace(a,b)
rc("add('olive_'+os+vr+L,()=>geoOlive(os,vr,lo)","add('olive_'+os+vr,lo=>geoOlive2(os,vr,lo)")
rc("add('aleppo'+vr+L,()=>geoAleppo(vr,lo)","add('aleppo'+vr,lo=>geoAleppo2(vr,lo)")
rc("add('upine'+vr,()=>geoUmbrellaPine(vr)","add('upine'+vr,lo=>geoUPine2(vr,lo)")
rc("add('almond_'+s2+vr+L,()=>geoAlmond(as,vr,lo)","add('almond_'+s2+vr,lo=>geoAlmond2(as,vr,lo)")
rc("add('cypress',geoCypress,","add('cypress',geoCypress2,")
rc("add('garrigue'+L,()=>geoShrubCD(lo),x,z,v*20,r*0.95,r*0.75,r*0.9,tint(col,v),-r*0.1)","add('garrigue',geoGarriga,x,z,v*20,r*1.15,r*0.95,r*1.1,tint(col,v),-r*0.08)")
rc("add('vine_'+(vs||'bare')+Math.floor(v*4)+L,()=>geoVineRow(vs,Math.floor(v*4),lo)","add('vine_'+(vs||'bare')+Math.floor(v*4),lo=>geoVina(vs,Math.floor(v*4),lo)")
rc("add('oak'+vr+L,()=>geoHolmOak(vr,lo)","add('oak'+vr,lo=>geoOak2(vr,lo)")
rc("add('birch_'+ps+vr,()=>geoBirch(ps,vr)","add('poplar_'+ps+vr,lo=>ps==='bare'?geoPelado(vr,lo,1,0):geoPoplar2(ps,vr,lo)")
rc("add('oleander'+(fl?'F':''),()=>geoOleander(fl)","add('oleander'+(fl?'F':''),lo=>geoAdelfa(fl,lo)")
rc("add('reed',geoReed,x,z,v*20,r*0.55,","add('reed',geoCana,x,z,v*20,r*0.8,"); rc("r*(2.6+v),r*0.55,","r*(2.6+v),r*0.8,")
rc("add('euca'+vr+L,()=>geoEucalyptus(vr,lo)","add('euca'+vr,lo=>geoEuca2(vr,lo)")
rc("()=>geoCrag(Math.floor(v*2.999))","()=>geoCrag2(Math.floor(v*2.999))")
s=s[:i]+c+s[j:]
r("add('cactus',geoCactus,","add('cactus',geoCactus2,")
r("add('dry',geoIco,x,z,yaw,r*0.9,r*0.45,r*0.9,tint(hex(dc.dry||'#8f6a3c'),v),r*0.15)","add('dry',geoGarriga,x,z,yaw,r*1.1,r*0.8,r*1.1,tint(hex(dc.dry||'#8f6a3c'),v),-r*0.05)")
r("add('shrub',geoIco,x,z,yaw,r,r*0.6,r,","add('shrub',geoGarriga,x,z,yaw,r*1.15,r*0.9,r*1.15,"); r("tint(hex(dc.shrub||'#556a38'),v),r*0.2)","tint(hex(dc.shrub||'#6a7a48'),v),-r*0.05)")
r("const FOL=new Set(['snowpine0',","const FOL=new Set(['olive','almond','vine','poplar','aleppo0','aleppo1','aleppo2','upine0','upine1','upine2','oak0','oak1','oak2','euca0','euca1','euca2','cypress','garrigue','oleander','oleanderF','reed','dry','shrub','snowpine0',")
r("k.startsWith('tree_')?0.3:k.startsWith('birch_')?0.36:SWAYK[k]||0.18)","k.startsWith('tree_')?0.3:k.startsWith('birch_')||k.startsWith('poplar_')?0.36:({olive:0.14,almond:0.24,vine:0.02,oak0:0.08,oak1:0.08,oak2:0.08,euca0:0.16,euca1:0.16,euca2:0.16,reed:0.3,oleander:0.05,oleanderF:0.05})[k.split('_')[0]]||SWAYK[k]||0.18)")
# ---------- hierba también en los tramos del campeonato ----------
r("  if(!st.cd&&st.deco!=='cactus')hierba(W,trk,H,hw,st,groundCol,dc.winter);","  if(st.deco!=='cactus'&&!(st.cd&&dc.snowRoof))hierba(W,trk,H,hw,st,groundCol,!st.cd&&dc.winter);")
r("ed=W.prof.pts?W.prof.pts[W.prof.pts.length-1][0]:hw+1.6;","cd=!!st.cd,ed=(W.prof.pts?W.prof.pts[W.prof.pts.length-1][0]:hw+1.6)+(cd?1:0);\n  const seco=(x,z,y,g)=>g[1]>g[2]*1.14&&g[1]>g[0]*0.86&&terrainNormal(H,x,z,2)[1]>0.87&&!(H.waterH!=null&&H.LW&&y<H.waterH+0.5)&&!(H.DAM&&H.lake(x,z)>-6)&&!(H.RIV&&(q=>q&&q[0]<H.RIV.w/2+4)(H.RIV.at(x,z)));")
r("0.55+0.5*mt)||!libre(x,z,i))continue;const y=H(x,z),g0=gc(x,z,y,[0,1,0]),","(cd?0.62:0.55)+0.5*mt)||(cd?(R=>R&&R[1]<ed-0.3)(H.road?H.road(x,z):null):!libre(x,z,i)))continue;const y=H(x,z),g0=gc(x,z,y,[0,1,0]);if(cd&&!seco(x,z,y,g0))continue;const ")
# ---------- horizontes ----------
r("GL.free(W.mount);W.mount=GL.instOf(geoHill());GL.setInst(W.mount,new Float32Array(md),46);}}","GL.free(W.mount);W.mount=GL.instOf(geoSierra(st.seed,mc,{v:1,h:({finlandia:0.3,portugal:0.5,vallserena:0.95,riudecanyes:0.6})[st.id]||0.6}));GL.setInst(W.mount,new Float32Array([0,0,0,0,1,1,1,1,1,1]),1);}}\n  if(look.mesa){GL.free(W.mount);W.mount=GL.instOf(geoMesas(st.seed,mc));GL.setInst(W.mount,new Float32Array([0,0,0,0,1,1,1,1,1,1]),1);}")
r("if(nv){const mn=n2(","if(nv&&!nv.v){const mn=n2(")
# ---------- muros de piedra con textura ----------
r("const kind=decor.kind,bancos={};","const kind=decor.kind,bancos={},muros={},gmu=(x,z)=>{const a=Math.floor(x/CELLS),b=Math.floor(z/CELLS),k=a+':'+b;return (muros[k]||(muros[k]={g:new Geo(),cx:(a+0.5)*CELLS,cz:(b+0.5)*CELLS})).g;},PM=[0,1,2].map(q=>STONE.reduce((a,c)=>a+c[q],0)/STONE.length);\n  // reparte la textura de piedra por la pared y suaviza el color de cada bloque\n  const piedra=(g,n0,x0,y0,z0,dx,dz,s0)=>{for(let v=n0;v<g.p.length/3;v++){const px=g.p[v*3]-x0,pz=g.p[v*3+2]-z0;g.u[v*2]=(s0+px*dx+pz*dz)/2.6;g.u[v*2+1]=(g.p[v*3+1]-y0+Math.abs(px*dz-pz*dx))/1.7;for(let q=0;q<3;q++)g.c[v*3+q]=(g.c[v*3+q]*0.3+PM[q]*0.7)*1.42;}};")
r("[xb,zb]=sideP(i+2,sd,off),g=cellOf(xa,za).g;","[xb,zb]=sideP(i+2,sd,off),deP=k!==1&&k!==7&&k!==6,g=deP?gmu(xa,za):cellOf(xa,za).g,nP=g.p.length/3;")
r("[xa2,Math.max(ya+t,hb),za2],sto[2],[xa,ya-2,za]);}\n    }}","[xa2,Math.max(ya+t,hb),za2],sto[2],[xa,ya-2,za]);}\n      if(deP){const l=Math.hypot(xb-xa,zb-za)||1;piedra(g,nP,xa,ya,za,(xb-xa)/l,(zb-za)/l,i*SP*K);}\n    }}")
r("bx=x0+(x1-x0)*(q+1)/n,bz=z0+(z1-z0)*(q+1)/n,g=cellOf(ax,az).g;","bx=x0+(x1-x0)*(q+1)/n,bz=z0+(z1-z0)*(q+1)/n,g=gmu(ax,az),nP=g.p.length/3;")
r("[ax+nx*0.85,ya+y1,az+nz*0.85]],c);}}}","[ax+nx*0.85,ya+y1,az+nz*0.85]],c);}piedra(g,nP,ax,ya,az,(x1-x0)/L,(z1-z0)/L,q*L/n);}}")
r("  for(const k in bancos){","  for(const k in muros){const C=muros[k],m=GL.fromGeo(C.g);m.cx=C.cx;m.cz=C.cz;m.rad=CELLS*0.71+30;m.mur=true;W.statics.push(m);}\n  for(const k in bancos){")
r("if(!m.nie&&vis(m.cx,m.cz,m.rad))GL.draw(m);\n    gl.uniform1f(u.uUseTex,1);gl.uniform1f(u.uDet,2);","if(!m.nie&&!m.mur&&vis(m.cx,m.cz,m.rad))GL.draw(m);\n    gl.uniform1f(u.uUseTex,1);gl.uniform1f(u.uDet,0);gl.bindTexture(gl.TEXTURE_2D,piedraTex());for(const m of W.statics)if(m.mur&&vis(m.cx,m.cz,m.rad))GL.draw(m);gl.uniform1f(u.uDet,2);")
r("  if(W.statics){for(const m of W.statics)if(!m.nie","  if(W.statics){gl.uniform1f(u.uDet,-1);for(const m of W.statics)if(!m.nie")
r("let _fol=null;\n","""let _fol=null,_pie=null;
// mampostería: hiladas de piedras irregulares con junta oscura (se repite sin costura)
function piedraTex(){if(_pie)return _pie;const N=512,rnd=mulberry32(58);const cv=canvasTex(N,N,g=>{g.fillStyle='#57534c';g.fillRect(0,0,N,N);let y=0;const F=[78,60,92,66,84,58,74];for(const hf of F){let x=-rnd()*60;const x0=x,L=[];while(x<x0+N-34){let w=46+rnd()*78;if(x+w>x0+N-34)w=x0+N-x;L.push([x,w]);x+=w;}
    for(const [px,w] of L){const v=150+rnd()*88,t=rnd()*10-5,e=2+rnd()*2,q=[...Array(4)].map(()=>rnd()*7),dy=rnd()*3;for(const o of [0,N,-N]){const a=px+o+e,b=y+e+dy,c=w-e*2,d=hf-e*2-dy;if(a>N||a+c<0)continue;const P=()=>{g.beginPath();g.moveTo(a+6+q[0],b);g.lineTo(a+c-6-q[1],b+q[2]*0.4);g.quadraticCurveTo(a+c,b,a+c-q[3]*0.4,b+8+q[1]);g.lineTo(a+c-q[0]*0.4,b+d-8-q[2]);g.quadraticCurveTo(a+c,b+d,a+c-8-q[3],b+d-q[0]*0.4);g.lineTo(a+7+q[1],b+d-q[3]*0.3);g.quadraticCurveTo(a,b+d,a+q[2]*0.4,b+d-8);g.lineTo(a+q[3]*0.4,b+9);g.quadraticCurveTo(a,b,a+6+q[0],b);g.closePath();};
        P();g.fillStyle=`rgb(${v+t},${v},${v-t})`;g.fill();g.save();g.clip();const gr=g.createLinearGradient(0,b,0,b+d);gr.addColorStop(0,'rgba(255,255,255,0.22)');gr.addColorStop(0.35,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(0,0,0,0.3)');g.fillStyle=gr;g.fillRect(a,b,c,d);g.restore();}}
    y+=hf;}
    for(let k=0;k<5200;k++){g.fillStyle=rnd()<0.5?'rgba(255,255,255,0.10)':'rgba(0,0,0,0.13)';const q=1+rnd()*2.6;g.fillRect(rnd()*N,rnd()*N,q,q);}
    for(let k=0;k<26;k++){g.fillStyle='rgba(96,108,66,0.16)';const x=rnd()*N,yy=rnd()*N,q=8+rnd()*22;for(const o of [0,N,-N])for(const o2 of [0,N,-N]){g.beginPath();g.ellipse(x+o,yy+o2,q*1.5,q,0,0,7);g.fill();}}});
  return _pie=GL.tex(cv,true);}
""")
# ---------- sombreador: grano en casas y rocas, paredes de roca, agua, charcos ----------
r("void main(){vec3 n=normalize(vN);vec3 V=normalize(uEye-vW);float macro=1.0,fina=1.0;","uniform float uReloj;\nvoid main(){vec3 n=normalize(vN);vec3 V=normalize(uEye-vW);float macro=1.0,fina=1.0,pared=0.0,charco=0.0;")
r("fina=mix(1.0,0.72+0.56*g.b,fk);}}\n","""fina=mix(1.0,0.72+0.56*g.b,fk);}
  if(uDet<1.5){float ny=min(normalize(vN).y,abs(normalize(cross(dFdx(vW),dFdy(vW))).y)+0.04);pared=1.0-smoothstep(0.62,0.86,ny);if(pared>0.0){vec3 m=normalize(vN);float wx=m.x*m.x/(m.x*m.x+m.z*m.z+1e-4);vec4 g=mix(texture(uRel,vW.xy*vec2(0.085,0.16)),texture(uRel,vW.zy*vec2(0.085,0.16)),smoothstep(0.3,0.7,wx));vec4 h=mix(texture(uRel,vW.xy*vec2(0.3,0.5)),texture(uRel,vW.zy*vec2(0.3,0.5)),smoothstep(0.3,0.7,wx));
    float es=0.5+0.5*sin(vW.y*2.1+g.a*9.0);fina=mix(fina,(0.52+0.62*g.b+0.34*(h.b-0.5))*(0.86+0.2*es),pared);n=normalize(n+vec3(g.r+h.r-1.0,(g.g+h.g-1.0)*1.2,g.r+h.g-1.0)*1.5*pared);}}
  else if(uWet>0.55){charco=smoothstep(0.50,0.60,texture(uRel,p*vec2(0.031,0.027)).a)*smoothstep(0.985,0.997,normalize(vN).y);n=normalize(mix(n,vec3(0.0,1.0,0.0),charco*0.92));}}
""")
r("else b*=tx.rgb*macro*fina;if(uATC>0.5)","else b*=mix(tx.rgb,vec3(0.88),pared*0.85)*macro*fina;if(uATC>0.5)")
r(" float em=step(1.05,max(vC.r,max(vC.g,vC.b)));",""" if(uDet<-0.5&&uDet>-1.5){vec3 m=abs(normalize(vN));vec2 q=m.y>0.7?vW.xz:m.x>m.z?vW.zy:vW.xy;float fk=1.0-smoothstep(25.0,90.0,distance(vW,uEye));vec4 g=texture(uRel,q*0.42),h=texture(uRel,q*0.09);b*=mix(1.0,(0.72+0.42*g.b+0.16*h.b)*(0.86+0.28*h.a),fk);}
 float em=step(1.05,max(vC.r,max(vC.g,vC.b)));""")
r(" vec3 c=mix(b*lt+sp,vC,em)+luz*0.8;",""" if(charco>0.0){float nv=clamp(dot(n,V),0.0,1.0);vec3 Rf=reflect(-V,n);vec3 ci=mix(uFog*0.62,uSky*1.1,smoothstep(0.05,0.7,Rf.y));b*=1.0-0.4*charco;sp*=1.0-0.8*charco;sp+=ci*(0.05+0.55*pow(1.0-nv,3.0))*charco;}
 if(uDet<-1.5){vec2 p=vW.xz;float t=uReloj;float le=1.0/(1.0+distance(vW,uEye)*0.018);vec4 g=texture(uRel,p*0.055+vec2(t*0.011,t*0.007)),h=texture(uRel,p*0.17-vec2(t*0.016,-t*0.019));vec3 wn=normalize(vec3((g.r+h.r-1.0)*1.5*le,1.0,(g.g+h.g-1.0)*1.5*le));
  float nv=clamp(dot(wn,V),0.0,1.0),fr=0.03+0.9*pow(1.0-nv,5.0);vec3 Rf=reflect(-V,wn);Rf.y=abs(Rf.y);vec3 ci=mix(uFog*1.02,uSky*1.55,smoothstep(0.02,0.55,Rf.y));b=mix(b*lt*0.62,ci,fr);sp=uSunCol*pow(max(dot(Rf,uSun),0.0),180.0)*1.6*uShK;lt=vec3(1.0);em=0.0;}
 vec3 c=mix(b*lt+sp,vC,em)+luz*0.8;""")
r("if(W.water){gl.uniform1f(u.uUseTex,0);gl.uniform1f(u.uWet,1);GL.draw(W.water);}","if(W.water){gl.uniform1f(u.uUseTex,0);gl.uniform1f(u.uWet,0);gl.uniform1f(u.uDet,-2);gl.uniform1f(u.uReloj,S.clock%1000);GL.draw(W.water);gl.uniform1f(u.uDet,0);}")
r("for(const m of W.inst){if(m.fol||!vis(m.cx,m.cz,m.rad))continue;gl.uniform1f(u.uSway,","for(const m of W.inst){if(m.fol||!vis(m.cx,m.cz,m.rad))continue;gl.uniform1f(u.uDet,m.key==='rock'||m.key[0]==='c'&&m.key[1]==='r'||m.key==='hut'?-1:0);gl.uniform1f(u.uSway,")
# ---------- lluvia y nieve: trazos con bordes difuminados ----------
r("uniform float uSway;out float vA;out float vT;out float vL;","uniform float uSway;out float vA;out float vT;out float vL;out float vX;")
r("float t=aPos.y*0.5+0.5;vec3 w=p+sd","float t=aPos.y*0.5+0.5;vX=aPos.x;vec3 w=p+sd")
r("in float vA;in float vT;in float vL;uniform vec4 uCol;","in float vA;in float vT;in float vL;in float vX;uniform vec4 uCol;")
r("vA*(0.25+0.75*vT)));}","vA*(1.0-vX*vX)*min(1.0,4.2*vT*(1.0-vT)+0.1)));}")
# ---------- público ----------
r("W.fanBody=GL.instOf(geoBody());W.fanHead=GL.instOf(geoHead());","""W.gente=[[0,0],[1,0],[0,1],[1,1]].map(([a,l])=>({a,l,c:GL.instOf(geoFan(!!a,!!l)),h:GL.instOf(geoCabeza(!!a,!!l)),dc:new Float32Array(decor.fans.length*10),dh:new Float32Array(decor.fans.length*10),n:0}));
  const fYaw=decor.fans.map(f=>{const x=f.hx*K,z=f.hy*K;let b=1e18,q=0;for(let i=0;i<trk.N;i+=5){const dx=trk.xs[i]*K-x,dz=trk.ys[i]*K-z,d=dx*dx+dz*dz;if(d<b){b=d;q=i;}}return -Math.atan2(trk.ys[q]*K-z,trk.xs[q]*K-x)+(f.v*17%1-0.5)*0.9;}),fAn=decor.fans.map(f=>(f.v*7.3)%1>0.66?1:0);
  // público por distancia: cerca con todo el detalle, lejos sencillo y a más de 230 m nada
  W.publico=cam=>{const G=W.gente,ex=cam.eye[0],ez=cam.eye[2],D=W.fanData,E=W.headData,C={baja:18,media:28,alta:45,ultra:70}[gfxLevel()]**2;for(const g of G)g.n=0;for(let i=0;i<W.fans.length;i++){const b=i*10,dx=D[b]-ex,dz=D[b+2]-ez,d=dx*dx+dz*dz;if(d>52900)continue;const g=G[fAn[i]+(d>C?2:0)],o=g.n++*10;for(let q=0;q<10;q++){g.dc[o+q]=D[b+q];g.dh[o+q]=E[b+q];}}
    for(const g of G){GL.setInst(g.c,g.dc.subarray(0,g.n*10),g.n);GL.setInst(g.h,g.dh.subarray(0,g.n*10),g.n);}};""")
r("W.fanData.set([x,y,z,f.v*9,1,1+f.v*0.25,1,...W.fanJ[i]],b);W.headData.set([x,y+1.3+f.v*0.28,z,0,1,1,1,...W.fanSkin[i]],b);}","const e=0.93+f.v*0.17;W.fanData.set([x,y,z,fYaw[i],e,e,e,...W.fanJ[i]],b);W.headData.set([x,y+1.48*e,z,fYaw[i],e,e,e,...W.fanSkin[i]],b);}W.folT=null;};")
r("GL.setInst(W.fanBody,W.fanData,F.length);GL.setInst(W.fanHead,W.headData,F.length);};","")
r("{GL.draw(W.fanBody);GL.draw(W.fanHead);}","{for(const g of W.gente)if(g.n){GL.draw(g.c);GL.draw(g.h);}}",2)
r("W.folT=now;W.folX=ex;","W.folT=now;W.publico(cam);W.folX=ex;")
r("f(W.fanBody);f(W.fanHead);","for(const g of W.gente){f(g.c);f(g.h);}")
# bruma al pie de las montañas: se funden con el horizonte en vez de parecer islas flotando
r("if(uFogConst>=0.0)return uFogConst;","if(uFogConst>=0.0)return mix(1.0,uFogConst,smoothstep(0.0,50.0,w.y-uEye.y));")

# el follaje nunca es luminoso (las puntas nevadas pasaban de 1 y brillaban de noche); la flor, más clara
r(" float em=step(1.05,max(vC.r,max(vC.g,vC.b)));"," float em=uDet>2.5&&uDet<3.5?0.0:step(1.05,max(vC.r,max(vC.g,vC.b)));")
r("const HOJA={summer:['#a4b862','#98b058','#b0bd6c'],spring:['#bfd670','#e6bccb','#c6d678']","const HOJA={summer:['#a4b862','#98b058','#b0bd6c'],spring:['#bfd670','#ffd6e2','#c6d678']")
r("col=hex((HOJA[style]||HOJA.summer)[vr%3]);","col=hex((HOJA[style]||HOJA.summer)[vr%3]).map(v=>style==='spring'&&vr%3===1?v*1.45:v);")
r("for(let q=0;q<11;q++){const a=trk.as[i],o=","for(let q=0,nq=cd?7:11;q<nq;q++){const a=trk.as[i],o=")
# fotos de "Elige un tramo" con el mundo nuevo (vis/fotos.js las saca; aquí ya vienen listas)
i=s.index('<script id="thumb-data">'); j=s.index("</script>",i)
s=s[:i]+'<script id="thumb-data">/* fotos de los tramos para el menú */const THUMB='+open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'fotos.json'),encoding='utf8').read()+';'+s[j:]
