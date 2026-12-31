// Pajonal y plumeros de la sierra (Argentina): briznas de tres caras, sin tapa
function brizna(g,x,z,tx,ty,tz,r,c){const B=[0,1,2].map(k=>[x+Math.cos(k*2.094)*r,0,z+Math.sin(k*2.094)*r]);for(let k=0;k<3;k++)g.tri(B[k],B[(k+1)%3],[tx,ty,tz],c,[(x+tx)/2,ty*0.4,(z+tz)/2]);}
function geoPaja(lo){const g=new Geo(),C=['#c4ab5c','#a89a50','#d2ba70','#8f8a48'].map(hex),n=lo?4:8;for(let k=0;k<n;k++){const a=k*2.4,d=0.35+0.4*((k*5)%4)/3,h=0.7+0.4*((k*7)%5)/4;brizna(g,Math.cos(a)*0.14,Math.sin(a)*0.14,Math.cos(a)*d,h,Math.sin(a)*d,lo?0.2:0.13,C[k%4]);}return g;}
function geoCortadera(lo){const g=new Geo(),V=['#7d8a48','#98974f','#66773c','#b0a45e'].map(hex),P=['#efe3c8','#e2d2b0','#f5ecd8'].map(hex);
  // mata: muchas hojas finas que se abren y caen
  for(let k=0;k<(lo?3:9);k++){const a=k*2.4,d=0.45+0.3*((k*5)%4)/3,h=0.3+0.16*((k*3)%5)/4,c=V[k%4],mx=Math.cos(a)*d*0.55,mz=Math.sin(a)*d*0.55,w=lo?0.07:0.045,px=-Math.sin(a)*w,pz=Math.cos(a)*w;if(lo){brizna(g,Math.cos(a)*0.08,Math.sin(a)*0.08,Math.cos(a)*d,h,Math.sin(a)*d,0.08,c);continue;}
    const A=[Math.cos(a)*0.06-px,0,Math.sin(a)*0.06-pz],B=[Math.cos(a)*0.06+px,0,Math.sin(a)*0.06+pz],C=[mx+px,h,mz+pz],D=[mx-px,h,mz-pz],T=[Math.cos(a)*d*1.15,h*0.72,Math.sin(a)*d*1.15],q=[0,-1,0];g.quad(A,B,C,D,c,q);g.tri(D,C,T,c,[mx,-1,mz]);g.quad(D,C,B,A,c,[mx,h*3,mz]);g.tri(T,C,D,c,[mx,h*4,mz]);}
  // plumas largas y delgadas, un poco vencidas en la punta
  for(let k=0;k<(lo?3:6);k++){const a=k*2.4+0.6,d=0.08+0.2*((k*3)%5)/4,h=0.72+0.28*((k*5)%7)/6,x=Math.cos(a)*d,z=Math.sin(a)*d,x2=x*1.6,z2=z*1.6,w=lo?0.05:0.04;const an=(y,f,m)=>[0,1,2].map(q=>[x2*f+Math.cos(q*2.094+a)*w*m,h*y,z2*f+Math.sin(q*2.094+a)*w*m]),M=an(0.66,0.98,1),U=an(0.86,1.12,0.8),T=[x2*1.45,h*0.99,z2*1.45],Bt=[x2*0.7,h*0.42,z2*0.7],ct=[x2,h*0.75,z2];
    for(let q=0;q<3;q++){const r=(q+1)%3;g.tri(M[q],M[r],Bt,P[(k+1)%3],ct);if(lo)g.tri(M[q],M[r],T,P[k%3],ct);else{g.quad(M[q],M[r],U[r],U[q],P[k%3],ct);g.tri(U[q],U[r],T,P[(k+2)%3],ct);}}}return g;}
// Bandera oficial de Argentina: tres franjas iguales, proporción 5:8 y Sol de Mayo (disco y rayos rectos y ondulados alternados) en la blanca.
// P(u,v,e): punto de la tela, u y v de 0 a 1, separado e metros de ella. rayos: 16 de cerca, 8 en las chicas. La tela deja pasar la luz: normales hacia arriba
const AR_C=['#74acdf','#ffffff','#74acdf'].map(q=>hex(q).map(v=>v*1.22)),AR_S=hex('#f6b40e').map(v=>v*1.25),AR_B=hex('#9a4a0c');
function telaAr(g,P,n,rayos,asp,dos,luz){const m0=g.p.length;for(let i=0;i<n;i++)for(let k=0;k<3;k++)g.quad(P(i/n,(k+1)/3,0),P((i+1)/n,(k+1)/3,0),P((i+1)/n,k/3,0),P(i/n,k/3,0),AR_C[k]);
  for(const e of dos?[-0.025,0.025]:[0.03]){const q=(r,a,h)=>P(0.5+Math.cos(a)*r/asp,0.5+Math.sin(a)*r,e*(h||1)),R=0.075,L=rayos>8?10:7;
    for(let k=0;k<rayos;k++){const a=k/rayos*6.2832,w=2.9/rayos*0.62,on=k%2?0.045:0,l=k%2?0.155:0.17;g.tri(q(R*0.9,a-w),q(R*0.9,a+w),q(l,a+on*2.2),AR_S);}
    if(rayos>8)for(let k=0;k<L;k++)g.tri(q(0,0,1.25),q(R*1.16,k/L*6.2832,1.25),q(R*1.16,(k+1)/L*6.2832,1.25),AR_B);for(let k=0;k<L;k++)g.tri(q(0,0,1.6),q(R,k/L*6.2832,1.6),q(R,(k+1)/L*6.2832,1.6),AR_S);}
  if(luz!==false)for(let i=m0;i<g.p.length;i+=3){g.n[i]=0;g.n[i+1]=1;g.n[i+2]=0;}}
function geoBanAr(){const g=new Geo();g.cyl(0.035,0.025,-1.8,3.5,4,hex('#d8d8d4'));const W=2.0,A=1.25;telaAr(g,(u,v,e)=>[u*W,3.42-v*A-0.05*u*u,0.13*Math.sin(u*5.6)*(0.3+u)+e],4,16,1.6,true);return g;}
function geoTrapo(){const g=new Geo(),P=hex('#8a6a42'),W=1.9,A=1.5;for(const x of [-W/1.2,W/1.2])g.box(x-0.04,x+0.04,-0.6,1.95,-0.04,0.04,P);telaAr(g,(u,v,e)=>[(u-0.5)*W*1.66,1.9-v*A-0.1*(1-4*(u-0.5)*(u-0.5)),0.07+e],4,16,1.66*W/A,false);return g;}
function geoFanAr(){const g=geoCuerpo('#2b3f66',0,0),C=[0.95,0.95,0.95],V=hex('#74acdf');g.box(-0.19,0.19,0.6,1.12,-0.045,0.045,V);g.beam([0,1.08,-0.17],[0.06,1.5,-0.3],0.09,0.08,C);g.beam([0.06,1.5,-0.3],[0.1,1.78,-0.26],0.08,0.07,FAN_P);g.beam([0,1.08,0.17],[0.1,0.86,0.24],0.09,0.08,C);g.beam([0.1,0.86,0.24],[0.24,1.0,0.14],0.08,0.07,FAN_P);
  g.beam([0.1,1.7,-0.26],[0.12,3.05,-0.3],0.03,0.03,hex('#d8d8d4'));telaAr(g,(u,v,e)=>[0.12-u*1.2,3.02-v*0.75-0.05*u,-0.3-0.1*u-0.05*Math.sin(u*5)+e],2,8,1.6,true);return g;}
