
// ===== INTERFAZ NUEVA (DEV): portada con vídeo del tramo → garaje → afuera, a elegir tramo y clima → correr =====
// Las pantallas de siempre (campeonato, resumen del rally, clasificación, controles y opciones) siguen ahí. settings.ui='old' deja el menú anterior.
const uiNew=()=>settings.ui!=='old';
const sinCarro=()=>S.mode==='menu'&&uiNew(); // fuera del garaje, en los menús no hay carro
const garOn=()=>sinCarro()&&menuScr==='gar';
// categorías: cada carro lleva la suya; el garaje sólo enseña los de la elegida
const CLASES=['Rally1','Rally2','Rally3','Rally4'],claseDe=i=>CARS[i].cls||{r1:'Rally1',r2:'Rally2',lino:'Rally4'}[CARS[i].id],claseCarros=c=>CAR_ORD.filter(i=>claseDe(i)===c);
const uiMap=s=>({title:'home',free:'home',car:'cat',stage:'out',cond:'out'})[s]||s;
const UT={es:{play:'Jugar',playS:'Elige carro y tramo',champ:'Campeonato',champN:'5 países · 10 tramos',champC:'Vas en',rally:'Rally de 5',rallyS:'Cinco tramos seguidos',rank:'Tiempos',help:'Controles',opts:'Opciones',gar:'Garaje',take:'Llevarme este',takeC:'Empezar campeonato',prevC:'Carro anterior',nextC:'Carro siguiente',prevS:'Tramo anterior',nextS:'Tramo siguiente',
  pow:'Potencia',grip:'Agarre',agil:'Agilidad',run:'¡A correr!',nextT:'Siguiente tramo',sum:'Ver resumen',of:'Tramo',day:'Día',night:'Noche',dry:'Seco',rain:'Lluvia',snow:'Nieve',go:'Ida',back:'Regreso',best:'Tu mejor tiempo',none:'Sin tiempo todavía',seas:'Estación',time:'Hora del día',wx:'Clima',dir:'Sentido',atras:'Atrás',paint:'Pintura',lock:'Aquí siempre es invierno',swipe:'Desliza para cambiar',cat:'Elige categoría',catN:['La más rápida: para expertos','Rápida y equilibrada','La más fácil para empezar','Ligera, tracción delantera'],cats:'Categorías',all:'Todos los tramos'},
 en:{play:'Play',playS:'Pick your car and stage',champ:'Championship',champN:'5 countries · 10 stages',champC:'Up next:',rally:'5-stage rally',rallyS:'Five stages in a row',rank:'Times',help:'Controls',opts:'Options',gar:'Garage',take:'Take this one',takeC:'Start championship',prevC:'Previous car',nextC:'Next car',prevS:'Previous stage',nextS:'Next stage',
  pow:'Power',grip:'Grip',agil:'Agility',run:'Let’s race!',nextT:'Next stage',sum:'See summary',of:'Stage',day:'Day',night:'Night',dry:'Dry',rain:'Rain',snow:'Snow',go:'Forward',back:'Reverse',best:'Your best time',none:'No time yet',seas:'Season',time:'Time of day',wx:'Weather',dir:'Direction',atras:'Back',paint:'Paint',lock:'It is always winter here',swipe:'Swipe to change',cat:'Choose a class',catN:['The fastest: for experts','Fast and balanced','Easiest to start with','Light, front-wheel drive'],cats:'Classes',all:'All stages'}};
const ut=k=>UT[settings.lang==='es'?'es':'en'][k];

