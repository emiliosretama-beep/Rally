"""Junta los bucles de banco.py en un mp3 por motor y escribe motor-data.js (lo que va dentro del juego).
uso: python3 armar.py carpeta_grabaciones carpeta_con_b_<motor> motor-data.js"""
import sys,os,json,glob,base64,subprocess,wave,numpy as np
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from banco import lee,paso,F2,SR,M
src,bs,out=sys.argv[1:4];G=int(.07*SR);D={};tot=0;SIN_MEDIR=();KF,KC=64,56 # kbps por fuera y en cabina: el ruido de la compresión queda bien por debajo del motor, sobre todo hasta 4 kHz
def plancha(b,fuerza=.9):
    """quita los cambios de color dentro de un bucle: cada banda queda igual de fuerte de principio a fin. Son los que se reconocen cuando vuelve"""
    n=len(b);N=1024;H=256;m=int(np.ceil(n/H));p=np.round(np.arange(m)*n/m).astype(int);w=np.hanning(N+1)[:N];X=np.array([np.fft.rfft(b[(k+np.arange(N)-N//2)%n]*w) for k in p]);f=np.fft.rfftfreq(N,1/SR);ed=np.geomspace(60,18000,19);G=np.ones((m,len(ed)+1))
    B=np.digitize(f,ed)
    for q in range(len(ed)+1):
        i=B==q
        if not i.any():continue
        e=np.sqrt((np.abs(X[:,i])**2).mean(1)+1e-12);e=np.array([np.mean(e[(np.arange(t-3,t+4))%m]) for t in range(m)]);G[:,q]=np.clip((np.sqrt((e**2).mean())/e)**fuerza,.2,5)
    c=np.concatenate([[40],np.sqrt(ed[1:]*ed[:-1]),[19000]]);c=np.concatenate([[30],c])[:G.shape[1]];y=np.zeros(n);u=np.zeros(n)
    for k in range(m):
        z=np.fft.irfft(X[k]*np.exp(np.interp(np.log(np.maximum(f,20)),np.log(np.maximum.accumulate(c)+np.arange(len(c))*1e-6),np.log(G[k]))))*w;i=(p[k]+np.arange(N)-N//2)%n;np.add.at(y,i,z);np.add.at(u,i,w*w)
    y/=np.maximum(u,1e-6);return y/np.sqrt((y*y).mean())*np.sqrt((b*b).mean())
def une(tr,nombre,kb):
    """un clic marca el principio (cada navegador deja un hueco distinto al abrir un mp3); cada bucle va con sus bordes repetidos"""
    global tot
    x=[np.zeros(3000)];x[0][2000]=1.0;n=3000;pos=[]
    for b,ciclo in tr:
        if ciclo:y=np.concatenate([b[-G:],b,b[:G]]);pos.append([n+G-2000,len(b)])
        else:y=np.concatenate([np.zeros(600),b,np.zeros(600)]);pos.append([n+600-2000,len(b)])
        x.append(y);n+=len(y)
    x=np.concatenate(x);w=f'{bs}/{nombre}.wav';h=wave.open(w,'wb');h.setparams((1,2,SR,0,'NONE',''));h.writeframes((np.clip(x,-1,1)*32000).astype('<i2').tobytes());h.close()
    m=w[:-4]+'.mp3';subprocess.run(['ffmpeg','-loglevel','error','-y','-i',w,'-c:a','libmp3lame','-b:a',f'{kb}k',m],check=True);tot+=os.path.getsize(m);return pos,base64.b64encode(open(m,'rb').read()).decode()
for k in M:
    if k not in SIN_MEDIR:continue # todos los carros usan ya la suya medida: las genéricas quedan de ingrediente
    d=json.load(open(f'{bs}/b_{k}/idx.json'))[k];tr=[];et=[]
    for lado in ('gas','suelto'):
        if k=='boxer' and lado=='gas': # bóxer del banco de potencia, con los armónicos del escape de un bóxer turbo de rally a 4760 vueltas (los medios órdenes dan el borboteo)
            x=lee(f'{src}/sub_esc5k.ogg');N=1<<19;P=np.abs(np.fft.rfft(x[:N]*np.hanning(min(N,len(x))),N))*2/N;q=39.7*N/F2;ref=np.array([P[int(q*h)-12:int(q*h)+13].max() for h in range(1,25)]);ref/=np.sqrt((ref**2).sum());L=json.load(open(f'{bs}/b_boxer4/idx.json'))['boxer4']['gas'];Z=[]
            for r,n in L:
                y=np.load(f'{bs}/b_boxer4/boxer4_gas_{r}.npy').astype(float);Y=np.fft.rfft(y);c=int(round(n*r/120/SR));Z.append((r,Y,c,n,np.array([abs(Y[c*h]) for h in range(1,25)])))
            m=np.mean([z[4]/np.sqrt((z[4]**2).sum()) for z in Z if 4000<z[0]<6000],0);W=np.clip(ref/m,.18,5.6)
            for r,Y,c,n,_ in Z:
                o=np.arange(len(Y))/c;g=np.interp(o,np.arange(0,26),np.concatenate([[W[0]*.5],W,[1.]]));y=np.fft.irfft(Y*g,n);tr.append((y/np.sqrt((y*y).mean()),1));et.append(('gas',r))
            continue
        for r,L in sorted(d.get(lado,[])):tr.append((np.load(f'{bs}/b_{k}/{k}_{lado}_{r}.npy').astype(float),1));et.append((lado,r))
    tr=[(plancha(b),c) for b,c in tr];pk=max(np.percentile(np.abs(b),99.95) for b,_ in tr);pos,a=une([(np.tanh(b/pk*1.1)*.8,c) for b,c in tr],k,KC if k=='cabina' else KF);o={'a':a}
    for (lado,r),p in zip(et,pos):o.setdefault(lado,[]).append([r]+p)
    D[k]=o
# Rally2 y Rally1: los mismos bucles reales, moldeados con las medidas de cada uno (medidas.json, ver parecer.py)
from parecer import moldea
MED=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'medidas.json')))
CARROS=(('r2a','rally','r2a_fuera',1.2),('r2b','rally','r2b_fuera',1.2),('r2ac','cabina','r2a_cabina',1),('r2bc','cabina','r2b_cabina',1),('r1a','rally','r1a_fuera',1.4),('r1b','rally','r1b_fuera',1.4),('r1ac','cabina','r1a_cabina',1.08),('r1bc','cabina','r1b_cabina',1.08),('r3a','seis','r3a_fuera',1),('r3ac','seis','r3a_cabina',1),('r4a','seis','r4a_fuera',1.08),('r4ac','seis','r4a_cabina',1.08),('r4b','rally','r4b_fuera',1.02),('r4bc','cabina','r4b_cabina',1),('q5','seis','q5_fuera',1.06),('q5c','seis','q5_cabina',1.06),('bx','boxer4','bx_fuera',1.1),('bxc','cabina','bx_cabina',1),('v6','seis','v6_fuera',1.02),('v6c','seis','v6_cabina',1.02),('f6','flat6','f6_fuera',1),('f6c','flat6','f6_cabina',1),('c4','rally','c4_fuera',1.28),('c4c','cabina','c4_cabina',1.04),('mi','rally','mi_fuera',1.2),('mic','cabina','mi_cabina',1),('l6','rally','l6_fuera',1.2),('l6c','cabina','l6_cabina',1),('y1','rally','y1_fuera',1.4),('y1c','cabina','y1_cabina',1.08),('y2','seis','y2_fuera',1),('y2c','seis','y2_cabina',1)) # el Rally3 es de tres cilindros: la mitad de un seis
def carro(z):
    nm,base,med,q=z;antes=tot
    d=json.load(open(f'{bs}/b_{base}/idx.json'))[base];tr=[];et=[]
    for lado in ('gas','suelto'):
        for r,n in sorted(d[lado]):
            v=int(r*q)
            if v<1900 or v>8700:continue
            b=np.load(f'{bs}/b_{base}/{base}_{lado}_{r}.npy').astype(float);m=int(round(n/q));b=np.interp(np.arange(m)*n/m,np.arange(n+1),np.append(b,b[0]));tr.append((moldea(b,v,MED[med],lado),1));et.append((lado,v))
    tr=[(plancha(b),c) for b,c in tr];pk=max(np.percentile(np.abs(b),99.95) for b,_ in tr);pos,a=une([(np.tanh(b/pk*1.1)*.8,c) for b,c in tr],nm,KC if nm.endswith('c') else KF);o={'a':a}
    for (lado,v),p in zip(et,pos):o.setdefault(lado,[]).append([v]+p)
    return nm,o,tot-antes
from multiprocessing import Pool
with Pool(4) as P: # uno por núcleo
    for nm,o,t in P.map(carro,CARROS,1):D[nm]=o;tot+=t
# silbido de una caja de rally de verdad: se sigue su línea, se deja a tono fijo (2200 Hz) y conserva su temblor
x=lee(f'{src}/volvo_int.ogg')[int(40*F2):int(50*F2)];n=16384;w=np.hanning(n);fr=np.arange(n//2+1)*F2/n;q=(fr>2140)&(fr<2300);S=[];h=2048
for i in range(0,len(x)-n,h):
    v=np.abs(np.fft.rfft(x[i:i+n]*w))[q];S.append(np.log(v/np.median(v)))
S=np.array(S);J=np.arange(S.shape[1]);pen=.5*np.abs(J[:,None]-J[None]);d=S[0];B=[]
for v in S[1:]:g=d[None]-pen;a=g.argmax(1);B.append(a);d=g.max(1)+v
c=[int(d.argmax())]
for a in B[::-1]:c.append(int(a[c[-1]]))
f=np.interp(np.arange(len(x)),np.arange(len(c))*h+n//2,paso(fr[q][np.array(c[::-1])],3));z=x*np.exp(-2j*np.pi*np.cumsum(f)/F2);k=int(F2/45);z=paso(z.real,k)+1j*paso(z.imag,k);z=z[::2][int(1*SR):int(9*SR)];n,X=int(4*SR),int(1*SR);u=np.linspace(0,1,X);l=z[X:X+n].copy();gi=np.angle((l[-X:]*np.conj(z[:X])).sum());l[-X:]=l[-X:]*np.cos(u*np.pi/2)+z[:X]*np.exp(1j*gi)*np.sin(u*np.pi/2)
l=l*np.exp(1j*gi*0);t=np.arange(n);y=(l*np.exp(2j*np.pi*round(2200*n/SR)*t/n)*np.exp(-1j*gi*t/n)).real;y/=np.percentile(np.abs(y),99.9);pos,a=une([(np.tanh(y)*.85,1)],'silbo',80);D['silbo']={'a':a,'lim':pos[0]}
# explosiones de un antilag y el limitador de salida de un bóxer turbo
x=lee(f'{src}/797835.ogg')[::2];tr=[]
for t in (1.58,2.19,5.29,1.23):
    a=int((t-.012)*SR);b=x[a:a+int(.34*SR)].copy();b/=np.abs(b).max();b*=np.minimum(1,np.arange(len(b))/200)*np.exp(-np.arange(len(b))/SR*7);b[-800:]*=np.linspace(1,0,800);tr.append((b*.9,0))
y=lee(f'{src}/369797.ogg')[::2];a,n,X=int(22.0*SR),int(2.3*SR),int(.25*SR);b=y[a:a+n+X].copy();u=np.linspace(0,1,X);l=b[X:].copy();l[-X:]=l[-X:]*np.cos(u*np.pi/2)+b[:X]*np.sin(u*np.pi/2);l/=np.percentile(np.abs(l),99.9);tr.append((np.tanh(l)*.85,1))
# explosiones sueltas de dos escapes de verdad (antilag y subida de montaña): el juego las dispara una por ciclo al soltar el gas
ch=[]
for f,t0,t1,n in (('797835',.2,.75,14),('797835',1.0,2.9,8),('797835',4.6,8.2,8),('814880',44.9,47.2,16)):
    x=lee(f'{src}/{f}.ogg')[int(t0*F2):int(t1*F2)];y=x-paso(x,int(F2/180));e=paso(np.abs(y),int(.002*F2));q=e.copy();P=[]
    for _ in range(60):
        i=int(q.argmax())
        if q[i]<e.max()*.12 or len(P)>=n:break
        q[max(0,i-int(.011*F2)):i+int(.011*F2)]=0
        if int(.004*F2)<i<len(x)-int(.06*F2):P.append(i)
    for i in P:
        a=i-int(.0035*F2);sig=min([p for p in P if p>i+int(.008*F2)]+[i+int(.055*F2)])-int(.004*F2);b=y[a:min(sig,a+int(.05*F2))][::2].copy();m=len(b);b*=np.minimum(1,np.arange(m)/50)*np.minimum(1,(m-np.arange(m))/(m*.4));b/=np.abs(b).max()+1e-9;ch.append((b*.9,0))
# al micrófono de esas dos les faltaba el chasquido: se les da el reparto por octavas medido en cinco frenadas de Rally1 y Rally2 (dB)
OC=np.array([31,63,125,250,500,1000,2000,4000,8000,16000]);META=np.array([-28,-12,-3,-3,-2,-1,-4,-10,-19,-34]);NF=8192;fq=np.fft.rfftfreq(NF,1/SR);oct_=lambda P:np.array([10*np.log10(P[(fq>=o/1.414)&(fq<o*1.414)].sum()+1e-9) for o in OC])
ch2=[]
for b,_ in ch:
    m=len(b);y=np.concatenate([np.zeros(200),b])
    for _ in range(3): # cada uno por separado, en tres pasadas
        g=META-oct_(np.abs(np.fft.rfft(y,NF))**2);g=np.clip(g-np.median(g[2:8]),-20,20);y=np.fft.irfft(np.fft.rfft(y,NF)*10**(np.interp(np.log(np.maximum(fq,20)),np.log(OC),g)/20),NF)[:m+260]
    y=y[140:140+m+60];y*=np.minimum(1,np.arange(len(y))/40)*np.minimum(1,(len(y)-np.arange(len(y)))/(len(y)*.35));ch2.append((np.tanh(y/np.abs(y).max()*1.6)*.9,0))
ch=ch2
# los truenos grandes: cuatro de antilag y tres de un escape de calle con mapa de explosiones (CC BY 4.0)
x=lee(f'{src}/873008.ogg');y=x-paso(x,int(F2/150));e=paso(np.abs(y),int(.004*F2));gr=[]
for t in (4.18,4.32,4.60,5.21):
    i=int((t-.05)*F2)+int(e[int((t-.05)*F2):int((t+.05)*F2)].argmax());a=i-int(.006*F2);b=x[a:a+int(.42*F2)][::2].copy();m=len(b);b*=np.minimum(1,np.arange(m)/60)*np.exp(-np.arange(m)/SR*6)*np.minimum(1,(m-np.arange(m))/(m*.3));gr.append((b/np.abs(b).max()*.9,0))
tr=tr[:4]+gr+tr[4:]
pos,a=une(tr+ch,'golpes',112);D['golpes']={'a':a,'pops':pos[:8],'lim':pos[8],'chis':pos[9:]};print('explosiones',len(ch),'%.0f ms de media'%(1000*np.mean([len(c[0]) for c in ch])/SR))
# grava golpeando el piso, oída desde dentro
t0=float(os.environ.get('GRAVA','0'));y=lee(f'{src}/784177.ogg')[::2];a,n,X=int(t0*SR),int(4*SR),int(.5*SR);b=y[a:a+n+X].copy();u=np.linspace(0,1,X);l=b[X:].copy();l[-X:]=l[-X:]*np.cos(u*np.pi/2)+b[:X]*np.sin(u*np.pi/2);L_=np.fft.rfft(l);fq=np.arange(len(L_))*SR/len(l);l=np.fft.irfft(L_*(fq/(fq+110))**3,len(l));l/=np.percentile(np.abs(l),99.9);pos,a=une([(np.tanh(l)*.85,1)],'grava',80);D['grava']={'a':a,'lim':pos[0]}
js='/* Motores de verdad: grabaciones de Freesound y de la colección gratuita de Sonniss (cabina: «Interior Rally Racing Car», efksound, CC BY 3.0, cambiada; ver docs/CREDITOS-SONIDO.md), cortadas por tools/motor. [vueltas, inicio, largo] */const MOTB='+json.dumps(D,separators=(',',':'))+';';open(out,'w').write(js);print('mp3 %d KB, js %d KB'%(tot/1024,len(js)/1024),{k:[len(v.get('gas',[])),len(v.get('suelto',[]))] for k,v in D.items()})
