
// ===== AMBIENTE NUEVO (DEV): "cada tramo, su hora" =====
// Sólo cambia lo que se ve y se oye. El trazado, los sólidos, el agarre y los tiempos salen de los datos de siempre: aquí no se tocan.
// Todo lo añadido que esté al alcance del coche es blando (hierba, matas, cinta, público que se aparta); los árboles nuevos empiezan
// donde el coche ya no llega (a 34 m de la carretera el juego lo devuelve a la pista).
// el/az: altura y rumbo del sol · sun: color de la luz · sky/gnd: luz de relleno (sombras) · mist: [cima sobre la carretera, grosor, densidad]
const AMB={
 bosque:{n:['Primera luz','First light'],el:19,az:-28,zen:'#4f86b4',hor:'#f7dcae',fog:'#dccfae',sun:[1.62,1.16,0.68],sky:[0.30,0.38,0.46],gnd:[0.27,0.25,0.18],band:[0.42,0.24,0.06],mist:[3.4,6,0.72],
  g1:'#5b7a34',g2:'#7f8a3e',mount:'#4f6f74',cloud:0.3,cl:'#ffe9c8',cd:'#8f9db0',air:'polen',forest:'cono',grass:1,gc:'#8fa04a',bush:['#4e6e30','#5e7a34','#6f7f38'],lo:[-0.012,0.004,0.03],hi:[0.03,0.012,-0.02],snd:'bosque'},
 nieve:{n:['Hora azul','Blue hour'],el:14,az:-150,zen:'#3a62a0',hor:'#f3c2b4',fog:'#bccbe2',sun:[1.16,0.84,0.72],sky:[0.42,0.55,0.74],gnd:[0.42,0.46,0.58],band:[0.42,0.14,0.08],mist:[0.8,5,0.45],
  g1:'#eef2fa',g2:'#dfe6f4',mount:'#5a6c94',cloud:0.42,cl:'#f6c6c4',cd:'#6a78a6',air:'cristal',forest:'nevado',grass:0.16,gc:'#a08c66',lo:[0,0.004,0.028],hi:[0.02,0.0,0.005],snd:'viento'},
 asfalto:{n:['Claro tras la tormenta','After the storm'],el:27,az:-12,zen:'#39485e',hor:'#c9bfa4',fog:'#a9adab',sun:[1.62,1.38,0.98],sky:[0.30,0.34,0.42],gnd:[0.24,0.23,0.2],band:[0.28,0.2,0.08],mist:[-1.5,9,0.4],
  g1:'#7a8646',g2:'#9a9648',mount:'#4c5a6c',cloud:0.74,cl:'#d8cdb4',cd:'#434e60',air:'polen',forest:'copa',grass:0.9,gc:'#b0aa58',bush:['#5a6b38','#6e7638','#83803c'],lo:[-0.01,0,0.022],hi:[0.025,0.015,-0.01],snd:'viento'},
 desierto:{n:['Último sol','Last sun'],el:15,az:-66,zen:'#4a4f86',hor:'#ff9d52',fog:'#e59560',sun:[1.75,0.98,0.52],sky:[0.38,0.33,0.48],gnd:[0.36,0.22,0.16],band:[0.55,0.2,0.02],mist:[1.6,5,0.42],
  g1:'#cf7f45',g2:'#b8643a',mount:'#9c4a38',cloud:0.34,cl:'#ffb98a',cd:'#8a5a74',air:'arena',grass:0.42,gc:'#c79a58',bush:['#8a7442','#9c7c48','#7a6a3c'],lo:[0.008,-0.004,0.028],hi:[0.04,0.008,-0.03],snd:'viento'},
 colinas:{n:['Tarde dorada','Golden afternoon'],el:27,az:-168,zen:'#2f78c4',hor:'#ffe7b4',fog:'#d8d8bc',sun:[1.62,1.24,0.76],sky:[0.30,0.40,0.52],gnd:[0.27,0.28,0.18],band:[0.34,0.22,0.05],mist:[-3,10,0.4],
  g1:'#6c8f36',g2:'#9a9c42',mount:'#5a7c84',cloud:0.4,cl:'#fff2d8',cd:'#92a6bc',air:'polen',forest:'mixto',grass:1.15,gc:'#a8b050',bush:['#587a30','#6a8636','#7f8c3c'],lo:[-0.012,0.004,0.024],hi:[0.03,0.015,-0.018],snd:'bosque'},
 riudecanyes:{n:['Calima de tarde','Evening haze'],el:20,az:-136,zen:'#5a93bd',hor:'#ffdaa2',fog:'#e8cda2',sun:[1.66,1.18,0.70],sky:[0.34,0.38,0.46],gnd:[0.32,0.26,0.18],band:[0.42,0.22,0.03],mist:[-2,14,0.5],
  g1:'#a07a48',g2:'#aa9452',mount:'#7a7a6c',cloud:0.22,cl:'#fff0d4',cd:'#c0ae9c',air:'polen',forest:'mata',grass:0.8,gc:'#c8aa60',bush:['#66703c','#7a7a42','#566636'],lo:[0,0,0.022],hi:[0.035,0.012,-0.024],snd:'grillo'},
 montecarlo:{n:['Cumbres rosas','Alpenglow'],el:27,az:-108,zen:'#3f6cb0',hor:'#f8c4ac',fog:'#c4c8da',sun:[1.62,1.10,0.86],sky:[0.48,0.56,0.74],gnd:[0.46,0.46,0.52],band:[0.42,0.14,0.06],mist:[-6,16,0.6],
  mount:'#7f86a6',cloud:0.34,cl:'#ffcfc0',cd:'#6f7ca6',air:'cristal',forest:'nevado',grass:0.34,gc:'#a8925e',lo:[0,0,0.028],hi:[0.03,0.002,-0.004],snd:'viento'},
 suecia:{n:['Polvo de diamante','Diamond dust'],el:13,az:38,zen:'#4f9ad0',hor:'#ffe2b6',fog:'#dcdfe2',sun:[1.42,1.08,0.74],sky:[0.42,0.54,0.70],gnd:[0.42,0.45,0.52],band:[0.36,0.2,0.04],mist:[1.4,4,0.5],
  mount:'#5c7488',cloud:0.24,cl:'#fff0dc',cd:'#8fb0cc',air:'cristal',forest:'nevado',grass:0.14,gc:'#b09a6a',lo:[-0.008,0.002,0.024],hi:[0.028,0.014,-0.01],snd:'viento'},
 portugal:{n:['Niebla del Atlántico','Atlantic mist'],el:31,az:-52,zen:'#86aec4',hor:'#f0ecdc',fog:'#d6d9d0',sun:[1.30,1.16,0.92],sky:[0.40,0.45,0.48],gnd:[0.30,0.30,0.25],band:[0.2,0.16,0.08],mist:[0.6,14,0.78],
  g1:'#6c8238',g2:'#5a7c3c',mount:'#5c7a6c',cloud:0.56,cl:'#ffffff',cd:'#a4b4b8',air:'bruma',forest:'copa',grass:1.1,gc:'#86a048',bush:['#4f7030','#c2a836','#5c7a34','#46662e'],lo:[-0.004,0.008,0.014],hi:[0.012,0.01,-0.004],snd:'bosque'},
 finlandia:{n:['Sol de medianoche','Midnight sun'],el:12,az:34,zen:'#3a7894',hor:'#ffc890',fog:'#e2c4a2',sun:[1.8,1.14,0.66],sky:[0.36,0.45,0.52],gnd:[0.29,0.26,0.22],band:[0.5,0.2,0.04],mist:[0.2,6,0.55],
  g1:'#66803a',g2:'#8a8c40',mount:'#46646a',cloud:0.36,cl:'#ffc49a',cd:'#6e8a98',air:'polen',forest:'mixto',grass:1,gc:'#a4a04a',bush:['#54702f','#6a7c34','#7c7c38'],lo:[-0.006,0.004,0.032],hi:[0.035,0.006,-0.018],snd:'lago'},
 vallserena:{n:['Caliza al sol','Limestone light'],el:34,az:-112,zen:'#1f62b0',hor:'#dfe3d8',fog:'#cfd2c6',sun:[1.52,1.34,1.02],sky:[0.30,0.37,0.50],gnd:[0.32,0.29,0.23],band:[0.14,0.1,0.04],mist:[-10,20,0.35],
  g1:'#97864e',g2:'#7c8a44',mount:'#7c8a90',cloud:0.3,cl:'#ffffff',cd:'#a8b8cc',air:'polen',forest:'mata',grass:0.8,gc:'#bca85c',bush:['#5c6c38','#70763e','#4e6032'],lo:[-0.006,0,0.02],hi:[0.022,0.012,-0.014],snd:'grillo'}};
