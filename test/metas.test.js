// Las metas de los premios: repartidas en todas las medallas, alcanzables y sin quitarle a nadie lo que ya ganó.  GAME=archivo node test/metas.test.js   (PARTE=1..5 corre sólo una, para hacerlas a la vez)
const {chromium}=require('playwright');const path=require('path');const F=path.resolve(process.env.GAME||process.argv[2]||__dirname+'/../born-to-rally-DEV.html');let bad=0;const ok=(c,t)=>{console.log((c?'  OK    ':'  FALLA ')+t);if(!c)bad++;};
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const abre=async(prg,set,vp)=>{const p=await b.newPage({viewport:vp||{width:844,height:390}});p.err=[];p.on('pageerror',e=>p.err.push(e.message));await p.route(/supabase/,r=>r.abort());
 await p.addInitScript(([prg,set])=>{if(sessionStorage.x)return;sessionStorage.x=1;localStorage.setItem('tramo3d:tutSeen','1');localStorage.setItem('tramo3d:settings',JSON.stringify(Object.assign({lang:'es',langSet:true,gfx:'baja',sound:false,libsV:3},set)));if(prg)localStorage.setItem('tramo3d:prg:v1',JSON.stringify(prg));},[prg,set||{}]);
 await p.goto('file://'+F,{timeout:90000});await p.waitForFunction(()=>typeof S!=='undefined'&&S.mode==='menu'&&!!S.W&&!!PRG.eco,null,{timeout:90000});return p;};
