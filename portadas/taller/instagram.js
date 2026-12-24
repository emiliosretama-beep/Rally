// Instagram: portada del reel, foto de perfil, 6 posts y carrusel. node componer.js instagram.js
const {logo,foto,franjas,nombre}=require('./componer.js');const R=process.env.RAW||__dirname+'/raw/';
const W=540,H=675,g=(e)=>`<div class=g style="${e}"></div>`;
const t=(s,x,y,h,e='')=>`<div class=t style="font-size:${s}px;left:${x}px;top:${y}px;${e}">${h}</div>`;
const pl=(c,s,x,y,h,e='')=>`<div class="pl ${c}" style="font-size:${s}px;left:${x}px;top:${y}px;${e}">${h}</div>`;
const arriba='background:linear-gradient(180deg,rgba(8,10,16,.72),rgba(8,10,16,.25) 34%,transparent 46%)';
const abajo='background:linear-gradient(0deg,rgba(8,10,16,.7),transparent 26%)';
const firma=`<div class=logo style="font-size:50px;left:34px;top:604px"><small>Born to</small>Rally</div>`;
const franja=`<div class=fr style="left:0;right:0;bottom:0;height:12px;font-size:12px"></div>`;
const post=(out,html)=>({out:`instagram/${out}.jpg`,w:W,h:H,x:2,html:html+franja});
const f=(n,e)=>foto(R+n+'.png',e);

// 11 carros en 5 categorías: cada fila es una categoría, con su color y sus nombres
const C=[['Rally 1','#d9000d','#fff',[['r1','Titán R1'],['lince','Lince R1']]],['Rally 2','#ffdd00','#101216',[['r2','Nopal R2'],['lanza','Lanza R2']]],['Rally 3','#22a559','#fff',[['fiera','Fiera R3']]],['Rally 4','#2f7df0','#fff',[['lino','Lino 208'],['rayo','Rayo R4']]],['Rally Legend','#f08a24','#101216',[['coloso','Coloso 85'],['centella','Centella 82'],['saeta','Saeta 74'],['coyote','Coyote 84']]]];
const y0=128,hf=104,fila=([n,c,tx,L],i)=>{const y=y0+i*(hf+3),w=W/L.length;
 return `<div style="position:absolute;left:0;top:${y}px;width:${W}px;height:${hf}px;overflow:hidden;border-bottom:4px solid ${c};background:${c}">${L.map(([k,nm],j)=>{const s=14,x=j*w;
  return `<div style="position:absolute;top:0;bottom:0;left:${j?x-s/2:0}px;width:${w+(j?s/2:0)+(j<L.length-1?s/2-3:0)}px;overflow:hidden;clip-path:polygon(${j?s:0}px 0,100% 0,${j<L.length-1?`calc(100% - ${s}px)`:'100%'} 100%,0 100%)"><img src="file://${R}${L.length===1?'ancha':'c'}-${k}.png" style="position:absolute;left:50%;top:50%;height:${L.length===1?104:L.length>2?116:164}px;transform:translate(-50%,-${L.length===1?50:49}%);filter:contrast(1.08) saturate(1.15) brightness(1.06)">
  <div class="pl neg" style="font-size:${L.length>2?14:17}px;right:${L.length>2?16:20}px;bottom:3px;opacity:.94"><span>${nm}</span></div></div>`;}).join('')}
  <div class=pl style="left:8px;top:6px;font-size:${L.length>2?17:22}px;background:${c};color:${tx}">${n}</div></div>`;};

const car=(i,foto_,k,s,h,sub,c='ama',e='')=>({out:`instagram/carrusel/${i}.jpg`,w:W,h:H,x:2,html:f(foto_,e)+g(arriba)+g(abajo)+t(s,36,46,h)+(sub?pl(c,27,38,46+s*.84*(h.split('<br>').length)+14,sub):'')+
 `<div style="position:absolute;right:26px;bottom:26px;display:flex;gap:6px;transform:skewX(-10deg)">${[1,2,3,4,5,6].map(k=>`<i style="width:${k==i?30:12}px;height:8px;background:${k==i?'#ffdd00':'rgba(255,255,255,.55)'}"></i>`).join('')}</div>`+nombre(k,26,'left:36px;bottom:28px')+franja});

