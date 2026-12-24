// Monta logo, placas y textos sobre las fotos. Uso: node componer.js piezas.js [filtro]
// Cada pieza: {out,w,h,x (escala),html,tipo:'png'|'jpeg',mini:[w,h,archivo]}
const path=require('path'),fs=require('fs'),{execFileSync}=require('child_process');const {chromium}=require('playwright');
const D=__dirname,B=path.resolve(D,'..');
const css=`${[500,600,700,800,900].map(w=>`@font-face{font-family:Saira;font-weight:${w};src:url(file://${D}/fuentes/saira-${w}.woff2)}`).join('')}
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Saira;color:#fff;overflow:hidden;background:#101216}.p{position:absolute;inset:0;overflow:hidden}
.f{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:contrast(1.07) saturate(1.13)}
.logo{position:absolute;font-weight:900;text-transform:uppercase;line-height:.8;transform:skewX(-12deg);transform-origin:left bottom;filter:drop-shadow(0 .028em 0 rgba(8,9,12,.85)) drop-shadow(0 .05em .09em rgba(0,0,0,.45));white-space:nowrap}
.logo small{display:table;font-size:.26em;font-weight:800;background:#d9000d;padding:.12em .45em .04em;margin:0 0 .16em;line-height:1}
.t{position:absolute;font-weight:900;text-transform:uppercase;line-height:.84;transform:skewX(-10deg);transform-origin:left bottom;filter:drop-shadow(0 .035em 0 rgba(8,9,12,.9)) drop-shadow(0 .05em .1em rgba(0,0,0,.45));white-space:nowrap}
.pl{position:absolute;font-weight:900;text-transform:uppercase;line-height:1;transform:skewX(-10deg);padding:.16em .5em .08em;white-space:nowrap}.pl>*,.pl>span{display:inline-block}
.ama{background:#ffdd00;color:#101216}.roj{background:#d9000d;color:#fff}.neg{background:#101216;color:#fff}.bla{background:#fff;color:#101216}
.y{color:#ffdd00}.fr{position:absolute;background:repeating-linear-gradient(115deg,#ffdd00 0 1.1em,#101216 1.1em 2.2em)}
.g{position:absolute;inset:0}`;
exports.logo=(x,y,s,e='')=>`<div class="logo" style="left:${x}px;top:${y}px;font-size:${s}px;${e}"><small>Born to</small>Rally</div>`;
exports.foto=(f,e='')=>`<img class="f" src="file://${path.resolve(f)}" style="${e}">`;
if(require.main===module)(async()=>{let P=require(path.resolve(process.argv[2]));if(process.argv[3])P=P.filter(p=>process.argv[3].split(',').some(f=>p.out.includes(f)));
 const b=await chromium.launch();const tmp=fs.mkdtempSync(require('os').tmpdir()+'/comp');let n=0;const Q=[...P];
 await Promise.all([0,1,2].map(async()=>{while(Q.length){const p=Q.shift(),h=`${tmp}/${n++}.html`;fs.writeFileSync(h,`<!doctype html><meta charset=utf8><style>${css}</style><div class=p>${p.html}</div>`);
  const pg=await b.newPage({viewport:{width:p.w,height:p.h},deviceScaleFactor:p.x||1});await pg.goto('file://'+h);await pg.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()));});
  const mal=await pg.evaluate(()=>[...document.fonts].filter(f=>f.status==='error').length);const o=path.resolve(B,p.out);fs.mkdirSync(path.dirname(o),{recursive:true});
  await pg.screenshot({path:o,omitBackground:!!process.env.TRANSP,type:/jpe?g$/.test(o)?'jpeg':'png',...(/jpe?g$/.test(o)?{quality:93}:{})});await pg.close();
  for(const [w,hh,f] of p.mini||[])execFileSync('convert',[o,'-filter','Lanczos','-resize',`${w}x${hh}!`,...(/jpe?g$/.test(f)?['-quality','93']:[]),path.resolve(B,f)]);console.log(p.out,(fs.statSync(o).size/1e6).toFixed(2)+' MB',mal?'FUENTE MAL':'');}}));await b.close();})();
