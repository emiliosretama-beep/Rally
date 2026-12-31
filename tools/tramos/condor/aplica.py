# Arma la PRUEBA de los tramos de Argentina (Paso del Cóndor y Cuesta Giulio) en un archivo aparte, a partir de la DEV y sin modificarla.
# Uso: python3 tools/tramos/condor/aplica.py entrada.html salida.html [completo|juego]   (completo: deja los menús y todos los tramos; juego: como entró a la DEV 31.12-A)
import sys,subprocess,os,base64
A=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read();lee=lambda f:open(os.path.join(A,f)).read()
def r(a,b,n=1):
    global s
    if s.count(a)!=n:print('NO:',s.count(a),repr(a[:110]));global mal;mal=1;return
    s=s.replace(a,b)
mal=0;JUEGO=len(sys.argv)>3 and sys.argv[3]=='juego'
def tras(a,b):r(a,a+b)
def antes(a,b):r(a,b+a)
fi=''.join(subprocess.run(['node',os.path.join(A,f)],capture_output=True,text=True,check=True).stdout for f in ('ficha.js','ficha2.js','ficha3.js'))
r('"cwm":"colinas","coed":"colinas"},idM=','"cwm":"colinas","coed":"colinas","condor":"grecia","giulio":"grecia","tala":"grecia"},idM=')
r('"terra", "cwm", "coed"];','"terra", "cwm", "coed", "condor", "giulio", "tala"];')
antes("// ===== Final de tramo como en un rally de verdad: cartel amarillo",'// ---- PRUEBA: Paso del Cóndor (tools/tramos/condor) ----\n'+fi+'\n')
# relieve
antes("  const nat=(x,z)=>{\n    const d=bil(dist,x,z);let h=bil(base,x,z);",lee('relieve.js'))
r("if(hb<h)h=hb;}}\n    return h;};","if(hb<h)h=hb;}}\n    if(st.sierra)h+=sierraH(x,z,d)+talH(x,z,d);\n    if(QUE.length){const q=queH(x,z);if(q<h)h=q;}\n    return h;};")
r("    if(TUN.length)for(const t of TUN)if(R[2]>=t.i0&&R[2]<=t.i1){const k=smoothstep(hw+2.8","    for(const q of QUE)if(R[2]>=q.i0&&R[2]<=q.i1){const k=smoothstep(hw+1.2,hw+1.45,R[1]);return R[0]+(T-R[0])*k;}\n    if(TUN.length)for(const t of TUN)if(R[2]>=t.i0&&R[2]<=t.i1){const k=smoothstep(hw+2.8")
r("H.RIV=RIV;\n","H.RIV=RIV;if(QUE.length){H.QUE=QUE;H.queEje=queEje;H.queH=queH;}\n")
r("brg=!!(H.RIV&&i>=H.RIV.i0&&i<=H.RIV.i1);","brg=!!(H.RIV&&i>=H.RIV.i0&&i<=H.RIV.i1)||!!(H.QUE&&H.QUE.some(q=>i>=q.i0&&i<=q.i1));")
r("if(H.LW&&H.LW(x,z)>0.05&&H(x,z)<H.waterH+0.4)return true;","if(H.QUE&&H.queH(x,z)<H.nat(x,z)+0.05)return true; // dentro de la quebrada\n      if(H.LW&&H.LW(x,z)>0.05&&H(x,z)<H.waterH+0.4)return true;")
# decorado
antes("  // ===== molinos de viento (Portugal): en lo alto de la sierra",lee('decorado.js'))
antes("  const DT=genDetalle(st,trk,H,{",lee('gente.js'))
r("if(!st.noArmco||inR(st.armco,s))kind[i*2+sd]=","if(st.granito)kind[i*2+sd]=8;else if(!st.noArmco||inR(st.armco,s))kind[i*2+sd]=")
r("else if(n10>3.2&&n5>0.9)kind[i*2+sd]=2;","else if(n10>3.2&&n5>0.9)kind[i*2+sd]=st.granito?9:2;")
r("for(const sd of [0,1])for(const K0 of [1,2,3,4]){","for(const sd of [0,1])for(const K0 of st.granito?[8,9]:[1,2,3,4]){")
r("  for(let i=1;i<N;i+=2)for(const sd of [0,1])kind[i*2+sd]=kind[(i-1)*2+sd];","  for(const q of (H.QUE||[]).filter(q=>q.vado!==2))for(let i=q.i0-(q.vado?0:6);i<=q.i1+(q.vado?0:6);i+=1)kind[i*2]=kind[i*2+1]=6; // el puente: se choca con el barandal y las torres\n  for(let i=1;i<N;i+=2)for(const sd of [0,1])kind[i*2+sd]=kind[(i-1)*2+sd];")
r("const BOFF=[0,0.95,1.15,1.0,1.6,0,1.3,0.6];","const BOFF=[0,0.95,1.15,1.0,1.6,0,H.QUE?0.5:1.3,0.6,1.0,1.1];")
r("  detSolidos(DT.det,box,solids);","  detSolidos(DT.det,box,solids);if(st.granito)for(let i=0;i<N;i+=Math.max(1,Math.round(1.8/K/SP)))for(const sd of [0,1])if(kind[i*2+sd]===9){const a=trk.as[i],u=(hw+2.2)*(sd?1:-1);solids.push({x:trk.xs[i]*K-Math.sin(a)*u,z:trk.ys[i]*K+Math.cos(a)*u,r:0.85});}for(const l of lomos){solids.push({x:l.x,z:l.z,r:l.R*0.6});for(const v of l.V[4])solids.push({x:l.x+(v[0]-l.x)*0.74,z:l.z+(v[2]-l.z)*0.74,r:l.R*0.24});}for(const o of items)if(o.t==='crag'&&o.gr&&o.r*K>1.1&&roadD(o.x*K,o.y*K)<45)solids.push({x:o.x*K,z:o.y*K,r:o.r*K*0.62});for(const p of penas)solids.push({x:p.x,z:p.z,r:4.1});for(const c of casasAr)box(c.x,c.z,Math.cos(c.yaw),Math.sin(c.yaw),c.w/2,c.d/2);for(const as of st.arco||[])for(const sd of [-1,1]){const [px,pz,a]=posAt(as),o=(hw+2.9+2.4)*sd;box(px-Math.sin(a)*o,pz+Math.cos(a)*o,Math.cos(a),Math.sin(a),4.2,2.3);}")
r("return {det:DT.det,pav:DT.pav,items,","return {lomos,penas,casasAr,det:DT.det,pav:DT.pav,items,")
r("else if(st.village)B.push(","else if(st.village&&!st.sierra)B.push(")
# detalle: ganado, sin postes ni tractores, y campamentos con carpas
r("const AN={pt:['oveja','vaca'],","const AN={ar:['vaca','caballo','vaca'],pt:['oveja','vaca'],")
r("CO=nieve?['lena','caseta']:","CO=st.sierra?['rebano']:nieve?['lena','caseta']:")
r("  {let sd=r()<0.5?-1:1,pr=null;for(let s=34;","  if(!st.sierra||st.postes){let sd=r()<0.5?-1:1,pr=null;for(let s=34;")
r("      if(n>=28)for(let k=0;k<6;k++){","      if(st.sierra)for(let k=0,h=0;k<34&&h<11;k++){const [x,z,a]=lado(s+(r()-0.5)*64,hw+pf*0.5+6+r()*24,sd);if(pon('carpa',x,z,r()*3.14,3.1,2.5,6.5,2.2,{c:['#e8641c','#2f6fc0','#d7263d','#2e8b57','#f0c030','#74acdf','#8a4fa8'][Math.floor(r()*7)]}))h++;}\n      if(n>=28)for(let k=0;k<6;k++){")
r("    case 'poste':g.cyl(0.13,0.09,-0.6,7.4","    case 'carpa':{const C=G(o.c),D2=C.map(q=>q*0.72),n=7,A=k=>[Math.cos(k/n*6.283),Math.sin(k/n*6.283)],c=[0,0.2,0];for(let k=0;k<n;k++){const a=A(k),b=A(k+1),P=(q,e,y)=>[q[0]*e*1.15,y,q[1]*e];g.quad(P(a,1.35,-0.5),P(b,1.35,-0.5),P(b,1.12,0.75),P(a,1.12,0.75),k%2?C:D2,c);g.tri(P(a,1.12,0.75),P(b,1.12,0.75),[0,1.45,0],k%2?C.map(q=>Math.min(1,q*1.12)):C,c);}g.tri([1.5,-0.2,-0.42],[1.5,-0.2,0.42],[1.24,0.86,0],osc,c);break;}\n    case 'poste':g.cyl(0.13,0.09,-0.6,7.4")
r("const FAUNA={","const FAUNA={ar:[0,'#c09468',0.95,3],")
r("mc:['#f2f0ea','#f0c828']}[pais])","mc:['#f2f0ea','#f0c828'],ar:['#f0c828','#f2f0ea']}[pais])")
r("AVE={","AVE={ar:'#1c1a1a',")
# dibujo
antes("      else if(k===6)continue;\n",lee('borde.js'))
antes("  // ===== banderines de colores cruzando la calle del pueblo =====\n  {const BC=",lee('construye.js'))
antes("// Cañas: varas altas y finas (la instancia las tiñe)",lee('plantas.js'))
r("    case 'pebble':add('rock',geoIco,","    case 'paja':add('paja'+L,()=>geoPaja(lo),x,z,v*50,r*1.15,r*(1.0+v*0.5),r*1.15,tint([1,1,1],v));break;\n    case 'corta':add('corta'+L,()=>geoCortadera(lo),x,z,v*60,r*1.5,r*(2.6+v*0.7),r*1.5,tint([1,1,1],v*0.6));break;\n    case 'pebble':add('rock',geoIco,")
r("(o.t==='vine'?34:o.t==='garrigue'?28:42)","(o.t==='vine'?34:o.t==='corta'?(o.v<0.45?0:9):o.t==='garrigue'||o.t==='paja'?22:42)")
r("    if(st.lime){if(n[1]<0.9){","    if(st.granito&&n[1]<0.965){const k=smoothstep(0.965,0.86,n[1]),b=0.94+0.06*Math.sin(y*1.7+Math.sin(x*0.17+z*0.13)*2.2)+0.07*Math.sin(x*1.3-z*1.9),tp=st.tonoP||[1,1,1],ve=0.5+0.5*Math.sin(x*0.21+Math.sin(z*0.17)*2)*Math.sin(z*0.23-x*0.09),G=[0.40-0.07*ve,0.395-0.01*ve,0.375-0.12*ve].map((v,i)=>v*tp[i]);c=c.map((v,i)=>v+(G[i]*b-v)*k*0.95);} // granito\n    else if(st.lime){if(n[1]<0.9){")
r("    if(H.DAM&&y<3.2&&y>-2.5){const e=H.lake(x,z);","    if(H.QUE){const q=H.queH(x,z);if(q<1e8&&y<q+0.3){const g=0.86+0.12*Math.sin(x*2.1+z*1.3)*Math.sin(z*1.7-x);c=c.map((v,i)=>v+([0.50,0.475,0.43][i]*g-v)*0.6);}}\n    if(H.DAM&&y<3.2&&y>-2.5){const e=H.lake(x,z);")
r("case 'crag':{const rc=hex(dc.rock||'#a59c8c');","case 'crag':{const rc=hex(o.gr?(v<0.5?'#6c6b66':'#7d796f'):dc.rock||'#a59c8c').map((q,i)=>o.tp?q*o.tp[i]:q);")
r("  for(const k in cells){const C=cells[k];if(!C.g.count)continue;const m=GL.fromGeo(C.g);","  if(W.llano){const m=GL.fromGeo(W.llano);m.cx=W.llC[0];m.cz=W.llC[1];m.rad=1300;W.statics.push(m);W.llano=null;}\n  for(const k in cells){const C=cells[k];if(!C.g.count)continue;const m=GL.fromGeo(C.g);")
r("  if(!TC1){ // vecinos en los portales","  for(const [a,b,ld,n] of st.hileras||[])for(const sd of ld?[ld]:[-1,1])for(let s=a;s<b;s+=(0.7+rnd()*1.3)/n){const [px,pz,q]=posAt(s),off=hw+5.2+rnd()*rnd()*3;fan(px-Math.sin(q)*off*sd,pz+Math.cos(q)*off*sd);}\n  if(!TC1){ // vecinos en los portales")
# banderas de Argentina
antes("  // balizas\n  const D=dtrk||trk;",lee('banderas.js'))
r("GL.instOf(geoHead());W.fanX=amb?FAN_T.map(q=>","GL.instOf(geoHead());W.fanX=amb?(st.sierra?[[geoFanAr,1,0],...FAN_T.slice(1)]:FAN_T).map(q=>")
r("const J=W.fanJ[i],sy=","let J=W.fanJ[i];const sy=")
r("if(T===1&&frio)T=-1;","if(T===1&&frio)T=-1;if(W.st.sierra){if(f.ban){T=0;J=[1,1,1];}else if(T===0)T=-1;}")
r("PO=hex('#8a6a42'),JK=[","PO=hex('#8a6a42'),JK=st.sierra?['#74acdf','#f4f4f4','#74acdf','#1d3fa3','#d7263d','#ffcf33','#2a2a2a']:[")
r("if(okSoft(x,z,1))add('x_band',geoBigFlag,x,z,rnd()*6.28,1,1,1,FC[Math.floor(rnd()*FC.length)],0);};","if(okSoft(x,z,1)){if(st.sierra){rnd();rnd();}else add('x_band',geoBigFlag,x,z,rnd()*6.28,1,1,1,FC[Math.floor(rnd()*FC.length)],0);}};")
r("if(okSoft(x,z,1))A.add('x_band',geoBigFlag,x,z,r()*6.28,1,1,1,","if(!st.sierra&&okSoft(x,z,1))A.add('x_band',geoBigFlag,x,z,r()*6.28,1,1,1,")
r("x_band:0.02,","x_band:0.02,x_bandar:0.018,")
r("/^x_(band|carpa|","/^x_(band|bandar|carpa|")
r("if(!okSoft(x,z,0.8)||Math.abs(","if((W.banderas||[]).some(b=>b.t==='trapo'&&Math.hypot(b.x-x,b.z-z)<2.2)||!okSoft(x,z,0.8)||Math.abs(")
# árboles de otoño de la Cuesta Giulio
r("    case 'pebble':add('rock',geoIco,","    case 'otono':{const vr=Math.floor(v*2.999),h=r*(4.6+v*1.4);add('tree_autumn'+vr,()=>geoTree('autumn',vr),x,z,v*20,r,h,r,tint([0.86,0.8,0.5],v));break;}\n    case 'alamo':{const vr=Math.floor(v*2.999),h=r*(7+v*2),R=r*0.62;add('birch_autumn'+vr,()=>geoBirch('autumn',vr),x,z,v*20,R,h,R,tint([0.95,0.88,0.6],v));break;}\n    case 'pebble':add('rock',geoIco,")
# matorral: se aplasta al pasarle encima, para que la cámara no quede adentro
r("uniform float uFade;uniform float uCheer;uniform vec3 uPas[2];uniform highp vec3 uEye;flat out vec3 vCF;","uniform float uFade;uniform float uCheer;uniform float uCer;uniform vec3 uPas[2];uniform highp vec3 uEye;flat out vec3 vCF;")
r("distance(iPos,uEye)); // la hierba crece al acercarse","distance(iPos,uEye));if(uCer>0.0)p*=smoothstep(uCer*0.5,uCer,distance(iPos.xz,uEye.xz)); // la hierba crece al acercarse")
r("gl.uniform1f(u.uSway,(m.sway||0)*E.wind);GL.draw(m);}\n  gl.uniform1f(u.uSway,0);","gl.uniform1f(u.uSway,(m.sway||0)*E.wind);gl.uniform1f(u.uCer,W.st.sierra&&/^(garrigue|corta|bush|shrub)/.test(m.key)?2.7:0);GL.draw(m);}\n  gl.uniform1f(u.uSway,0);gl.uniform1f(u.uCer,0);")
# vados: dos filas de salpicadura y paredes de agua más altas
r("OX=hw+1.9,AG2=mix3(hex('#6d9fb8'),RC,0.16)","OX=hw+1.9,AG2=mix3(hex(st.sierra?'#6f8a86':'#6d9fb8'),RC,0.16)")
r("(H(x,z)+0.07)*k+dy,z];};","(H(x,z)+0.07)*k+dy+(st.sierra?0.085:0),z];};")
r("W.char.push({x,z,r:2.6,t:0});}}","W.char.push({x,z,r:2.6,t:0,g:st.sierra?1:0});if(st.sierra){const [x2,z2]=at(Math.min(N-12,j0+Math.round(4.6*M)),k*hw*0.55);W.char.push({x:x2,z:z2,r:2.6,t:0,g:1});}}}")
r("n=Math.round(26*F*poco)","n=Math.round(26*F*poco*(q.g?2.6:1))")
r("(1.6+Math.random()*3.4)*F,c.vy*K*0.42","(1.6+Math.random()*3.4)*F*(q.g?1.55:1),c.vy*K*0.42")
r("n=Math.round(7*F*poco)","n=Math.round(7*F*poco*(q.g?2.4:1))")
r("col=[0.60,0.57,0.52];Snd.agua","col=q.g?[0.70,0.76,0.79]:[0.60,0.57,0.52];Snd.agua")
r("0.3+Math.random()*0.3,[0.66,0.66,0.64]);break;","0.3+Math.random()*0.3,q.g?[0.60,0.67,0.71]:[0.66,0.66,0.64]);break;")
# luz y nombres
r("    {const z=e.zen,m=Math.max(...z),","    if(st.sierra){e.zen=(st.cieloZ||[0.07,0.23,0.64]).slice();e.med=[-0.06,0.02,0.13];}else{const z=e.zen,m=Math.max(...z),") # altura: azul fuerte, sin aclarar
r("YE=[1.0,0.78,0.08],BK=[0.09,0.09,0.1]","YE=st.sierra?[0.86,0.06,0.08]:[1.0,0.78,0.08],BK=st.sierra?[0.80,0.05,0.07]:[0.09,0.09,0.1]")
r("return [q(R-230,st.sideH?-260:-70),q(R-110+j*40,h*(0.42+j*0.16)),q(R,h)];}","return st.sierra?[q(R-170,-46),q(R-110+j*40,h*(0.30+j*0.14)),q(R,h)]:[q(R-230,st.sideH?-260:-70),q(R-110+j*40,h*(0.42+j*0.16)),q(R,h)];}")
r("g.tri(A[k],B[k+1],A[k+1],c.map(x=>x*0.94),ctr);}}\n  const m=GL.fromGeo(g,{inst:true});","g.tri(A[k],B[k+1],A[k+1],c.map(x=>x*(st.sierra?0.98:0.94)),ctr);if(st.sierra){const F=hex(L.fog).map(x=>x*0.86),e=g.c.length;for(let q=g.p.length-18;q<g.p.length;q+=3){const y=g.p[q+1],t=y<-40?0:y<top*0.3?0.55:1;for(let u=0;u<3;u++){g.c[q+u]=F[u]+(g.c[q+u]-F[u])*t;g.n[q+u]=u===1?0.8:g.n[q+u]*0.5;}}}}}\n  const m=GL.fromGeo(g,{inst:true});")
r("md.push(Math.cos(a)*d,-35,Math.sin(a)*d,","md.push(Math.cos(a)*d,look.mbase||-35,Math.sin(a)*d,")
r("LOOK.xisto=Object.assign({},LOOK.portugal,","Object.assign(LOOK.tala,{zen:'#2a66ba',hor:'#a4c6ea',fog:'#aec4d2',ground:'#6f7a3e',ground2:'#59692f',mount:'#5f7f86',mbase:70,mtn:[1.0,0.55],mfog:0.86,shoulderIn:'#866a4e',shoulderMid:'#917458',verge:'#7f7146'});Object.assign(LOOK.giulio,{zen:'#2f6cc0',hor:'#a9cbec',fog:'#b4c8da',ground:'#87834f',ground2:'#6b7142',mount:'#7f93a8',mbase:70,mtn:[1.0,0.55],mfog:0.86,shoulderIn:'#b3a083',shoulderMid:'#bba98a',verge:'#a5935f'});Object.assign(LOOK.condor,{zen:'#0c3a9c',hor:'#8db6e6',fog:'#a6bdd6',ground:'#988c4e',ground2:'#7c7f46',mount:'#7189ab',mbase:70,mtn:[1.0,0.55],mfog:0.86,shoulderIn:'#935c3e',shoulderMid:'#a06a48',verge:'#ab7650'});LOOK.xisto=Object.assign({},LOOK.portugal,")
r("AMB.aalto=Object.assign({},AMB.finlandia,","AMB.tala=Object.assign({},AMB.grecia,{n:['Mañana en el valle','Valley morning'],el:30,az:-60,zen:'#2a66ba',hor:'#a4c6ea',fog:'#aec4d2',mist:[-40,26,0.16],band:[0.03,0.02,0.0],sun:[1.40,1.28,1.06],sky:[0.36,0.42,0.52],gnd:[0.34,0.34,0.24],g1:'#6f7d3c',g2:'#5a6c30',mount:'#5f7f86',cloud:0.3,cl:'#ffffff',cd:'#a9b8cc',forest:null,grass:1.3,gc:'#8f9a4a',gh:1.3,bush:['#46602c','#557034','#3c5226'],snd:'bosque'});AMB.giulio=Object.assign({},AMB.grecia,{n:['Mediodía en la cuesta','Midday on the hill'],el:36,az:150,zen:'#2f6cc0',hor:'#a9cbec',fog:'#b4c8da',mist:[-40,26,0.12],band:[0.02,0.02,0.01],sun:[1.38,1.32,1.2],sky:[0.36,0.42,0.52],gnd:[0.40,0.36,0.29],g1:'#8f8850',g2:'#6d7542',mount:'#7f93a8',cloud:0.12,cl:'#ffffff',cd:'#b4c2d2',forest:null,grass:1.0,gc:'#b8a862',gh:1.1,bush:['#56642f','#64703a','#4a5a2c'],snd:'grillo'});AMB.condor=Object.assign({},AMB.grecia,{n:['Mañana en la altura','High morning'],el:16,az:-140,zen:'#0a3698',hor:'#8db6e6',fog:'#a6bdd6',mist:[-40,26,0.12],band:[0.04,0.03,0.0],sky:[0.40,0.47,0.60],gnd:[0.40,0.33,0.25],g1:'#a0924e',g2:'#7f8145',mount:'#7089ac',cloud:0.2,cl:'#ffffff',cd:'#a9b8cc',forest:null,grass:1.0,gc:'#c9b45e',gh:1.25,bush:['#55632f','#67703a','#475628'],snd:'viento'});AMB.aalto=Object.assign({},AMB.finlandia,")
r("terra:-30,cwm:-100,coed:20}","terra:-30,cwm:-100,coed:20,condor:-140,giulio:150,tala:-60}")
r("cwm:'uk',coed:'uk'};","cwm:'uk',coed:'uk',condor:'ar',giulio:'ar',tala:'ar'};")
r("cwm:0.95,coed:0.93};","cwm:0.95,coed:0.93,condor:0.885,giulio:0.88,tala:0.9};");r("cwm:3,coed:4};","cwm:3,coed:4,condor:4,giulio:4,tala:3};")
r("const LUGAR={","const LUGAR={condor:'Paso del Cóndor',giulio:'Cuesta Giulio',tala:'Vado del Tala',")
ES='Meseta de granito, un arco de roca, tres puentes colgantes sobre las quebradas y una cornisa sin perdón hasta el paso entre peñas.';EN='A granite plateau, a rock arch, three suspension bridges over the ravines and an unforgiving ledge down to the pass between the crags.'
ES2='Camino de arena clara entre bolas de granito, una peña que se asoma, un vado con agua y bajada rápida hasta las casas entre árboles de otoño.';EN2='A pale sandy road between granite boulders, an overhanging rock, a concrete ford and a fast run down to the houses among autumn trees.'
antes("Object.assign(T.es.names,{\"brise\"","T.es.names.condor=T.en.names.condor='Argentina';T.es.stDesc.condor='%s';T.en.stDesc.condor='%s';T.es.names.tala=T.en.names.tala='Argentina 3';T.es.stDesc.tala='Valle verde entre árboles: el río se cruza tres veces por el agua, un salto a media loma y el campamento de la afición antes de la meta.';T.en.stDesc.tala='A green valley among trees: three river fords, a jump halfway up the hill and the fans\\' campsite before the finish.';T.es.names.giulio='Argentina 2';T.en.names.giulio='Argentina 2';T.es.stDesc.giulio='%s';T.en.stDesc.giulio='%s';"%(ES,EN,ES2,EN2))
if JUEGO:
    # al final de la lista: la numeración TC de los demás tramos no cambia
    import re
    m=re.search(r"const PAISES=\[.*?\}\];",s,re.S);assert m and s.count(m[0])==1
    s=s.replace(m[0],m[0][:-2]+",{id:'ar',n:['Argentina','Argentina'],st:['tala','condor','giulio'],b:['h','#74acdf','#ffffff','#74acdf']}];")
