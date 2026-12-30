# Carros: de Blender al juego

`convertir.mjs` pasa los GLB de ERA Garaje al bloque `carros-data` del juego.

1. Pon en una carpeta, por cada carro, `<nombre>_blanco.glb`, `<nombre>_blanco_ligero.glb` y `<nombre>_librea_ligero.glb`
   (los nombres están en `CAR`, al principio del archivo).
2. `npm i meshoptimizer` y `node tools/carros/convertir.mjs carpeta carros.json 20000`
3. Copia el contenido de `carros.json` en `<script id="carros-data">const CARROS=...;</script>`.

Hace esto: quita lo que no se ve, marca las líneas de la carrocería (`aristas.mjs`), aligera a unos 40 mil
triángulos por carro y guarda la librea. Con `liso` como último argumento deja la forma original del GLB.

Los GLB originales no están en el repositorio.

**Al final, siempre:** `python3 tools/carros/comprimir.py` (sin pérdida; baja cada carro a cerca de la mitad) y `node test/comprimido.test.js antes.html despues.html`.

## modelos.local.json

Dice en qué carpeta viene cada modelo: `{"r1": "carpeta_del_modelo", ...}`, con los ids del juego. No se sube al repositorio (está en `.gitignore`).
Si falta, se vuelve a escribir mirando los nombres de las carpetas de la entrega.
