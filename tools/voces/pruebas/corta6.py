from oye import *
import sys
a,sr=sf.read('tan/t6.wav',dtype='float32');e=np.sqrt(np.convolve(a**2,np.ones(480)/480,'same'));on=np.r_[0,(e>e.max()*.02).astype(int),0];d=np.diff(on);S=[]
for x,y in zip(np.where(d==1)[0],np.where(d==-1)[0]):
  if y-x<.05*sr:continue
  if S and x-S[-1][1]<.15*sr:S[-1][1]=y
  else:S.append([x,y])
print(len(S),' '.join(f'{x/sr:.2f}-{y/sr:.2f}' for x,y in S))
def corte(l,r):l,r=int(l*sr),int(r*sr);return l+int(np.argmin(e[l:r]))
o=[]
for x,y in S:
  if x/sr<5.2<y/sr:
    print('perfil',[(round(t/sr,2),round(float(e[t]),3)) for t in range(int(5.15*sr),int(5.5*sr),int(.02*sr))])
    c=corte(5.2,5.45);o+=[(x,c),(c,y)];print('corte',c/sr)
  elif x/sr<6.39<y/sr:
    c=corte(6.36,6.42);o+=[(x,c),(c,y)]
  else:o.append((x,y))
k='L3 L4 R3 R4 R5 long caution ice HL crest yL3 yR4 ybigJump d50 d80 d120 tun ytun'.split();assert len(o)==len(k),len(o)
for n,(x,y) in zip(k,o):
  c=a[max(0,x-int(.03*sr)):y+int(.05*sr)].copy() if n not in('R5','long','caution','ice') else a[x-(720 if n in('R5','caution') else 0):y+(1200 if n in('long','ice') else 0)].copy()
  c[:96]*=np.linspace(0,1,96);c[-360:]*=np.linspace(1,0,360);sf.write(f'clips/final/{n}.wav',c,sr)
  try:h=len(sf.read(f'act/es/{n}.mp3')[0])/24000
  except Exception:h=0
  print(f'{n:9s}{(y-x)/sr:.2f}s hoy {h:.2f} {f0(c,sr):3.0f}Hz {20*np.log10(np.sqrt((c**2).mean())):5.1f}dB → {oye(c,sr,"es")}',flush=True)
