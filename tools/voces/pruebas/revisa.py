# Revisa las muestras diseñadas: qué entiende Whisper, cuánto duran, tono y diferencia entre la parte tranquila y la urgente; corta las dos partes
import glob,sys,json
from oye import *
R=json.load(open('ref/r.json')) if __import__('os').path.exists('ref/r.json') else {}
for f in sorted(glob.glob('ref/es_es[DEF]_[0-9][0-9].wav')):
  n=f[4:-4]
  if n in R: continue
  a,sr=sf.read(f,dtype='float32');lang=n[:2];t,ws=oye(a,sr,lang,True)
  i=next((w.start-.25 for w in ws if norm(w.word)[:1] in (['ojo'],['caution'],['hojo'])),None)
  if i is None: print(n,'SIN CORTE',t);continue
  e=np.convolve(np.abs(a),np.ones(480)/480,'same');z=max(0,int((i-.45)*sr));c=z+int(np.argmin(e[z:int((i+.08)*sr)]))
  p,q=recorta(a[:c],sr),recorta(a[c:],sr);sf.write(f'ref/{n}.c.wav',p,sr);sf.write(f'ref/{n}.u.wav',q,sr);db=lambda x:20*np.log10(np.sqrt((x**2).mean()))
  R[n]=dict(t=t,dc=len(p)/sr,du=len(q)/sr);print(f'{n:9s} tranq {len(p)/sr:4.1f}s {f0(p,sr):3.0f}Hz {db(p):5.1f}dB | urg {len(q)/sr:4.1f}s {f0(q,sr):3.0f}Hz {db(q):5.1f}dB | {t}',flush=True)
json.dump(R,open('ref/r.json','w'))