// ---------- Cámaras de televisión: tomas del tramo elegido, sin carro ----------
const Cine={L:[],k:0,t:0,
 grupos(){const W=S.W,T=S.trk;if(W.cl&&W.clT===T)return W.cl;const P=[];for(const f of W.fans){if(f.fix)continue;let bi=0,bd=1e18;for(let i=0;i<T.N;i+=3){const dx=f.x-T.xs[i],dy=f.y-T.ys[i],d=dx*dx+dy*dy;if(d<bd){bd=d;bi=i;}}const a=T.as[bi];P.push({i:bi,s:(f.x-T.xs[bi])*-Math.sin(a)+(f.y-T.ys[bi])*Math.cos(a)>0?1:-1,x:f.x*K,z:f.y*K,d:Math.sqrt(bd)*K});}
  P.sort((a,b)=>a.s-b.s||a.i-b.i);const G=[];let g=null;for(const p of P){if(p.d>16)continue;if(g&&g.s===p.s&&p.i-g.b<14&&p.i-g.a<60){g.b=p.i;g.P.push(p);}else G.push(g={s:p.s,a:p.i,b:p.i,P:[p]});}
  W.clT=T;return W.cl=G.filter(q=>q.P.length>=3).sort((a,b)=>b.P.length-a.P.length).slice(0,6).map(q=>({s:q.s,n:q.P.length,i:Math.round((q.a+q.b)/2),x:q.P.reduce((v,p)=>v+p.x,0)/q.P.length,z:q.P.reduce((v,p)=>v+p.z,0)/q.P.length}));},
 reset(){const T=S.trk,G=this.grupos(),m=v=>Math.round(v/(SP*K)),a0=attractI(),L=[],gente=k=>{const g=G[k];if(g)L.push({q:'gente',g,d:6.5,s:k%2?1:-1});};
  if(menuScr==='out'){L.push({q:'salida',i:T.startI,d:5.5});gente(0);L.push({q:'dron',i:a0,d:9});gente(1);L.push({q:'grua',i:Math.round(T.startI+(T.finishI-T.startI)*0.45),d:7});L.push({q:'dron',i:Math.round(T.startI+(T.finishI-T.startI)*0.62),d:9});}
  else{gente(0);L.push({q:'dron',i:a0,d:8});gente(1);L.push({q:'bajo',i:Math.round(T.startI+(T.finishI-T.startI)*0.3),d:6});gente(2);L.push({q:'grua',i:Math.round(T.startI+(T.finishI-T.startI)*0.5),d:7});gente(3);L.push({q:'dron',i:Math.round(T.startI+(T.finishI-T.startI)*0.7),d:8});}
  this.L=L;this.k=0;this.t=0;this.m=m;
  if(S.env&&S.env.hl>1){const E=S.env;S.env=Object.assign({},E,{hl:0,ambSky:E.ambSky.map(v=>v*2.7),ambGnd:E.ambGnd.map(v=>v*2.7),sunCol:E.sunCol.map(v=>v*2.2)});}else if(S.env)S.env.hl=0;}, // sin carro no hay faros: de noche, más luna
 tick(dt){this.t+=dt;const q=this.L[this.k];if(!q||this.t>q.d){this.k=this.L.length?(this.k+1)%this.L.length:0;this.t=0;}},
 cam(){const T=S.trk,H=S.W.H,cam=S.cam,hw=S.W.hw,q=this.L[this.k]||{q:'dron',i:T.startI,d:8},t=this.t,k=clamp(t/q.d,0,1),land=VW>VH,N=T.N;
  const pt=(i,off,y)=>{i=clamp(i,2,N-3);const j=Math.floor(i),f=i-j,a=T.as[j]+angNorm(T.as[j+1]-T.as[j])*f,x=(T.xs[j]+(T.xs[j+1]-T.xs[j])*f)*K-Math.sin(a)*off,z=(T.ys[j]+(T.ys[j+1]-T.ys[j])*f)*K+Math.cos(a)*off;return [x,H(x,z)+y,z];};
  const avg=(i,off,y)=>{const o=[0,0,0];for(const d of [-14,-7,0,7,14]){const p=pt(i+d,off,y);for(let c=0;c<3;c++)o[c]+=p[c]/5;}return o;},M=v=>v/(SP*K);let fov=46,foc=q.i;
  if(q.q==='gente'){const g=q.g,i=g.i+M((k-0.5)*7*q.s);cam.eye=pt(i,-g.s*hw*0.55,(S.st.banks?3.7:1.75)+0.3*k);cam.tgt=[g.x,H(g.x,g.z)+1.25,g.z];foc=g.i;fov=land?38:52;}
  else if(q.q==='salida'){const i=q.i-M(17-7*k);cam.eye=pt(i,hw*0.35*(1-k),1.5+1.0*k);cam.tgt=pt(q.i+M(4),0,land?6-1.2*k:3.2);fov=land?52:70;}
  else if(q.q==='bajo'){const i=q.i+M(3.5*t);cam.eye=pt(i,hw*0.8,0.85);cam.tgt=pt(i+M(26),hw*0.1,1.0);foc=i;fov=land?48:62;}
  else if(q.q==='grua'){cam.eye=avg(q.i+M(2*t),0,1.6+9.5*k*k*(3-2*k));cam.tgt=avg(q.i+M(34+10*k),0,1.2);fov=land?54:68;}
  else{const i=q.i+M(15*t);cam.eye=avg(i,Math.sin(t*0.45)*1.2,6.6+0.8*Math.sin(t*0.6));cam.tgt=avg(i+M(27),0,1.4);foc=i+M(16);fov=land?56:70;}
  cam.up=[0,1,0];cam.eye[1]=Math.max(cam.eye[1],H(cam.eye[0],cam.eye[2])+0.7);
  // el carro invisible sirve de ancla: sombras, público cercano y sonido siguen a la cámara
  const c=S.car,j=clamp(Math.round(foc),2,N-3);c.x=T.xs[j];c.y=T.ys[j];c.a=T.as[j];c.ti=j;c.td=0;c.vx=c.vy=c.vf=0;c.h=groundLevel(c);cam.y=c.h;cam.a=c.a;cam.fov=fov*Math.PI/180;return fov;}};

