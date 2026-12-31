  // quebradas (Argentina): barranco hondo de paredes de piedra que cruza el camino por debajo del puente [m, ancho, hondo, largo, ángulo]
  const QUE=(st.quebradas||[]).map(([s,w,dep,len,ang,vado])=>{const i=at(s),a=trk.as[i]+Math.PI/2+(ang||0),bs=Math.round((w/2+1.2)/K/SP);return {i,i0:i-bs,i1:i+bs,x:X[i],z:Z[i],ux:Math.cos(a),uz:Math.sin(a),w,dep,len,vado,y:hr[i],ph:s*0.7};});
  const queEje=(q,t)=>(10*Math.sin(t/38+q.ph)-10*Math.sin(q.ph))*smoothstep(15,70,Math.abs(t)); // el fondo serpentea lejos del puente
  // crestas y barranqueras en las laderas, para que no parezcan dunas
  const sierraH=(x,z,d)=>{const k=smoothstep(12,58,d);if(!k)return 0;const a=Math.sin(x/27+1.6*Math.sin(z/43+p[0])),b=Math.sin(z/21+1.4*Math.sin(x/33+p[1])),c=Math.sin((x+z)/11+p[2]);return k*(7.5*(1-Math.abs(a))*(0.6+0.4*b)+3.4*(1-Math.abs(b))+1.1*c-4.6)+smoothstep(75,230,d)*(30*(1-Math.abs(Math.sin(x/83+1.9*Math.sin(z/117+p[3]))))*(0.45+0.55*Math.abs(Math.sin(z/71+p[4])))-10);};
  const queH=(x,z)=>{let m=1e9;for(const q of QUE){const dx=x-q.x,dz=z-q.z,t=dx*q.ux+dz*q.uz,at_=Math.abs(t);if(at_>q.len)continue;const v=Math.abs(-dx*q.uz+dz*q.ux-queEje(q,t));if(v>q.w*1.3)continue;
      const f=1-smoothstep(q.len*0.55,q.len,at_),L=Math.max(0,v-2.4)*q.dep/(q.w/2-2.4),h=q.y-q.dep*f-(q.vado===2?0.008:0.03)*t+L+0.9*Math.sin(L*0.85+x*0.05+z*0.04)*Math.min(1,L*0.3);if(h<m)m=h;}return m;};
  // taludes a los lados del camino (Argentina): el camino va hundido y el público se para arriba
  const talA=st.talud?new Float32Array(GW*GH):null;if(talA)for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const o=j*GW+i;if(dist[o]>60)continue;const x=gx0+i*GS,z=gz0+j*GS;let dm=1e18,q=0;for(let n=0;n<N;n+=8){const e=(x-X[n])*(x-X[n])+(z-Z[n])*(z-Z[n]);if(e<dm){dm=e;q=n;}}
    const s=q*SP*K,R=(x-X[q])*-Math.sin(trk.as[q])+(z-Z[q])*Math.cos(trk.as[q])>0;for(const [a,b,l,r] of st.talud)talA[o]+=(R?r:l)*smoothstep(a-9,a+9,s)*(1-smoothstep(b-9,b+9,s))*(0.86+0.2*Math.sin(s/13+(R?2:0)));}
  const talH=(x,z,d)=>talA&&d<56?bil(talA,x,z)*(1-smoothstep(17,52,d)):0;
