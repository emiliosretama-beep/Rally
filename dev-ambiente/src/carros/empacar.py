#!/usr/bin/env python3
"""Pasa los tres GLB low-poly de ERAGames al bloque compacto del juego (carros.json).
Uso: python3 empacar.py CARPETA_CON_LOS_GLB . Sólo cambia de ejes, junta materiales y comprime números: no toca la forma ni la librea."""
import base64, glob, io, json, pathlib, struct, sys
import numpy as np
from PIL import Image
import json as _j, os as _o  # carpeta de cada modelo: en un archivo local que no se sube (tools/carros/LEEME.md)
_N = _j.load(open(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)), '../../../tools/carros', 'modelos.local.json'))); CAR = {k: _N[k] for k in ['r1', 'r2', 'lino', 'lince', 'lanza', 'fiera', 'rayo']}
EM = {'faro_luz': [1.75, 1.75, 1.65], 'calavera': [1.2, .10, .09], 'luz_roja': [1.3, .1, .08], 'luz_naranja': [1.25, .5, .08]}
AQUI = pathlib.Path(__file__).resolve().parent
srgb = lambda c: c * 12.92 if c <= .0031308 else 1.055 * c ** (1 / 2.4) - .055
b64 = lambda a: base64.b64encode(a.tobytes()).decode()
out = {}
for k, name in CAR.items():
    f = glob.glob(f'{sys.argv[1]}/*{name}*.glb')[0]; d = open(f, 'rb').read(); n = struct.unpack('<I', d[12:16])[0]; j = json.loads(d[20:20 + n]); B = d[28 + n:]
    def acc(i):
        a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]; w = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3}[a['type']]; t = {5126: '<f4', 5125: '<u4', 5123: '<u2', 5121: 'u1'}[a['componentType']]
        assert 'byteStride' not in v or v['byteStride'] == w * np.dtype(t).itemsize
        return np.frombuffer(B, t, a['count'] * w, v.get('byteOffset', 0) + a.get('byteOffset', 0)).reshape(-1, w)
    mats = [m['name'] for m in j['materials']]; cols = {}
    for m in j['materials']: cols[m['name']] = EM.get(m['name']) or [round(srgb(c), 3) for c in m['pbrMetallicRoughness'].get('baseColorFactor', [1, 1, 1])[:3]]
    for m in ('plastico', 'negro', 'junta', 'carbono', 'malla', 'llanta'):  # el negro puro se come la forma con la luz del juego
        if m in cols: cols[m] = [max(c, .055) for c in cols[m]]
    def junta(node):
        P, N, U, M = [], [], [], []
        for p in j['meshes'][node['mesh']]['primitives']:
            m = mats[p['material']]
            if m == 'lente': continue
            at = p['attributes']; ix = acc(p['indices'])[:, 0].astype(int); q = acc(at['POSITION'])[ix]; r = acc(at['NORMAL'])[ix]
            P.append(np.stack([-q[:, 2], q[:, 1], q[:, 0]], 1)); N.append(np.stack([-r[:, 2], r[:, 1], r[:, 0]], 1))
            U.append(acc(at['TEXCOORD_0'])[ix] if 'TEXCOORD_0' in at else np.full((len(ix), 2), -1.)); M += [m] * len(ix)
        return np.concatenate(P), np.concatenate(N), np.concatenate(U), np.array(M)
    def pack(g):
        P, N, U, M = g; L = sorted(set(M)); a, z = P.min(0), P.max(0)
        row = np.concatenate([np.round((P - a) / (z - a) * 65535), np.round(N * 127), np.round(np.clip(U, 0, 1) * 65535), np.array([L.index(m) for m in M])[:, None]], 1).astype(int)
        u, inv = np.unique(row, axis=0, return_inverse=True); inv = inv.reshape(-1)
        return {'a': [round(float(v), 5) for v in a], 'z': [round(float(v), 5) for v in z], 'L': L, 'p': b64(u[:, :3].astype('<u2')), 'n': b64(u[:, 3:6].astype('i1')), 'u': b64(u[:, 6:8].astype('<u2')), 'm': b64(u[:, 8].astype('u1')), 'i': b64(inv.astype('<u2'))}
    nod = {q['name']: q for q in j['nodes'] if 'mesh' in q}; body = junta(nod['carroceria'])
    def cen(m, f=lambda p: True):
        s = body[0][body[3] == m]; s = np.array([p for p in s if f(p)]); return [round(float(v), 3) for v in (s.min(0) + s.max(0)) / 2] if len(s) else None
    xs = body[0][:, 0]; fr = cen('faro_luz', lambda p: p[2] > 0 and p[0] > 1) or cen('faro_fondo', lambda p: p[2] > 0 and p[0] > 1); tl = cen('calavera', lambda p: p[2] > 0 and p[0] < 0) or cen('luz_roja', lambda p: p[2] > 0)
    ex = (cen('metal', lambda p: p[0] < -1.2) if k != 'r1' else None) or [float(xs.min()), .33, 0 if k == 'r1' else .3]
    v = j['bufferViews'][j['images'][0]['bufferView']]; im = Image.open(io.BytesIO(B[v.get('byteOffset', 0):v.get('byteOffset', 0) + v['byteLength']])).convert('RGB')
    im.save(f'/tmp/{k}.png'); pn = io.BytesIO(); im.quantize(128, dither=0).save(pn, 'PNG', optimize=True)
    T = lambda s: [-nod[s]['translation'][2], nod[s]['translation'][1], abs(nod[s]['translation'][0])]
    out[k] = {'col': cols, 'cuerpo': pack(body), 'del': pack(junta(nod['rueda_DI'])), 'tra': pack(junta(nod['rueda_TI'])), 'ejes': [T('rueda_DI'), T('rueda_TI')], 'largo': [round(float(xs.min()), 3), round(float(xs.max()), 3)], 'faro': fr, 'cala': tl, 'escape': ex, 'tam': im.size, 'librea': base64.b64encode(pn.getvalue()).decode()}
    print(k, name, len(body[0]) // 3, 'tri', 'librea', im.size, len(pn.getvalue()) // 1024, 'KB', 'faro', fr, 'cala', tl, 'escape', ex, 'ejes', out[k]['ejes'])
s = json.dumps(out, separators=(',', ':')); (AQUI / 'carros.json').write_text(s); print('carros.json', len(s) // 1024, 'KB')