const ambOn=()=>settings.amb!=='old';
const ambMode=id=>!ambOn()?false:settings.amb==='fac'&&AMB[id]?'fac':'new';
const ambName=id=>AMB[id]?(ambMode(id)==='fac'?facLuz(id):AMB[id]).n[settings.lang==='es'?0:1]:'';
const mix3=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
const toHex=c=>'#'+c.map(v=>Math.round(clamp(v,0,1)*255).toString(16).padStart(2,'0')).join('');
// aspecto del tramo en su estación: la hora del tramo manda; la estación la enfría, la calienta o la nieva
function ambLook(L,st,season,dc){const fac=ambMode(st.id)==='fac',A=fac?facLuz(st.id):AMB[st.id];if(!A)return;L.fac=fac&&!!FAC[st.id];L.hora=A;L.sunAz=A.az;L.sunEl=A.el;
  const lock=seasonLocked(st.id),s=lock?'verano':season,base={zen:L.zen,hor:L.hor};
  let zen=hex(A.zen),hor=hex(A.hor),fog=hex(A.fog);L.aSun=A.sun.slice();L.aSky=A.sky.slice();L.aGnd=A.gnd.slice();L.aBand=A.band.slice();
  if(s==='verano'||s==='primavera'&&st.id==='portugal'){if(A.g1&&!dc.winter){L.ground=toHex(mix3(hex(L.ground),hex(A.g1),0.75));L.ground2=toHex(mix3(hex(L.ground2||L.ground),hex(A.g2),0.75));}}
  else if(s==='primavera'){L.sunEl=A.el+4;hor=mix3(hor,[0.95,0.96,0.92],0.3);L.aSun=mix3(L.aSun,[1.4,1.25,1.0],0.35);L.ground=toHex(mix3(hex(L.ground),hex(A.g1||L.ground),0.3));}
  else if(s==='otono'){L.sunEl=Math.max(11,A.el-3);hor=mix3(hor,hex('#f3b26a'),0.35);fog=mix3(fog,hex('#d9b48a'),0.3);L.aSun=mix3(L.aSun,[1.7,1.08,0.56],0.4);}
  else if(s==='invierno'){L.sunEl=Math.max(12,Math.min(18,A.el-4));const c=dc.winter;zen=mix3(zen,hex(c?'#4a6fa8':'#5f8ab4'),0.6);hor=mix3(hor,hex(c?'#f2cfc4':'#eadfcf'),0.6);fog=mix3(fog,hex(c?'#c6cce0':'#cfd0cc'),0.7);
    L.aSun=mix3(L.aSun,c?[1.3,0.95,0.82]:[1.3,1.06,0.84],0.7);L.aSky=mix3(L.aSky,c?[0.42,0.52,0.74]:[0.36,0.42,0.54],0.8);L.aGnd=mix3(L.aGnd,c?[0.4,0.44,0.56]:L.aGnd,0.8);}
  L.zen=toHex(zen);L.hor=toHex(hor);L.fog=toHex(fog);L.mount=toHex(mix3(hex(L.mount),hex(A.mount),0.7));L.old=base;}
