// node fotos.js <dev|est> <carpeta> [ids,..] [fracs,..] [season] [extra JSON] → una foto por tramo y punto (4 navegadores a la vez)
const L=require('./lib');const [,,which,out,ids,fr,season,extra]=process.argv;
(async()=>{L.fs.mkdirSync(out,{recursive:true});const list=(ids&&ids!=='all'?ids.split(','):L.IDS),fs_=(fr||'0.02,0.45').split(',').map(Number),ex=JSON.parse(extra||'{}');
  const q=[...list];let bad=0;await Promise.all([0,1,2,3].slice(0,q.length).map(async()=>{const {b,p,errs}=await L.open(which==='est'?L.EST:L.DEV,ex.open||{});
    for(let id;id=q.shift();)for(const f of fs_)L.fs.writeFileSync(`${out}/${id}-${f}.jpg`,await L.shot(p,{id,frac:f,season,fresh:f===fs_[0],...ex}));
    if(errs.length){bad++;console.log(errs.slice(0,3));}await b.close();}));console.log('fotos',out,bad?'CON ERRORES':'sin errores');})();
