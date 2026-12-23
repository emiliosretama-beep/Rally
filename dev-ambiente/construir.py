#!/usr/bin/env python3
"""Construye dev-ambiente/index.html = la estable (../index.html, sólo se lee) + src/ambiente.js + estos enganches.
Uso: python3 dev-ambiente/construir.py . Si la estable cambia y un enganche ya no encaja, se detiene y dice cuál."""
import hashlib, pathlib, sys
AQUI = pathlib.Path(__file__).resolve().parent
src = (AQUI.parent / 'index.html').read_text(encoding='utf-8')
print('estable', hashlib.sha256(src.encode()).hexdigest())
mod = (AQUI / 'src' / 'ambiente.js').read_text(encoding='utf-8') + (AQUI / 'src' / 'facetas.js').read_text(encoding='utf-8') + (AQUI / 'src' / 'carros.js').read_text(encoding='utf-8') + (AQUI / 'src' / 'cabinas.js').read_text(encoding='utf-8')
libreas = (AQUI / 'src' / 'carros' / 'libreas.json').read_text(encoding='utf-8')
clases = (AQUI / 'src' / 'clases.json').read_text(encoding='utf-8')
cabinas = (AQUI / 'src' / 'carros' / 'cabinas.json').read_text(encoding='utf-8')
carros = (AQUI / 'src' / 'carros' / 'carros.json').read_text(encoding='utf-8')
n = 0
def r(a, b, veces=1):
    global src, n
    k = src.count(a)
    if k != veces: sys.exit(f'ENGANCHE ROTO ({k} veces, se esperaban {veces}): {a[:110]}')
    src = src.replace(a, b); n += 1
def tras(a, b): r(a, a + b)
def antes(a, b): r(a, b + a)

# --- sombreadores: todo apagado por defecto (con el ambiente original sale exactamente la misma imagen) ---
r('float fogF(vec3 w){if(uFogConst>=0.0)return uFogConst;float d=distance(w,uEye);return smoothstep(uFogR.x,uFogR.y,d);}',
  '''uniform vec3 uMist; // bruma baja: altura de la cima, grosor y densidad
float fogF(vec3 w){if(uFogConst>=0.0)return uFogConst;float d=distance(w,uEye),f=smoothstep(uFogR.x,uFogR.y,d);
 if(uMist.z>0.0)f=1.0-(1.0-f)*(1.0-uMist.z*clamp((uMist.x-w.y)/uMist.y,0.0,1.0)*d/(d+48.0));return f;}''')
r('''uniform mat4 uVP;uniform mat4 uModel;uniform float uInst;
out vec3 vN;''', '''uniform mat4 uVP;uniform mat4 uModel;uniform float uInst;uniform float uFade;uniform float uCheer;uniform highp vec3 uEye;flat out vec3 vCF;
out vec3 vN;''')
r('''void main(){vec3 p=aPos;vec3 n=aNor;
 if(uInst>0.5){''', '''void main(){vec3 p=aPos;vec3 n=aNor;if(uFade>0.0)p*=1.0-smoothstep(uFade*0.7,uFade,distance(iPos,uEye)); // la hierba crece al acercarse
 if(uInst>0.5){''')
r('''
  if(uSway>0.0)p.xz+=sway(aPos.y,iPos);}
 vec4 w=''', '''
  if(uSway>0.0)p.xz+=sway(aPos.y,iPos);if(uCheer>0.0)p.y+=max(0.0,sin(uTime*(4.0+fract(iPos.x)*3.0)+iPos.z*3.7))*uCheer*step(0.4,fract(iPos.x*7.3));}
 vec4 w=''')
r('uniform vec3 uHL;uniform vec3 uHD;uniform float uHI;uniform float uWet;uniform float uFlash;', 'uniform vec3 uHL;uniform vec3 uHD;uniform float uHI;uniform float uWet;uniform float uFlash;uniform float uSunP;')
r('float sh=d>0.0?shadowF(n):1.0;', 'float sh=d>0.0?shadowF(n):1.0;d*=1.0+uSunP-uSunP*d;')
r('vC=aCol*iCol;vUV=aUV;gl_Position=uVP*w;}`;', 'vC=aCol*iCol;vCF=vC;vUV=aUV;gl_Position=uVP*w;}`;')
r('uniform vec3 uSun;uniform vec3 uSunCol;uniform vec3 uSky;uniform vec3 uGnd;uniform sampler2D uTex;', 'flat in vec3 vCF;uniform float uFacet;uniform float uDos;uniform vec3 uSun;uniform vec3 uSunCol;uniform vec3 uSky;uniform vec3 uGnd;uniform sampler2D uTex;')
r('void main(){vec3 n=normalize(vN);vec3 V=normalize(uEye-vW);float d=max(dot(n,uSun),0.0);', '''void main(){vec3 n=normalize(vN);vec3 V=normalize(uEye-vW);
 if(uFacet>0.0){vec3 g=normalize(cross(dFdx(vW),dFdy(vW)));if(g.y<0.0)g=-g;vec2 t=fract(vec2(vCF.r*917.0+vCF.b*431.0,vCF.g*713.0+vCF.r*293.0))-0.5;n=normalize(g+vec3(t.x,0.0,t.y)*uFacet);} // cada triángulo, un poco inclinado a su manera
 if(uDos>0.5&&dot(n,V)<0.0)n=-n; // interior del carro: chapas de una sola cara
 float d=max(dot(n,uSun),0.0);''')
