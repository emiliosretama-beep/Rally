"""Ordena los datos del juego para que se pueda jugar antes de que baje todo el archivo.
Primero van las fotos de los tramos, el carro inicial y el código; después, en pedazos, los sonidos, la voz y los demás carros (ver «Baja» en el juego).
  partir(s): de los cuatro bloques de siempre (carros-data, legend-data, motor-data, vo-data) a los pedazos.   juntar(s): lo contrario.
Las herramientas que cambian carros, motores o voces llaman a juntar() al leer y a partir() al escribir, así siguen viendo los bloques de siempre.
Uso: python3 tools/carga/partir.py juego.html [juntar]"""
import re, json, sys
INI = 'fiera'  # el carro con el que empieza todo jugador nuevo: es el único que va antes que el código
ORDEN = ['r2', 'r1', 'lino', 'rayo', 'lince', 'lanza', 'subito', 'mitico', 'lino206', 'yarara2', 'yarara1', 'coloso', 'centella', 'saeta', 'coyote']
MOT1 = ['r3a', 'r3ac', 'golpes', 'silbo', 'grava']  # lo que suena en la primera carrera
D = json.JSONDecoder()
J = lambda o: json.dumps(o, separators=(',', ':'), ensure_ascii=False)
def bloque(s, i):
    a = s.index(f'<script id="{i}">'); b = s.index('</script>', a) + 9; return a, b, s[a + len(f'<script id="{i}">'):b - 9]
def lee(t, m): i = t.index(m) + len(m); return D.raw_decode(t[i:])[0]
def partido(s): return '<script id="d-base">' in s
def partir(s):
    if partido(s) or '/*pesos*/' not in s: return s  # una versión de antes de la pantalla de carga se queda como está
    B = {i: bloque(s, i) for i in ('carros-data', 'legend-data', 'motor-data', 'vo-data')}
    c, l, m, v = (B[i][2] for i in B); O = {}
    for n in ('CARROS', 'CABINAS', 'LIBREAS', 'CLASE_FOTO'): O[n] = (lee(c, n + '='), lee(l, f'Object.assign({n},'))
    mot = lee(m, 'const MOTB='); voz = lee(v, 'const VO_DATA='); notas = {'m': m[:m.index('const MOTB=')], 'v': v[:v.index('const VO_DATA=')]}
    todos = {**O['CARROS'][0], **O['CARROS'][1]}; assert set(todos) == set(ORDEN) | {INI}, 'carro sin lugar en ORDEN'
    leg = set(O['CARROS'][1]); fotos = {k: [L.get('img') for L in e] for d in O['LIBREAS'] for k, e in d.items()}
    sin = [{k: [{a: b for a, b in L.items() if a != 'img'} for L in e] for k, e in d.items()} for d in O['LIBREAS']]
    sc = lambda i, t, x='': f'<script id="{i}"{x}>{t}</script>\n'
    carro = lambda k: 'Object.assign(CARROS,%s);Object.assign(CABINAS,%s);' % (J({k: todos[k]}), J({k: {**O['CABINAS'][0], **O['CABINAS'][1]}[k]}))
    img = lambda k: '%s.forEach((x,i)=>{LIBREAS.%s[i].img=x;});' % (J(fotos[k]), k)
    de = lambda k: ' data-de="%s"' % ('legend' if k in leg else 'carros')
    base = sc('d-base', '/* datos de los carros: el orden lo pone tools/carga/partir.py */const CARROS={},CABINAS={},CLASE_FOTO={},MOTB={},VO_DATA={},LIBREAS=' + J(sin[0]) + ';Object.assign(LIBREAS,' + J(sin[1]) + ');') + sc('d-' + INI, carro(INI), de(INI))
    des = [sc('m-1', notas['m'] + 'Object.assign(MOTB,' + J({k: mot[k] for k in MOT1}) + ');')] + [sc('v-' + k, (notas['v'] if not i else '') + 'Object.assign(VO_DATA,' + J({k: voz[k]}) + ');') for i, k in enumerate(voz)]
    des.append(sc('l-' + INI, img(INI)))
    for i, q in enumerate(('carros', 'legend')): des.append(sc('f-' + q, 'Object.assign(CLASE_FOTO,' + J(O['CLASE_FOTO'][i]) + ');'))
    hechos = set(MOT1); usa = motores(s)
    for k in ORDEN:
        q = [x for x in usa.get(k, []) if x not in hechos]; hechos |= set(q)
        des.append(sc('d-' + k, carro(k) + img(k) + ('Object.assign(MOTB,' + J({x: mot[x] for x in q}) + ');' if q else ''), de(k)))
    r = [x for x in mot if x not in hechos]
    if r: des.append(sc('m-2', 'Object.assign(MOTB,' + J({x: mot[x] for x in r}) + ');'))
    for i in sorted(B, key=lambda i: -B[i][0]): a, b, _ = B[i]; s = s[:a] + s[b + (s[b] == '\n'):]
    p = s.rindex('<script>'); f = s.rindex('</script>') + 9; f += s[f] == '\n'
    s = s[:p] + base + s[p:f] + ''.join(des) + s[f:]
    return pesos(s)
