#!/usr/bin/env python3
"""Recomprime sin pérdida los PNG que lleva dentro el juego (libreas y rótulos): los píxeles quedan idénticos y se comprueba uno por uno.
Uso: python3 tools/carros/aligerar.py juego.html   (necesita pillow y pyoxipng)"""
import base64, io, pathlib, re, sys
from concurrent.futures import ProcessPoolExecutor
import oxipng
from PIL import Image
def uno(b):
    d = base64.b64decode(b); r = oxipng.optimize_from_memory(d, level=4, strip=oxipng.StripChunks.all(), deflate=oxipng.Deflaters.libdeflater(12))
    A, B = (Image.open(io.BytesIO(x)).convert('RGBA') for x in (d, r)); assert A.size == B.size and A.tobytes() == B.tobytes(), 'cambió un píxel'
    return base64.b64encode(r).decode() if len(r) < len(d) else b
if __name__ == '__main__':
    H = pathlib.Path(sys.argv[1]); s = H.read_bytes().decode(); L = sorted(set(re.findall(r'"(iVBOR[A-Za-z0-9+/=]+)"', s)), key=len, reverse=True); a = len(s)
    with ProcessPoolExecutor(4) as ex:
        for v, n in zip(L, ex.map(uno, L)): s = s.replace('"' + v + '"', '"' + n + '"')
    H.write_bytes(s.encode()); print(len(L), 'imágenes;', round(a / 1e6, 2), '->', round(len(s) / 1e6, 2), 'MB')
