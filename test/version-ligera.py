# Copia del juego que dibuja a un cuarto de resolución, para pasar las pruebas en un equipo sin tarjeta gráfica.
# Uso: python3 test/version-ligera.py [entrada] [salida]   y luego  GAME=salida node test/rally.test.js
import sys
e=sys.argv[1] if len(sys.argv)>1 else 'born-to-rally-DEV.html'; o=sys.argv[2] if len(sys.argv)>2 else 'test/shots/ligera.html'
s=open(e,encoding='utf8').read()
for a in ("cv.width=Math.round(VW*PR)","cv.height=Math.round(VH*PR)"):
    assert s.count(a)==1; s=s.replace(a,a[:-1]+"*0.25)")
import os; os.makedirs(os.path.dirname(o) or '.',exist_ok=True); open(o,'w',encoding='utf8').write(s); print(o)
