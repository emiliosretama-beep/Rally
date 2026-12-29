import sys,time,torch,soundfile as sf,warnings;warnings.filterwarnings('ignore')
from qwen_tts import Qwen3TTSModel
from disenos import *
torch.set_num_threads(4);t=time.time()
m=Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",dtype=torch.bfloat16,device_map="cpu");print('carga',round(time.time()-t),flush=True)
seeds=[int(x) for x in sys.argv[1].split(',')];only=sys.argv[2:]
for sd in seeds:
  for k,(L,ins) in D.items():
    if only and k not in only: continue
    t=time.time();torch.manual_seed(sd);tx=(ES_C+' '+ES_U) if L=='Spanish' else (EN_C+' '+EN_U)
    w,sr=m.generate_voice_design(text=tx,language=L,instruct=ins,max_new_tokens=400);sf.write(f'ref/{k}_{sd}.wav',w[0],sr)
    print(k,sd,round(len(w[0])/sr,1),'s en',round(time.time()-t),'s',flush=True)
print('LISTO')