def motores(s):
    """qué grabaciones usa cada carro, leído de la tabla MOT del juego"""
    i = s.rindex('<script>'); t = s[i:]; a = t.index('MOT={'); t = t[a:a + 9000]; o = {}
    for k in ORDEN + [INI]:
        m = re.search(r'[{,\n ]%s:\{(.*?)\}' % k, t, re.S)
        if m: o[k] = re.findall(r"\b(?:b|s|cbk):'(\w+)'", m[1])
    return o
def pesos(s):
    """anota en la pantalla de carga cuánto pesa cada pedazo, para que el avance sea de verdad"""
    P = [[i, len(t)] for i, t in re.findall(r'<script id="([\w-]+)"[^>]*>(.*?)</script>', s, re.S)]
    k = [i for i, _ in P].index('d-' + INI) + 1; j = s.rindex('<script>'); P.insert(k, ['juego', len(s[j:s.index('</script>', j)]) - 8])
    return re.sub(r'/\*pesos\*/\[.*?\]/\*fin\*/', lambda m: '/*pesos*/' + J(P) + '/*fin*/', s, count=1)
def juntar(s):
    if not partido(s): return s
    P = {}; 
    for m in re.finditer(r'<script id="((?:d|l|f|m|v)-[\w]+)"([^>]*)>(.*?)</script>\n?', s, re.S): P[m[1]] = (m[2], m[3])
    C = {n: ({}, {}) for n in ('CARROS', 'CABINAS', 'LIBREAS', 'CLASE_FOTO')}; b = P['d-base'][1]; C['LIBREAS'] = (lee(b, 'LIBREAS='), lee(b, 'Object.assign(LIBREAS,')); mot = {}; voz = {}
    for i, (x, t) in P.items():
        if i == 'd-base': continue
        q = 1 if 'legend' in x or i == 'f-legend' else 0
        for n in ('CARROS', 'CABINAS', 'CLASE_FOTO'):
            if f'Object.assign({n},' in t: C[n][q].update(lee(t, f'Object.assign({n},'))
        for a, g in (('MOTB', mot), ('VO_DATA', voz)):
            if f'Object.assign({a},' in t: g.update(lee(t, f'Object.assign({a},'))
        m = re.search(r'(\[(?:"[^"]*",?)*\])\.forEach\(\(x,i\)=>\{LIBREAS\.(\w+)', t)
        if m:
            for d in C['LIBREAS']:
                if m[2] in d:
                    for L, z in zip(d[m[2]], json.loads(m[1])): L['img'] = z
    s = re.sub(r'<script id="(?:d|l|f|m|v)-[\w]+"[^>]*>.*?</script>\n?', '', s, flags=re.S)
    nm = P['m-1'][1]; nm = nm[:nm.index('Object.assign(')]; nv = P['v-es'][1]; nv = nv[:nv.index('Object.assign(')]
    w = lambda i, t: f'<script id="{i}">{t}</script>\n'
    y = w('carros-data', '/* carros de ERAGames: generado por src/carros/empacar.py */const ' + ','.join(f'{n}={J(C[n][0])}' for n in C) + ';')
    y += w('legend-data', '/* Rally Legend: generado por tools/carros/legend_*.py */' + ''.join(f'Object.assign({n},{J(C[n][1])});' for n in C))
    y += w('motor-data', nm + 'const MOTB=' + J(mot) + ';') + w('vo-data', nv + 'const VO_DATA=' + J(voz) + ';')
    p = s.rindex('<script>'); return s[:p] + y + s[p:]
if __name__ == '__main__':
    f = sys.argv[1]; s = open(f, encoding='utf-8').read(); s = (juntar if 'juntar' in sys.argv else partir)(s); open(f, 'w', encoding='utf-8').write(s); print(f, round(len(s) / 1e6, 2), 'MB', 'en pedazos' if partido(s) else 'junto')
