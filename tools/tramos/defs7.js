// Los tres tramos de Portugal (29.12-C): XI = Vale do Xisto (corto), PT = Serra das Fragas (medio), CE = Monte Cerdeiro (largo).
// Siguen el ORDEN de momentos de tres tramos reales según las guías del rally (Lousã, Fafe y Amarante); las curvas y los nombres son inventados.
// Reglas: curvas enlazadas que se cierran o se abren, cada recta con un motivo y algo que recordar cada 300 m.
// Los metros se cuentan desde marcas (#nombre). ['#nombre', pendiente %] fija la pendiente a partir de ahí.
// Uso: node tools/tramos/defs7.js [salida.json]  → ritmo, cruces y perfil; SVG=ruta dibuja los mapas
const D={
XI:[
 ['#souto',7],['W',50],['A',30,36],['A',-42,26],['A',38,32],['S',18],['A',-64,19],['A',28,42],['W',30],['A',50,23],['A',-30,40],['A',-34,21],['S',20],['A',68,18],['W',32],
 ['#crista',2],['W',56],['A',22,64],['A',42,25],['S',22],['A',-58,20],['A',34,30],['S',30],
 ['#ganchos',-10],['A',-22,40],['A',158,11],['S',60],['A',-14,60],['A',-152,11],['S',64],['A',16,50],['A',150,11],['S',60],['A',-150,11],['S',62],['A',12,50],['A',142,12],['S',34],
 ['#aldeia',-3],['A',-28,38],['S',46],['A',-84,12.5],['S',38],['A',76,13],['S',34],['A',-22,44],['S',36],
 ['#ponte',1],['S',52],['A',32,42],['A',-46,27],['S',24],
 ['#meta',3],['A',58,21],['A',-26,54],['S',104]],
PT:[
 ['#bosque',3],['W',66],['A',22,62],['A',-34,44],['S',22],['A',30,52],['A',-26,72],['W',30],['A',46,34],['A',-40,40],['S',26],
 ['#vila',2],['S',52],['A',-68,16.5],['S',48],['A',26,42],['S',44],
 ['#serra',5],['W',88],['A',16,150],['A',-20,120],['W',76],['A',26,92],['A',-18,140],['W',64],['A',44,40],['W',40],
 ['#pereira',1],['S',112],['A',-24,80],['S',24],['A',50,27],['A',-60,22],['A',34,34],['S',24],
 ['#confurco',-10],['A',150,11.5],['S',58],['A',-148,11.5],['S',60],['A',18,40],['A',146,11.5],['S',54],['A',-60,22],['A',26,60],['A',28,74],['W',92],
 ['#asfalto',-1],['S',46],['A',-140,12.5],
 ['#subida',7],['W',46],['A',22,110],['A',-26,92],['W',60],['A',30,100],['A',-16,140],['W',62],
 ['#salto',3],['S',62],['#queda',-7],['S',64],['A',46,38],['S',26],['A',-30,62],['S',132]],
CE:[
 ['#floresta',2],['W',58],['A',26,80],['A',-30,64],['W',34],['A',40,46],['A',-24,92],['W',44],['A',-44,40],['A',36,56],['W',36],['A',62,26],['A',-50,34],['S',36],
 ['#fridao',-5],['A',-18,60],['A',154,11.5],['S',60],['A',-40,28],['S',26],['A',34,30],['A',-56,22],['S',24],
 ['#ponte',-2],['A',70,15.5],['S',64],['A',-76,15],['S',28],
 ['#subida',9],['A',44,30],['A',-38,34],['S',26],['A',148,12],['S',62],['A',-152,11.5],['S',60],['A',36,30],['A',-30,44],['W',36],
 ['#vila',2],['S',62],['A',-60,18],['S',50],['A',82,13.5],['S',58],['A',-20,60],['S',40],
 ['#asfalto',4],['W',90],['A',28,90],['A',-36,70],['W',72],['A',20,140],['A',34,60],['W',60],['A',-46,44],['A',30,80],['W',56],['S',30],
 ['#sapinha',6],['A',-148,12],['W',48],
 ['#crista',2],['A',24,110],['W',84],['A',-28,100],['A',22,130],['W',96],['A',-34,70],['W',60],['A',30,92],['W',40],
 ['#pedras',1],['A',52,27],['A',-38,32],['S',20],['A',-46,24],['A',64,20],['S',26],['A',-30,46],['A',42,30],['A',-56,21],['W',36],
 ['#salto',2],['S',66],['#queda2',-5],['S',66],['A',-20,110],['W',50],['A',46,38],['A',-40,44],['S',28],
 ['#descida',-11],['A',66,20],['A',-34,30],['S',34],['A',-146,11.5],['S',62],['A',20,40],['A',142,11.5],['S',58],['A',-58,20],['A',40,28],['S',34],['A',-140,11.5],['S',54],['A',30,40],
 ['#meta',-5],['W',58],['A',34,48],['A',-52,24],['S',104]]};
