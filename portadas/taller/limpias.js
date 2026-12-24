// Fotos sin texto. node componer.js limpias.js
const {foto}=require('./componer.js'),fs=require('fs');const R=process.env.RAW||__dirname+'/raw/',U=process.env.UI||R+'ui/';
const a=(d,w,h,L)=>L.map(n=>({out:`fotos/${d}/${({'c-r1':'titan','c-r2':'nopal'})[n]||n.slice(2)}.jpg`,w,h,html:foto(R+n+'.png')}));const L=fs.existsSync(R)?fs.readdirSync(R).filter(f=>/^[hvc]-.*png$/.test(f)).map(f=>f.slice(0,-4)):[];
module.exports=[...a('horizontales',1920,1080,L.filter(n=>n[0]==='h')),...a('verticales',1080,1350,L.filter(n=>n[0]==='v'&&!['v-limpio','v-lodo'].includes(n))),...a('carros',1440,810,L.filter(n=>n[0]==='c')),
 {out:'fotos/verticales/salto-9x16.jpg',w:1080,h:1920,html:foto(R+'reel.png')},...['garaje','reto','tramo','campeonato','hud-a','hud-c','hud-e'].map(n=>({out:`fotos/menus-y-juego/${n}.jpg`,w:1920,h:1080,html:foto(U+n+'.png','filter:none')}))];