// ---------- Pantallas ----------
const IC={trofeo:'<path d="M7 3h10v5a5 5 0 0 1-10 0zM7 5H3c0 4 2 6 5 6M17 5h4c0 4-2 6-5 6M12 13v4M8 21h8M9.5 21c0-2.5 1-4 2.5-4s2.500 1.500 2.500 4"/>',crono:'<circle cx="12" cy="14" r="7.500"/><path d="M12 14V9.500M9.500 2.500h5M12 2.500v4M18 7l1.500-1.500"/>',mando:'<path d="M7 7h10c3 0 4.500 3 5 7s-2.500 5-4.500 2.500L16 15H8l-1.500 1.500C4.500 19 1.500 18 2 14s2-7 5-7zM8 9.500v4M6 11.500h4"/><circle cx="16" cy="10.500" r=".8"/><circle cx="18" cy="12.700" r=".8"/>',ajuste:'<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',izq:'<path d="M15 4 7 12l8 8"/>',der:'<path d="M9 4l8 8-8 8"/>',
 primavera:'<circle cx="12" cy="6.500" r="3"/><circle cx="17" cy="10.500" r="3"/><circle cx="15" cy="16.500" r="3"/><circle cx="9" cy="16.500" r="3"/><circle cx="7" cy="10.500" r="3"/>',verano:'<circle cx="12" cy="12" r="4.500"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',otono:'<path d="M5 19C4 10 9 4 20 3c0 11-6 16-15 16zM3 21 13 11"/>',invierno:'<path d="M12 2v20M3.500 7l17 10M3.500 17l17-10M9 3.500l3 3 3-3M9 20.500l3-3 3 3"/>',
 lluvia:'<path d="M7 14a4.500 4.500 0 1 1 1-8.800A5.500 5.500 0 0 1 18.500 7 3.600 3.600 0 0 1 18 14zM8 17l-1.500 4M12.500 17 11 21M17 17l-1.500 4"/>',seco:'<path d="M7 17a4.500 4.500 0 1 1 1-8.800A5.500 5.500 0 0 1 18.500 10 3.600 3.600 0 0 1 18 17z"/>',nieve:'<path d="M7 13a4.500 4.500 0 1 1 1-8.800A5.500 5.500 0 0 1 18.500 6 3.600 3.600 0 0 1 18 13z"/><circle cx="8" cy="18" r=".9"/><circle cx="12" cy="20.500" r=".9"/><circle cx="16" cy="18" r=".9"/>',ida:'<path d="M3 12h17M14 6l6 6-6 6"/>',llave:'<circle cx="7.500" cy="8.500" r="4.500"/><path d="M11 11.500l9 9M16 16.500l2.500-2.500M18.500 19l2-2"/>'};
