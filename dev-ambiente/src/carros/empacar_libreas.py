#!/usr/bin/env python3
"""Pasa las libreas extra (png_2048 de todas_las_libreas.zip) a libreas.json.
Uso: python3 -I empacar_libreas.py CARPETA . En el juego se llaman por patrocinador inventado y dorsal: sin nombres de pilotos."""
import base64, io, json, pathlib, sys
from PIL import Image
AQUI = pathlib.Path(__file__).resolve().parent; Z = pathlib.Path(sys.argv[1])
import json as _j, os as _o  # carpeta de cada modelo: en un archivo local que no se sube (tools/carros/LEEME.md)
_N = _j.load(open(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)), '../../../tools/carros', 'modelos.local.json')))
L = {'r2': (_N['r2'], [('solberg', 'Frenazzo 22'), ('mikkelsen', 'ERAGames 20'), ('lappi', 'Garrazo 34'), ('kajetanowicz', 'Nopalub 25')]),
     'lanza': (_N['lanza'], [('crugnola', 'Garrazo 1'), ('gonay', 'Gravazul 9'), ('verde7', 'Garrazo 7')]),
     'fiera': (_N['fiera'], [('armstrong', 'ERAGames 59'), ('virves', 'Garrazo 58'), ('turkkan', 'Nopalub 54'), ('joona', 'Gravazul 59')]),
     'lino': (_N['lino'], [('palomo', 'Garrazo 46'), ('antunes', 'Gravazul 36'), ('kramer', 'Garrazo 14'), ('maior', 'Relampo 21')]),
     'rayo': (_N['rayo'], [('era28', 'ERA 28'), ('mabellini', 'Garrazo 28'), ('pieri', 'Turbo Taco 39'), ('21belga', 'Garrazo 21'), ('tsjoen', 'Gravazul 27')])}
J = json.loads((Z / 'libreas.json').read_text()); out = {}
for k, (auto, ls) in L.items():
    out[k] = []
    for f, nom in ls:
        im = Image.open(Z / 'png_2048' / auto / f'{auto}_{f}.png').convert('RGB'); q = im.quantize(64, dither=0); b = io.BytesIO(); q.save(b, 'PNG', optimize=True)
        # tres colores que más ocupan y se distinguen entre sí: botón del garaje y esquirlas
        c = []; s = im.resize((256, 200), 0).quantize(24); p = s.getpalette()
        for n, i in sorted(s.getcolors(), reverse=True):
            v = p[i * 3:i * 3 + 3]
            if all(sum(abs(a - d) for a, d in zip(v, w)) > 110 for w in c): c.append(v)
        c = (c + [c[0]] * 2)[:3]; r = J[f'{auto}_{f}']['rines']
        out[k].append({'n': nom, 'rin': [round(int(r[i:i + 2], 16) / 255, 3) for i in (1, 3, 5)], 'col': ['#%02x%02x%02x' % tuple(v) for v in c], 'fab': True, 'img': base64.b64encode(b.getvalue()).decode()})
        print(k, nom, im.size, len(b.getvalue()) // 1024, 'KB', out[k][-1]['col'], r)
s = json.dumps(out, separators=(',', ':')); (AQUI / 'libreas.json').write_text(s); print('libreas.json', len(s) // 1024, 'KB')
