"""Convierte grabaciones de motores de verdad (CC0) en bucles a vueltas fijas.
Se sigue el tono del motor a lo largo de una aceleración, se 'plancha' en ángulo de cigüeñal y se cortan ciclos enteros.
uso: python3 banco.py carpeta_grabaciones salida [motor ...]      necesita numpy y ffmpeg"""
import sys,os,json,subprocess,numpy as np
SR=44100;F2=SR*2
# por lado, una lista de trozos: (grabación, orden, puntos (segundo, Hz) de la línea que se sigue, vueltas desde y hasta, largo del bucle en segundos)
# orden: cuántas veces por vuelta del cigüeñal late esa línea
M={
 'boxer4':dict(gas=[('183654',2,[(5.1,74),(23.2,249)],2280,7300,1)],suelto=[('183654',2,[(23.45,240),(24.45,146),(25.1,110),(26.2,72)],2200,6100,.6)]),
 'seis':dict(gas=[('496171',3,[(11.4,161),(18.3,184),(20.5,239),(22.7,291),(25.35,418)],3300,8150,1)],suelto=[('496171',3,[(25.75,395),(27.1,245),(28.7,118)],2430,7700,.6)]),
 'cuatro':dict(gas=[('141240',2,[(44.6,114),(49.4,193)],3500,5650,1)]),
 # auto de rally con el micrófono en el escape: por fuera, los modernos
 'rally':dict(gas=[('corolla_esc',2,[(78.0,37),(80.16,75),(82.05,146)],1250,3300,.5),('corolla_esc',2,[(83.25,121),(85.45,183)],3750,5450,.9),('corolla_esc',2,[(86.3,156),(88.6,194)],5750,5750,1)],
   suelto=[('corolla_esc',2,[(96.5,176),(99.9,151),(105.0,120)],3650,5250,1),('corolla_esc',2,[(108.7,102),(111.2,88),(112.3,71)],2250,3050,.6)]),
 # seis cilindros opuestos, de los setenta, a fondo y soltando
 'flat6':dict(gas=[('st_motor',1.5,[(122.6,70),(125.87,112),(130.0,152),(131.6,186)],2850,7300,.9)],suelto=[('st_motor',1.5,[(139.6,142),(142.0,134),(144.8,106)],4300,5650,.9),('st_motor',1.5,[(66,108),(90,92),(112,77)],3100,3800,1.2)]),
 # bóxer turbo bajando de vueltas; con gas se arma en armar.py
 'subaru':dict(suelto=[('legacy_designed',2,[(24.65,210),(26.3,130),(27.6,68)],2100,6200,.5)]),
 'turbo4':dict(gas=[('669622',2,[(3.65,104),(4.4,152),(5.3,216)],3150,4100,.7),('669622',2,[(5.95,141),(7.8,207)],4250,6200,.9)]),
 'cabina':dict(gas=[('193679',2,[(89.5,80),(90.1,140),(90.75,225)],2700,3500,.4),('193679',2,[(57.35,128),(59.7,179),(62.1,232)],3850,6900,1),('193679',2,[(93.9,216),(96.3,270)],7300,8000,.9)],
   suelto=[('193679',2,[(76,64),(84,64)],1920,1920,1.6),('193679',2,[(49.85,185),(50.2,122),(50.7,77)],2500,5000,.4),('193679',2,[(48.75,234),(49.68,197)],5950,6950,.55)]),
}
def lee(f):
    r=subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(F2),'-f','f32le','-'],capture_output=True);return np.frombuffer(r.stdout,np.float32).astype(float)
