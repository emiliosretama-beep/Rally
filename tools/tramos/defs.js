// Trazado y relieve de Harjuvaara, Bosque de pinos y Colinas del norte. Uso: node tools/tramos/defs.js 1  → avisa de escalones en el perfil y de cruces,
// y escribe defs.json con lo que hay que pegar en STAGES y en FI_LAYOUT, BO_LAYOUT y CO_LAYOUT. Los metros se cuentan desde marcas ('#salto1')
// Convierte trazos.js en las definiciones de los tres tramos (metros absolutos a partir de marcas)
const T=require('./trazos.js');
T.BO=[['#bajada1'],['S',80],['A',-48,30],['S',24],['A',64,24],['S',30],['A',-72,19],['A',44,28],['S',38],['A',-36,40],['S',26],['#tut3'],['A',66,16],['S',26],['A',-46,26],['S',32],
 ['#subida'],['A',48,24],['S',46],['#horq1'],['A',-156,10],['S',56],['A',28,34],['S',16],['A',-34,30],['A',150,10.5],['S',62],['A',-48,26],['S',22],['A',38,34],['S',18],
 ['#cresta'],['S',70],['A',26,70],['#salto1'],['S',135],['A',-44,34],['S',30],['A',32,40],
 ['#bajada2'],['S',44],['A',66,24],['S',30],['A',-78,19],['S',26],['A',40,30],['A',-54,26],['S',36],['A',74,19],['S',30],['A',-46,32],['S',52],['A',-86,15],
 ['#aserradero'],['S',62],['#tut3r'],['A',86,13],['S',66],
 ['#puente'],['A',-34,44],['S',88],
 ['#final'],['A',60,22],['S',28],['A',-76,17],['S',30],['A',46,34],['A',-40,30],['S',30],['#horq2'],['A',118,11],['S',30],['A',-96,14],['S',36],['A',34,50],['#salto2'],['S',118],['A',-36,46],['S',40],['A',32,40],['S',28],['A',-30,36],['S',125]];
T.CO=[['#lomas'],['S',112],['A',30,60],['S',84],['A',-42,44],['S',66],['A',28,56],['S',52],
 ['#barranco'],['S',48],['A',48,36],['S',44],['A',-66,24],['S',32],['A',48,28],['S',28],['A',-36,36],['S',34],
 ['#valle'],['A',82,14],['S',84],['A',-38,42],['S',72],['A',32,48],['S',40],
 ['#cuesta'],['A',-54,28],['S',72],['A',46,34],['S',52],['A',-32,44],['S',40],
 ['#molinos'],['S',156],['A',-24,130],['S',62],['A',58,32],['S',20],['A',-38,36],
 ['#tornillo'],['S',50],['A',-140,12],['S',56],['A',68,22],['S',34],['A',-56,25],['S',40],['A',42,32],['S',46],
 ['#rusa'],['S',122],['A',26,70],['#ola2'],['S',138],['A',-36,54],['#ola3'],['S',164],['A',24,80],['S',62],['A',-30,56],['S',140]];
