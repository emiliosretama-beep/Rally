// Trazado de los dos tramos nuevos de Portugal: XI = Vale do Xisto (corto), CE = Monte Cerdeiro (largo). Los metros se cuentan desde marcas (#nombre).
// Ideas tomadas de lo que se sabe de los tramos reales (corto: bosque cerrado y técnico; largo: mezcla de caminos con horquillas y salidas rápidas);
// el recorrido y los nombres son inventados.
// Uso: node tools/tramos/defs7.js [salida.json]  → avisa de carreteras a menos de 34 m; SVG=ruta dibuja los mapas (ruta-XI.svg y ruta-CE.svg)
const T={
XI:[
 ['#pinar'],['S',72],['A',26,48],['S',44],['A',-50,28],['S',36],
 ['#ganchos'],['A',30,40],['S',30],['A',150,11],['S',74],['A',-18,46],['S',26],['A',-152,10.5],['S',72],
 ['#souto'],['A',34,36],['S',34],['A',-62,22],['S',36],['A',46,30],['S',56],['A',-28,44],['S',40],
 ['#aldeia'],['S',62],['A',-22,46],['S',54],['A',74,15],['S',62],
 ['#ponte'],['A',-20,60],['S',92],
 ['#final'],['A',-66,20],['S',40],['A',50,28],['S',58],['A',-86,14],['S',52],['A',40,40],['S',46],['A',-30,60],['S',124]],
CE:[
 ['#vila'],['S',96],['A',16,90],['S',58],['A',-68,16],['S',84],
 ['#vinhas'],['A',28,70],['S',92],['A',-38,52],['S',74],['A',24,90],['S',112],
 ['#ponte'],['A',72,18],['S',96],['A',-60,20],['S',60],
 ['#subida'],['A',-30,40],['S',46],['A',152,11.5],['S',92],['A',-16,50],['S',34],['A',-150,11.5],['S',92],['A',14,60],['S',34],['A',148,12],['S',78],
 ['#euca'],['A',-34,44],['S',52],['A',-46,34],['S',42],['A',58,26],['S',62],['A',-28,60],['S',70],
 ['#serra'],['S',118],['A',-20,120],['S',132],['A',26,100],['S',112],['A',-32,70],['S',62],
 ['#salto'],['S',176],['A',22,100],['S',62],
 ['#pedras'],['A',-76,16],['S',50],['A',42,30],['S',36],['A',-52,28],['S',44],['A',60,20],['S',50],
 ['#asfalto'],['S',134],['A',-26,90],['S',122],['A',-34,50],['S',60],
 ['#descida'],['A',-64,20],['S',40],['A',50,26],['S',36],['A',-146,12],['S',72],['A',26,40],['S',30],['A',140,12],['S',62],['A',-40,36],['S',50],
 ['#lugar'],['S',64],['A',22,60],['S',72],['A',-78,16],['S',62],
 ['#final'],['A',34,50],['S',72],['A',-26,70],['S',62],['A',58,24],['S',52],['A',-40,44],['S',152]]};
module.exports=T;
const len=L=>{let s=0;const M={};for(const q of L){if(q[0][0]==='#')M[q[0].slice(1)]=Math.round(s);else s+=q[0]==='S'?q[1]:Math.abs(q[1])*Math.PI/180*q[2];}M.fin=Math.round(s);return M;};
if(require.main===module)for(const k in T){const M=len(T[k]);console.log(k,JSON.stringify(M));
 let x=0,y=0,h=0;const Q=[[0,0,0]];for(const q of [...T[k],['S',240]]){if(q[0][0]==='#')continue;const l=q[0]==='S'?q[1]:Math.abs(q[1])*Math.PI/180*q[2],n=Math.max(1,Math.round(l*2)),d=q[0]==='S'?0:q[1]*Math.PI/180/n;for(let i=0;i<n;i++){h+=d;x+=Math.cos(h)*l/n;y+=Math.sin(h)*l/n;Q.push([x,y,Q[Q.length-1][2]+l/n]);}}
 const R=[];for(let i=0;i<Q.length;i+=6)for(let j=i+160;j<Q.length;j+=6){const D=Math.hypot(Q[i][0]-Q[j][0],Q[i][1]-Q[j][1]);if(D<36)R.push([D,Q[i][2],Q[j][2]]);}R.sort((p,q)=>p[0]-q[0]);
 console.log('  giro neto',(h*57.3).toFixed(0)+'°','cerca:',R.slice(0,400).filter((c,i,a)=>!a.slice(0,i).some(b=>Math.abs(b[1]-c[1])<60)).slice(0,8).map(c=>c[0].toFixed(0)+'m '+Math.round(c[1])+'/'+Math.round(c[2])).join(' · ')||'nada');
 if(process.env.SVG){const W=900,xs=Q.map(q=>q[0]),ys=Q.map(q=>q[1]),x0=Math.min(...xs)-20,y0=Math.min(...ys)-20,z=W/Math.max(Math.max(...xs)-x0+20,Math.max(...ys)-y0+20);
  require('fs').writeFileSync(process.env.SVG+'-'+k+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${W}"><rect width="100%" height="100%" fill="#eef"/><polyline points="${Q.map(q=>((q[0]-x0)*z).toFixed(1)+','+((q[1]-y0)*z).toFixed(1)).join(' ')}" fill="none" stroke="#333" stroke-width="5"/>${Object.entries(M).map(([n,s])=>{const q=Q.find(v=>v[2]>=s)||Q[Q.length-1];return `<circle cx="${(q[0]-x0)*z}" cy="${(q[1]-y0)*z}" r="6" fill="#e10600"/><text x="${(q[0]-x0)*z+8}" y="${(q[1]-y0)*z}" font-size="22">${n} ${s}</text>`;}).join('')}</svg>`);}}