r('vec3 b=mix(vC,uTint.rgb,uTint.a);', 'vec3 b=mix(uFacet>0.0?vCF:vC,uTint.rgb,uTint.a);')
r('uniform vec3 uCloudDark;uniform vec3 uFogSun;out vec4 o;', 'uniform vec3 uCloudDark;uniform vec3 uFogSun;uniform vec3 uBand;uniform float uBandK;uniform float uAur;out vec4 o;')
antes(' // nubes: ruido fractal proyectado sobre un techo', ''' if(uBandK>0.0){c+=uBand*exp(-max(d.y,0.0)*7.0)*(0.2+0.8*pow(s,2.5))*uBandK;c=mix(c,max(c,vec3(2.3,2.0,1.5)),smoothstep(0.9989,0.9994,s)*uBandK);} // franja encendida del horizonte y disco del sol
 if(uAur>0.0&&d.y>0.0){float az=atan(d.z,d.x);for(int k=0;k<2;k++){float fk=float(k),b=0.10+0.09*fk+0.05*sin(az*2.0+uTime*0.05+fk*2.3)+0.025*sin(az*5.0-uTime*0.08+fk),h=d.y-b;
   float ray=0.45+0.55*vn(vec2(az*26.0+fk*7.0+uTime*0.2,uTime*0.1)),on=0.35+0.65*vn(vec2(az*2.2+fk*5.0+uTime*0.03,3.0));
   c+=mix(vec3(0.10,0.85,0.45),vec3(0.50,0.22,0.80),smoothstep(0.03,0.28,h))*smoothstep(-0.015,0.02,h)*exp(-max(h,0.0)*7.5)*ray*on*(0.62-0.2*fk)*uAur;}} // aurora boreal
''')
r('uniform float uBloomK;uniform float uVig;uniform float uSat;uniform float uCon;uniform vec3 uTint;', 'uniform float uBloomK;uniform float uVig;uniform float uSat;uniform float uCon;uniform vec3 uTint;uniform vec3 uLo;uniform vec3 uHi;')
r('c=mix(vec3(l),c,uSat);c=(c-0.5)*uCon+0.5;', 'c=mix(vec3(l),c,uSat);c=(c-0.5)*uCon+0.5;c+=uLo*(1.0-smoothstep(0.0,0.6,l))+uHi*smoothstep(0.35,1.0,l);')

# Alta y Ultra guardan la luz sin tope (HDR): con el sol bajo se quemaba. Se comprime por el canal más fuerte, así el color no se va a blanco
r("uniform vec3 uLo;uniform vec3 uHi;", "uniform vec3 uLo;uniform vec3 uHi;uniform float uSoft;")
r("c=knee(c)*uTint;", "if(uSoft>0.0){float mx=max(c.r,max(c.g,c.b));if(mx>0.8){float t=0.8+0.23*(1.0-exp(-(mx-0.8)/0.45));c=mix(mix(c*t/mx,min(c,vec3(1.0)),0.4),vec3(t),0.4*smoothstep(1.7,3.2,mx));}}else c=knee(c);c*=uTint;")
r("uThr,this.hdr?1.0:0.92)", "uThr,this.hdr?(E.amb?1.3:1.0):0.92)")
r("gr.bloom*(this.hdr?1:0.8):0)", "gr.bloom*(this.hdr?(E.amb?0.55:1):0.8):0)")
# sin 'discard' la GPU puede saltarse lo tapado (en iPhone, en todo lo opaco); el recorte ya lo hace el "alpha to coverage" del MSAA
r("al=smoothstep(0.3,0.7,tx.a);if(al<0.02)discard;}}", "al=smoothstep(0.3,0.7,tx.a);}}")
# --- el módulo, antes del juego ---
antes('// ===== Juego 3D: estado, entrada, cámara, render, interfaz =====', mod + '\n')

# --- mundo ---
tras("const look=Object.assign({},LOOK[st.id],fx.look||{})", ";if(ambOn())ambLook(look,st,season,dc);const amb=!!look.hora,fac=!!look.fac")
r("const W={st,trk,look,deco:dc,season,", "const W={st,trk,look,deco:dc,season,amb:ambMode(st.id),fac,")
r("if(!g)g=groups[ck]={key,geoFn,d:[],cx:(gx+0.5)*CELL,cz:(gz+0.5)*CELL};g.d.push(",
  "if(!g)g=groups[ck]={key,geoFn,d:[],cx:(gx+0.5)*CELL,cz:(gz+0.5)*CELL};\n    if(amb&&/^(pine|snowpine|tree_|birch_|euca|aleppo|upine|oak|cypress)/.test(key)){const q=0.5+0.5*Math.sin(x*12.9898+z*78.233);sy*=0.98+0.42*q;const v=Math.sin(x*3.1+z*5.7)*0.09;col=[col[0]*(1.06+v),col[1],col[2]*(0.94-v)];} // más altura (nunca más ancho: el choque es el mismo) y verdes variados\n    g.d.push(")