else:r("const PAISES=[","const PAISES=[{id:'ar',n:['Argentina','Argentina'],st:['tala','condor','giulio'],b:['h','#74acdf','#ffffff','#74acdf']},")
if JUEGO:
    # Argentina sólo da medallas: sin rival estrella, récord mundial, reto semanal ni campeonato (lo pidió el autor)
    r("e.hidden=!!menuRally;e.classList.toggle('ya',y);q('small',e).textContent=t('estT');q('b',e).textContent=t(y?'estV':'estG').replace('{n}',R[0]);","e.hidden=!!menuRally||!R;if(R){e.classList.toggle('ya',y);q('small',e).textContent=t('estT');q('b',e).textContent=t(y?'estV':'estG').replace('{n}',R[0]);}")
    r("#paisL{flex:1;min-height:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr))","#paisL{flex:1;min-height:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr))")
    r("const hasBoard=i=>!!STAGES[i],","const hasBoard=i=>!!STAGES[i]&&!STAGES[i].sinRecord,")
    r("const el=$('finRank');if(!LB.on){el.hidden=true;return;}","const el=$('finRank');if(!LB.on||!S.week&&!hasBoard(S.si)){finTok++;el.hidden=true;return;}")
    r("finTok++;e.hidden=!LB.on;","finTok++;e.hidden=!LB.on||!hasBoard(S.si);")
    r("function estHoja(p){const D=","function estHoja(p){if(p&&!estRival(p))p=null;const D=") # país sin rival estrella
    r("tabs.innerHTML=PAISES.map(P=>","tabs.innerHTML=PAISES.filter(P=>P.st.some(x=>LB_BOARDS.includes(x))).map(P=>")
    r("[ORD.slice(0,12),ORD.slice(12)]","[ORD.slice(0,half),ORD.slice(half)]")
    r("24 stages, championship","27 stages, championship");r("24 stages in 8 countries","27 stages in 9 countries")
    r("Repartidas en las 48 medallas de los 24 tramos;","Repartidas en 48 medallas (con Argentina ya hay 54, que cuentan igual pero no traen premio nuevo);")
    antes("Object.assign(T.es.names,{\"brise\"","for(const k of ['tala','condor','giulio']){T.es.sDesc[k]={primavera:'Pasto verde y flores',verano:'Seco, polvo y piedra suelta',otono:'Monte seco y luz baja',invierno:'Frío: la grava agarra menos'};T.en.sDesc[k]={primavera:'Green grass and flowers',verano:'Dry, dusty and rocky',otono:'Dry hills and low light',invierno:'Cold: the gravel grips less'};}")
