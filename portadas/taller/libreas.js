// Hojas con todas las libreas. node componer.js libreas.js
const D=require('./libreas.json'),R=process.env.RAW||__dirname+'/raw/',W=1600;
const cel=(id,L,i,w,o={})=>`<div style="width:${w}px"><img src="file://${R}lib-${o.f||id}-${i}.png" style="width:${w}px;height:${w*(o.r||.5625)}px;object-fit:cover;display:block;filter:contrast(1.06) saturate(1.12)"><b style="display:block;font-size:26px;font-weight:900;line-height:1.1;margin-top:6px;text-transform:uppercase">${L[0]}</b><span style="font-size:20px;font-weight:600;color:${L[1]==='Desde el inicio'?'#ffdd00':'#c9ccd3'}">${L[1]}</span></div>`;
const tit=(t,s=64)=>`<div style="font-weight:900;font-size:${s}px;line-height:1;text-transform:uppercase;transform:skewX(-10deg);transform-origin:left bottom;margin:0 0 14px">${t}</div>`;
const fila=(c,n,o)=>{const w=(W-80-(n-1)*14)/n;return `<div style="display:flex;flex-wrap:wrap;gap:18px 14px;margin-bottom:26px">${c.L.map((L,i)=>cel(c.id,L,i,w,o)).join('')}</div>`;};
const c=id=>D.find(q=>q.id===id),hoja=(out,h,html)=>({out:`libreas/${out}.jpg`,w:W,h,html:`<div style="padding:36px 40px">${html}</div>`});
const varias=L=>L.map(id=>tit(c(id).n,44)+fila(c(id),6)).join('');
module.exports=[hoja('1-nopal-en-portada',1040,tit('Nopal R2: 5 libreas')+fila(c('r2'),3,{f:'salto',r:.72})),
hoja('2-titan',1010,tit('Titán R1: 15 libreas')+fila(c('r1'),5)),hoja('3-lince',1010,tit('Lince R1: 15 libreas')+fila(c('lince'),5)),
hoja('4-rally2-3-4',1560,varias(['r2','lanza','fiera','lino','rayo'])),hoja('5-rally-legend',1260,varias(['centella','coloso','saeta','coyote']))];
