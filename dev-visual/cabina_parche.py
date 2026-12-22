# Parche de la cabina (usa r() y s de proto.py)
r("const ci=new Geo(),trim=hex('#343942'),dash=hex('#2b2f37'),cage=hex('#b8bdc6'),roofIn=hex('#34373e');","const ci=new Geo(),trim=hex('#4a505a'),dash=hex('#41464f'),cage=hex('#c3c8d0'),roofIn=hex('#4a4e57');")
i=s.index("  ci.hexa([[0.4,0.5,-0.85],[0.97,0.5,-0.85]"); j=s.index("  for(const z of [-1,1]){\n    ci.beam([0.96,0.83,z*0.84]",i)
s=s[:i]+"""  { // tablero: perfil curvo de fibra de carbono con visera sobre los instrumentos
    const PR=[[0.985,0.84],[0.86,0.885],[0.72,0.918],[0.58,0.935],[0.47,0.932],[0.415,0.91],[0.392,0.875],[0.388,0.82],[0.394,0.7],[0.42,0.56],[0.46,0.45]],ZS=[];for(let k=0;k<=34;k++)ZS.push(-0.85+k*0.05);
    const vis_=z=>Math.exp(-Math.pow((z+0.36)/0.17,4)),P=(q,z)=>{const [x,y]=PR[q],v=vis_(z);return [x-(q>=3&&q<=6?0.03*v:0),y+(q>=2&&q<=6?0.062*v*(q===6?0.75:1):0),z];};
    for(let q=0;q<PR.length-1;q++)for(let k=0;k<ZS.length-1;k++){const uv=[[q,k],[q,k+1],[q+1,k+1],[q+1,k]].flatMap(([a,b])=>[(672+(k%5)*48+(b-k)*48)/CT.W,(1862+(q%3)*48+(a-q)*48)/CT.H]);ci.quad(P(q,ZS[k]),P(q,ZS[k+1]),P(q+1,ZS[k+1]),P(q+1,ZS[k]),dash,[0.8,0.6,(ZS[k]+ZS[k+1])/2],uv);}
    // pantalla de datos encastrada, con marco
    ci.hexa([[0.372,0.665,-0.535],[0.40,0.665,-0.535],[0.40,0.665,-0.185],[0.372,0.665,-0.185],[0.365,0.905,-0.535],[0.40,0.905,-0.535],[0.40,0.905,-0.185],[0.365,0.905,-0.185]],hex('#1c1f24'));
    const U0=1627/CT.W,U1=2038/CT.W,V0=1858/CT.H,V1=2040/CT.H;ci.quad([0.3705,0.68,-0.52],[0.3705,0.68,-0.20],[0.3635,0.892,-0.20],[0.3635,0.892,-0.52],[1.03,1.03,1.03],[1,0.8,-0.36],[U0,V1,U1,V1,U1,V0,U0,V0]);}
"""+s[j:]
r("ci.beam([0.96,0.83,z*0.84],[0.2,1.36,z*0.7],0.11,0.05,trim);","barra(ci,[0.97,0.84,z*0.86],[0.2,1.37,z*0.715],0.045,0.1,trim,4,12);")
r("ci.beam([0.86,0.86,z*0.74],[0.14,1.3,z*0.62],0.045,0.045,cage);","barra(ci,[0.88,0.86,z*0.755],[0.14,1.3,z*0.63],0.042,0.042,cage,2,14);barra(ci,[0.14,1.3,z*0.63],[-0.6,1.31,z*0.63],0.042,0.042,cage,2,14);elip(ci,0.14,1.3,z*0.63,0.024,0.024,0.024,cage);")
r("ci.beam([0.86,0.6,z*0.79],[-0.9,0.68,z*0.79],0.036,0.036,hex('#8e949d'));","barra(ci,[0.86,0.6,z*0.775],[-0.9,0.68,z*0.775],0.038,0.038,hex('#a2a8b1'),2,12);barra(ci,[0.86,0.86,z*0.755],[0.80,0.42,z*0.775],0.038,0.038,cage,2,12);")
r("ci.beam([0.2,1.36,z*0.7],[-0.86,1.36,z*0.7],0.08,0.06,trim);","barra(ci,[0.22,1.365,z*0.705],[-0.86,1.365,z*0.705],0.07,0.06,trim,3,12);")
r("ci.beam([0.2,1.36,-0.72],[0.2,1.36,0.72],0.1,0.06,trim);","barra(ci,[0.2,1.372,-0.72],[0.2,1.372,0.72],0.06,0.085,trim,3,14);")
r("ci.beam([0.14,1.3,-0.62],[0.14,1.3,0.62],0.045,0.045,cage);","barra(ci,[0.14,1.3,-0.63],[0.14,1.3,0.63],0.042,0.042,cage,2,14);")
r("{const mf=hex('#6f7a8a');ci.box(0.16,0.185,1.235,1.285,-0.08,0.1,dash,[dash,dash,dash,dash,dash,mf]);ci.box(0.17,0.185,1.285,1.36,0,0.02,dash);}","{const mf=hex('#8fa0b4');barra(ci,[0.175,1.262,-0.085],[0.175,1.262,0.105],0.03,0.058,hex('#22252a'),4,14);ci.quad([0.158,1.24,-0.074],[0.158,1.24,0.094],[0.158,1.284,0.094],[0.158,1.284,-0.074],mf,[1,1.26,0]);barra(ci,[0.18,1.28,0.01],[0.19,1.36,0.01],0.014,0.014,hex('#22252a'),2,8);}")
# la pantalla vieja y las franjas de cajas: la franja sigue el canto del tablero
i=s.index("  ci.box(0.385,0.39,0.66,0.90,-0.52,-0.20,hex('#12161c'));for("); j=s.index("  ci.box(0.375,0.42,0.905,0.915,-0.1,0.8,s1);",i); s=s[:i]+s[j:]
r("  ci.box(0.375,0.42,0.905,0.915,-0.1,0.8,s1);ci.box(0.375,0.42,0.89,0.90,-0.1,0.8,s2);","  barra(ci,[0.392,0.893,-0.08],[0.392,0.893,0.8],0.012,0.012,s1,3,8);barra(ci,[0.388,0.872,-0.08],[0.388,0.872,0.8],0.012,0.012,s2,3,8);")
r("ci.box(0.385,0.41,0.70,0.86,-0.08,0.2,hex('#1b1e24'));for(let k=0;k<6;k++){const z=-0.055+(k%3)*0.09,y=k<3?0.81:0.745;ci.box(0.365,0.386,y-0.018,y+0.018,z-0.014,z+0.014,hex(['#e10600','#ffcc00','#d5d9e0','#5fd38d','#d5d9e0','#ffcc00'][k]));}",
  "barra(ci,[0.386,0.775,-0.1],[0.386,0.775,0.22],0.018,0.16,hex('#24272d'),6,16);for(let k=0;k<8;k++){const z=-0.065+(k%4)*0.083,y=k<4?0.812:0.742,cc=hex(['#e10600','#ffcc00','#d5d9e0','#5fd38d','#d5d9e0','#ffcc00','#3f8cff','#d5d9e0'][k]);elip(ci,0.374,y,z,0.006,0.02,0.02,hex('#0f1114'));elip(ci,0.37,y,z,0.011,0.012,0.012,cc);barra(ci,[0.376,y-0.032,z-0.014],[0.376,y-0.032,z+0.014],0.003,0.006,hex('#c9ced6'),4,6);}")