const svg=(k,c)=>`<svg viewBox="0 0 24 24" class="ic ${c||''}" aria-hidden="true">${IC[k]}</svg>`;
(()=>{const mk=(id,h)=>{const e=document.createElement('section');e.id=id;e.className='ui';e.hidden=true;e.innerHTML=h;$('menu').appendChild(e);return e;};
 mk('scrHome',`<div class="uiTools"><button id="uiRank">${svg('crono')}<span></span></button><button id="uiHelp">${svg('mando')}<span></span></button><button id="uiOpts">${svg('ajuste')}<span></span></button></div>
  <h1 class="uiLogo"><small>Born to</small>Rally</h1>
  <div class="uiStart"><button id="uiPlay"><i aria-hidden="true"></i><span><b></b><small></small></span></button>
   <div class="uiModes"><button id="uiChamp">${svg('trofeo')}<span><b></b><small></small></span><em aria-hidden="true"></em></button><button id="uiRally"><span class="ruta" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><span><b></b><small></small></span></button></div></div>`);
 mk('scrCat',`<div class="uiBar"><button class="uiBack">${svg('izq')}</button><h2></h2></div><div id="catL">${CLASES.map((c,i)=>`<button data-c="${c}" style="--h:url(data:image/jpeg;base64,${CLASE_FOTO[c]?.h||''});--v:url(data:image/jpeg;base64,${CLASE_FOTO[c]?.v||''})"><span class="catN" aria-hidden="true"><small>Rally</small>${i+1}</span><span class="catT"><b></b><em></em><i></i></span></button>`).join('')}</div>`);
 mk('scrGar',`<div class="uiBar"><button class="uiBack">${svg('izq')}</button><h2></h2><p id="garDots" aria-hidden="true"></p></div>
  <button class="uiArr izq" id="garPrev">${svg('izq')}</button><button class="uiArr der" id="garNext">${svg('der')}</button>
  <div class="garDock"><div class="garId"><p id="garTag"></p><h3 id="garName" aria-live="polite"></h3><p id="garSpec"></p></div><div id="garDials"></div>
   <div class="garPaint" role="group"><span></span><div id="garLiv"></div></div><button id="garGo">${svg('llave')}<b></b></button></div>`);
 mk('scrOut',`<div class="uiBar"><button class="uiBack">${svg('izq')}</button><p id="outStep"></p></div>
  <div class="outHead"><button class="uiArr izq" id="outPrev">${svg('izq')}</button><div><p id="outPlate"></p><h2 id="outName" aria-live="polite"></h2><p id="outSpec"></p><p id="outBest"></p></div><button class="uiArr der" id="outNext">${svg('der')}</button></div>
  <div class="outDock"><div id="outStrip" role="group"></div>
   <div class="outRow"><div id="outSeas" role="group">${SEASONS.map(s=>`<button data-v="${s}">${svg(s)}</button>`).join('')}</div>
    <button id="outSky" role="switch"><i aria-hidden="true"></i><span></span></button><button id="outWx" role="switch"></button><button id="outDir" role="switch"><span class="mapa"></span><b></b></button>
    <button id="outGo"><i aria-hidden="true"><u></u><u></u><u></u></i><b></b></button></div></div>`);
 const v=document.createElement('div');v.id='uiVelo';document.body.insertBefore(v,$('menu'));Object.assign(SCR,{cat:'scrCat',home:'scrHome',gar:'scrGar',out:'scrOut'});})();
