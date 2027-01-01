// PRUEBA «Vado del Tala» (Argentina, corto): ficha del tramo. Trazado VT en ../defs8.js. No está en el juego: lo mete aplica.py en el archivo de prueba.
// Desde la 31.12-C, un puente colgante, como los del Cóndor, sobre el mismo río antes del campamento (lo pidió el autor: «un puente en el primer tramo»).
// Valle verde: tierra café, árboles pegados al camino, un río que se cruza tres veces por el agua y el campamento de la afición. Sin video a bordo: curvas inventadas
const {info}=require('../defs7.js'),{emite,r5}=require('./ficha.js'),{L,M:m,prof}=info('VT'),len=q=>q[0]==='S'?q[1]:Math.abs(q[1])*Math.PI/180*q[2];
const centro=n=>{let s=0,en=false,mejor=null;for(const q of L){if(q[0][0]==='#'){en=q[0]==='#'+n;continue;}const l=len(q);if(en&&q[0]==='S'&&(!mejor||l>mejor[1]))mejor=[s+l/2,l];s+=l;}return Math.round(mejor[0]);},V=['vado1','vado2','vado3'].map(centro),PU=centro('puente');
const o={plate:'AR3',name:'Argentina 3',layout:L.filter(q=>q[0][0]!=='#'),prof,seed:30817,roadW:80,pais:'ar',sinRecord:true,noArmco:true,granito:true,sierra:true,cutK:0.8,sideH:40,density:0.75,scrub:1900,frost:undefined,
 flag:['#74acdf','#ffffff'],stone:['#8f8577','#7f7668','#9b9182','#776d60','#8a7f70'],rockC:['#8d857a','#a39a8c'],tonoP:[1.04,1.0,0.93],
 mezcla:[0.42,0.47],plumeros:-0.7,monte:[12,13],postes:true,cieloZ:[0.10,0.30,0.70],arbolado:true,arbolProb:0.62,
 // el río: cauce bajo y ancho; el camino lo cruza por el agua (tipo 2). 'vado' pinta el agua encima del camino y hace la salpicadura
 // tipo 3: puente colgante con el río ancho abajo
 quebradas:[...V.map((v,i)=>[v,17,1.25,150,[0.2,-0.18,0.12][i],2]),[PU,36,7.5,140,-0.08,3]],vado:V.map(v=>[v,12]),arco:[],
 lomos:[[30,m.vado1-10,3,2,4.5,0.4],[m.loma,m.salto,3,2,5,0.4],[m.caida+30,m.vado2,4,3,6,0.7],[m.monte,m.vado3-20,2.4,2,4.5,0.3],[m.camping,m.fin-10,5,3,6,0.8]],
 talud:[[40,120,1.4,1.8],[m.loma+30,m.loma+130,2.4,1.2],[m.monte+20,m.monte+90,1.2,2.4]],
 hileras:[[V[0]-46,V[0]-14,-1,0.55],[V[0]+14,V[0]+44,1,0.5],[m.caida-14,m.caida+50,1,0.5],[V[1]-44,V[1]-14,1,0.55],[V[1]+14,V[1]+40,-1,0.5],[V[2]-46,V[2]-14,-1,0.55],[V[2]+14,V[2]+50,1,0.6],[PU+24,PU+44,-1,0.6],[m.meta+34,m.fin-12,0,0.45]],
 side:[[m.loma+10,m.salto-10,-1,0.3],[m.monte+10,m.vado3-20,1,0.32]],
 kicks:[[m.caida-4,1.8,11]],crests:[[V[0],-1.1,17],[V[1],-1.1,17],[V[2],-1.2,18],[60,0.7,14],[m.loma+110,0.8,14],[m.monte+60,0.7,14],[m.camping+40,0.6,14]],flat:[],piedras:[[14,m.fin-20]],bolos:[[30,m.vado1-20],[m.loma,m.salto],[m.monte,m.vado3-20]],
 cabras:[],village:[m.camping+40,260,0,30],arboleda:[[26,m.fin-30]],
 crowds:[[24,26,50,10],[PU-32,30,30,12,0.9],[V[0]+34,30,40,14,0.9],[V[1]-34,30,40,14,0.9],[m.caida+16,36,70,16,0.8],[V[2]+40,46,60,18,0.8],[m.camping+70,50,90,22,0.5],[m.meta+70,56,110,16]].map(c=>[Math.round(c[0]),...c.slice(1)]).sort((a,b)=>a[0]-b[0]),
 zones:[[0,'cresta']],thumb:'linear-gradient(90deg,#3f7fc4 0 26%,#4f6b32 44%,#7a9a6a 60%,#a98d70 82%,#4f6b32)',
 col:{ground:'#6f7a3e',speck:['#66713a','#7d8748','#59652f','#8d8a56'],edge:'#8a6c50',road:'#a4866a',rut:'rgba(104,76,54,0.42)',dust:[190,164,136],mark:'rgba(84,60,44,0.34)',cut:'#927255'}};
const R=Object.fromEntries(Object.entries(o).map(([k,v])=>[k,k==='col'?v:r5(v)]));
module.exports={m,V,PU,o:R};
if(require.main===module){console.log(emite('tala',R));console.error(JSON.stringify({m,V,PU}));}
