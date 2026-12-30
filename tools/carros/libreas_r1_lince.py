#!/usr/bin/env python3
"""Mete en el juego las libreas propias del Titán R1 y del Lince R1 (bloque LIBREAS). Se llaman por patrocinador inventado y dorsal.
Uso: python3 -I tools/carros/libreas_r1_lince.py CARPETA juego.html   (CARPETA: la de libreas de los Rally1, con png_2048 y libreas.json)
Si ya estaban, las cambia por las nuevas; las de los otros carros no se tocan. El orden no se debe cambiar: la elegida se guarda por posición."""
import base64, io, json, pathlib, sys
from PIL import Image
Z = pathlib.Path(sys.argv[1]); H = pathlib.Path(sys.argv[2])
import json as _j, os as _o  # carpeta de cada modelo: en un archivo local que no se sube (tools/carros/LEEME.md)
_N = _j.load(open(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)), '.', 'modelos.local.json')))
L = {'r1': (_N['r1'], [('naranja', 'Relampo 4'), ('ondas', 'Garrazo 8'), ('hielo', 'Relampo 3'), ('remolino', 'Relampo 20')]),
     'lince': (_N['lince'], [('celeste', 'Nopalub 18'), ('roja', 'Relampo 22'), ('verde', 'Garrazo 55'), ('retro', 'Gravazul 13')])}
J = json.loads((Z / 'libreas.json').read_text()); s = H.read_bytes().decode(); i = s.index('LIBREAS={') + 8; D, n = json.JSONDecoder().raw_decode(s[i:]); a0 = len(s)
for k, (auto, ls) in L.items():
    D[k] = []
    for f, nom in ls:
        im = Image.open(Z / 'png_2048' / f'{auto}_{f}.png').convert('RGB'); assert im.size == (2048, 1600)
        q = im.quantize(64, dither=0); b = io.BytesIO(); q.save(b, 'PNG', optimize=True)
        c = []; m = im.resize((256, 200), 0).quantize(24); p = m.getpalette()  # tres colores que más ocupan y se distinguen: botón del garaje y esquirlas
        for _, t in sorted(m.getcolors(), reverse=True):
            v = p[t * 3:t * 3 + 3]
            if all(sum(abs(x - y) for x, y in zip(v, w)) > 110 for w in c): c.append(v)
        c = (c + [c[0]] * 2)[:3]; r = J[f'{auto}_{f}']['rines']
        D[k].append({'n': nom, 'rin': [round(int(r[j:j + 2], 16) / 255, 3) for j in (1, 3, 5)], 'col': ['#%02x%02x%02x' % tuple(v) for v in c], 'fab': True, 'img': base64.b64encode(b.getvalue()).decode()})
        print(k, nom, len(b.getvalue()) // 1024, 'KB', D[k][-1]['col'], r)
s = s[:i] + json.dumps(D, separators=(',', ':')) + s[i + n:]; H.write_bytes(s.encode()); print('juego', round(len(s) / 1e6, 2), 'MB (+', round((len(s) - a0) / 1e6, 2), ')')
