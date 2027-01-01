  // ===== puente de piedra sobre el cauce: arco abierto de lado a lado, con caras de sillares, dovelas y bóveda (sólo dibujo: el choque es el mismo) =====
  if(H.RIV){const R=H.RIV,off=hw+1.5,M=1/(SP*K),vou=hex('#c0b29a'),PI2=(st.stone||['#8f8571','#847a66','#978d78','#7c725f','#8a806b']).map(hex),s0=(R.i0-R.ib)/M,s1=(R.i1-R.ib)/M;
    const L=(s,u)=>{const j=clamp(R.ib+s*M,0,N-1.001),i=Math.floor(j),f=j-i,a=trk.as[i]+angNorm(trk.as[i+1]-trk.as[i])*f;return [(trk.xs[i]+(trk.xs[i+1]-trk.xs[i])*f)*K-Math.sin(a)*u,(trk.ys[i]+(trk.ys[i+1]-trk.ys[i])*f)*K+Math.cos(a)*u];};
    const arr=(s,u)=>{const [x,z]=L(s,Math.sign(u)*Math.min(Math.abs(u),hw+1.1));return H(x,z)+prof.lift(Math.min(Math.abs(u),hw+1.1));},lado=[-1,1].map(sg=>{let tb=0,db=1e9;for(let t=-7;t<=7;t+=0.25){const [x,z]=L(t,sg*off),q=R.at(x,z);if(q&&q[0]<db){db=q[0];tb=t;}}
      const [bx,bz]=L(tb,sg*(off+0.3)),bed=H.nat(bx,bz)-0.15,rx=R.w/2+0.55,ry=Math.max(1.6,Math.min(rx,arr(tb,sg*off)-bed-0.95));return {sg,tb,bed,rx,ry};});
    const P=(o,s,y,e)=>{const [x,z]=L(s,o.sg*(off+(e||0)));return [x,y,z];},NS=14,A=(o,q,r,e)=>{const t=Math.PI*q/NS;return P(o,o.tb+Math.cos(t)*(o.rx+(r||0)),o.bed+Math.sin(t)*(o.ry+(r||0)),e);};
    for(const o of lado){const g=cellOf(...L(o.tb,o.sg*off)).g,dentro=s=>{const u=(s-o.tb)/o.rx;return Math.abs(u)<1?o.bed+o.ry*Math.sqrt(1-u*u):null;},cor=[s0,s1];for(let q=0;q<=NS;q++)cor.push(o.tb+Math.cos(Math.PI*q/NS)*o.rx);for(let s=s0+1.25;s<s1;s+=1.25)if(Math.abs(s-o.tb)>o.rx+0.4)cor.push(s);cor.sort((a,b)=>a-b);
      const suelo=s=>{const [x,z]=L(s,o.sg*(off+0.35));return H.nat(x,z)-0.6;};
      for(let c=0;c<cor.length-1;c++){const a=cor[c],b=cor[c+1],m=(a+b)/2;if(b-a<0.02)continue;const ar=dentro(m)!=null,ya=ar?dentro(a)??o.bed:suelo(a),yb=ar?dentro(b)??o.bed:suelo(b),ta=arr(a,o.sg*off)+0.02,tb=arr(b,o.sg*off)+0.02;if(ta<=ya+0.05&&tb<=yb+0.05)continue;const n=Math.max(1,Math.round((Math.max(ta-ya,tb-yb))/0.85));
        for(let r=0;r<n;r++){const k0=r/n,k1=(r+1)/n;g.quad(P(o,a,ya+(ta-ya)*k0),P(o,b,yb+(tb-yb)*k0),P(o,b,yb+(tb-yb)*k1),P(o,a,ya+(ta-ya)*k1),tone(PI2[(c*3+r*7)%5],0.94+0.05*((c+r)%3)),P(o,m,(ya+ta)/2,-3));}}
      // dovelas, un poco salidas
      for(let q=0;q<NS;q++){const c=tone(vou,q%2?1:0.88),ct=P(o,o.tb,o.bed+o.ry*0.4,-3);g.quad(A(o,q,0,0.07),A(o,q+1,0,0.07),A(o,q+1,0.55,0.07),A(o,q,0.55,0.07),c,ct);g.quad(A(o,q,0.55,0),A(o,q+1,0.55,0),A(o,q+1,0.55,0.07),A(o,q,0.55,0.07),tone(c,0.9),P(o,o.tb,o.bed,0));}}
    // bóveda
    const [o0,o1]=lado,g=cellOf(...L(0,0)).g,cx=(o0.tb+o1.tb)/2;for(let q=0;q<NS;q++){const a=A(o0,q),b=A(o0,q+1),c=A(o1,q+1),d=A(o1,q),m=[0,1,2].map(v=>(a[v]+b[v]+c[v]+d[v])/4),[ex,ez]=L(cx,0),ey=(o0.bed+o1.bed)/2+0.6;for(let w=0;w<3;w++){const I=(p,r,k)=>p.map((v,i)=>v+(r[i]-v)*k),k0=w/3,k1=(w+1)/3;g.quad(I(a,d,k0),I(b,c,k0),I(b,c,k1),I(a,d,k1),tone(PI2[(q*2+w*3)%5],w===1?0.62:0.78),[2*m[0]-ex,2*m[1]-ey,2*m[2]-ez]);}}
  }