// ['W',m]: ondulación a fondo que no se canta: tres arcos muy abiertos ('K') que vuelven al mismo rumbo, cada vez hacia un lado
const T={};for(const k in D){let sg=1;T[k]=D[k].flatMap(q=>{if(q[0]!=='W')return [q];const R=Math.max(90,q[1]*2.2),t=Math.round(q[1]/4/R*1800/Math.PI)/10;sg=-sg;return [['K',sg*t,R],['K',-2*sg*t,R],['K',sg*t,R]].map(v=>[v[0],Math.round(v[1]*10)/10,Math.round(v[2])]);});}
const len=q=>q[0]==='S'?q[1]:Math.abs(q[1])*Math.PI/180*q[2];
const info=k=>{const L=T[k],M={},G=[];let s=0;for(const q of L){if(q[0][0]==='#'){M[q[0].slice(1)]=Math.round(s);G.push([s,q[1]/100]);}else s+=len(q);}M.fin=Math.round(s);
 // perfil: integra la pendiente de cada parte, suavizada 45 m a cada lado
 const g0=x=>{let g=G[0][1];for(const [a,b] of G)if(x>=a)g=b;return x>s?0:x<50?0:g;},g=x=>{let t=0;for(let u=-45;u<=45;u+=9)t+=g0(x+u);return t/11;};
 const P=[[0,0]];let h=0;for(let x=0;x<s+240;x+=1){h+=g(x);if((x+1)%60===0)P.push([x+1,h]);}const mn=Math.min(...P.map(p=>p[1]));return {L,M,s,prof:P.map(([x,y])=>[x,Math.round((y-mn+60)*10)/10])};};
module.exports={T,info};
if(require.main===module)for(const k in T){const {L,M,s,prof}=info(k),C=L.filter(q=>q[0][0]!=='#'),A=C.filter(q=>q[0]==='A'),R=C.filter(q=>q[0]==='S').reduce((a,q)=>a+q[1],0);
 console.log(k,JSON.stringify(M));console.log(`  recta ${(R/s*100).toFixed(0)}% | ondulado ${(C.filter(q=>q[0]==='K').reduce((a,q)=>a+len(q),0)/s*100).toFixed(0)}% | curvas/km ${(A.length/s*1000).toFixed(1)} | enlazadas ${C.filter((q,i)=>i&&q[0]==='A'&&C[i-1][0]!=='S').length}/${A.length} | horquillas ${A.filter(q=>Math.abs(q[1])>120).length} | desnivel ${(Math.max(...prof.map(p=>p[1]))-Math.min(...prof.map(p=>p[1]))).toFixed(0)} m`);
 let x=0,y=0,h=0;const Q=[[0,0,0]];for(const q of [...C,['S',240]]){const l=len(q),n=Math.max(1,Math.round(l*2)),d=q[0]==='S'?0:q[1]*Math.PI/180/n;for(let i=0;i<n;i++){h+=d;x+=Math.cos(h)*l/n;y+=Math.sin(h)*l/n;Q.push([x,y,Q[Q.length-1][2]+l/n]);}}
 const N=[];for(let i=0;i<Q.length;i+=6)for(let j=i+150;j<Q.length;j+=6){const D=Math.hypot(Q[i][0]-Q[j][0],Q[i][1]-Q[j][1]);if(D<33)N.push([D,Q[i][2],Q[j][2]]);}N.sort((p,q)=>p[0]-q[0]);
 console.log('  giro',(h*57.3).toFixed(0)+'°','cerca:',N.slice(0,900).filter((c,i,a)=>!a.slice(0,i).some(b=>Math.abs(b[1]-c[1])<60)).slice(0,9).map(c=>c[0].toFixed(0)+'m '+Math.round(c[1])+'/'+Math.round(c[2])).join(' · ')||'nada');
 if(process.env.SVG){const W=900,xs=Q.map(q=>q[0]),ys=Q.map(q=>q[1]),x0=Math.min(...xs)-20,y0=Math.min(...ys)-20,z=W/Math.max(Math.max(...xs)-x0+20,Math.max(...ys)-y0+20);
  require('fs').writeFileSync(process.env.SVG+'-'+k+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${W}"><rect width="100%" height="100%" fill="#eef"/><polyline points="${Q.map(q=>((q[0]-x0)*z).toFixed(1)+','+((q[1]-y0)*z).toFixed(1)).join(' ')}" fill="none" stroke="#333" stroke-width="5"/>${Object.entries(M).map(([n,s])=>{const q=Q.find(v=>v[2]>=s)||Q[Q.length-1];return `<circle cx="${(q[0]-x0)*z}" cy="${(q[1]-y0)*z}" r="6" fill="#e10600"/><text x="${(q[0]-x0)*z+8}" y="${(q[1]-y0)*z}" font-size="22">${n} ${s}</text>`;}).join('')}</svg>`);}}
