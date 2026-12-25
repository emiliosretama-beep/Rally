// Versión para un portal de juegos: sin enlaces hacia fuera ni botón propio de pantalla completa. Uso: node tools/portal.js crazygames [carpeta]
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');const N=process.argv[2]||'crazygames';if(!/^[a-z]+$/.test(N)){console.error('nombre de portal en minúsculas');process.exit(1);}
const out=path.resolve(process.argv[3]||path.join(__dirname,'../dist-'+N)),s=fs.readFileSync(path.join(__dirname,'../born-to-rally-DEV.html'),'utf8'),a="const PORTAL='';";if(s.split(a).length!==2){console.error('no encuentro PORTAL');process.exit(1);}
fs.mkdirSync(out,{recursive:true});fs.writeFileSync(out+'/index.html',s.replace(a,"const PORTAL='"+N+"';"));const zip=out+'/Born_to_Rally_'+N+'.zip';fs.rmSync(zip,{force:true});execFileSync('zip',['-q','-9','-j',zip,out+'/index.html']);
console.log(out,(fs.statSync(out+'/index.html').size/1e6).toFixed(1)+' MB, zip '+(fs.statSync(zip).size/1e6).toFixed(1)+' MB');
