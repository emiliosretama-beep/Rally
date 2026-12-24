// itch.io: portada, cabecera y 8 capturas. node componer.js itch.js   (UI=carpeta de ui.js)
const {logo,foto,franjas}=require('./componer.js');const R=process.env.RAW||__dirname+'/raw/',U=process.env.UI||R+'ui/';
const cap=(n,f)=>({out:`itch/capturas/${n}.jpg`,w:1920,h:1080,html:foto(f,/ui/.test(f)?'filter:none':'')});
module.exports=[
{...require('./portadas.js')[1],out:'itch/portada-1260x1000.png',mini:[[630,500,'itch/portada-630x500.png']]},
{out:'itch/cabecera-1920x640.jpg',w:960,h:320,x:2,html:`<div class=g style="background:#ffdd00"></div>${franjas(R,['r1','r2','lince','lanza'],404,0,556,320,{k:.8,dx:-6,d:24})}<div class=g style="background:#101216;clip-path:polygon(0 0,428px 0,380px 100%,0 100%)"></div>`+logo(34,46,176),mini:[[960,320,'itch/cabecera-960x320.jpg']]},
cap('01-salto',R+'h-salto-portugal.png'),cap('02-manejando',U+'hud-d.png'),cap('03-primera-persona',U+'cabina-titan.png'),cap('04-lodo',R+'h-lodo.png'),cap('05-categorias',U+'categorias.png'),
cap('06-nieve',R+'h-nieve.png'),cap('07-montecarlo',R+'h-montecarlo.png'),cap('08-primera-persona-arena',U+'cabina-fiera.png'),cap('09-aurora',R+'h-aurora.png'),cap('10-choque',R+'h-choque.png'),cap('11-montecarlo-noche',R+'h-montecarlo-noche.png')];