const uiVelo=(on,c)=>{const v=$('uiVelo');if(c)v.style.background=c;v.classList.toggle('on',!!on);};
function uiRender(){if(!uiNew())return;const q=(s,r)=>(r||document).querySelector(s),lab=(e,x)=>{e.setAttribute('aria-label',x);},H=HTML_T[settings.lang];
 for(const [id,k] of [['uiRank','rank'],['uiHelp','help'],['uiOpts','opts']])q('span',$(id)).textContent=ut(k);$('uiRank').hidden=!LB.on;
 q('b',$('uiPlay')).textContent=ut('play');q('small',$('uiPlay')).textContent=ut('playS');q('b',$('uiRally')).textContent=ut('rally');q('small',$('uiRally')).textContent=ut('rallyS');q('b',$('uiChamp')).textContent=ut('champ');
 {const p=champLoad(),on=p&&p.i<CHAMP.length;q('small',$('uiChamp')).textContent=on?ut('champC')+' '+champLeg(CHAMP[p.i]):ut('champN');q('em',$('uiChamp')).innerHTML=CH_ORDER.map((c,i)=>`<i class="${on&&p.i>=(i+1)*2?'ok':''}"></i>`).join('');}
 for(const b of document.querySelectorAll('.uiBack'))lab(b,ut('atras'));
 // categorías
 q('h2',$('scrCat')).textContent=ut('cat');[...$('catL').children].forEach((b,i)=>{const L=claseCarros(b.dataset.c).map(k=>CARS[k]),v=[...new Set(L.map(C=>C.cv))].sort((a,c)=>a-c),d=`${L[0].dCap<0.8?'4×2':'4×4'} · ${v.length>1?v[0]+'–'+v[v.length-1]:v[0]} ${t('pw')}`,n=L.map(C=>C.name).join(' · ');
  q('b',b).textContent=d;q('em',b).textContent=ut('catN')[i];q('i',b).textContent=n;lab(b,`Rally ${i+1}: ${d}. ${ut('catN')[i]}. ${n}`);b.setAttribute('aria-pressed',String(claseDe(settings.car)===b.dataset.c));});
 // garaje
 q('h2',$('scrGar')).textContent=ut('gar');lab($('garPrev'),ut('prevC'));lab($('garNext'),ut('nextC'));q('b',$('garGo')).textContent=ut(menuChamp?'takeC':'take');
 {const i=settings.car,C=CARS[i],O=claseCarros(claseDe(i));$('garDots').innerHTML=O.length>1?O.map(k=>`<i class="${k===i?'on':''}"></i>`).join(''):'';$('garPrev').hidden=$('garNext').hidden=O.length<2;$('garName').textContent=C.name;$('garTag').textContent=`${claseDe(i).replace('y','y ')} · ${H.tags[i]}`;$('garSpec').textContent=`${C.dCap<0.8?'4×2':'4×4'} · ${C.cv} ${t('pw')} · ${C.kg} kg`;
  const D=[['pow',C.cv/520],['grip',(C.grip-0.8)/0.3],['agil',(1400-C.kg)/400*0.6+(C.steer-0.9)/0.2*0.4]];$('garDials').innerHTML=D.map(([k,v])=>{v=clamp(v,0.08,1);const a=Math.PI*(1-v),x=30-22*Math.cos(Math.PI-a),y=30-22*Math.sin(a);return `<div role="img" aria-label="${ut(k)} ${Math.round(v*100)} %"><svg viewBox="0 0 60 36" aria-hidden="true"><path class="f" d="M8 30A22 22 0 0 1 52 30"/><path class="v" d="M8 30A22 22 0 0 1 52 30" pathLength="100" stroke-dasharray="${v*100} 100"/><path class="n" d="M30 30L${(30+17*Math.cos(a)).toFixed(1)} ${(30-17*Math.sin(a)).toFixed(1)}"/><circle cx="30" cy="30" r="3"/></svg><span>${ut(k)}</span></div>`;}).join('');
  const G=$('garLiv'),act=libDe(C.id);q('.garPaint>span').innerHTML=`${ut('paint')}: <b>${libNombre(act)}</b>`;G.innerHTML='';libLista(C.id).forEach((L,k)=>{const b=document.createElement('button'),f=L.col||CAR_FAB[C.id];b.style.background=L.fab?`conic-gradient(${f[0]} 0 34%,${f[1]} 34% 67%,${f[2]} 67%)`:`linear-gradient(115deg,${L.body} 0 56%,${L.s1} 56% 76%,${L.s2} 76%)`;lab(b,libNombre(L));b.setAttribute('aria-pressed',String(L===act));b.onclick=()=>{if(Gar.sw||Gar.out)return;settings.libs=Object.assign({},settings.libs,{[C.id]:k});Gar.va(i,true);uiRender();};G.appendChild(b);});}
 // afuera
 {const si=settings.stage,st=STAGES[si],id=st.id,c=getStage(si),lock=seasonLocked(id),sea=seasonOf(id),snow=isSnowing(id);
  $('outStep').textContent=menuRally?`${ut('of')} ${freeK+1}/${FR_N}`:ut('swipe');lab($('outPrev'),ut('prevS'));lab($('outNext'),ut('nextS'));$('outPlate').textContent=plate(si);$('outName').textContent=stName(id);
  $('outSpec').textContent=`${t('surf')[st.surface]} · ${((c.trk.finishD-c.trk.startD)*PX2M/1000).toFixed(1).replace('.',t('dec'))} km · ${t('seasons')[sea]}`;
  {const b=store.get(bestKey(id),null),m=b?medalOf(si,b.t):null;$('outBest').innerHTML=b?`${ut('best')} <b>${fmt(b.t)}</b>${m?`<i class="medal ${m}" title="${MEDAL_NAME[m]}"></i>`:''}`:ut('none');}
  const S0=$('outStrip');lab(S0,ut('all'));if(S0.children.length!==FREE.length){S0.innerHTML='';for(const i of FREE){const b=document.createElement('button');b.dataset.i=i;b.onclick=()=>uiTramo(i);S0.appendChild(b);}}
  for(const b of S0.children){const i=+b.dataset.i;b.textContent=plate(i).replace(/^\D+/,'');b.style.setProperty('--tb',STAGES[i].thumb||STAGES[i].col.ground);lab(b,stName(STAGES[i].id));b.setAttribute('aria-pressed',String(i===si));if(i===si&&menuScr==='out')S0.scrollTo({left:b.offsetLeft-S0.clientWidth/2+b.offsetWidth/2,behavior:'smooth'});}
  lab($('outSeas'),lock?ut('lock'):ut('seas'));for(const b of $('outSeas').children){const v=b.dataset.v;b.setAttribute('aria-pressed',String(v===sea));b.disabled=lock&&v!==sea;lab(b,t('seasons')[v]);}
  const sw=(e,on,l,x)=>{e.setAttribute('aria-checked',String(!!on));lab(e,l+': '+x);};sw($('outSky'),settings.night,ut('time'),ut(settings.night?'night':'day'));q('span',$('outSky')).textContent=ut(settings.night?'night':'day');
  const wx=settings.rain?(snow?'snow':'rain'):'dry';sw($('outWx'),settings.rain,ut('wx'),ut(wx));$('outWx').innerHTML=svg({dry:'seco',rain:'lluvia',snow:'nieve'}[wx])+`<span>${ut(wx)}</span>`;
  sw($('outDir'),settings.rev,ut('dir'),ut(settings.rev?'back':'go'));q('b',$('outDir')).textContent=ut(settings.rev?'back':'go');{const m=q('.mapa',$('outDir'));if(m.dataset.i!==String(si)){m.dataset.i=si;m.innerHTML=stageSvg(c.trk);}}
  q('b',$('outGo')).textContent=menuRally?(freeK<FR_N-1?ut('nextT'):ut('sum')):ut('run');}}
