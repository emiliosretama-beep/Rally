s=open('born-to-rally-DEV.html',encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]); s=s.replace(a,b)
# ---- sombreado: relieve fino, variación grande del suelo y follaje translúcido ----
r("uniform float uATC;uniform highp sampler2DShadow uShadow;","uniform float uDet;uniform float uATC;uniform highp sampler2DShadow uShadow;")
r("void main(){vec3 n=normalize(vN);vec3 V=normalize(uEye-vW);float d=max(dot(n,uSun),0.0);","""float hq(vec2 p){p=fract(p*vec2(0.1031,0.1030)+p.yx*0.0973);p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
float nq(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hq(i),hq(i+vec2(1,0)),f.x),mix(hq(i+vec2(0,1)),hq(i+vec2(1,1)),f.x),f.y);}
float reli(vec2 p){return nq(p*3.1)*0.5+nq(p*8.3+7.0)*0.3+nq(p*21.0+3.0)*0.2;}
void main(){vec3 n=normalize(vN);vec3 V=normalize(uEye-vW);float macro=1.0,fina=1.0;
 if(uDet>0.5&&uDet<2.5){float ds=distance(vW,uEye),fk=1.0-smoothstep(12.0,55.0,ds);vec2 p=vW.xz;
  macro=0.74+0.52*(nq(p*0.045)*0.4+nq(p*0.17+9.0)*0.35+nq(p*0.7+4.0)*0.25);
  if(fk>0.0){float e=0.045,h0=reli(p),hx=reli(p+vec2(e,0)),hz=reli(p+vec2(0,e));float k=(uDet>1.5?0.085:0.12)*fk/e;n=normalize(n+vec3(-(hx-h0)*k,0.0,-(hz-h0)*k));fina=mix(1.0,0.72+0.56*h0,fk);}}
 float d=max(dot(n,uSun),0.0);""")
r("vec4 tx=texture(uTex,vUV);b*=tx.rgb;if(uATC>0.5)","vec4 tx=texture(uTex,vUV);if(uDet>2.5){float lod=max(0.0,log2(max(length(dFdx(vUV)),length(dFdy(vUV)))*1024.0));tx.rgb/=max(tx.a,0.05);b*=tx.rgb;al=smoothstep(0.25,0.6,tx.a*(1.0+lod*0.22));if(al<0.04)discard;}else b*=tx.rgb*macro*fina;if(uATC>0.5)")
r(" vec3 lt=amb+uSunCol*d*sh;"," if(uDet>2.5){float bk=max(dot(-n,uSun),0.0);d=d*0.8+0.2;sh=mix(0.35,1.0,shadowF(n));amb*=1.12;amb+=uSunCol*bk*vec3(0.42,0.5,0.16)*mix(0.45,1.0,sh);}\n vec3 lt=amb+uSunCol*d*sh;")
# ---- revelado de película ----
r(" c=knee(c)*uTint;","""{vec3 x=pow(max(c,0.0),vec3(2.2))*0.92;x=(x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14);c=mix(knee(c),pow(clamp(x,0.0,1.0),vec3(1.0/2.2)),0.75);
  float gk=max(0.0,c.g-max(c.r,c.b));c.g-=gk*0.36;c.r+=gk*0.3;}
 c*=uTint;""")