r("v=sunVec(look.sunEl||51.4,-132.4)", "v=sunVec(look.sunEl||51.4,look.sunAz==null?-132.4:look.sunAz)")
antes("  const SWAYK={pine:", "  if(amb)ambDecor(W,decor,D,add,groundCol);\n")
r("const SWAYK={pine:0.18,", "const SWAYK={pineF:0.12,x_band:0.02,x_mata:0.04,pine:0.18,")
r("m.noShadow=k==='patch';", "m.noShadow=k==='patch'||k.startsWith('x_')&&k!=='x_band';m.far=k.startsWith('x_c');")
r("W.updateFans=()=>{const F=W.fans;for(", "W.updateFans=()=>{const F=W.fans;if(amb&&S.car){ambFans(W);return;}for(")
r("const TS=st.cd?240:120,RES=6,", "const TS=st.cd?240:120,RES=6,")
r("idx.push(a,a+1,a+NV,a+1,a+NV+1,a+NV);}", "if(fac)idx.push(a,a+1,a+NV,a+NV,a+1,a+NV+1);else idx.push(a,a+1,a+NV,a+1,a+NV+1,a+NV);}")
r("const x=tx*TS+i*RES,z=tz*TS+j*RES,y=gridY(x,z);p.push(x,y,z);", "let x=tx*TS+i*RES,z=tz*TS+j*RES;if(fac){const q=facJit(x,z);x+=q[0]*RES*0.36;z+=q[1]*RES*0.36;}const y=gridY(x,z);p.push(x,y,z);")
r("const cc=groundCol(x,z,H(x,z),nn);c.push(cc[0],cc[1],cc[2]);u.push(x/7,z/7);}", "let cc=groundCol(x,z,H(x,z),nn);if(fac)cc=facTono(cc,x,z,look.hora);c.push(cc[0],cc[1],cc[2]);u.push(x/7,z/7);}")
r("    const cxm=sx/cnt,czm=sz/cnt;", "    if(fac)facRoad(W,s0,s1,hex(col.road),look.hora,groundCol,rp,rn,rc,ru,ri,sp,sn,sc,su,si);\n    const cxm=sx/cnt,czm=sz/cnt;")
r("  W.roadTex=GL.tex(roadCanvas(st,dc.road,col),true);W.groundTex=GL.tex(groundCanvas(", "  if(fac){W.roadTex=GL.tex(facCanvas(st),true);W.groundTex=GL.tex(facCanvas(st),true);}else W.roadTex=GL.tex(roadCanvas(st,dc.road,col),true);if(!fac)W.groundTex=GL.tex(groundCanvas(")
r("  const add=(key,geoFn,x,z,yaw,sx,sy,sz,col,yOff)=>{", "  const add=(key,geoFn,x,z,yaw,sx,sy,sz,col,yOff)=>{if(fac){const q=facGeo(key,x,z);if(q){key=q[0];geoFn=q[1];}}")
# manchas de sombra (lejos y en calidad Baja): alargadas en la dirección contraria al sol
r("for(let q=0;q<dec.length;q+=4){const x=dec[q],z=dec[q+1],r=dec[q+2],al=dec[q+3],b0=P.length/3;",
  "const sl=Math.hypot(SD[0],SD[2])||1,sX=-SD[0]/sl,sZ=-SD[2]/sl;\n   for(let q=0;q<dec.length;q+=4){const x=dec[q],z=dec[q+1],r=dec[q+2],al=dec[q+3],b0=P.length/3;")