// luz, cielo, niebla y color final. De noche y con lluvia se parte de la luz de siempre (los faros siguen mandando) y se le añade la bruma
function ambEnv(e,L,dc,st,n,r){const A=L.hora;if(!A)return;e.amb=true;e.snd=A.snd;e.mist=A.mist.slice();e.lo=[0,0,0];e.hi=[0,0,0];e.band=[0,0,0];e.bandK=0;e.aur=0;e.sunP=0;e.air=null;e.dust=[1,1,1];
  if(!n&&!r){Object.assign(e,{sunDir:sunVec(L.sunEl,L.sunAz),sunCol:L.aSun,ambSky:L.aSky.map(v=>v*1.14),ambGnd:L.aGnd.map(v=>v*1.2),sunP:0.9,shK:0.88,fogN:45,fogF:320,cloud:A.cloud,cloudCol:hex(A.cl),cloudDark:hex(A.cd),
      fogSun:L.aSun.map((v,i)=>v*[0.26,0.2,0.12][i]),band:L.aBand,bandK:1,lo:A.lo,hi:A.hi,air:A.air,dust:mix3([1,1,1],L.aSun.map(v=>v/L.aSun[1]),0.35),ptK:1.06});
    e.grade={tint:[1,1,1],sat:1.05,con:1.07,vig:0.34,bloom:0.32};
    if(st.id==='asfalto')e.wind=1.8;}
  else{e.sunDir=sunVec(n?27:Math.max(30,L.sunEl),n?A.az-20:A.az);e.mist[2]*=r?0.9:0.7;
    if(r){e.fogN*=0.8;e.grade.con=1.06;e.lo=[-0.004,0,0.012];}
    if(n&&!r&&(st.id==='suecia'||st.id==='nieve'||st.id==='finlandia'))e.aur=st.id==='finlandia'?0.35:1; // aurora boreal en los tramos del norte
    if(n){e.sunCol=e.sunCol.map(v=>v*1.45);e.ambSky=e.ambSky.map(v=>v*1.3);e.ambGnd=e.ambGnd.map(v=>v*1.3);} // luna más clara: se leen mejor los bordes
    if(n&&!r)e.air=A.air==='cristal'?'cristal':A.air==='bruma'?'bruma':null;}}

// ---------- Geometría propia ----------
const flatUp=g=>{for(let i=0;i<g.n.length;i+=3){g.n[i]*=0.25;g.n[i+1]=1;g.n[i+2]*=0.25;const l=Math.hypot(g.n[i],1,g.n[i+2]);g.n[i]/=l;g.n[i+1]/=l;g.n[i+2]/=l;}return g;};
function geoTuft(vr){const g=new Geo(),r=mulberry32(900+vr),N=vr===2?4:6; // mata de hierba: hojas que salen de un punto, oscuras abajo y claras en la punta
  for(let k=0;k<N;k++){const a=k/N*6.283+r()*0.8,l=0.35+r()*0.5,h=0.6+r()*0.4,w=0.09+r()*0.05,c=Math.cos(a),s=Math.sin(a),b=0.06;
    g.tri([c*b-s*w,0,s*b+c*w],[c*b+s*w,0,s*b-c*w],[c*l,h,s*l],[1,1,1]);const q=g.c.length-9;for(let i=0;i<6;i++)g.c[q+i]=0.62;for(let i=6;i<9;i++)g.c[q+i]=1.02;}
  return flatUp(g);}
function geoFarCone(snow){const g=new Geo(),a=hex(snow?'#3a5f4a':'#2f5c34'),b=hex(snow?'#dfe7f2':'#3f7038');g.cyl(1,0,0.1,1,5,a);if(snow)g.cyl(0.62,0,0.5,1.02,5,b);else g.cyl(0.7,0,0.45,1.06,5,b);return g;}
function geoFarBall(){const g=new Geo();g.cyl(0.12,0.08,0,0.4,4,hex('#5a4430'));const m=g.mark();g.ico(1,[1,1,1]);g.xform(m,(v,n)=>n?[v[0],v[1]*3,v[2]]:[v[0],v[1]*0.33+0.66,v[2]]);return g;}
function geoFanAmb(){const g=geoBody(),J=[0.92,0.92,0.92];g.beam([0,1.08,-0.17],[0.1,1.62,-0.34],0.09,0.08,J);g.beam([0,1.08,0.17],[0.12,1.55,0.36],0.09,0.08,J);
  g.box(0.085,0.105,1.6,1.72,-0.37,-0.3,hex('#d9a47c'));g.box(0.1,0.13,1.53,1.65,0.33,0.4,hex('#d9a47c'));return g;}
function geoHeadAmb(){const g=geoHead(),m=g.mark();g.cyl(0.155,0.13,0.03,0.17,6,[0.32,0.33,0.38]);return g;}
function geoBigFlag(){const g=new Geo();g.cyl(0.03,0.02,0,3.4,4,hex('#d8d8d4'));const N=5;for(let i=0;i<N;i++){const a=i/N*1.7,b=(i+1)/N*1.7,za=0.12*Math.sin(a*3.4),zb=0.12*Math.sin(b*3.4);
    g.quad([a,2.35,za],[b,2.35,zb],[b,3.35,zb],[a,3.35,za],[1,1,1]);}return g;}
