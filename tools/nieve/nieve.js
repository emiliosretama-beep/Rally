// ===== PRUEBA DE NIEVE: cuatro efectos con interruptor (lo mete tools/nieve/construir.py en una copia; no está en el juego) =====
const NV={on:{huellas:true,salpica:true,sucio:true,haz:true},cond:0,mug:0};
// ---- 1. Huellas con relieve: surco hundido, orillas levantadas y dibujo de la llanta. Se mezcla multiplicando el suelo: vale con sol, sombra o noche ----
const RUT_VS=`#version 300 es
layout(location=0) in vec3 aPos;layout(location=2) in vec3 aCol;layout(location=3) in vec2 aUV;uniform mat4 uVP;out vec2 vU;out vec3 vK;out vec3 vW;
void main(){vU=aUV;vK=aCol;vW=aPos;gl_Position=uVP*vec4(aPos,1.0);}`;
const RUT_FS=fog=>`#version 300 es
precision highp float;in vec2 vU;in vec3 vK;in vec3 vW;uniform vec3 uSun;uniform vec3 uHL;uniform float uHI;uniform float uDia;${fog}out vec4 o;
float alto(float u){float a=abs(u);return -0.060*(1.0-smoothstep(0.44,0.66,a))+0.034*smoothstep(0.56,0.74,a)*(1.0-smoothstep(0.78,1.0,a));}
void main(){float a=abs(vU.x),e=0.05,dh=(alto(vU.x+e)-alto(vU.x-e))/(2.0*e*0.24);
 vec3 n=normalize(vec3(-dh*vK.y,1.0,-dh*vK.z)),L=normalize(uSun);float r=(0.55+uDia*max(dot(n,L),0.0))/(0.55+uDia*max(L.y,0.05));
 if(uHI>0.0){vec3 q=normalize(uHL-vW);r*=mix(1.0,(0.4+max(dot(n,q),0.0))/(0.4+max(q.y,0.05)),0.45);}
 float den=1.0-smoothstep(0.46,0.62,a),w=fwidth(vU.y)*5.0,t=vU.y*5.0+a*1.1,p=abs(fract(t)-0.5)*2.0;float taco=mix(smoothstep(0.35,0.65,p),0.5,smoothstep(0.35,0.9,w)); // de lejos el dibujo se funde en un tono
 vec3 c=mix(vec3(1.05),mix(vec3(0.56,0.64,0.77),vec3(0.80,0.86,0.94),taco),den)*clamp(r,0.45,1.5);
 float k=vK.x*(1.0-smoothstep(0.88,1.0,a))*(1.0-fogF(vW));o=vec4(mix(vec3(1.0),c,k)*0.5,1.0);}`;
