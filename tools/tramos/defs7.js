// Los tres tramos de Portugal (29.12-C): XI = Vale do Xisto (corto), PT = Serra das Fragas (medio), CE = Monte Cerdeiro (largo).
// Siguen el ORDEN de momentos de tres tramos reales según las guías del rally (Lousã, Fafe y Amarante); las curvas y los nombres son inventados.
// Reglas: curvas enlazadas que se cierran o se abren, cada recta con un motivo y algo que recordar cada 300 m.
// Los metros se cuentan desde marcas (#nombre). ['#nombre', pendiente %, sube y baja %] fija el relieve a partir de ahí.
// Uso: node tools/tramos/defs7.js [salida.json]  → ritmo, cruces y perfil; SVG=ruta dibuja los mapas
// AA = Aaltokangas (Finlandia, corto): orden de momentos de Ruuhimäki según la guía de DirtFish: camino estrecho y rápido, un trozo de asfalto,
// bosque otra vez y, ya en el camino principal, cinco saltos seguidos a fondo con el último encima de la meta.
const D={
AA:[
 ['#metsa',2,.7],['W',54],['A',34,46],['A',-42,34],['S',18],['A',54,25],['A',-36,44],['W',34],['A',-62,20],['A',46,30],['S',20],['A',38,38],['A',-50,23],['S',34],
 ['#kyla',1,.4],['A',82,13.5],['S',62],['K',-16,80],['S',46],['K',14,90],['S',34],['A',84,13],['S',32],
 ['#jarvi',-4,.8],['A',44,32],['A',-60,21],['W',34],['A',50,27],['A',-40,36],['S',20],['A',62,18],['A',-34,50],['W',40],['A',-48,26],['S',36],
 ['#risteys',1,.3],['A',-82,14],['S',58],
 ['#aallot',0,0],['K',-10,150],['S',62],['A',20,120],['S',58],['K',-8,160],['S',54],['A',-22,110],['S',58],['K',10,150],['S',60],['A',18,130],['S',46],
 ['#meta',0,0],['S',116]],
XI:[
 ['#souto',7],['W',50],['A',34,34],['A',-46,25],['A',42,30],['S',18],['A',-64,19],['A',32,38],['W',30],['A',50,23],['A',-34,36],['A',-34,21],['S',20],['A',68,18],['W',32],
 ['#crista',3],['W',56],['A',26,54],['A',44,24],['S',22],['A',-58,20],['A',38,28],['S',30],
 ['#ganchos',-10,.8],['K',-22,40],['A',158,11],['S',60],['K',-14,60],['A',-152,11],['S',64],['K',16,50],['A',150,11],['S',60],['A',-150,11],['S',62],['K',12,50],['A',142,12],['S',34],
 ['#aldeia',-3,.8],['A',-32,34],['S',44],['A',-84,12.5],['S',38],['A',76,13],['S',34],['K',-18,54],['S',36],
 ['#ponte',1,.8],['S',52],['A',38,36],['A',-52,25],['S',24],
 ['#meta',5],['A',58,21],['A',-32,46],['S',104]],
PT:[
 ['#bosque',3],['W',56],['A',32,48],['A',-46,33],['S',22],['A',40,38],['A',-36,50],['W',30],['A',58,27],['A',-50,31],['S',26],
 ['#vila',2,.8],['S',52],['A',-68,16.5],['S',48],['A',32,36],['S',44],
 ['#serra',5],['W',66],['A',26,84],['A',-40,52],['W',46],['A',50,40],['A',-34,68],['W',50],['A',-40,46],['A',58,31],['S',34],
 ['#pereira',1],['S',112],['A',-30,62],['S',24],['A',54,25],['A',-64,21],['A',38,31],['S',26],
 ['#confurco',-10,.8],['A',150,11.5],['S',58],['A',-148,11.5],['S',60],['K',18,40],['A',146,11.5],['S',54],['A',-60,22],['A',36,46],['K',18,90],['W',92],
 ['#asfalto',-1],['S',46],['A',-140,12.5],
 ['#subida',7],['W',44],['A',38,58],['A',-52,42],['W',40],['A',56,34],['A',-32,70],['W',52],
 ['#salto',3,.5],['S',62],['#queda',-7,.5],['S',64],['A',50,34],['S',24],['A',-36,52],['S',132]],
CE:[
 ['#floresta',2],['W',54],['A',34,54],['A',-44,38],['W',32],['A',50,33],['A',-32,66],['W',40],['A',-48,34],['A',40,46],['W',34],['A',62,25],['A',-50,32],['S',36],
 ['#fridao',-5],['K',-18,60],['A',154,11.5],['S',60],['A',-44,26],['S',26],['A',38,29],['A',-56,22],['S',24],
 ['#ponte',-2,.8],['A',70,15.5],['S',64],['A',-76,15],['S',28],
 ['#subida',9],['A',46,28],['A',-42,31],['S',26],['A',148,12],['S',62],['A',-152,11.5],['S',60],['A',42,28],['A',-36,38],['W',36],
 ['#vila',2,.8],['S',62],['A',-60,18],['S',50],['A',82,13.5],['S',58],['K',-20,60],['S',40],
 ['#asfalto',4],['W',84],['A',42,58],['A',-54,44],['W',64],['K',14,150],['A',50,42],['W',50],['A',-52,38],['A',34,64],['W',52],['S',30],
 ['#sapinha',6],['A',-148,12],['W',48],
 ['#crista',2],['A',38,64],['W',60],['A',-46,50],['A',30,84],['W',70],['A',-54,42],['W',44],['A',42,54],['W',36],
 ['#pedras',1],['A',54,26],['A',-42,30],['S',20],['A',-46,24],['A',64,20],['S',26],['A',-36,38],['A',46,28],['A',-56,21],['W',36],
 ['#salto',2,.5],['S',66],['#queda2',-5,.5],['S',66],['A',-26,84],['W',44],['A',50,34],['A',-44,38],['S',28],
 ['#descida',-11,.8],['A',66,20],['A',-38,28],['S',34],['A',-146,11.5],['S',62],['K',20,40],['A',142,11.5],['S',58],['A',-58,20],['A',44,26],['S',34],['A',-140,11.5],['S',54],['K',26,46],
 ['#meta',-5],['W',50],['A',40,42],['A',-54,24],['S',104]]};
