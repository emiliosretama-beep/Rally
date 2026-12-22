# Parche del coche (usa r() y s de proto.py)
# --- sombreador: modo 4 = coche (calcas sobre la pintura, cristal y plástico con su propio brillo)
r("if(uDet>2.5){float lod=","if(uDet>3.5){calca=tx.a;b=b*(1.0-tx.a)+tx.rgb;}else if(uDet>2.5){float lod=")
r("vec3 b=mix(vC,uTint.rgb,uTint.a);float al=uAlpha;","vec3 b=mix(vC,uTint.rgb,uTint.a);float al=uAlpha,calca=0.0;")
r("if(uDet>2.5){float bk=","if(uDet>2.5&&uDet<3.5){float bk=")
r(" if(uGloss>0.0){vec3 Hs="," if(uGloss>0.0){float vid=1.0-smoothstep(0.02,0.05,distance(vC,vec3(0.114,0.149,0.22))),osc=(1.0-smoothstep(0.12,0.24,max(vC.r,max(vC.g,vC.b))))*(1.0-vid),brl=uGloss*mix(mix(1.0,0.3,osc),1.5,vid)*(1.0-0.45*calca);b*=mix(1.0,0.35,vid*(1.0-calca));vec3 Hs=")
s=s.replace("70.0)*0.75*sh*uGloss;","mix(90.0,320.0,vid))*mix(0.8,2.2,vid)*sh*brl;")
r("sp+=env*(0.09+0.6*fr)*uGloss;}","sp+=env*(mix(0.085,0.2,vid)+0.6*fr)*brl;}")
# --- dibujo
r("if(p.u.uGloss)gl.uniform1f(p.u.uGloss,1);GL.draw(carMesh.body);if(p.u.uGloss)gl.uniform1f(p.u.uGloss,0);}",
  "if(p.u.uGloss){gl.uniform1f(p.u.uGloss,1);gl.uniform1f(p.u.uUseTex,1);gl.uniform1f(p.u.uDet,4);gl.bindTexture(gl.TEXTURE_2D,carMesh.tex);}GL.draw(carMesh.body);if(p.u.uGloss){gl.uniform1f(p.u.uGloss,0);gl.uniform1f(p.u.uUseTex,0);gl.uniform1f(p.u.uDet,0);}}")
