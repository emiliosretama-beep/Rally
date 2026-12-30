# Aligera los carros dentro del juego SIN perder nada: la geometría va con deflate y las libreas en WebP sin pérdida.
# El juego la abre pieza por pieza, sólo la del carro que se usa (función «bina» del HTML). Se puede repetir: lo ya comprimido se salta.
# Correrlo después de meter un carro (meter_legend.py). Cada pieza se abre aquí otra vez y tiene que salir idéntica, o se detiene.
# Uso: python3 tools/carros/comprimir.py [born-to-rally-DEV.html]      Necesita Pillow y numpy.
# Formato: «~» + modo + largo + «:» + base64. Modo 0: deflate. Modo 1: enteros de 16 bits, diferencias con el valor que está
# N lugares antes (N = la cifra que sigue al modo), con los bytes bajos primero y los altos después, y deflate.
import sys, re, json, base64, zlib, io
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
import numpy as np
PASO = {'p': 3, 'u': 2, 'i': 1}
def defl(b): c = zlib.compressobj(9, zlib.DEFLATED, -15, 9); return base64.b64encode(c.compress(b) + c.flush()).decode()
def geo(k, t):
    b = base64.b64decode(t); op = ['~00%d:' % len(b) + defl(b)]
    if k in PASO:
        n = PASO[k]; a = np.frombuffer(b, '<u2'); d = a.copy(); d[n:] = a[n:] - a[:-n]
        op.append('~1%d%d:' % (n, len(b)) + defl((d & 255).astype('u1').tobytes() + (d >> 8).astype('u1').tobytes()))
    r = min(op, key=len); assert abre(r) == b; return r if len(r) < len(t) else t
def abre(s):
    m = re.match(r'~(\d)(\d)(\d+):(.*)$', s); b = zlib.decompress(base64.b64decode(m[4]), -15); n = int(m[2])
    if m[1] == '1':
        h = len(b) // 2; d = np.frombuffer(b[:h], 'u1').astype('u2') | np.frombuffer(b[h:], 'u1').astype('u2') << 8
        for j in range(n): d[j::n] = np.cumsum(d[j::n], dtype='u2')
        b = d.astype('<u2').tobytes()
    assert len(b) == int(m[3]); return b
def img(t):
    b = base64.b64decode(t); im = Image.open(io.BytesIO(b)); a = np.array(im.convert('RGBA')); assert 'gamma' not in im.info and 'icc_profile' not in im.info
    e = io.BytesIO(); (im.convert('RGB') if (a[..., 3] == 255).all() else im.convert('RGBA')).save(e, 'WEBP', lossless=True, quality=100, method=6, exact=True)
    assert (np.array(Image.open(io.BytesIO(e.getvalue())).convert('RGBA')) == a).all(); r = base64.b64encode(e.getvalue()).decode(); return r if len(r) < len(t) else t
def uno(x): return x[1], (img(x[1]) if x[0] == 'png' else geo(*x))
if __name__ == '__main__':
    sys.path.insert(0, __file__.rsplit('/', 2)[0] + '/carga'); from partir import juntar, partir
    f = sys.argv[1] if len(sys.argv) > 1 else 'born-to-rally-DEV.html'; s = juntar(open(f, encoding='utf8').read()); antes = len(s.encode()); L = {}
    for q in ('carros-data', 'legend-data'):
        i = s.index(f'<script id="{q}">'); t = s[i:s.index('</script>', i)]
        for k, v in re.findall(r'"([pnumci])":"([A-Za-z0-9+/=]{40,})"', t): L[v] = k
        for v in re.findall(r'"(iVBORw0KGgo[A-Za-z0-9+/=]+)"', t): L[v] = 'png'
    with ProcessPoolExecutor() as ex: C = dict(ex.map(uno, [(k, v) for v, k in L.items()]))
    s = re.sub(r'"([A-Za-z0-9+/=]{40,})"', lambda m: '"' + C.get(m[1], m[1]) + '"', s)
    s = partir(s); open(f, 'w', encoding='utf8').write(s); print(f'{len(C)} piezas: {antes/1e6:.2f} -> {len(s.encode())/1e6:.2f} MB')