const Rut={cap:6000,n:0,head:0,m:null,ant:null,d:0,p:new Float32Array(18),c:new Float32Array(18),u:new Float32Array(12),
 init(){this.m=GL.mesh({p:new Float32Array(this.cap*18),c:new Float32Array(this.cap*18),u:new Float32Array(this.cap*12)},{dyn:true});},
 reset(){this.n=this.head=0;this.ant=null;},
 // ruedas: [x,z,fuerza]; cada rueda recuerda su última orilla para que los trozos se unan sin huecos en las curvas
 paso(R){const H=S.W.H,lf=S.W.prof.lift(S.car.td*K)+0.03,A=this.ant||(this.ant=[]);
  R.forEach((w,i)=>{const q=A[i];if(!w){A[i]=null;return;}if(!q){A[i]={x:w[0],z:w[1],k:0,e:null,d:0};return;}
   const dx=w[0]-q.x,dz=w[1]-q.z,l=Math.hypot(dx,dz);if(l<0.42)return;if(l>5){A[i]=null;return;}
   const nx=-dz/l,nz=dx/l,B=0.24,o=(x,z,s)=>{const X=x+nx*B*s,Z=z+nz*B*s;return [X,H(X,Z)+lf,Z];},e0=q.e||[o(q.x,q.z,-1),o(q.x,q.z,1)],e1=[o(w[0],w[1],-1),o(w[0],w[1],1)],d1=q.d+l,k0=q.k,k1=w[2];
   const V=[[e0[0],-1,q.d,k0],[e0[1],1,q.d,k0],[e1[1],1,d1,k1],[e0[0],-1,q.d,k0],[e1[1],1,d1,k1],[e1[0],-1,d1,k1]];
   V.forEach((v,j)=>{this.p.set(v[0],j*3);this.c[j*3]=v[3];this.c[j*3+1]=nx;this.c[j*3+2]=nz;this.u[j*2]=v[1];this.u[j*2+1]=v[2];});
   const gl=GL.gl,h=this.head,sub=(b,D,n)=>{gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferSubData(gl.ARRAY_BUFFER,h*n*4,D);};sub(this.m.pb,this.p,18);sub(this.m.cb,this.c,18);sub(this.m.ub,this.u,12);
   this.head=(h+1)%this.cap;this.n=Math.min(this.cap,this.n+1);A[i]={x:w[0],z:w[1],k:k1,e:e1,d:d1>400?d1-400:d1};});},
 dibuja(E){if(!this.n)return;const gl=GL.gl,p=GL.progs.rut;gl.useProgram(p.p);gl.uniformMatrix4fv(p.u.uVP,false,VP);setFog(p);gl.uniform3fv(p.u.uSun,E.sunDir);gl.uniform1f(p.u.uDia,E.stars?0.5:E.rain?0.45:1.0);
  gl.uniform3fv(p.u.uHL,S.hlPos);gl.uniform1f(p.u.uHI,E.hl);this.m.count=this.n*6;gl.blendFuncSeparate(gl.DST_COLOR,gl.SRC_COLOR,gl.ZERO,gl.ONE);GL.draw(this.m);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);}
};
// ---- 4. Haz de los faros: dos conos de luz que se deshacen con la distancia, con copos cruzándolos ----
const HAZ_VS=`#version 300 es
layout(location=0) in vec3 aPos;uniform mat4 uVP;uniform vec3 uO;uniform vec3 uF;uniform vec3 uN;uniform vec3 uR;uniform vec3 uT;out vec3 vN;out vec3 vW;out float vT;
void main(){float t=aPos.x,r=mix(uT.y,uT.z,t);vec3 q=uN*aPos.y+uR*aPos.z*1.35;vT=t;vN=q;vW=uO+uF*(t*uT.x)+q*r;gl_Position=uVP*vec4(vW,1.0);}`;
const HAZ_FS=fog=>`#version 300 es
precision highp float;in vec3 vN;in vec3 vW;in float vT;uniform float uK;uniform float uTime;uniform vec3 uG;uniform vec3 uGN;uniform float uNe;${fog}out vec4 o;
float hh(vec3 p){p=fract(p*vec3(0.1031,0.1130,0.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float vv(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){vec3 V=uEye-vW;float d=length(V);V/=d;float b=abs(dot(normalize(vN),V));float a=uK*pow(b,1.6)*pow(1.0-vT,1.7)*smoothstep(0.0,0.05,vT)*smoothstep(0.02,0.7,dot(vW-uG,uGN))*smoothstep(0.6,3.0,d);
 a*=mix(1.0,0.45+1.1*vv(vW*1.1+vec3(uTime*0.9,uTime*1.8,uTime*0.5)),uNe);o=vec4(vec3(1.0,0.95,0.82)*a*(1.0-0.7*fogF(vW)),1.0);}`;
