# Born to Rally DEV (versión unida, 23 de diciembre de 2026)

`born-to-rally-DEV.html` es la fuente: se edita directamente. Sale de juntar:

- **Ambiente** (`dev-ambiente/`): estilo low-poly, 7 carros, cabinas, 20 libreas, garaje, portada y menús. Esa carpeta queda como referencia;
  volver a ejecutar su `construir.py` no actualiza este archivo.
- **DEV anterior al estilo realista**: tutorial, daños entre tramos, asistencia, clasificación por carro y clima, dificultad, medallas y premios.
- Después: música del menú, rivales en vivo, repetición, reto semanal y optimizaciones. 

## Sonido y afición (23 de diciembre)

- `MOT`: un motor sintetizado por carro, según los cilindros del carro real en que se inspira (Fiera y Lino, tres; los demás, cuatro). No hay grabaciones de nadie.
- `AFICION` / `AFI_T`: cornetas, trompetas, silbatos, cencerros y motosierras, según el tramo; se oyen al pasar junto al público.
- Campamentos (`x_carpa`, `x_iglu`, `x_silla`, `x_fogata`) y humo de colores (`W.beng`, `bengalas`). Son decorado: no chocan ni cambian la física.
- Los navegadores no dejan sonar nada sin un toque: si hace falta, la pantalla de carga pide "Toca para entrar". `test/ambiente.test.js` lo imita.

La versión realista está en `respaldos/born-to-rally-DEV-realista.html`.

## Salida, meta y controles (23 de diciembre)

- Arcos (`arcoGeo`, `arcoCanvas`): macizos y forrados con los patrocinadores inventados de los carros (`MARCAS`), sin letras ni cuadros. Oscuro en la salida, rojo en la meta.
  Los letreros de reloj y de cuadros junto a la meta se quedan: así lo pidió Emilio.
- Semáforo (`W.sem`, `semVe`): colgado del arco y en un poste con reloj; sigue la cuenta de siempre (3, 2, 1 y verde).
- `controles()`: carpas grandes de salida, STOP e intermedias donde el terreno es llano, comisarios, fotógrafos, vallas, velas, conos y camionetas.
- Es decorado: los choques son los de antes (la carpa azul del STOP y los postes de sus letreros).

## Orilla del camino (23 de diciembre)

Pedido por Emilio: hasta 1,5 m fuera del borde (medido al centro del carro) se corre igual que en el camino; entre 1,5 y 2,5 m el terreno frena
poco a poco, y después como antes (`ORILLA`, `ORILLA_R` en `physicsStep`). Antes frenaba de golpe a los 32 cm. **Cambia la física:** se puede
cortar más, así que los tiempos no son del todo comparables con los de la versión estable. `test/ref-base.json` está recalculado.

## Velocidades, caja, reversa y ambientes (24 de diciembre)

- Velocidad máxima en asfalto (`CARS.top`): Titán 200, Lince 201, Nopal y Lanza 200, Fiera 185, Lino y Rayo 180 km/h. Fuentes: ficha del Toyota GR Yaris Rally1 (201),
  Hyundai i20 N Rally1 (unos 200), Škoda Fabia RS Rally2 (unos 200), Ford Fiesta Rally3 (115 mph). **Estimadas**, sin dato publicado: Lanza (como el Nopal), Lino y Rayo.
  En grava y nieve, proporcionalmente menos. El arranque y el agarre en curva son los de antes; las medallas y los rivales están recalculados.
- Caja de cinco marchas en los siete, como los de verdad.
- En reversa el volante ya no se invierte. El piloto automático levanta antes de los saltos.
- Ambientes: `fac` se llama Nuevo; `new`, Normal; `old`, Rendimiento (sin nubes, brillos ni rayos y con sombras ligeras: `GFX_R`).
- Sin barra de avance al manejar.
- Los límites de `ranking/supabase-v3.sql` están medidos con las velocidades viejas. Con las nuevas, el piloto automático queda entre 24 y 30 % por encima del límite (antes, más): no rechaza tiempos normales, pero conviene volver a medirlos (`test/medir-limites.js`).

## Ritmo (24 de diciembre)

- `RITMO=0.8`: el carro se mueve un 20 % más despacio de lo que marca el velocímetro, que sigue llegando a 180-201 km/h. Los tramos duran un 25 % más.
  `vx`, `vy` y `vf` van en la escala del velocímetro; lo que avanza por segundo es eso por `RITMO`. Volante, freno de mano y cambio responden igual de rápido.
- Los récords anteriores ya no se podrían batir: los nuevos se guardan como `best:v4`, `rally:v4` y `rallyc:v2`, y el reto semanal con `v:2`. Las medallas se conservan.
- `PRG_REF` queda fija con los tiempos de antes y sólo juzga los récords `v3`. Su generador está en `respaldos/ref-medallas-v3.js`: no usarlo con el juego actual.
- La clasificación online de antes tampoco es comparable: esta versión necesita tabla nueva.

## Premios de las libreas

*De equipo* es de todos. Las demás se ganan (`LIB_NEED`): m medallas, s platas o mejor, g oros, c dificultad de campeonato ganada.
Los colores lisos de premio son para el Titán y el Lince, que no tienen libreas propias.

## Pruebas

`python3 test/version-ligera.py` hace la copia para equipos sin tarjeta gráfica. Con `--menu-clasico`, los menús de antes, que son los que recorren
`rally`, `etapa1`-`etapa3`, `progresion`, `botones` y `camara-menu`. Los menús nuevos los recorre `garaje.test.js`; el resto, con los nuevos.

## Pendiente

- FPS en iPhone y iPad de verdad.
- SQL en Supabase: `ranking/supabase-v3.sql` y `ranking/supabase-v4-reto.sql`. Sólo aceptan Titán, Nopal y Lino; los otros cuatro carros guardan el tiempo en el aparato.
