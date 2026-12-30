# Copia del juego que dibuja a un cuarto de resolución, para pasar las pruebas en un equipo sin tarjeta gráfica.
# Con --menu-clasico usa los menús y colores de antes (settings.ui='old'), que son los que recorren rally, etapa1-3 y progresion.
# Enciende la clasificación online, que en el juego está en pausa (LB_PAUSA), para poder probarla.
# Uso: python3 test/version-ligera.py [entrada] [salida] [--menu-clasico]   y luego  GAME=salida node test/rally.test.js
import sys
viejo='--menu-clasico' in sys.argv
if viejo: sys.argv.remove('--menu-clasico')
e=sys.argv[1] if len(sys.argv)>1 else 'born-to-rally-DEV.html'; o=sys.argv[2] if len(sys.argv)>2 else 'test/shots/ligera.html'
s=open(e,encoding='utf8').read()
for a in ("cv.width=Math.round(VW*PR)","cv.height=Math.round(VH*PR)"):
    assert s.count(a)==1; s=s.replace(a,a[:-1]+"*0.25)")
s=s.replace("car:CARS.findIndex(c=>c.id==='fiera'),",'car:1,') # las pruebas miden con el Rally2 de siempre; el carro inicial de verdad lo prueba carga.test.js
s=s.replace('const LB_PAUSA=true;','const LB_PAUSA=false;') # las pruebas de la clasificación siguen corriendo (con Supabase bloqueado)
if viejo:
    assert s.count("ui:'new',")==1; s=s.replace("ui:'new',","ui:'old',")
    assert s.count('livery:4,libs')==1; s=s.replace('livery:4,libs','livery:0,libs')
import os; os.makedirs(os.path.dirname(o) or '.',exist_ok=True); open(o,'w',encoding='utf8').write(s); print(o)
