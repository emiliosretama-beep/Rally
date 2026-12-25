// Definición de cada toma. m0 y enM: metros del tramo; mud: [suciedad al empezar, al terminar]. En la página: P(i,off,alto) = punto junto a la pista; pega(d,lado,alto) = respecto al carro
exports.T={
'01_salto':{st:'portugal',car:'r2',o:{season:'primavera'},m0:1296,dur:4.2,fija:{enM:1339,ade:50,off:4.3,y:1.0},fov:.62,dy:.5},
'02_pasa_camara':{st:'finlandia',car:'lince',o:{season:'verano'},m0:2330,dur:4,fija:{enM:2400,ade:0,off:4.6,y:.55},fov:.95,dy:.55},
'03_derrape':{st:'bosque',car:'fiera',t0:'curva',dur:4.5,mano:true,fija:{en:'curva',ade:14,off:-5.0,y:1.25},fov:.72,dy:.45},
'04_rueda':{st:'colinas',car:'r1',m0:980,dur:5,cam:'rueda'},
'05_capo':{st:'bosque',car:'lince',o:{season:'otono'},m0:1130,dur:7,cam:'cabina'},
'06_dron':{st:'vallserena',car:'lanza',t0:40,dur:5,cam:'dron'},
'07_trasera':{st:'desierto',car:'r1',t0:60,dur:5,cam:'tras'},
'08_lejana':{st:'asfalto',car:'fiera',o:{season:'otono'},m0:1655,dur:5,fija:{enM:1728,ade:0,off:-9.5,y:2.3},fov:.9,dy:.7},
'09_choque':{st:'bosque',car:'r2',dur:4,choque:true},
'10_danado':{st:'colinas',car:'r2',dur:5,t0:26,danado:true},
'11_garaje':{garaje:['r1','lince','r2','lanza','fiera','lino','rayo'],dur:9.8},
'12_coloso':{st:'bosque',car:'coloso',o:{season:'otono'},t0:35.2,dur:5,cam:'orbita',a0:2.5,a1:.9},
'13_centella':{st:'montecarlo',car:'centella',t0:30,dur:5,cam:'orbita',a0:-.7,a1:-2.4},
'14_saeta':{st:'asfalto',car:'saeta',m0:2290,dur:5,cam:'orbita',a0:2.7,a1:1.2},
'15_coyote':{st:'desierto',car:'coyote',t0:75,dur:5,cam:'orbita',a0:2.6,a1:1.0},
'16_semaforo':{st:'finlandia',car:'lince',dur:6,salida:true},
'17_publico':{st:'montecarlo',car:'lanza',dur:4.5,publico:true},
'18_reto':{menu:'week',dur:4},
'19_repeticion':{st:'suecia',car:'r1',dur:6,rep:12},
'20_categorias':{menu:'cat',dur:4},
'21_final':{st:'desierto',car:'r1',t0:75,dur:5,quieto:true},
'22_sucio_tierra':{st:'portugal',car:'r2',o:{season:'primavera'},m0:985,dur:5,cam:'tres',mud:[0,1]},
'23_sucio_nieve':{st:'suecia',car:'r2',m0:2360,dur:5,cam:'tres',lado:-1,mud:[0,1]},
'24_detalle_tierra':{st:'portugal',car:'r2',o:{season:'primavera'},m0:1100,dur:4,cam:'detalle',mud:[.8,.8]},
'25_detalle_nieve':{st:'suecia',car:'r2',m0:2548,dur:4,cam:'detalle',lado:-1,mud:[.8,.8]},
'26_meta':{st:'colinas',car:'lince',dur:5.5,meta:1.6},
'27_salto_suecia':{st:'suecia',car:'r1',m0:805,dur:4,fija:{enM:839,ade:20,off:-7.4,y:2.3},fov:.95,dy:.4},
'28_casa_amarilla':{st:'finlandia',car:'r2',m0:596,dur:5,cam:'tras'},
'29_horquillas':{st:'asfalto',car:'fiera',m0:640,dur:6,cam:'dron',alto:23},
'30_vinas':{st:'asfalto',car:'lino',m0:90,dur:5,cam:'tras'},
'31_aldea':{st:'nieve',car:'fiera',m0:722,dur:5,cam:'tras'},
'32_panel':{st:'colinas',car:'lince',menu:'meta',dur:4}};
Object.assign(exports.T,{ // para los videos de presentación (tools/video/portal.sh)
'40_salto':{st:'portugal',car:'r2',o:{season:'primavera'},m0:1349,dur:2.6,fija:{enM:1374,ade:22,off:4.6,y:1.0},fov:.8,dy:.7},
'41_pasa':{st:'finlandia',car:'r1',o:{season:'verano'},m0:2374,dur:2.3,fija:{enM:2400,ade:0,off:4.6,y:.8},fov:.95,dy:.55},
'42_nieve':{st:'suecia',car:'r1',m0:818,dur:2.5,fija:{enM:839,ade:20,off:-7.4,y:2.3},fov:.8,dy:.4},
'43_grecia':{st:'grecia',car:'r2',m0:890,dur:2.8,cam:'tras'},
'44_noche':{st:'montecarlo',car:'lanza',o:{night:true,rev:true},m0:945,dur:3.2,cam:'tras'},
'45_espana':{st:'vallserena',car:'lanza',m0:715,dur:1.8,cam:'tras'},
'46_derrape':{st:'bosque',car:'fiera',t0:'curva',dur:3,mano:true,fija:{en:'curva',ade:14,off:-5.0,y:1.25},fov:.72,dy:.45}});
exports.pagina=()=>{
 window.zdt=1/30;window.zlerp=(a,b,k)=>a+(b-a)*k;
 window.Pt=(i,off,y)=>{const T=S.trk;i=clamp(Math.round(i),1,T.N-2);const a=T.as[i],x=T.xs[i]*K-Math.sin(a)*off,z=T.ys[i]*K+Math.cos(a)*off;return [x,S.W.H(x,z)+y,z];};
 window.metros=v=>Math.round(v/(SP*K));
 window.avanza=t=>{let n=0;while((S.mode==='countdown'||S.t<t)&&n++<120*250){tick(FIX);}};
 window.prep=T=>{window.zTT=T;window.zMANO=null;window.zCH=null;window.ztau=0;const p0=playerInput;Snd.on=false;
  if(T.garaje){settings.car=CARS.findIndex(c=>c.id===T.garaje[0]);setScr('gar');Gar.th=2.2;Gar.sw=null;for(const id of T.garaje)Gar.pide(CARS.findIndex(c=>c.id===id));return;}
  if(T.menu==='meta'){settings.lang='en';applyLang();va(T.st,T.car,{});S.cd=.05;let n=0;while(S.mode!=='finish'&&n++<120*250)tick(FIX);while(!S.finShown&&n++<120*280)tick(FIX);$('finRank').style.display='none';return;}
  if(T.menu){settings.lang='en';applyLang();settings.car=8;settings.stage=0;toMenu('home');setScr(T.menu);if(T.menu==='week')for(const e of [$('weekMsg'),$('weekList')])if(e){e.style.display='none';const h=e.previousElementSibling;if(h&&/^H|DT/.test(h.tagName))h.style.display='none';}return;}
  va(T.st,T.car,T.o||{});S.cd=.05;
  if(T.salida){va(T.st,T.car,T.o||{});for(let i=0;i<120*20&&(S.mode!=='countdown'||S.cd>3.4);i++)tick(FIX);return;}
  // primera pasada: por dónde va el carro en cada momento
  const traj=[];let n=0;const hasta=T.rep||T.m0||T.meta?1e9:(typeof T.t0==='number'?T.t0+T.dur+1:80);while(S.mode!=='finish'&&S.t<hasta&&n++<120*250){tick(FIX);traj.push([S.t,S.car.ti,S.car.x*K,S.car.y*K,S.car.h,Math.hypot(S.car.vx,S.car.vy)*PX2KMH]);}
  const en=t=>traj.find(q=>q[0]>=t)||traj[traj.length-1],enM=m=>traj.find(q=>q[1]*SP*K>=m)||traj[traj.length-1];
  if(T.rep){let m=0;while(!S.finShown&&m++<120*30)tick(FIX);S.podQ=null;repAbre();S.rep.t=T.rep;S.rep.vista=0;return;}
  let t0=T.m0?enM(T.m0)[0]:T.meta?traj[traj.length-1][0]-T.meta:T.t0;
  if(t0==='curva'){let mj=0;for(let k=1200;k<traj.length-600;k+=12){const i=traj[k][1],g=Math.abs(angNorm(S.trk.as[Math.min(S.trk.N-1,i+metros(16))]-S.trk.as[i]));if(g>mj&&g<1.9&&traj[k][5]>62){mj=g;t0=traj[k][0];}}window.zTC=t0;window.zGIRO=Math.sign(angNorm(S.trk.as[en(t0)[1]+metros(16)]-S.trk.as[en(t0)[1]]));t0-=1.3;}
  if(T.publico){const F=S.W.fans.filter(f=>!f.fix);let mj=0;for(let k=2400;k<traj.length-600;k+=24){const q=traj[k];let c=0,l=0,fx=0,fz=0;for(const f of F){const d=Math.hypot(f.x*K-q[2],f.y*K-q[3]);if(d<17){c++;fx+=f.x*K;fz+=f.y*K;const a=S.trk.as[q[1]];l+=Math.sign(-(f.x*K-q[2])*Math.sin(a)+(f.y*K-q[3])*Math.cos(a));}}if(c>mj){mj=c;t0=q[0];window.zLADO=Math.sign(l)||1;window.zGEN=[fx/c,fz/c,c];}}window.zTC=t0;t0-=2.2;}
  if(T.fija||T.publico){const f=T.publico?{en:zTC,ade:5,off:-zLADO*3.7,y:1.7}:T.fija,q=f.enM?enM(f.enM):en(f.en==='curva'?zTC:f.en);let off=f.off;if(T.mano)off=zGIRO*-1*Math.abs(f.off);const p=Pt(q[1]+metros(f.ade),off,f.y);window.zCF=p;}
  if(T.cam==='lejos'){const q=en(t0+T.dur*.5);let mj=null;const IT=S.decor.items.filter(o=>o.c||o.r);for(const sd of [-1,1])for(let d=20;d<44;d+=3)for(let a=-24;a<=24;a+=6){const p=Pt(q[1]+metros(a),sd*d,1.5);const n=IT.filter(o=>{const x=o.x*K-p[0],z=o.y*K-p[2],e=Math.hypot(x,z),ux=(q[2]-p[0]),uz=(q[3]-p[2]),L=Math.hypot(ux,uz),pr=(x*ux+z*uz)/L,la=Math.abs(x*uz-z*ux)/L;return o.t!=='rock'&&pr>3.5&&pr<13&&la>1.1&&la<4.5;}).length,tapa=IT.filter(o=>{const x=o.x*K-p[0],z=o.y*K-p[2],ux=(q[2]-p[0]),uz=(q[3]-p[2]),L=Math.hypot(ux,uz),pr=(x*ux+z*uz)/L,la=Math.abs(x*uz-z*ux)/L;return pr>-1&&pr<L-3&&la<1.0+(o.t==='rock'?o.r*K*1.3:0)||Math.hypot(x,z)<2.2+(o.t==='rock'?o.r*K*1.6:0);}).length,al=q[4]-p[1];const v=Math.min(n,3)-tapa*3-Math.max(0,al-1)*.8-Math.max(0,-al-6)*.4;if(!mj||v>mj.v)mj={v,p,n,tapa};}window.zCF=mj.p;}
  va(T.st,T.car,T.o||{});S.cd=.05;
  if(T.danado){ensureCar();avanza(T.t0);const c=S.car,f=[Math.cos(c.a),Math.sin(c.a)];
   // golpes con la función de daño del propio juego: dos de frente y uno de costado
   hitDamage(c,f[0],f[1],900);hitDamage(c,f[0]*.85-f[1]*.5,f[1]*.85+f[0]*.5,900);hitDamage(c,f[0]*.8+f[1]*.6,f[1]*.8-f[0]*.6,800);S.mode='run';c.vx=c.vy=c.vf=0;c.steer=.5;S.parts.length=0;return;}
  if(T.choque){ // se sale recto: se busca el momento con el golpe más fuerte contra un obstáculo
   let mj=null;for(let t=12;t<60;t+=3){for(const s of [-1,1]){va(T.st,T.car,{});S.cd=.05;avanza(t);const h0=S.hits;let k=0,v=0;const old=playerInput;playerInput=()=>({steer:s*.55,gas:1,brake:0,hand:0,sens:'normal',analog:true,manual:false,up:false,dn:false});while(S.hits===h0&&k++<120*2.2){v=Math.hypot(S.car.vx,S.car.vy)*PX2KMH;tick(FIX);}playerInput=old;const d0=S.dmg.f+S.dmg.l+S.dmg.r+S.dmg.b;for(let i=0;i<20;i++)tick(FIX);const d=S.hits>h0?d0+(v-Math.hypot(S.car.vx,S.car.vy)*PX2KMH)/90:0;if(S.hits>h0&&(!mj||d>mj.d))mj={d,t,s,k,v,x:S.car.x*K,z:S.car.y*K,h:S.car.h,a:S.car.a};}}
   window.zCH=mj;va(T.st,T.car,{});S.cd=.05;ensureCar();avanza(mj.t);const old=playerInput;window.golpeI=()=>({steer:S.hits?0:mj.s*.55,gas:S.hits?0:1,brake:S.hits&&S.car.vf>25?1:0,hand:0,sens:'normal',analog:true,manual:false,up:false,dn:false});window.viejo=old;playerInput=golpeI;
   if(T.danado){for(let i=0;i<120*4;i++)tick(FIX);S.parts.length=0;const B=carMesh.body;B.dent([1.9,.55,.45],[-1,0,-.15],.95,.3);B.dent([1.7,.7,-.4],[-1,0,.2],.9,.22);B.dent([.3,.6,.85],[0,0,-1],.8,.14);S.car.vx=S.car.vy=S.car.vf=0;S.car.steer=.5;}
   else{const kk=Math.max(0,mj.k-190);for(let i=0;i<kk;i++)tick(FIX);const f=[Math.cos(mj.a),Math.sin(mj.a)];window.zCF=[mj.x+f[0]*3.2-f[1]*7.2,mj.h+1.5,mj.z+f[1]*3.2+f[0]*7.2];const g=S.W.H(zCF[0],zCF[2]);zCF[1]=Math.max(zCF[1]+1.1,g+2);}
   return;}
  avanza(t0);if(T.cam==='cabina')settings.cam=3;else settings.cam=0;placeCamera();
  if(T.mano){const b0=playerInput;window.viejo=b0;playerInput=()=>{const i=b0();if(S.t>zTC-.25&&S.t<zTC+.25){i.hand=1;i.steer=zGIRO;}else if(S.t>=zTC+.25&&S.t<zTC+1.2)i.gas=1;return i;};}
  if(T.quieto){S.car.vx=S.car.vy=S.car.vf=0;S.car.steer=.55;}};
 const upd0=updateCamera;window.camara=()=>{const T=zTT,c=S.car,cam=S.cam,X=c.x*K,Z=c.y*K,Y=c.h,k=clamp(ztau/T.dur,0,1),pon=(e,t,f)=>{const g=S.W.H(e[0],e[2])+.28;cam.eye=[e[0],Math.max(e[1],g),e[2]];cam.tgt=t;cam.up=[0,1,0];cam.fov=f;};
  if(T.meta&&S.finCam){upd0(zdt);cam.tgt[1]+=1.75;cam.fov=1.12;return;}
  if(T.cam==='cabina'||T.rep){upd0(zdt);if(T.rep)cam.fov*=1;return;}
  window.zAS=window.zAS0===zTT?zAS+angNorm(c.a-zAS)*Math.min(1,zdt*(T.cam==='rueda'?16:5)):c.a;window.zAS0=zTT;const f=[Math.cos(zAS),Math.sin(zAS)],q=(a,l,y)=>[X+f[0]*a-f[1]*l,Y+y,Z+f[1]*a+f[0]*l],vib=Math.sin(ztau*31)*.006+Math.sin(ztau*47)*.004;
  if(T.publico){const gx=zGEN[0],gz=zGEN[1],w=.4;pon(zCF,[zlerp(X,gx,w),Y+1.35,zlerp(Z,gz,w)],1.08);return;}
  if(T.fija||T.choque){const d=Math.hypot(zCF[0]-X,zCF[2]-Z);pon(zCF,[X,Y+(T.dy||.7)+Math.min(.9,d*.03),Z],T.choque?.82:T.publico?.95:(T.fov||.8));}
  else if(T.cam==='tres'){const F=[Math.cos(c.a),Math.sin(c.a)],Q=(a,l,y)=>[X+F[0]*a-F[1]*l,Y+y,Z+F[1]*a+F[0]*l];pon(Q(5.6,4.5*(T.lado||1),1.5),Q(-.1,0,.75),.86);}
  else if(T.cam==='detalle'){const F=[Math.cos(c.a),Math.sin(c.a)],Q=(a,l,y)=>[X+F[0]*a-F[1]*l,Y+y,Z+F[1]*a+F[0]*l];pon(Q(2.2,3.1*(T.lado||1),1.15),Q(.45,.5*(T.lado||1),.62),.78);}
  else if(T.meta)pon(q(-7.6,1.2,1.7),q(4,0,1.4),.92);
  else if(T.cam==='rueda')pon(q(-2.75,-1.62,.5+vib),q(2.2,-.98,.62),.98);
  else if(T.cam==='dron')pon(q(-15,3+Math.sin(ztau*.5)*3,T.alto||17),q(5.5,0,0),.78);
  else if(T.cam==='tras')pon(q(-7.6,.6*Math.sin(ztau*.7),1.0+vib),q(3,0,1.5),.92);
  else if(T.cam==='lejos')pon(zCF,[X,Y+1.1,Z],.44);
  else if(T.cam==='orbita'){const a=zlerp(T.a0,T.a1,k*k*(3-2*k)),R=8.3;pon([X+Math.cos(zAS+a)*R,Y+1.15,Z+Math.sin(zAS+a)*R],[X,Y+1.35,Z],.90);}
  else if(T.salida){const s=k*k*(3-2*k);pon(q(-7.2+s*.9,1.7,1.25),q(4,.1,2.35),.98);}
  else if(T.danado){const a=zlerp(.85,-.5,k),R=5.6;pon([X+Math.cos(c.a+a)*R,Y+1.0,Z+Math.sin(c.a+a)*R],[X+Math.cos(c.a)*.5,Y+.6,Z+Math.sin(c.a)*.5],.72);}
  else if(T.quieto){const a=zlerp(1.05,.6,k),R=8.8;pon([X+Math.cos(c.a+a)*R,Y+1.0,Z+Math.sin(c.a+a)*R],[X,Y+2.1,Z],.86);}};
 updateCamera=d=>{if(window.zTT&&!zTT.garaje&&!zTT.menu)camara();else upd0(d);};
 window.cuadro=(dibuja,cal,salta)=>{const T=zTT;ztau+=zdt;
  if(T.garaje){const n=T.garaje.length,paso=T.dur/n,i=Math.min(n-1,Math.floor(ztau/paso));if(i!==(window.gi||0)&&ztau>.1){window.gi=i;const a=CARS.findIndex(c=>c.id===T.garaje[i]);Gar.sw={t:0,dir:1,a,hecho:false,lib:Gar.pide(a),esp:0};}Gar.th+=zdt*.35;}
  if(T.rep)repTick(zdt);else if(T.quieto||T.danado){S.clock+=zdt;}else for(let i=0;i<4;i++)tick(FIX);
  if(T.mud){const k=clamp((ztau/T.dur-.06)/.84,0,1);S.mud=zlerp(T.mud[0],T.mud[1],k);if(!S.mudC)S.mudC=sucioCol(S.st);}
  if(salta){if(!T.garaje&&!T.menu)camara();return null;}
  render(zdt);return dibuja?cv.toDataURL('image/jpeg',cal||.93):null;};
};
