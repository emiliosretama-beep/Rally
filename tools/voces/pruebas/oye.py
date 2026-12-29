import numpy as np,soundfile as sf,re,unicodedata
from faster_whisper import WhisperModel
W=WhisperModel("small",device="cpu",compute_type="int8",cpu_threads=2)
def r16(a,sr):
  import torch,torchaudio;return torchaudio.functional.resample(torch.from_numpy(np.asarray(a,dtype=np.float32)),sr,16000).numpy()
def oye(a,sr,lang,words=False):
  b=np.concatenate([np.zeros(4000,np.float32),r16(a,sr),np.zeros(4000,np.float32)])
  g=list(W.transcribe(b,language=lang,beam_size=5,word_timestamps=words,condition_on_previous_text=False)[0])
  t=' '.join(s.text.strip() for s in g);return (t,[w for s in g for w in s.words]) if words else t
NUM=dict(zip('uno dos tres cuatro cinco seis cincuenta ochenta cien one two three four five six fifty eighty'.split(),'1 2 3 4 5 6 50 80 100 1 2 3 4 5 6 50 80'.split()))
def norm(s):
  s=''.join(c for c in unicodedata.normalize('NFD',s.lower()) if unicodedata.category(c)!='Mn');s=re.sub(r'[^a-z0-9 ]',' ',s.replace('hairpin','hair pin'))
  return [NUM.get(w,w) for w in s.split()]
def recorta(a,sr):
  env=np.convolve(np.abs(a),np.ones(240)/240,'same');i=np.where(env>max(env.max()*0.04,1e-4))[0];return a[max(0,i[0]-int(.015*sr)):i[-1]+int(.04*sr)]
def f0(a,sr):
  x=r16(a,sr);o=[]
  for i in range(0,len(x)-800,320):
    w=x[i:i+800]
    if (w**2).mean()<1e-4: continue
    c=np.correlate(w,w,'full')[799:];l,h=40,228;k=l+int(np.argmax(c[l:h]))
    if c[k]>0.45*c[0]:o.append(16000/k)
  return np.median(o) if o else 0