# ---- sombras recortadas del follaje ----
r("""uniform mat4 uLVP;uniform mat4 uModel;uniform float uInst;
""","""layout(location=3) in vec2 aUV;out vec2 vUV;uniform mat4 uLVP;uniform mat4 uModel;uniform float uInst;
""")
r("void main(){vec3 p=aPos;if(uInst>0.5){float c=cos(iRS.x)","void main(){vUV=aUV;vec3 p=aPos;if(uInst>0.5){float c=cos(iRS.x)")
r("precision mediump float;void main(){}`","precision highp float;in vec2 vUV;uniform sampler2D uTex;uniform float uFol;void main(){if(uFol>0.5&&texture(uTex,vUV).a<0.35)discard;}`")
r("gl.uniform1f(u.uSway,(m.sway||0)*S.env.wind);GL.draw(m);}\n    gl.uniform1f(u.uSway,0);if","gl.uniform1f(u.uSway,(m.sway||0)*S.env.wind);gl.uniform1f(u.uFol,m.fol?1:0);GL.draw(m);}\n    gl.uniform1f(u.uFol,0);gl.uniform1f(u.uSway,0);if")
r("gl.useProgram(dp.p);gl.uniform1f(u.uTime,S.clock%1000);","gl.useProgram(dp.p);gl.uniform1f(u.uTime,S.clock%1000);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,folTex());")
# ---- dibujo ----
r("gl.uniform1f(u.uUseTex,1);gl.bindTexture(gl.TEXTURE_2D,W.groundTex);gl.uniform1f(u.uWet,E.wet*0.5);","gl.uniform1f(u.uUseTex,1);gl.uniform1f(u.uDet,1);gl.bindTexture(gl.TEXTURE_2D,W.groundTex);gl.uniform1f(u.uWet,E.wet*0.5);")
r("  gl.bindTexture(gl.TEXTURE_2D,W.roadTex);gl.uniform1f(u.uWet,E.wet);","  gl.uniform1f(u.uDet,2);gl.bindTexture(gl.TEXTURE_2D,W.roadTex);gl.uniform1f(u.uWet,E.wet);")
r("  if(W.cut){gl.bindTexture(gl.TEXTURE_2D,W.cutTex);gl.uniform1f(u.uATC,1);","  gl.uniform1f(u.uDet,0);\n  if(W.cut){gl.bindTexture(gl.TEXTURE_2D,W.cutTex);gl.uniform1f(u.uATC,1);")
r("  for(const m of W.inst){if(!vis(m.cx,m.cz,m.rad))continue;gl.uniform1f(u.uSway,(m.sway||0)*E.wind);GL.draw(m);}","""  for(const m of W.inst){if(m.fol||!vis(m.cx,m.cz,m.rad))continue;gl.uniform1f(u.uSway,(m.sway||0)*E.wind);GL.draw(m);}
  gl.uniform1f(u.uUseTex,1);gl.uniform1f(u.uDet,3);gl.bindTexture(gl.TEXTURE_2D,folTex());if(Post.ms)gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);
  for(const m of W.inst){if(!m.fol||!vis(m.cx,m.cz,m.rad)||m.far&&Math.hypot(m.cx-ex,m.cz-ez)>m.far+m.rad)continue;gl.uniform1f(u.uSway,(m.sway||0)*E.wind);GL.draw(m);}
  gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);gl.uniform1f(u.uUseTex,0);gl.uniform1f(u.uDet,0);""")