Object.assign(D,require('./defs8.js'));const SOLO=process.env.SOLO&&process.env.SOLO.split(',');
// ['W',m]: ondulación a fondo que no se canta: tres arcos muy abiertos ('K') que vuelven al mismo rumbo, cada vez hacia un lado
const T={};for(const k in D){let sg=1;T[k]=D[k].flatMap(q=>{if(q[0]!=='W')return [q];const R=Math.max(90,q[1]*2.2),t=Math.round(q[1]/4/R*1800/Math.PI)/10;sg=-sg;return [['K',sg*t,R],['K',-2*sg*t,R],['K',sg*t,R]].map(v=>[v[0],Math.round(v[1]*10)/10,Math.round(v[2])]);});}
const len=q=>q[0]==='S'?q[1]:Math.abs(q[1])*Math.PI/180*q[2];
const info=k=>{const L=T[k],M={},G=[];let s=0;for(const q of L){if(q[0][0]==='#'){M[q[0].slice(1)]=Math.round(s);G.push([s,q[1]/100,(q[2]??4.5)/100]);}else s+=len(q);}M.fin=Math.round(s);
 // perfil: integra la pendiente de cada parte, suavizada 45 m a cada lado
 const g0=x=>{let g=G[0][1];for(const [a,b] of G)if(x>=a)g=b;return x>s?0:x<50?0:g;},g=x=>{let t=0;for(let u=-45;u<=45;u+=9)t+=g0(x+u);return t/11;};
 const P=[[0,0]];let h=0;const on=x=>{let g=G[0][2];for(const [a,,b] of G)if(x>=a)g=b;return x<60||x>s-40?0:g;},o=x=>{let t=0;for(let u=-40;u<=40;u+=10)t+=on(x+u);return t/9*(0.62*Math.sin(x/21+.7)+0.5*Math.sin(x/34+2.1));};for(let x=0;x<s+240;x+=1){h+=g(x)+o(x);if((x+1)%30===0)P.push([x+1,h]);}const mn=Math.min(...P.map(p=>p[1]));return {L,M,s,prof:P.map(([x,y])=>[x,Math.round((y-mn+60)*10)/10])};};
