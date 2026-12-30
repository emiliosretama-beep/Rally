"""Pone las voces elegidas en una copia del juego, sin tocar la del repositorio.
Los audios no se guardan aquí porque el repositorio es público: van sólo en la copia privada de pruebas y en el archivo para itch.io.
uso: python3 pon_voz.py vo-es.json entrada.html salida.html [vo-en.json]"""
import sys,json
sys.path.insert(0,__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','carga'));from partir import juntar,partir  # el juego guarda los datos en pedazos
v,e,o=sys.argv[1:4];s=juntar(open(e,encoding='utf-8').read());k=s.index('const VO_DATA=',s.index('<script id="vo-data">'))+14;d,n=json.JSONDecoder().raw_decode(s[k:])
for l,f in [('es',v)]+([('en',sys.argv[4])] if len(sys.argv)>4 else []):
    nu=json.load(open(f));nu=nu.get(l,nu);assert set(d[l])<=set(nu),'faltan clips en %s: %s'%(l,set(d[l])-set(nu));d[l]=nu;print('puesta',l+':',len(nu),'clips')
open(o,'w',encoding='utf-8').write(partir(s[:k]+json.dumps(d,separators=(',',':'))+s[k+n:]))