// sierras del fondo: dos cordilleras recortadas (la lejana, más metida en la niebla) en lugar de las pirámides
function ridgeMesh(st,L,far,snow){const r=mulberry32(st.seed+(far?71:53)),p=[r()*6,r()*6,r()*6,r()*6],N=132,M=L.mtn||[1,1],mesa=L.mesa,R=far?1050:660,top=(far?190:78)*(far?Math.max(0.5,M[1]):Math.max(0.55,Math.sqrt(M[1])));
  const rid=(a,f,q)=>1-Math.abs(Math.sin(a*f+q)),hf=a=>{let h=0.42*rid(a,2.5,p[0])+0.3*rid(a,5.5,p[1])+0.18*rid(a,11.5,p[2])+0.1*rid(a,23.5,p[3]);h=0.22+0.95*h*h;return h*top;};
  const g=new Geo(),C=hex(L.mount),W=[0.93,0.95,1.0];
  if(mesa){const f=v=>C.map(x=>x*v); // mesetas: paredones de techo plano con un zócalo de derrubios
    for(let i=0;i<(far?26:15);i++){const a=(i+r()*0.7)/(far?26:15)*6.283,w=(far?0.05:0.045)+r()*0.075,h=top*(0.32+r()*0.7),R1=R-30-r()*60,n=6;
      for(let k=0;k<n;k++){const q=(u,rr,y)=>{const b=a+(u/n-0.5)*2*w,z=rr+18*Math.sin(u*2.1+i)+Math.abs(u-n/2)*9;return [Math.cos(b)*z,y,Math.sin(b)*z];},cc=[0,-9000,0],v=0.92+0.12*((k+i)%2);
        g.quad(q(k-0.25*(k?0:1)*2,R1-55,-70),q(k+1+0.25*(k===n-1?2:0),R1-55,-70),q(k+1,R1-14,h*0.42),q(k,R1-14,h*0.42),f(v*0.96),cc);
        g.quad(q(k,R1-14,h*0.42),q(k+1,R1-14,h*0.42),q(k+1,R1,h),q(k,R1,h),f(v*1.08),cc);}}
    const m=GL.fromGeo(g,{inst:true});GL.setInst(m,new Float32Array([0,0,0,0,1,1,1,1,1,1]),1);return m;}
  for(let i=0;i<N;i++){const row=k=>{const a=(k%N)/N*Math.PI*2,h=hf(a),j=Math.sin(k*12.9)*0.5+0.5,q=(rr,y)=>[Math.cos(a)*rr,y,Math.sin(a)*rr];return [q(R-230,-70),q(R-110+j*40,h*(0.42+j*0.16)),q(R,h)];},A=row(i),B=row(i+1);
    for(let k=0;k<2;k++){const hi=(A[k][1]+B[k][1]+A[k+1][1]+B[k+1][1])/4,v=0.92+0.1*Math.sin(i*7.7+k*3),c=(snow&&hi>top*(far?0.12:0.4)?W:C).map(x=>x*v);
      const ctr=[0,-9000,0];g.tri(A[k],B[k],B[k+1],c,ctr);g.tri(A[k],B[k+1],A[k+1],c.map(x=>x*0.94),ctr);}}
  const m=GL.fromGeo(g,{inst:true});GL.setInst(m,new Float32Array([0,0,0,0,1,1,1,1,1,1]),1);return m;}