# libreta de notas con hojas escritas
i=s.index("  ci.hexa([[0.16,0.70,0.26],[0.34,0.76,0.26]"); j=s.index("  ci.beam([0.32,0.5,0.1]",i)
s=s[:i]+"""  ci.hexa([[0.15,0.69,0.25],[0.35,0.755,0.25],[0.35,0.755,0.52],[0.15,0.69,0.52],[0.143,0.712,0.25],[0.343,0.777,0.25],[0.343,0.777,0.52],[0.143,0.712,0.52]],hex('#22252b'));
  ci.quad([0.147,0.7145,0.262],[0.147,0.7145,0.508],[0.338,0.7775,0.508],[0.338,0.7775,0.262],[1,1,1],[0.25,0,0.38],[987/CT.W,2040/CT.H,1283/CT.W,2040/CT.H,1283/CT.W,1858/CT.H,987/CT.W,1858/CT.H]);
"""+s[j:]
r("ci.beam([0.32,0.5,0.1],[0.2,0.8,0.1],0.026,0.026,hex('#2b2e33'));ci.box(0.17,0.21,0.79,0.84,0.08,0.12,hex('#5d626b'));","barra(ci,[0.32,0.5,0.1],[0.2,0.8,0.1],0.022,0.022,hex('#9aa0a8'),2,12);elip(ci,0.193,0.822,0.1,0.026,0.036,0.026,hex('#2a2d33'));")
r("ci.beam([0.0,0.55,0.18],[-0.06,0.98,0.18],0.035,0.035,hex('#b3121f'));","barra(ci,[0.0,0.55,0.18],[-0.045,0.86,0.18],0.024,0.024,hex('#9aa0a8'),2,12);barra(ci,[-0.04,0.82,0.18],[-0.06,0.99,0.18],0.036,0.036,hex('#b3121f'),2,14);")
# volante, guantes y mangas
i=s.index("  for(let k=0;k<18;k++){const a0=k/18*Math.PI*2,a1=(k+1)/18*Math.PI*2;\n    sw.beam("); j=s.index("  // grietas del parabrisas",i)
s=s[:i]+"""  {const NA=48,NB=10,q=(i,j)=>{const a=i/NA*6.28319,t=j/NB*6.28319,rr_=R+Math.cos(t)*0.0145;return [Math.sin(t)*0.0145,Math.cos(a)*rr_,Math.sin(a)*rr_];};
    for(let i=0;i<NA;i++){const am=(i+0.5)/NA*6.28319,ct=[0,Math.cos(am)*R,Math.sin(am)*R],top=i<2||i>=NA-2;for(let j=0;j<NB;j++)sw.quad(q(i,j),q(i+1,j),q(i+1,j+1),q(i,j+1),top?hex('#ffd84a'):hex('#24262b'),ct);}}
  const spk=hex('#6b717a'),su=hex('#2c3444'),gua=hex('#c8102e'),gu2=hex('#23262d');
  for(const [y,z] of [[0.012,-1],[0.012,1],[-0.95,0]])barra(sw,[0,y*R*0.3,z*0.03],[0,y*R*(z?0.3:0.98),z*R*0.95],0.007,0.034,spk,5,12);
  {const m=sw.mark();sw.cyl(0.056,0.05,-0.018,0.012,24,hex('#2f333a'),hex('#3a3f47'));sw.xform(m,(v,n)=>[-v[1],v[0],v[2]]);disco(sw,-0.0135,0,0,0.026,hex('#b3121f'),-1);
   for(const [y,z,c] of [[0.032,-0.032,'#ffcc00'],[0.032,0.032,'#5fd38d'],[-0.032,-0.032,'#3f8cff'],[-0.032,0.032,'#d5d9e0']])elip(sw,-0.013,y,z,0.006,0.008,0.008,hex(c));}
  for(const sg of [-1,1]){const z=sg*R; // mano cerrada sobre el aro: dorso, cuatro dedos, pulgar y manga del mono
    elip(sw,0.012,-0.002,z+sg*0.022,0.03,0.045,0.024,gua);elip(sw,-0.012,-0.006,z+sg*0.026,0.028,0.044,0.02,gua);
    for(let k=0;k<4;k++){const y=0.031-k*0.0205;elip(sw,0.012,y,z-sg*0.004,0.024,0.0115,0.024,gua);elip(sw,-0.013,y-0.001,z-sg*0.013,0.0165,0.0105,0.0155,gu2);}
    elip(sw,-0.024,0.028,z-sg*0.012,0.012,0.028,0.012,gua);elip(sw,-0.018,0.006,z+sg*0.006,0.016,0.026,0.018,gua);
}
  const brz=new Geo();barra(brz,[0,0,0],[0.05,0,0],0.056,0.056,hex('#f3f1ea'),2.4,18);barra(brz,[0.042,0,0],[0.62,0,0],0.066,0.066,su,2.2,20,0.115);barra(brz,[0.058,0,0],[0.074,0,0],0.075,0.075,s1,2.2,18);suaviza(brz,0.6);
"""+s[j:]
# la carrocería vista desde dentro lleva su decoración y sus caras suaves
r("  const ck=new Geo();\n  for(let i=0;i<b.p.length;i+=9)","  calcaUV(b,[[casco0,cascoA,0],[cascoA,casco1,1],[casco1,casco2,2]],xB,xF);suaviza(b,0.62);suaviza(ci,0.72);suaviza(sw,0.6);\n  const ck=new Geo();\n  for(let i=0;i<b.p.length;i+=9)")
r("  calcaUV(b,[[casco0,cascoA,0],[cascoA,casco1,1],[casco1,casco2,2]],xB,xF);suaviza(b,0.62);suaviza(w,0.8);\n","  suaviza(w,0.8);\n")
# barra de sección redondeada (superelipse) entre dos puntos; w: grueso, h: alto, e: 2 redonda, 4 o más casi cuadrada; k2: escala de la punta
r("function disco(g,x,y,z,r,col,dir){","""function barra(g,a,b,w,h,col,e,n,w2){const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=Math.hypot(...d)||1;d[0]/=l;d[1]/=l;d[2]/=l;let u=Math.abs(d[1])>0.95?[1,0,0]:[0,1,0];
  let s=[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]],sl=Math.hypot(...s);s=s.map(v=>v/sl);u=[s[1]*d[2]-s[2]*d[1],s[2]*d[0]-s[0]*d[2],s[0]*d[1]-s[1]*d[0]];const kk=w2?w2/w:1;
  const P=(q,i,k)=>{const t=(i+0.5)/n*6.28319,c=Math.cos(t),z=Math.sin(t),x=Math.sign(c)*Math.pow(Math.abs(c),2/e)*w/2*k,y=Math.sign(z)*Math.pow(Math.abs(z),2/e)*h/2*k;return [0,1,2].map(j=>q[j]+s[j]*x+u[j]*y);},m=[0,1,2].map(j=>(a[j]+b[j])/2);
  for(let i=0;i<n;i++){g.quad(P(a,i,1),P(a,i+1,1),P(b,i+1,kk),P(b,i,kk),col,m);g.tri(a,P(a,i,1),P(a,i+1,1),col,m);g.tri(b,P(b,i,kk),P(b,i+1,kk),col,m);}}
function disco(g,x,y,z,r,col,dir){""")
r("    g.clearRect(0,0,6,6);\n","""    { // fibra de carbono, hoja de notas y pantalla de datos
      g.save();g.beginPath();g.rect(668,1854,304,190);g.clip();for(let y=0;y<48;y++)for(let x=0;x<76;x++){const o=(x+y)%4<2;g.fillStyle=o?'rgba(16,18,22,0.5)':'rgba(130,138,150,0.1)';g.fillRect(668+x*4,1854+y*4,4,4);}g.restore();
      g.fillStyle='#f3ecd2';g.fillRect(983,1854,304,190);g.strokeStyle='rgba(70,110,170,0.35)';g.lineWidth=1.5;for(let y=0;y<7;y++){g.beginPath();g.moveTo(985,1880+y*25);g.lineTo(1285,1880+y*25);g.stroke();}
      g.font='700 25px Kalam,cursive';g.textAlign='left';g.fillStyle='#1b2556';['L4 long  60','! HP right','R3 into L5','80  crest','L2  dont cut','R6 long 100'].forEach((q,k)=>g.fillText(q,1000+(k%2)*8,1868+k*30));
      g.fillStyle='#0b0f14';g.fillRect(1621,1854,423,190);g.fillStyle='#12202b';g.fillRect(1630,1862,405,40);txt('BORN TO RALLY',1735,1884,26,'#ffcc00','center','italic 900');txt('STAGE',1980,1884,24,'#7f93a5','center','800');
      [['OIL','92°',0.62,'#5fd38d'],['H2O','88°',0.55,'#5fd38d'],['FUEL','31 L',0.48,'#ffcc00'],['BOOST','1.4',0.8,'#ff5a3c']].forEach(([a,v,k,c],i)=>{const x=1640+(i%2)*200,y=1922+(i>>1)*58;txt(a,x,y,21,'#8ea2b4','left','700');txt(v,x+178,y,27,'#eef3f7','right','800');g.fillStyle='#1d2a35';g.fillRect(x,y+17,178,10);g.fillStyle=c;g.fillRect(x,y+17,178*k,10);});}
    g.clearRect(0,0,6,6);
""")

