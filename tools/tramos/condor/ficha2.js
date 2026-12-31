// PRUEBA «Cuesta Giulio» (Argentina, largo): ficha del tramo. Trazado GC en ../defs8.js. No está en el juego: lo mete aplica.py en el archivo de prueba.
// Del video a bordo: camino de arena clara y angosto, bolas de granito con gente encima, monte bajo pegado al camino, una peña que se asoma, vado de concreto,
// ladera con el valle a la izquierda, postes de luz y llegada entre árboles de otoño y casas
const {info}=require('../defs7.js'),{emite,r5}=require('./ficha.js'),{L,M:m,prof}=info('GC'),len=q=>q[0]==='S'?q[1]:Math.abs(q[1])*Math.PI/180*q[2];
let vado=0;{let s=0,en=false;for(const q of L){if(q[0][0]==='#'){en=q[0]==='#vado';continue;}const l=len(q);if(en&&q[0]==='S')vado=Math.round(s+l/2);s+=l;}}
const o={plate:'AR2',name:'Argentina 2',layout:L.filter(q=>q[0][0]!=='#'),prof,seed:47119,roadW:78,pais:'ar',sinRecord:true,noArmco:true,granito:true,sierra:true,cutK:0.75,sideH:46,density:0.6,scrub:2300,frost:undefined,
 flag:['#74acdf','#ffffff'],stone:['#a89a86','#978a78','#b5a792','#8d8170','#a09280'],rockC:['#a3988a','#b8ab98'],tonoP:[1.2,1.13,1.03],
 mezcla:[0.24,0.27],plumeros:-0.82,monte:[14,14],bola:true,postes:true,cieloZ:[0.13,0.36,0.74],
 // vado: igual que una quebrada, pero baja y con agua, y el camino pasa por una losa de concreto
 quebradas:[[vado,34,1.9,130,0.12,1]],arco:[],pena:[[m.pena+34,-1]],
 lomos:[[10,m.publico,14,1.7,4.6,0.24],[m.publico,m.monte-10,16,1.7,5,0.24],[m.monte,vado-30,7,1.5,3.8,0.12],[m.ladera+10,m.cerca,4,1.6,4,0.2],[m.cerca,m.postes,10,1.8,5,0.3],[m.postes,m.pueblo,4,1.6,3.6,0.35],[m.pueblo+90,m.meta,9,2,5,0.55],[m.meta,m.fin-6,7,2.6,5.5,0.8]],
 talud:[[m.monte+20,m.monte+150,1.4,1.1],[m.ladera+30,m.cerca-20,0,1.8],[m.cerca+16,m.cerca+120,0.6,3.4],[m.pueblo+150,m.pueblo+300,0,2.6]],
 hileras:[[44,130,-1,0.3],[190,290,0,0.24],[m.publico+12,m.publico+170,-1,0.34],[m.publico+230,m.monte-24,-1,0.24],[vado-70,vado-30,1,0.4],[m.ladera+130,m.ladera+190,1,0.4],[m.postes+170,m.postes+250,-1,0.35],[m.pueblo-50,m.pueblo+60,-1,0.35],[m.pueblo+165,m.pueblo+290,1,0.6],[m.meta+44,m.fin-12,0,0.4]],
 side:[[m.publico+20,m.monte,1,0.12],[m.monte+40,m.pena+60,1,0.3],[m.ladera+14,m.cerca-10,1,0.72],[m.cerca+14,m.postes-20,1,0.42],[m.postes+20,m.pueblo,1,0.26],[m.pueblo+140,m.meta-20,1,0.4]],
 kicks:[[m.postes-38,1.7,11]],crests:[[80,0.8,14],[m.publico+120,0.9,15],[m.monte+60,0.8,14],[m.ladera+90,0.9,14],[m.cerca+40,0.9,14],[m.postes+110,0.9,15],[m.pueblo+60,0.7,14]],flat:[],piedras:[[14,m.fin-20]],bolos:[[30,m.monte],[m.monte,vado-40],[m.ladera,m.pueblo]],
 cabras:[[m.ladera+150,1]],village:[m.pueblo+60,260,0,30],arboleda:[[m.pueblo-30,m.meta+20]],casasAr:[m.pueblo+40,m.meta-10],
 crowds:[[26,24,50,10],[m.publico+90,24,120,12,0.25],[m.publico+250,18,60,12,0.3],[vado+40,24,30,12],[m.ladera+160,16,40,10,0.9],[m.cerca+50,20,40,12,0.2],[m.postes+210,30,70,14,0.2],[m.pueblo+230,40,90,14,0.85],[m.meta+70,60,110,16]].map(c=>[Math.round(c[0]),...c.slice(1)]).sort((a,b)=>a[0]-b[0]),
 zones:[[0,'cresta']],thumb:'linear-gradient(90deg,#3f7fc4 0 26%,#a89a86 46%,#5f6b3a 62%,#dcc7a8 82%,#a89a86)',
 col:{ground:'#8a8552',speck:['#7f7a48','#a0966a','#6b7142','#b3a67c'],edge:'#b89f7c',road:'#d3c5ae',rut:'rgba(158,134,104,0.32)',dust:[230,216,192],mark:'rgba(126,104,80,0.26)',cut:'#b49b78'}};
const R=Object.fromEntries(Object.entries(o).map(([k,v])=>[k,k==='col'?v:r5(v)]));
module.exports={m,vado,o:R};
if(require.main===module){console.log(emite('giulio',R));console.error(JSON.stringify({m,vado}));}
