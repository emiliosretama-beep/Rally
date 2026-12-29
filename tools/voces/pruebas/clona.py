# Genera los clips de la frase de prueba uno por uno (como irán en el juego), con repetición si Whisper no entiende
import sys,time,os,torch,warnings;warnings.filterwarnings('ignore')
from qwen_tts import Qwen3TTSModel
from oye import *
from disenos import *
torch.set_num_threads(4)
F={'es':[('L3','Izquierda tres.','c'),('long','Larga.','c'),('d80','Ochenta.','c'),('caution','¡Ojo!','u'),('R5','Derecha cinco.','c'),('ybigJump','Para salto grande.','u')],
   'en':[('L3','Left three.','c'),('long','Long.','c'),('d80','Eighty.','c'),('caution','Caution!','u'),('R5','Right five.','c'),('ybigJump','Into big jump!','u')]}
m=Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-Base",dtype=torch.bfloat16,device_map="cpu")
for n in sys.argv[1:]:
  l=n[:2];os.makedirs(f'clips/{n}',exist_ok=True);T0=time.time()
  P={q:m.create_voice_clone_prompt(ref_audio=f'ref/{n}.{q}.wav',ref_text=globals()[f'{l.upper()}_{q.upper()}']) for q in 'cu'}
  e=[P[q][0].ref_spk_embedding.float().flatten() for q in 'cu'];print(n,'parecido tranquila/urgente',round(float(torch.cosine_similarity(*e,dim=0)),3),flush=True)
  for k,tx,q in F[l]:
    best=None
    for sd in range(1,6):
      torch.manual_seed(sd);w,sr=m.generate_voice_clone(text=tx,language='Spanish' if l=='es' else 'English',voice_clone_prompt=P[q],max_new_tokens=60)
      a=recorta(w[0].astype('float32'),sr);g=oye(a,sr,l);ok=norm(g)==norm(tx);d=len(a)/sr
      if best is None or (ok,-d)>(best[0],-best[1]): best=(ok,d,a,g,sd)
      if ok and d<1.35: break
    sf.write(f'clips/{n}/{k}.wav',best[2],sr);print(n,k,'ok ' if best[0] else 'MAL',f'{best[1]:.2f}s semilla {best[4]} → {best[3]}',flush=True)
  print(n,'total',round(time.time()-T0),'s',flush=True)
