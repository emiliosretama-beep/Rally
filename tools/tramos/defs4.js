// Trazado y relieve de Tallsjön (Suecia), Valle helado, Serra das Fragas (Portugal) y Puerto de montaña. Los metros se cuentan desde marcas.
// Uso: node tools/tramos/defs4.js [salida.json]  → avisa de escalones en el perfil y de carreteras que pasan a menos de 34 m
const T={
SE:[['#bosque'],['S',120],['A',-22,110],['S',80],['A',28,80],['A',-32,70],['S',60],['A',24,90],['S',70],
 ['#granja'],['S',60],['A',84,14],['S',76],['A',-26,60],['S',40],['A',34,50],
 ['#cresta'],['S',190],['A',30,90],['S',60],['A',-44,50],['S',40],
 ['#bajada'],['A',48,34],['S',44],['A',-62,28],['S',40],['A',38,44],['S',30],
 ['#lago'],['S',130],['A',-20,130],['S',150],['A',26,110],['S',60],
 ['#estrecho'],['A',-70,24],['S',36],['A',56,30],['S',34],['A',-44,40],['A',40,40],['S',50],['A',-96,16],['S',50],
 ['#olas'],['S',80],['A',24,100],['S',120],['A',-28,90],['S',150],['A',22,120],['S',90],['A',-20,130],['S',150]],
NI:[['#monte'],['S',90],['A',30,60],['S',50],['A',-44,40],['S',40],['A',52,30],['A',-36,40],['S',60],
 ['#bajada'],['A',-68,24],['S',40],['A',146,12],['S',60],['A',-40,36],['S',30],['A',-150,12],['S',56],['A',44,34],['S',30],
 ['#aldea'],['S',60],['A',36,40],['S',70],['A',-84,15],['S',70],
 ['#puente'],['A',30,50],['S',90],
 ['#lago'],['S',100],['A',-26,100],['S',120],['A',30,90],['S',50],
 ['#bosque2'],['A',72,22],['S',36],['A',-58,28],['S',40],['A',44,36],['S',60],['A',-38,44],['S',30],
 ['#salto'],['S',140],['A',28,70],['S',50],
 ['#final'],['A',-60,26],['S',40],['A',50,32],['S',50],['A',-92,16],['S',60],['A',36,50],['S',90],['A',-24,80],['S',120]],
PT:[['#aldea'],['S',70],['A',-14,90],['S',60],['A',84,16],
 ['#eucaliptos'],['S',60],['A',-38,60],['S',40],['A',46,44],['S',40],['A',-58,32],['S',36],['A',30,60],['S',30],['A',-150,10.5],['S',56],['A',40,46],['S',40],
 ['#cruce'],['S',50],['A',78,15],['S',100],['A',-84,14],['S',60],
 ['#sierra'],['A',30,70],['S',60],['A',-44,44],['S',50],['A',36,60],['S',90],
 ['#pedra'],['S',190],['A',-20,90],['S',50],
 ['#pinar'],['A',52,34],['S',40],['A',-66,24],['S',36],['A',44,36],['S',30],['A',158,10.5],['S',56],['A',-48,34],['S',40],['A',34,50],['S',36],
 ['#muros'],['A',-72,20],['S',30],['A',62,24],['S',40],['A',-36,46],['S',60],['A',28,70],['S',70],['A',-24,90],['S',130]],
AS:[['#vinas'],['S',100],['A',-26,60],['S',60],['A',40,36],['S',40],['A',-56,26],['S',50],['A',34,44],['S',40],
 ['#pueblo'],['S',70],['A',-20,50],['S',40],['A',80,14],['S',50],
 ['#horquillas'],['A',-30,40],['S',40],['A',158,12],['S',84],['A',-16,60],['S',20],['A',-160,11.5],['S',52],['A',-14,60],['S',24],['A',158,12],['S',56],
 ['#garganta'],['A',-40,26],['S',34],['A',52,18],['S',30],['A',-34,30],['S',50],['A',-58,16],['S',34],['A',46,22],['S',40],
 ['#puerto'],['S',60],['A',26,60],['S',90],['A',-30,50],['S',30],
 ['#hayedo'],['A',40,50],['S',60],['A',-50,34],['A',44,36],['S',70],['A',-28,70],['S',80],['A',52,30],['S',66],['A',-140,12.5],['S',50],['A',36,44],['S',40],
 ['#prado'],['A',-34,60],['S',110],['A',24,90],['S',130],['A',-40,40],['A',36,44],['S',80],['A',-22,100],['S',130]]};
