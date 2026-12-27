{
const $=i=>document.getElementById(i),EN={
 salta:'Skip to content',nTramos:'Stages',nCarros:'Cars',nModos:'Modes',lema:'Rally against the clock in your browser: 12 cars, 11 stages and a co-driver who calls every corner.',jugar:'Play now',sin:'Nothing to install, no sign-up. On phone, tablet or computer.',
 tTramos:'Recce the stage before you race it',pTramos:'Pick one and drag along the profile: you will see where you are on the map and what your co-driver calls at that point.',salida:'Start',meta:'Finish',tCarros:'Eleven cars, five classes',tVideos:'What it looks like at speed',
 tModos:'More than a single stage',m1:'Championship',m1t:'Six countries, twelve stages. Damage carries over from one stage to the next, and at service you decide what to repair.',m2:'Weekly challenge',m2t:'Same stage, car and weather for everyone. Run it as often as you like: your best time counts.',m3:'Challenge a friend',m3t:'You get a code at the finish. Your friend pastes it and races your time in the same conditions.',m4:'Online leaderboards',m4t:'Your time against everyone else, by stage and by car, dry and wet.',m5:'Garage',m5t:'Medals and the championship earn you new liveries for your cars.',
 tCtl:'Drive with whatever you have',c1:'Touchscreen',c1t:'Gas, brake and steering buttons. You can move them and change their size.',c2:'Keyboard',o:'or',esp:'Space',fm:'handbrake',cam:'camera',c3:'Gamepad',c3t:'Plug it in and go: gas on RT, steering on the left stick.',
 tFin:'Run your first stage',pFin:'The first one comes with a short guided lesson.',pie:'Born to Rally is a game by ERAGames. The cars, brands and sponsors in it are made up.',cerrar:'Close game',
 aPortada:'A rally car mid-jump in front of the crowd, on the Portugal stage',aGaraje:'The in-game garage with a car on the turntable',aNoche:'Monte Carlo at night, with red flares by the tunnel mouth',aPos:'Position on the stage'};
const PISO={Grava:'Gravel',Nieve:'Snow',Asfalto:'Tarmac',Arena:'Sand'};
// id, nombre, categoría, caballos, kilos, tracción (4, d delantera, t trasera), fondo, texto, descripción
const CARROS=[
['r1','Titán R1','Rally1',520,1260,4,'#d3230f','#ffffff','El más potente de los modernos. Corre muchísimo, pero exige frenar a tiempo.','The most powerful modern car. Hugely fast, as long as you brake in time.'],
['lince','Lince R1','Rally1',500,1250,4,'#4632a8','#ffffff','Casi tan rápido como el Titán y más dócil al girar.','Nearly as quick as the Titán and happier to turn in.'],
['r2','Nopal R2','Rally2',290,1230,4,'#b9e51f','#15161a','El equilibrado: buen agarre y potencia que se deja controlar.','The balanced one: good grip and power you can manage.'],
['lanza','Lanza R2','Rally2',290,1230,4,'#a51230','#ffffff','Rival directo del Nopal, un poco más ágil y con menos agarre.','The Nopal\'s direct rival, a bit nimbler with slightly less grip.'],
['fiera','Fiera R3','Rally3',235,1210,4,'#ff6a1a','#15161a','Tracción en las cuatro ruedas con menos potencia: perdona más.','Four-wheel drive with less power, so it forgives more.'],
['lino','Lino 208','Rally4',210,1080,'d','#e9edf0','#15161a','Ligero y ágil. Se corre manteniendo el ritmo en las curvas.','Light and nimble. The trick is carrying speed through corners.'],
['rayo','Rayo R4','Rally4',212,1090,'d','#ffc800','#15161a','Parecido al Lino, algo más estable.','Close to the Lino, a little steadier.'],
['coloso','Coloso 85','Rally Legend',476,1090,4,'#f7d21e','#15161a','Turbo grande, poco peso y seis marchas.','Big turbo, little weight and six gears.'],
['centella','Centella 82','Rally Legend',325,960,'t','#1f6fb8','#ffffff','Tracción trasera: la cola se mueve en cada curva.','Rear-wheel drive: the tail moves in every corner.'],
['subito','Súbito Imperio','Rally Legend',300,1230,4,'#143fa6','#ffffff','Turbo y tracción en las cuatro ruedas: firme y veloz en cualquier piso.','Turbo and four-wheel drive: planted and quick on any surface.'],
['saeta','Saeta 74','Rally Legend',280,880,'t','#0b7547','#ffffff','El más ligero de todos y el que más rápido cambia de dirección.','The lightest of them all and the quickest to change direction.'],
['coyote','Coyote 84','Rally Legend',255,960,'t','#16285e','#ffffff','Tracción trasera y mucha velocidad punta para las rectas largas.','Rear-wheel drive with plenty of top speed for the long straights.']];
const TR={4:['4x4','4WD'],d:['Delantera','Front'],t:['Trasera','Rear']},CLIPS=[['salto','Salto en Portugal','Jump in Portugal'],['horquillas','Horquillas en Alemania','Hairpins in Germany'],['suecia','Salto en la nieve de Suecia','Snow jump in Sweden'],['lodo','El carro se ensucia mientras corres','The car gets dirty as you race']];
const ES={};document.querySelectorAll('[data-i]').forEach(e=>ES[e.dataset.i]=e.textContent);document.querySelectorAll('[data-ia]').forEach(e=>ES[e.dataset.ia]=e.alt);ES.aPos='Posición en el tramo';
const guarda=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}};
let en=(guarda('web:lang')||(navigator.language||'es').slice(0,2))!=='es',tr=TRAMOS.find(t=>t.id==='portugal'),ca=CARROS[2];
const L=(a,b)=>en?b:a;

