# Prueba realista: saca de la DEV una copia aparte con UN tramo (Alemania), UN carro (Súbito Imperio) y cinco efectos con interruptor.
# No cambia la DEV ni la estable. Uso: python3 tools/realista/construir.py [entrada.html] salida.html
import sys,json,os
a=sys.argv[1:];ent=a[0] if len(a)>1 else 'born-to-rally-DEV.html';sal=a[-1]
s=open(ent,encoding='utf-8',newline='').read();aqui=os.path.dirname(os.path.abspath(__file__))
def r(x,y,n=1):
    global s
    assert s.count(x)==n,(x[:90],s.count(x));s=s.replace(x,y)
# un solo carro: el r2 se queda porque sirve de repuesto y de referencia
def solo(marca,ids):
    global s
    i=s.index(marca)+len(marca);d,n=json.JSONDecoder().raw_decode(s[i:]);s=s[:i]+json.dumps({k:d[k] for k in ids if k in d},separators=(',',':'),ensure_ascii=False)+s[i+n:]
solo('const CARROS=',['r2']);solo(',CABINAS=',['r2'])
for m in ('CARROS','CABINAS','LIBREAS'):solo('Object.assign('+m+',',['subito'])
# guardado propio y sin clasificación en línea: no toca récords ni ajustes del juego de verdad
r("const PFX='tramo3d:';","const PFX='btrreal1:';try{localStorage.setItem('btrreal1:tutSeen','1');localStorage.setItem('btrreal1:langEn','true');}catch(e){}")
r("url:'https://okoeddyqqciilpyncpmq.supabase.co'","url:''")
r("{fps:false,mblur:false,","{fps:true,mblur:false,");r("car:1,stage:0,cam:0,night:false,rain:false,lang:'en'}","car:CARS.findIndex(c=>c.id==='subito'),stage:STAGES.findIndex(q=>q.id==='asfalto'),cam:0,night:false,rain:false,lang:'es',gfx:'media'}")
i=s.index("const VERSION='")+15;j=s.index("'",i);ver=s[i:j];s=s[:i]+'PRUEBA REALISTA 1 ('+ver+')'+s[j:]
r('<title>Born to Rally</title>','<title>Born to Rally: prueba realista</title>')
i=s.index('<meta name="claude:search" content="')+36;j=s.index('"',i);s=s[:i]+'Prueba visual de Born to Rally, juego de rally low-poly en 3D. Un solo tramo, el bosque de Alemania, y un carro, con botones para encender y apagar corteza en los troncos, piedra en los muros, grano del suelo, luz de tarde y hojas en los árboles cercanos, y contador de FPS.'+s[j:]
# sombreador: cada efecto es una opción de las variantes; apagado no cuesta nada y las hojas (con discard) no tocan a lo demás
r("in vec3 vN;in vec3 vC;in vec3 vW;in vec2 vUV;\nflat in vec3 vCF;uniform float uFacet;","in vec3 vN;in vec3 vC;in vec3 vW;in vec2 vUV;\nflat in vec3 vCF;uniform float uCor;uniform float uPie;uniform float uGra;uniform float uHoj;uniform sampler2D uRuido;uniform float uFacet;")
r("if(uATC>0.5){al=smoothstep(0.3,0.7,tx.a);}}\n","""if(uATC>0.5){al=smoothstep(0.3,0.7,tx.a);}if(uHoj>0.5){if(tx.a<0.3)discard;al=smoothstep(0.3,0.6,tx.a);}}
 if(uCor>0.5){vec2 q=vec2(vW.x+vW.z,vW.y*0.3)*0.8,qx=dFdx(q),qy=dFdy(q);if(vUV.x<-1.5){float r=textureGrad(uRuido,q,qx,qy).b;b=mix(vec3(dot(b,vec3(0.3,0.6,0.1))),b,0.7)*(0.45+1.05*r);}} // sólo los troncos leen la textura
 if(uPie>0.5){vec2 q=n.y>0.7?vW.xz:vec2(abs(n.x)>abs(n.z)?vW.z:vW.x,vW.y);float r=texture(uRuido,q*0.42).g,r2=texture(uRuido,q*0.09+0.3).g;float w=smoothstep(0.05,0.16,(b.r-b.b)/max(b.r,0.01));b*=mix(1.0,0.66+0.48*r+0.20*r2,w);} // sólo lo de color tierra: ni postes ni guardarraíles
 if(uGra>0.5){float r=texture(uRuido,vW.xz*0.62).r,r2=texture(uRuido,vW.xz*0.05+0.4).r;b*=1.0+uGra*((r-0.5)*0.6+(r2-0.5)*0.3);}
""")
r("vec3 lt=amb+uSunCol*d*sh;/*T<*/","vec3 lt=amb+uSunCol*d*sh;if(uHoj>0.5)lt+=amb*0.35+uSunCol*vec3(0.62,0.85,0.32)*(0.22+0.4*max(dot(-n,uSun),0.0))*mix(sh,1.0,0.5);/*T<*/")
r("'uCheer','uShK'];","'uCheer','uShK','uCor','uPie','uGra','uHoj'];");r("/^(uATC|uUseTex|uDos|uInst)$/","/^(uATC|uUseTex|uDos|uInst|uCor|uPie|uHoj)$/")
r("gl.uniform1i(u.uTex,0);\n  gl.activeTexture(gl.TEXTURE1);","gl.uniform1i(u.uTex,0);for(const n of ['uCor','uPie','uGra','uHoj'])gl.uniform1f(u[n],0);gl.uniform1i(u.uRuido,6);gl.activeTexture(gl.TEXTURE6);gl.bindTexture(gl.TEXTURE_2D,RV.ruido);\n  gl.activeTexture(gl.TEXTURE1);")
# dónde se enciende cada uno
r("  gl.bindTexture(gl.TEXTURE_2D,W.roadTex);gl.uniform1f(u.uWet,E.wet);\n","  rvSuelo(u,.5);gl.bindTexture(gl.TEXTURE_2D,W.roadTex);gl.uniform1f(u.uWet,E.wet);\n");r("  gl.bindTexture(gl.TEXTURE_2D,W.groundTex);gl.uniform1f(u.uWet,E.wet*0.5);\n","  rvSuelo(u,1);gl.bindTexture(gl.TEXTURE_2D,W.groundTex);gl.uniform1f(u.uWet,E.wet*0.5);\n")
r("  if(W.cut){gl.bindTexture(gl.TEXTURE_2D,W.cutTex);","  gl.uniform1f(u.uGra,0);if(W.cut){gl.bindTexture(gl.TEXTURE_2D,W.cutTex);")
r("  if(W.statics){for(const m of W.statics)if(vis(m.cx,m.cz,m.rad))GL.draw(m);if(E.stars","  if(W.statics){rvU(u,'uPie',1);for(const m of W.statics)if(vis(m.cx,m.cz,m.rad))GL.draw(m);gl.uniform1f(u.uPie,0);if(E.stars")
r("gl.uniform1f(u.uSway,(m.sway||0)*E.wind);GL.draw(m);}\n  gl.uniform1f(u.uSway,0);\n  if(S.fansDirty)","gl.uniform1f(u.uSway,(m.sway||0)*E.wind);rvU(u,'uCor',RV_ARBOL.test(m.key)?1:0);GL.draw(m);}\n  gl.uniform1f(u.uCor,0);rvHojas(u);gl.uniform1f(u.uSway,0);\n  if(S.fansDirty)")
r("bases[k]=GL.fromGeo(g.geoFn())","bases[k]=GL.fromGeo(rvMarca(k,g.geoFn()))");r("  const bases={};\n  for(const ck in groups){","  const bases={};rvPlantas(W,groups);\n  for(const ck in groups){")
r("S.env=makeEnv(c.st,c.W);","S.env=rvLuz(makeEnv(c.st,c.W));",2)
r("Skid.init();shadowMesh=","Skid.init();rvTexturas();shadowMesh=")
# calidad y resolución fijas: si el juego bajara solo a Baja, los FPS medirían otra cosa
r("function escPon(i,avisa){","function escPon(i,avisa){return;");r("  paso(real,vacia){","  paso(real,vacia){return;")
r("ERASplash.done.then(()=>setTimeout(tutOffer,500));else tutOffer();","ERASplash.done.then(()=>{rvBotones();rvCorre();});else{rvBotones();rvCorre();}")
r("// Espera 2 cuadros para que la pantalla de carga",open(aqui+'/realista.js',encoding='utf-8').read()+"// Espera 2 cuadros para que la pantalla de carga")
os.makedirs(os.path.dirname(os.path.abspath(sal)),exist_ok=True);open(sal,'w',encoding='utf-8',newline='').write(s);print(sal,round(len(s)/1e6,1),'MB')
