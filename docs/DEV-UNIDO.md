# Born to Rally DEV (versión unida, 23 de diciembre de 2026)

`born-to-rally-DEV.html` es la fuente: se edita directamente. Sale de juntar:

- **Ambiente** (`dev-ambiente/`): estilo low-poly, 7 carros, cabinas, 20 libreas, garaje, portada y menús. Esa carpeta queda como referencia;
  volver a ejecutar su `construir.py` no actualiza este archivo.
- **DEV anterior al estilo realista**: tutorial, daños entre tramos, asistencia, clasificación por carro y clima, dificultad, medallas y premios.
- Después: música del menú, rivales en vivo, repetición, reto semanal y optimizaciones. **Los motores son los de siempre.**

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