// ---- tramos ----
const COL={salto:'#ffb02e',horquilla:'#ff9a3d',tunel:'#cfd6e6',hielo:'#a9dcf5',rasante:'#a6e07c',1:'#ff9a3d',2:'#ffb02e',3:'#ffc94a',4:'#ffe45e',5:'#e6ea62',6:'#a6e07c'};
function icono(n){const [,k,d]=n;let p;
 if(k==='rasante')p='M8 46C20 46 20 22 32 22S44 46 56 46';else if(k==='salto')p='M8 50C20 50 22 34 32 34S44 50 56 50M32 26V8M24 15l8-8 8 8';
 else if(k==='tunel')p='M10 54V32a22 22 0 0 1 44 0v22M32 54V40';else if(k==='hielo')p='M32 8v48M11 20l42 24M53 20 11 44';
 else{const g={6:18,5:35,4:55,3:78,2:102,1:125,horquilla:172}[k]*Math.PI/180,R=k==='horquilla'?11:15,s=d<0?-1:1,cx=32+s*-R*.4,X=[],m=t=>[cx+s*R*(1-Math.cos(t)),34-R*Math.sin(t)];for(let i=0;i<=10;i++)X.push(m(g*i/10));const e=X[10],ux=s*Math.sin(g),uy=-Math.cos(g),q=k==='horquilla'?16:13,f=[e[0]+ux*q,e[1]+uy*q],a=(r)=>{const c=Math.cos(r),z=Math.sin(r);return (f[0]-(ux*c-uy*z)*10).toFixed(1)+' '+(f[1]-(uy*c+ux*z)*10).toFixed(1);};
  p=`M${cx} 58V34L${X.map(v=>v.map(c=>c.toFixed(1)).join(' ')).join('L')}L${f.map(c=>c.toFixed(1)).join(' ')}M${a(.6)}L${f.map(c=>c.toFixed(1)).join(' ')}L${a(-.6)}`;}
 return `<path d="${p}" fill="none" stroke="#15161a" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>`;}
