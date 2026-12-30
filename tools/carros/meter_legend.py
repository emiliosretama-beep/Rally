#!/usr/bin/env python3
"""Mete (o cambia) un carro en el bloque legend-data del juego. Uso: python3 -I tools/carros/meter_legend.py CARPETA juego.html
CARPETA: carros.json, cabinas.json y libreas.json de legend_carros.py, legend_cabinas.py y legend_libreas.py con un solo carro."""
import json, pathlib, sys
sys.path.insert(0,__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','carga'));from partir import juntar,partir  # el juego guarda los datos en pedazos
Z = pathlib.Path(sys.argv[1]); H = pathlib.Path(sys.argv[2]); s = juntar(H.read_bytes().decode()); a = len(s); D = json.JSONDecoder(); i0 = s.index('<script id="legend-data">')
for nom, f in (('CARROS', 'carros'), ('CABINAS', 'cabinas'), ('LIBREAS', 'libreas')):
    m = f'Object.assign({nom},'; i = s.index(m, i0) + len(m); o, n = D.raw_decode(s[i:]); o.update(json.loads((Z / f'{f}.json').read_text())); s = s[:i] + json.dumps(o, separators=(',', ':')) + s[i + n:]; print(nom, list(o))
s = partir(s); H.write_bytes(s.encode()); print(round(a / 1e6, 2), '->', round(len(s) / 1e6, 2), 'MB')
