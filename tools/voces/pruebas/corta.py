# corta.py audio.wav carpeta clave:palabras ... : corta una tanda en clips con los tiempos por palabra de Whisper y el punto más callado entre notas
import sys,os
from oye import *
f,d,*ks=sys.argv[1:];os.makedirs(d,exist_ok=True);a,sr=sf.read(f,dtype='float32');t,ws=oye(a,sr,'es',True)
e=np.convolve(a**2,np.ones(int(.02*sr))/int(.02*sr),'same');W=[(w.start-.25,w.end-.25,w.word) for w in ws];i=0;C=[0]
n=[int(k.split(':')[1]) for k in ks];assert sum(n)==len(W),(sum(n),len(W),[w[2] for w in W])
for q in n[:-1]:
  i+=q;l,r=int((W[i-1][1]-.12)*sr),int((W[i][0]+.12)*sr);l,r=min(l,r-int(.1*sr)),r;C.append(l+int(np.argmin(e[l:r])))
C.append(len(a))
for k,x,y in zip(ks,C,C[1:]):
  c=recorta(a[x:y],sr);c[:72]*=np.linspace(0,1,72);c[-240:]*=np.linspace(1,0,240);k=k.split(':')[0];sf.write(f'{d}/{k}.wav',c,sr);print(k,f'{len(c)/sr:.2f}s',f'{f0(c,sr):.0f}Hz','→',oye(c,sr,'es'),flush=True)