// ---------- Decorado blando: hierba, matas, piedras, cinta, banderas, más público y el bosque del fondo ----------
function ambDecor(W,decor,D,add,groundCol){const st=W.st,L=W.look,A=L.hora,H=W.H,hw=W.hw,trk=W.trk,dc=W.deco,cd=!!st.cd,rnd=mulberry32(st.seed+4099),N=trk.N;W.xfans=[];W.tuft=[];
  // rejilla de la carretera para saber a qué distancia queda cualquier punto (también de la otra pasada de una horquilla)
  const CS=20,G=new Map();for(let i=0;i<N;i+=2){const k=Math.floor(trk.xs[i]*K/CS)*65537+Math.floor(trk.ys[i]*K/CS);let a=G.get(k);if(!a)G.set(k,a=[]);a.push(i);}
  const roadD=(x,z,R)=>{const q=Math.ceil(R/CS),ci=Math.floor(x/CS),cj=Math.floor(z/CS);let m=1e9;for(let a=-q;a<=q;a++)for(let b=-q;b<=q;b++){const l=G.get((ci+a)*65537+cj+b);if(l)for(const i of l){const dx=x-trk.xs[i]*K,dz=z-trk.ys[i]*K,d=dx*dx+dz*dz;if(d<m)m=d;}}return Math.sqrt(m);};
  const SG=decor.sgrid,inSolid=(x,z,e)=>{if(!SG)return false;const l=SG.get(Math.floor(x/SOLID_CELL)*65537+Math.floor(z/SOLID_CELL));if(!l)return false;
    for(const o of l){const dx=x-o.x,dz=z-o.z;if(o.r?Math.hypot(dx,dz)<o.r+e:Math.abs(dx*o.ux+dz*o.uz)<o.hl+e&&Math.abs(-dx*o.uz+dz*o.ux)<o.hw+e)return true;}return false;};
  const T=st.town,town=i=>{const s=i*SP*K;return !!T&&s>=T[0]-14&&s<=T[1]+4;};
  const wet=(x,z)=>cd&&(H.LW&&H.LW(x,z)>0.03||H.LK&&H.LK(x,z)>0.05||H.DAM&&H.lake(x,z)>-5||H.RIV&&(q=>q&&q[0]<H.RIV.w/2+3)(H.RIV.at(x,z)));
  const kindAt=(i,sd)=>decor.kind?decor.kind[Math.min(i,(decor.kind.length>>1)-1)*2+(sd>0?1:0)]:0;
  const at=(i,off)=>{const a=trk.as[i];return [trk.xs[i]*K-Math.sin(a)*off,trk.ys[i]*K+Math.cos(a)*off];};
  const vj=(c,a)=>{const k=1+(rnd()-0.5)*a;return c.map(v=>v*k);};
  // hierba: celdas pequeñas para pintar sólo la cercana; el orden mezclado deja pintar una parte en calidad Baja
  const cells={},TC=36,gc=hex(A.gc),snow=!!dc.winter,dry=hex('#a8926a'),den=(snow?Math.min(0.3,A.grass):A.grass);
  const tuft=(x,z,s,h,c)=>{const k=Math.floor(x/TC)+'|'+Math.floor(z/TC);(cells[k]||(cells[k]={cx:(Math.floor(x/TC)+0.5)*TC,cz:(Math.floor(z/TC)+0.5)*TC,d:[]})).d.push([x,H(x,z)-0.03,z,rnd()*6.28,s,h,s,c[0],c[1],c[2]]);};
  for(let i=0;i<N;i++)for(const sd of [-1,1]){if(town(i))continue;const kd=kindAt(i,sd);if(kd===6)continue;const o0=hw+(kd?2.7:cd?1.9:2.5);
    for(let q=0;q<(A.gn||3);q++){if(rnd()>den*0.86)continue;const off=o0+Math.pow(rnd(),1.6)*(q?9:15),[x,z]=at(i,off*sd);if(roadD(x,z,CS)<o0-0.15||wet(x,z)||inSolid(x,z,0.3))continue;
      const nn=terrainNormal(H,x,z,1.5);if(nn[1]<0.8)continue;const g=groundCol(x,z,H(x,z),nn),big=rnd(),h=(0.22+big*0.34)*(A.gh||1)*(st.id==='desierto'?0.9:1)*(off<o0+1.2?0.7:1);
      tuft(x,z,h*(0.8+rnd()*0.5),h,vj(snow?dry:mix3(g.map(v=>v*1.35),gc,0.45),0.3));}
    // matas bajas y piedras sueltas del arcén
    if(rnd()<0.05*Math.min(1,den+0.2)&&!snow&&A.bush){const [x,z]=at(i,(o0+1+rnd()*8)*sd),r=0.32+rnd()*0.42;if(roadD(x,z,CS)>o0+0.7&&!wet(x,z)&&!inSolid(x,z,0.8))add('x_mata',()=>geoShrubCD(false),x,z,rnd()*6,r,r*(0.7+rnd()*0.4),r,vj(hex(A.bush[Math.floor(rnd()*A.bush.length)]),0.3),-r*0.12);}
    if(rnd()<0.06&&!snow){const [x,z]=at(i,(hw+1.2+rnd()*2.6)*sd),r=0.05+rnd()*0.1;if(roadD(x,z,CS)>hw+0.9)add('x_canto',geoIco,x,z,rnd()*6,r*1.3,r*0.8,r,vj([0.6,0.57,0.52],0.3),0.02);}}
  for(const k in cells){const c=cells[k];for(let i=c.d.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[c.d[i],c.d[j]]=[c.d[j],c.d[i]];}
    for(let v=0;v<2;v++){const l=c.d.filter((_,i)=>i%2===v);if(l.length)W.tuft.push({cx:c.cx,cz:c.cz,v,n:l.length,d:new Float32Array(l.flat())});}}
  // bosque del fondo: árboles sencillos a partir de 37 m de cualquier punto de la carretera (el coche no llega)
  if(A.forest){const F=A.forest,ot=dc.tree==='autumn',sp=dc.tree==='spring',CB=snow||F==='nevado'?null:ot?['#b8641e','#c98a2a','#8a5a28','#7a6a34']:F==='mata'?['#55683a','#64723e','#485c34']:sp?['#6f9a40','#82a84a','#5c8a38']:['#4c7432','#5a8038','#426a2e'];
    for(let i=0;i<N;i+=2)for(const sd of [-1,1]){if(rnd()>(F==='mata'?0.45:0.62))continue;const [x,z]=at(i,(hw+37+Math.pow(rnd(),1.4)*75)*sd),v=rnd();if(roadD(x,z,40)<hw+36||wet(x,z)||inSolid(x,z,3))continue;
      const con=F==='cono'||F==='nevado'||snow||F==='mixto'&&rnd()<0.6;
      if(con){const h=9+v*8,R=h*0.2;add(snow||F==='nevado'?'x_conoN':'x_cono',()=>geoFarCone(snow||F==='nevado'),x,z,v*20,R,h,R,vj([1,1,1],0.35),-0.4);}
      else{const h=F==='mata'?3+v*3.5:6+v*6,R=h*(F==='mata'?0.5:0.36);add('x_copa',geoFarBall,x,z,v*20,R,h,R,vj(hex(CB[Math.floor(rnd()*CB.length)]),0.3),-0.3);}}}
  // público: cinta amarilla y negra delante de cada grupo, banderas y más gente (se aparta como la de siempre)
  const tape=new Geo(),YE=[1.0,0.78,0.08],BK=[0.09,0.09,0.1],PO=hex('#8a6a42'),JK=['#d7263d','#1d3fa3','#ffcf33','#2e8b57','#f07c24','#7a3fa3','#f4f4f4','#2a2a2a'],FC=(st.flag||['#ffcf33','#d7263d','#f4f4f4']).map(hex);
  const M=D.N,ptD=(i,off)=>{const a=D.as[i];return [D.xs[i]*K-Math.sin(a)*off,D.ys[i]*K+Math.cos(a)*off];};
  const okSoft=(x,z,e)=>roadD(x,z,CS)>hw+1.5&&!wet(x,z)&&!inSolid(x,z,e);
  const runTape=(i0,i1,off)=>{let prev=null;for(let i=Math.max(0,i0);i<=Math.min(M-1,i1);i+=7){const [x,z]=ptD(i,off);if(!okSoft(x,z,0.5)){prev=null;continue;}const y=H(x,z),p=[x,y+0.95,z];
      {const m=tape.mark();tape.box(-0.03,0.03,-0.2,1.05,-0.03,0.03,PO);tape.xform(m,(v,n)=>n?v:[v[0]+x,v[1]+y,v[2]+z]);}
      if(prev)for(let k=0;k<6;k++){const f=q=>{const t=q/6,s=-0.14*4*t*(1-t);return [prev[0]+(p[0]-prev[0])*t,prev[1]+(p[1]-prev[1])*t+s,prev[2]+(p[2]-prev[2])*t];},a=f(k),b=f(k+1);
        tape.quad(a,b,[b[0],b[1]-0.11,b[2]],[a[0],a[1]-0.11,a[2]],k%2?BK:YE);}
      prev=p;}};
  let extra=0;const MAXF=110,people=(i0,i1,o0,o1,n)=>{for(let q=0;q<n&&extra<MAXF;q++){const i=clamp(Math.round(i0+rnd()*(i1-i0)),0,M-1),s=o1>0?1:-1,off=(Math.abs(o0)+rnd()*Math.abs(o1-o0))*s,[x,z]=ptD(i,off);if(!okSoft(x,z,0.8)||Math.abs(H(x,z)-H(...ptD(i,hw*s)))>3)continue;
      W.xfans.push({x:x/K,y:z/K,hx:x/K,hy:z/K,c:JK[Math.floor(rnd()*JK.length)],v:rnd()});extra++;}};
  const flag=(i,off)=>{const [x,z]=ptD(clamp(i,0,M-1),off);if(okSoft(x,z,1))add('x_band',geoBigFlag,x,z,rnd()*6.28,1,1,1,FC[Math.floor(rnd()*FC.length)],0);};
  const townD=i=>town(D===trk?i:N-1-i);
  for(const [c,b,f] of [[D.startI,-10,52],[D.finishI,-60,14]])for(const s of [-1,1]){if(townD(c))continue;const o=hw+3.1;runTape(c+b,c+f,o*s);people(c+b,c+f,(o+0.8)*s,(o+3.4)*s,17);for(const k of [0.12,0.5,0.86])flag(Math.round(c+b+(f-b)*k),(o+4+rnd())*s);}
  {const cl=[];for(const f of decor.fans){if(f.fix)continue;const x=f.x*K,z=f.y*K;let bi=-1,bd=1e9;const ci=Math.floor(x/CS),cj=Math.floor(z/CS);for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const l=G.get((ci+a)*65537+cj+b);if(l)for(const i of l){const d=Math.hypot(x-trk.xs[i]*K,z-trk.ys[i]*K);if(d<bd){bd=d;bi=i;}}}
      if(bi<0)continue;const a=trk.as[bi],sd=(x-trk.xs[bi]*K)*-Math.sin(a)+(z-trk.ys[bi]*K)*Math.cos(a)>0?1:-1;cl.push({i:bi,sd,d:bd});}
    cl.sort((a,b)=>a.sd-b.sd||a.i-b.i);let g=null;const gs=[];for(const c of cl){if(g&&g.sd===c.sd&&c.i-g.i1<16){g.i1=c.i;g.d=Math.min(g.d,c.d);g.n++;}else gs.push(g={sd:c.sd,i0:c.i,i1:c.i,d:c.d,n:1});}
    for(const q of gs){if(q.n<3||town(q.i0)||kindAt(q.i0,q.sd))continue;const o=q.d-0.9;if(o<hw+1.7)continue;
      const R=D!==trk,i0=R?M-1-q.i1:q.i0,i1=R?M-1-q.i0:q.i1,s=R?-q.sd:q.sd;if(Math.abs(D.xs[i0]-trk.xs[R?q.i1:q.i0])>60)continue; // el regreso recorre la misma carretera al revés
      runTape(i0-6,i1+6,o*s);people(i0-4,i1+4,(q.d+0.8)*s,(q.d+3.2)*s,Math.min(9,q.n));flag(i0-3,(q.d+3.8)*s);if(q.n>6)flag(i1+3,(q.d+4.2)*s);}}
  if(tape.p.length)W.tapeM=GL.fromGeo(tape);
  // lonas del juego en la salida y la meta
  {const b=new Geo(),UV=[0,1,1,1,1,0,0,0],dk=hex('#1c1d22');let any=false;for(const [c,k] of [[D.startI,30],[D.startI,62],[D.finishI,-34]])for(const s of [-1,1]){if(townD(c))continue;const i=clamp(c+k,0,M-1),o=hw+3.5,[x,z]=ptD(i,o*s);if(!okSoft(x,z,1.8))continue;
      const a=D.as[i]+s*0.55,rx=-Math.sin(a),rz=Math.cos(a),y=H(x,z),P=(l,h)=>[x+rx*l*1.7,y+h,z+rz*l*1.7],ctr=[x+Math.cos(a)*5,y+1,z+Math.sin(a)*5];
      b.quad(P(-1,0.35),P(1,0.35),P(1,1.35),P(-1,1.35),[1,1,1],ctr,UV);any=true;}
    if(any){W.lonaM=GL.fromGeo(b);W.lonaT=GL.tex(lonaCanvas(),false);}}}
