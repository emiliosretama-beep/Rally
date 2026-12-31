  // ===== Argentina: pocas banderas y cada una en su lugar. Sólo se pone si la tela queda en el aire: sin tocar piedra, plantas, gente ni otra bandera =====
  if(st.sierra){const N=trk.N,br=mulberry32(st.seed+1816),puestas=W.banderas=[],idx=s=>clamp(Math.round(s/K/SP),0,N-1),pt=(i,u)=>{const a=trk.as[i];return [trk.xs[i]*K-Math.sin(a)*u,trk.ys[i]*K+Math.cos(a)*u];},cerca=(x,z)=>{let m=1e18,b=0;for(let i=0;i<N;i+=6){const d=(trk.xs[i]*K-x)**2+(trk.ys[i]*K-z)**2;if(d<m){m=d;b=i;}}return [b,Math.sqrt(m)];};
    // nadie metido dentro de un animal, un carro o una carpa
    {const R={caballo:1.5,vaca:1.5,perro:0.7,coche:2.2,autoc:3.3,carpa:1.8,comida:2.6,torre:1.8},D=(decor.det||[]).filter(d=>R[d.t]);for(let k=decor.fans.length-1;k>=0;k--){const f=decor.fans[k];if((f.yo||0)<=1&&D.some(d=>Math.hypot(d.x-f.x*K,d.z-f.y*K)<R[d.t]))decor.fans.splice(k,1);}}
    const alto={corta:3.4,garrigue:1.2,paja:1.6,crag:1.25,rock:1.2,tree:6,otono:6,alamo:9},gente=decor.fans.map(f=>[f.x*K,f.y*K,f]);
    // libre: el cilindro que ocupa la tela (radio R, de y0 para arriba) no toca nada
    const libre=(x,z,y0,R,sep,yo)=>{if(puestas.some(p=>Math.hypot(p.x-x,p.z-z)<sep))return false;for(let k=0;k<8;k++)for(const e of [0.5,1])if(H(x+Math.cos(k*0.785)*R*e,z+Math.sin(k*0.785)*R*e)>y0-0.35)return false;
      for(const l of decor.lomos||[]){if(l===yo)continue;const d=Math.hypot(l.x-x,l.z-z)-R;if(d<l.R*1.15&&l.y+l.h*1.15*(d<0?1:1-(d/l.R/1.15)**2)>y0-0.3)return false;}
      for(const o of decor.items){const ox=o.x*K,oz=o.y*K,r=(o.r||0)*K,d=Math.hypot(ox-x,oz-z);if(d<r+R+0.4&&H(ox,oz)+r*(alto[o.t]||1.3)>y0-0.3)return false;}
      for(const as of st.arco||[]){const [ax,az]=pt(idx(as),0);if(yo!=='arco'&&Math.hypot(ax-x,az-z)<16)return false;}
      for(const q of (H.QUE||[]).filter(q=>!q.vado))for(const i of [q.i0-2,q.i1+2])for(const sd of [-1,1]){const [tx,tz]=pt(i,sd*(hw+2));if(yo!=='torre'&&Math.hypot(tx-x,tz-z)<9)return false;}
      return true;};
    const palo=(x,z,y,q,yo,sep)=>{if(!libre(x,z,y+2.1*q,2.1*q,sep||45,yo))return false;const [b]=cerca(x,z);add('x_bandar',geoBanAr,x,z,-trk.as[b]-Math.PI/2+(br()-0.5)*0.5,q,q,q,[1,1,1],y-H(x,z));puestas.push({x,z,y:y+2.8*q,t:'palo',s:Math.round(b*SP*K)});return true;};
    for(const s of st.arco||[]){const i=idx(s),[x,z]=pt(i,0);palo(x,z,H.hr[i]+9.7,1.35,'arco');}
    for(const q of (H.QUE||[]).filter(q=>!q.vado))for(const [i,sd] of [[q.i0-2,-1],[q.i1+2,1]]){const [x,z]=pt(i,sd*(hw+2));palo(x,z,H.hr[i]+0.25+9.1,1.2,'torre',20);} // una en cada punta del puente, en lados contrarios
    // en la punta de los lomos con gente que se ven desde el camino
    for(const [l] of (decor.lomos||[]).filter(l=>l.gente&&l.R>(st.bola?3:5)).map(l=>[l,cerca(l.x,l.z)]).filter(q=>q[1][1]<26).sort((a,b)=>a[1][0]-b[1][0])){const p=l.V[0][0];palo(p[0],p[2],p[1]-0.08,1.3,l,60);}
    // salida y meta: una de cada lado, detrás de la cinta
    for(const [c,m] of [[dtrk?trk.N-1-dtrk.startI:trk.startI,14],[dtrk?trk.N-1-dtrk.finishI:trk.finishI,-16]])for(const sd of [-1,1])for(let k=0;k<8;k++){const [x,z]=pt(clamp(c+Math.round((m+(k%2?-k:k)*1.7)/K/SP),0,N-1),sd*(hw+5.5+k*0.5));if(palo(x,z,H(x,z),1.15,null,9))break;}
    // un trapo por hilera de gente, donde quepa entero
    for(const [a,b,ld] of st.hileras||[])for(const sd of ld?[ld]:[-1,1])for(let k=0;k<14;k++){const i=idx(a+6+(b-a-12)*((0.5+k*0.618)%1)),q=trk.as[i],[x,z]=pt(i,sd*(hw+4.75)),y=H(x,z),e=[-1.6,1.6].map(v=>H(x+Math.cos(q)*v,z+Math.sin(q)*v));
        if(cerca(x,z)[1]<hw+4.2||Math.abs(e[0]-y)>0.3||Math.abs(e[1]-y)>0.3||gente.some(g=>{const dx=g[0]-x,dz=g[1]-z,u=dx*Math.cos(q)+dz*Math.sin(q),v=-dx*Math.sin(q)+dz*Math.cos(q);return Math.abs(u)<2.1&&Math.abs(v)<0.95;})||i<trk.startI+Math.round(55/K/SP)||i>trk.finishI-Math.round(70/K/SP)||!libre(x,z,y+0.75,1.7,26))continue;
        add('x_trapo',geoTrapo,x,z,-q+(sd>0?Math.PI:0),1,1,1,[1,1,1],0);puestas.push({x,z,y:y+1.2,t:'trapo',s:Math.round(i*SP*K)});break;}
    // en mano: alguien del público de la orilla cada 70 m o más, con espacio alrededor; nunca alguien solo en el campo
    let ult=-99;for(const [g,[i,d]] of gente.map(g=>[g,cerca(g[0],g[1])]).sort((a,b)=>a[1][0]-b[1][0])){const s=i*SP*K,l=(decor.lomos||[]).find(l=>Math.hypot(l.x-g[0],l.z-g[1])<l.R),y=H(g[0],g[1])+(g[2].yo||0),v=gente.map(o=>Math.hypot(o[0]-g[0],o[1]-g[1]));
      if(s-ult<70||d>12.5||v.filter(q=>q<7).length<5||v.some(q=>q>0&&q<1.3)||!libre(g[0],g[1],y+1.6,1.7,30,l))continue;g[2].ban=1;ult=s;puestas.push({x:g[0],z:g[1],y:y+2.4,t:'mano',s:Math.round(s)});}}
