"""Junta los bucles de banco.py en un mp3 por motor y escribe motor-data.js (lo que va dentro del juego).
uso: python3 armar.py carpeta_grabaciones carpeta_con_b_<motor> motor-data.js"""
import sys,os,json,glob,base64,subprocess,wave,numpy as np
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from banco import lee,F2,SR,M
src,bs,out=sys.argv[1:4];G=int(.07*SR);D={};tot=0
def une(tr,nombre,kb):
    """un clic marca el principio (cada navegador deja un hueco distinto al abrir un mp3); cada bucle va con sus bordes repetidos"""
    global tot
    x=[np.zeros(3000)];x[0][2000]=1.0;n=3000;pos=[]
    for b,ciclo in tr:
        if ciclo:y=np.concatenate([b[-G:],b,b[:G]]);pos.append([n+G-2000,len(b)])
        else:y=np.concatenate([np.zeros(600),b,np.zeros(600)]);pos.append([n+600-2000,len(b)])
        x.append(y);n+=len(y)
    x=np.concatenate(x);w=f'{bs}/{nombre}.wav';h=wave.open(w,'wb');h.setparams((1,2,SR,0,'NONE',''));h.writeframes((np.clip(x,-1,1)*32000).astype('<i2').tobytes());h.close()
    m=w[:-4]+'.mp3';subprocess.run(['ffmpeg','-loglevel','error','-y','-i',w,'-c:a','libmp3lame','-b:a',f'{kb}k',m],check=True);tot+=os.path.getsize(m);return pos,base64.b64encode(open(m,'rb').read()).decode()
for k in M:
    d=json.load(open(f'{bs}/b_{k}/idx.json'))[k];tr=[];et=[]
    for lado in ('gas','suelto'):
        for r,L in d.get(lado,[]):tr.append((np.load(f'{bs}/b_{k}/{k}_{lado}_{r}.npy').astype(float),1));et.append((lado,r))
    if k=='wrx': # la grabación sólo llega a 3800: más arriba sigue el otro bóxer
        for r,L in json.load(open(f'{bs}/b_boxer4/idx.json'))['boxer4']['suelto']:
            if r>4400:tr.append((np.load(f'{bs}/b_boxer4/boxer4_suelto_{r}.npy').astype(float),1));et.append(('suelto',r))
    pk=max(np.percentile(np.abs(b),99.95) for b,_ in tr);pos,a=une([(np.tanh(b/pk*1.1)*.8,c) for b,c in tr],k,96);o={'a':a}
    for (lado,r),p in zip(et,pos):o.setdefault(lado,[]).append([r]+p)
    D[k]=o
# explosiones de un antilag y el limitador de salida de un bóxer turbo
x=lee(f'{src}/797835.ogg')[::2];tr=[]
for t in (1.58,2.19,5.29,1.23):
    a=int((t-.012)*SR);b=x[a:a+int(.34*SR)].copy();b/=np.abs(b).max();b*=np.minimum(1,np.arange(len(b))/200)*np.exp(-np.arange(len(b))/SR*7);b[-800:]*=np.linspace(1,0,800);tr.append((b*.9,0))
y=lee(f'{src}/369797.ogg')[::2];a,n,X=int(22.0*SR),int(2.3*SR),int(.25*SR);b=y[a:a+n+X].copy();u=np.linspace(0,1,X);l=b[X:].copy();l[-X:]=l[-X:]*np.cos(u*np.pi/2)+b[:X]*np.sin(u*np.pi/2);l/=np.percentile(np.abs(l),99.9);tr.append((np.tanh(l)*.85,1))
pos,a=une(tr,'golpes',96);D['golpes']={'a':a,'pops':pos[:4],'lim':pos[4]}
# grava golpeando el piso, oída desde dentro
t0=float(os.environ.get('GRAVA','0'));y=lee(f'{src}/784177.ogg')[::2];a,n,X=int(t0*SR),int(4*SR),int(.5*SR);b=y[a:a+n+X].copy();u=np.linspace(0,1,X);l=b[X:].copy();l[-X:]=l[-X:]*np.cos(u*np.pi/2)+b[:X]*np.sin(u*np.pi/2);l/=np.percentile(np.abs(l),99.9);pos,a=une([(np.tanh(l)*.85,1)],'grava',80);D['grava']={'a':a,'lim':pos[0]}
js='/* Motores de verdad: grabaciones de Freesound (cabina: «Interior Rally Racing Car», efksound, CC BY 3.0, cambiada; el resto CC0; ver docs/CREDITOS-SONIDO.md), cortadas por tools/motor. [vueltas, inicio, largo] */const MOTB='+json.dumps(D,separators=(',',':'))+';';open(out,'w').write(js);print('mp3 %d KB, js %d KB'%(tot/1024,len(js)/1024),{k:[len(v.get('gas',[])),len(v.get('suelto',[]))] for k,v in D.items()})