const va=n=>!process.env.PARTE||process.env.PARTE===String(n);let p,r;
// 1. jugador nuevo
if(va(1)){p=await abre(null);
r=await p.evaluate(()=>{const T=prgTodos(),N=T.map(L=>L.need),o={n:T.length,tot:PRG_SLOT_N,own:prgOwned().length,rep:N.map(String).filter((x,i,a)=>x[0]!=='c'&&a.indexOf(x)!==i),mal:N.filter(n=>n[0]==='p'?!prgPais(n[1]):n[0]==='c'?n[1]<1||n[1]>4:n[1]<1||n[1]>PRG_SLOT_N).map(String),hue:[...Array(48)].map((_,i)=>i+1).filter(k=>!N.some(n=>n[0]==='m'&&n[1]===k)).join(),pais:PAISES.filter(P=>!N.some(n=>n[0]==='p'&&n[1]===P.id)).map(P=>P.id),
  sin:CARS.filter(C=>!C.need&&!LIBREAS[C.id].some(L=>L.need&&L.need[0]==='m'&&L.need[1]<=14)).map(C=>C.id),libre:Object.values(LIBREAS).flat().filter(L=>!L.need).length};
 const ids=[...STAGES.map(q=>q.id),...STAGES.map(q=>q.id+'~r')],cu=[];PRG.m={};for(let i=0;i<ids.length;i++){PRG.m[ids[i]]=1;cu.push(prgOwned().length);}o.bronces=cu;for(const k of ids)PRG.m[k]=3;PRG.w=[1,2,3,4];o.todo=prgOwned().length;return o;});
ok(r.n===81&&r.libre===0&&!r.mal.length,`${r.n} premios con una meta que existe ${r.mal}`);ok(!r.rep.length,'ninguna meta de medallas repetida '+r.rep);ok(r.own===0,'un jugador nuevo empieza sin premios');
ok(!r.pais.length,'los ocho países tienen su librea '+r.pais);ok(!r.sin.length,'cada carro tiene una librea fácil (14 medallas o menos; los que se ganan, aparte) '+r.sin);ok(!r.hue,'las 48 medallas traen premio '+r.hue);
ok(r.todo===r.n,'con todo ganado se tienen todas');{let h=0,m=0;r.bronces.forEach((x,i)=>{h=i&&x===r.bronces[i-1]?h+1:0;m=Math.max(m,h);});ok(r.bronces[47]>r.bronces[23]&&r.bronces[47]<r.n&&m<=2,`sólo con bronces: ${[1,12,24,36,48].map(k=>k+' medallas→'+r.bronces[k-1]).join(', ')}; racha más larga sin premio: ${m}`);}
ok(!p.err.length,'sin errores '+p.err.slice(0,2));await p.close();
}
// 2. quien viene de la versión de itch.io, con premios ganados y uno puesto
if(va(2)){const ids=['bosque','nieve','asfalto','grecia','colinas','montecarlo','suecia','vallserena','portugal','finlandia'],V={v:1,m:{},w:[2],seen:['r1:0'],mig:1};ids.forEach((k,i)=>{V.m[k]=i<7?2:1;});
p=await abre(V,{libs:{lince:2},car:0});
r=await p.evaluate(()=>{const c=prgCount(),an=[];for(const k in LIB_ANTES)LIBREAS[k].forEach((L,i)=>{const n=LIB_ANTES[k][i];if(c[n[0]]>=n[1])an.push(L.id);});return {c,an,falta:an.filter(x=>!prgOwned().includes(x)),puesta:libDe('lince').id,g:JSON.parse(localStorage.getItem('tramo3d:prg:v1'))};});
ok(r.an.length>10&&!r.falta.length,`con ${r.c.m} medallas y ${r.c.s} platas conserva sus ${r.an.length} libreas de antes ${r.falta}`);ok(r.puesta==='lince:1','y sigue puesta la que llevaba: '+r.puesta);ok(r.g.eco===1&&r.g.own.length===r.an.length&&Object.keys(r.g.m).length===10,'queda guardado una sola vez, con sus medallas');
await p.reload();await p.waitForFunction(()=>typeof S!=='undefined'&&S.mode==='menu'&&!!S.W,null,{timeout:90000});
r=await p.evaluate(()=>{const a=PRG.own.length;for(const k of ['aalto','bjork','brise','xisto'])PRG.m[k]=2;prgEco();return {a,d:PRG.own.length,no:prgTodos().filter(L=>!prgHas(L)).length};});ok(r.a===r.d&&r.no>10,'al volver a abrir no se regalan más: quedan '+r.no+' por ganar');ok(!p.err.length,'sin errores '+p.err.slice(0,2));await p.close();
}
// 3. librea de país puesta desde el arranque, y la pantalla
if(va(3)){const W={v:1,m:{},w:[],seen:[],mig:1,eco:1};for(const k of ['bjork','nieve','suecia'])W.m[k]=W.m[k+'~r']=1;for(const k of ['aalto','bosque'])W.m[k]=1;
for(const [w,h,l] of [[844,390,'es'],[390,844,'en'],[1180,820,'es']]){p=await abre(W,{libs:{subito:2},car:11,lang:l},{width:w,height:h});
 r=await p.evaluate(()=>{prgOpen();prgTab('r');const c=[...$('prgRew').children],t=x=>x.textContent;return {p:libDe('subito').id,n:c.length,uno:c.filter(x=>x.getAttribute('aria-disabled')==='false').length,orden:c.map(x=>x.getAttribute('aria-disabled')).join(),fi:t(c.find(x=>/Finl/.test(t(x))&&/6/.test(t(x)))||c[0]),sale:c.filter(x=>x.scrollWidth>x.clientWidth+1||[...x.querySelectorAll('b,small')].some(q=>q.scrollWidth>q.clientWidth+1)).length,ancho:document.documentElement.scrollWidth<=innerWidth};});
 ok(r.p==='subito:1','la librea de Suecia sigue puesta al abrir');ok(r.n===81&&!/true.*false/.test(r.orden)&&/2\/6/.test(r.fi),`${w}×${h} ${l}: primero las ${r.uno} ganadas y en Finlandia se lee «${r.fi}»`);ok(!r.sale&&r.ancho,'los textos caben '+r.sale);
 if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+`/metas-${w}.png`});ok(!p.err.length,'sin errores '+p.err.slice(0,2));await p.close();}
}
// 4. rines, faros y llamas: se ponen tocando la tarjeta, valen en todos los carros y se quitan tocando otra vez
if(va(4)){const T48={v:1,m:{},w:[],seen:[],mig:1,eco:1};{const q=await abre(null);const t=await q.evaluate(()=>STAGES.map(x=>x.id));await q.close();for(const k of t)T48.m[k]=T48.m[k+'~r']=1;}
p=await abre(T48,{ext:{rin:99,far:'x'}});
r=await p.evaluate(()=>{const o={raro:[prgExt('rin'),prgExt('far')]};prgOpen();prgTab('r');const c=id=>$('prgRew').querySelector(`[data-liv="${id}"]`);const m0=carMesh;for(const id of ['rin:9','rin:0','far:0','lla:0'])c(id).click();o.uno=['rin','far','lla'].map(x=>prgExt(x)&&prgExt(x).id).join();o.cambia=carMesh!==m0;o.marca=c('rin:0').getAttribute('aria-pressed')+c('rin:9').getAttribute('aria-pressed');
 o.carros=CARS.filter((C,i)=>{settings.car=i;ensureCar();const k=Object.keys(_cm).filter(k=>k.startsWith(C.id+'0.93,'));return !k.length;}).map(C=>C.id);o.g=JSON.parse(localStorage.getItem('tramo3d:settings')).ext;c('rin:0').click();c('far:0').click();o.quita=[prgExt('rin'),prgExt('far')];return o;});
ok(!r.raro[0]&&!r.raro[1],'un dato guardado raro no rompe nada');ok(r.uno==='rin:0,far:0,lla:0'&&r.cambia&&r.marca==='truefalse','se ponen al tocar, uno de cada tipo: '+r.uno);ok(!r.carros.length,'los rines se pintan en todos los carros '+r.carros);ok(r.g.rin===0&&r.g.lla===0,'y se guardan');ok(!r.quita[0]&&!r.quita[1],'tocar otra vez vuelve a lo de siempre');ok(!p.err.length,'sin errores '+p.err.slice(0,2));await p.close();
}
// 5. un carro con candado: se ve en el garaje, no se puede llevar y al ganarlo se abre
if(va(5)){const ids=['aalto','bosque','finlandia','bjork','nieve','suecia','brise','montecarlo','corneilles','xisto'],N=n=>{const o={v:1,m:{},w:[],seen:[],mig:1,eco:1};for(let i=0;i<n;i++)o.m[ids[i%10]+(i>9?'~r':'')]=1;return o;};
p=await abre(N(19),{car:12});
r=await p.evaluate(()=>{const o={ini:CARS[settings.car].id};const k=CARS.findIndex(C=>C.id==='yarara1');setScr('cat');settings.car=k;setScr('gar');Gar.va(k,true);uiRender();o.tag=$('garTag').textContent;o.go=$('garGo').textContent.trim();o.dis=$('garGo').getAttribute('aria-disabled');$('garGo').click();o.sigue=menuScr==='gar'&&!Gar.out;uiBack();o.vuelve=carHas(curCar());o.malla=carLivery.includes(curCar().id);
 const st=STAGES.findIndex(q=>q.id==='aalto'),b=prgOwned();prgMedal('terra',false,'bronze');o.nuevo=prgOwned().filter(x=>!b.includes(x)).join();prgOpen();const c=$('prgRew').querySelector('[data-liv="car:3"]');o.prem=c.textContent;c.click();o.gar=menuScr+' '+curCar().id;uiRender();o.go2=$('garGo').getAttribute('aria-disabled')+' '+$('garTag').textContent;setScr('home');o.queda=curCar().id;return o;});
ok(r.ini!=='yarara1','si el ajuste guardado apunta a un carro sin ganar, se abre con uno propio: '+r.ini);ok(r.dis==='true'&&/19\/20/.test(r.go)&&/20 medallas/.test(r.tag)&&r.sigue,`con candado: «${r.tag}» «${r.go}», y no se puede llevar`);ok(r.vuelve&&r.malla,'al salir del garaje vuelve el carro propio');
ok(r.nuevo==='car:3'&&/Yarará R1/.test(r.prem),'la medalla 20 lo abre y sale en Premios: '+r.prem);ok(r.gar==='gar yarara1'&&/^false/.test(r.go2)&&r.queda==='yarara1','tocarlo lleva al garaje y ya se puede usar: '+r.go2);
r=await p.evaluate(async()=>{const o={};LB.on=true;let n=0;LB.submit=()=>{n++;return Promise.resolve({});};S.st=STAGES[0];S.si=0;S.week=null;S.rally=null;LB.call=()=>Promise.reject({status:404});lbFinish(100);await new Promise(q=>setTimeout(q,50));o.env=n;o.oculto=$('finRank').hidden;o.tx=$('finRank').textContent;lbDe(12,false);o.lb=lbCar+' '+lbCls;for(let c=0;c<4;c++){settings.cam=c;startRace(0);S.mode='run';render(1/60);}o.gl=GL.gl.getError();return o;});ok(r.env===0&&!r.oculto&&r.lb==='12 Rally1','sin su tabla en el servidor no manda tiempos y lo explica: «'+r.tx+'»');ok(!r.gl&&!p.err.length,'corre en las cuatro cámaras sin errores '+p.err.slice(0,2));await p.close();
}
await b.close();console.log(bad?bad+' fallos':'TODO OK');process.exit(bad?1:0);})().catch(e=>{console.log('  FALLA excepción '+e.message.slice(0,400));process.exit(1);});
