// Trazado y relieve de Col des Lacets (Montecarlo). Los metros se cuentan desde marcas; #tun0 y #tun1 son los túneles.
// Uso: node tools/tramos/defs5.js [salida.json]  → avisa de escalones, de carreteras a menos de 34 m y de tramos bajo la montaña del túnel
const T={MC:[
 ['#pueblo'],['S',56],['A',-16,44],['S',34],['A',22,30],['S',38],['A',-58,16],['S',30],
 ['#lacets'],['A',30,30],['S',40],['A',-158,9.5],['S',70],['A',16,40],['S',30],['A',162,9],['S',76],['A',-18,34],['S',26],['A',-160,9],['S',62],['A',22,30],['S',30],['A',156,9.5],['S',60],
 ['#balcon'],['A',-34,28],['S',30],['A',52,15],['S',30],['A',-30,26],['S',40],
 ['#tun0'],['A',26,90],['#tun0f'],['S',24],['A',-62,14],['S',30],['A',40,20],['S',36],['A',-26,34],['S',58],
 ['#tun1'],['A',62,270],['#tun1f'],
 ['#col'],['S',46],['A',-34,28],['S',56],['A',20,46],['S',60],['A',72,15],['S',38],
 ['#bajada'],['A',-30,40],['S',64],['A',38,30],['A',-32,34],['S',58],['A',50,24],['S',44],['A',-150,11],['S',62],['A',26,44],['S',50],
 ['#abetos'],['A',-64,20],['S',48],['A',30,50],['S',74],['A',148,11],['S',58],['A',-30,40],['S',50],['A',36,34],['S',66],['A',-26,56],['S',56],['A',-40,54],['S',104]]};
const len=L=>{let s=0;const M={};for(const q of L){if(q[0][0]==='#')M[q[0].slice(1)]=Math.round(s*10)/10;else s+=q[0]==='S'?q[1]:Math.abs(q[1])*Math.PI/180*q[2];}M.fin=Math.round(s);return M;};
const M=len(T.MC),r=v=>Math.round(v);
const a=r(M.tun1),b=r(M.tun1f),a0=r(M.tun0),b0=r(M.tun0f);
const dif={MC:{layout:'MC_LAYOUT',M,prof:[[0,20],[90,20.4],[170,22],[214,23.5],[r(M.lacets)+50,26.4],[r(M.lacets)+150,36],[r(M.lacets)+250,47],[r(M.lacets)+350,56],[r(M.lacets)+450,65],[r(M.balcon),71],[r(M.balcon)+90,76.6],[a0-26,79],[a0,80.8],[b0,83.2],[b0+30,85],[b0+110,89],[a-34,93],[a,94.2],[b,102.7],[b+34,103.6],[r(M.col)+130,105.5],[r(M.col)+215,104],[r(M.bajada)+20,99],[r(M.bajada)+120,91],[r(M.bajada)+220,83],[r(M.bajada)+320,75],[r(M.abetos)-20,68.4],[r(M.abetos)+80,60],[r(M.abetos)+180,52],[r(M.abetos)+280,45.5],[r(M.abetos)+390,40],[r(M.abetos)+500,36.5],[M.fin-100,35],[M.fin+240,33.6]],
 crests:[[r(M.col)+118,.9,15],[r(M.bajada)+152,.8,14],[r(M.abetos)+470,.9,15]],flat:[[0,170],[a0-10,b0+10],[a-20,b+20]],
 // ladera: en el balcón la roca sube a la derecha y el barranco cae a la izquierda; en la bajada, ladera suave
 side:[[r(M.balcon)+10,a0-20,1,.9],[b0+20,a-50,1,.8],[r(M.bajada)+40,r(M.abetos)+420,1,.2]],
 // túneles: [m inicio, m fin, alto de la montaña, media anchura, alto del risco en la boca]
 tuneles:[[a0,b0,17,30,11],[a,b,62,92,17]],
 village:[40,-22,0,60],town:[-12,150],plaza:[22,58,-1],street:[-12,150],kerbs:[[-12,150]],masia:[r(M.col)+128,26],
 parapet:[[170,a-4],[b+4,r(M.bajada)+30]],dryWalls:[[150,r(M.lacets)+330]],
 crowds:[[24,22,40],[60,10,30],[r(M.lacets)+75,26,30,12],[r(M.lacets)+215,26,30,12],[a-34,30,34,9],[b+34,54,40,14],[r(M.col)+120,96,90,18],[r(M.bajada)+330,34,40,14],[r(M.abetos)+232,40,40,14],[r(M.abetos)+470,26,40],[M.fin-30,16,40]],
 // antes del túnel, hielo sólo en la sombra del balcón; al salir por la cara norte, nieve pisada y hielo
 ice:[[r(M.balcon)+66,r(M.balcon)+88,.8],[b0+52,b0+72,1],[b+66,b+92,1],[r(M.col)+200,r(M.col)+226,1],[r(M.bajada)+286,r(M.bajada)+306,.8],[r(M.abetos)+196,r(M.abetos)+214,.7]],
 snow:[[b0+92,b0+112,.6],[b+8,b+62,.9],[r(M.col)+96,r(M.col)+190,1],[r(M.bajada)+24,r(M.bajada)+92,.9],[r(M.bajada)+180,r(M.bajada)+236,.8],[r(M.abetos)+60,r(M.abetos)+120,.8],[r(M.abetos)+300,r(M.abetos)+350,.6]],
 wet:[[176,236,.9],[r(M.lacets)+300,r(M.lacets)+350,.8],[r(M.abetos)+400,r(M.abetos)+460,.7]],
 seco:[a+20,b-20],
 zones:[[0,'village'],[200,'climb'],[r(M.balcon)-10,'gorge'],[a-10,'col'],[r(M.bajada),'descent']]}};