r("px=x+uu*r,pz=z+vv*r;P.push(px,", "e=amb?r*(uu*1.55+0.75):0,px=amb?x+sX*e-sZ*vv*r*0.68:x+uu*r,pz=amb?z+sZ*e+sX*vv*r*0.68:z+vv*r;P.push(px,")
r("W.fans=decor.fans;W.fanBody=GL.instOf(geoBody());W.fanHead=GL.instOf(geoHead());", "W.fans=W.xfans?decor.fans.concat(W.xfans):decor.fans;W.fanBody=GL.instOf(amb?geoFanAmb():geoBody());W.fanHead=GL.instOf(amb?geoHeadAmb():geoHead());")
r("W.fanJ=decor.fans.map(f=>hex(f.c));W.fanSkin=decor.fans.map(", "W.fanJ=W.fans.map(f=>hex(f.c));W.fanSkin=W.fans.map(")
r("W.fanData=new Float32Array(decor.fans.length*10);W.headData=new Float32Array(decor.fans.length*10);", "W.fanData=new Float32Array(W.fans.length*10);W.headData=new Float32Array(W.fans.length*10);")
r("'leaves':null)),true);\n  return W;", "'leaves':null)),true);\n  if(amb)ambBuild(W);\n  return W;")
r("function freeWorld(W){const f=m=>GL.free(m),gl=GL.gl;", "function freeWorld(W){const f=m=>GL.free(m),gl=GL.gl;ambFree(W);")
r("if(!c.W||c.W.season!==s||!!c.W.rev!==rv){", "if(!c.W||c.W.season!==s||!!c.W.rev!==rv||c.W.amb!==ambMode(c.st.id)){")
r("  if(n){e.grade.tint=[0.95,0.98,1.05];e.grade.sat=0.96;e.grade.con=1.07;e.grade.vig=0.42;e.grade.bloom=0.6;}\n  return e;",
  "  if(n){e.grade.tint=[0.95,0.98,1.05];e.grade.sat=0.96;e.grade.con=1.07;e.grade.vig=0.42;e.grade.bloom=0.6;}\n  if(L.hora)ambEnv(e,L,dc,st,n,r);\n  return e;")
r("for(const f of S.decor.fans){f.x=f.hx;f.y=f.hy;}", "for(const f of S.W.fans){f.x=f.hx;f.y=f.hy;}")
r("  fansDodge(dt);\n  effects(inp,dt);", "  fansDodge(dt);ambDodge(dt);\n  effects(inp,dt);")
tras("function addPart(x,y,z,vx,vy,vz,life,size,col,hard){", "if(!hard&&S.env.amb){const d=S.env.dust;col=[col[0]*d[0],col[1]*d[1],col[2]*d[2]];size*=1.3;life*=1.25;} // polvo más denso, del color de la luz\n  ")

# --- pintado ---
r("for(const m of W.inst){if(!vis(m.cx,m.cz,m.rad))continue;gl.uniform1f(u.uSway,(m.sway||0)*E.wind);", "const poco=E.amb&&gfxLevel()==='baja';if(E.amb&&!(W.nOrd=((W.nOrd||0)+1)%20))W.inst.sort((a,b)=>Math.hypot(a.cx-ex,a.cz-ez)-Math.hypot(b.cx-ex,b.cz-ez));for(const m of W.inst){if(!vis(m.cx,m.cz,m.rad))continue;if(poco&&m.far&&(m.key==='x_canto'||Math.hypot(m.cx-ex,m.cz-ez)>190))continue;gl.uniform1f(u.uSway,(m.sway||0)*E.wind);")
r("E=S.env;\n  updateCamera(dt);", "E=S.env;\n  updateCamera(dt);ambNear();")
r("(E.sunK>0.15?Math.min(1,E.sunK)*0.74:0.5)", "(E.sunK>0.15?Math.min(1,E.sunK)*(E.shK||0.74):0.5)")
r("gl.uniform3fv(u.uFogSun,E.fogSun);gl.uniform3fv(u.uSunDir,E.sunDir);\n}", "gl.uniform3fv(u.uFogSun,E.fogSun);gl.uniform3fv(u.uSunDir,E.sunDir);ambUni(u);\n}")
r("if(u.uSunDir)gl.uniform3fv(u.uSunDir,E.sunDir);}", "if(u.uSunDir)gl.uniform3fv(u.uSunDir,E.sunDir);ambUni(u);}")
r("gl.uniform3fv(sp.u.uFogSun,E.fogSun);GL.draw(GL.tri);", "gl.uniform3fv(sp.u.uFogSun,E.fogSun);ambSky(sp.u);GL.draw(GL.tri);")
r("gl.uniform1f(u.uInst,1);GL.draw(W.mount);", "gl.uniform1f(u.uInst,1);if(W.ridges)ambRidges(u);else GL.draw(W.mount);")
r("  GL.draw(W.fanBody);GL.draw(W.fanHead);\n  gl.uniform1f(u.uInst,0);gl.vertexAttrib3f(6,1,1,1);\n  drawMarshals(lp,dt,false);",
  "  if(E.amb)gl.uniform1f(u.uCheer,0.16);GL.draw(W.fanBody);GL.draw(W.fanHead);if(E.amb)gl.uniform1f(u.uCheer,0);\n  gl.uniform1f(u.uInst,0);gl.vertexAttrib3f(6,1,1,1);\n  if(E.amb)ambDraw(u,vis);\n  drawMarshals(lp,dt,false);")
r("  gl.depthMask(true);gl.disable(gl.BLEND);\n  Post.end(", "  if(E.air)ambAir(E);\n  gl.depthMask(true);gl.disable(gl.BLEND);\n  Post.end(")
r("gl.uniform3fv(u.uTint,gr.tint);\n", "gl.uniform3fv(u.uTint,gr.tint);gl.uniform3fv(u.uLo,E.lo||[0,0,0]);gl.uniform3fv(u.uHi,E.hi||[0,0,0]);gl.uniform1f(u.uSoft,E.amb&&this.hdr?1:0);\n")
r("  fov+=spdN*9;", "  fov+=spdN*(S.env.amb?12.5:9);") # algo más de sensación de velocidad
r("updateHUD();drawMap(dt);\n  requestAnimationFrame(frame);", "updateHUD();drawMap(dt);AmbS.upd(dt);\n  requestAnimationFrame(frame);")