const len=L=>{let s=0;const M={};for(const q of L){if(q[0][0]==='#')M[q[0].slice(1)]=Math.round(s);else s+=q[0]==='S'?q[1]:Math.abs(q[1])*Math.PI/180*q[2];}M.fin=Math.round(s);return M;};
const S=len(T.SE),N=len(T.NI),P=len(T.PT),A=len(T.AS);
const dif={
SE:{layout:'SE_LAYOUT',M:S,prof:[[0,40],[70,41],[140,37],[215,41.5],[300,37.5],[380,42],[455,39.5],[S.granja+30,39.5],[S.granja+80,40],[S.granja+140,41],[S.granja+200,43.5],[S.cresta,46],[S.cresta+60,49.5],[S.cresta+95,51],[S.cresta+150,45.5],[S.cresta+220,41],[S.cresta+300,39],[S.bajada,37],[S.bajada+60,33],[S.bajada+130,27],[S.bajada+185,23],[S.lago+40,21.2],[S.lago+120,21],[S.lago+300,21],[S.lago+400,21.2],[S.estrecho+20,22.5],[S.estrecho+90,27],[S.estrecho+160,31.5],[S.estrecho+230,36],[S.estrecho+300,40],[S.olas+60,41],[S.olas+140,37],[S.olas+215,42],[S.olas+300,37],[S.olas+390,41.5],[S.olas+470,36],[S.olas+560,39],[S.olas+640,35],[S.fin,34],[S.fin+240,34]],
 crests:[[72,.8,14],[217,.8,14],[382,.8,14],[S.estrecho+232,.6,13],[S.olas+392,.8,14],[S.olas+562,.7,14]],flat:[[S.lago+30,S.lago+410]],kicks:[[S.cresta+97,2.2,11],[S.olas+217,1.4,10]],
 lakeIce:[S.lago+20,S.lago+410,78],ice:[[S.lago+70,S.lago+190,.35],[S.lago+270,S.lago+370,.3]],
 tablas:[S.cresta+97],village:[S.granja+70,24,0,42],farms:[[S.granja+46,-29,.1,.6],[S.granja+118,25,.4,.9],[S.estrecho+262,-26,.6,.1]],
 tunel:[[20,S.granja-30],[S.bajada-50,S.bajada+150],[S.estrecho+20,S.fin-60]],
 crowds:[[30,16,40],[S.granja+70,30,40,12],[S.cresta+112,120,70,16],[S.lago+200,24,120],[S.estrecho+262,24,30,12],[S.olas+217,30,40,14],[S.fin-36,14,40]],
 zones:[[0,'forest'],[S.granja-20,'farm'],[S.cresta-30,'jumps'],[S.bajada,'forest'],[S.lago,'lake'],[S.estrecho-10,'forest2']]},
NI:{layout:'NI_LAYOUT',M:N,prof:[[0,96],[80,96.5],[150,93],[230,94.5],[320,90],[N.bajada+30,86],[N.bajada+110,79],[N.bajada+190,72],[N.bajada+270,65],[N.bajada+330,60],[N.aldea+20,57],[N.aldea+90,55.5],[N.aldea+200,55.5],[N.puente+60,55.5],[N.lago+10,54],[N.lago+70,52.2],[N.lago+180,52],[N.lago+320,52.2],[N.bosque2+20,54],[N.bosque2+100,59],[N.bosque2+180,64],[N.bosque2+250,69],[N.salto+20,71],[N.salto+70,73.5],[N.salto+120,69.5],[N.salto+200,65],[N.final+50,66],[N.final+130,61],[N.final+200,62.5],[N.final+280,57],[N.final+370,58.5],[N.final+440,54],[N.fin,53.5],[N.fin+240,53.5]],
 crests:[[82,.7,14],[232,.7,13],[N.final+202,.7,14],[N.final+372,.7,14]],flat:[[N.aldea+60,N.lago+330]],kicks:[[N.salto+72,1.8,11]],
 river:{s:N.puente+66,w:10,depth:5,ang:.2,len:200},lakeIce:[N.lago+40,N.lago+330,66],ice:[[N.lago+80,N.lago+180,.35],[N.lago+230,N.lago+310,.3]],
 tablas:[N.salto+72],village:[N.aldea+95,30,0,46],farms:[[N.aldea+24,-22,.1,.6],[N.aldea+62,23,.5,.9],[N.aldea+128,-23,.3,.1],[N.aldea+214,24,.95,.4],[N.final+205,-28,.6,.2]],logs:[[120,330],[N.bosque2+120,N.salto]],
 tunel:[[20,N.bajada-40],[N.bosque2+20,N.salto-10],[N.final+280,N.fin-40]],
 crowds:[[30,16,40],[N.bajada+100,40,40,14],[N.aldea+100,40,80,12],[N.salto+90,60,60,18],[N.final+230,26,30,12],[N.fin-36,14,40]],
 zones:[[0,'forest'],[N.aldea-20,'farm'],[N.lago-10,'lake'],[N.bosque2-10,'forest2'],[N.salto-20,'jumps'],[N.final,'forest2']]},
PT:{layout:'PT_LAYOUT',M:P,prof:[[0,100],[150,101],[P.eucaliptos+40,104],[P.eucaliptos+130,112],[P.eucaliptos+220,120],[P.eucaliptos+310,129],[P.eucaliptos+400,138],[P.eucaliptos+475,146],[P.cruce+40,149],[P.cruce+90,151],[P.cruce+170,152],[P.cruce+225,154],[P.sierra+50,158],[P.sierra+130,155],[P.sierra+210,160],[P.sierra+290,160.5],[P.pedra+60,162],[P.pedra+102,164],[P.pedra+150,158.5],[P.pedra+220,152],[P.pinar+10,147],[P.pinar+80,138],[P.pinar+160,130],[P.pinar+240,121],[P.pinar+320,113],[P.pinar+400,106],[P.muros+40,103],[P.muros+120,102],[P.muros+190,104.5],[P.muros+270,100],[P.muros+350,101],[P.fin,98],[P.fin+240,98]],
 crests:[[P.sierra+52,.9,15],[P.sierra+212,.8,14],[P.muros+192,.9,15]],flat:[[0,160],[P.cruce+60,P.cruce+180]],kicks:[[P.pedra+104,2.2,11]],
 side:[[P.eucaliptos+20,P.eucaliptos+300,1,.34],[P.eucaliptos+400,P.cruce+20,-1,.2],[P.sierra+20,P.pedra-10,-1,.14],[P.pedra+50,P.pedra+190,-1,.3],[P.pinar+20,P.pinar+360,-1,.3]],tar:[[P.cruce+54,P.cruce+186]],armco:[[P.cruce+60,P.cruce+180]],
 village:[78,24,0,50],town:[-12,150],plaza:[60,96,-1],dryWalls:[[P.muros+20,P.fin-60]],turbines:[P.sierra,P.pedra+180,-1],
 tojo:[[P.eucaliptos+20,P.cruce+30],[P.cruce+190,P.pinar+60],[P.muros,P.muros+120]],bolos:[[P.cruce+180,P.pinar+20],[P.muros,P.fin-80]],
 crowds:[[20,18,40],[78,10,30],[P.eucaliptos+350,30,30,12],[P.cruce+120,60,80,14],[P.pedra+118,170,100,34,.82],[P.pinar+250,34,40,12],[P.fin-20,14,40]],
 zones:[[0,'town'],[160,'euca'],[P.cruce-20,'moor'],[P.pinar-10,'pinhal'],[P.muros-10,'campo']]},
AS:{layout:'AS_LAYOUT',M:A,prof:[[0,60],[80,60.5],[160,64],[240,69],[320,73],[A.pueblo,76.5],[A.pueblo+70,78],[A.pueblo+150,79.5],[A.horquillas+20,83],[A.horquillas+100,89],[A.horquillas+190,95.5],[A.horquillas+280,102],[A.horquillas+380,109],[A.garganta+20,113.5],[A.garganta+100,119],[A.garganta+180,124.5],[A.garganta+260,130],[A.puerto+60,134.5],[A.puerto+140,137.5],[A.puerto+220,135],[A.hayedo+60,129],[A.hayedo+150,121.5],[A.hayedo+240,115.5],[A.hayedo+320,109],[A.hayedo+400,102.5],[A.hayedo+470,97.5],[A.hayedo+540,92],[A.prado+30,88],[A.prado+84,88.5],[A.prado+150,82],[A.prado+235,82.5],[A.prado+330,84],[A.prado+410,78.5],[A.prado+500,77],[A.fin,76.5],[A.fin+240,76.5]],
 crests:[[A.puerto+142,.8,14],[A.prado+332,.7,14]],flat:[[A.pueblo-10,A.pueblo+160]],kicks:[[A.prado+86,0.9,11]],
 side:[[50,A.pueblo-30,1,.17],[A.garganta-10,A.garganta+265,1,.9],[A.hayedo+20,A.hayedo+420,-1,.24]],parapet:[[A.garganta-20,A.puerto+20]],
 village:[A.pueblo+75,30,0,46],town:[A.pueblo+4,A.pueblo+142],vinas:[[36,A.pueblo-26,1,11],[70,A.pueblo-60,-1,5],[A.prado+190,A.prado+330,-1,8]],dryWalls:[[30,A.pueblo-20],[A.horquillas-10,A.garganta]],
 tunel:[[A.hayedo+20,A.hayedo+470]],postes:1,turbines:[A.garganta+100,A.hayedo,1],
 crowds:[[30,16,40],[A.pueblo+70,24,70],[A.horquillas+90,44,40,14],[A.horquillas+300,40,40,14],[A.puerto+140,90,80,24],[A.hayedo+462,34,30,12],[A.prado+96,34,40,14],[A.fin-36,14,40]],
 zones:[[0,'vinas'],[A.pueblo-10,'village'],[A.horquillas-10,'horq'],[A.garganta-10,'gorge'],[A.puerto,'col'],[A.hayedo,'bosque'],[A.prado,'prado']]}};
