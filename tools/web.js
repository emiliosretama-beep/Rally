// Arma la página web completa (portada + juego en jugar/) en una carpeta lista para subir a cualquier hosting.
// Uso: node tools/web.js [carpeta] [juego.html]     (por defecto dist-web y el DEV). No publica nada.
const fs=require('fs'),path=require('path'),R=path.resolve(__dirname,'..');
const out=path.resolve(process.argv[2]||R+'/dist-web'),juego=path.resolve(process.argv[3]||R+'/born-to-rally-DEV.html');
if(out===R||R.startsWith(out+path.sep)){console.error('NO: esa carpeta contiene el proyecto');process.exit(1);}
fs.mkdirSync(out+'/jugar',{recursive:true});fs.cpSync(R+'/web',out,{recursive:true});fs.copyFileSync(juego,out+'/jugar/index.html');
const falta=[];for(const f of ['index.html','pagina.js'])for(const m of fs.readFileSync(out+'/'+f,'utf8').matchAll(/(?:src|href|srcset|content)="((?!https?:|data:|#)[\w./-]+\.(?:webp|jpg|css|js|woff2|html))"/g))if(!fs.existsSync(out+'/'+m[1]))falta.push(m[1]);
console.log(falta.length?'FALTAN '+falta.join():'Página lista en '+out);process.exit(falta.length?1:0);
