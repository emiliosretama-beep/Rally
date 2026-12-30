import sys;sys.path.insert(0,'..')
from spec import CLIPS,CHAIN_EN
from oye import *
T={k:v[1] for k,v in CLIPS.items()};T.update(CHAIN_EN)
K={1:'L1 L2 L3 L4 L5 L6 R1 R2 R3 R4 R5 R6 HL HR long tun',2:'grav wIce wSnow ice snow jump bigJump crest caution chain go yHL yHR yjump ybigJump ycrest ytun',3:'yL1 yL2 yL3 yL4 yL5 yL6 yR1 yR2 yR3 yR4 yR5 yR6',4:' '.join(f'd{x}' for x in range(40,201,10)),5:'finish record rally champ champEnd'}
if __name__=='__main__':
  assert sorted(' '.join(K.values()).split())==sorted(T),set(T)^set(' '.join(K.values()).split())
  i=int(sys.argv[1]);k=K[i].split();h=float(sys.argv[2]) if len(sys.argv)>2 else (.5 if i==5 else .2)
  a,sr=sf.read(f'tan/en{i}.wav',dtype='float32');e=np.sqrt(np.convolve(a**2,np.ones(480)/480,'same'));on=np.r_[0,(e>e.max()*.02).astype(int),0];d=np.diff(on);S=[]
  for x,y in zip(np.where(d==1)[0],np.where(d==-1)[0]):
    if y-x<.05*sr:continue
    if S and x-S[-1][1]<h*sr:S[-1][1]=y
    else:S.append([x,y])
  print(f'tanda {i}: {len(S)} trozos para {len(k)} notas',' '.join(f'{x/sr:.2f}-{y/sr:.2f}' for x,y in S) if len(S)!=len(k) else '',flush=True)
  if len(S)!=len(k):print(' | '.join(f'{w.start-.25:.2f}{w.word}' for w in oye(a,sr,'en',True)[1]));sys.exit()
  import os;os.makedirs('clips/final_en',exist_ok=True)
  for n,(x,y) in zip(k,S):
    c=a[max(0,x-int(.03*sr)):y+int(.06*sr)].copy();c[:120]*=np.linspace(0,1,120);c[-480:]*=np.linspace(1,0,480);sf.write(f'clips/final_en/{n}.wav',c,sr)
    try:hoy=f"{len(sf.read(f'act/en/{n}.mp3')[0])/24000:.2f}"
    except Exception:hoy='-'
    g=oye(c,sr,'en');print('  ' if norm(g)==norm(T[n]) else '? ',f'{n:9s}{len(c)/sr:.2f}s hoy {hoy} {f0(c,sr):3.0f}Hz {T[n]} → {g}',flush=True)