module.exports=[
 // lo importante va dentro del recorte 3:4 del centro (alto 240 a 1680 de 1920)
 {out:'instagram/portada-reel.jpg',w:540,h:960,x:2,html:g('background:#ffdd00')+franjas(R,['r1','r2','lince'],0,0,540,416,{dx:-8,oy:0})+franjas(R,['lanza','fiera','lino'],0,420,540,540,{k:1.1,dx:-8,oy:0})+g('background:linear-gradient(180deg,transparent 40%,rgba(8,10,16,.62) 46%,rgba(8,10,16,.55) 64%,transparent 76%)')+logo(46,430,190)},
 {out:'instagram/foto-perfil.png',w:540,h:540,x:2,html:g('background:radial-gradient(circle at 50% 42%,#2a2e38,#101216 70%)')+`<div class=fr style="left:0;right:0;bottom:0;height:128px;font-size:34px"></div>`+logo(88,142,166),mini:[[320,320,'instagram/foto-perfil-320.png']]},
 post('post-1-carros',g('background:#101216')+t(92,32,26,'<span class=y>11</span> cars')+t(46,304,28,'5 classes')+pl('roj',22,300,74,'Which one is yours?')+C.map(fila).join('')),
 post('post-2-limpio-enlodado',`<div class=g style="clip-path:polygon(0 0,100% 0,100% 46.5%,0 53.5%)"><img class=f src="file://${R}v-limpio.png" style="height:auto;top:-28px"></div><div class=g style="clip-path:polygon(0 53.5%,100% 46.5%,100% 100%,0 100%)"><img class=f src="file://${R}v-lodo.png" style="height:auto;top:266px"></div>`+g('background:#ffdd00;clip-path:polygon(0 52.9%,100% 45.9%,100% 47.1%,0 54.1%)')+t(74,30,24,'Start clean')+t(76,30,592,'Finish <span class=y>filthy</span>')+`<div class=logo style="font-size:38px;left:414px;top:28px"><small>Born to</small>Rally</div>`+nombre('lino',22,'right:24px;top:78px')),
 post('post-3-nieve',f('v-nieve')+g(arriba)+t(150,34,44,'Snow<br><span class=y>sticks</span>')+firma+nombre('lince')),
 post('post-4-choque',f('v-choque','filter:contrast(1.08) saturate(1.1)')+g(arriba)+t(118,34,44,'Every hit<br><span class=y>counts</span>')+pl('roj',28,38,262,'Damage changes how it drives')+firma+nombre('nopal')),
 post('post-5-salto',f('v-suecia','filter:contrast(1.04) saturate(1.2) brightness(1.16)')+g(arriba)+t(158,34,40,'Go big')+pl('roj',32,38,186,'Nearly 40 m of air')+firma+nombre('lanza')),
 post('post-6-reto-semanal',f('v-reto','filter:contrast(1.06) saturate(1.15) brightness(1.15)')+g(arriba)+pl('ama',30,38,44,'Weekly challenge')+t(78,34,98,'Same stage<br>Same car<br><span class=y>Same weather</span>')+pl('roj',28,38,306,'New one every week')+firma+nombre('rayo')),
 post('post-7-primera-persona',g('background:#101216')+t(84,32,24,'First <span class=y>person</span>')+pl('roj',24,36,104,'Every car has its own cockpit')+[['titan',0],['lino',1],['fiera',2]].map(([k,i])=>`<div style="position:absolute;left:0;top:${150+i*172}px;width:540px;height:168px;overflow:hidden"><img src="file://${R}ui/limpia-${k}.png" style="width:540px;position:absolute;top:-72px;filter:contrast(1.04) saturate(1.12) brightness(1.2)">${nombre(k,22,'right:22px;bottom:10px')}</div>`).join('')),
 ...['titan','lince','nopal','lanza','fiera','lino','rayo'].map((k,i)=>({out:`instagram/carrusel-cabinas/${i+1}.jpg`,w:W,h:H,x:2,html:foto(R+'ui/vert-'+k+'.png','filter:contrast(1.04) saturate(1.12) brightness(1.15)')+(i?'':g(arriba)+t(100,36,44,'Pick your<br><span class=y>cockpit</span>'))+nombre(k,34,'left:36px;bottom:34px')+franja})),
 car(1,'v-tierra','titan',106,'Pick your<br><span class=y>surface</span>','11 stages'),
 car(2,'v-lodo-alto','fiera',150,'Gravel','Serra das Fragas'),
 car(3,'v-nieve2','nopal',150,'Snow','Frozen Valley'),
 car(4,'v-asfalto','lince',150,'Tarmac','Col des Lacets'),
 car(5,'v-arena','lino',150,'Sand','Red Dunes'),
 car(6,'v-noche','lanza',124,'Day or<br><span class=y>night</span>','Your call','roj','filter:contrast(1.08) saturate(1.25) brightness(1.2)'),
];
