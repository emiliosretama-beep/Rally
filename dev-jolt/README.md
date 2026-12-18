# Born to Rally · prototipo Jolt (DEV)

Copia del juego con la **física de vehículo de Jolt Physics** para compararla con la física actual.
La versión estable (`../index.html`) no se toca: este prototipo vive sólo en `dev-jolt/index.html`.

- Librería: [JoltPhysics.js](https://github.com/jrouwe/JoltPhysics.js) **1.1.2** (MIT), la versión web del motor
  [Jolt Physics](https://github.com/jrouwe/JoltPhysics) de Jorrit Rouwé. Se carga del CDN con la versión fija:
  `https://cdn.jsdelivr.net/npm/jolt-physics@1.1.2/dist/jolt-physics.wasm-compat.js` (WebAssembly dentro del .js).
- Sólo se descarga cuando eliges *Jolt*. Sin internet, el juego avisa y sigue con la física actual.
- Los tiempos de este prototipo **no** van a la clasificación online.

## Cómo comparar

- **En carrera**: botón **ACTUAL / JOLT** (en vertical, debajo de la pausa; en horizontal, a la izquierda del cronómetro).
  Se puede cambiar en marcha: el coche sigue donde está, con su velocidad.
- **En el menú**: Opciones → *Física (DEV)* → Actual / Jolt. Se recuerda.
- Los controles son los mismos (táctil, teclado y mando): Jolt recibe volante, gas, freno, freno de mano y cambio.

## Qué hace Jolt y qué sigue igual

Jolt simula el coche entero con `VehicleConstraint` + `WheeledVehicleController`: chasis con masa e inercia, 4 ruedas
con suspensión (muelle y amortiguador), barras estabilizadoras, motor con curva de par, embrague, diferenciales
(4x4 en Rally 1 y 2; tracción delantera en el Lino 206) y neumáticos con curvas de agarre. El suelo es un
`HeightFieldShape` de 64 × 64 m con la altura real del tramo (relieve + la carretera), que se rehace alrededor del coche.

Sigue siendo del juego: árboles, muros, biondas y taludes (después de cada choque se le pasa a Jolt la nueva posición
y velocidad), la dirección (el volante que gira poco a poco y la ayuda de contravolante), el agarre de cada superficie
(grava, nieve, hielo, mojado, fuera de pista), los daños, el HUD, el sonido y el dibujo. El menú y la demo usan siempre
la física actual.

## Parámetros del manejo (`JCFG` en el código)

| Parámetro | Valor | Para qué |
|---|---|---|
| `muK` | 0,95 | Agarre: un 95 % del de la física actual. Con 0,8 el coche era lento y torpe. |
| `comY` | −0,55 m | Centro de masas muy bajo. Con ~2 g de agarre arcade un coche real levanta las ruedas de dentro y subvira. |
| `arb` | 6000 | Barras estabilizadoras duras: menos balanceo. |
| `springHz` / `springDamp` | 1,45 / 0,6 | Suspensión larga y blanda de rally, bien amortiguada. |
| `torque` | 850 N·m | Par (escala con la potencia y el peso de cada coche). 0-100 en 3,3 s (actual 3,8 s). |
| `gearK` | 0,9 | Marchas algo más largas (Jolt llega al corte un poco antes de la velocidad teórica). |
| `engI` / `wheelI` | 0,05 / 4 | Inercia baja del motor y alta de las ruedas. Sin esto las ruedas oscilaban (patina, agarra, patina) en cada paso. |
| `lonPeak` / `latPeak` | 15 % / 5° | Dónde da cada neumático su máximo agarre (de frente y de lado). |
| `latFallF` / `latFallR` | 0,9 / 0,8 | Agarre lateral pasado el pico: la trasera pierde más, así el coche derrapa y se recoge. |
| `brakeF` / `brakeR` | 6000 / 2200 N·m | Frenada cargada adelante: frenar en curva no hace trompo. |
| `absSlip` / `tcSlip` | 0,15 / 0,45 | ABS y control de tracción suaves. |
| `hb` / `hbLat` | 3000 N·m / 55 % | Freno de mano: bloquea la trasera y le quita agarre lateral. Gira como el actual (146° frente a 151°). |
| `slipLat` | 45 % | Círculo de fricción: rueda que patina con gas agarra menos de lado (derrape con gas en tierra). |
| `yawDamp` | 0,6 | Amortiguación de giro: que un derrape no acabe en trompo. |
| `drift` | 0,22 | Ayuda arcade: con gas en pleno derrape el coche empuja hacia delante (igual que la física actual). |
| `pitchRoll` | 0,6 rad | Inclinación máxima: el coche no vuelca. |

Cambios propios sobre Jolt (y por qué):
- **Caja de cambios del juego** sobre el modo manual de Jolt: la automática de Jolt no sube de marcha si las ruedas
  patinan más de un 10 %, y en grava se quedaba en el corte de 7000 rpm.
- **Embrague abierto al frenar o casi parado**: si no, el ralentí empujaba el coche a 14 km/h con el freno pisado.
- **Círculo de fricción** en el callback `GetCombinedFriction`: Jolt calcula el agarre de frente y de lado por separado,
  y sin esto el freno de mano no cruzaba la trasera (4° de deriva).

## Medidas (Playwright, Chromium sin pantalla)

`node dev-jolt/test/jolt.test.js` (maniobras) y `node dev-jolt/test/fps.test.js` (FPS en 390 × 844 con los controles
táctiles reales). Con `JOLT_LOCAL=ruta/al/jolt-physics.wasm-compat.js` usan una copia local idéntica a la del CDN.

| | Física actual | Física Jolt |
|---|---|---|
| 0-100 km/h (grava) | 3,83 s | 3,32 s |
| Frenada | 117 → 0 km/h en 1,54 s, 23 m | 124 → 0 km/h en 1,43 s, 24 m |
| Giro 1,2 s a 60 km/h | 59° | 45° |
| Freno de mano a 70 km/h | 60° de deriva, 151° de giro | 53° de deriva, 146° de giro |
| Piloto automático, Bosque / Nieve / Asfalto / Colinas / Riudecanyes | 94,0 / 105,0 / 101,3 / 94,6 / 86,8 s | 94,5 / 103,3 / 106,2 / 99,7 / 89,0 s (0 choques) |
| Física por paso (1/120 s) | 0,023-0,034 ms | 0,14 ms (+ 0,7 ms al rehacer el terreno, ~1 vez/s) |
| FPS 390 × 844 (render por CPU, sólo para comparar; antes y después de Jolt) | 15,1 y 13,5 | 13,8 |
| Peso extra | — | 3,24 MB (0,91 MB con gzip) + 23 KB de código |
| Carga (compilar e iniciar, sin contar la descarga) | — | 0,25-0,43 s en PC (la descarga no se pudo medir aquí) |
| Memoria | — | 128 MB de WebAssembly (fijado al compilar JoltPhysics.js) |

Riesgos: los 128 MB extra de memoria en iPhone/iPad (iOS puede liberar la GPU si falta memoria; el juego ya recarga
en ese caso) y que necesita internet la primera vez.

Pruebas de que el resto no cambió: la batería de siempre (`test/rally.test.js`) da 164/164 en el estable antes y
después, y sobre esta copia con la física actual da 159/164: los 5 fallos son los envíos a la clasificación online,
que este prototipo bloquea a propósito.
