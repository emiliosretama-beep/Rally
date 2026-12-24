// itch.io: portada, cabecera y 8 capturas. node componer.js itch.js   (UI=carpeta de ui.js)
const {logo,foto}=require('./componer.js');const R=process.env.RAW||__dirname+'/raw/',U=process.env.UI||R+'ui/';
const cap=(n,f)=>({out:`itch/capturas/${n}.jpg`,w:1920,h:1080,html:foto(f,/ui/.test(f)?'filter:none':'')});
module.exports=[
{out:'itch/portada-1260x1000.png',w:630,h:500,x:2,html:foto(R+'A.png')+logo(38,20,234),mini:[[630,500,'itch/portada-630x500.png']]},
{out:'itch/cabecera-1920x640.jpg',w:960,h:320,x:2,html:foto(R+'banner.png')+'<div class=g style="background:linear-gradient(90deg,rgba(8,12,20,.35),transparent 55%)"></div>'+logo(48,40,196),mini:[[960,320,'itch/cabecera-960x320.jpg']]},
cap('1-salto',R+'h-salto-portugal.png'),cap('2-manejando',U+'hud-d.png'),cap('3-lodo',R+'h-lodo.png'),cap('4-nieve',R+'h-nieve.png'),
cap('5-categorias',U+'categorias.png'),cap('6-montecarlo',R+'h-montecarlo.png'),cap('7-aurora',R+'h-aurora.png'),cap('8-choque',R+'h-choque.png')];
