# Born to Rally · Ambiente DEV

Copia de Born to Rally con ambientación y carros nuevos. **La estable (`../index.html`) sólo se lee**: `construir.py` toma
su código, le aplica unos enganches y escribe `dev-ambiente/index.html`. Si la estable cambia y algo no encaja, se detiene y dice qué.

    python3 dev-ambiente/construir.py

## Idea: "cada tramo, su hora"

Mismo trazado, física, notas, tiempos y récords; cambia lo que se ve y se oye. Cada tramo tiene una hora y un aire propios:

| Tramo | Ambiente | | Tramo | Ambiente |
|---|---|---|---|---|
| Bosque de pinos | Primera luz | | Col des Lacets | Cumbres rosas |
| Valle helado | Hora azul | | Tallsjön | Polvo de diamante |
| Puerto de montaña | Claro tras la tormenta | | Serra das Fragas | Niebla del Atlántico |
| Dunas rojas | Último sol | | Harjuvaara | Sol de medianoche |
| Colinas del norte | Tarde dorada | | Vallserena | Caliza al sol |
| Riudecanyes | Calima de tarde | | | |

Las estaciones, la noche y la lluvia modifican esa hora (aurora boreal en las noches del norte).

- **Interruptor**: Opciones → Gráficos → *Ambiente* o el botón de **Pausa** (cambia en plena carrera sin mover el coche ni el crono).
- **Lo nuevo**: sol bajo con sombras largas, bruma, cordilleras, hierba, matas, bosque de fondo, cinta y lonas del juego, banderas, más público,
  polen/hielo/arena en el aire, polvo del color de la luz, sonido ambiente sintetizado y algo más de apertura de cámara a alta velocidad.
- **Nada nuevo choca**: lo que está al alcance del coche es blando; los árboles añadidos empiezan a más de 36 m del borde, y el coche vuelve a la pista a 34.
- **Calidad**: Baja pinta menos hierba y bosque; Media, Alta y Ultra, más.

## Facetas (suelo de triángulos en Bosque de pinos, su luz en todos)

Tercer ambiente, `src/facetas.js`: suelo y camino de triángulos planos con tono propio, roderas y manchas, borde irregular, pinos por pisos, hierba
grande y sol de lado. La técnica (low-poly facetado) está inspirada en el juego rival; los modelos, colores y señales son propios. El trazado y los
choques no cambian. En los demás tramos *Facetas* cambia **sólo la luz** (`facLuz`): sol cálido de lado, sombras frías, cielo claro y poca bruma;
suelo, camino, árboles y sonido son los del tramo (`test/suelo.test.js` lo comprueba). Es el ambiente que sale por defecto.

## Luz en Alta y Ultra

Esas calidades guardan la luz sin tope (HDR) y el sol bajo quemaba hasta un 7,6 % de la imagen. Ahora se comprime conservando el color y hay menos
resplandor: `test/luz.test.js` mide 0 % quemado en los 11 tramos, con un brillo parecido al de Media.

## Carros

Los tres GLB low-poly de ERAGames con su librea (`src/carros/empacar.py CARPETA`): Hyundai → Titán R1 (`r1`), Škoda → Nopal R2 (`r2`), Peugeot → Lino 208.
En esos tres es sólo la carrocería: potencia, agarre, peso y choque no cambian. La decoración *De equipo* es la librea; los 4 colores de siempre siguen.

### Cuatro carros más

| Carro | id | Modelo del zip | Clase | Carácter |
|---|---|---|---|---|
| Lince R1 | `lince` | Puma Rally1 | 4×4, 500 CV | menos potencia que el Titán, más agarre y freno |
| Lanza R2 | `lanza` | Ypsilon Rally2 | 4×4, 290 CV | gira más rápido que el Nopal |
| Fiera R3 | `fiera` | Fiesta Rally3 | 4×4, 235 CV | entre el Nopal y el Lino |
| Rayo R4 | `rayo` | Clio Rally4 | 4×2, 212 CV | más estable que el Lino |