const len=L=>{let s=0;const M={};for(const q of L){if(q[0][0]==='#')M[q[0].slice(1)]=Math.round(s);else s+=q[0]==='S'?q[1]:Math.abs(q[1])*Math.PI/180*q[2];}M.fin=Math.round(s);return M;};
const F=len(T.FI),B=len(T.BO),C=len(T.CO);
const dif={
FI:{layout:'FI_LAYOUT',M:F,prof:[[0,138],[60,139.5],[130,133.5],[200,137.8],[262,132],[332,134],[384,137],[448,131],[512,135],[F.casa+20,136],[F.casa+110,135],[F.casa+190,137.4],[F.casa+234,138],[F.casa+302,124.5],[F.lago,119],[F.lago+60,113],[F.lago+120,107.5],[F.lago+190,105.6],[F.lago+300,105],[F.lago+400,105.6],[F.lago+450,107.5],[F.lago+505,112],[F.granja,115.5],[F.granja+70,120],[F.granja+130,121.5],[F.campo,126.5],[F.campo+48,130],[F.campo+88,131],[F.campo+158,121],[F.campo+235,117],[F.campo+330,115.5],[F.estrecho-10,118.5],[F.estrecho+45,123.5],[F.estrecho+105,118],[F.estrecho+175,125],[F.estrecho+245,120],[F.estrecho+315,128],[F.estrecho+385,125],[F.olas,131],[F.olas+70,125.5],[F.olas+150,133.5],[F.olas+232,125],[F.olas+325,131.5],[F.olas+410,120.5],[F.olas+480,119.5],[F.olas+552,124],[F.olas+632,113],[F.olas+690,114],[F.olas+770,109],[F.fin,108],[F.fin+240,108]],
 crests:[[182,.6,15],[514,.7,14],[F.estrecho+45,.7,13],[F.estrecho+175,.8,13],[F.estrecho+315,.8,13],[F.olas+150,.8,15],[F.olas+690,.7,14]],
 kicks:[[388,.9,11],[F.casa+237,1.75,12],[F.campo+92,1.7,12],[F.olas+326,1.4,10],[F.olas+555,1.2,11]],
 flat:[[F.lago+170,F.lago+410]],lakeW:[F.lago+60,F.lago+470,-1,103.4],village:[F.granja+30,30,0,40],
 farms:[[F.casa+204,-14,.35,.35],[F.granja+8,-24,.1,.8],[F.granja+72,26,.1,.6],[F.campo+40,-52,.8,.1],[F.campo+230,50,.1,.35]],bales:[[F.granja+70,F.campo+290]],
 crowds:[[30,16,40],[F.casa+226,70,60,20],[F.granja+40,40,50,14],[F.campo+100,120,90,26],[F.olas+325,40,40,14],[F.fin-36,14,40]],
 tunel:[[20,F.casa+45],[F.casa+270,F.lago+40],[F.estrecho-10,F.fin-60]],zones:[[0,'forest'],[F.lago,'lake'],[F.granja-20,'farm'],[F.campo-10,'field'],[F.estrecho-30,'forest2']]},
BO:{layout:'BO_LAYOUT',M:B,prof:[[0,106],[60,106],[125,100.5],[190,99.5],[255,93],[320,92],[385,88],[B.subida,87],[B.subida+38,90.5],[B.horq1+14,99],[B.horq1+80,108],[B.horq1+150,117],[B.cresta-40,124],[B.cresta+20,127],[B.salto1-12,126.5],[B.salto1+52,129.5],[B.salto1+110,124],[B.bajada2,118],[B.bajada2+60,110],[B.bajada2+115,107.5],[B.bajada2+180,99],[B.bajada2+240,96],[B.bajada2+300,87],[B.bajada2+350,80.5],[B.aserradero+4,73.5],[B.aserradero+40,72],[B.aserradero+110,71.5],[B.puente,71],[B.puente+60,70],[B.final-10,71],[B.final+50,75],[B.final+110,81.5],[B.horq2+10,89],[B.horq2+80,96],[B.salto2-40,97.5],[B.salto2+36,100],[B.salto2+105,91],[B.salto2+180,87],[B.salto2+260,81],[B.fin-80,79],[B.fin,78],[B.fin+240,78]],
 crests:[[62,.8,14],[190,.6,13],[B.bajada2+112,.7,13],[B.bajada2+238,.7,13]],kicks:[[B.salto1+54,2.0,11],[B.salto2+37,1.7,10]],
 flat:[[B.aserradero+20,B.puente+20]],river:{s:B.puente+72,w:9,depth:5.4,ang:.25,len:220},village:[B.aserradero+50,34,0,46],
 farms:[[B.aserradero+20,-20,.1,.6],[B.aserradero+118,24,.8,.3]],logs:[[B.aserradero-60,B.puente+10],[300,B.subida+30],[B.cresta+20,B.cresta+90]],
 tunel:[[20,B.subida-20],[B.bajada2+20,B.aserradero-40],[B.final,B.final+320]],
 crowds:[[30,16,40],[B.salto1+52,80,60,18],[B.aserradero+75,40,40,12],[B.salto2+36,36,40,14],[B.fin-36,14,40]],
 zones:[[0,'forest'],[B.subida-20,'slope'],[B.cresta-20,'moor'],[B.bajada2,'forest'],[B.aserradero-10,'farm'],[B.puente,'forest2']]},
CO:{layout:'CO_LAYOUT',M:C,prof:[[0,118],[72,119],[150,110.5],[222,119],[300,111],[372,119.5],[C.barranco,118.5],[C.barranco+60,110],[C.barranco+130,103],[C.barranco+190,95],[C.barranco+240,87],[C.valle+5,79],[C.valle+45,77],[C.valle+110,76.5],[C.valle+190,78],[C.cuesta-10,81],[C.cuesta+70,92],[C.cuesta+140,101],[C.cuesta+195,110],[C.molinos+5,119],[C.molinos+50,124],[C.molinos+92,127.5],[C.molinos+155,118],[C.molinos+230,119],[C.tornillo-10,121],[C.tornillo+60,114.5],[C.tornillo+130,106],[C.tornillo+200,98],[C.tornillo+270,90],[C.rusa-25,85.5],[C.rusa+56,93.5],[C.rusa+125,85],[C.ola2+66,93.5],[C.ola2+140,85],[C.ola3+10,88.5],[C.ola3+82,96],[C.ola3+165,87.5],[C.ola3+235,90.5],[C.ola3+320,86],[C.fin,86],[C.fin+240,86]],
 crests:[[74,.8,15],[224,.8,15],[374,.8,15],[C.barranco+128,.7,13],[C.cuesta+140,.6,13],[C.rusa+56,.8,15],[C.ola3+235,.6,14]],kicks:[[C.molinos+94,2.2,12],[C.ola2+67,1.3,11],[C.ola3+83,1.7,11]],
 flat:[[C.valle+40,C.valle+170]],village:[C.valle+72,34,0,44],farms:[[C.valle+50,-24,.3,.6],[C.valle+160,28,.6,.1],[C.lomas+150,60,.3,.1]],bales:[[C.lomas+60,C.barranco],[C.valle+30,C.cuesta]],
 muros:[[C.lomas+40,C.barranco-20,1,3.4],[C.lomas+170,C.barranco-60,-1,4.2],[C.valle+30,C.cuesta+60,-1,3.2],[C.valle+110,C.cuesta+30,1,3.6],[C.rusa+20,C.ola3-10,1,3.8]],turbines:[C.cuesta+120,C.tornillo+60,1],
 crowds:[[30,16,40],[C.valle+10,36,40,12],[C.molinos+92,120,90,26],[C.tornillo+70,30,40,12],[C.ola3+82,50,50,16],[C.fin-36,14,40]],
 zones:[[0,'moor'],[C.barranco+20,'gorge'],[C.valle-10,'farm'],[C.cuesta,'moor'],[C.tornillo,'gorge'],[C.rusa-20,'moor']]}};