const num=(v,d)=>v.toLocaleString(en?'en':'es-MX',{minimumFractionDigits:d,maximumFractionDigits:d});
function punto(a,f){const x=f*(a.length-1),i=Math.min(a.length-2,x|0),k=x-i,u=a[i],v=a[i+1];return Array.isArray(u)?[u[0]+(v[0]-u[0])*k,u[1]+(v[1]-u[1])*k]:u+(v-u)*k;}
let ult='';
function mueve(){const f=$('pos').value/1000,n=tr.n.find(q=>q[0]>=f),[x,y]=punto(tr.p,f),M=tr.km*1000;
 const c=$('mapa').querySelector('.yo');if(c){c.setAttribute('cx',x);c.setAttribute('cy',y);}
 const re=$('mapa').querySelector('.ya');if(re)re.setAttribute('points',tr.p.slice(0,Math.floor(f*(tr.p.length-1))+1).concat([[x,y]]).join(' '));
 $('pKm').textContent=num(f*tr.km,2)+' km';
 const id=n?n.join():'fin';if(id!==ult){ult=id;$('nTx').textContent=n?n[en?4:3]:L('Meta','Finish');$('nIco').innerHTML=n?icono(n):'<path d="M14 58V8h36v24H14" fill="none" stroke="#15161a" stroke-width="5.5" stroke-linejoin="round"/>';$('nota').style.setProperty('--n',n?COL[n[1]]:'#fff');}
 const d=n?Math.round((n[0]-f)*M/10)*10:Math.round((1-f)*M/10)*10;$('nLu').textContent=d<10?L('ahora','now'):L('en ','in ')+d+' m';
 $('pos').setAttribute('aria-valuetext',$('pKm').textContent+', '+$('nTx').textContent);}
function tramo(){const n=tr.n;$('fichas').querySelectorAll('button').forEach((b,i)=>{b.textContent=TRAMOS[i][en?'en':'es'];b.setAttribute('aria-pressed',TRAMOS[i]===tr);});
 $('tFoto').src=`img/t/${tr.id}.webp`;$('tFoto').alt=L('Carro corriendo en ','Car racing on ')+tr[en?'en':'es'];$('tNom').textContent=tr[en?'en':'es'];
 $('tDat').textContent=`${L(tr.piso,PISO[tr.piso])}, ${num(tr.km,2)} km, ${tr.des} m ${L('de desnivel','of elevation')}`;
 const a=tr.p[0],z=tr.p[tr.p.length-1],xs=tr.p.map(q=>q[0]),ys=tr.p.map(q=>q[1]),x0=Math.min(...xs)-7,y0=Math.min(...ys)-7;$('mapa').setAttribute('viewBox',`${x0} ${y0} ${Math.max(...xs)+7-x0} ${Math.max(...ys)+7-y0}`);
 $('mapa').innerHTML=`<g fill="none" stroke-linejoin="round" stroke-linecap="round"><polyline points="${tr.p.join(' ')}" stroke="#15161a" stroke-width="2.6"/><polyline class="ya" stroke="#e2140c" stroke-width="2.6"/></g><circle cx="${a[0]}" cy="${a[1]}" r="3.4" fill="#fff" stroke="#15161a" stroke-width="1.8"/><path d="M${z[0]-3.4} ${z[1]-3.4}h6.8v6.8h-6.8z" fill="#ffd800" stroke="#15161a" stroke-width="1.8"/><circle class="yo" r="5" fill="#e2140c" stroke="#fff" stroke-width="2"/>`;
 const m=90,h=tr.h,Y=v=>86-v/m*70;$('perfil').innerHTML=`<path d="M0 90${h.map((v,i)=>`L${(i/(h.length-1)*960).toFixed(1)} ${Y(v).toFixed(1)}`).join('')}L960 90z" fill="#d9dcdf"/><path d="M${h.map((v,i)=>`${(i/(h.length-1)*960).toFixed(1)} ${Y(v).toFixed(1)}`).join('L')}" fill="none" stroke="#15161a" stroke-width="2.5" vector-effect="non-scaling-stroke"/>`;ult='';mueve();}