const js=o=>JSON.stringify(o).replace(/"([a-zA-Z_]\w*)":/g,'$1:').replace(/"/g,"'");
const lay=L=>'[\n'+L.map(q=>q[0][0]==='#'?' // '+q[0].slice(1)+'\n ':JSON.stringify(q).replace(/"/g,"'")+',').join('').replace(/\n \/\//g,'\n //')+'\n]';
for(const k in dif){const P=dif[k].prof;for(let i=1;i<P.length;i++){const d=P[i][0]-P[i-1][0],g=(P[i][1]-P[i-1][1])/d;if(d<25||Math.abs(g)>.25)console.log('OJO',k,JSON.stringify(P[i-1]),JSON.stringify(P[i]),(g*100).toFixed(0)+'%');}}
const out={};for(const k in dif){const {layout,M,...o}=dif[k];out[k]={lay:lay(T[k]),def:Object.entries(o).map(([a,v])=>a+':'+js(v)).join(',\n  '),M};}
require('fs').writeFileSync(process.argv[2]||require('path').join(require('os').tmpdir(),'defs4.json'),JSON.stringify(out));for(const k in out)console.log(k,JSON.stringify(out[k].M));
for(const [k,L] of Object.entries(T)){let x=0,y=0,a=0;const P=[];for(const q of [...L,['S',240]]){if(q[0][0]==='#')continue;const n=Math.round(q[0]==='S'?q[1]:Math.abs(q[1])*Math.PI/180*q[2]),d=q[0]==='S'?0:q[1]*Math.PI/180/n;for(let i=0;i<n;i++){a+=d;x+=Math.cos(a);y+=Math.sin(a);P.push([x,y]);}}const C=[];for(let i=0;i<P.length;i+=4)for(let j=i+80;j<P.length;j+=4){const D=Math.hypot(P[i][0]-P[j][0],P[i][1]-P[j][1]);if(D<34)C.push([D,i,j]);}C.sort((a,b)=>a[0]-b[0]);console.log(k,'largo',P.length-240,'giro neto',(a*57.3).toFixed(0)+'°','cerca:',C.slice(0,1).concat(C.filter((c,i)=>i&&Math.abs(c[1]-C[0][1])>60).slice(0,2)).map(c=>c[0].toFixed(0)+'m '+c[1]+'/'+c[2]).join(' · '));}
