  // quebradas (Argentina): barranco hondo de paredes de piedra que cruza el camino por debajo del puente [m, ancho, hondo, largo, ángulo]
  const QUE=(st.quebradas||[]).map(([s,w,dep,len,ang])=>{const i=at(s),a=trk.as[i]+Math.PI/2+(ang||0),bs=Math.round((w/2+1.2)/K/SP);return {i,i0:i-bs,i1:i+bs,x:X[i],z:Z[i],ux:Math.cos(a),uz:Math.sin(a),w,dep,len,y:hr[i],ph:s*0.7};});
  const queEje=(q,t)=>(10*Math.sin(t/38+q.ph)-10*Math.sin(q.ph))*smoothstep(15,70,Math.abs(t)); // el fondo serpentea lejos del puente
  // crestas y barranqueras en las laderas, para que no parezcan dunas
  const sierraH=(x,z,d)=>{const k=smoothstep(12,58,d);if(!k)return 0;const a=Math.sin(x/27+1.6*Math.sin(z/43+p[0])),b=Math.sin(z/21+1.4*Math.sin(x/33+p[1])),c=Math.sin((x+z)/11+p[2]);return k*(7.5*(1-Math.abs(a))*(0.6+0.4*b)+3.4*(1-Math.abs(b))+1.1*c-4.6);};
  const queH=(x,z)=>{let m=1e9;for(const q of QUE){const dx=x-q.x,dz=z-q.z,t=dx*q.ux+dz*q.uz,at_=Math.abs(t);if(at_>q.len)continue;const v=Math.abs(-dx*q.uz+dz*q.ux-queEje(q,t));if(v>q.w*1.3)continue;
      const f=1-smoothstep(q.len*0.55,q.len,at_),L=Math.max(0,v-2.4)*q.dep/(q.w/2-2.4),h=q.y-q.dep*f-0.03*t+L+0.9*Math.sin(L*0.85+x*0.05+z*0.04)*Math.min(1,L*0.3);if(h<m)m=h;}return m;};