$('fichas').innerHTML=TRAMOS.map((t,i)=>`<button type="button" id="t-${t.id}" data-k="${i}"></button>`).join('');
$('fichas').onclick=e=>{const b=e.target.closest('button');if(b){tr=TRAMOS[b.dataset.k];tramo();}};$('pos').oninput=mueve;

// ---- carros ----
const CLS=[...new Set(CARROS.map(c=>c[2]))];
$('cLista').innerHTML=CLS.map(k=>`<div><span>${k}</span>${CARROS.map((c,i)=>c[2]===k?`<button type="button" id="c-${c[0]}" data-k="${i}">${c[1]}</button>`:'').join('')}</div>`).join('');
function carro(){const [id,n,,cv,kg,t,bg,tx]=ca;$('carros').style.setProperty('--c',bg);$('carros').style.setProperty('--ct',tx);$('cFoto').src=`img/c/${id}.webp`;$('cFoto').alt=n;$('cNom').textContent=n;$('cTx').textContent=ca[en?9:8];
 $('cDat').innerHTML=[[L('Potencia','Power'),cv+L(' cv',' hp')],[L('Peso','Weight'),num(kg,0)+' kg'],[L('Tracción','Drive'),TR[t][+en]]].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
 $('cLista').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',CARROS[b.dataset.k]===ca));}
$('cLista').onclick=e=>{const b=e.target.closest('button');if(b){ca=CARROS[b.dataset.k];carro();}};

// ---- videos: sólo se cargan y corren cuando están a la vista ----
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
$('tira').innerHTML=CLIPS.map(([f])=>`<figure><video id="v-${f}" src="v/${f}.mp4" poster="v/${f}.webp" width="540" height="960" muted loop playsinline preload="none"${quieto?' controls':''}></video><figcaption></figcaption></figure>`).join('');
if(!quieto){const ver=new IntersectionObserver(q=>q.forEach(e=>{if(e.isIntersecting)e.target.play().catch(x=>{if(x.name==='NotAllowedError')e.target.controls=true;});else e.target.pause();}),{threshold:.35});$('tira').querySelectorAll('video').forEach(v=>{v.muted=true;ver.observe(v);});}

// ---- idioma ----
function idioma(){const D=en?EN:ES;document.documentElement.lang=en?'en':'es';document.querySelectorAll('[data-i]').forEach(e=>e.textContent=D[e.dataset.i]);document.querySelectorAll('[data-ia]').forEach(e=>e.alt=D[e.dataset.ia]);$('pos').setAttribute('aria-label',D.aPos);
 $('idioma').textContent=en?'ES':'EN';$('idioma').setAttribute('aria-label',en?'Cambiar a español':'Switch to English');$('tira').querySelectorAll('figcaption').forEach((f,i)=>f.textContent=CLIPS[i][en?2:1]);tramo();carro();}
$('idioma').onclick=()=>{en=!en;guarda('web:lang',en?'en':'es');idioma();};idioma();

// ---- jugar: normalmente abre su propia página; dentro de una vista previa (marco) se abre aquí mismo ----
if(self!==top){let foco;document.querySelectorAll('.jugar').forEach(a=>a.onclick=e=>{e.preventDefault();foco=a;const f=document.createElement('iframe');f.src=a.getAttribute('href');f.allow='autoplay; fullscreen; gamepad';f.title='Born to Rally';$('marco').append(f);$('marco').hidden=false;document.body.style.overflow='hidden';f.focus();});
 $('cerrar').onclick=()=>{$('marco').querySelector('iframe')?.remove();$('marco').hidden=true;document.body.style.overflow='';foco?.focus();};}
}