const js=o=>JSON.stringify(o).replace(/"([a-zA-Z_]\w*)":/g,'$1:').replace(/"/g,"'");
const lay=L=>'[\n'+L.map(q=>q[0][0]==='#'?' // '+q[0].slice(1)+'\n ':JSON.stringify(q).replace(/"/g,"'")+',').join('').replace(/\n \/\//g,'\n //')+'\n]';
const P=dif.MC.prof;for(let i=1;i<P.length;i++){const d=P[i][0]-P[i-1][0],g=(P[i][1]-P[i-1][1])/d;if(d<25||Math.abs(g)>.12)console.log('OJO perfil',JSON.stringify(P[i-1]),JSON.stringify(P[i]),(g*100).toFixed(0)+'%');}
{const {layout,M:m,...o}=dif.MC;require('fs').writeFileSync(process.argv[2]||require('path').join(require('os').tmpdir(),'defs5.json'),JSON.stringify({MC:{lay:lay(T.MC),def:Object.entries(o).map(([k,v])=>k+':'+js(v)).join(',\n  '),M:m}}));}
console.log(JSON.stringify(M));
{let x=0,y=0,h=0;const Q=[[0,0,0]];for(const q of [...T.MC,['S',240]]){if(q[0][0]==='#')continue;const l=q[0]==='S'?q[1]:Math.abs(q[1])*Math.PI/180*q[2],n=Math.max(1,Math.round(l*2)),d=q[0]==='S'?0:q[1]*Math.PI/180/n;for(let i=0;i<n;i++){h+=d;x+=Math.cos(h)*l/n;y+=Math.sin(h)*l/n;Q.push([x,y,Q[Q.length-1][2]+l/n]);}}
 const C=[];for(let i=0;i<Q.length;i+=6)for(let j=i+160;j<Q.length;j+=6){const D=Math.hypot(Q[i][0]-Q[j][0],Q[i][1]-Q[j][1]);if(D<34)C.push([D,Q[i][2],Q[j][2]]);}C.sort((p,q)=>p[0]-q[0]);
 console.log('largo',M.fin,'giro neto',(h*57.3).toFixed(0)+'°','cerca:',C.filter((c,i)=>!i||Math.abs(c[1]-C[0][1])>60).slice(0,5).map(c=>c[0].toFixed(0)+'m '+r(c[1])+'/'+r(c[2])).join(' · '));
 for(const [s0,s1,,w] of dif.MC.tuneles){let mn=1e9,at='';const In=Q.filter((q,i)=>i%4===0&&q[2]>=s0&&q[2]<=s1);for(let i=0;i<Q.length;i+=4){const q=Q[i];if(q[2]>s0-1&&q[2]<s1+1)continue;let d=1e9,k=0;In.forEach((p,n)=>{const e=Math.hypot(p[0]-q[0],p[1]-q[1]);if(e<d){d=e;k=n;}});if(k===0||k===In.length-1)continue;if(d<mn){mn=d;at=r(q[2]);}}console.log('túnel',s0,s1,'otra carretera más cercana por el costado:',mn.toFixed(0)+' m en',at,mn<w?'OJO':'bien');}
 const W=900,xs=Q.map(q=>q[0]),ys=Q.map(q=>q[1]),x0=Math.min(...xs)-20,y0=Math.min(...ys)-20,k=W/Math.max(Math.max(...xs)-x0+20,Math.max(...ys)-y0+20),pt=f=>Q.filter(f).map(q=>((q[0]-x0)*k).toFixed(1)+','+((q[1]-y0)*k).toFixed(1)).join(' ');
 if(process.env.SVG)require('fs').writeFileSync(process.env.SVG,`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${W}"><rect width="100%" height="100%" fill="#eef"/><polyline points="${pt(()=>1)}" fill="none" stroke="#333" stroke-width="5"/>${dif.MC.tuneles.map(([s,e,,w])=>`<polyline points="${pt(q=>q[2]>=s&&q[2]<=e)}" fill="none" stroke="#b86" stroke-width="${w*2*k}" opacity=".4"/><polyline points="${pt(q=>q[2]>=s&&q[2]<=e)}" fill="none" stroke="#e10600" stroke-width="6"/>`).join('')}${Object.entries(M).map(([n,s])=>{const q=Q.find(z=>z[2]>=s)||Q[Q.length-1];return `<text x="${(q[0]-x0)*k}" y="${(q[1]-y0)*k}" font-size="16">${n}</text>`;}).join('')}</svg>`);}