else:r("R=estRival(P.id),y=estGano(P.id);e.hidden=!!menuRally;","R=estRival(P.id)||RIVALS[0],y=estGano(P.id);e.hidden=!!menuRally||P.id==='ar';")
if not JUEGO:r("const LB_PAUSA=false;","const LB_PAUSA=true;")
if JUEGO:r("const VERSION='30.12-R'","const VERSION='31.12-A'")
else:r("const VERSION='30.12-R'","const VERSION='30.12-R · prueba Argentina 8'")
for N0,F0 in (('condor','foto.jpg'),('giulio','foto2.jpg'),('tala','foto3.jpg')):
  FO=os.path.join(A,F0)
  if os.path.exists(FO):r('const THUMB={','const THUMB={"'+N0+'": "data:image/jpeg;base64,'+base64.b64encode(open(FO,'rb').read()).decode()+'", ')
if len(sys.argv)<4:
    # todos los carros y pinturas abiertos: es para probar el tramo con el que se quiera
    r("let PRG=prgClean(store.get(PRG_KEY,null))","store.set('tutSeen',1);{const m={};for(const q of STAGES)m[q.id]=m[q.id+'~r']=/^(condor|giulio|tala)$/.test(q.id)?0:3;for(const k of ['condor','giulio','tala']){delete m[k];delete m[k+'~r'];}store.set(PRG_KEY,{v:1,m,w:[1,2,3,4],seen:[],e:['fi','se','mc','pt','de','gr','es','uk'],mig:1,eco:2});}let PRG=prgClean(store.get(PRG_KEY,null))")
    r("</style>\n</head>","/* prueba: sólo el Paso del Cóndor */#uiRally,#uiChamp,#uiWeek,#uiRank,#uiPilot{display:none!important}#outPlate{pointer-events:none}\n</style>\n</head>") if "</style>\n</head>" in s else None
    r("if(!FREE.includes(settings.stage))settings.stage=FREE[0];","settings.stage=FREE[0];")
    r("if(uiNuevo()){startTut();return;}setScr('pais');};","settings.stage=FREE[0];setScr('out');};")
if mal:sys.exit(1)
if JUEGO:
    sys.path.insert(0,os.path.join(A,'../../carga'));import partir;s=partir.pesos(s)
open(sys.argv[2],'w').write(s)
i=s.rindex('<script>');open(sys.argv[2]+'.js','w').write(s[i+8:s.index('</script>',i)])