r("*(1-E.cloud*0.5)*0.6;", "*(1-E.cloud*0.5)*(E.amb?0.1:0.6);") # con el sol bajo y de frente, los rayos tapaban la siguiente curva
# el cielo (nubes: lo más caro por píxel) se pinta después de lo opaco y sólo donde se ve; con el ambiente original, en su orden de siempre
r("  const sp=GL.progs.sky;gl.useProgram(sp.p);", "  const cielo=()=>{const sp=GL.progs.sky;gl.useProgram(sp.p);")
r("ambSky(sp.u);GL.draw(GL.tri);", "ambSky(sp.u);GL.draw(GL.tri);};if(!E.amb)cielo();")
r("  gl.uniform1f(u.uWet,0);\n  Post.grabDepth();", "  gl.uniform1f(u.uWet,0);\n  if(E.amb){gl.depthMask(false);cielo();gl.depthMask(true);gl.useProgram(lp.p);}\n  Post.grabDepth();")
# sombras: en la cascada lejana, ni público ni matas (no se distinguen)
r("c.R*1.45+m.rad)continue;gl.uniform1f(u.uSway,(m.sway||0)*S.env.wind);GL.draw(m);}", "c.R*1.45+m.rad)continue;if(ci&&S.env.amb&&/^(bush|shrub|garrigue|mound|dry|post|x_)/.test(m.key))continue;gl.uniform1f(u.uSway,(m.sway||0)*S.env.wind);GL.draw(m);}")
r("gl.uniform1f(u.uSway,0);GL.draw(W.fanBody);GL.draw(W.fanHead);\n    gl.uniform1f(u.uInst,0);", "gl.uniform1f(u.uSway,0);if(!ci||!S.env.amb){GL.draw(W.fanBody);GL.draw(W.fanHead);}\n    gl.uniform1f(u.uInst,0);")
r("gl.uniform1f(u.uUseTex,1);gl.bindTexture(gl.TEXTURE_2D,W.groundTex);", "gl.uniform1f(u.uFacet,W.fac?0.34:0);gl.uniform1f(u.uUseTex,1);gl.bindTexture(gl.TEXTURE_2D,W.groundTex);")
r("  gl.uniform1f(u.uWet,E.wet*0.2);\n", "  gl.uniform1f(u.uFacet,0);gl.uniform1f(u.uWet,E.wet*0.2);\n")
r("if(u.uATC)gl.uniform1f(u.uATC,0);gl.uniform1f(u.uTime,", "if(u.uATC)gl.uniform1f(u.uATC,0);gl.uniform1f(u.uFacet,0);gl.uniform1f(u.uDos,0);gl.uniform1f(u.uTime,")
# --- interruptor en Opciones y en Pausa, en los dos idiomas ---
r('''      <p id="gfxNote" class="gfxNote"></p>\n''', '''      <p id="gfxNote" class="gfxNote"></p>
      <div class="row"><span data-i18n="ambLbl">Ambiente</span><div class="seg" id="segAmb" role="group"><button data-v="fac" data-i18n="ambFacS">Facetas</button><button data-v="new" data-i18n="ambNewS">Nuevo</button><button data-v="old" data-i18n="ambOldS">Original</button></div></div>\n      <p class="gfxNote" data-i18n="ambNote"></p>\n''')
