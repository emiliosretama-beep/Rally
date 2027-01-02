// Arma el sitio de la app (PWA) para emiliosretama-beep.github.io a partir de la ESTABLE, sin modificarla. No publica nada.
// Uso: node tools/pwa/construir.js [carpeta] [juego.html]   (por defecto dist-pwa e index.html)
// Con TODO=1 sale con todo ganado (medallas, copas, rivales y sus premios): es la del autor para el avión. Para Google Play, sin TODO.
// El juego va en /born-to-rally/ y no en la raíz: en esa dirección viven también otras apps (/Rea/...) y un service worker en la raíz las tocaría.
const fs=require('fs'),path=require('path'),crypto=require('crypto'),R=path.resolve(__dirname,'../..');
const out=path.resolve(process.argv[2]||R+'/dist-pwa'),J=path.resolve(process.argv[3]||R+'/index.html'),A=out+'/born-to-rally';
if(out===R||R.startsWith(out+path.sep)){console.error('NO: esa carpeta contiene el proyecto');process.exit(1);}
let s=fs.readFileSync(J,'utf8');const r=(a,b)=>{const n=s.split(a).length-1;if(n!==1){console.error('esperaba 1 y hay '+n+': '+String(a).slice(0,80));process.exit(1);}s=s.replace(a,()=>b);};
const ver=/const VERSION='([^']+)'/.exec(s)[1];
const m=/<meta name="claude:search"[^>]*>\n?/.exec(s);if(m)r(m[0],'');
if(s.includes('visor de Claude'))r('visor de Claude, navegador de Instagram','visores, navegador de Instagram');
// el enlace que acompaña a los retos es el de esta página, no el de itch.io
const ju=/const JUEGO_URL=PORTAL[^\n]*/.exec(s)[0];r(ju,"const JUEGO_URL=/^https:/.test(location.href)?location.href.split(/[?#]/)[0]:'';");
r('<meta name="theme-color" content="#0e0f12">','<meta name="theme-color" content="#0e0f12">\n<link rel="manifest" href="manifest.json">\n<link rel="apple-touch-icon" href="iconos/apple-touch-icon.png">\n<meta name="version" content="__V__">');
if(process.env.TODO==='1'){
  const st=[...new Set([...(/const PAISES=\[[\s\S]*?\];/.exec(s)[0]).matchAll(/st:\[([^\]]+)\]/g)].flatMap(m=>m[1].replace(/'/g,'').split(',')))],pa=[...(/const PAISES=\[[\s\S]*?\];/.exec(s)[0]).matchAll(/\{id:'(\w+)'/g)].map(m=>m[1]);
  if(st.length!==27||pa.length!==9){console.error('esperaba 27 tramos y 9 países',st.length,pa.length);process.exit(1);}
  // antes del juego: se guarda la partida completa encima de la que haya; al final: nada sale como «nuevo»
  r('<meta name="version" content="__V__">',`<meta name="version" content="__V__">\n<script>(function(){try{var K='tramo3d:prg:v1',P=null;try{P=JSON.parse(localStorage.getItem(K));}catch(e){}if(!P||P.v!==1)P={v:1};P.m=P.m||{};${JSON.stringify(st)}.forEach(function(i){P.m[i]=P.m[i+'~r']=3;});P.w=[1,2,3,4];P.e=${JSON.stringify(pa.filter(p=>p!=='ar'))};P.seen=P.seen||[];P.mig=1;P.eco=2;localStorage.setItem(K,JSON.stringify(P));}catch(e){}})();</script>`);
}
const fin=s.lastIndexOf('</body>');s=s.slice(0,fin)+(process.env.TODO==='1'?`<script>try{PRG.seen=[...new Set(PRG.seen.concat(prgOwned()))];prgSave();prgBadge();uiRender();}catch(e){}</script>\n`:'')+`<div id="pwaAviso" role="status" hidden style="position:fixed;left:50%;bottom:calc(12px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:2147483646;max-width:92vw;box-sizing:border-box;padding:9px 16px;border-left:4px solid #ffcc00;background:#101116f2;color:#fff;font:600 14px/1.3 system-ui,sans-serif;text-align:center;pointer-events:none"></div>
<script>
// Service worker: abre sin internet y busca versión nueva al abrir y al volver a la app (como mucho una vez por hora)
// El aviso dice cuándo quedó guardado de verdad: se mira la copia, no sólo que el service worker exista
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(async g=>{let t=Date.now();document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-t>36e5){t=Date.now();g.update().catch(()=>{});}});
 const A=document.getElementById('pwaAviso'),es=()=>typeof settings==='undefined'||settings.lang!=='en',C='born-to-rally-'+document.querySelector('meta[name=version]').content,esta=async()=>!!(await caches.has(C)&&await (await caches.open(C)).match('./')),pon=(a,b)=>{A.textContent=es()?a:b;A.hidden=false;};
 try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});}catch(e){}
 let ok=await esta();if(ok&&!navigator.onLine)return;if(!ok)pon('Guardando el juego… no cierres','Saving the game… keep it open');
 for(let i=0;!ok&&i<600;i++){await new Promise(r=>setTimeout(r,500));ok=await esta()&&!!g.active;}
 if(ok)pon('✓ Guardado: ya se puede jugar sin internet','✓ Saved: you can play offline');else pon('No se pudo guardar. Revisa tu internet y vuelve a abrir','Could not save. Check your connection and reopen');
 while(document.getElementById('era-splash'))await new Promise(r=>setTimeout(r,300)); // el logo lo tapa: los 7 s cuentan desde que se quita
 setTimeout(()=>{A.hidden=true;},7000);
}).catch(()=>{}));
</script>
`+s.slice(fin);
const sw=fs.readFileSync(R+'/pwa/sw.js','utf8'),h=crypto.createHash('sha256').update(s).update(sw);for(const f of ['manifest.json',...fs.readdirSync(R+'/pwa/iconos').map(f=>'iconos/'+f)])h.update(fs.readFileSync(R+'/pwa/'+f));
const V=ver+'-'+h.digest('hex').slice(0,8);s=s.replace('content="__V__"',`content="${V}"`);
fs.rmSync(A,{recursive:true,force:true});fs.mkdirSync(A+'/iconos',{recursive:true});fs.writeFileSync(A+'/index.html',s);fs.writeFileSync(A+'/sw.js',sw.replace("'__VERSION__'",`'${V}'`));
fs.copyFileSync(R+'/pwa/manifest.json',A+'/manifest.json');fs.cpSync(R+'/pwa/iconos',A+'/iconos',{recursive:true});fs.writeFileSync(out+'/.nojekyll','');
fs.writeFileSync(out+'/index.html','<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>Born to Rally</title>\n<meta http-equiv="refresh" content="0; url=born-to-rally/">\n<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0e0f12;font:700 20px system-ui,sans-serif}a{color:#ffcc00}</style>\n</head>\n<body><a href="born-to-rally/">Born to Rally</a></body>\n</html>\n');
// revisión: marcas, datos personales y claves que no deban ir en un repositorio público
const t=s.replace(/[A-Za-z0-9+\/=]{200,}/g,''),mal=[];for(const [n,x] of [['Claude',/claude|anthropic/i],['nombre o correo',/emilio|retama|[\w.+-]+@[\w-]+\.(com|mx|net)/i],['clave secreta',/sb_secret|service_role|eyJhbGci|AIza[\w-]{30}|ghp_|BEGIN [A-Z ]*PRIVATE/],['itch.io',/itch\.io/]])if(x.test(t))mal.push(n);
console.log(mal.length?'OJO, queda en el juego: '+mal.join(', '):'limpio: sin marcas, datos personales ni claves secretas');console.log(out,V,(fs.statSync(A+'/index.html').size/1e6).toFixed(1)+' MB');process.exit(mal.length?1:0);
