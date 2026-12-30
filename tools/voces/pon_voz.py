"""Pone una voz en una copia del juego, sin tocar la del repositorio.
La voz elegida para el español no se guarda aquí (el repositorio es público y su licencia no está clara): va sólo en la copia privada de pruebas.
uso: python3 pon_voz.py vo-es.json entrada.html salida.html"""
import sys,json
sys.path.insert(0,__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','carga'));from partir import juntar,partir  # el juego guarda los datos en pedazos
v,e,o=sys.argv[1:4];s=juntar(open(e,encoding='utf-8').read());k=s.index('const VO_DATA=',s.index('<script id="vo-data">'))+14;d,n=json.JSONDecoder().raw_decode(s[k:]);nu=json.load(open(v));nu=nu.get('es',nu)
assert set(d['es'])<=set(nu),'faltan clips: %s'%(set(d['es'])-set(nu));d['es']=nu;open(o,'w',encoding='utf-8').write(partir(s[:k]+json.dumps(d,separators=(',',':'))+s[k+n:]));print('puesta:',len(nu),'clips')
