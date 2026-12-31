// PRUEBA «Paso del Cóndor» (Argentina): ficha del tramo. Trazado EC en ../defs8.js. No está en el juego: lo mete aplica.py en un archivo aparte.
// Uso: node ficha.js → texto que se pone después de STAGES
const {T,info}=require('../defs7.js'),{L,M:m,prof}=info('EC'),r5=v=>typeof v==='number'?Math.round(v*100)/100:Array.isArray(v)?v.map(r5):v;
const len=q=>q[0]==='S'?q[1]:Math.abs(q[1])*Math.PI/180*q[2];
// centro de cada puente: la mitad de la recta larga de su parte
const centro=n=>{let s=0,en=false,mejor=null;for(const q of L){if(q[0][0]==='#'){en=q[0]==='#'+n;continue;}const l=len(q);if(en&&q[0]==='S'&&(!mejor||l>mejor[1]))mejor=[s+l/2,l];s+=l;}return Math.round(mejor[0]);};
const p1=centro('puente1'),p2=centro('puente2'),p3=centro('puente3'),z=[];{let s=0;for(const q of L){if(q[0][0]==='#')continue;const l=len(q);if(q[0]==='A'&&Math.abs(q[1])>130)z.push(Math.round(s+l/2));s+=l;}}
const o={plate:'AR1',name:'Argentina',layout:L.filter(q=>q[0][0]!=='#'),prof,seed:20311,roadW:90,pais:'ar',noArmco:true,granito:true,sierra:true,cutK:0.7,sideH:62,density:0.55,scrub:1500,frost:undefined,
 flag:['#74acdf','#ffffff'],stone:['#8d8276','#7d7368','#9a8f82','#74695f','#877c70'],rockC:['#87827a','#a09a8e'],
 // [metro del centro, ancho arriba, hondo, largo hacia cada lado, ángulo]
 quebradas:[[p1,40,19,190,0.08],[p2,38,17,170,-0.1],[p3,48,25,210,0.06]],
 arco:[m.arco+30],
 // lomos de granito [m, m, cuántos por 100 m, radio mínimo, radio máximo, gente encima]
 lomos:[[20,m.lomos-10,3,5,10,0],[m.lomos,m.arco-10,8,6,13,0.35],[m.arco-6,m.arco+66,9,7,11,0.3],[m.arco+80,p1-34,4,5,10,0.3],[p1+34,m.cornisa+10,5,6,12,0.6],[m.cornisa+20,m.ganchos-10,3.4,5,9,0.1],[m.ganchos,m.puente2,5,6,12,0.6],
  [p2+32,m.salto-20,3.4,5,11,0.2],[m.salto,m.caida+60,7,6,13,0.7],[p3-90,p3-36,5,6,11,0.6],[p3+38,m.balcon+30,5,6,12,0.6],[m.balcon+30,m.copina,3.4,5,10,0.2],[m.copina,m.paso-10,5,6,12,0.3],[m.paso,m.fin-6,13,8,14,1]],
 side:[[m.lomos+20,m.arco-10,1,0.2],[m.cornisa+6,m.ganchos-30,-1,0.95],[m.ganchos+10,m.puente2-20,-1,0.3],[m.sierra+10,m.salto-20,-1,0.34],[m.balcon+14,m.copina-90,-1,0.95],[m.copina+10,m.paso-20,1,0.3]],
 kicks:[[m.caida-6,1.9,11]],crests:[[150,0.9,15],[m.lomos+70,1.0,14],[m.sierra+60,0.9,14],[m.sierra+190,0.8,14],[m.copina+110,0.8,14]],flat:[],piedras:[[14,m.fin-20]],bolos:[[30,p1-40],[m.ganchos,m.puente2-10],[m.sierra,m.salto],[m.copina,m.paso]],
 cabras:[[m.sierra+120,1]],village:[m.arco,240,0,30],
 crowds:[[24,34,50,10],[m.lomos+90,30,40,12],[p1-44,60,40,14],[p1+46,50,40,14],...z.map(x=>[x,60,44,16]),[p2+40,46,40,14],[m.caida+6,150,110,24,0.7],[p3-46,70,44,16],[p3+50,60,44,16],[m.copina+80,30,40,12],[m.paso+70,120,120,18]].map(c=>[Math.round(c[0]),...c.slice(1)]).sort((a,b)=>a[0]-b[0]),
 zones:[[0,'cresta']],thumb:'linear-gradient(90deg,#1f5fb4 0 24%,#8f8a80 46%,#c9a45e 64%,#b9835a 84%,#8f8a80)',
 col:{ground:'#a8935a',speck:['#9c8850','#b5a066','#8f7f4c','#c2ae74'],edge:'#a87f58',road:'#c4926a',rut:'rgba(132,84,54,0.42)',dust:[214,170,130],mark:'rgba(110,68,44,0.32)',cut:'#b98a62'}};
const js=v=>v===undefined?'undefined':typeof v==='string'?"'"+v+"'":Array.isArray(v)?'['+v.map(js).join(',')+']':v&&typeof v==='object'?'{'+Object.entries(v).map(([k,x])=>k+':'+js(x)).join(',')+'}':String(v);
const R=Object.fromEntries(Object.entries(o).map(([k,v])=>[k,k==='col'?v:r5(v)]));
module.exports={m,p1,p2,p3,o:R};
if(require.main===module){console.log("{const m=STAGES.find(q=>q.id==='grecia'),r={};for(const k in m)if(!/^(id|plate|name|seed|champ|thumb|sinTabla|layout|prof|agua|valle|pelado|relieve|sideH|rojas)$/.test(k)&&(typeof m[k]!=='object'||/^(roofs|shut|loose|render|stoneW)$/.test(k)))r[k]=m[k];Object.assign(r,"+js(R)+",{id:'condor',nuevo:true});for(const k in r)if(r[k]===undefined)delete r[k];STAGES.push(r);}");
 console.error(JSON.stringify({m,p1,p2,p3}));}
