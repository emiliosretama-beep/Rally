"""Cuando de un carro sólo hay medida por fuera o sólo a bordo, deduce la otra con la diferencia típica entre las dos que tienen los carros medidos en ambas.
uso: python3 derivar.py hecha nueva cabina|fuera"""
import sys,os,json,numpy as np
AQ=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,AQ);from parecer import BN,K
P=AQ+'/medidas.json';M=json.load(open(P));de,a,como=sys.argv[1:4];L=[]
for c in ('r2a','r2b','r1a','r1b','r4b'):
    f,g=M[c+'_fuera'],M[c+'_cabina'];q=[k for k in f if k in g and k.startswith('gas')];L.append(np.mean([np.log(np.array(g[k]['R'])+1e-9)-np.log(np.array(f[k]['R'])+1e-9) for k in q],0))
d=np.median(L,0);d=np.convolve(np.pad(d,3,'edge'),np.ones(7)/7,'valid')*(1 if como=='cabina' else -1);FC={'0':75,'1':91,'2':103};o={}
for k,v in M[de].items():
    f=FC[k[-1]]*np.arange(1,K+1)/2;o[k]=dict(T=[float('%.3g'%z) for z in np.array(v['T'])*np.exp(np.interp(np.log(f),np.log(BN),d))],F=v['F'],R=[float('%.3g'%z) for z in np.array(v['R'])*np.exp(d)],n=v['n'])
M[a]=o;json.dump(M,open(P,'w'),separators=(',',':'));print(a,list(o),'dB',[int(4.343*d[int(np.abs(BN-b).argmin())]) for b in (63,250,1000,4000)])
