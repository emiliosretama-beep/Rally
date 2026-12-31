  // ===== lomos de granito (Argentina): domos de piedra de 3 a 9 m de alto junto al camino; la gente se para arriba. Cada uno es una malla de anillos
  // y los de encima van justo en sus vértices, para que nadie quede flotando =====
  const lomos=[];if(st.lomos){const lr=mulberry32(st.seed+8811),SEG=11,AN=[0,0.34,0.62,0.84,1,1.1],AL=st.bola?[1,0.96,0.84,0.62,0.3,-0.3]:[1,0.97,0.86,0.58,0.16,-0.35];
    const hace=(x,z,R,h)=>{let y=1e9;for(let k=0;k<8;k++)y=Math.min(y,H(x+Math.cos(k*0.785)*R*0.9,z+Math.sin(k*0.785)*R*0.9));const e=0.72+lr()*0.5,g=lr()*3.14,V=[];
      for(let j=0;j<AN.length;j++){const F=[];for(let k=0;k<(j?SEG:1);k++){const a=(k+(j%2)*0.5)/SEG*6.283+(lr()-0.5)*0.22,d=R*AN[j]*(j?0.88+lr()*0.24:0),u=Math.cos(a)*d*e,v=Math.sin(a)*d;F.push([x+u*Math.cos(g)-v*Math.sin(g),y+h*AL[j]*(0.9+lr()*0.2)-(j>3?0.6:0),z+u*Math.sin(g)+v*Math.cos(g)]);}V.push(F);}
      return {x,z,R,h,y,V,v:lr()};};
    for(const [s0,s1,n,r0,r1,pg] of st.lomos)for(let s=s0;s<s1;s+=100/n*(0.6+lr()*0.8)){const sd=lr()<0.5?-1:1,[px,pz,a]=posAt(s),R=r0+lr()*(r1-r0),of=hw+2.6+R*1.1+Math.pow(lr(),2)*16,x=px-Math.sin(a)*of*sd,z=pz+Math.cos(a)*of*sd;
      if(roadD(x,z)<hw+2.4+R*1.08||(H.queH&&H.queH(x,z)<H.nat(x,z)+3&&H.queH(x,z)<1e8)||lomos.some(o=>Math.hypot(o.x-x,o.z-z)<(o.R+R)*0.72))continue;
      const h=R*(st.bola?0.8+lr()*0.55:0.42+lr()*0.34);if(Math.abs(H(x,z)-H.hr[clamp(Math.round(s/K/SP),0,N-1)])>9)continue;const o=hace(x,z,R,h);o.gente=lr()<pg;lomos.push(o);takeRect({x,z},R*0.8);}
    for(const as of st.arco||[])for(const sd of [-1,1])for(const [ds,ex] of [[0,5.4],[-8,4.4],[8,4.8]]){const [px,pz,a]=posAt(as+ds),R=8.4,of=hw+3.2+ex+R*0.75,x=px-Math.sin(a)*of*sd,z=pz+Math.cos(a)*of*sd;if(roadD(x,z)<hw+2.6+R*0.9)continue;const o=hace(x,z,R,6.6);o.gente=ds!==0;lomos.push(o);takeRect({x,z},7);}}
  // peña que se asoma al camino y casas de la llegada (Cuesta Giulio)
  const penas=(st.pena||[]).map(([s,sd])=>{const [x,z,a]=posAt(s),u=(hw+5.2)*sd;const o={x:x-Math.sin(a)*u,z:z+Math.cos(a)*u,a,sd,R:4.6};takeRect(o,5);return o;}),casasAr=[];
  if(st.casasAr){const cr=mulberry32(st.seed+606);for(let s=st.casasAr[0];s<st.casasAr[1];s+=34+cr()*30){const sd=cr()<0.7?-1:1,[x,z,a]=posAt(s),of=hw+9+cr()*13,o={x:x-Math.sin(a)*of*sd,z:z+Math.cos(a)*of*sd,yaw:a+(cr()-0.5)*0.4,w:7+cr()*4,d:5.4+cr()*1.6,h:2.9+cr()*0.5,v:cr(),sd};
      if(roadD(o.x,o.z)<hw+7||Math.abs(H(o.x+3,o.z)-H(o.x-3,o.z))>1.6||Math.abs(H(o.x,o.z+3)-H(o.x,o.z-3))>1.6||lomos.some(l=>Math.hypot(l.x-o.x,l.z-o.z)<l.R+6)||casasAr.some(c=>Math.hypot(c.x-o.x,c.z-o.z)<18))continue;casasAr.push(o);takeRect(o,8);}}
