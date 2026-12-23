
// ===== GARAJE (DEV): sala 3D propia donde se elige el carro. Se construye la primera vez que se entra =====
const Gar={m:null,th:2.15,sw:null,out:0,k:1,drag:0,rev:0,
 build(){const o={},g=new Geo(),W=[0.60,0.60,0.61],W2=[0.50,0.50,0.52],RD=hex('#c81410'),YE=hex('#ffcc00'),BK=[0.075,0.08,0.09],ST=hex('#8b929c'),WD=hex('#a9743f'),FL=[0.27,0.28,0.31];
  const X0=-7.5,X1=7.5,Z0=-5.5,Z1=9.5,HT=4.7,DW=2.9,DH=3.5,PR=2.95; // sala, puerta y plataforma
  // suelo de resina con sombra pintada junto a las paredes; el hueco del centro es la plataforma
  const N=30,fx=i=>X0+(X1-X0)*i/N,fz=j=>Z0+(Z1-Z0)*j/N,sh=(x,z)=>{const e=Math.min(x-X0,X1-x,z-Z0,Z1-z),r=Math.hypot(x,z);return (0.62+0.38*smoothstep(0,1.6,e))*(r<PR+1.1?0.72+0.28*smoothstep(PR,PR+1.1,r):1);};
  for(let i=0;i<N;i++)for(let j=0;j<N;j++){const x=fx(i),z=fz(j),x2=fx(i+1),z2=fz(j+1),q=[[x,z],[x2,z],[x2,z2],[x,z2]];if(q.every(p=>Math.hypot(p[0],p[1])<PR-0.05))continue;
    const s=(i+j)%2?1:0.94;g.quad([x,0,z],[x2,0,z],[x2,0,z2],[x,0,z2],[1,1,1]);const b=g.c.length-18;[0,1,2,0,2,3].forEach((k,n)=>{const v=sh(q[k][0],q[k][1])*s;for(let c=0;c<3;c++)g.c[b+n*3+c]=FL[c]*v;});}
  // franja de peligro alrededor de la plataforma y líneas de pista hacia la puerta
  for(let k=0;k<48;k++){const a=k/48*Math.PI*2,b=(k+1)/48*Math.PI*2,P=(r,t)=>[Math.cos(t)*r,0.012,Math.sin(t)*r];g.quad(P(PR+0.06,a),P(PR+0.34,a+0.09),P(PR+0.34,b+0.09),P(PR+0.06,b),k%2?YE:BK);}
  for(const s of [-1,1])for(let z=Z0+0.2;z>-9;z-=9)g.quad([s*2.3,0.012,Z0],[s*2.45,0.012,Z0],[s*2.45,0.012,-3.4],[s*2.3,0.012,-3.4],YE);
  const wall=(a,b,c,d,col,ctr)=>g.quad(a,b,c,d,col,ctr),R=(x0,x1,y0,y1,z,col)=>wall([x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z],col,[(x0+x1)/2,(y0+y1)/2,z-5]);
  // pared del fondo con el hueco de la puerta; paredes laterales por bloques, con zócalo oscuro y raya roja
  for(const [y0,y1,c] of [[0,1.0,W2.map(v=>v*0.55)],[1.0,1.14,RD],[1.14,HT,W]]){for(const [a,b] of [[X0,-DW],[DW,X1]])R(a,b,y0,y1,Z0,c);
    for(const s of [-1,1]){const x=s>0?X1:X0;for(let k=0;k<6;k++){const z=Z0+(Z1-Z0)*k/6,z2=Z0+(Z1-Z0)*(k+1)/6,v=k%2?1:0.955;wall([x,y0,z],[x,y0,z2],[x,y1,z2],[x,y1,z],c.map(q=>q*v),[x+s*5,y0,z]);}}}
  R(-DW,DW,DH,HT,Z0,W);
  // techo, vigas y tubos
  g.quad([X0,HT,Z0],[X1,HT,Z0],[X1,HT,Z1],[X0,HT,Z1],[0.17,0.175,0.19],[0,HT+5,0]);for(const z of [-3.2,0,3.2,6.4])g.box(X0,X1,HT-0.34,HT-0.1,z-0.09,z+0.09,[0.24,0.25,0.28]);
  for(const x of [-6.9,-6.6])g.box(x,x+0.12,HT-0.6,HT-0.48,Z0,Z1,x<-6.8?RD:ST);
  for(const s of [-1,1]){g.box(s*DW-0.12,s*DW+0.12,0,DH+0.1,Z0,Z0+0.2,BK);} g.box(-DW-0.12,DW+0.12,DH,DH+0.34,Z0,Z0+0.42,[0.2,0.21,0.23]);
  // luces: tubos encendidos (valores > 1 = brillan solos)
  for(const x of [-3.1,0,3.1])for(const z of [-1.9,2.4]){g.box(x-0.1,x+0.1,HT-0.5,HT-0.44,z-1.35,z+1.35,[1.5,1.46,1.34]);g.box(x-0.16,x+0.16,HT-0.44,HT-0.36,z-1.45,z+1.45,[0.3,0.31,0.33]);}
  // banco de trabajo, cajones y prensa (izquierda)
  g.box(X0,-6.45,0.86,0.96,-4.4,0.6,WD);g.box(X0+0.05,-6.55,0.1,0.86,-4.3,-2.6,RD);for(let k=0;k<5;k++)g.box(-6.56,-6.53,0.17+k*0.14,0.27+k*0.14,-4.2,-2.7,RD.map(v=>v*0.7)),g.box(-6.53,-6.5,0.21+k*0.14,0.24+k*0.14,-3.9,-3.0,ST);
  for(const z of [-2.3,0.45])g.box(-6.62,-6.5,0,0.86,z,z+0.1,BK);g.box(-7.0,-6.7,0.96,1.16,-0.6,-0.25,hex('#2f5f8f'));g.box(-6.95,-6.5,1.02,1.09,-0.5,-0.36,ST);
  g.box(-7.2,-6.8,0.96,1.42,-3.9,-3.3,[0.12,0.125,0.14]);g.box(-6.8,-6.79,1.0,1.38,-3.85,-3.35,[1.1,1.3,1.5]);
  // tablero de herramientas
  g.box(X0,X0+0.05,1.5,2.9,-4.3,0.4,[0.30,0.31,0.34]);{const r=mulberry32(5);for(let k=0;k<13;k++){const z=-4.1+k*0.34,h=0.35+r()*0.4,y=2.7,c=[ST,RD,YE][Math.floor(r()*3)];g.box(X0+0.05,X0+0.1,y-h,y,z,z+0.05,ST);g.box(X0+0.05,X0+0.12,y-h-0.16,y-h,z-0.03,z+0.08,c);}}
  for(let k=0;k<6;k++){const m=g.mark();g.cyl(0.09+k*0.018,0.09+k*0.018,0,0.05,10,ST);g.xform(m,(v,n)=>n?[v[1],v[0],v[2]]:[X0+0.05+v[1],1.78+v[0],-3.9+k*0.42+v[2]]);}
  // elevador y gato, bidones, conos y cajas
  for(const [x,z,c,h] of [[6.7,-4.6,RD,0.9],[6.05,-4.75,hex('#2f5f8f'),0.9],[6.6,-3.95,YE,0.62]]){const m=g.mark();g.cyl(0.3,0.3,0,h,12,c,c.map(v=>v*0.7));g.cyl(0.31,0.31,h*0.33,h*0.37,12,c.map(v=>v*0.6));g.xform(m,(v,n)=>n?v:[v[0]+x,v[1],v[2]+z]);}
  for(const [x,z] of [[-3.6,-4.7],[-3.15,-4.95],[3.7,-4.8]]){const m=g.mark();g.box(-0.2,0.2,0,0.04,-0.2,0.2,BK);g.cyl(0.15,0.03,0.04,0.55,9,hex('#ff6a1a'));g.cyl(0.115,0.085,0.2,0.32,9,[0.95,0.95,0.95]);g.xform(m,(v,n)=>n?v:[v[0]+x,v[1],v[2]+z]);}
  for(const [x,y,z,s,c] of [[-5.2,0,-4.8,0.62,WD],[-4.65,0,-4.95,0.5,WD],[-5.15,0.62,-4.85,0.45,hex('#c89a5e')]])g.box(x-s/2,x+s/2,y,y+s,z-s/2,z+s/2,c,null);
  g.box(4.35,5.75,0.12,0.24,-4.9,-4.2,RD);g.beam([4.4,0.24,-4.55],[3.8,0.95,-4.55],0.06,0.06,ST);for(const x of [4.5,5.6]){g.box(x-0.06,x+0.06,0,0.14,-4.95,-4.15,BK);}
  // estantería de ruedas (derecha): las ruedas son las del carro elegido
  o.racks=[];for(const y of [0.42,1.42,2.42]){g.box(6.72,X1,y-0.36,y-0.3,-2.6,2.0,ST);for(const z of [-2.55,1.95])g.box(6.74,6.82,0,2.9,z-0.04,z+0.04,BK);for(let k=0;k<5;k++)o.racks.push([7.08,y+0.03,-2.05+k*0.86]);}
  g.box(6.9,X1,0,1.05,3.0,4.4,[0.2,0.21,0.24]);for(let k=0;k<4;k++){const m=g.mark();g.ico(0.17,[hex('#f4f4f2'),RD,YE,hex('#1d3fa3')][k]);g.xform(m,(v,n)=>n?v:[v[0]+7.15,v[1]*1.05+1.2,v[2]+3.2+k*0.34]);g.box(6.95,7.02,1.17,1.24,3.09+k*0.34,3.31+k*0.34,BK);}
  o.sala=GL.fromGeo(g);
  // plataforma giratoria: disco oscuro (casi espejo) y aro de luz
  const d=new Geo();for(let k=0;k<48;k++){const a=k/48*Math.PI*2,b=(k+1)/48*Math.PI*2,P=(r,t,y)=>[Math.cos(t)*r,y,Math.sin(t)*r];d.tri([0,0.1,0],P(PR-0.08,a,0.1),P(PR-0.08,b,0.1),[0.10,0.105,0.12]);}
  o.disco=GL.fromGeo(d);const e=new Geo();for(let k=0;k<48;k++){const a=k/48*Math.PI*2,b=(k+1)/48*Math.PI*2,P=(r,t,y)=>[Math.cos(t)*r,y,Math.sin(t)*r];e.quad(P(PR-0.08,a,0.1),P(PR,a,0.1),P(PR,b,0.1),P(PR-0.08,b,0.1),[1.6,1.28,0.25]);e.quad(P(PR,a,0),P(PR,b,0),P(PR,b,0.1),P(PR,a,0.1),[0.2,0.21,0.23],[0,0,0]);}
  o.aro=GL.fromGeo(e);
  // puerta enrollable (se abre al salir) y la luz de fuera
  const p=new Geo();for(let k=0;k<14;k++){const y=k*DH/14;p.quad([-DW,y,0],[DW,y,0],[DW,y+DH/14*0.86,0.03],[-DW,y+DH/14*0.86,0.03],k===3||k===4?YE:[0.55,0.57,0.61],[0,y,-5]);p.quad([-DW,y+DH/14*0.86,0.03],[DW,y+DH/14*0.86,0.03],[DW,y+DH/14,0],[-DW,y+DH/14,0],[0.33,0.34,0.37],[0,y,-5]);}
  o.puerta=GL.fromGeo(p);const s=new Geo(),L=[[0,[1.1,1.0,0.8]],[1.1,[1.45,1.3,1.02]],[DH+0.3,[1.2,1.35,1.55]]];for(let k=0;k<2;k++){s.quad([-DW-2,L[k][0],0],[DW+2,L[k][0],0],[DW+2,L[k+1][0],0],[-DW-2,L[k+1][0],0],L[k][1],[0,1,-5]);}
  o.fuera=GL.fromGeo(s);
  // letreros: nombre del juego, estudio, banderas y dorsal
  const c=canvasTex(1024,512,(q,w,h)=>{q.fillStyle='#0d0e11';q.fillRect(0,0,w,h);const F='"Saira Condensed",sans-serif';q.textBaseline='middle';q.textAlign='center';q.fillStyle='#e10600';q.fillRect(0,0,w,8);q.fillStyle='#ffcc00';q.font='italic 900 150px '+F;q.fillText('BORN TO RALLY',w/2,108,960);
    [['#ce1126','#ffffff'],['#006aa7','#fecc00'],['#046a38','#da291c'],['#ffffff','#002f6c'],['#aa151b','#f1bf00']].forEach(([a,b],i)=>{const x=i*164+8,y=212;q.fillStyle=a;q.fillRect(x,y,156,110);q.fillStyle=b;if(i===0)q.fillRect(x,y+55,156,55);if(i===1||i===3){q.fillRect(x+44,y,24,110);q.fillRect(x,y+43,156,24);}if(i===2)q.fillRect(x+62,y,94,110);if(i===4)q.fillRect(x,y+28,156,54);});
    q.fillStyle='#14183a';q.fillRect(832,212,192,110);q.fillStyle='#fff';q.font='900 62px '+F;q.fillText('ERA',928,256);q.font='700 24px '+F;q.fillText('G A M E S',928,300);
    q.fillStyle='#f3f1ea';q.fillRect(0,336,1024,176);q.fillStyle='#e10600';q.fillRect(0,336,1024,20);q.fillStyle='#15161a';q.font='900 92px '+F;q.fillText('SIN PRISA NO HAY TIEMPO',w/2,440,980);});
  o.tex=GL.tex(c,false);const v=new Geo(),Q=(a,b,u,ctr)=>{const [x0,y0,x1,y1]=u.map((n,i)=>n/(i%2?512:1024));v.quad(a[0],b[0],b[1],a[1],[1,1,1],ctr,[x0,y1,x1,y1,x1,y0,x0,y0]);};
  Q([[-2.7,3.93,Z0+0.45],[-2.7,4.5,Z0+0.45]],[[2.7,3.93,Z0+0.45],[2.7,4.5,Z0+0.45]],[0,0,1024,206],[0,4,Z0-5]);
  for(let i=0;i<5;i++){const z=-4.2+i*1.75;Q([[X1-0.03,3.2,z],[X1-0.03,4.05,z]],[[X1-0.03,3.2,z+1.2],[X1-0.03,4.05,z+1.2]],[i*164+8,212,i*164+164,322],[X1+5,3,z]);}
  Q([[X0+0.03,3.15,1.6],[X0+0.03,4.0,1.6]],[[X0+0.03,3.15,-3.4],[X0+0.03,4.0,-3.4]],[0,336,1024,512],[X0-5,3,0]);Q([[-6.9,1.7,Z0+0.03],[-6.9,2.75,Z0+0.03]],[[-4.9,1.7,Z0+0.03],[-4.9,2.75,Z0+0.03]],[832,212,1024,322],[-6,2,Z0-5]);
  o.letras=GL.fromGeo(v);o.Z0=Z0;o.DH=DH;this.m=o;},
 // cambiar de carro: la sala parpadea, la plataforma gira y suena el motor del nuevo
 cambia(dir){if(this.sw||this.out)return;const O=claseCarros(claseDe(settings.car));if(O.length<2)return;const a=O[(O.indexOf(settings.car)+dir+O.length)%O.length];this.sw={t:0,dir,a,hecho:false,lib:this.pide(a),esp:0};Snd.clank(0.5);},
 pide(a){const id=CARS[a].id,L=libDe(id);return CARROS[id]&&L.fab?libreaPide(id,L):null;},
 // entrar con un carro, o cambiarle la librea: a oscuras hasta que la pintura está lista
 va(a,mudo){settings.car=a;saveSettings();const lib=this.pide(a);if(mudo&&(!lib||lib.ok)){this.sw=null;ensureCar();return;}this.sw={t:0.2,dir:mudo?0:1,a,hecho:false,lib,esp:0,mudo};},
 sale(fn){if(this.out)return;this.out=0.001;this.fin=fn;Snd.blowoff();},
 env(){const c=[0.60,0.575,0.53];return {gar:true,sunDir:sunVec(66,62),sunCol:c,ambSky:[0.62,0.64,0.69],ambGnd:[0.36,0.35,0.36],fog:[0.1,0.1,0.12],fogN:60,fogF:120,sunK:0.1,stars:0,hl:0,wet:0,rain:false,fogSun:[0,0,0],cloud:0,wind:0,amb:true,mist:[0,1,0],sunP:0.6,lo:[-0.004,0,0.014],hi:[0.014,0.006,-0.008],grade:{tint:[1,1,1],sat:1.08,con:1.08,vig:0.44,bloom:0.3}};},
 render(dt){const gl=GL.gl;if(!this.m)this.build();if(!carMesh||!this.sw||this.sw.hecho)ensureCar();const o=this.m,cam=S.cam,land=VW>VH;
  let luz=1;if(this.sw){const w=this.sw;w.t+=dt;if(!w.hecho&&w.t>0.2&&w.lib&&!w.lib.ok&&w.esp<1.5){w.esp+=dt;w.t=0.2;} // a oscuras hasta que la librea esté lista
   if(!w.hecho&&w.t>0.2){w.hecho=true;settings.car=w.a;saveSettings();ensureCar();uiRender();if(!w.mudo)this.rev=0.001;}
    luz=w.t<0.2?1-w.t/0.2*0.88:w.t<0.32?0.12:w.t<0.38?0.8:w.t<0.44?0.3:Math.min(1,0.4+(w.t-0.44)*2.4);this.th+=w.dir*dt*7*Math.exp(-w.t*4.2);if(w.t>0.72)this.sw=null;}
  if(this.rev){this.rev+=dt;const r=this.rev,k=r<0.32?r/0.32:r<0.5?1:Math.max(0,1-(r-0.5)/0.7);Snd.engine(0.12+0.8*k,r<0.5?1:0,0,true,900,0,false,false);if(r>1.25){this.rev=0;Snd.engine(0,0,0,false,900);}}
  this.th+=dt*0.22;if(this.out){this.out=Math.min(1.05,this.out+dt/0.95);if(this.out>=1){const f=this.fin;this.out=0;this.fin=null;if(f)f();if(menuScr!=='gar')return false;}}
  const ab=smoothstep(0,0.62,this.out),ade=smoothstep(0.35,1,this.out),sx=Math.sin(S.clock*0.3)*0.18;S.clock+=0;
  const E=this.env(),E0=S.env,W0=S.W;for(const k of ['sunCol','ambSky','ambGnd'])E[k]=E[k].map(v=>v*luz);S.env=E;
  const e0=land?[-3.3+sx,1.7,6.7]:[-2.3+sx,1.9,8.7],t0=land?[0.1,0.92,0]:[0,-0.2,0],e1=[-0.6,1.7,-3.9],t1=[-0.2,1.6,-12];
  cam.eye=e0.map((v,i)=>v+(e1[i]-v)*ade);cam.eye[0]-=1.9*Math.sin(Math.PI*ade);cam.eye[1]+=0.7*Math.sin(Math.PI*ade); // rodea el carro
  cam.tgt=t0.map((v,i)=>v+(t1[i]-v)*ade);cam.y=0;cam.fov=(land?44:60)*Math.PI/180;if(this.drag)cam.eye[0]-=this.drag*0.004;
  // sombra: sólo el carro y lo que está cerca
  S.shOn=!!Shadow.size;S.shK=S.shOn?0.8:0;const R0=Shadow.C.map(c=>c.R);S.flash=0;S.hlPos=[0,HT_G,0.6];S.hlDir=[0,-1,0];E.hl=0.42*luz;Shadow.C[0].R=5.5;Shadow.C[1].R=13;
  if(S.shOn){const dp=GL.progs.depth,u=dp.u,sz=Shadow.size;gl.bindFramebuffer(gl.FRAMEBUFFER,Shadow.fbo);gl.viewport(0,0,sz*2,sz);gl.depthMask(true);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.disable(gl.BLEND);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(2,4);gl.useProgram(dp.p);gl.uniform1f(u.uInst,0);gl.uniform1f(u.uSway,0);
    for(let ci=0;ci<2;ci++){const c=Shadow.C[ci];shadowMatrix(c,0,0,0,E.sunDir);gl.viewport(ci*sz,0,sz,sz);gl.uniformMatrix4fv(u.uLVP,false,c.LVP);this.carro(dp);}gl.disable(gl.POLYGON_OFFSET_FILL);}
  Post.begin();gl.clearColor(0.05,0.05,0.06,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.depthMask(true);gl.disable(gl.BLEND);
  M4.persp(cam.fov,VW/VH,0.15,60,P);M4.lookAt(cam.eye,cam.tgt,[0,1,0],V);M4.mul(P,V,VP);M4.invert(VP,INV);
  const lp=GL.progs.lit,u=lp.u;setLitCommon(lp);gl.vertexAttrib3f(6,1,1,1);
  // reflejo del carro en la plataforma (se pinta del revés y el disco lo tapa a medias)
  if(gfxLevel()!=='baja'){M4.ident(TT);TT[5]=-1;TT[13]=0.2;M4.mul(VP,TT,CM5);gl.uniformMatrix4fv(u.uVP,false,CM5);gl.uniform1f(u.uShK,0);this.carro(lp);gl.uniformMatrix4fv(u.uVP,false,VP);gl.uniform1f(u.uShK,S.shK);gl.uniformMatrix4fv(u.uModel,false,MI);gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.uniform1f(u.uAlpha,0.8);GL.draw(o.disco);gl.uniform1f(u.uAlpha,1);gl.disable(gl.BLEND);}
  else{gl.uniformMatrix4fv(u.uModel,false,MI);GL.draw(o.disco);}
  GL.draw(o.aro);GL.draw(o.sala);
  if(ab>0){M4.ident(TT);TT[14]=o.Z0-2.2;gl.uniformMatrix4fv(u.uModel,false,TT);GL.draw(o.fuera);}
  M4.ident(TT);TT[5]=Math.max(0.03,1-ab);TT[13]=o.DH*(1-TT[5]);TT[14]=o.Z0+0.04;gl.uniformMatrix4fv(u.uModel,false,TT);GL.draw(o.puerta);
  gl.uniformMatrix4fv(u.uModel,false,MI);gl.uniform1f(u.uUseTex,1);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,o.tex);gl.uniform3f(u.uSky,luz,luz,luz);gl.uniform3f(u.uGnd,luz*0.9,luz*0.9,luz*0.9);GL.draw(o.letras);gl.uniform1f(u.uUseTex,0);gl.uniform3fv(u.uSky,E.ambSky);gl.uniform3fv(u.uGnd,E.ambGnd);
  const w0=carMesh.wl[0][3]||carMesh.wheel;for(const r of o.racks){M4.trs(r[0],r[1],r[2],0,Math.PI/2,0.4,TT);gl.uniformMatrix4fv(u.uModel,false,TT);GL.draw(w0);}
  this.carro(lp);gl.uniform1f(u.uWet,0);Post.grabDepth();Post.end(E,0,dt);
  Shadow.C.forEach((c,i)=>c.R=R0[i]);S.env=E0;S.W=W0;return true;},
 carro(p){drawCarMesh(p,this.th,[0,1,0],0,0.1,0,0,0,0.25,0,false);}};
const HT_G=4.6;
