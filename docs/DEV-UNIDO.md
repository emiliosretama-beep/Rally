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

## Premios de las libreas

*De equipo* es de todos. Las demás se ganan (`LIB_NEED`): m medallas, s platas o mejor, g oros, c dificultad de campeonato ganada.
Los colores lisos de premio son para el Titán y el Lince, que no tienen libreas propias.

## Pruebas

`python3 test/version-ligera.py` hace la copia para equipos sin tarjeta gráfica. Con `--menu-clasico`, los menús de antes, que son los que recorren
`rally`, `etapa1`-`etapa3`, `progresion`, `botones` y `camara-menu`. Los menús nuevos los recorre `garaje.test.js`; el resto, con los nuevos.

## Pendiente

- FPS en iPhone y iPad de verdad.
- SQL en Supabase: `ranking/supabase-v3.sql` y `ranking/supabase-v4-reto.sql`. Sólo aceptan Titán, Nopal y Lino; los otros cuatro carros guardan el tiempo en el aparato.
