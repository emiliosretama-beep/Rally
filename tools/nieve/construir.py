# Prueba de nieve: saca de la DEV una copia aparte con UN tramo (Suecia), UN carro (Nopal R2) y cuatro efectos con interruptor.
# No cambia la DEV ni la estable. Uso: python3 tools/nieve/construir.py [entrada.html] salida.html
import sys,json,os
a=sys.argv[1:];ent=a[0] if len(a)>1 else 'born-to-rally-DEV.html';sal=a[-1]
s=open(ent,encoding='utf-8',newline='').read();aqui=os.path.dirname(os.path.abspath(__file__))
def r(x,y,n=1):
    global s
    assert s.count(x)==n,(x[:90],s.count(x));s=s.replace(x,y)
# un solo carro: fuera los modelos de los otros diez (pesa 12 MB menos)
def solo(marca):
    global s
    i=s.index(marca)+len(marca);d,n=json.JSONDecoder().raw_decode(s[i:]);s=s[:i]+json.dumps({'r2':d['r2']},separators=(',',':'))+s[i+n:]
solo('const CARROS=');solo(',CABINAS=')
i=s.index('<script id="legend-data">');j=s.index('</script>',i);s=s[:i]+'<script id="legend-data">'+s[j:]
# guardado propio y sin clasificación online: no toca récords ni ajustes del juego de verdad
r("const PFX='tramo3d:';","const PFX='btrnieve1:';try{localStorage.setItem('btrnieve1:tutSeen','1');localStorage.setItem('btrnieve1:langEn','true');}catch(e){}")
r("url:'https://okoeddyqqciilpyncpmq.supabase.co'","url:''")
r("{fps:false,mblur:false,","{fps:true,mblur:false,");r("car:1,stage:0,cam:0,night:false,rain:false,lang:'en'}","car:1,stage:STAGES.findIndex(q=>q.id==='suecia'),cam:0,night:false,rain:false,lang:'es'}")
i=s.index("const VERSION='")+15;j=s.index("'",i);ver=s[i:j];s=s[:i]+'PRUEBA NIEVE 1 ('+ver+')'+s[j:]
r('<title>Born to Rally</title>','<title>Born to Rally: prueba de nieve</title>')
i=s.index('<meta name="claude:search" content="')+36;j=s.index('"',i);s=s[:i]+'Prueba de efectos de nieve de Born to Rally, juego de rally low-poly en 3D. Un solo tramo, Suecia, y un carro, con botones para encender y apagar huellas de llantas, nieve que levantan las ruedas, nieve pegada al carro y haz de los faros, de día, con nevada o de noche. Se maneja con toques, teclado o mando.'+s[j:]
# efectos
r("this.progs.sk=this.prog(SK_VS,SK_FS);","this.progs.sk=this.prog(SK_VS,SK_FS);NV.fog=FOG;")
r("Skid.init();shadowMesh=","Skid.init();nvInit();shadowMesh=")
r(" reset(){this.n=0;this.head=0;},"," reset(){this.n=0;this.head=0;Rut.reset();},")
r("  if(Skid.n){const kp=GL.progs.sk;","  if(NV.on.huellas)Rut.dibuja(E);else if(Skid.n){const kp=GL.progs.sk;")
r("  // faros encendidos\n","  if(NV.on.haz){Haz.dibuja(E,car);gl.useProgram(pp.p);}\n  // faros encendidos\n")
r("  const car=S.car,st=S.st;sucia(car,st,dt);","  const car=S.car,st=S.st;sucia(car,st,dt);nvPaso(inp,dt);")
r("if(S.parts.length>560)S.parts.shift();","if(S.parts.length>780)S.parts.shift();");r("partData=new Float32Array(600*10)","partData=new Float32Array(800*10)");r("const np=Math.min(600,Pt.length)","const np=Math.min(800,Pt.length)")
r("if(S.mode==='menu'||garOn())return 0;const m=S.mud||0;","if(S.mode==='menu'||garOn())return 0;const m=NV.on.sucio?Math.max(S.mud||0,NV.mug):S.mud||0;")
r("  let n=I*dt*80;\n","  let n=NV.on.salpica?0:I*dt*80;\n") # la nieve nueva sustituye al polvo de siempre
r("    let m=pI*dt*95;\n","    let m=NV.on.salpica?0:pI*dt*95;\n")
# arranque directo y salida al mismo tramo
r("ERASplash.done.then(()=>setTimeout(tutOffer,500));else tutOffer();","ERASplash.done.then(()=>{nvBotones();nvCorre();});else{nvBotones();nvCorre();}")
r("// Espera 2 cuadros para que la pantalla de carga",open(aqui+'/nieve.js',encoding='utf-8').read()+"// Espera 2 cuadros para que la pantalla de carga")
os.makedirs(os.path.dirname(os.path.abspath(sal)),exist_ok=True);open(sal,'w',encoding='utf-8',newline='').write(s);print(sal,round(len(s)/1e6,1),'MB')