function lonaCanvas(){return canvasTex(512,150,(g,w,h)=>{g.fillStyle='#ffcf33';g.fillRect(0,0,w,h);g.fillStyle='#15161a';for(let k=0;k<4;k++){g.beginPath();g.moveTo(14+k*20,h);g.lineTo(26+k*20,h);g.lineTo(66+k*20,0);g.lineTo(54+k*20,0);g.fill();}
  g.fillStyle='#d7263d';g.fillRect(0,h-12,w,12);g.fillStyle='#15161a';g.textAlign='center';g.textBaseline='middle';g.font='900 72px "Saira Condensed",sans-serif';g.fillText('BORN TO RALLY',w/2+62,h/2-2,350);});}
// mallas compartidas de la hierba y sierras (se crean con el mundo y se liberan con él)
function ambBuild(W){if(!W.look.hora)return;const B=[0,1].map(v=>GL.fromGeo(geoTuft(v)));W.tuftB=B;for(const t of W.tuft){t.m=GL.instFrom(B[t.v]);GL.setInst(t.m,t.d,t.n);t.d=null;}
  const sn=!!W.deco.mountSnow;W.ridges=[[ridgeMesh(W.st,W.look,true,sn),0.72],[ridgeMesh(W.st,W.look,false,sn&&!W.look.mesa&&W.st.id!=='suecia'&&W.st.id!=='nieve'),0.46]];}
