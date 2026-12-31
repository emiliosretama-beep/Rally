// PRUEBA «Paso del Cóndor» (Argentina): ficha del tramo. Trazado EC en ../defs8.js. No está en el juego: lo mete aplica.py en un archivo aparte.
// Uso: node ficha.js → texto que se pone después de STAGES
const {T,info}=require('../defs7.js'),{L,M:m,prof}=info('EC'),r5=v=>typeof v==='number'?Math.round(v*100)/100:Array.isArray(v)?v.map(r5):v;
const len=q=>q[0]==='S'?q[1]:Math.abs(q[1])*Math.PI/180*q[2];
// centro de cada puente: la mitad de la recta larga de su parte
const centro=n=>{let s=0,en=false,mejor=null;for(const q of L){if(q[0][0]==='#'){en=q[0]==='#'+n;continue;}const l=len(q);if(en&&q[0]==='S'&&(!mejor||l>mejor[1]))mejor=[s+l/2,l];s+=l;}return Math.round(mejor[0]);};
const p1=centro('puente1'),p2=centro('puente2'),p3=centro('puente3'),z=[];{let s=0;for(const q of L){if(q[0][0]==='#')continue;const l=len(q);if(q[0]==='A'&&Math.abs(q[1])>130)z.push(Math.round(s+l/2));s+=l;}}
const o={plate:'AR1',name:'Argentina',layout:L.filter(q=>q[0][0]!=='#'),prof,seed:20311,roadW:82,pais:'ar',sinRecord:true,noArmco:true,granito:true,sierra:true,cutK:0.7,sideH:62,density:0.55,scrub:1500,frost:undefined,
 flag:['#74acdf','#ffffff'],stone:['#8d8276','#7d7368','#9a8f82','#74695f','#877c70'],rockC:['#87827a','#a09a8e'],
 // [metro del centro, ancho arriba, hondo, largo hacia cada lado, ángulo]
 quebradas:[[p1,40,19,190,0.08],[p2,38,17,170,-0.1],[p3,48,25,210,0.06]],
 arco:[m.arco+25],
 // camino hundido entre taludes [m, m, alto a la izquierda, alto a la derecha] y público en hilera arriba [m, m, lado (0: los dos), gente por metro]: sale del video a bordo
 talud:[[20,90,2.2,2.8],[112,186,3.5,3],[196,286,1.5,3.7],[m.sierra+6,480,2.2,3.7],[500,545,3.9,2.4],[560,608,0,4.2],[614,m.salto-4,3.7,3.9],[m.caida+40,920,0.9,3.3],[940,m.cornisa-12,1.7,2.7],[1165,1290,0,3.4],[1312,p1-46,1.4,3.2],[m.copina+6,m.paso-8,2.4,3.4],[m.paso+40,m.fin-10,2,2]],
 hileras:[[26,84,1,0.6],[118,182,0,0.6],[204,270,1,0.35],[m.sierra+10,440,0,0.35],[450,478,1,0.6],[618,m.salto-6,0,0.8],[m.salto+6,m.salto+44,1,0.5],[m.caida+44,914,1,0.7],[944,m.cornisa-14,1,0.6],[1170,1284,1,0.55],[1316,p1-48,1,0.5],[m.paso+44,m.fin-12,0,0.4]],
 // lomos de granito [m, m, cuántos por 100 m, radio mínimo, radio máximo, gente encima]
 lomos:[[24,110,5,4,8,0.5],[186,m.arco-10,5,5,10,0.5],[m.arco-6,m.arco+60,9,7,11,0.3],[480,560,8,5,10,0.6],[m.salto+20,m.caida+30,6,5,10,0.6],[915,945,10,6,10,0.9],[m.cornisa+20,1290,3,5,9,0.3],[p1+34,m.balcon,6,5,10,0.6],[m.balcon,m.puente2,3.4,5,10,0.2],[p2+34,p3-38,5,6,12,0.6],[p3+36,m.copina,6,5,11,0.6],[m.copina,m.paso-10,5,6,12,0.3],[m.paso,m.fin-6,10,8,13,1]],
 side:[[m.arco+50,376,1,0.4],[552,606,1,0.55],[m.caida+30,900,1,0.3],[m.cornisa+14,1290,1,0.9],[m.balcon+12,m.puente2-24,-1,0.95],[m.ganchos+8,m.puente3-30,-1,0.3],[m.copina+10,m.paso-20,1,0.3]],
 kicks:[[m.caida-6,1.9,11]],crests:[[64,0.8,14],[m.lomos+66,0.9,14],[m.sierra+76,0.9,14],[m.sierra+225,0.8,14],[935,0.9,14],[m.copina+50,0.8,14]],flat:[],piedras:[[14,m.fin-20]],bolos:[[30,m.arco-10],[m.sierra,m.salto],[m.caida+40,p1-44],[m.copina,m.paso]],
 cabras:[[m.balcon+60,1]],village:[m.arco,240,0,30],
 crowds:[[24,24,50,10],[p1-44,44,40,14],[p1+46,40,40,14],...z.map(x=>[x,50,44,16]),[p2-46,34,40,14],[p2+46,40,40,14],[m.caida+6,70,90,22,0.7],[p3-46,44,40,14],[p3+50,50,44,16],[930,44,30,10,0.2],[1145,26,30,14],[m.paso+70,80,120,18]].map(c=>[Math.round(c[0]),...c.slice(1)]).sort((a,b)=>a[0]-b[0]),
 zones:[[0,'cresta']],thumb:'linear-gradient(90deg,#1f5fb4 0 24%,#8f8a80 46%,#c9a45e 64%,#b9835a 84%,#8f8a80)',
 col:{ground:'#8f8a50',speck:['#857f48','#a0965a','#767a44','#b0a064'],edge:'#9c6a48',road:'#b07a5a',rut:'rgba(122,66,42,0.42)',dust:[204,156,122],mark:'rgba(104,54,36,0.34)',cut:'#a8714e'}};
const js=v=>v===undefined?'undefined':typeof v==='string'?"'"+v+"'":Array.isArray(v)?'['+v.map(js).join(',')+']':v&&typeof v==='object'?'{'+Object.entries(v).map(([k,x])=>k+':'+js(x)).join(',')+'}':String(v);
const R=Object.fromEntries(Object.entries(o).map(([k,v])=>[k,k==='col'?v:r5(v)]));
const emite=(id,R)=>("{const m=STAGES.find(q=>q.id==='grecia'),r={};for(const k in m)if(!/^(id|plate|name|seed|champ|thumb|sinTabla|layout|prof|agua|valle|pelado|relieve|sideH|rojas)$/.test(k)&&(typeof m[k]!=='object'||/^(roofs|shut|loose|render|stoneW)$/.test(k)))r[k]=m[k];Object.assign(r,"+js(R)+",{id:'"+id+"',nuevo:true});for(const k in r)if(r[k]===undefined)delete r[k];STAGES.push(r);}");
module.exports={m,p1,p2,p3,o:R,emite,r5};
if(require.main===module){console.log(emite('condor',R));
 console.error(JSON.stringify({m,p1,p2,p3}));}
