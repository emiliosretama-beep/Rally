"""Mide cómo está hecho el sonido de un motor de referencia (cuánta fuerza tiene cada armónico y cuánto ruido hay en cada frecuencia, por vueltas) y
moldea con eso los bucles propios. De la referencia sólo salen números: su audio no se guarda ni se usa.
uso: python3 parecer.py medidas.json nombre[:cilindros]=archivo.wav@desde-hasta,desde-hasta ..."""
import sys,json,os,numpy as np
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from banco import lee,paso,F2,SR
N=8192;W=np.hanning(N);HZ=F2/2/N;K=44;GR=[0,5000,5900,1e9];BN=np.geomspace(30,17000,56)
PESO={4:((1,.5),(1.5,.3),(2,1.5),(2.5,.3),(3,.4),(4,1),(6,.6)),3:((.5,.2),(1,.6),(1.5,1.5),(2,.3),(3,1.2),(4.5,.9),(6,.3)),5:((1,.3),(1.5,.3),(2,.3),(2.5,1.5),(5,1),(7.5,.6)),6:((.5,.2),(1,.3),(1.5,.7),(2,.2),(3,1.6),(4.5,.6),(6,1),(9,.4))}
def pista(x,lo=55,hi=140,cil=4):
    """vueltas del cigüeñal (por segundo) a lo largo de la grabación, por suma de armónicos y el camino más suave"""
    n=8192;h=736;y=paso(x,2)[::4];w=np.hanning(n);fr=F2/4/(2*n);g=np.geomspace(lo,hi,160);S=[]
    for i in range(0,len(y)-n,h):
        p=np.log(np.abs(np.fft.rfft(y[i:i+n]*w,2*n))+1e-3);p-=np.convolve(p,np.ones(81)/81,'same');S.append(sum(a*p[np.round(g*k/fr).astype(int)] for k,a in PESO[cil]))
    S=np.array(S);J=np.arange(160);pen=.14*np.minimum(np.abs(J[:,None]-J[None]),25);D=S[0];B=[]
    for s in S[1:]:q=D[None]-pen;a=q.argmax(1);B.append(a);D=q.max(1)+s
    p=[int(D.argmax())]
    for a in B[::-1]:p.append(int(a[p[-1]]))
    return np.arange(len(p))*h*4/F2+n*2/F2,paso(g[np.array(p[::-1])],2)
def cuadro(P,fc):
    """fuerza de cada medio orden y ruido entre ellos"""
    T=np.empty(K);F=np.empty(K)
    for k in range(1,K+1):
        c=fc*k/2/HZ;m=fc*(k/2+.25)/HZ;d=max(1,int(fc*.06/HZ));T[k-1]=P[int(c)-2:int(c)+4].max();F[k-1]=np.median(P[int(m)-d-1:int(m)+d+2])
    return T,F
def ruido(P,fc):
    f=np.arange(len(P))*HZ;o=f/fc*2;lejos=np.abs(o-np.round(o))>.28;r=[]
    for b in BN:
        q=(f>b/1.09)&(f<b*1.09);v=P[q&lejos];r.append(np.median(v) if len(v) else np.median(P[q]) if q.any() else P[int(b/HZ)])
    return np.array(r)
def mide(x,tr=None,cil=4):
    t,fc=pista(x,cil=cil) if tr is None else tr;y=paso(x,1)[::2];sr=F2/2;R={}
    for i in range(3,len(t)-3):
        a=int(t[i]*sr)-N//2
        if a<0 or a+N>len(y):continue
        d=(fc[i+3]-fc[i-3])/fc[i]/(t[i+3]-t[i-3]);lado='gas' if d>.03 else 'suelto' if d<-.12 else None
        if tr is not None:lado='gas'
        if not lado:continue
        P=np.abs(np.fft.rfft(y[a:a+N]*W))**2;T,F=cuadro(P,fc[i]);R.setdefault((lado,int(np.searchsorted(GR,fc[i]*60))-1),[]).append((T,F,ruido(P,fc[i]),P[int(60/HZ):int(6000/HZ)].sum()))
    o={}
    for k,v in R.items():
        if len(v)<(1 if tr is not None else 8):continue
        s=np.array([q[3] for q in v]);ok=s>=np.median(s)*.4;v=[q for q,z in zip(v,ok) if z];s=s[ok][:,None];T=np.median(np.array([q[0] for q in v])/s,0);F=np.median(np.array([q[1] for q in v])/s,0);o[k[0]+str(k[1])]=dict(T=np.maximum(T-F,0).tolist(),F=F.tolist(),R=np.median(np.array([q[2] for q in v])/s,0).tolist(),n=len(v))
    return o
def moldea(b,r,ref,lado):
    """b: bucle de ciclos enteros a r vueltas; devuelve el bucle con los armónicos y el ruido de la referencia"""
    C=[(v,ref[l+str(q)]) for q,v in enumerate((4500,5450,6500)) for l in (lado,'gas') if l+str(q) in ref and (l==lado or lado+str(q) not in ref)]
    m={k:np.exp([np.interp(r,[c[0] for c in C],w) for w in np.log(np.array([c[1][k] for c in C])+1e-9).T]) for k in ('T','R')} # se pasa poco a poco de un rango de vueltas al siguiente
    fc=r/60;c=int(round(len(b)*r/120/SR))
    y=b
    for _ in range(3): # tres pasadas: se mide lo propio igual que la referencia y se corrige
        x=np.tile(y,int(np.ceil(3*N/len(y)))+2);x=np.repeat(x,2)[:-1] if 0 else x;P=np.mean([np.abs(np.fft.rfft(x[i:i+N]*W))**2 for i in range(0,len(x)-N,N//3)],0);T,F=cuadro(P,fc);s=P[int(60/HZ):int(6000/HZ)].sum();T=np.maximum(T-F,F*.02)/s;Rr=ruido(P,fc)/s
        gt=np.sqrt((np.array(m['T'])+1e-12)/(T+1e-12));gn=np.sqrt((np.array(m['R'])+1e-12)/(Rr+1e-12));Y=np.fft.rfft(y);f=np.arange(len(Y))*SR/len(y);G=np.exp(np.interp(np.log(np.maximum(f,20)),np.log(BN),paso(np.log(np.clip(gn,.03,30)),1)))
        for k in range(1,K+1):
            i=c*k
            if i+1<len(G):G[i-1:i+2]=np.clip(gt[k-1],.03,30)
        G[f<28]*=.1;y=np.fft.irfft(Y*G,len(y));y/=np.sqrt((y*y).mean())
    return y
if __name__=='__main__':
    o={}
    for a in sys.argv[2:]:
        nm,r=a.split('=');nm,cil=(nm.split(':')+['4'])[:2];f,t=r.split('@');x=lee(f);v=[]
        for q in t.split(','):
            z=q.split('-');v.append(x[int(float(z[0])*F2):int(float(z[1])*F2)])
        P=[mide(q,cil=int(cil)) for q in v];o[nm]=P[0]
        for q in P[1:]:
            for k,d in q.items():
                if k not in o[nm] or d['n']>o[nm][k]['n']:o[nm][k]=d
        print(nm,{k:d['n'] for k,d in o[nm].items()})
    json.dump(o,open(sys.argv[1],'w'))
