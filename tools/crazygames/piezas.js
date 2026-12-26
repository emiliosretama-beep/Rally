// Portadas para CrazyGames. El taller (foto.js, componer.js, fuentes) está en la rama claude/rally-portadas, carpeta portadas/taller.
// 1) GAME=born-to-rally-DEV.html node $TALLER/foto.js tools/crazygames/fotos.json /tmp/raw 2 2   2) TALLER=... node $TALLER/componer.js tools/crazygames/piezas.js
const {logo,foto}=require(process.env.TALLER+'/componer.js');const R=(process.env.RAW||'/tmp/raw')+'/',O=__dirname+'/';
const so='<div class=g style="background:linear-gradient(180deg,rgba(8,20,36,.34),transparent 46%)"></div>';
module.exports=[{out:O+'landscape-1920x1080.png',w:960,h:540,x:2,html:foto(R+'L-a'+'.png')+so+logo(44,34,168)},
{out:O+'portrait-800x1200.png',w:400,h:600,x:2,html:foto(R+'P-a.png')+so+logo(34,34,146)},
{out:O+'square-800x800.png',w:400,h:400,x:2,html:foto(R+'S-a.png')+so+logo(26,20,118)}];