// cambios de tramo o de condiciones: el velo tapa un momento mientras se arma el mundo
function uiMundo(){uiVelo(true,'#0b0c0f');attractSoon();uiRender();}
function uiTramo(i){if(i===settings.stage)return;settings.stage=i;saveSettings();uiMundo();}
const uiPaso=d=>{const k=FREE.indexOf(settings.stage);uiTramo(FREE[(k+d+FREE.length)%FREE.length]);};
function uiListo(){if(!uiNew())return;Cine.reset();requestAnimationFrame(()=>requestAnimationFrame(()=>uiVelo(false)));}
function uiBack(){const s=menuScr;if(s==='home')return;if(s==='gar'){if(Gar.out)return;setScr('cat');return;}if(s==='cat'){setScr(menuChamp?'champ':'home');return;}
 if(s==='out'){if(menuRally&&freeK>0){freeList[freeK]=freeSnap();freeK--;freeLoad(freeList[freeK]);uiMundo();}else setScr('gar');return;}
 if(s==='sum'){setScr('out');return;}menuRally=menuChamp=false;setScr('home');}
function uiEntra(s){if(!uiNew())return;if(s==='home'||s==='cat'||s==='gar'||s==='out')uiRender();if(s!=='gar'&&Gar.rev){Gar.rev=0;Snd.engine(0,0,0,false,900);}if(s==='gar')Gar.sw=null;if((s==='home'||s==='out')&&S.trk&&S.W&&S.mode==='menu'&&!attractTO)Cine.reset();}
$('uiPlay').onclick=()=>{menuChamp=menuRally=false;setScr('cat');};
$('catL').onclick=e=>{const b=e.target.closest('button');if(!b)return;const L=claseCarros(b.dataset.c),mio=L.includes(settings.car),a=mio?settings.car:L[0];settings.car=a;setScr('gar');Gar.va(a,mio);};
$('uiChamp').onclick=()=>{menuRally=false;menuChamp=true;setScr('champ');};
$('uiRally').onclick=()=>{menuChamp=false;menuRally=true;freeK=0;freeList=[];freeLoad(freeDef(0));setScr('cat');};
$('uiRank').onclick=()=>{lbBoard=STAGES[settings.stage].id;setScr('lb');};$('uiHelp').onclick=()=>setScr('help');$('uiOpts').onclick=()=>setScr('opts');
document.querySelectorAll('.uiBack').forEach(b=>b.onclick=uiBack);
$('garPrev').onclick=()=>Gar.cambia(-1);$('garNext').onclick=()=>Gar.cambia(1);
$('garGo').onclick=()=>{if(Gar.sw||Gar.out)return;$('scrGar').classList.add('sale');Gar.sale(()=>{$('scrGar').classList.remove('sale');if(menuChamp){champStartNew();return;}uiVelo(true,'#fff3d8');setScr('out');setTimeout(()=>{if(!attractTO)uiVelo(false);},70);});};
$('outPrev').onclick=()=>uiPaso(-1);$('outNext').onclick=()=>uiPaso(1);
$('outSeas').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled||b.dataset.v===seasonOf(condId()))return;settings.season=b.dataset.v;saveSettings();uiMundo();};
for(const [id,k] of [['outSky','night'],['outWx','rain'],['outDir','rev']])$(id).onclick=()=>{settings[k]=!settings[k];saveSettings();uiMundo();};
$('outGo').onclick=()=>{if(menuRally){freeList[freeK]=freeSnap();if(freeK<FR_N-1){freeK++;freeLoad(freeList[freeK]||freeDef(freeK));uiMundo();}else setScr('sum');return;}
 clearTimeout(attractTO);attractTO=null;$('outGo').classList.add('va');uiVelo(true,'#0b0c0f');setTimeout(()=>{$('outGo').classList.remove('va');startRace();requestAnimationFrame(()=>requestAnimationFrame(()=>uiVelo(false)));},260);};
