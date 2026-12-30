import sys
from oye import *
K={2:'L1 L2 L5 L6 R1 R2 R6 HR grav wIce wSnow snow jump bigJump chain go',3:'yL1 yL2 yL4 yL5 yL6 yR1 yR2 yR3 yR5 yR6 yHL yHR yjump ycrest tun ytun',4:'d40 d60 d70 d90 d100 d110 d130 d140 d150 d160 d170 d180 d190 d200',5:'finish record rally champ champEnd'}
i=int(sys.argv[1]);k=K[i].split();a,sr=sf.read(f'tan/t{i}.wav',dtype='float32');e=np.sqrt(np.convolve(a**2,np.ones(480)/480,'same'));on=np.r_[0,(e>e.max()*.02).astype(int),0];d=np.diff(on);S=[]
for x,y in zip(np.where(d==1)[0],np.where(d==-1)[0]):
  if y-x<.05*sr:continue
  if S and x-S[-1][1]<(.5 if i==5 else .2)*sr:S[-1][1]=y
  else:S.append([x,y])
if i==5 and len(S)==6:
  g=int(.25*sr);n=S[4][0]-S[3][1];m=(S[3][1]+S[4][0])//2;h=(n-g)//2;a=np.concatenate([a[:m-h],a[m+h:]]);S[3]=[S[3][0],S[4][1]-2*h];S[5]=[S[5][0]-2*h,S[5][1]-2*h];del S[4]
assert len(S)==len(k),(len(S),len(k))
for n,(x,y) in zip(k,S):
  c=a[max(0,x-int(.03*sr)):y+int(.06*sr)].copy();c[:120]*=np.linspace(0,1,120);c[-480:]*=np.linspace(1,0,480);sf.write(f'clips/final/{n}.wav',c,sr)
  try:h=len(sf.read(f'act/es/{n}.mp3')[0])/24000
  except Exception:h=0
  print(f'{n:9s}{(y-x)/sr:.2f}s hoy {h:.2f} {f0(c,sr):3.0f}Hz {20*np.log10(np.sqrt((c**2).mean())):5.1f}dB → {oye(c,sr,"es")}',flush=True)