r('''      <button id="restartBtn" class="btn2"''', '''      <button id="ambBtn" class="btn2">Ambiente</button>\n      <button id="restartBtn" class="btn2"''')
r("season:'verano',steerSens:'normal',", "season:'verano',amb:'fac',steerSens:'normal',")
r("gGfx:'Gráficos',", "gGfx:'Gráficos',ambLbl:'Ambiente',ambFacS:'Facetas',ambNewS:'Nuevo',ambOldS:'Original',ambNote:'Facetas: sol de lado y sombras frías en todos los tramos. Nuevo: cada tramo con su propia hora.',")
r("gGfx:'Graphics',", "gGfx:'Graphics',ambLbl:'Ambience',ambFacS:'Facets',ambNewS:'New',ambOldS:'Original',ambNote:'Facets: side sun and cool shadows on every stage. New: each stage at its own time of day.',")
r("padOn:'Mando conectado',", "padOn:'Mando conectado',ambLbl:'Ambiente',ambNew:'Ambiente nuevo',ambOld:'Ambiente original',ambFacS:'facetas',ambNewS:'nuevo',ambOldS:'original',")
r("padOn:'Gamepad connected',", "padOn:'Gamepad connected',ambLbl:'Ambience',ambNew:'New ambience',ambOld:'Original ambience',ambFacS:'facets',ambNewS:'new',ambOldS:'original',")
tras("  $('gfxNote').textContent=t('gfxNote')[settings.gfx]||'';", "ambUI();")
antes("$('pauseBtn').onclick=pauseGame;", "$('segAmb').addEventListener('click',e=>{const b=e.target.closest('button');if(b)ambSwitch(b.dataset.v);});\n$('ambBtn').onclick=()=>ambSwitch();\n")
r("$('restartBtn').hidden=!!(S.rally||S.champ);", "ambUI();$('restartBtn').hidden=!!(S.rally||S.champ);")
r(" if(uGloss>0.0){vec3 Hs=", " float glo=min(uGloss,1.0);if(uGloss>1.5&&dot(n,V)<0.0){glo=0.0;b*=0.25;lt=amb*0.6;} // carros nuevos: el interior visto por detrás no brilla\n if(glo>0.0){vec3 Hs=")
r("*1.4*sh*uGloss;", "*1.4*sh*glo;")
r("sp+=env*(0.07+0.55*fr)*uGloss;}", "sp+=env*(0.07+0.55*fr)*glo;}")
tras("#controls #bHand{height:44px;font-size:13px}}", '''
/* DEV: a 360 px el pedal de gas se salía 24 px de la pantalla (también en la estable); aviso del ambiente en una línea */
@media (max-width:383px) and (min-height:521px){#controls .pad.steer{width:76px;height:70px}#controls #bGas{width:74px;height:112px}#controls #bBrake{width:72px;height:84px}#controls #bHand{padding:0 14px 0 12px;font-size:13px}.swatch{width:32px;height:26px}}
#toast.amb{font-size:27px;white-space:nowrap}''')
# --- carros nuevos (sólo el aspecto; settings.carros='old' queda para las pruebas) ---
antes('<script id="vo-data">', '<script id="carros-data">/* carros de ERAGames: generado por src/carros/empacar.py */const CARROS=' + carros + ',CABINAS=' + cabinas + ',LIBREAS=' + libreas + ',CLASE_FOTO=' + clases + ';</script>\n')
r("function buildCar(L,model){model=CAR_DEF[model]?model:'r2';", "function buildCar(L,model){model=CAR_DEF[model]?model:'r2';const nuevo=settings.carros!=='old',pedido=model;model=CAR_BASE[model]||model;")
r("  const ck=new Geo();\n  for(let i=0;i<b.p.length;i+=9){", "  const ck=new Geo();\n  if(!nuevo)for(let i=0;i<b.p.length;i+=9){")
r("  return {body:makeDentable(b),clean:GL.fromGeo(b),wheel:GL.fromGeo(w),wl,wr,col:body,lights,", "  const base={body:makeDentable(b),clean:GL.fromGeo(b),wheel:GL.fromGeo(w),wl,wr,col:body,lights,")
r("sw:[0.27*ckS[0],0.84*ckS[1],-0.36*ckS[2]]}};\n}", "sw:[0.27*ckS[0],0.84*ckS[1],-0.36*ckS[2]]}};\n  return nuevo?carroNuevo(L,CARROS[pedido]?pedido:model,base):base;\n}")
r("if(carLivery!==k){carMesh=buildCar(", "if(carLivery!==k){carroFree(carMesh);carMesh=buildCar(")
r("  GL.draw(C.mesh);GL.draw(C.ledOff);", "  GL.draw(C.mesh);GL.draw(C.ledOff);")
r("function drawCockpit(p,c){\n", "function drawCockpit(p,c){if(carMesh.cab){cabDraw(p,c);return;}\n")
r("cracks:crM,S:ckS,", "cracks:crM,crG:cr,S:ckS,")
r("if(inCab){gl.uniform1f(u.uShK,0);drawCockpit(lp,car);", "if(cabOn()){}else if(inCab){gl.uniform1f(u.uShK,0);drawCockpit(lp,car);")
# la cabina se pinta antes que el mundo: tapa media pantalla y así no se calcula lo que queda detrás
r("  // montañas\n  M4.ident(TT);", "  if(cabOn()){if(E.stars||E.lightning){gl.uniform3fv(u.uSky,E.ambSky.map(v=>v*3+0.04));gl.uniform3fv(u.uGnd,E.ambSky.map(v=>v*1.5+0.02));}drawCockpit(lp,car);gl.uniform3fv(u.uSky,E.ambSky);gl.uniform3fv(u.uGnd,E.ambGnd);gl.uniform1f(u.uWet,0);gl.uniform1f(u.uUseTex,0);}\n  // montañas\n  M4.ident(TT);")
r("if(p.u.uGloss)gl.uniform1f(p.u.uGloss,1);GL.draw(carMesh.body);if(p.u.uGloss)gl.uniform1f(p.u.uGloss,0);}", "if(p.u.uGloss)gl.uniform1f(p.u.uGloss,carMesh.nuevo?2:1);carroTex(p,true);{const m=carMesh.body,q=m.count;if(m.nv&&cabOn())m.count=m.nv;GL.draw(m);m.count=q;}carroTex(p,false);if(p.u.uGloss)gl.uniform1f(p.u.uGloss,0);}")
r("for(const [wx,wz,fr] of carMesh.wl){", "for(const [wx,wz,fr,wm] of carMesh.wl){")
r("GL.draw(carMesh.wheel);}\n}", "GL.draw(wm||carMesh.wheel);}\n}")
r(" {name:'Verde',body:'#0f6b4f',s1:'#f2c230',s2:'#ffffff'},\n", " {name:'Verde',body:'#0f6b4f',s1:'#f2c230',s2:'#ffffff'},\n {name:'De equipo',body:'#14235a',s1:'#e9261f',s2:'#a4d61a',fab:true},\n")
r("liv:['Blanco y azul','Rojo','Amarillo','Verde']", "liv:['Blanco y azul','Rojo','Amarillo','Verde','De equipo']")
r("liv:['White and blue','Red','Yellow','Green']", "liv:['White and blue','Red','Yellow','Green','Team livery']")
r("{id:'r1',name:'Rally 1',", "{id:'r1',name:'Titán R1',")
r("{id:'r2',name:'Rally 2',", "{id:'r2',name:'Nopal R2',")
r("{id:'lino',name:'Lino 206',", "{id:'lino',name:'Lino 208',")
r("livery:0,car:1,", "livery:4,libs:{},car:1,")
r("function ensureCar(){const k=settings.livery+':'+curCar().id;if(carLivery!==k){carroFree(carMesh);carMesh=buildCar(LIVERIES[settings.livery]||LIVERIES[0],curCar().id);", "function ensureCar(){const L=libDe(curCar().id),k=(L.n||L.name)+':'+curCar().id;if(carLivery!==k){carroFree(carMesh);carMesh=buildCar(L,curCar().id);")
r('<title>Born to Rally</title>', '<title>Born to Rally · Ambiente DEV</title>\n<meta name="claude:search" content="Juego de rally en 3D contra el crono, versión de prueba con ambiente nuevo: cada uno de los 11 tramos tiene su propia hora y luz. Se maneja con botones táctiles, teclado o mando, con carros low-poly, copiloto y campeonato. En Pausa se compara el ambiente nuevo con el original. Rally racing game.">')
# --- cuatro carros más: ficha de manejo propia, por clase (los índices 0-2 no cambian: récords y campeonatos guardados siguen igual) ---
r("function buildCar(L,model){model=CAR_DEF[model]?model:'r2';", "function buildCar(L,model){")
r("ratios:[0.22,0.37,0.52,0.67,0.83,1]},\n];", "ratios:[0.22,0.37,0.52,0.67,0.83,1]},\n"
  " {id:'lince',name:'Lince R1',cls:'Rally1',turbo:true,bf:4,cv:500,kg:1250,power:1.26,maxSpeed:0.985,grip:1.062,offGrip:1.04,tyre:1.08,brake:1.12,steer:1.02,shift:0.05,snd:1.07,lw:16.2,inertia:245,rearK:1.1,pF:0.42,pR:0.44,dCap:1,ratios:[0.27,0.42,0.56,0.7,0.85,1]},\n"
  " {id:'lanza',name:'Lanza R2',cls:'Rally2',turbo:true,bf:3,cv:290,kg:1230,power:1.03,maxSpeed:0.965,grip:0.99,offGrip:1,tyre:1,brake:0.98,steer:1.03,shift:0.09,snd:1.03,lw:15.4,inertia:212,rearK:1.07,pF:0.48,pR:0.43,dCap:1,ratios:[0.25,0.4,0.55,0.7,0.85,1]},\n"
  " {id:'fiera',name:'Fiera R3',cls:'Rally3',turbo:true,bf:2,cv:235,kg:1210,power:0.88,maxSpeed:0.92,grip:0.975,offGrip:1.01,tyre:0.97,brake:0.97,steer:1.02,shift:0.13,snd:0.97,lw:15,inertia:212,rearK:1.11,pF:0.5,pR:0.38,dCap:0.94,ratios:[0.24,0.39,0.54,0.69,0.84,1]},\n"
  " {id:'rayo',name:'Rayo R4',cls:'Rally4',bf:2,cv:212,kg:1090,power:0.79,maxSpeed:0.885,grip:0.935,offGrip:0.95,tyre:0.93,brake:0.96,steer:1.03,shift:0.16,snd:0.9,lw:14.4,inertia:196,rearK:1.08,pF:0.83,pR:0.1,dCap:0.73,ratios:[0.22,0.37,0.52,0.67,0.83,1]},\n];\n"
  "const CAR_BASE={lince:'r1',lanza:'r2',fiera:'r2',rayo:'lino'},CAR_ORD=[0,3,1,4,5,2,6]; // de qué carro toman la cabina de repuesto, y el orden en el garaje (de más a menos potente)\n"
  "const LB_CARS=['r1','r2','lino']; // los que acepta hoy el servidor de la clasificación (ranking/supabase.sql)")
