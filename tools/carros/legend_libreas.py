#!/usr/bin/env python3
"""Rally Legend: pasa las libreas extra a libreas.json. Uso: python3 -I legend_libreas.py CARPETA SALIDA . En el juego se llaman por patrocinador inventado y dorsal: sin nombres de pilotos."""
import base64, io, json, pathlib, sys
from PIL import Image
AQUI = pathlib.Path(sys.argv[2]); Z = pathlib.Path(sys.argv[1])
import json as _j, os as _o  # carpeta de cada modelo: en un archivo local que no se sube (tools/carros/LEEME.md)
_N = _j.load(open(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)), '.', 'modelos.local.json')))
L = {'centella': (_N['centella'], [('tricolor', 'Turbo Taco 4'), ('negra', 'Nopalub 2'), ('celeste', 'Relampo 3')]),
     'coloso': (_N['coloso'], [('pikes', 'Turbo Taco 1'), ('colores83', 'Garrazo 4'), ('roja', 'ERAGames 81')]),
     'saeta': (_N['saeta'], [('azul', 'Gravazul 4'), ('roja', 'Nopalub 14'), ('olas', 'Gravazul 8')]),
     'coyote': (_N['coyote'], [('safari', 'ERAGames 14'), ('celeste', 'Nopalub 3'), ('roja', 'Turbo Taco 14')]),
     'subito': (sys.argv[4] if len(sys.argv) > 4 else '', [('roja', 'Relampo 7'), ('2004', 'ERAGames 1'), ('99', 'Frenazzo 5'), ('95', 'Nopalub 4')]),
     'yarara1': (sys.argv[4] if len(sys.argv) > 4 else '', [('negra', 'Relampo 17'), ('roja', 'Garrazo 1'), ('finlandia', 'Frenazzo 97'), ('camuflaje', 'ERAGames 21')]),
     'mitico': (sys.argv[4] if len(sys.argv) > 4 else '', [('blanca', 'Garrazo 5'), ('tigre', 'Relampo 2'), ('rombos', 'Nopalub 30'), ('plata', 'ERAGames 85')]),
     'lino206': (sys.argv[4] if len(sys.argv) > 4 else '', [('roja', 'Garrazo 3'), ('sanremo', 'Relampo 15'), ('amarilla', 'Frenazzo 64'), ('mexico', 'ERAGames 6')]),
     'yarara2': (sys.argv[4] if len(sys.argv) > 4 else '', [('verde', 'Gravazul 11'), ('turquesa', 'Relampo 20'), ('nopal', 'Nopalub 27'), ('arcoiris', 'ERAGames 28')])}
L = {k: v for k, v in L.items() if (k == sys.argv[3] if len(sys.argv) > 3 else k not in ('subito', 'yarara1', 'mitico', 'lino206', 'yarara2'))}
J = json.loads((Z / 'libreas/libreas.json').read_text()); out = {}
for k, (auto, ls) in L.items():
    out[k] = []
    for f, nom in ls:
        im = Image.open(Z / 'libreas/png_2048' / f'{auto}_{f}.png').convert('RGB'); q = im.quantize(64, dither=0); b = io.BytesIO(); q.save(b, 'PNG', optimize=True)
        # tres colores que más ocupan y se distinguen entre sí: botón del garaje y esquirlas
        c = []; s = im.resize((256, 200), 0).quantize(24); p = s.getpalette()
        for n, i in sorted(s.getcolors(), reverse=True):
            v = p[i * 3:i * 3 + 3]
            if all(sum(abs(a - d) for a, d in zip(v, w)) > 110 for w in c): c.append(v)
        c = (c + [c[0]] * 2)[:3]; r = J[f'{auto}_{f}']['rines']
        out[k].append({'n': nom, 'rin': [round(int(r[i:i + 2], 16) / 255, 3) for i in (1, 3, 5)], 'col': ['#%02x%02x%02x' % tuple(v) for v in c], 'fab': True, 'img': base64.b64encode(b.getvalue()).decode()})
        print(k, nom, im.size, len(b.getvalue()) // 1024, 'KB', out[k][-1]['col'], r)
s = json.dumps(out, separators=(',', ':')); (AQUI / 'libreas.json').write_text(s); print('libreas.json', len(s) // 1024, 'KB')
