// Conecta el juego a un proyecto de Supabase y arma el zip de itch.io.
// Uso: node tools/conectar.js https://xxxx.supabase.co sb_publishable_xxxx [zip de salida]
// Sólo acepta la clave PÚBLICA: con una secreta, cualquiera que abra el juego podría cambiar la base de datos.
const fs=require('fs'),path=require('path'),cp=require('child_process'),os=require('os');const [,,u,k,z]=process.argv,mal=t=>{console.error('NO: '+t);process.exit(1);};
const url=(/^https:\/\/[a-z]{20}\.supabase\.co/.exec((u||'').trim())||[])[0];if(!url)mal('la dirección debe ser https://(20 letras).supabase.co');
const c=(k||'').trim();if(/^sb_secret_|service_role/.test(c))mal('ésa es la clave secreta; hace falta la publishable');if(!/^sb_publishable_[A-Za-z0-9_-]{20,}$/.test(c))mal('la clave debe empezar con sb_publishable_');
const F=path.join(__dirname,'..','born-to-rally-DEV.html'),s=fs.readFileSync(F,'utf8'),re=/const LB_CFG=\{url:'[^']*',key:'[^']*'\};/g;if((s.match(re)||[]).length!==1)mal('no encuentro LB_CFG');
const n=s.replace(re,()=>`const LB_CFG={url:'${url}',key:'${c}'};`);fs.writeFileSync(F,n);const d=fs.mkdtempSync(path.join(os.tmpdir(),'itch-')),out=path.resolve(z||'Born_to_Rally_itch.zip');fs.writeFileSync(path.join(d,'index.html'),n);if(fs.existsSync(out))fs.unlinkSync(out);cp.execFileSync('zip',['-q','-9','-j',out,path.join(d,'index.html')]);fs.rmSync(d,{recursive:true});console.log('Conectado a '+url+' · '+out);