r("const CAR_REF_K={r1:0.92,r2:1,lino:1.08};", "const CAR_REF_K={r1:0.92,r2:1,lino:1.08,lince:0.93,lanza:1,fiera:1.04,rayo:1.08};")
r("tags:['Experto','Equilibrado','Ágil']", "tags:['Experto','Equilibrado','Ágil','Preciso','Nervioso','Noble','Estable']")
r("tags:['Expert','Balanced','Nimble']", "tags:['Expert','Balanced','Nimble','Precise','Lively','Friendly','Stable']")
r("agarra menos. Exige precisión.']", "agarra menos. Exige precisión.','Menos potencia que el Titán, pero más agarre y mejor freno.','Gira muy rápido y se cruza con ganas.','4x4 con menos potencia: perdona errores.','Tracción delantera, más estable que el Lino.']")
r("less grip. Demands precision.']", "less grip. Demands precision.','Less power than the Titán, but more grip and better brakes.','Turns in fast and loves to slide.','4WD with less power: forgives mistakes.','Front-wheel drive, steadier than the Lino.']")
r("const el=$('finRank');if(!LB.on){el.hidden=true;return;}", "const el=$('finRank');if(!LB.on){el.hidden=true;return;}\n  if(!LB_CARS.includes(curCar().id)){++finTok;el.hidden=false;el.className='';el.dataset.board=S.st.id;el.textContent=t('lbNoCar');return;} // el servidor lo rechazaría como tiempo no válido")
r("padOn:'Mando conectado',", "padOn:'Mando conectado',lbNoCar:'Este carro todavía no entra en la clasificación online. Tu tiempo se guarda aquí.',")
r("padOn:'Gamepad connected',", "padOn:'Gamepad connected',lbNoCar:'This car is not on the online leaderboard yet. Your time is saved here.',")
# --- interfaz nueva: portada con vídeo, garaje y elección de tramo afuera (settings.ui='old' deja la de siempre, para las pruebas) ---
r("</style>\n</head>", (AQUI / 'src' / 'portada.css').read_text(encoding='utf-8') + "</style>\n</head>")
antes("function setScr(s,focus=true){", (AQUI / 'src' / 'garaje.js').read_text(encoding='utf-8') + (AQUI / 'src' / 'portada.js').read_text(encoding='utf-8') + "\n")
r("function setScr(s,focus=true){menuScr=s;", "function setScr(s,focus=true){if(uiNew())s=uiMap(s);menuScr=s;")
r("champ:'#champGo'}[s]||'.back');if(el)el.focus({preventScroll:true});}}", "champ:'#champGo'}[s]||'.back');if(el)el.focus({preventScroll:true});}uiEntra(s);}")
r("function menuBack(){const s=menuScr;", "function menuBack(){if(uiNew()){uiBack();return;}const s=menuScr;")
r("document.body.dataset.mode='menu';Voice.stop();\n}", "document.body.dataset.mode='menu';Voice.stop();uiListo();\n}")
r("function menuKey(e){\n", "function menuKey(e){if(uiKey(e))return;\n")
r("  if(menuScr==='lb')lbShow();\n}", "  if(menuScr==='lb')lbShow();\n  uiRender();\n}")
r("season:'verano',amb:'fac',", "season:'verano',ui:'new',amb:'fac',")
r("S.clock+=dt;\n  let inp;", "S.clock+=dt;if(sinCarro()){Cine.tick(dt);return;}\n  let inp;")
r("  if(S.mode==='menu'){\n    cam.a+=", "  if(sinCarro()){fov=Cine.cam();return;}\n  if(S.mode==='menu'){\n    cam.a+=")
r("applyLang();applyGasBtn();renderMenu();startAttract();\n  try{", "applyLang();applyGasBtn();renderMenu();if(uiNew())setScr('home',false);startAttract();\n  try{")
r("function render(dt){\n", "function render(dt){if(sinCarro()&&menuScr==='cat')return; // las cuatro fotos tapan todo: no se gasta GPU\n if(garOn()&&Gar.render(dt))return;\n")
r("if(settings.cam!==2||camExt())drawCarMesh(dp,", "if(!sinCarro()&&(settings.cam!==2||camExt()))drawCarMesh(dp,")
r("if(settings.cam!==2||camExt()){const g0=", "if(!sinCarro()&&(settings.cam!==2||camExt())){const g0=")
r("  if(settings.cam<2||camExt()||inCab){", "  if(!sinCarro()&&(settings.cam<2||camExt()||inCab)){")
r("  if(E.hl>0){const [f,n,r]", "  if(E.hl>0&&!sinCarro()){const [f,n,r]")
(AQUI / 'index.html').write_text(src, encoding='utf-8')
print(f'{n} enganches; dev-ambiente/index.html', len(src.encode()), 'bytes')