def paso(x,n):
    """suaviza (tres medias móviles seguidas, rápido aunque n sea grande)"""
    n=max(1,int(n)//2)
    for _ in range(3):
        c=np.cumsum(np.concatenate([[0.],np.pad(x,(n,n),'edge')]));x=(c[2*n+1:]-c[:-2*n-1])/(2*n+1)
    return x
def sigue(x,ord_,an):
    """frecuencia del cigüeñal en cada muestra del trozo; devuelve (inicio, fase en vueltas)"""
    t0,t1=an[0][0],an[-1][0];a=int(t0*F2);n=int((t1-t0)*F2);t=np.arange(n)/F2+t0;fc=np.interp(t,[p[0] for p in an],[p[1] for p in an])/ord_
    # 1) suma de armónicos cerca de la línea dibujada a mano
    N=16384;H=2048;c=[];tc=[]
    for i in range(0,n,H):
        s=a+i-N//2
        if s<0 or s+N>len(x):continue
        P=np.log(np.abs(np.fft.rfft(x[s:s+N]*np.hanning(N),N*4))+1e-3);b=F2/(N*4);f0=fc[i];cs=np.linspace(.9,1.1,81);v=[sum(P[int(round(f0*q*k/b))] for k in (ord_/2,ord_,ord_*1.5,ord_*2,ord_*3)) for q in cs];c.append(v);tc.append(i)
    c=np.array(c);c=(c-c.mean(1,keepdims=True))/(c.std(1,keepdims=True)+1e-9);D=c[0].copy();B=[];J=np.arange(81);pen=0.12*np.abs(J[:,None]-J[None,:])
    for k in range(1,len(c)):
        S=D[None,:]-pen;q=S.argmax(1);B.append(q);D=S.max(1)+c[k]
    p=[D.argmax()]
    for q in B[::-1]:p.append(q[p[-1]])
    p=np.array(p[::-1]);r=np.interp(np.arange(n),tc,paso(np.linspace(.9,1.1,81)[p],2));fc=paso(fc*r,int(.05*F2));y=x[a:a+n];fase=np.cumsum(fc)/F2
    # 2) se afina con la fase del armónico más fuerte
    for bw in (6,4,3):
        z=y*np.exp(-2j*np.pi*ord_*fase);w=int(F2/bw/2);k=np.hanning(2*w+1);k/=k.sum();L=1<<int(np.ceil(np.log2(n+2*w+1)));z=np.fft.ifft(np.fft.fft(z,L)*np.fft.fft(k,L))[w:w+n];d=np.unwrap(np.angle(z));fase=fase+paso(d,w//2)/(2*np.pi*ord_)
    return y,fase
def bucles(x,ord_,an,rpms,dur,ref=None):
    y,fase=sigue(x,ord_,an);fr=np.gradient(paso(fase,400))*F2*60;out=[];lo,hi=np.percentile(fr,2),np.percentile(fr,98)
    for R in rpms:
        if R<lo*.93 or R>hi*1.07:continue
        i=int(np.argmin(np.abs(paso(fr,2000)-R)));cic=max(4,int(round(dur*R/120)));X=max(2,int(round(cic*.28)));tot=(cic+X)*2;c=fase[i];p0=np.clip(c-tot/2,fase[0]+.01,fase[-1]-tot-.01)
        if p0<fase[0]:continue
        p0=2*np.ceil(p0/2) if 2*np.ceil(p0/2)+tot<fase[-1] else p0
        L=int(round(cic*120/R*SR));Lx=int(round(X*120/R*SR));ph=p0+np.arange(L+Lx)*(cic*2/L);tt=np.interp(ph,fase,np.arange(len(fase)));q=np.interp(tt,np.arange(len(y)),y)
        e=np.sqrt(paso(q*q,int(.05*SR))+1e-9);q=q/e*e.mean() # quita el vaivén de volumen de la grabación
        u=np.linspace(0,1,Lx);b=q[Lx:].copy();b[-Lx:]=b[-Lx:]*np.cos(u*np.pi/2)**1.4+q[:Lx]*np.sin(u*np.pi/2)**1.4
        # forma media de un ciclo, para que los bucles vecinos vayan a la par
        m=np.interp(np.linspace(0,L,cic*512,endpoint=False),np.arange(L),b).reshape(cic,512).mean(0);m-=m.mean();m/=np.linalg.norm(m)
        if ref is not None:
            cc=np.fft.irfft(np.fft.rfft(m)*np.conj(np.fft.rfft(ref)));s=int(cc.argmax());b=np.roll(b,-int(round(s/512*L/cic)));m=np.roll(m,-s);par=cc.max()
        else:par=1
        ref=m;b-=b.mean();b/=np.sqrt((b*b).mean());real=float(fr[min(len(fr)-1,max(0,i))]);out.append((R,b,par,real))
    return out,ref
if __name__=='__main__':
    src,sal=sys.argv[1:3];os.makedirs(sal,exist_ok=True);idx={}
    for k in (sys.argv[3:] or M):
        for lado in ('gas','suelto'):
            ref=None
            for f,o,an,lo,hi,dur in M[k].get(lado,[]):
                x=lee(f'{src}/{f}.ogg');k0=max(0,int((an[0][0]-1)*F2));x=x[k0:int((an[-1][0]+1)*F2)];an=[(a[0]-k0/F2,a[1]) for a in an];n=1 if lo==hi else max(2,int(round(np.log(hi/lo)/np.log(1.15)))+1)
                L,ref=bucles(x,o,an,np.geomspace(lo,hi,n),dur,ref)
                for r,b,par,real in L:
                    nm=f'{k}_{lado}_{int(r)}';np.save(f'{sal}/{nm}.npy',b.astype(np.float32));idx.setdefault(k,{}).setdefault(lado,[]).append([int(r),len(b)])
                    # vaivén: cuánto sube y baja el volumen dentro del bucle, en dB (si es alto, se oye 'cortado')
                    e=np.sqrt(paso(np.concatenate([b,b,b])**2,int(.02*SR)))[len(b):2*len(b)];print(nm,'%.2f s'%(len(b)/SR),'a la par %.2f'%par,'real %d'%real,'vaiven %.1f dB'%np.std(20*np.log10(e)))
    json.dump(idx,open(f'{sal}/idx.json','w'))
