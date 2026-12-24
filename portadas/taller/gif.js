// Portada animada: el salto a cámara lenta con el logo quieto. node gif.js salida.gif [cuadros] [colores]
const {abre}=require('./foto.js'),fs=require('fs'),os=require('os'),{execFileSync}=require('child_process');const OUT=process.argv[2],N=+process.argv[3]||22,CO=+process.argv[4]||256;
(async()=>{const d=fs.mkdtempSync(os.tmpdir()+'/gif');const {b,p}=await abre(630,500,2);await p.evaluate(()=>va('portugal','r2',{season:'primavera'}));await p.waitForTimeout(1500);
 await p.evaluate(()=>{ensureCar();S.cd=.05;while(S.mode==='countdown'||metro()<1316)tick(FIX);});
 for(let i=0;i<N;i++){const u=await p.evaluate(([i,N])=>{const k=i/(N-1);QC={e:[4.7,2.6-.5*k,-.45],t:[.2,.1,1.92],f:.86};for(let j=0;j<5;j++)tick(FIX);S.mud=.5;S.mudC=sucioCol(S.st);render(1/600);render(1/600);return cv.toDataURL('image/png');},[i,N]);fs.writeFileSync(`${d}/f${String(i).padStart(2,'0')}.png`,Buffer.from(u.split(',')[1],'base64'));}
 await b.close();
 fs.writeFileSync(d+'/logo.js',`const {logo}=require('${__dirname}/componer.js');module.exports=[{out:'${d}/logo.png',w:630,h:500,x:1,html:'<style>html,body{background:transparent!important}</style>'+logo(38,20,234)}]`);
 execFileSync('node',[__dirname+'/componer.js',d+'/logo.js'],{env:{...process.env,TRANSP:'1'}});
 execFileSync('ffmpeg',['-v','error','-y','-framerate','12','-i',d+'/f%02d.png','-i',d+'/logo.png','-filter_complex',`[0]scale=630:500:flags=lanczos,eq=contrast=1.07:saturation=1.13[a];[a][1]overlay=0:0,split[x][y];[x]palettegen=max_colors=${CO}:stats_mode=full[p];[y][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle`,OUT]);
 console.log(OUT,(fs.statSync(OUT).size/1e6).toFixed(2)+' MB',d);})();