function ambFree(W){const f=m=>GL.free(m);(W.tuft||[]).forEach(t=>f(t.m));(W.tuftB||[]).forEach(f);(W.ridges||[]).forEach(r=>f(r[0]));f(W.tapeM);f(W.lonaM);if(W.lonaT)GL.gl.deleteTexture(W.lonaT);W.tuft=W.tuftB=W.ridges=W.tapeM=W.lonaM=W.lonaT=null;}

// ---------- Pintado ----------
function ambUni(u){const gl=GL.gl,E=S.env,m=E.mist;if(u.uMist){if(m&&E.amb)gl.uniform3f(u.uMist,S.cam.y+m[0],m[1],m[2]);else gl.uniform3f(u.uMist,0,1,0);}
  if(u.uSunP)gl.uniform1f(u.uSunP,E.sunP||0);if(u.uFade)gl.uniform1f(u.uFade,0);if(u.uCheer)gl.uniform1f(u.uCheer,0);}
function ambSky(u){const gl=GL.gl,E=S.env;gl.uniform3fv(u.uBand,E.band||[0,0,0]);gl.uniform1f(u.uBandK,E.bandK||0);gl.uniform1f(u.uAur,GFX_ORDER.indexOf(gfxLevel())>0?E.aur||0:0);}
function ambRidges(u){const gl=GL.gl;for(const [m,f] of S.W.ridges){gl.uniform1f(u.uFogConst,S.env.stars||S.env.rain?Math.min(0.92,f+0.2):f);GL.draw(m);}}
const TUFT_D={baja:[26,0.4],media:[52,0.8],alta:[68,1],ultra:[84,1]}; // [hasta dónde, qué parte]
function ambDraw(u,vis){const W=S.W,gl=GL.gl;if(!W.tuftB)return;const E=S.env,ex=S.cam.eye[0],ez=S.cam.eye[2],[R,k]=TUFT_D[gfxLevel()];
  gl.uniform1f(u.uInst,1);gl.uniform1f(u.uFade,R);gl.uniform1f(u.uSway,0.05*E.wind);
  for(const t of W.tuft){if(Math.hypot(t.cx-ex,t.cz-ez)>R+26||!vis(t.cx,t.cz,26))continue;t.m.ninst=Math.max(1,Math.round(t.n*k));GL.draw(t.m);}
  gl.uniform1f(u.uFade,0);gl.uniform1f(u.uSway,0);gl.uniform1f(u.uInst,0);gl.vertexAttrib3f(6,1,1,1);
  if(W.tapeM)GL.draw(W.tapeM);
  if(W.lonaM){gl.uniform1f(u.uUseTex,1);gl.bindTexture(gl.TEXTURE_2D,W.lonaT);GL.draw(W.lonaM);gl.uniform1f(u.uUseTex,0);}}
// lo que flota en el aire de cada tramo: polen, cristales de hielo, bruma o arena
const AIR={polen:{vel:[0.35,-0.12,0.2],ex:0.004,drop:0.028,w:0.014,n:90,sway:0.8,cv:0.05,nr:1.4,col:[1.0,0.9,0.6,0.55]},cristal:{vel:[0.25,-0.35,0.15],ex:0.004,drop:0.03,w:0.013,n:190,sway:0.5,cv:0.05,nr:1.2,col:[1,0.97,0.94,0.75]},
  bruma:{vel:[1.2,-0.05,0.4],ex:0.01,drop:0.03,w:0.02,n:70,sway:0.6,cv:0.05,nr:1.6,col:[1,1,1,0.3]},arena:{vel:[5.5,-0.3,1.6],ex:0.05,drop:0.01,w:0.012,n:240,sway:0.4,cv:0.4,nr:1.2,col:[1.0,0.72,0.42,0.42]}};
function ambAir(E){const a=E.air&&AIR[E.air];if(!a)return;const k=gfxLevel()==='baja'?0.4:1,dk=E.stars?0.35:1;fallPass(E,Object.assign({},a,{n:Math.round(a.n*k),col:[a.col[0]*dk,a.col[1]*dk,a.col[2]*dk,a.col[3]]}));}
// sólo se pinta (y proyecta sombra) el público a menos de 170 m del coche; la lista se rehace cada 25 m
function ambFans(W){const F=W.fans,X=S.car.x*K,Z=S.car.y*K;let n=0;W.fanAt=[X,Z];for(let i=0;i<F.length;i++){const f=F[i],x=f.x*K,z=f.y*K,dx=x-X,dz=z-Z;if(dx*dx+dz*dz>28900)continue;const y=W.H(x,z)+(f.yo||0),b=n*10;n++;
    W.fanData.set([x,y,z,f.v*9,1,1+f.v*0.25,1,...W.fanJ[i]],b);W.headData.set([x,y+1.3+f.v*0.28,z,0,1,1,1,...W.fanSkin[i]],b);}
  const k=Math.max(1,n);if(!n){W.fanData.fill(0,0,10);W.headData.fill(0,0,10);}GL.setInst(W.fanBody,W.fanData.subarray(0,k*10),k);GL.setInst(W.fanHead,W.headData.subarray(0,k*10),k);}
