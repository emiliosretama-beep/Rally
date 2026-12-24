const {logo,foto,franjas}=require('./componer.js');const R=process.env.RAW||__dirname+'/raw/';
const g=e=>`<div class=g style="${e}"></div>`;
const c=(n,html)=>({out:`propuestas/portada-${n}.png`,w:630,h:500,x:2,html,mini:[[630,500,`propuestas/portada-${n}-630.png`]]});
module.exports=[
c('D-varios-carros',`${g('background:#ffdd00')}${franjas(R,['r1','r2','lince','lino'],0,0,630,500,{dx:-14})}${g('background:linear-gradient(180deg,rgba(8,12,20,.5),transparent 52%)')}${logo(38,20,234)}`),
c('A-salto',foto(R+'A.png')+logo(38,20,234)),
c('B-lodo-nieve',`${foto(R+'Bt.png')}<div class=g style="clip-path:polygon(58% 0,100% 0,100% 100%,42% 100%)">${foto(R+'Bn.png','transform:translate(-.3%,0) scale(1.012)')}</div>
<div class=g style="background:linear-gradient(180deg,rgba(8,12,20,.62),transparent 48%)"></div><div class=g style="background:#ffdd00;clip-path:polygon(57% 0,59% 0,43% 100%,41% 100%)"></div>${logo(38,20,234)}`),
c('C-aurora',`${foto(R+'C.png','filter:contrast(1.1) saturate(1.3) brightness(1.18)')}<div class=fr style="left:0;right:0;bottom:0;height:15px;font-size:15px"></div>${logo(38,20,234)}`)];