Van al final de `CARS` (índices 3-6), así los récords y campeonatos guardados no cambian; `CAR_ORD` da el orden del garaje. `test/equilibrio.test.js`
comprueba con el piloto automático que cada uno queda en su clase. **Clasificación online:** el servidor (`ranking/supabase.sql`) sólo acepta
`r1`, `r2` y `lino`; con los nuevos no se envía el tiempo y la pantalla final lo dice. Para abrirla hay que añadir los ids allí y en `LB_CARS`.

### Libreas

`src/carros/empacar_libreas.py CARPETA` pasa las libreas extra a `libreas.json`: 4 para Nopal, 3 para Lanza, 4 para Fiera, 4 para Lino y 5 para Rayo,
cada una con su color de rines. En esos carros sustituyen a los cuatro colores lisos; Titán y Lince los conservan hasta tener las suyas.
La elegida se guarda por carro (`settings.libs`). Se llaman por patrocinador inventado y dorsal: **sin nombres de pilotos reales** (lo pide el LEEME).

## Cabinas

`src/cabinas.js` y `src/carros/empacar_cabinas.py CARPETA` (sólo guarda lo que el piloto ve desde su asiento). Con la cámara de cabina, cada carro
tiene la suya: volante, palanca, freno de mano y pedales se mueven con los mandos, y las pantallas muestran marcha, velocidad, vueltas, tramo y crono.
Se ve la carrocería propia, con sus abolladuras, y el parabrisas se estrella con el daño.

**Antes de vender:** los diseños se parecen a carros de Hyundai, Škoda, Peugeot, Ford, Lancia y Renault. El LEEME de los modelos lo avisa: hace falta permiso o cambiarles rasgos.

## Interfaz: portada → garaje → afuera → correr

`src/portada.js`, `src/portada.css` y `src/garaje.js`. Los menús no llevan el carro de fondo:

1. **Portada**: cámaras de TV sobre el tramo elegido (público, dron, grúa, a ras de suelo), sin carro. *Jugar*, Campeonato, Rally de 5 y, arriba, Tiempos, Controles y Opciones.
2. **Categoría**: Rally 1, 2, 3 o 4, con foto de sus carros (`test/clases.js` las hace en el propio garaje → `src/clases.json`).
3. **Garaje**, sólo con los carros de esa categoría: sala 3D propia. Se desliza o se tocan las flechas para cambiar de carro; pintura y relojes de potencia, agarre y agilidad. *Llevarme este* abre la puerta.
3. **Afuera**: se desliza (o flechas, o la tira de números) para cambiar de tramo; estación, día/noche, clima e ida/regreso se ven al momento.
4. *A correr*. En el Rally de 5 se eligen los cinco tramos y sale el resumen; en el campeonato, del garaje se pasa directo al primer tramo.

Funciona con toque, teclado y mando, en español e inglés. `settings.ui='old'` (sin botón) deja el menú anterior: lo usa la batería oficial.
`test/portada.test.js [0,1]` lo recorre entero en 4 tamaños; `menus.js` y `tomas.js` sacan fotos.

## Origen

Inspirado en cualidades generales observadas jugando a un juego de la competencia (sol bajo, sombras que cruzan el camino, vegetación pegada a la
pista). No contiene código, modelos, texturas, sonidos, marcas ni pistas de otro juego. Todo lo del ambiente se genera con código propio.

## Archivos y pruebas

`src/ambiente.js` (ambiente), `src/carros.js` (carros), `src/facetas.js`, `src/cabinas.js`, `construir.py` (enganches), `TERMINADO.md` (criterios), `fotos/` (antes y después).
En `test/`: `pistas`, `original`, `condiciones`, `interfaz`, `luz`, `fps`, `portada`, `equilibrio` (`*.test.js`) y las cámaras `fotos.js` y `carros.js`.

Pendiente: probar en iPhone/iPad de verdad (aquí no hay GPU: los FPS sólo se comparan entre versiones).
