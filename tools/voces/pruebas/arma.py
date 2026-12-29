# clips → mp3 iguales a los del juego (recorte, volumen, 48k) → frases limpia / con motor / con intercom
import sys,os,json,base64,subprocess,tempfile
from oye import *
R="highpass=f=330,lowpass=f=3900,equalizer=f=1900:t=q:w=1:g=4,acompressor=threshold=-22dB:ratio=4:attack=3:release=80:makeup=2,asoftclip=type=tanh:threshold=0.8"
def iguala(a):
  act=a[np.abs(a)>np.abs(a).max()*.05];a=a*(10**(-17/20)/max(np.sqrt((act**2).mean()),1e-6));return a*min(1,10**(-1/20)/np.abs(a).max())
def mp3(a,sr,radio=False):
  with tempfile.TemporaryDirectory() as d:
    a=iguala(a);sf.write(d+'/a.wav',a,sr)
    if radio:
      subprocess.run(['ffmpeg','-loglevel','error','-y','-i',d+'/a.wav','-af',R,'-ar',str(sr),d+'/b.wav'],check=True);a=iguala(sf.read(d+'/b.wav',dtype='float32')[0]);sf.write(d+'/a.wav',a,sr)
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',d+'/a.wav','-ar','24000','-ac','1','-b:a','48k',d+'/a.mp3'],check=True);return base64.b64encode(open(d+'/a.mp3','rb').read()).decode()
KS=['L3','long','d80','caution','R5','ybigJump'];J=[]
for n in sys.argv[1:]:
  l=n[:2]
  if n.endswith('_hoy'):
    ks=KS if l=='es' else KS[:5]+['chain','bigJump'];c=[base64.b64encode(open(f'act/{l}/{k}.mp3','rb').read()).decode() for k in ks];pa=[.05]*len(ks)
    if l=='en':pa[4]=pa[5]=.01
    V={'':c}
  elif 'gem' in n and n!='es_gemclips':
    a,sr=sf.read(f'gem/{n}.wav',dtype='float32');a=recorta(a,sr);V={'':[mp3(a,sr)],'r':[mp3(a,sr,True)]};pa=[.05]
  else:
    A=[sf.read(f'clips/{n}/{k}.wav',dtype='float32') for k in KS];V={'':[mp3(recorta(a,s),s) for a,s in A],'r':[mp3(recorta(a,s),s,True) for a,s in A]};pa=[.05]*6
  for r,c in V.items():
    for m in (0,1):J.append(dict(sal=f'mix/{n}_{"motor" if m else "limpia"}{r}',clips=c,pausas=pa,motor=bool(m)))
json.dump(J,open('mix/j2.json','w'));subprocess.run(['node','mezcla.js','mix/j2.json'],check=True)
for j in J:
  s=j['sal'];subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar','44100','-ac','1','-i',s+'.f32','-b:a','80k',s+'.mp3'],check=True)
  a=np.fromfile(s+'.f32',np.float32);print(f'{s:32s}',oye(a,44100,s[4:6]),flush=True)