const js=o=>JSON.stringify(o).replace(/"([a-zA-Z_]\w*)":/g,'$1:').replace(/"/g,"'");
const lay=L=>'[\n'+L.map(q=>q[0][0]==='#'?' // '+q[0].slice(1).replace(/tut3r?|horq\d|salto\d|ola\d/,'')+'\n ':JSON.stringify(q).replace(/"/g,"'")+',').join('').replace(/\n \/\//g,'\n //')+'\n]';
for(const k in dif){const P=dif[k].prof;for(let i=1;i<P.length;i++){const d=P[i][0]-P[i-1][0],g=(P[i][1]-P[i-1][1])/d;if(d<25||Math.abs(g)>.25)console.log('OJO',k,JSON.stringify(P[i-1]),JSON.stringify(P[i]),(g*100).toFixed(0)+'%');}}
const out={};for(const k in dif){const {layout,M,...o}=dif[k];out[k]={lay:lay(T[k]),def:Object.entries(o).map(([a,v])=>a+':'+js(v)).join(',\n  '),M};}
require('fs').writeFileSync(require('path').join(require('os').tmpdir(),'defs.json'),JSON.stringify(out));for(const k in out)console.log(k,JSON.stringify(out[k].M));
if(process.argv[2]){for(const [k,L] of Object.entries(T)){if(k==='FI')continue;let x=0,y=0,a=0,s=0;const P=[];for(const q of L){if(q[0][0]==='#')continue;const n=Math.round(q[0]==='S'?q[1]:Math.abs(q[1])*Math.PI/180*q[2]),d=q[0]==='S'?0:q[1]*Math.PI/180/n;for(let i=0;i<n;i++){a+=d;x+=Math.cos(a);y+=Math.sin(a);P.push([x,y]);}}let mn=1e9,at='';for(let i=0;i<P.length;i+=4)for(let j=i+80;j<P.length;j+=4){const D=Math.hypot(P[i][0]-P[j][0],P[i][1]-P[j][1]);if(D<mn){mn=D;at=i+'/'+j;}}console.log(k,'largo',P.length,'lo más cerca',mn.toFixed(0)+' m',at,'giro neto',(a*57.3).toFixed(0)+'°');}}
