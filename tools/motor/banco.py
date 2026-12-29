"""Convierte grabaciones de motores de verdad (CC0) en bucles a vueltas fijas.
Se sigue el tono del motor a lo largo de una aceleración, se 'plancha' en ángulo de cigüeñal y se cortan ciclos enteros.
uso: python3 banco.py carpeta_grabaciones salida [motor ...]      necesita numpy y ffmpeg"""
import sys,os,json,subprocess,numpy as np
SR=44100;F2=SR*2
# orden: vueltas de cigüeñal por las que se multiplica el tono que se sigue; g/s: con gas y suelto, puntos (segundo, Hz)
M={
 'boxer4':dict(gas=('183654',2,[(5.1,74),(23.2,249)]),suelto=('183654',2,[(23.45,240),(24.45,146),(25.1,110),(26.2,72)])),
 'seis':dict(gas=('496171',3,[(11.4,161),(18.3,184),(20.5,239),(22.7,291),(25.35,418)]),suelto=('496171',3,[(25.75,395),(27.1,245),(28.7,118)])),
 'diez':dict(gas=('457560',2.5,[(0.85,95),(1.98,190),(2.6,220),(3.5,322)]),suelto=None),
 'cuatro':dict(gas=('141240',2,[(44.6,114),(49.4,193)]),suelto=None),
 'wrx':dict(gas=None,suelto=('273334',2,[(25.35,152),(26.5,96),(27.4,60)])),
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
def bucles(x,ord_,an,rpms,dur):
    y,fase=sigue(x,ord_,an);fr=np.gradient(paso(fase,400))*F2*60;out=[];lo,hi=np.percentile(fr,2),np.percentile(fr,98);ref=None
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
    return out
if __name__=='__main__':
    src,sal=sys.argv[1:3];os.makedirs(sal,exist_ok=True);idx={}
    for k in (sys.argv[3:] or M):
        for lado in ('gas','suelto'):
            if not M[k][lado]:continue
            f,o,an=M[k][lado];x=lee(f'{src}/{f}.ogg');k0=max(0,int((min(a[0] for a in an)-1)*F2));x=x[k0:int((max(a[0] for a in an)+1)*F2)];an=[(a[0]-k0/F2,a[1]) for a in an];lo,hi=an[0][1]/o*60,an[-1][1]/o*60;lo,hi=min(lo,hi),max(lo,hi);n=max(3,int(round(np.log(hi/lo)/np.log(1.16)))+1);R=np.geomspace(lo*1.03,hi*.97,n)
            for r,b,par,real in bucles(x,o,an,R,.95 if lado=='gas' else .42):
                nm=f'{k}_{lado}_{int(r)}';np.save(f'{sal}/{nm}.npy',b.astype(np.float32));idx.setdefault(k,{}).setdefault(lado,[]).append([int(r),len(b)]);print(nm,'%.2f s'%(len(b)/SR),'a la par %.2f'%par,'real %d'%real)
    json.dump(idx,open(f'{sal}/idx.json','w'))
