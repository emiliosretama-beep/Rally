# Parche de rendimiento para el iPhone (usa r() y s de proto.py)
# 1) relieve y manchas del suelo desde una textura calculada una vez, en vez de 12 ruidos por píxel
i=s.index("float reli(vec2 p){"); j=s.index("\n",i); s=s[:i]+"uniform sampler2D uRel;"+s[j:]
i=s.index(" if(uDet>0.5&&uDet<2.5){float ds="); j=s.index(" float d=max(dot(n,uSun),0.0);",i)
s=s[:i]+""" if(uDet>0.5&&uDet<2.5){vec2 p=vW.xz;macro=0.74+0.52*(texture(uRel,p*0.013).a*0.55+texture(uRel,p*0.047+0.3).a*0.45);
  float fk=1.0-smoothstep(12.0,55.0,distance(vW,uEye));if(fk>0.0){vec4 g=texture(uRel,p*0.25);n=normalize(n+vec3(g.r-0.5,0.0,g.g-0.5)*(uDet>1.5?2.3:3.2)*fk);fina=mix(1.0,0.72+0.56*g.b,fk);}}
"""+s[j:]
r("gl.uniform1i(u.uShadow,1);","gl.uniform1i(u.uShadow,1);if(u.uRel){gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,relTex());gl.activeTexture(gl.TEXTURE0);gl.uniform1i(u.uRel,2);}")
# 2) sombra de una sola muestra para el follaje
r("void main(){vec3 n=normalize(vN);vec3 V=","""float shadowUna(vec3 n){if(uShK<=0.0)return 1.0;vec4 b=uLVP0*vec4(vW+n*uShW.x,1.0);vec3 p=b.xyz/b.w*0.5+0.5;
 if(min(min(p.x,1.0-p.x),min(p.y,1.0-p.y))>0.01&&p.z<1.0)return mix(1.0,textureLod(uShadow,vec3(p.x*0.5,p.y,p.z-0.0004),0.0),uShK);
 b=uLVP1*vec4(vW+n*uShW.y,1.0);p=b.xyz/b.w*0.5+0.5;if(min(min(p.x,1.0-p.x),min(p.y,1.0-p.y))<=0.01||p.z>=1.0)return 1.0;return mix(1.0,textureLod(uShadow,vec3(p.x*0.5+0.5,p.y,p.z-0.0006),0.0),uShK);}
void main(){vec3 n=normalize(vN);vec3 V=""")
r("sh=mix(0.35,1.0,shadowF(n));","sh=mix(0.35,1.0,uShTaps>1.5?shadowF(n):shadowUna(n));")
r("float sh=d>0.0?shadowF(n):1.0;","float sh=d>0.0&&!(uDet>2.5&&uDet<3.5)?shadowF(n):1.0;")
# 3) árboles en dos niveles de detalle, agrupados cada décima de segundo según la distancia
r("function geoPine2(vr){","function geoPine2(vr,lo){"); r("const NW=17;","const NW=lo?8:17;"); r("n=t<0.35?9:t<0.7?7:5;","n=lo?(t<0.5?5:4):t<0.35?9:t<0.7?7:5;"); r("w=L*0.56+0.09,","w=L*(lo?0.95:0.56)+0.09,")
r("g.cyl(0.075,0.02,0,0.97,7,bark);","g.cyl(0.075,0.02,0,0.97,lo?4:7,bark);")
r("function geoTree2(style,vr){","function geoTree2(style,vr,lo){"); r("copa(g,bl,A,col,rnd,17,0.62);return g;}","copa(g,lo?bl.slice(0,5):bl,A,col,rnd,lo?6:17,lo?1.0:0.62);return g;}")
r("function geoBirch2(style,vr){","function geoBirch2(style,vr,lo){"); r("rnd,13,0.6);return g;}","rnd,lo?5:13,lo?0.95:0.6);return g;}")
r("function geoBush2(){","function geoBush2(lo){"); r("rnd,10,0.62);return g;}","rnd,lo?4:10,lo?0.95:0.62);return g;}")
r("()=>sn?geoPine(sn):geoPine2(Math.floor(v*2.999))","lo=>sn?geoPine(sn):geoPine2(Math.floor(v*2.999),lo)")
r("()=>sty==='bare'?geoTree(sty,vr):geoTree2(sty,vr)","lo=>sty==='bare'?geoTree(sty,vr):geoTree2(sty,vr,lo)")
r("()=>sty==='bare'?geoBirch(sty,vr):geoBirch2(sty,vr)","lo=>sty==='bare'?geoBirch(sty,vr):geoBirch2(sty,vr,lo)")
r("for(const ck in groups){const g=groups[ck],k=g.key,b=","W.folM=[];const folG={};\n  for(const ck in groups){const g=groups[ck],k=g.key;if(FOL.has(k.split('_')[0])&&!k.endsWith('bare0')&&!k.endsWith('bare1')&&!k.endsWith('bare2')){const q=folG[k]||(folG[k]={fn:g.geoFn,d:[],k});for(const v of g.d)q.d.push(v);continue;}\n    const b=")
r("  W.bases=Object.values(bases);","  for(const k in folG)W.folM.push(folNivel(folG[k],k.startsWith('tree_')?0.3:k.startsWith('birch_')?0.36:SWAYK[k]||0.18));\n  W.bases=Object.values(bases);")
r("function freeWorld(W){const f=m=>GL.free(m),gl=GL.gl;","function freeWorld(W){const f=m=>GL.free(m),gl=GL.gl;for(const q of W.folM||[])for(const m of [q.bh,q.bl,q.hi,q.lo,q.hs])f(m);")
r("""  for(const m of W.inst){if(!m.fol||!vis(m.cx,m.cz,m.rad)||m.far&&Math.hypot(m.cx-ex,m.cz-ez)>m.far+m.rad)continue;gl.uniform1f(u.uSway,(m.sway||0)*E.wind);GL.draw(m);}
""","""  for(const q of W.folM){gl.uniform1f(u.uSway,q.sway*E.wind);if(q.hi.ninst)GL.draw(q.hi);if(q.lo.ninst)GL.draw(q.lo);}
  {const gd=GRASS[gfxLevel()];for(const m of W.inst){if(!m.fol||!vis(m.cx,m.cz,m.rad))continue;const ds=Math.max(0,Math.hypot(m.cx-ex,m.cz-ez)-m.rad*0.6);if(ds>gd[0])continue;gl.uniform1f(u.uSway,(m.sway||0)*E.wind);
    const n0=m.ninst;m.ninst=Math.max(1,Math.round(n0*gd[1]*(1-0.65*ds/gd[0])));GL.draw(m);m.ninst=n0;}}
""")
r("    gl.uniform1f(u.uFol,0);gl.uniform1f(u.uSway,0);if","    gl.uniform1f(u.uFol,1);for(const q of W.folM){gl.uniform1f(u.uSway,q.sway*S.env.wind);if(q.hs.ninst)GL.draw(q.hs);if(ci&&q.lo.ninst)GL.draw(q.lo);}\n    gl.uniform1f(u.uFol,0);gl.uniform1f(u.uSway,0);if")
r("  if(S.shOn)renderShadows();","  folReparte(W,cam);\n  if(S.shOn)renderShadows();")
r("const FOL=new Set(","""// hierba: [distancia en m, parte de las matas] y árboles: metros con todo el detalle, según la calidad
const GRASS={baja:[26,0.35],media:[42,0.55],alta:[60,0.85],ultra:[75,1]},ARB={baja:16,media:26,alta:45,ultra:70};
function folNivel(q,sway){const D=new Float32Array(q.d),n=D.length/10,bh=GL.fromGeo(q.fn(false)),bl=GL.fromGeo(q.fn(true)),hi=GL.instFrom(bh),lo=GL.instFrom(bl),hs=GL.instFrom(bl,hi.ib);
  return {D,n,bh,bl,hi,lo,hs,sway,A:new Float32Array(D.length),B:new Float32Array(D.length)};}
function folReparte(W,cam){const now=S.clock,ex=cam.eye[0],ez=cam.eye[2],L=gfxLevel();if(W.folT!=null&&Math.abs(now-W.folT)<0.1&&Math.hypot(ex-W.folX,ez-W.folZ)<4&&W.folL===L)return;W.folT=now;W.folX=ex;W.folZ=ez;W.folL=L;
  let fx=cam.tgt[0]-ex,fz=cam.tgt[2]-ez;const l=Math.hypot(fx,fz)||1;fx/=l;fz/=l;const R=S.env.fogF+20,R2=R*R,C=ARB[L]*ARB[L];
  for(const q of W.folM){let a=0,b=0;const D=q.D;for(let i=0;i<D.length;i+=10){const dx=D[i]-ex,dz=D[i+2]-ez,d2=dx*dx+dz*dz;if(d2>R2)continue;const s=dx*fx+dz*fz;if(d2>1600&&s<0.25*Math.sqrt(d2))continue;
      if(d2<C){for(let k=0;k<10;k++)q.A[a+k]=D[i+k];a+=10;}else{for(let k=0;k<10;k++)q.B[b+k]=D[i+k];b+=10;}}
    GL.setInst(q.hi,q.A.subarray(0,a),a/10);GL.setInst(q.lo,q.B.subarray(0,b),b/10);q.hs.ninst=q.hi.ninst;}}
let _rel=null;
function relTex(){if(_rel)return _rel;const N=256,rnd=mulberry32(9),capa=(P,a)=>{const g=[...Array(P*P)].map(()=>rnd());return (x,y)=>{const u=x/N*P,v=y/N*P,i=Math.floor(u),j=Math.floor(v),f=u-i,h=v-j,s=f*f*(3-2*f),t=h*h*(3-2*h),q=(m,n)=>g[(n%P)*P+m%P];return a*((q(i,j)*(1-s)+q(i+1,j)*s)*(1-t)+(q(i,j+1)*(1-s)+q(i+1,j+1)*s)*t);};},
    F=[capa(12,0.5),capa(33,0.3),capa(84,0.2)],M=[capa(6,0.6),capa(16,0.4)],H=new Float32Array(N*N);for(let y=0;y<N;y++)for(let x=0;x<N;x++)H[y*N+x]=F[0](x,y)+F[1](x,y)+F[2](x,y);
  const px=new Uint8Array(N*N*4),h=(x,y)=>H[((y+N)%N)*N+(x+N)%N];for(let y=0;y<N;y++)for(let x=0;x<N;x++){const o=(y*N+x)*4;px[o]=clamp(128-(h(x+1,y)-h(x-1,y))*255,0,255);px[o+1]=clamp(128-(h(x,y+1)-h(x,y-1))*255,0,255);px[o+2]=H[y*N+x]*255;px[o+3]=(M[0](x,y)+M[1](x,y))*255;}
  const gl=GL.gl;_rel=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,_rel);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,N,N,0,gl.RGBA,gl.UNSIGNED_BYTE,px);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);return _rel;}
const FOL=new Set(""")
r(" instFrom(b){const gl=this.gl,"," instFrom(b,comp){const gl=this.gl,")
r("const m={vao,count:b.count,indexed:false,ninst:0};m.ib=gl.createBuffer();","const m={vao,count:b.count,indexed:false,ninst:0};m.ib=comp||gl.createBuffer();")
# 4) hierba: matas de dos hojas, en orden barajado (para dibujar sólo una parte) y del color del suelo
r("for(let k=0;k<3;k++){const a=k*1.047+0.2,","for(let k=0;k<2;k++){const a=k*1.5708+0.2,"); r("k===2?3:2,[0.0,1,0.0]","k?3:2,[0.0,1,0.0]")
r("const base=GL.fromGeo(geoGrass());for(const k in cells){","const base=GL.fromGeo(geoGrass());for(const k in cells){const c=cells[k];for(let i=c.length/10-1;i>0;i--){const j=Math.floor(rnd()*(i+1));for(let q=0;q<10;q++){const t=c[i*10+q];c[i*10+q]=c[j*10+q];c[j*10+q]=t;}}\n    ")
r("(g0[0]*1.3+dry*0.16)*v,(g0[1]*1.05+dry*0.08)*v,(g0[2]*0.85+dry*0.02)*v","(g0[0]*1.06+dry*0.07)*v,(g0[1]*1.06+dry*0.045)*v,(g0[2]*0.95+dry*0.02)*v")
# 6) revelado con raíz cuadrada en vez de potencias
r("vec3 x=pow(max(c,0.0),vec3(2.2))*0.92;","vec3 x=max(c,0.0);x*=x*0.95;"); r("pow(clamp(x,0.0,1.0),vec3(1.0/2.2))","sqrt(clamp(x,0.0,1.0))")
# 7) la cabina primero: tapa media pantalla y lo que queda detrás ya no se sombrea
r("    if(inCab){gl.uniform1f(u.uShK,0);drawCockpit(lp,car);gl.uniform1f(u.uShK,S.shK);}else drawCarMesh(","    if(!inCab)drawCarMesh(")
r("  // montañas\n  M4.ident(TT);","""  if(settings.cam===3&&!camExt()){ // vista de cabina
    if(E.stars||E.lightning){const lm=(E.ambSky[0]+E.ambSky[1]+E.ambSky[2])/3;gl.uniform3fv(u.uSky,E.ambSky.map(v=>(v*0.35+lm*0.65)*2.1+0.04));gl.uniform3fv(u.uGnd,E.ambSky.map(v=>(v*0.35+lm*0.65)*1.3+0.02));}
    gl.uniform1f(u.uInst,0);gl.uniform1f(u.uShK,0);drawCockpit(lp,car);gl.uniform1f(u.uShK,S.shK);gl.uniform3fv(u.uSky,E.ambSky);gl.uniform3fv(u.uGnd,E.ambGnd);gl.vertexAttrib3f(6,1,1,1);}
  // montañas
  M4.ident(TT);""")
# 8) árboles de cerca a lejos y montañas al final (casi siempre tapadas)
r("macro=0.74+0.52*(texture(uRel,p*0.013).a*0.55+texture(uRel,p*0.047+0.3).a*0.45);","macro=0.74+0.52*texture(uRel,p*0.022).a;")