r("gl.uniformMatrix4fv(p.u.uModel,false,CM3);\n  GL.draw(C.mesh);","gl.uniformMatrix4fv(p.u.uModel,false,CM3);\n  gl.uniform1f(p.u.uUseTex,1);gl.uniform1f(p.u.uDet,4);gl.bindTexture(gl.TEXTURE_2D,carMesh.tex);GL.draw(C.mesh);gl.uniform1f(p.u.uUseTex,0);gl.uniform1f(p.u.uDet,0);")
r("if(carLivery!==k){carMesh=buildCar(","if(carLivery!==k){if(carMesh&&carMesh.tex)GL.gl.deleteTexture(carMesh.tex);carMesh=buildCar(")
# --- luces: faro con óptica oscura y tiras de luz
r("const HEAD=[1.7,1.7,1.55],","const HEAD=[0.6,0.66,0.72],LUZ=[1.75,1.75,1.65],")
r("DRL=[1.95,1.95,1.85]","DRL=[1.6,1.6,1.55]")
r("box(F.x,F.x+0.012,0.50,0.57,sg*0.34,sg*0.58,HEAD);","box(F.x,F.x+0.012,0.50,0.57,sg*0.34,sg*0.58,HEAD);for(const zz of [0.39,0.47])elip(b,F.x+0.012,0.532,sg*zz,0.012,0.026,0.03,LUZ);")
r("HEAD,0.008);\n    skin([Bk.x","HEAD,0.008);skin([F.x-0.01,Fb.x,Fb.x-0.12,Fb.x-0.22],x=>0.575+(F.x-x)*0.29,x=>0.59+(F.x-x)*0.3,DRL,0.011);\n    skin([Bk.x")
r("x=>0.62+(F.x-x)*0.30,HEAD,0.008);","x=>0.62+(F.x-x)*0.30,HEAD,0.008);skin([F.x-0.01,1.78,1.68,1.58],x=>0.55+(F.x-x)*0.30,x=>0.585+(F.x-x)*0.30,LUZ,0.011);")
r("sg*0.28,sg*0.50,HEAD);\n","sg*0.28,sg*0.50,HEAD);elip(b,F.x+0.012,0.535,sg*0.38,0.012,0.028,0.034,LUZ);\n")
# faros auxiliares redondos
r("box(F.x+0.03,F.x+0.08,0.58,0.74,z-0.11,z+0.11,carbon);box(F.x+0.08,F.x+0.09,0.60,0.72,z-0.095,z+0.095,POD);","elip(b,F.x+0.03,0.665,z,0.052,0.1,0.1,carbon);disco(b,F.x+0.088,0.665,z,0.088,black);disco(b,F.x+0.092,0.665,z,0.078,POD);")
# --- casco: sin franja pintada por polígonos (va en la decoración) y aletas con canto redondeado
r("return j===1?skirt:j===3?s1:body;};","return j===1?skirt:body;};const casco0=b.mark();let casco1=0,cascoA=0;")
r("  const wr=D.wr,tw=D.tw,wz=D.wz;\n","  const wr=D.wr,tw=D.tw,wz=D.wz;cascoA=b.mark();\n")
r("const N=10,r0=wr+0.035,r1=wr+0.13,zi=wz-tw-0.02,zo=D.arch;","const N=20,r0=wr+0.035,r1=wr+0.13,zi=wz-tw-0.02,zo=D.arch,PF=[[r0-0.004,zo-0.03,1],[r0+0.012,zo-0.004,0],[r0+0.045,zo,0],[r1-0.03,zo-0.012,0],[r1-0.006,zo-0.045,0],[r1+0.004,zo-0.1,0],[r1,zi,0]];")
i=s.index("      b.quad(P(a0,r0,zo),P(a1,r0,zo),P(a1,r1,zo),P(a0,r1,zo),body,"); j=s.index("      b.quad(P(a0,r0,zi)",i)
s=s[:i]+"""      for(let q=0;q<PF.length-1;q++){const [ra,za]=PF[q],[rb,zb]=PF[q+1];b.quad(P(a0,ra,za),P(a1,ra,za),P(a1,rb,zb),P(a0,rb,zb),body,[xw,wr,(zo-0.3)*sg]);}
"""+s[j:]
# --- cabina curva
i=s.index("    b.quad(m(A,-1),m(A,1),m(T,1),m(T,-1),glass,ctr);"); j=s.index("      // retrovisor",i)
s=s[:i]+"""    casco1=b.mark();
    // mallas curvas: parabrisas (arqueado), techo (abombado) y portón; cuadrículas alineadas con marcos y cristales para que los bordes salgan limpios
    const malla=(U,W,f,col)=>{for(let i=0;i<U.length-1;i++)for(let j=0;j<W.length-1;j++)b.quad(f(U[i],W[j]),f(U[i],W[j+1]),f(U[i+1],W[j+1]),f(U[i+1],W[j]),col((U[i]+U[i+1])/2,(W[j]+W[j+1])/2),ctr);};
    const VW_=[-1,-0.92,-0.6,-0.3,0,0.3,0.6,0.92,1],mix=(p,q,t)=>p+(q-p)*t,bow=0.13;
    const fPar=(u,w)=>[mix(C.xa,C.xt,u)+bow*(1-w*w)*(1-0.55*u),mix(C.yb,C.yr,u)+0.035*(1-w*w)*u+0.022*Math.sin(Math.PI*u),w*mix(C.wa,C.wt,u)];
    malla([0,0.05,0.25,0.5,0.75,0.9,1],VW_,fPar,(u,w)=>Math.abs(w)>0.92||u<0.05?black:u>0.9?dark:glass);
    const fTe=(u,w)=>[mix(C.xt,C.xr,u)+bow*0.45*(1-w*w)*(1-u)-0.05*(1-w*w)*u,C.yr+0.035*(1-w*w)+0.018*Math.sin(Math.PI*u),w*C.wt*(1+0.012*Math.sin(Math.PI*u))];
    malla([0,0.15,0.35,0.6,0.85,1],VW_,fTe,()=>roof);
    const fPo=(u,w)=>[mix(C.xr,C.xh,u)-0.05*(1-w*w),mix(C.yr,C.yh,u)+0.035*(1-w*w)*(1-u)+0.02*Math.sin(Math.PI*u),w*mix(C.wt,C.wh,u)];
    malla([0,0.06,C.gf*0.5,C.gf,(C.gf+1)/2,1],VW_,fPo,(u,w)=>u<C.gf&&u>0.06&&Math.abs(w)<0.92?glass:u<C.gf&&u>0.06?black:body);
    const Hb=[C.xh-0.05,C.yb,C.wb+0.02];b.quad(m(H,-1),m(H,1),m(Hb,1),m(Hb,-1),body,ctr);       // panel bajo la luneta
    both(sg=>{ // costados: cristales con marco de goma, pilar B negro y pilar C de carrocería
      const arr=x=>x>=C.xt?fPar((C.xa-x)/(C.xa-C.xt),1):x>=C.xr?fTe((C.xt-x)/(C.xt-C.xr),1):fPo((C.xr-x)/(C.xr-C.xh),1);
      const xc=C.xr+(model==='lino'?-0.12:0.06),st=[C.xa,C.xa-0.1,mix(C.xa,C.xt,0.4),mix(C.xa,C.xt,0.75),C.xt,C.bp+0.05,C.bp-0.05,mix(C.bp,xc,0.5),xc+0.03,xc,mix(xc,C.xh,0.5),C.xh].sort((p,q)=>q-p);
      const fila=x=>{const T=arr(x),h=T[1]-C.yb,k=h>0.13?1:h/0.13,Y=[C.yb,C.yb+0.025*k,C.yb+0.025*k+(h-0.095*k)*0.5,T[1]-0.07*k,T[1]-0.045*k,T[1]];
        return Y.map(y=>{const t=h>1e-4?(y-C.yb)/h:0;return [mix(x,T[0],t),y,(mix(C.wb,T[2],t)+0.028*Math.sin(Math.PI*Math.min(1,t)))*sg];});};
      for(let k=0;k<st.length-1;k++){const A=fila(st[k]),B=fila(st[k+1]),x=(st[k]+st[k+1])/2,pilB=Math.abs(x-C.bp)<0.05,pilC=x<xc,goma=x<xc+0.03&&!pilC;
        for(let q=0;q<5;q++)b.quad(A[q],A[q+1],B[q+1],B[q],pilC?body:q===4?body:q===3||q===0||pilB||goma?black:glass,ctr);}
"""+s[j:]
r("const mx=C.xa-0.12;b.box(mx-0.12,mx+0.02,C.yb+0.06,C.yb+0.16,sg*(C.wa+0.05),sg*(C.wa+0.14),body);","const mx=C.xa-0.12;elip(b,mx-0.03,C.yb+0.115,sg*(C.wa+0.1),0.075,0.06,0.085,body);")
r("b.box(mx+0.015,mx+0.022,C.yb+0.07,C.yb+0.15,sg*(C.wa+0.06),sg*(C.wa+0.13),glass);});}","b.box(mx-0.1,mx-0.094,C.yb+0.08,C.yb+0.15,sg*(C.wa+0.05),sg*(C.wa+0.15),glass);});}\n  const casco2=b.mark();")
# --- puertas: las juntas, el dorsal y las franjas van dibujados en la decoración; sólo queda el tirador
i=s.index("    box(dx1,dx1+0.012,0.38,C.yb,sg*dz-0.004"); j=s.index("    box(C.bp-0.18,C.bp-0.06,0.74,0.77",i); s=s[:i]+s[j:]
i=s.index("    box(-0.55,0.25,0.36,0.62,sg*dz-0.004"); j=s.index("  // capó: franjas de la decoración",i); s=s[:i]+"  });\n"+s[j:]
r("  hoodStripe(-0.2,-0.05,s1);hoodStripe(0.05,0.2,s2);\n","")
r("    box(X-0.005,X,0.60,0.655,-zb,zb,s1);box(X-0.005,X,0.572,0.592,-zb,zb,s2);\n","")
r("geoText(b,'ERA 07',[X-0.016,0.4975,0],Z,Y,0.07,black,ctr);","placa(b,X-0.0125);")
i=s.index("    if(r1){geoText(b,'ERA',"); j=s.index("    const R=[C.xr,C.yr],H=[C.xh,C.yh],dx=",i); s=s[:i]+s[j:]
i=s.index("    const R=[C.xr,C.yr],H=[C.xh,C.yh],dx="); j=s.index("  {const ex=lights.exh;",i); s=s[:i]+"  }\n"+s[j:]
# escape redondo
r("b.box(ex[0]-0.02,ex[0]+0.16,ex[1]-0.05,ex[1]+0.05,ex[2]-0.06,ex[2]+0.06,carbon);b.box(ex[0]-0.025,ex[0]-0.015,ex[1]-0.035,ex[1]+0.035,ex[2]-0.04,ex[2]+0.04,black);}","{const m=b.mark();b.cyl(0.055,0.055,ex[0]-0.03,ex[0]+0.16,14,hex('#8b8f96'));b.xform(m,(v,n)=>n?[v[1],v[0],v[2]]:[v[1],v[0]+ex[1],v[2]+ex[2]]);disco(b,ex[0]-0.033,ex[1],ex[2],0.044,black,-1);}}")
# --- rueda: neumático con hombro, disco y pinza
r("  w.cyl(wr,wr,-tw,tw,18,tyre,side);w.cyl(wr*0.7,wr*0.7,-tw-0.004,tw+0.004,18,well,well);","  w.cyl(wr,wr,-tw+0.035,tw-0.035,30,tyre,tyre,hex('#1b1c20'));for(const q of [-1,1]){w.cyl(q<0?wr-0.03:wr,q<0?wr:wr-0.03,q<0?-tw:tw-0.035,q<0?-tw+0.035:tw,30,side,side);w.cyl(wr*0.46,wr*0.46,q*(tw-0.03)-0.012,q*(tw-0.03)+0.012+q*0.0,20,hex('#8d9198'),hex('#a4a8af'));}\n  w.cyl(wr*0.7,wr*0.7,-tw+0.045,tw-0.045,22,well,well);")
s=s.replace("for(let k=0;k<18;k++){const a0=k/18*Math.PI*2,a1=(k+1)/18*Math.PI*2,P=(r,a)=>[Math.cos(a)*r,y,Math.sin(a)*r];","for(let k=0;k<30;k++){const a0=k/30*Math.PI*2,a1=(k+1)/30*Math.PI*2,P=(r,a)=>[Math.cos(a)*r,y,Math.sin(a)*r];")
r("annulus(wr*0.6,wr*0.7,s*(tw+0.012),rimC,s);","annulus(wr*0.62,wr*0.7,s*(tw+0.01),rimC,s);annulus(wr*0.7,wr*0.76,s*(tw+0.004),side,s);")
r("w.box(0.05,wr*0.64,y0,y1,-0.022,0.022,rimC);","{const a=D.spokes>8?0.013:0.024;w.hexa([[0.05,y0-s*0.03,-a*1.3],[wr*0.65,y0,-a],[wr*0.65,y0,a],[0.05,y0-s*0.03,a*1.3],[0.05,y1-s*0.012,-a*0.8],[wr*0.65,y1,-a*0.7],[wr*0.65,y1,a*0.7],[0.05,y1-s*0.012,a*0.8]],rimC);}")
# --- uv de la decoración y textura
r("  suaviza(b,0.62);suaviza(w,0.8);\n","  calcaUV(b,[[casco0,cascoA,0],[cascoA,casco1,1],[casco1,casco2,2]],xB,xF);suaviza(b,0.62);suaviza(w,0.8);\n")
r("  return {body:makeDentable(b),clean:","  return {tex:calcaTex(L,D,C,model,xB,xF),body:makeDentable(b),clean:")
r("function suaviza(g,ct){","""// piezas redondas: elipsoide, disco mirando a x y placa de matrícula
function elip(g,cx,cy,cz,sx,sy,sz,col){const NA=12,NB=7,P=(i,j)=>{const a=i/NA*6.28319,b=(j/NB-0.5)*3.14159;return [cx+Math.cos(b)*Math.cos(a)*sx,cy+Math.sin(b)*sy,cz+Math.cos(b)*Math.sin(a)*sz];};
  for(let j=0;j<NB;j++)for(let i=0;i<NA;i++){if(j>0)g.tri(P(i,j),P(i+1,j),P(i+1,j+1),col,[cx,cy,cz]);if(j<NB-1)g.tri(P(i,j),P(i+1,j+1),P(i,j+1),col,[cx,cy,cz]);else if(j===0)g.tri(P(i,j),P(i+1,j+1),P(i,j+1),col,[cx,cy,cz]);}}
function disco(g,x,y,z,r,col,dir){for(let k=0;k<18;k++){const a=k/18*6.28319,b=(k+1)/18*6.28319;g.tri([x,y,z],[x,y+Math.sin(a)*r,z+Math.cos(a)*r],[x,y+Math.sin(b)*r,z+Math.cos(b)*r],col,[x-(dir||1),y,z]);}}
// ----- decoración dibujada: costados (dos filas), vista superior y zaga en una textura; lo transparente deja ver la pintura -----
const CT={W:2048,H:2048,k:420,x0:-2.2,y0:0.2,h:525,top:1050,z0:-0.95,rear:1850,kr:330};
function placa(g,x){const U=(z,y)=>[(1300+(z+0.25)*600)/CT.W,(1862+(0.555-y)*600)/CT.H],q=[[-0.25,0.44],[0.25,0.44],[0.25,0.555],[-0.25,0.555]];g.quad(...q.map(([z,y])=>[x,y,z]),[1,1,1],[x+1,0.5,0],q.flatMap(([z,y])=>U(z,y)));}
function calcaUV(g,R,xB,xF){const T=CT;for(const [a,b,tipo] of R)for(let i=a;i<b;i+=9){const c=(g.p[i]+g.p[i+3]+g.p[i+6])/3,cz=(g.p[i+2]+g.p[i+5]+g.p[i+8])/3,cy=(g.p[i+1]+g.p[i+4]+g.p[i+7])/3,nx=Math.abs(g.n[i]),ny=g.n[i+1],q=i/3*2;
    if(Math.max(g.c[i],g.c[i+1],g.c[i+2])<0.09)continue; // gomas y pasos de rueda, sin calcas
    for(let k=0;k<3;k++){const x=g.p[i+k*3],y=g.p[i+k*3+1],z=g.p[i+k*3+2];let u,v;
      if(tipo===1&&Math.abs(g.n[i+2])<0.7)continue;
      if(tipo===0&&nx>0.8&&c<xB+0.2){u=10+(z+0.95)*T.kr;v=T.rear+(0.95-y)*T.kr*0.99;if(y>0.95||cy<0.36)continue;}
      else if(nx>0.8&&ny<0.5)continue;
      else if(Math.abs(ny)>0.52){if(ny<0||cy<0.55)continue;u=(x-T.x0)*T.k;v=T.top+(z-T.z0)*T.k;}
      else{const d=cz>0;u=d?(x-T.x0)*T.k:(-x-T.x0)*T.k;v=(d?0:T.h)+T.h-4-(y-T.y0)*T.k;}
      g.u[q+k*2]=u/T.W;g.u[q+k*2+1]=v/T.H;}}}
function calcaTex(L,D,C,model,xB,xF){const T=CT,rnd=mulberry32(5),f='"Saira Condensed","Arial Narrow",sans-serif',claro=(()=>{const c=hex(L.body);return c[0]*0.3+c[1]*0.59+c[2]*0.11>0.5;})(),tinta=claro?'#14161a':'#ffffff';
  const cv=canvasTex(T.W,T.H,g=>{
    const jun=(fn)=>{g.lineJoin='round';g.strokeStyle='rgba(255,255,255,0.16)';g.lineWidth=2;g.save();g.translate(1.6,1.6);fn();g.stroke();g.restore();g.strokeStyle='rgba(8,9,11,0.85)';g.lineWidth=3.2;fn();g.stroke();};
    const txt=(t,x,y,px,col,al,peso)=>{g.font=(peso||'italic 900')+' '+px+'px '+f;g.fillStyle=col;g.textAlign=al||'center';g.textBaseline='middle';g.fillText(t,x,y);};
    const peg=(t,x,y,px,fo,tc)=>{g.font='italic 800 '+px+'px '+f;const w=g.measureText(t).width+px*0.6;g.fillStyle=fo;g.beginPath();g.moveTo(x-w/2+px*0.2,y-px*0.62);g.lineTo(x+w/2+px*0.2,y-px*0.62);g.lineTo(x+w/2-px*0.2,y+px*0.62);g.lineTo(x-w/2-px*0.2,y+px*0.62);g.fill();txt(t,x,y+px*0.05,px,tc,'center','italic 800');};
    for(const sd of [0,1]){g.save();g.beginPath();g.rect(0,sd*T.h,1850,T.h-2);g.clip();g.translate(0,sd*T.h);
      const X=x=>((sd?-x:x)-T.x0)*T.k,Y=y=>T.h-4-(y-T.y0)*T.k,pol=(P,c)=>{g.fillStyle=c;g.beginPath();P.forEach(([x,y],i)=>i?g.lineTo(X(x),Y(y)):g.moveTo(X(x),Y(y)));g.fill();};
      // franjas que suben hacia la zaga
      pol([[xF,0.36],[1.0,0.36],[-0.2,0.47],[-1.2,0.72],[-2.2,1.0],[-2.2,0.74],[-1.1,0.56],[-0.1,0.36],[-0.1,0.2],[xF,0.2]],L.s1);
      pol([[0.75,0.40],[-0.2,0.505],[-1.2,0.755],[-2.2,1.04],[-2.2,1.09],[-1.15,0.79],[-0.15,0.535],[0.75,0.425]],L.s2);
      // juntas: puerta delantera, puerta trasera o portezuela, aleta y tapa de gasolina
      const d1=C.xa-0.14,d0=C.bp-0.04,e0=D.wx[1]+D.wr+0.2;
      jun(()=>{g.beginPath();g.moveTo(X(d1),Y(C.yb));g.lineTo(X(d1),Y(0.42));g.quadraticCurveTo(X(d1),Y(0.35),X(d1-0.07),Y(0.35));g.lineTo(X(d0+0.06),Y(0.35));g.quadraticCurveTo(X(d0),Y(0.35),X(d0),Y(0.42));g.lineTo(X(d0),Y(C.yb));});
      if(e0<d0-0.25)jun(()=>{g.beginPath();g.moveTo(X(d0-0.02),Y(0.36));g.lineTo(X(e0+0.1),Y(0.36));g.quadraticCurveTo(X(e0),Y(0.5),X(e0-0.06),Y(0.72));g.lineTo(X(e0-0.06),Y(C.yb));});
      jun(()=>{g.beginPath();g.arc(X(D.wx[1]+0.12),Y(0.79),15,0,7);});
      // dorsal en la puerta
      const pc=X((d1+d0)/2),py=Y(0.565);g.fillStyle='#f6f6f4';g.strokeStyle='#14161a';g.lineWidth=5;g.beginPath();g.rect(pc-92,py-72,184,144);g.fill();g.stroke();g.fillStyle='#e10600';g.fillRect(pc-89,py-69,178,26);
      txt('BORN TO RALLY',pc,py-55,23,'#fff','center','italic 800');txt('7',pc+2,py+18,128,'#14161a');
      // nombres y pegatinas propias
      peg('ERA GAMES',X(0.98),Y(0.80),24,'#14161a','#ffcc00');peg('TRAMO 3D',X((e0+d0)/2-0.02),Y(0.44),22,'#ffffff','#e10600');
      txt('RALLY TEAM',X(d0-0.21),Y(0.69),24,tinta,'center','italic 800');
      // polvo: sube desde los bajos y sale de las ruedas
      const gr=g.createLinearGradient(0,Y(0.2),0,Y(0.72));gr.addColorStop(0,'rgba(140,114,78,0.78)');gr.addColorStop(0.45,'rgba(142,116,80,0.3)');gr.addColorStop(1,'rgba(142,116,80,0)');g.fillStyle=gr;g.fillRect(0,0,1850,T.h);
      for(const wx of D.wx)for(let k=0;k<150;k++){const t=rnd(),x=wx-D.wr*0.9-t*0.75,y=0.26+rnd()*0.42*(1-t*0.35);g.fillStyle=`rgba(128,102,68,${0.1+0.3*rnd()*(1-t)})`;g.beginPath();g.ellipse(X(x),Y(y),2+rnd()*12,1.5+rnd()*5,0,0,7);g.fill();}
      for(let k=0;k<700;k++){g.fillStyle=`rgba(112,88,58,${0.15+rnd()*0.35})`;const q=rnd();g.fillRect(rnd()*1850,Y(0.2+q*q*0.75),1+rnd()*2.6,1+rnd()*2.6);}
      g.restore();}
    { // vista superior: el texto se lee desde atrás (+x hacia arriba, +z a la derecha)
      g.save();g.beginPath();g.rect(0,T.top,1850,798);g.clip();const X=x=>(x-T.x0)*T.k,Z=z=>T.top+(z-T.z0)*T.k,del=(t,x,z,px,c,fr,w)=>{g.save();g.translate(X(x),Z(z));g.rotate(fr?-Math.PI/2:Math.PI/2);txt(t,0,0,px,c,'center',w);g.restore();};
      for(const [z0,z1,c] of [[-0.24,-0.05,L.s1],[0.05,0.24,L.s2]]){g.fillStyle=c;g.fillRect(X(C.xa+0.17),Z(z0),X(2.2)-X(C.xa+0.17),(z1-z0)*T.k);g.fillRect(X(C.xr),Z(z0),X(C.xt)-X(C.xr),(z1-z0)*T.k);}
      jun(()=>{g.beginPath();g.moveTo(X(C.xa+0.09),Z(-0.72));g.lineTo(X(xF-0.24),Z(-0.6));g.quadraticCurveTo(X(xF-0.1),Z(0),X(xF-0.24),Z(0.6));g.lineTo(X(C.xa+0.09),Z(0.72));}); // capó
      for(const z of [-0.5,0.5]){g.fillStyle='#8d9198';g.beginPath();g.arc(X(xF-0.36),Z(z),11,0,7);g.fill();g.fillStyle='#14161a';g.beginPath();g.arc(X(xF-0.36),Z(z),5,0,7);g.fill();} // cierres
      del('BORN TO RALLY',C.xt+0.075,0,40,'#ffffff',true,'italic 800');
      for(const [z,t] of [[-0.5,'ERA'],[0.5,'ERA']])del(t,(C.xa+xF)/2+0.12,z,84,tinta,true);
      del('7',(C.xt+C.xr)/2-0.12,-0.42,210,tinta);del('7',(C.xt+C.xr)/2-0.12,0.42,210,tinta);
      del('ERA',(C.xr+(C.xr+(C.xh-C.xr)*C.gf))/2-0.02,-0.3,92,'#ffffff');del('7',(C.xr+(C.xr+(C.xh-C.xr)*C.gf))/2-0.02,0.4,120,'#ffd22e');
      for(let k=0;k<900;k++){g.fillStyle=`rgba(150,126,90,${0.05+rnd()*0.16})`;g.fillRect(rnd()*1850,T.top+rnd()*798,1+rnd()*3,1+rnd()*2);}
      const gp=g.createLinearGradient(X(C.xh+0.35),0,X(C.xh-0.25),0);gp.addColorStop(0,'rgba(146,120,84,0)');gp.addColorStop(1,'rgba(146,120,84,0.42)');g.fillStyle=gp;g.fillRect(0,T.top,X(C.xh+0.35),798);g.restore();}
    { // zaga
      const X=z=>10+(z+0.95)*T.kr,Y=y=>T.rear+(0.95-y)*T.kr*0.99;g.save();g.beginPath();g.rect(0,T.rear,660,198);g.clip();
      g.fillStyle=L.s1;g.fillRect(0,Y(0.655),660,(0.045)*T.kr);g.fillStyle=L.s2;g.fillRect(0,Y(0.605),660,(0.018)*T.kr);
      if(model==='r1'){txt('ERA',X(-0.24),Y(0.745),34,tinta);txt('07',X(0.24),Y(0.745),34,tinta);}else txt('BORN TO RALLY',X(0),Y(0.745),30,tinta,'center','italic 900');
      const gr=g.createLinearGradient(0,Y(0.3),0,Y(0.95));gr.addColorStop(0,'rgba(136,110,74,0.75)');gr.addColorStop(0.5,'rgba(140,114,78,0.32)');gr.addColorStop(1,'rgba(142,116,80,0.1)');g.fillStyle=gr;g.fillRect(0,T.rear,660,198);
      for(let k=0;k<500;k++){g.fillStyle=`rgba(112,88,58,${0.12+rnd()*0.3})`;g.fillRect(rnd()*660,T.rear+rnd()*198,1+rnd()*2.4,1+rnd()*2.4);}g.restore();
      g.fillStyle='#f4f4f0';g.fillRect(1300,1862,300,69);g.fillStyle='#1d3fa3';g.fillRect(1300,1862,34,69);g.strokeStyle='#22252b';g.lineWidth=4;g.strokeRect(1302,1864,296,65);txt('ERA 07',1468,1899,56,'#14161a','center','800');}
    g.clearRect(0,0,6,6);
  });
  const gl=GL.gl;gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);const t=GL.tex(cv,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);return t;}
function suaviza(g,ct){""")

r("if(well&&j<=4)return black;","if(well&&j<=3)return black;")