module.exports={T,info};
if(require.main===module)for(const k in T){if(SOLO&&!SOLO.includes(k))continue;const {L,M,s,prof}=info(k),C=L.filter(q=>q[0][0]!=='#'),A=C.filter(q=>q[0]==='A'),R=C.filter(q=>q[0]==='S').reduce((a,q)=>a+q[1],0);
 console.log(k,JSON.stringify(M));console.log(`  recta ${(R/s*100).toFixed(0)}% | ondulado ${(C.filter(q=>q[0]==='K').reduce((a,q)=>a+len(q),0)/s*100).toFixed(0)}% | curvas/km ${(A.length/s*1000).toFixed(1)} | enlazadas ${C.filter((q,i)=>i&&q[0]==='A'&&C[i-1][0]!=='S').length}/${A.length} | horquillas ${A.filter(q=>Math.abs(q[1])>120).length} | desnivel ${(Math.max(...prof.map(p=>p[1]))-Math.min(...prof.map(p=>p[1]))).toFixed(0)} m`);
 let x=0,y=0,h=0;const Q=[[0,0,0]];for(const q of [...C,['S',240]]){const l=len(q),n=Math.max(1,Math.round(l*2)),d=q[0]==='S'?0:q[1]*Math.PI/180/n;for(let i=0;i<n;i++){h+=d;x+=Math.cos(h)*l/n;y+=Math.sin(h)*l/n;Q.push([x,y,Q[Q.length-1][2]+l/n]);}}
 const N=[];for(let i=0;i<Q.length;i+=6)for(let j=i+150;j<Q.length;j+=6){const D=Math.hypot(Q[i][0]-Q[j][0],Q[i][1]-Q[j][1]);if(D<33)N.push([D,Q[i][2],Q[j][2]]);}N.sort((p,q)=>p[0]-q[0]);
 console.log('  giro',(h*57.3).toFixed(0)+'°','cerca:',N.slice(0,900).filter((c,i,a)=>!a.slice(0,i).some(b=>Math.abs(b[1]-c[1])<60)).slice(0,9).map(c=>c[0].toFixed(0)+'m '+Math.round(c[1])+'/'+Math.round(c[2])).join(' · ')||'nada');
 if(process.env.SVG){const W=900,xs=Q.map(q=>q[0]),ys=Q.map(q=>q[1]),x0=Math.min(...xs)-20,y0=Math.min(...ys)-20,z=W/Math.max(Math.max(...xs)-x0+20,Math.max(...ys)-y0+20);
  require('fs').writeFileSync(process.env.SVG+'-'+k+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${W}"><rect width="100%" height="100%" fill="#eef"/><polyline points="${Q.map(q=>((q[0]-x0)*z).toFixed(1)+','+((q[1]-y0)*z).toFixed(1)).join(' ')}" fill="none" stroke="#333" stroke-width="5"/>${Object.entries(M).map(([n,s])=>{const q=Q.find(v=>v[2]>=s)||Q[Q.length-1];return `<circle cx="${(q[0]-x0)*z}" cy="${(q[1]-y0)*z}" r="6" fill="#e10600"/><text x="${(q[0]-x0)*z+8}" y="${(q[1]-y0)*z}" font-size="22">${n} ${s}</text>`;}).join('')}</svg>`);}}