r("wheel:GL.fromGeo(sw),","wheel:GL.fromGeo(sw),brazo:GL.fromGeo(brz),")
# brazos: de la muñeca (que sigue al volante) al codo (fijo)
r("gl.uniformMatrix4fv(p.u.uModel,false,CM5);GL.draw(C.wheel);","""gl.uniformMatrix4fv(p.u.uModel,false,CM5);GL.draw(C.wheel);
  for(const sg of [-1,1]){const h=[-0.024,-0.03,sg*(0.16+0.026)],w=[0,1,2].map(k=>CM4[k]*h[0]+CM4[4+k]*h[1]+CM4[8+k]*h[2]+CM4[12+k]),e=[-0.34*C.S[0],0.66*C.S[1],C.sw[2]+sg*0.34];
    let d=[e[0]-w[0],e[1]-w[1],e[2]-w[2]],l=Math.hypot(...d);d=d.map(v=>v/l);let u=[-d[0]*d[1],1-d[1]*d[1],-d[2]*d[1]];l=Math.hypot(...u)||1;u=u.map(v=>v/l);
    M4.basis(d,u,[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]],w,CM1);M4.mul(CM3,CM1,CM5);gl.uniformMatrix4fv(p.u.uModel,false,CM5);GL.draw(C.brazo);}""")
r("calca=0.0;","calca=0.0;vec3 luz=vec3(0.0);")
r("if(uDet>3.5){calca=tx.a;","if(uDet>3.5){calca=tx.a;if(vC.r>1.01&&vC.r<1.045)luz=tx.rgb;")
r("vec3 c=mix(b*lt+sp,vC,em);","vec3 c=mix(b*lt+sp,vC,em)+luz*0.8;")
