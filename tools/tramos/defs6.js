// Trazado y relieve de Petrovouni (Grecia). Los metros se cuentan desde marcas (#nombre).
// Uso: node tools/tramos/defs6.js [salida.json]  → avisa de escalones y de carreteras a menos de 34 m; SVG=ruta dibuja el mapa
const T=[
 ['#pinar'],['S',74],['A',-24,44],['S',44],['A',32,34],['S',50],['A',-40,26],['S',56],['A',24,48],['S',36],
 ['#lacets'],['A',-28,30],['S',34],['A',154,11],['S',84],['A',-14,40],['S',30],['A',-150,11],['S',84],['A',12,46],['S',30],['A',150,11],['S',88],['A',-30,28],['S',34],
 ['#balcon'],['A',50,18],['S',30],['A',-68,14.5],['S',36],['A',36,24],['S',46],
 ['#cresta'],['A',-20,60],['S',66],['A',22,54],['S',118],['A',-26,46],['S',58],
 ['#templo'],['A',96,22],['S',52],['A',-36,30],['S',46],
 ['#mina'],['A',28,34],['S',40],['A',150,11],['S',72],['A',-24,30],['S',30],['A',-154,10.5],['S',70],['A',44,20],['S',36],['A',-56,16],['S',52],
 ['#pueblo'],['A',-26,30],['S',50],['A',40,18],['S',46],['A',-18,40],['S',30],
 ['#olivar'],['S',34],['A',-24,52],['S',82],['A',32,40],['S',58],['A',-66,20],['S',58],['A',28,50],['S',112],['A',-30,42],['S',56],['A',38,34],['S',112]];
const len=L=>{let s=0;const M={};for(const q of L){if(q[0][0]==='#')M[q[0].slice(1)]=Math.round(s);else s+=q[0]==='S'?q[1]:Math.abs(q[1])*Math.PI/180*q[2];}M.fin=Math.round(s);return M;};
const M=len(T),{lacets:L,balcon:B,cresta:C,templo:P,mina:N,pueblo:V,olivar:O,fin:F}=M;
const prof=[[0,40],[80,40.5],[160,44],[250,45],[L+14,54],[L+70,59],[L+150,68],[L+250,79],[L+350,90],[L+440,100],[B,106],[B+90,115],[C-10,122],[C+70,126],[C+130,125],[C+196,131.5],[C+262,125.5],[P,127],[P+90,128],[N-10,123],[N+70,114.5],[N+160,104],[N+250,93],[N+335,84],[V-30,70],[V+70,66.5],[V+150,65],[O+70,57.5],[O+140,60],[O+220,53],[O+310,50],[O+390,45.5],[O+452,49.5],[O+520,43],[O+610,40],[F+240,37]];
const def={prof,
 crests:[[152,.7,14],[C+72,.8,14],[P+100,.7,14],[O+142,.8,14]],
 kicks:[[C+198,2.0,11],[O+455,1.5,11]],
 flat:[[0,60],[P+10,P+96],[V-4,V+196]],
 side:[[L+30,B-10,1,.22],[B-4,C-20,1,.85],[N+20,V-30,-1,.24]],
 tar:[[V+2,V+188]],town:[V+18,V+172],plaza:[V+64,V+98,1],village:[V+82,34,0,46],
 ruinas:[P+20,1],ermita:[C+262,-1],mina:[N+6,V-22],cabras:[[C+30,1],[L+300,-1]],
 parapet:[[B-6,C-14]],dryWalls:[[O+20,O+330]],terr:[[O+30,F-120]],
 turbines:[C-20,P+40,-1],
 bolos:[[L,C+60],[N,V-40]],piedras:[[L-20,V-20]],
 crowds:[[26,16,40],[L+62,30,30,12],[L+262,26,30,12],[C+216,150,90,28],[P+26,54,46,14],[N+88,34,30,12],[V+80,36,70],[O+468,60,50,16],[F-24,16,40]],
 zones:[[0,'pinar'],[L-10,'lacets'],[B-10,'gorge'],[C-10,'cresta'],[N+4,'mina'],[V-20,'town'],[O,'olivar']]};
for(let i=1;i<prof.length;i++){const d=prof[i][0]-prof[i-1][0],g=(prof[i][1]-prof[i-1][1])/d;if(d<25||Math.abs(g)>.13)console.log('OJO perfil',JSON.stringify(prof[i-1]),JSON.stringify(prof[i]),(g*100).toFixed(0)+'%');}
const js=o=>JSON.stringify(o).replace(/"([a-zA-Z_]\w*)":/g,'$1:').replace(/"/g,"'");
const lay='[\n'+T.map(q=>q[0][0]==='#'?' // '+q[0].slice(1)+'\n ':JSON.stringify(q).replace(/"/g,"'")+',').join('').replace(/\n \/\//g,'\n //').replace(/,( \/\/)/g,',\n$1')+'\n]';
const out=process.argv[2]||require('path').join(require('os').tmpdir(),'defs6.json');require('fs').writeFileSync(out,JSON.stringify({lay,def:Object.entries(def).map(([k,v])=>k+':'+js(v)).join(',\n  '),M}));
console.log(JSON.stringify(M),'desnivel',Math.max(...prof.map(p=>p[1]))-Math.min(...prof.map(p=>p[1])));
let x=0,y=0,h=0;const Q=[[0,0,0]];for(const q of [...T,['S',240]]){if(q[0][0]==='#')continue;const l=q[0]==='S'?q[1]:Math.abs(q[1])*Math.PI/180*q[2],n=Math.max(1,Math.round(l*2)),d=q[0]==='S'?0:q[1]*Math.PI/180/n;for(let i=0;i<n;i++){h+=d;x+=Math.cos(h)*l/n;y+=Math.sin(h)*l/n;Q.push([x,y,Q[Q.length-1][2]+l/n]);}}
const R=[];for(let i=0;i<Q.length;i+=6)for(let j=i+160;j<Q.length;j+=6){const D=Math.hypot(Q[i][0]-Q[j][0],Q[i][1]-Q[j][1]);if(D<34)R.push([D,Q[i][2],Q[j][2]]);}R.sort((p,q)=>p[0]-q[0]);
console.log('giro neto',(h*57.3).toFixed(0)+'°','cerca:',R.filter((c,i)=>!i||Math.abs(c[1]-R[0][1])>60).slice(0,8).map(c=>c[0].toFixed(0)+'m '+Math.round(c[1])+'/'+Math.round(c[2])).join(' · ')||'nada');
if(process.env.SVG){const W=900,xs=Q.map(q=>q[0]),ys=Q.map(q=>q[1]),x0=Math.min(...xs)-20,y0=Math.min(...ys)-20,k=W/Math.max(Math.max(...xs)-x0+20,Math.max(...ys)-y0+20);
 require('fs').writeFileSync(process.env.SVG,`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${W}"><rect width="100%" height="100%" fill="#eef"/><polyline points="${Q.map(q=>((q[0]-x0)*k).toFixed(1)+','+((q[1]-y0)*k).toFixed(1)).join(' ')}" fill="none" stroke="#333" stroke-width="5"/>${Object.entries(M).map(([n,s])=>{const q=Q.find(z=>z[2]>=s)||Q[Q.length-1];return `<circle cx="${(q[0]-x0)*k}" cy="${(q[1]-y0)*k}" r="6" fill="#e10600"/><text x="${(q[0]-x0)*k+8}" y="${(q[1]-y0)*k}" font-size="20">${n}</text>`;}).join('')}</svg>`);}