function ambNear(){const W=S.W,A=W.fanAt;if(W.amb&&(!A||S.fansDirty||Math.abs(A[0]-S.car.x*K)+Math.abs(A[1]-S.car.y*K)>25)){ambFans(W);S.fansDirty=false;}}
function ambDodge(dt){const X=S.W&&S.W.xfans;if(!X||!X.length)return;const car=S.car;for(const f of X){const dx=f.x-car.x,dy=f.y-car.y;if(Math.abs(dx)>140||Math.abs(dy)>140)continue;const d=Math.hypot(dx,dy)||1;
    if(d<95){f.x+=dx/d*170*dt;f.y+=dy/d*170*dt;S.fansDirty=true;}else if(Math.abs(f.x-f.hx)+Math.abs(f.y-f.hy)>0.5){f.x+=(f.hx-f.x)*dt*0.6;f.y+=(f.hy-f.y)*dt*0.6;S.fansDirty=true;}}}

// ---------- Sonido ambiente (todo sintetizado): viento, pájaros, grillos, aves del lago y el público al pasar ----------
const AmbS={w:null,c:null,tB:1,tF:0,
 ini(){const c=Snd.ctx;if(this.w||!c||!Snd.nbuf)return;const mk=(type,f,q)=>{const s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=Snd.nbuf;s.loop=true;b.type=type;b.frequency.value=f;b.Q.value=q;g.gain.value=0;s.connect(b);b.connect(g);g.connect(Snd.master);s.start();return {g:g.gain,f:b.frequency};};
  this.w=mk('bandpass',320,0.5);this.c=mk('bandpass',950,0.9);},
 tone(f0,f1,d,v,t0,type){const c=Snd.ctx,t=c.currentTime+t0,o=c.createOscillator(),g=c.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+d*0.25);g.gain.exponentialRampToValueAtTime(0.0001,t+d);let n=g;if(c.createStereoPanner){n=c.createStereoPanner();n.pan.value=Math.random()*1.6-0.8;g.connect(n);}o.connect(g);n.connect(Snd.master);o.start(t);o.stop(t+d+0.03);},
 upd(dt){const c=Snd.ctx;if(!c||c.state!=='running')return;const E=S.env,on=!!(E&&E.amb&&settings.sound&&S.mode!=='pause'&&!garOn());if(on)this.ini();if(!this.w)return;const t=c.currentTime;
  const wind=on?(E.snd==='viento'?0.05:0.022)*(0.65+0.35*Math.sin(S.clock*0.5)+0.2*Math.sin(S.clock*1.3)):0;this.w.g.setTargetAtTime(Math.max(0,wind),t,0.4);this.w.f.setTargetAtTime(300+130*Math.sin(S.clock*0.37),t,0.5);
  // público: sube al acercarse
  if((this.tF-=dt)<=0){this.tF=0.25;let near=0;if(on&&S.W&&(S.mode!=='menu'||uiNew())){const X=S.car.x,Y=S.car.y;for(const f of S.W.fans){const d=Math.abs(f.x-X)+Math.abs(f.y-Y);if(d<520)near+=1-d/520;}}this.c.g.setTargetAtTime(Math.min(0.085,near*0.006),t,0.3);}
  if(!on||(this.tB-=dt)>0)return;const day=!E.stars&&!E.rain,s=E.snd;this.tB=0.9+Math.random()*3;
  if(s==='grillo'&&!E.rain){for(let k=0;k<5;k++)this.tone(4300,4250,0.035,0.012,k*0.07,'triangle');this.tB=0.5+Math.random()*0.8;}
  else if(day&&(s==='bosque'||s==='lago')){const f=2300+Math.random()*1900,n=2+Math.floor(Math.random()*4);for(let k=0;k<n;k++)this.tone(f*(1+Math.random()*0.2),f*(0.8+Math.random()*0.5),0.07+Math.random()*0.06,0.02,k*0.13);
    if(s==='lago'&&Math.random()<0.2)this.tone(620,480,0.7,0.022,0.6);}}};

// ---------- Interruptor: cambia el ambiente en el momento, también en plena carrera (en pausa), sin tocar el coche ni el crono ----------
function ambSwitch(v){const m=ambMode(STAGES[S.si].id);v=v||(m==='fac'?'new':m==='new'?'old':'fac');if(v===settings.amb)return;settings.amb=v;saveSettings();const c=getStage(S.si);
  if(S.mode==='menu')startAttract();else{worldFor(c);S.W=c.W;S.env=makeEnv(c.st,c.W);for(const f of S.W.xfans||[]){f.x=f.hx;f.y=f.hy;}S.W.updateFans();S.shOn=false;}
  ambUI();toast(ambOn()?ambName(STAGES[S.si].id):t('ambOld'));$('toast').classList.add('amb');clearTimeout(ambSwitch.to);ambSwitch.to=setTimeout(()=>$('toast').classList.remove('amb'),1500);}
function ambUI(){const s=$('segAmb');if(s)s.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===settings.amb)));const b=$('ambBtn');if(b)b.textContent=t('ambLbl')+': '+t({fac:'ambFacS',new:'ambNewS'}[S.st?ambMode(STAGES[S.si].id):'new']||'ambOldS');}
