# Imágenes de Born to Rally: dónde va cada una

Todo sale del juego real (`born-to-rally-DEV.html`, commit `103563f`; las de Montecarlo, del `5d8a301`, con el tramo rehecho). Sin IA. Sólo se ajustó color y contraste, y se añadieron logo y textos.
**No publiques hasta que la versión nueva esté en itch.io:** los carros sucios y los tramos rehechos aún están sólo en la DEV.

## itch/
| Archivo | Dónde va |
|---|---|
| `portada-630x500.png` | Cover image |
| `portada-1260x1000.png` | La misma al doble. Puedes subir ésta: misma proporción, más nítida |
| `portada-animada.gif` | Cover animada (630x500, 1,7 MB): el mismo salto con 6 carros. Opcional |
| `cabecera-1920x640.jpg` | Edit theme → Banner |
| `cabecera-960x320.jpg` | La misma, ligera |
| `capturas/01` a `11` | Screenshots, en ese orden |

La portada es la **A**, el salto del Nopal R2 con la librea ERAGames 20, elegida por Emilio. B, C y D están en `propuestas/`.
Las franjas de la cabecera, la portada D y el reel son un montaje de fotos: en el juego no corren varios carros a la vez.

## instagram/
| Archivo | Dónde va |
|---|---|
| `portada-reel.jpg` | Portada del reel (1080x1920). Seis carros; el logo cae dentro del recorte 3:4 de la cuadrícula |
| `foto-perfil.png` | Foto de perfil (1080x1080, probada en círculo a 110 px). `foto-perfil-320.png` es la ligera |
| `post-1` a `post-7` | Publicaciones verticales (1080x1350) |
| `carrusel/1` a `6` | Un solo carrusel, en ese orden: seis superficies, seis carros |
| `carrusel-cabinas/1` a `7` | Otro carrusel: la cabina de cada carro |
| `TEXTOS.md` | Texto en inglés para cada una |

## fotos/ (sin texto añadido)
- `horizontales/` 1920x1080 · `verticales/` 1080x1350 y una 1080x1920 · `carros/` los 11, uno por uno
- `primera-persona/` la cabina de los 7 carros modernos, horizontal y vertical
- `menus-y-juego/` pantallas reales: garaje, reto semanal, elegir tramo, campeonato y manejando

## libreas/
Las 71 libreas del juego, con nombre y cómo se gana cada una. Son para consultar, no para publicar.

## ACTUALIZACION.md
Texto para anunciar la actualización: devlog de itch.io y versión corta para redes, en inglés y español.

## Tamaños
- Instagram: 1080x1350 (4:5) para posts, cuadrícula en 3:4, reel 1080x1920. Son guías de 2026 (Buffer y Linearity); la ayuda oficial de Instagram no se pudo leer.
- itch.io: portada 630x500 (mínimo 315x250) y tope de 3 MB por imagen, según foros y guías. itch.io bloqueó la lectura de su documentación; confírmalo en el formulario al subir. No hay medida oficial encontrada para la cabecera.
- GIF: hay quejas de que itch.io a veces deja el GIF quieto al procesarlo. Mira la página después de subirlo; si falla, usa la portada PNG.

## Cuidados
- **Suciedad y golpes subidos a propósito.** En las fotos de lodo y nieve la suciedad está al máximo o casi; jugando se tarda alrededor de un minuto y medio. En las del choque, los golpes extra usan la función de daño del juego. El juego puede verse así, pero no siempre tan marcado.
- **Rally Legend**: salen en grupo en el post 1 y en `capturas/05-categorias.jpg`, y uno por uno en `fotos/carros/`. Se parecen a clásicos reales: piénsalo antes de usar esas fotos sueltas.
- En `fotos/menus-y-juego/reto.jpg` se ocultó la clasificación, que aún no está activa.
- Nada dice "gratis" ni "ya disponible".

## Rehacer una imagen
En `taller/`: `python3 tomas.py`, `node foto.js tomas.json raw 4 3`, `node ui.js raw/ui`, `VERT=1 node ui.js raw/ui cab0,cab1,cab2`, y luego `node componer.js itch.js` (o `instagram.js`, `limpias.js`, `portadas.js`). Las libreas: `node libreas-datos.js` y `node componer.js libreas.js`. El PDF: `node pdf.js ../born-to-rally-imagenes.pdf`. El GIF: `node gif.js ../itch/portada-animada.gif`.
La letra Saira Condensed es la del juego (licencia OFL).
