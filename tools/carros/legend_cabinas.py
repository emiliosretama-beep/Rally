#!/usr/bin/env python3
"""Pasa las cabinas GLB de ERAGames a cabinas.json. Rally Legend. Uso: python3 -I legend_cabinas.py CARPETA SALIDA (con las agujas de los relojes)
Deja sólo los triángulos que el piloto puede ver desde su asiento (la cámara no se mueve de ahí), junta los rótulos en una textura
y guarda aparte lo que se mueve: volante, palanca, freno de mano y pedales, con los nodos del LEEME."""
import base64, glob, io, json, math, pathlib, struct, sys
import numpy as np
from PIL import Image
import json as _j, os as _o  # carpeta de cada modelo: en un archivo local que no se sube (tools/carros/LEEME.md)
_N = _j.load(open(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)), '.', 'modelos.local.json'))); CAR = {k: _N[k] for k in ['centella', 'coloso', 'saeta', 'coyote']}
if len(sys.argv) > 3: CAR = {sys.argv[3]: sys.argv[4]}  # un solo carro: id y nombre del GLB
MOV = ['volante', 'palanca_cambios', 'freno_mano', 'pedal_embrague', 'pedal_freno', 'pedal_acelerador', 'aguja_rpm', 'aguja_velocidad']
AQUI = pathlib.Path(sys.argv[2]); b64 = lambda a: base64.b64encode(a.tobytes()).decode()
srgb = lambda c: np.where(c <= .0031308, c * 12.92, 1.055 * np.maximum(c, 1e-9) ** (1 / 2.4) - .055)
C = np.array([[0, 0, -1, 0], [0, 1, 0, 0], [1, 0, 0, 0], [0, 0, 0, 1.]])  # ejes del GLB (frente -Z) a los del juego (frente +X)
def local(n):
    if 'matrix' in n: return np.array(n['matrix'], float).reshape(4, 4).T
    x, y, z, w = n.get('rotation', [0, 0, 0, 1]); s = n.get('scale', [1, 1, 1]); M = np.eye(4)
    M[:3, :3] = np.array([[1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)], [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)], [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]]) * s
    M[:3, 3] = n.get('translation', [0, 0, 0]); return M
def visibles(P, eye):  # búfer de profundidad en tres direcciones hacia delante y a los lados, desde varios puntos cerca de la cabeza
    T = P.reshape(-1, 3, 3); vis = np.zeros(len(T), bool); R = 640
    for off in ([0, 0, 0], [0, .05, 0], [0, -.05, .05], [0, 0, -.06]):
        for yaw, pit in ((0, 0), (60, 0), (-60, 0), (0, -50), (0, 45)):
            a, b = math.radians(yaw), math.radians(pit); f = np.array([math.cos(a) * math.cos(b), math.sin(b), math.sin(a) * math.cos(b)]); r = np.array([-math.sin(a), 0, math.cos(a)]); u = np.cross(r, f)
            Q = (T - eye - off) @ np.stack([r, u, f], 1); Z = np.full((R, R), 1e9); I = np.full((R, R), -1)
            for k in np.nonzero((Q[:, :, 2] > .04).all(1))[0]:
                q = Q[k]; sx = (q[:, 0] / q[:, 2] / 1.25 * .5 + .5) * R; sy = (q[:, 1] / q[:, 2] / 1.25 * .5 + .5) * R
                x0, x1, y0, y1 = max(0, int(sx.min())), min(R - 1, int(sx.max()) + 1), max(0, int(sy.min())), min(R - 1, int(sy.max()) + 1)
                if x0 > x1 or y0 > y1: continue
                X, Y = np.meshgrid(np.arange(x0, x1 + 1) + .5, np.arange(y0, y1 + 1) + .5); d = (sy[1] - sy[2]) * (sx[0] - sx[2]) + (sx[2] - sx[1]) * (sy[0] - sy[2])
                if abs(d) < 1e-9: continue
                l0 = ((sy[1] - sy[2]) * (X - sx[2]) + (sx[2] - sx[1]) * (Y - sy[2])) / d; l1 = ((sy[2] - sy[0]) * (X - sx[2]) + (sx[0] - sx[2]) * (Y - sy[2])) / d; l2 = 1 - l0 - l1
                iz = l0 / q[0, 2] + l1 / q[1, 2] + l2 / q[2, 2]; z = 1 / np.maximum(iz, 1e-9); m = (l0 >= -.01) & (l1 >= -.01) & (l2 >= -.01) & (z < Z[y0:y1 + 1, x0:x1 + 1])
                Z[y0:y1 + 1, x0:x1 + 1][m] = z[m]; I[y0:y1 + 1, x0:x1 + 1][m] = k
            vis[np.unique(I[I >= 0])] = True
            cr = (Q[:, :, 2] <= .04).any(1) & (Q[:, :, 2] > .04).any(1); vis |= cr  # los que cruzan el plano de la cara se conservan
    return vis
