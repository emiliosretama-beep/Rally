// Portada animada: el salto a cámara lenta con el logo quieto. node gif.js salida.gif [cuadros] [colores]
const {abre}=require('./foto.js'),fs=require('fs'),os=require('os'),{execFileSync}=require('child_process');const OUT=process.argv[2],N=+process.argv[3]||30,CO=+process.argv[4]||256;
(async()=>{const d=fs.mkdtempSync(os.tmpdir()+'/gif');const {b,p}=await abre(630,500,2);
 // el mismo salto, un carro distinto cada pocos cuadros
 const L=['r2','lanza','lince','r1','lino','fiera'],C=Math.round(N/L.length);let n=0;
 for(const [q,k] of L.entries()){await p.evaluate(k=>{if(k==='r2'){for(const L of libLista(k))delete L.need;settings.libs={r2:2};}va('portugal',k,{season:'primavera'});},k);await p.waitForTimeout(1300);await p.evaluate(m=>{ensureCar();S.cd=.05;while(S.mode==='countdown'||metro()<m)tick(FIX);},1318+q*2);
  for(let i=0;i<C;i++,n++){const u=await p.evaluate(k=>{QC={e:[4.7,2.6-.4*k,-.45],t:[.2,.1,1.92],f:.86};for(let j=0;j<4;j++)tick(FIX);S.mud=.4;S.mudC=sucioCol(S.st);render(1/600);render(1/600);return cv.toDataURL('image/png');},n/N);fs.writeFileSync(`${d}/f${String(n).padStart(2,'0')}.png`,Buffer.from(u.split(',')[1],'base64'));}}
 await b.close();
 fs.writeFileSync(d+'/logo.js',`const {logo}=require('${__dirname}/componer.js');module.exports=[{out:'${d}/logo.png',w:630,h:500,x:1,html:'<style>html,body{background:transparent!important}</style>'+logo(38,20,234)}]`);
 execFileSync('node',[__dirname+'/componer.js',d+'/logo.js'],{env:{...process.env,TRANSP:'1'}});
 execFileSync('ffmpeg',['-v','error','-y','-framerate','10','-i',d+'/f%02d.png','-i',d+'/logo.png','-filter_complex',`[0]scale=630:500:flags=lanczos,eq=contrast=1.07:saturation=1.13[a];[a][1]overlay=0:0,split[x][y];[x]palettegen=max_colors=${CO}:stats_mode=full[p];[y][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle`,OUT]);
 console.log(OUT,(fs.statSync(OUT).size/1e6).toFixed(2)+' MB',d);})();