// deslizar: en el garaje cambia el carro y afuera cambia el tramo
(()=>{let x0=0,y0=0,t0=0,id=null;const fin=e=>{if(e.pointerId!==id)return;id=null;Gar.drag=0;const dx=e.clientX-x0,dy=e.clientY-y0;if(e.type==='pointerup'&&Math.abs(dx)>46&&Math.abs(dx)>Math.abs(dy)*1.4&&performance.now()-t0<900){const d=dx<0?1:-1;if(menuScr==='gar')Gar.cambia(d);else if(menuScr==='out')uiPaso(d);}};
 cv.addEventListener('pointerdown',e=>{if(!sinCarro()||(menuScr!=='gar'&&menuScr!=='out'))return;id=e.pointerId;x0=e.clientX;y0=e.clientY;t0=performance.now();});
 addEventListener('pointermove',e=>{if(e.pointerId===id&&menuScr==='gar')Gar.drag=clamp(e.clientX-x0,-160,160);});addEventListener('pointerup',fin);addEventListener('pointercancel',fin);})();
// teclado y mando en las pantallas nuevas
function uiKey(e){if(!uiNew()||!['home','cat','gar','out'].includes(menuScr))return false;const c=e.code,root=$(SCR[menuScr]),b=e.target&&e.target.closest&&e.target.closest('button');
 if(c==='Escape'||c==='Backspace'){e.preventDefault();uiBack();return true;}
 if((c==='ArrowLeft'||c==='ArrowRight')&&menuScr!=='home'&&menuScr!=='cat'&&!(b&&b.closest('#outSeas,#garLiv,.outRow'))){e.preventDefault();const d=c==='ArrowRight'?1:-1;if(menuScr==='gar')Gar.cambia(d);else uiPaso(d);return true;}
 if(/^Arrow/.test(c)){e.preventDefault();if(!root.contains(document.activeElement))({home:$('uiPlay'),cat:document.querySelector('#catL [aria-pressed=true]'),gar:$('garGo'),out:$('outGo')})[menuScr].focus();else navFocus(c.slice(5).toLowerCase(),root);return true;}
 if(c==='Enter'&&!b){e.preventDefault();({home:$('uiPlay'),cat:document.querySelector('#catL [aria-pressed=true]'),gar:$('garGo'),out:$('outGo')})[menuScr].click();return true;}
 return false;}
