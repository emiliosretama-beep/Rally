// Trazados nuevos. Cada bloque lleva su nombre para saber en qué metro empieza
module.exports={
FI:[
 ['#bosque'],['S',110],['A',-20,120],['S',82],['A',26,115],['S',16],['A',-30,105],['S',104],['A',18,140],['S',90],
 ['#casa'],['S',150],['A',12,160],['S',172],
 ['#lago'],['A',-38,95],['S',60],['A',-34,110],['S',80],['A',-46,150],['S',70],['A',34,100],['S',40],
 ['#granja'],['S',60],['A',86,14],['S',60],['A',-24,100],['S',30],['A',30,85],
 ['#campo'],['S',208],['A',-16,150],['S',134],['A',44,84],
 ['#estrecho'],['S',30],['A',-62,30],['S',24],['A',54,34],['S',30],['A',-78,22],['S',36],['A',44,40],['A',-36,45],['S',40],['A',92,18],['S',44],['A',-50,36],
 ['#olas'],['S',90],['A',22,110],['S',130],['A',-26,100],['S',160],['A',30,80],['S',135],['A',-18,150],['S',180]],
BO:[
 ['#bajada1'],['S',90],['A',-30,60],['S',46],['A',38,50],['S',66],['A',-44,42],['S',50],
 ['#subida'],['A',58,30],['S',50],['A',-156,10],['S',62],['A',22,50],['A',150,10.5],['S',72],['A',-38,40],
 ['#cresta'],['S',84],['A',20,110],['S',140],['A',-34,60],
 ['#bajada2'],['S',64],['A',46,48],['S',74],['A',-54,38],['S',64],['A',38,60],['S',90],['A',-84,20],
 ['#aserradero'],['S',74],['A',84,14],['S',66],
 ['#puente'],['A',-30,60],['S',90],
 ['#final'],['A',48,36],['S',44],['A',-62,28],['S',54],['A',34,60],['S',120],['A',-28,90],['S',70],['A',22,110],['S',140]],
CO:[
 ['#lomas'],['S',120],['A',24,110],['S',110],['A',-32,90],['S',100],
 ['#barranco'],['S',90],['A',42,66],['S',84],['A',-58,42],['S',60],
 ['#valle'],['A',80,16],['S',96],['A',-30,80],['S',110],
 ['#cuesta'],['A',-46,50],['S',120],['A',38,70],['S',90],
 ['#molinos'],['S',160],['A',-20,140],['S',120],['A',52,58],
 ['#tornillo'],['S',80],['A',-142,12],['S',74],['A',62,34],['S',64],['A',-48,44],['S',96],
 ['#montana_rusa'],['S',120],['A',24,120],['S',115],['A',-30,100],['S',135],['A',18,160],['S',150]]};
if(require.main===module){const fs=require('fs');let out={};for(const [k,L] of Object.entries(module.exports)){let s=0,x=0,y=0,a=0;const P=[[0,0,0]],M=[];
 for(const q of L){if(q[0][0]==='#'){M.push([q[0].slice(1),Math.round(s)]);continue;}const n=q[0]==='S'?q[1]:Math.abs(q[1])*Math.PI/180*q[2],d=q[0]==='S'?0:q[1]*Math.PI/180/Math.round(n);for(let i=0;i<Math.round(n);i++){a+=d;x+=Math.cos(a);y+=Math.sin(a);P.push([x,y,++s]);}}
 let mn=1e9,at='';for(let i=0;i<P.length;i+=4)for(let j=i+90;j<P.length;j+=4){const d=Math.hypot(P[i][0]-P[j][0],P[i][1]-P[j][1]);if(d<mn){mn=d;at=i+'/'+j;}}
 const X=P.map(p=>p[0]),Y=P.map(p=>p[1]);console.log(k,Math.round(s)+' m','cerca',mn.toFixed(0)+' m en '+at,'caja',Math.round(Math.max(...X)-Math.min(...X))+'x'+Math.round(Math.max(...Y)-Math.min(...Y)),M.map(m=>m.join(':')).join(' '));out[k]={P:P.filter((_,i)=>i%6===0),M};}fs.writeFileSync(__dirname+'/tr.json',JSON.stringify(out));}
