# Lista de todas las fotos: escribe tomas.json (lo lee foto.js). c = respecto al carro: e ojo, t objetivo [adelante, lado, alto], f apertura
import json,os;c=dict;P=c(season='primavera');O=c(season='otono');J=[]
H=c(w=960,h=540);V=c(w=540,h=675);R=c(w=540,h=960);Q=c(w=630,h=500);B=c(w=960,h=320)
def t(id,z,st,car,m,e,g,f,**k): J.append(c(id=id,st=st,car=car,m=m,cams=[c(e=e,t=g,f=f)],**z,**k))
# portadas
t('A',Q,'portugal','r2',1326,[4.7,2.6,-.45],[.2,.1,1.75],.86,o=P,mud=.5)
t('Bt',Q,'portugal','lince',1000,[5,0,.9],[0,0,1.75],.86,o=P,mud=1)
t('Bn',Q,'nieve','lince',1900,[5,0,.9],[0,0,1.75],.86,mud=1,limpia=1)
t('C',Q,'nieve','lino',1400,[4.6,2.2,.5],[.1,0,1.75],.84,o=c(night=True))
t('banner',B,'portugal','r2',1326,[4.7,2.6,-.35],[.2,2.2,.8],.62,o=P,mud=.5)
t('reel',R,'portugal','lince',1326,[5.4,2.9,-.6],[.2,0,.75],1.02,o=P,mud=.5)
# horizontales
t('h-salto-portugal',H,'portugal','r1',1326,[5.4,3.0,-.9],[.4,.3,.6],.8,o=P,mud=.45)
t('h-salto-suecia',H,'suecia','lanza',838,[3.5,-6.5,.4],[.3,0,.8],.78)
t('h-aurora',H,'nieve','lanza',1400,[5.2,2.6,.6],[0,0,1.1],.8,o=c(night=True))
t('h-nieve',H,'nieve','r2',432,[5.5,-3.6,.9],[0,0,.7],.74,mud=.85)
t('h-montecarlo',H,'montecarlo','lince',1425,[5.6,3.0,.9],[0,0,.9],.82)
t('h-montecarlo-tunel',H,'montecarlo','lince',1090,[-6.8,1.4,1.7],[4,0,1.5],.95)
t('h-montecarlo-noche',H,'montecarlo','lince',1350,[-6.8,1.4,1.7],[4,0,1.3],.95,o=c(night=True,rev=True))
t('h-desierto',H,'desierto','lino',900,[-5.6,3.6,.9],[0,0,.7],.8,mano=1,mt=70)
t('h-casa-amarilla',H,'finlandia','rayo',640,[-6.6,1.7,1.4],[4,0,1.2],.9,mud=.5)
t('h-lluvia',H,'vallserena','r1',500,[5.5,3.6,.9],[0,0,.7],.76,o=c(rain=True))
t('h-choque',H,'bosque','lino',1150,[4.6,3.4,1.3],[.3,0,.6],.78,choque=[-1,4],danos=1)
t('h-lodo',H,'portugal','fiera',1000,[5.0,3.5,1.0],[.3,0,.6],.7,o=P,mud=1)
t('h-otono',H,'colinas','lince',900,[5.6,3.2,.7],[0,0,.7],.74,o=O,mano=-1,mt=60)
# verticales
t('v-limpio',c(w=540,h=400),'portugal','lino',1000,[4.8,3.3,1.0],[.2,0,.72],.72,o=P,mud=0)
t('v-lodo',c(w=540,h=400),'portugal','lino',1000,[4.8,3.3,1.0],[.2,0,.72],.72,o=P,mud=1)
t('v-nieve',V,'nieve','lince',432,[4.6,-3.0,.85],[.1,0,.95],1.0,mud=1)
t('v-choque',V,'bosque','r2',1150,[4.4,3.3,1.3],[.4,0,1.0],1.05,choque=[-1,4],danos=1)
t('v-suecia',V,'suecia','lanza',838,[3.6,-6.2,.0],[.3,0,1.3],1.0)
t('v-reto',V,'asfalto','rayo',1300,[5.0,-3.0,.7],[0,0,1.5],1.0,o=O)
t('v-tierra',V,'portugal','r1',1318,[5.2,2.8,-.7],[.2,0,1.1],1.0,o=P,mud=.5)
t('v-asfalto',V,'montecarlo','lince',1425,[5.4,2.9,.9],[0,0,1.75],1.05)
t('v-montecarlo-noche',V,'montecarlo','lince',1350,[-6.6,1.4,1.7],[4,0,1.8],1.1,o=c(night=True,rev=True))
t('v-arena',V,'desierto','lino',900,[-5.6,3.6,1.0],[0,0,1.0],1.05,mano=1,mt=70)
t('v-noche',V,'nieve','lanza',1400,[4.9,2.4,.5],[0,0,1.6],1.0,o=c(night=True))
t('v-nieve2',V,'nieve','r2',432,[5.2,-3.4,.9],[0,0,1.1],1.0,mud=.85)
t('v-lodo-alto',V,'portugal','fiera',1000,[4.7,-3.0,.85],[.1,0,1.0],1.0,o=P,mud=1)
# franjas con varios carros (portada D, cabecera y reel): misma cámara, un carro y un tramo por franja
Z=c(w=360,h=500)
for k,st,m,o,mu in [('r1','desierto',1100,{},.3),('r2','portugal',1000,P,.5),('lince','nieve',1900,{},.5),('lino','bosque',1500,O,.3),('lanza','portugal',1000,P,.3),('fiera','desierto',1100,{},.3)]:
  t('z-'+k,Z,st,k,m,[4.9,1.7,.75],[0,0,1.7],.8,o=o,mud=mu,limpia=1)
# los 11 carros
for st,o,m,L in [('desierto',{},1100,'r1a lincea'),('portugal',P,1000,'r2a lanzaa'),('bosque',O,1500,'fieraa'),('asfalto',{},1300,'linob rayob'),('colinas',{},1200,'colosoa centellaa saetaa coyotea')]:
  for k in L.split(): t('c-'+k[:-1],c(w=480,h=270,x=.75),st,k[:-1],m,[5.0,3.4 if k[-1]=='a' else -3.4,1.0],[.2,0,.62],.56,o=o,limpia=1,mud=0)
t('ancha-fiera',c(w=540,h=104,x=1.5),'bosque','fiera',1500,[5.0,3.4,1.0],[.2,-.5,.62],.34,o=O,limpia=1,mud=0)
next(a for a in J if a['id']=='A')['cams'][0]['lib']=2  # portada oficial: Nopal R2 con la librea ERAGames 20
# libreas: todas las de cada carro (libreas.json las nombra)
for a in J:
  if a['id']=='A': J.append(dict(a,id='lib-salto',cams=[dict(a['cams'][0],n=str(i),lib=i) for i in range(5)]))
LIB=dict(r1=15,lince=15,r2=5,lanza=4,fiera=5,lino=5,rayo=6,centella=4,coloso=4,saeta=4,coyote=4)
for a in list(J):
  k=a['id'][2:]
  if a['id'].startswith('c-'): J.append(dict(a,id='lib-'+k,x=.5,cams=[dict(a['cams'][0],n=str(i),lib=i) for i in range(LIB[k])]))
json.dump(J,open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'tomas.json'),'w'),separators=(',',':'))