const Haz={m:null,
 init(){const P=[],n=20;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,b=(i+1)/n*Math.PI*2,q=(t,w)=>[t,Math.cos(w),Math.sin(w)];for(let j=0;j<4;j++){const s=j/4,e=(j+1)/4;P.push(...q(s,a),...q(e,a),...q(e,b),...q(s,a),...q(e,b),...q(s,b));}}this.m=GL.mesh({p:P});},
 dibuja(E,car){const hl=E.hl;if(!(hl>0)||sinCarro()||S.dmg&&S.dmg.f>=0.98)return;const gl=GL.gl,p=GL.progs.haz,u=p.u,[f,n,r]=carBasis(car.a,car.nrm),X=car.x*K,Z=car.y*K,L=carMesh.lights.head;if(!L.length)return;
  gl.useProgram(p.p);gl.uniformMatrix4fv(u.uVP,false,VP);setFog(p);gl.uniform1f(u.uTime,S.clock%1000);const ny=E.rain?1:0;gl.uniform1f(u.uNe,ny?1:0.35);
  gl.uniform1f(u.uK,(E.stars||hl>1?0.2:0.2)*(ny?1.2:1)*(settings.cam===3&&!camExt()?0.4:1));
  const F=[0,1,2].map(i=>f[i]-n[i]*0.015);gl.uniform3fv(u.uF,F);gl.uniform3fv(u.uN,n);gl.uniform3fv(u.uR,r);gl.uniform3f(u.uT,ny?17:22,0.14,ny?2.6:3.1);gl.uniform3f(u.uG,X,car.h,Z);gl.uniform3fv(u.uGN,n);
  gl.blendFunc(gl.ONE,gl.ONE);for(const sg of [-1,1]){const g=L.filter(l=>l[2]*sg>0);if(!g.length)continue;const o=[0,1,2].map(i=>g.reduce((a,l)=>a+l[i],0)/g.length);
   gl.uniform3f(u.uO,X+f[0]*o[0]+n[0]*o[1]+r[0]*o[2],car.h+f[1]*o[0]+n[1]*o[1]+r[1]*o[2],Z+f[2]*o[0]+n[2]*o[1]+r[2]*o[2]);GL.draw(this.m);}
  gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);}
};
function nvInit(){GL.progs.rut=GL.prog(RUT_VS,RUT_FS(NV.fog));GL.progs.haz=GL.prog(HAZ_VS,HAZ_FS(NV.fog));Rut.init();Haz.init();}
// ---- 2 y 3. Nieve que levantan las ruedas y nieve pegada al carro ----
function nvPaso(inp,dt){const c=S.car;if(!(dt>0))return;const v=Math.hypot(c.vx,c.vy),fx=Math.cos(c.a),fy=Math.sin(c.a),W=(a,l)=>[(c.x+fx*a-fy*l)*K,(c.y+fy*a+fx*l)*K];
 const der=clamp((c.slip-50)/220,0,1),k=!c.air&&v>12?clamp(0.62+der*0.38,0,1):0,dl=!c.air&&v>40&&(der>0.12||(c.slideF||0)>1.1)?0.75:0;
 Rut.paso([W(-16,10),W(-16,-10),W(15,10),W(15,-10)].map((q,i)=>{const z=i<2?k:dl;return z?[q[0],q[1],z]:null;}));
 if(S.mode==='run')NV.mug=Math.min(1.3,NV.mug+(c.air?0:dt*(v/520)*(0.028+0.05*der)*(c.off?1.8:1)*(S.env.rain?1.35:1)));
 if(!NV.on.salpica||c.air||v<45)return;
 const no=S.env.stars||S.env.hl>1,fr=no?[2.5,2.7,3.2]:[0.95,0.975,1.03],pon=(...a)=>{addPart(...a);const p=S.parts[S.parts.length-1];p.col=fr.slice();return p;};
 const ac=inp.gas?1:0,I=clamp(v/480,0,1)*(0.55+0.3*ac)+der*0.9+(c.wspin||0)*0.6+(inp.brake&&v>150?0.3:0),sd=clamp((c.vx*-fy+c.vy*fx)/260,-1,1),R=()=>Math.random()-0.5,A=(gfxLevel()==='baja'?0.5:1);
 for(let q=I*dt*120*A;q>0;q--){if(Math.random()>q)continue;const s=Math.random()<0.5?1:-1,[x,z]=W(-19,10*s),up=1.3+Math.random()*(2.4+der*2.2),lat=sd*4.5+s*(0.5+Math.random()*0.9);
  pon(x+R()*0.3,c.h+0.12,z+R()*0.3,c.vx*K*0.42-fx*1.4-fy*lat+R()*1.2,up,c.vy*K*0.42-fy*1.4+fx*lat+R()*1.2,0.6+Math.random()*0.6,0.26+Math.random()*0.34,fr).a0=no?0.6:0.72;}
 for(let q=I*dt*70*A;q>0;q--){if(Math.random()>q)continue;const s=Math.random()<0.5?1:-1,[x,z]=W(-17,10*s),lat=sd*5+R()*2.4;
  pon(x,c.h+0.12,z,c.vx*K*0.5-fx*2-fy*lat+R()*2,1.8+Math.random()*(2.4+der*1.6),c.vy*K*0.5-fy*2+fx*lat+R()*2,0.7+Math.random()*0.5,0.025+Math.random()*0.05,fr,1);}
}
// ---- Botones de la prueba y arranque directo en el tramo ----
const NV_COND=[['☀️ Día',false,false],['🌨️ Nevada',false,true],['🌙 Noche',true,false],['🌙🌨️ Noche con nevada',true,true]];
function nvCorre(){const c=NV_COND[NV.cond];Object.assign(settings,{night:c[1],rain:c[2],rev:false,season:'invierno',car:CARS.findIndex(q=>q.id==='r2'),stage:STAGES.findIndex(q=>q.id==='suecia')});NV.mug=0;startRace(settings.stage);nvPinta();}
function nvPinta(){for(const b of document.querySelectorAll('#nv button')){const k=b.dataset.k;if(k in NV.on){b.classList.toggle('on',NV.on[k]);b.setAttribute('aria-pressed',NV.on[k]);}else if(k==='todo'){const t=Object.values(NV.on).every(Boolean);b.textContent=t?'❄️ Quitar efectos':'❄️ Poner efectos';}else if(k==='cond')b.textContent=NV_COND[NV.cond][0];}}
function nvBotones(){const s=document.createElement('style');s.textContent=`#nv{position:fixed;right:calc(env(safe-area-inset-right,0px) + 166px);top:calc(env(safe-area-inset-top,0px) + 8px);z-index:30;display:flex;flex-wrap:wrap;justify-content:flex-end;gap:5px;max-width:min(640px,calc(100vw - 560px))}@media (max-width:1100px) and (orientation:landscape){#nv{max-width:282px}}
#nv button{font:700 13px "Saira Condensed",sans-serif;color:#fff;background:rgba(14,16,20,.72);border:2px solid #5b6472;border-radius:7px;padding:0 9px;height:34px;touch-action:manipulation;white-space:nowrap}#nv button.on{background:#ffcc00;border-color:#ffcc00;color:#101216}
#nv.min button:not([data-k=ver]):not([data-k=todo]):not([data-k=cond]){display:none}#quitBtn,#menuBtn,#nextBtn,#ambBtn{display:none!important}body:not([data-mode=race]):not([data-mode=replay]) #nv{display:none}@media (orientation:portrait){#nv{top:calc(env(safe-area-inset-top,0px) + 150px);right:8px;max-width:calc(100vw - 80px)}}`;document.head.append(s);
 const d=document.createElement('div');d.id='nv';d.className='min';d.innerHTML='<button data-k="huellas">Huellas</button><button data-k="salpica">Nieve en ruedas</button><button data-k="sucio">Carro con nieve</button><button data-k="haz">Luz de faros</button><button data-k="todo"></button><button data-k="cond"></button><button data-k="ver">Elegir…</button>';document.body.append(d);
 d.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;b.blur();if(k in NV.on)NV.on[k]=!NV.on[k];else if(k==='todo'){const t=!Object.values(NV.on).every(Boolean);for(const q in NV.on)NV.on[q]=t;}else if(k==='cond'){NV.cond=(NV.cond+1)%NV_COND.length;nvCorre();}else{b.textContent=d.classList.toggle('min')?'Elegir…':'Cerrar';}nvPinta();});nvPinta();}