# ---- árboles, hierba y montañas nuevas ----
r("m.key=k;W.inst.push(m);}","m.key=k;m.fol=FOL.has(k.split('_')[0]);W.inst.push(m);}\n  if(!dc.winter&&!st.cd&&st.deco!=='cactus')hierba(W,trk,H,hw,st,groundCol);")
r("add(sn?'snowpine':'pine',()=>geoPine(sn),x,z,yaw,R,h,R,","add(sn?'snowpine':'pine'+Math.floor(v*2.999),()=>sn?geoPine(sn):geoPine2(Math.floor(v*2.999)),x,z,yaw,R*(sn?1:1.15),h*(sn?1:1.2),R*(sn?1:1.15),")
r("()=>geoTree(sty,vr)","()=>sty==='bare'?geoTree(sty,vr):geoTree2(sty,vr)")
r("()=>geoBirch(sty,vr)","()=>sty==='bare'?geoBirch(sty,vr):geoBirch2(sty,vr)")
r("else add('bush',geoIco,x,z,yaw,r,r*0.7,r,tint(hex(dc.bush||'#4b7f37'),v),r*0.25);","else add('bush',geoBush2,x,z,yaw,r*1.5,r*1.3,r*1.5,tint(hex(dc.bush||'#66793f'),v),0);")
r("  if(st.cd){cdBuild(W,decor);","  if(!look.mesa&&!snowM){GL.free(W.mount);W.mount=GL.instOf(geoSierra(st.seed,mc));GL.setInst(W.mount,new Float32Array([0,0,0,0,1,1,1,1,1,1]),1);}\n  if(st.cd){cdBuild(W,decor);")
r("add('rock',geoIco,","add('rock',geoRock2,",2)
r("function buildWorld(st,trk,decor,season,dtrk){","""// ===== Prototipo visual =====
const FOL=new Set(['pine0','pine1','pine2','tree','birch','bush','grass']);
let _fol=null;
function folTex(){if(_fol)return _fol;const gl=GL.gl,C=512,rnd=mulberry32(77);
  const cv=canvasTex(1024,1024,(g)=>{
    const gris=(a,b)=>{const v=Math.floor((a+(b-a)*rnd())*255);return `rgb(${v},${v},${Math.floor(v*0.9)})`;};
    // rama de pino: tallo, ramitas y agujas
    g.save();g.beginPath();g.rect(0,0,C,C);g.clip();g.lineCap='round';
    const aguja=(x,y,a,l)=>{g.strokeStyle=gris(0.45,1);g.lineWidth=2.2+rnd()*1.6;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke();};
    const rama=(x,y,a,l,w)=>{const n=Math.floor(l/3.2);for(let k=0;k<n;k++){const t=k/n,px=x+Math.cos(a)*l*t,py=y+Math.sin(a)*l*t,L=w*(1-t*0.45)*(0.7+rnd()*0.5);aguja(px,py,a-0.85+rnd()*0.35,L);aguja(px,py,a+0.85-rnd()*0.35,L);if(k%3===0)aguja(px,py,a+(rnd()-0.5)*0.5,L);}
      g.strokeStyle='rgb(96,78,56)';g.lineWidth=3;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l*0.85,y+Math.sin(a)*l*0.85);g.stroke();};
    for(let k=0;k<11;k++){const t=k/11,y=C-14-t*(C-90),l=(1-t*0.8)*190*(0.8+rnd()*0.3);rama(C/2,y,-Math.PI/2-0.95-rnd()*0.2,l,34);rama(C/2,y-14,-Math.PI/2+0.95+rnd()*0.2,l,34);}
    rama(C/2,C-8,-Math.PI/2,C-40,40);g.restore();
    // racimo de hojas
    for(let k=0;k<620;k++){const a=rnd()*6.283,q=Math.sqrt(rnd())*(0.72+0.28*Math.sin(a*5+1)),x=C+C/2+Math.cos(a)*q*225,y=C/2+Math.sin(a)*q*225,s=11+rnd()*11;
      g.save();g.translate(x,y);g.rotate(rnd()*6.283);g.fillStyle=gris(0.42,1);g.beginPath();g.moveTo(-s,0);g.quadraticCurveTo(0,-s*0.62,s,0);g.quadraticCurveTo(0,s*0.62,-s,0);g.fill();g.strokeStyle='rgba(40,40,30,0.25)';g.lineWidth=1;g.beginPath();g.moveTo(-s,0);g.lineTo(s,0);g.stroke();g.restore();}
    // mata de hierba y espigas
    for(const [ox,seca] of [[0,0],[C,1]])for(let k=0;k<(seca?70:120);k++){const x0=ox+C/2+(rnd()-0.5)*C*0.62,lean=(rnd()-0.5)*190,hh=(0.35+rnd()*0.6)*C*0.95,w=3.5+rnd()*4.5,v=0.5+rnd()*0.5;
      const gr=g.createLinearGradient(0,2*C,0,2*C-hh);const c0=Math.floor(v*120),c1=Math.floor(v*255);gr.addColorStop(0,`rgb(${c0},${c0},${Math.floor(c0*0.8)})`);gr.addColorStop(1,`rgb(${c1},${c1},${Math.floor(c1*(seca?0.72:0.8))})`);g.fillStyle=gr;
      const xt=Math.max(ox+6,Math.min(ox+C-6,x0+lean)),yt=2*C-hh;g.beginPath();g.moveTo(x0-w,2*C);g.quadraticCurveTo(x0+lean*0.2-w*0.6,2*C-hh*0.6,xt,yt);g.quadraticCurveTo(x0+lean*0.2+w*0.6,2*C-hh*0.6,x0+w,2*C);g.fill();
      if(seca&&k%3===0){g.fillStyle=`rgb(${c1},${Math.floor(c1*0.9)},${Math.floor(c1*0.62)})`;for(let q=0;q<9;q++){g.beginPath();g.ellipse(xt-lean*0.012*q+(q%2?3:-3),yt+q*7,3,6,0,0,7);g.fill();}}}
    g.clearRect(0,0,28,28);g.fillStyle='#fff';g.fillRect(0,0,24,24); // punto opaco para troncos (uv 0,0)
  });
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);_fol=GL.tex(cv,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);return _fol;}
// tarjeta: 4 puntos (base izq., base der., punta der., punta izq.), celda del atlas, normal y color de base y punta
function card(g,a,b,c,d,cell,n,cb,ct){const u0=(cell%2)*0.5+0.004,u1=u0+0.492,v0=(cell>>1)*0.5+0.004,v1=v0+0.492,P=[a,b,c,a,c,d],U=[[u0,v1],[u1,v1],[u1,v0],[u0,v1],[u1,v0],[u0,v0]],Cc=[cb,cb,ct,cb,ct,ct];
  for(let k=0;k<6;k++){const nn=typeof n==='function'?n(P[k]):n,l=Math.hypot(...nn)||1;g.p.push(...P[k]);g.n.push(nn[0]/l,nn[1]/l,nn[2]/l);g.c.push(...Cc[k]);g.u.push(...U[k]);}}
const escC=(c,k)=>[c[0]*k,c[1]*k,c[2]*k];
function geoPine2(vr){const g=new Geo(),A=5,rnd=mulberry32(300+vr),tip=hex(['#93a868','#8aa25e','#9caa6c'][vr]),bark=hex('#5d4937');
  g.cyl(0.075,0.02,0,0.97,7,bark);
  const NW=17;for(let k=0;k<NW;k++){const t=k/(NW-1),y=0.13+0.8*Math.pow(t,0.92),R=(0.1+0.98*Math.pow(1-t,0.82))*(0.88+rnd()*0.24),n=t<0.35?9:t<0.7?7:5;
    for(let q=0;q<n;q++){const a=(q+rnd()*0.55+k*0.37)/n*6.283,ca=Math.cos(a),sa=Math.sin(a),L=R*(0.82+rnd()*0.36),w=L*0.56+0.09,rise=(0.1-0.05*t)/A*2*L,drop=(0.42-0.35*t)*L/A,tw=(rnd()-0.5)*0.22/A*2;
      const P=(s,o,yy)=>[ca*s-sa*o,y+yy+tw*o/w,sa*s+ca*o],N=p=>[p[0]*1.1+ca*0.25,(0.62)*A,p[2]*1.1+sa*0.25];
      const in_=escC(tip,0.46+0.12*t),out=escC(tip,0.86+rnd()*0.22);
      card(g,P(0,-w,0.0),P(0,w,0.0),P(L,w,-drop+rise),P(L,-w,-drop+rise),0,N,in_,out);}}
  for(const a of [0,1.57])card(g,[-Math.cos(a)*0.16,0.86,-Math.sin(a)*0.16],[Math.cos(a)*0.16,0.86,Math.sin(a)*0.16],[Math.cos(a)*0.12,1.03,Math.sin(a)*0.12],[-Math.cos(a)*0.12,1.03,-Math.sin(a)*0.12],0,[0.3,A,0.2],escC(tip,0.6),tip);
  return g;}
const HOJA={summer:['#a4b862','#98b058','#b0bd6c'],spring:['#bfd670','#e6bccb','#c6d678'],autumn:['#dc9640','#c96a34','#dcb24c']};
function copa(g,bl,A,col,rnd,n,sz){for(const [cx,cy,cz,cr] of bl)for(let k=0;k<n;k++){const u=rnd()*2-0.75,ph=rnd()*6.283,cl=Math.max(-0.75,Math.min(1,u)),sr=Math.sqrt(1-cl*cl),dx=sr*Math.cos(ph),dy=cl,dz=sr*Math.sin(ph),q=0.55+rnd()*0.4;
    const px=cx+dx*cr*q,py=cy+dy*cr*q/A,pz=cz+dz*cr*q,s=cr*sz*(0.8+rnd()*0.4);
    const rx=rnd()*2-1,ry=rnd()*2-1,rz=rnd()*2-1;let ax=[dy*rz-dz*ry,dz*rx-dx*rz,dx*ry-dy*rx],l=Math.hypot(...ax)||1;ax=ax.map(v=>v/l);
    let bx=[dy*ax[2]-dz*ax[1],dz*ax[0]-dx*ax[2],dx*ax[1]-dy*ax[0]];const ti=(rnd()-0.5)*0.9;bx=[bx[0]+dx*ti,bx[1]+dy*ti,bx[2]+dz*ti];
    const P=(i,j)=>[px+(ax[0]*i+bx[0]*j)*s,py+(ax[1]*i+bx[1]*j)*s/A,pz+(ax[2]*i+bx[2]*j)*s];
    const kk=(0.55+0.45*q)*(0.68+0.32*(dy*0.5+0.5))*(0.88+rnd()*0.24),c=escC(col,kk);
    card(g,P(-1,-1),P(1,-1),P(1,1),P(-1,1),1,[dx+cx*0.35,(dy+0.35)*A,dz+cz*0.35],c,c);}}
function geoTree2(style,vr){const g=new Geo(),A=5,rnd=mulberry32(900+vr),bark=hex('#5a4a3a'),col=hex((HOJA[style]||HOJA.summer)[vr%3]);
  g.cyl(0.13,0.07,0,0.55,7,bark);const bl=[[0,0.72,0,1.25],[0.85,0.62,0.35,0.95],[-0.8,0.64,-0.4,1.0],[0.15,0.88,-0.1,0.95],[-0.35,0.58,0.85,0.9],[0.35,0.6,-0.85,0.85]];
  for(const b of bl.slice(1))g.beam([0,0.34+rnd()*0.14,0],[b[0]*0.8,b[1],b[2]*0.8],0.09,0.02,bark);
  copa(g,bl,A,col,rnd,17,0.62);return g;}
function geoBirch2(style,vr){const g=new Geo(),A=5,rnd=mulberry32(700+vr),bark=hex('#dcd8cf'),dk=hex('#3a3734'),pal={summer:['#a9bb66','#b3c270','#9db25c'],spring:['#c2da7c','#cbe088','#b6d070'],autumn:['#e2bc44','#e8c854','#d6ac3c']};
  g.cyl(0.085,0.03,0,0.86,7,bark);for(let k=0;k<12;k++){const y=0.04+rnd()*0.55,a=rnd()*6.28,m=g.mark();g.box(-0.035,0.035,y,y+0.004+rnd()*0.012,0.06,0.086,dk);g.xform(m,rotY(a));}
  const bl=[[0,0.55,0,0.62],[0.22,0.66,0.16,0.6],[-0.24,0.7,-0.12,0.58],[0.06,0.8,-0.05,0.52],[-0.03,0.92,0.03,0.36],[0.3,0.5,-0.25,0.42],[-0.32,0.5,0.25,0.42]];
  copa(g,bl,A,hex((pal[style]||pal.summer)[vr%3]),rnd,13,0.6);return g;}
function geoBush2(){const g=new Geo(),rnd=mulberry32(55);copa(g,[[0,0.35,0,0.6],[0.35,0.25,0.2,0.45],[-0.3,0.25,-0.25,0.45]],1,[1.35,1.35,1.2],rnd,10,0.62);return g;}
// roca: esfera dividida y deformada con ruido, sombreado suave a medias
function geoRock2(){const g=new Geo(),rnd=mulberry32(12),pl=[];for(let k=0;k<11;k++){const u=rnd()*2-1,a=rnd()*6.283,s=Math.sqrt(1-u*u);pl.push([s*Math.cos(a),u,s*Math.sin(a),0.72+rnd()*0.22]);}
  const f=(a,b)=>{const d=[Math.cos(b)*Math.cos(a),Math.sin(b),Math.cos(b)*Math.sin(a)];let q=1;for(const p of pl){const c=d[0]*p[0]+d[1]*p[1]+d[2]*p[2];if(c>0.01)q=Math.min(q,p[3]/c);}q*=1+0.03*Math.sin(a*9+b*7);return d.map(v=>v*q);};
  const NA=14,NB=8;for(let j=0;j<NB;j++)for(let i=0;i<NA;i++){const a0=i/NA*6.283,a1=(i+1)/NA*6.283,b0=(j/NB-0.5)*3.1416,b1=((j+1)/NB-0.5)*3.1416,k=0.82+0.28*rnd();g.quad(f(a0,b0),f(a1,b0),f(a1,b1),f(a0,b1),[k,k,k*0.98],[0,0,0]);}return g;}
// hierba: matas a los lados de la carretera, más densas cerca; sólo se dibujan a menos de 75 m
function geoGrass(){const g=new Geo();for(let k=0;k<3;k++){const a=k*1.047+0.2,c=Math.cos(a)*0.62,s=Math.sin(a)*0.62;card(g,[-c,-0.03,-s],[c,-0.03,s],[c,1,s],[-c,1,-s],k===2?3:2,[0.0,1,0.0],[0.62,0.62,0.6],[1.12,1.12,1.0]);}return g;}
function hierba(W,trk,H,hw,st,gc){const rnd=mulberry32(st.seed+501),C=36,cells={},ed=W.prof.pts?W.prof.pts[W.prof.pts.length-1][0]:hw+1.6;
  const libre=(x,z,i)=>{const lo=Math.max(0,i-200),hi=Math.min(trk.N-1,i+200),m=ed-0.8;for(let j=lo;j<=hi;j+=3){const dx=x-trk.xs[j]*K,dz=z-trk.ys[j]*K;if(dx*dx+dz*dz<m*m)return false;}return true;};
  for(let i=0;i<trk.N;i++)for(const sd of [-1,1])for(let q=0;q<11;q++){const a=trk.as[i],o=ed-0.75+Math.pow(rnd(),1.45)*15,j=(rnd()-0.5)*0.6,x=trk.xs[i]*K-Math.sin(a)*o*sd+Math.cos(a)*j,z=trk.ys[i]*K+Math.cos(a)*o*sd+Math.sin(a)*j,mt=0.5+0.5*Math.sin(x*0.31+Math.sin(z*0.23)*2)*Math.sin(z*0.27);
    if(rnd()>0.55+0.5*mt||!libre(x,z,i))continue;const y=H(x,z),g0=gc(x,z,y,[0,1,0]),h=(0.15+rnd()*0.25)*(0.7+0.7*mt)*Math.min(1,0.45+(o-ed+0.75)*0.35),v=0.92+rnd()*0.4,dry=rnd()<0.25?1:0,ck=Math.floor(x/C)+'|'+Math.floor(z/C);
    (cells[ck]||(cells[ck]=[])).push(x,y-0.02,z,rnd()*6.28,h*2,h,h*2,(g0[0]*1.3+dry*0.16)*v,(g0[1]*1.05+dry*0.08)*v,(g0[2]*0.85+dry*0.02)*v);}
  const base=GL.fromGeo(geoGrass());for(const k in cells){const [cx,cz]=k.split('|').map(Number),m=GL.instFrom(base);GL.setInst(m,new Float32Array(cells[k]),cells[k].length/10);m.cx=(cx+0.5)*C;m.cz=(cz+0.5)*C;m.rad=C*0.71+1;m.far=70;m.fol=true;m.noShadow=true;m.sway=0.16;m.key='grass';W.inst.push(m);}}
// sierra lejana: relieve continuo con crestas, en vez de pirámides
function geoSierra(seed,mc){const g=new Geo(),r=mulberry32(seed+41),ph=[...Array(8)].map(()=>r()*100),n2=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,h=y-j,q=(a,b)=>{const t=Math.sin(a*127.1+b*311.7+seed*0.013)*43758.5453;return t-Math.floor(t);},u=f*f*(3-2*f),v=h*h*(3-2*h);return (q(i,j)*(1-u)+q(i+1,j)*u)*(1-v)+(q(i,j+1)*(1-u)+q(i+1,j+1)*u)*v;};
  const alt=(x,z)=>{const d=Math.hypot(x,z);let a=1,f=0.0042,s=0;for(let k=0;k<6;k++){const n=1-Math.abs(n2(x*f+ph[k],z*f+ph[k]*0.7)*2-1);s+=n*n*a;a*=0.47;f*=2.05;}const e=Math.min(1,Math.max(0,(d-430)/330));return -45+e*e*(3-2*e)*(20+s*125)*(0.55+0.75*n2(x*0.0023+7,z*0.0023));};
  const NA=300,NR=16,Q=[];for(let j=0;j<=NR;j++)for(let i=0;i<=NA;i++){const a=i/NA*6.28319,d=430+j*31,x=Math.cos(a)*d,z=Math.sin(a)*d,y=alt(x,z),e=6,nx=alt(x-e,z)-alt(x+e,z),nz=alt(x,z-e)-alt(x,z+e),l=Math.hypot(nx,2*e,nz),n=[nx/l,2*e/l,nz/l];
    const ro=Math.min(1,Math.max(0,(0.86-n[1])*4+(y-95)*0.012)),k=0.86+0.28*n2(x*0.05,z*0.05),bo=[mc[0]*0.62,mc[1]*0.74,mc[2]*0.6],rk=[0.52,0.5,0.48];Q.push({p:[x,y,z],n,c:[0,1,2].map(q=>(bo[q]+(rk[q]-bo[q])*ro)*k)});}
  for(let j=0;j<NR;j++)for(let i=0;i<NA;i++){const a=j*(NA+1)+i;for(const q of [a,a+1,a+NA+2,a,a+NA+2,a+NA+1]){const v=Q[q];g.p.push(...v.p);g.n.push(...v.n);g.c.push(...v.c);g.u.push(0,0);}}
  return g;}
function buildWorld(st,trk,decor,season,dtrk){""")
# arcén con relieve
r("  if(!W.shTex)for(const r of W.roads)if(vis(r.cx,r.cz,r.r))GL.draw(r.sh);","  if(!W.shTex){gl.uniform1f(u.uUseTex,1);gl.uniform1f(u.uDet,2);gl.bindTexture(gl.TEXTURE_2D,W.groundTex);for(const r of W.roads)if(vis(r.cx,r.cz,r.r))GL.draw(r.sh);gl.uniform1f(u.uUseTex,0);gl.uniform1f(u.uDet,0);}")
r("const col=q===0?inC:q===1?inC:q===2?midC:gcol;sc.push(...col);su.push(0,0);","const mz=q===2?0.45+0.4*noise(x*3,z*3):0,gg=q===3?groundCol(x,z,h,nn):0,col=q<2?inC:q===2?midC.map((v,j)=>v*(1-mz)+gcol[j]*mz):gg;sc.push(...col);su.push(x/7,z/7);")
# coche: caras suavizadas y reflejo del entorno
r("  return {body:makeDentable(b),clean:","  suaviza(b,0.62);suaviza(w,0.8);\n  return {body:makeDentable(b),clean:")
r("// Carrocería deformable:","function suaviza(g,ct){const M=new Map(),k=i=>Math.round(g.p[i]*400)+','+Math.round(g.p[i+1]*400)+','+Math.round(g.p[i+2]*400),n0=g.n.slice();for(let i=0;i<g.p.length;i+=3){const q=k(i);(M.get(q)||M.set(q,[]).get(q)).push(i);}\n  for(const L of M.values())for(const i of L){let x=0,y=0,z=0;for(const j of L)if(n0[i]*n0[j]+n0[i+1]*n0[j+1]+n0[i+2]*n0[j+2]>ct){x+=n0[j];y+=n0[j+1];z+=n0[j+2];}const l=Math.hypot(x,y,z)||1;g.n[i]=x/l;g.n[i+1]=y/l;g.n[i+2]=z/l;}}\n// Carrocería deformable:")
r("vec3 env=mix(uGnd*1.1,uSky*1.6+vec3(0.05),smoothstep(-0.2,0.4,reflect(-V,n).y));sp+=env*(0.07+0.55*fr)*uGloss;}","vec3 Rf=reflect(-V,n);float az=atan(Rf.z,Rf.x)*5.0,hr=0.05+0.2*nq(vec2(az,1.0))+0.1*nq(vec2(az*4.0,3.0));vec3 env=mix(uGnd*0.7+uFog*0.12,mix(uFog*1.05,uSky*1.5,smoothstep(0.1,0.8,Rf.y)),smoothstep(-0.03,0.03,Rf.y-hr));sp+=env*(0.09+0.6*fr)*uGloss;}")
# suelo y camino con más resolución
r("return canvasTex(256,256,(g,w,h)=>{\n    if(style==='snow')","return canvasTex(512,512,(g,w,h)=>{g.scale(2,2);w/=2;h/=2;\n    if(style==='snow')")
import os
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'coche_parche.py'),encoding='utf8').read())
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'cabina_parche.py'),encoding='utf8').read())
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'movil_parche.py'),encoding='utf8').read())
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'invierno_parche.py'),encoding='utf8').read())
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'mundo_parche.py'),encoding='utf8').read())
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'garaje_parche.py'),encoding='utf8').read())
r("<title>Born to Rally</title>","<title>Born to Rally: prueba visual</title>")
r("requestAnimationFrame(()=>requestAnimationFrame(boot));","""requestAnimationFrame(()=>requestAnimationFrame(boot));
{const e=document.createElement('div');e.id='fps';e.style.cssText='position:fixed;right:8px;bottom:6px;z-index:99;font:700 13px monospace;color:#fff;background:rgba(0,0,0,.6);padding:3px 7px;pointer-events:none';document.body.append(e);let n=0,t0=performance.now();const f=t=>{n++;if(t-t0>1000){e.textContent=Math.round(n*1000/(t-t0))+' FPS · '+gfxLevel()+' · '+PR.toFixed(2)+'x'+(S.tope30?' · límite 30 del aparato':'');n=0;t0=t;}requestAnimationFrame(f);};requestAnimationFrame(f);}""")
open('dev-visual/born-to-rally-PRUEBA-VISUAL.html','w',encoding='utf8').write(s)
