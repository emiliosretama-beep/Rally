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