out = {}
for key, name in CAR.items():
    d = open(glob.glob(f'{sys.argv[1]}/cabinas/{name}*cabina.glb')[0], 'rb').read(); n = struct.unpack('<I', d[12:16])[0]; j = json.loads(d[20:20 + n]); B = d[28 + n:]
    def acc(i):
        a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]; w = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}[a['type']]; t = np.dtype({5126: '<f4', 5125: '<u4', 5123: '<u2', 5121: 'u1'}[a['componentType']]); st = v.get('byteStride', w * t.itemsize); o = v.get('byteOffset', 0) + a.get('byteOffset', 0)
        r = np.stack([np.frombuffer(B, t, w, o + st * k) for k in range(a['count'])]) if st != w * t.itemsize else np.frombuffer(B, t, a['count'] * w, o).reshape(-1, w)
        return r / np.iinfo(t).max if a.get('normalized') else r
    N = j['nodes']; W = {}; par = {}
    def rec(i, M, mov):
        q = N[i]; G = M @ local(q); mov = q.get('name') if q.get('name') in MOV else mov; W[i] = (G, mov)
        for c in q.get('children', []): par[c] = i; rec(c, G, mov)
    for r in j['scenes'][j.get('scene', 0)]['nodes']: rec(r, np.eye(4), None)
    ix = {N[i].get('name'): i for i in range(len(N))}
    eye = (C @ W[ix['camara_piloto']][0])[:3, 3]
    # textura única con los rótulos; el resto apunta a un cuadro blanco
    ims, at = {}, Image.new('RGB', (512, 512), 'white'); cy = 20
    for k, im in enumerate(j.get('images', [])):
        v = j['bufferViews'][im['bufferView']]; m = Image.open(io.BytesIO(B[v.get('byteOffset', 0):v.get('byteOffset', 0) + v['byteLength']])).convert('RGBA'); ims[k] = m
    pos, cx, fila = {}, 4, 0
    for k, m in ims.items():
        s = min(1, 160 / m.width, 100 / m.height); m = m.resize((max(8, int(m.width * s)), max(8, int(m.height * s)))); 
        if cx + m.width + 4 > 512: cx, cy, fila = 4, cy + fila + 6, 0
        assert cy + m.height < 512, 'atlas lleno'
        bg = Image.new('RGB', m.size, (12, 13, 16)); bg.paste(m, (0, 0), m); at.paste(bg, (cx, cy)); pos[k] = (cx, cy, m.width, m.height); cx += m.width + 6; fila = max(fila, m.height)
    G = {}; pant = {}
    for i, (M, mov) in W.items():
        q = N[i]
        if 'mesh' not in q: continue
        Mo = np.eye(4) if mov is None else W[ix[mov]][0]; L = np.linalg.inv(Mo) @ M if mov else C @ M  # lo que se mueve se queda en los ejes de su nodo
        for p in j['meshes'][q['mesh']]['primitives']:
            mt = j['materials'][p['material']]; a = p['attributes']; id_ = acc(p['indices'])[:, 0].astype(int) if 'indices' in p else np.arange(j['accessors'][a['POSITION']]['count'])
            V = acc(a['POSITION'])[id_]; V = V @ L[:3, :3].T + L[:3, 3]; nn = acc(a['NORMAL'])[id_] @ np.linalg.inv(L[:3, :3]); nn = nn / np.maximum(np.linalg.norm(nn, axis=1, keepdims=True), 1e-9)
            pb = mt.get('pbrMetallicRoughness', {}); col = np.tile(np.array(pb.get('baseColorFactor', [1, 1, 1, 1])[:3], float), (len(id_), 1))
            if 'COLOR_0' in a: col = col * acc(a['COLOR_0'])[id_][:, :3]
            col = np.maximum(srgb(col), .045); uv = np.full((len(id_), 2), 8 / 512.)
            if mt['name'].startswith('pantalla'):
                u = acc(a['TEXCOORD_0'])[id_]; pant[mt['name'][9:]] = {'p': [round(float(x), 4) for x in V.reshape(-1)], 'n': [round(float(x), 3) for x in nn[0]], 'u': [round(float(x), 3) for x in u.reshape(-1)]}; continue
            tx = pb.get('baseColorTexture') or mt.get('emissiveTexture')
            if tx is not None and 'TEXCOORD_0' in a:
                x, y, w, h = pos[j['textures'][tx['index']]['source']]; u = np.clip(acc(a['TEXCOORD_0'])[id_], 0, 1); uv = np.stack([(x + .5 + u[:, 0] * (w - 1)) / 512, (y + .5 + u[:, 1] * (h - 1)) / 512], 1); col[:] = 1
            G.setdefault(mov or 'fijo', []).append((V, nn, col, uv))
    res = {'ojo': [round(float(v), 4) for v in eye], 'pant': pant, 'mov': {}}
    def pack(L):
        P, Nn, K, U = [np.concatenate(z) for z in zip(*L)]; a, z = P.min(0), P.max(0)
        row = np.concatenate([np.round((P - a) / np.maximum(z - a, 1e-6) * 65535), np.round(Nn * 127), np.round(np.clip(K, 0, 1) * 255), np.round(U * 65535)], 1).astype(int); u, inv = np.unique(row, axis=0, return_inverse=True); inv = inv.reshape(-1); assert len(u) < 65536
        return {'a': [round(float(v), 5) for v in a], 'z': [round(float(max(v, w + 1e-6)), 5) for v, w in zip(z, a)], 'p': b64(u[:, :3].astype('<u2')), 'n': b64(u[:, 3:6].astype('i1')), 'c': b64(u[:, 6:9].astype('u1')), 'u': b64(u[:, 9:].astype('<u2')), 'i': b64(inv.astype('<u2'))}
    P, Nn, K, U = [np.concatenate(z) for z in zip(*G['fijo'])]; v = np.repeat(visibles(P, eye), 3); res['fijo'] = pack([(P[v], Nn[v], K[v], U[v])])
    for m in MOV:
        if m in G: res['mov'][m] = dict(pack(G[m]), M=[round(float(x), 5) for x in (C @ W[ix[m]][0]).T.reshape(-1)])
    pn = io.BytesIO(); at.quantize(128, dither=0).save(pn, 'PNG', optimize=True); res['rotulos'] = base64.b64encode(pn.getvalue()).decode(); out[key] = res
    print(key, 'fijo', len(P) // 3, '->', int(v.sum()) // 3, 'tri; ojo', res['ojo'], 'pantallas', list(pant), {m: sum(len(q[0]) for q in G[m]) // 3 for m in MOV if m in G}, len(json.dumps(res)) // 1024, 'KB')
s = json.dumps(out, separators=(',', ':')); (AQUI / 'cabinas.json').write_text(s); print('cabinas.json', len(s) // 1024, 'KB')
