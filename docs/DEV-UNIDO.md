# Born to Rally (versión unida, 23 de diciembre de 2026)

**La estable (`index.html`) es la 27.12-B desde el 27 de diciembre de 2026.** Las anteriores están en `respaldos/`: `born-to-rally-ESTABLE-26.12-C.html`, `born-to-rally-ESTABLE-26.12-B.html` y `born-to-rally-ESTABLE-2026-12-24.html`.
La clasificación online de los 11 carros ya está en las dos versiones.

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

- Velocidad máxima en asfalto (`CARS.top`): Titán 200, Lince 201, Nopal y Lanza 200, Fiera 185, Lino y Rayo 180 km/h. Fuentes: fichas públicas de carros de cada categoría: Rally1 (200 y 201),
  Rally2 (unos 200) y Rally3 (115 mph). **Estimadas**, sin dato publicado: Lanza (como el Nopal), Lino y Rayo.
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

## Rally Legend (24 de diciembre)

Quinta categoría, con nombres inventados. Los modelos salen de `rally_legend.zip` (repositorio Rea, commit f6d575d, sha256 57d9f5ff…9f377) con
`tools/carros/legend_carros.py`, `legend_libreas.py` y `legend_cabinas.py`. Van en el bloque `legend-data` y al final de `CARS`.

| Carro | id | Inspirado en | Potencia y peso | Tracción | Marchas | Punta |
|---|---|---|---|---|---|---|
| Coloso 85 | `coloso` | Grupo B, 1985 | 476 CV, 1090 kg | 4×4 | 6 | 235 km/h (146 mph) |
| Centella 82 | `centella` | Grupo B, 1982 | 325 CV, 960 kg | trasera | 5 (ZF) | 220 km/h, la de la versión de calle |
| Saeta 74 | `saeta` | Grupo 4, 1974 | 280 CV, 880 kg | trasera | 5 | 213 km/h |
| Coyote 84 | `coyote` | Grupo B, 1984 | 255 CV, 960 kg | trasera | 5 | 250 km/h, la del de calle |

- Las fuentes no coinciden del todo (el Coloso aparece entre 235 y 249 km/h; el Saeta, entre 265 y 320 CV). No hay ficha oficial de punta de ninguno.
- `rwd`, `rearK` y `pR` dan el carácter: por debajo de `rearK` 1,05 trompean y se atoran en las horquillas de asfalto.
- `cola` (grados): los de tracción trasera abren la cola a la vista en todas las curvas, con humo, marcas y contravolante (`colaVe`, `colaPon`): unos 4° en las abiertas y 11° de tope en las horquillas. El Coloso (4×4), sólo en las horquillas. Es sólo dibujo, pedido así por Emilio:
  la trayectoria y los tiempos son los mismos. No se aplica desde la cabina.
- Sonido en `MOT`: compresor (`comp`) en el Centella, cinco cilindros con turbo en el Coloso y seis cilindros en los otros dos. Todo sintetizado.
- Las tres libreas extra de cada uno son premios. No entran a la clasificación online.
- **Antes de vender:** los nombres son inventados, pero la forma recuerda a los originales. Hace falta permiso o cambiarles rasgos.

## Clasificación online de los 11 carros

`LB` usa sólo las funciones `rally5_*` de `ranking/supabase-v5.sql`. Si el servidor no las tiene (404), avisa y no manda nada más en la sesión; nunca
escribe en las tablas de antes. Filtros: tramo, categoría (`lbCls`), carro (`lbCar`; pulsarlo otra vez vuelve a su categoría) y piso. `LB_PAUSA=true` la apaga entera.
Pasos para activarla: `ranking/README.md`.

## Suciedad, meta corta, Retar y tres tramos nuevos (24 de diciembre, DEV)

- **Suciedad** (`S.mud`, `sucia`, `sucioVe`, `mudF` en el shader): crece al correr según el piso (lodo, arena, nieve o polvo), más fuera del camino y con lluvia. Empieza por abajo y
  en la zaga. En la repetición vuelve a empezar limpio. No cambia la física. Bajada
  más de un 30 % a petición de Emilio (`mudF`: umbral 0,66 y opacidad 0,88): aun en la meta se leen el número y la librea.
- **Meta** (`metaCorte`, `metaTick`, `metaCam`): el comisario espera 2 m después del arco. Al cruzar hay un corte de cámara y el carro entra derrapando y se para a su lado: es una
  puesta en escena de 2 s (pararlo de verdad a 150 km/h pediría 200 m). El tiempo ya está cerrado. `STOP_M`: del arco al centro del carro; `STOP_V`: la distancia de antes, para el regreso.
- **Panel de meta**: carro a la vista, a quién rebasas, quién sigue (`ahead` y `passed` del servidor) y cuánto falta para la medalla (`metaPanel`, `metaRiv`).
- **Retar** (`retoCod`, `retoLee`, `duelRun`): código de texto con tramo, carro, clima, tiempo y nombre; no necesita servidor. Se pega en Reto semanal. `JUEGO_URL` está vacío: poner la
  página de itch.io para que vaya en el mensaje. `RT_V` se sube si cambia un trazado.
- **Tramos rehechos**, los tres hechos a mano y con las cuatro estaciones:
  - **Harjuvaara** (3,1 km, antes 2,0): grava gris y ancha entre muros de bosque, en olas, con la casa amarilla y un salto de casi 50 m, lago, granja, campos y un trozo estrecho.
    Referencias: prensa de rally, Wikipedia y las portadas de los videos a bordo de Ouninpohja. El trazado es inventado.
  - **Bosque de pinos** (2,4 km): revirado, tres horquillas, cresta con salto, bajada fuerte, aserradero y puente.
  - **Colinas del norte** (2,6 km): lomas, barranco, muros de piedra, molinos, salto de 54 m y montaña rusa.
  - Piezas nuevas en `genDecorCD`: `tunel`, `muros`, `logs`, color por casa en `farms`, zonas `slope`, `moor` y `gorge`.
- Los récords de esos tres tramos y del rally clásico van aparte (`TR_V`, `rally:v5`). Las medallas ya ganadas se conservan. Las lecciones del tutorial se movieron al trazado nuevo.
- **La clasificación necesita `ranking/supabase-v6.sql`** (tablas `rally6_*`). La estable sigue con `rally5_*`.

## Suecia, Valle helado, Portugal y Puerto de montaña rehechos (24 de diciembre, DEV)

Los cuatro son inventados y hechos a mano (`tools/tramos/defs4.js`). Referencias: guías de tramos, prensa de rally y Wikipedia, y portadas y cuadros de videos a bordo.

- **Tallsjön** (Suecia, 2,8 km): bosque blanco de escarcha (`frost`, `geoPine('f')`), bancos de nieve irregulares y claros (`banks`, `bankH`), la granja roja, un salto de casi 40 m con
  tablas de distancia (`tablas`, `geoTabla`), el lago helado y olas hasta la meta.
- **Valle helado** (2,4 km): horquillas de bajada, aldea de madera de colores, río y lago helados, subida por el bosque y salto. Sigue siendo sólo de invierno.
- **Serra das Fragas** (Portugal, 2,3 km): tierra más clara, tojo en flor (`tojo`), bolos de granito (`bolos`), 132 m de asfalto (`tar`: agarra más, no hay grava suelta, casi no ensucia y
  suena a asfalto; también en el regreso), molinos y el salto frente a una ladera con el público de un solo lado.
- **Puerto de montaña** (2,7 km, 78 m de desnivel): viñas en ladera (`vinas`), pueblo, horquillas entre muros, garganta, puerto, hayedo (`flora:'monte'`, `tunel`) y prado. Paneles de
  curva (`chev`) y postes anticorte (`postes`). Tiene las cuatro estaciones y en invierno se nieva.
- Récords aparte (`TR_V` '@2', `rally:v6`, reto semanal `v:4`). Las medallas ganadas se conservan. `test/tramos.test.js` los prueba. **Hay que volver a pegar `ranking/supabase-v6.sql`**.

## Errores de la auditoría (24 de diciembre, DEV)

- **Sin frenar ya no hay oro.** Los bancos de nieve frenan según la velocidad con la que se entra *de lado*. Apoyarse cuesta poco: a 100 km/h y 20° se sigue a unos 66 km/h y a los 2 s se va a 95. A 30° o más
  el carro se hunde hasta 3,2 s (`car.hund`: gas al 20 %) y la reversa lo saca al momento. Los muros y los objetos quitan más velocidad en golpes fuertes. En Tallsjön las cuatro curvas lentas son más cerradas.
- **Medallas:** `ORO_K` y `BRONCE_K` (en `medalsFor`) ajustan el oro de Vallserena, Tallsjön y Valle helado y el bronce de Harjuvaara. Los rivales del campeonato usan el tiempo del piloto (`riv`), no el oro ajustado.
- **Tramos suavizados (récords `@3`):** Harjuvaara (3,4 km, más ancho, saltos en recta), Serra das Fragas (más recta antes de cada horquilla), Colinas del norte (la curva tras el salto grande) y Tallsjön.
- **Botones táctiles:** de 320 px en adelante caben y no se tocan, también con cambio manual. La zona de las flechas ya no invade el freno. Opciones → *Botones en pantalla* los mueve y cambia de tamaño (0,7 a 1,8),
  por separado en vertical y en horizontal (`settings.tl`, fracciones de pantalla).
- **"Volver a la pista"** aparece también si el carro lleva 2,5 s casi parado dentro del camino con un pedal pisado.
- **Menús:** las pantallas antiguas usan la forma del garaje y de la salida; el campeonato enseña las 10 rondas en un celular acostado; al elegir tramo se ven el trazado y la dificultad (`DIF_T`, 1 a 5, medida con
  jugadores simulados); el aviso del reto va en la ficha del tramo, no encima de la cuenta regresiva; "carro" en todos los textos.
- `JUEGO_URL` sale de `document.referrer` si el juego se abre desde itch.io (por política del navegador puede ser sólo la portada del autor, no la página del juego; sin probar en itch.io). Si no, el reto se comparte sólo con el código.
- Sin nombres de marcas ni de otros juegos en el código del juego.
- Pruebas nuevas: `node test/sin-frenar.test.js` (11 tramos × 3 carros a fondo, y 96 golpes contra la nieve) y `node test/tactil.test.js` (botones en 12 pantallas y su editor). `actualizar.test.js` ahora cuenta récords de cualquier versión.

## Col des Lacets rehecho: túneles y noche con bengalas (24 de diciembre, DEV)

- **Trazado** (`tools/tramos/defs5.js`, 2,7 km, récords `@2`): pueblo, cuatro horquillas en seco, balcón tallado en la roca con un túnel corto (41 m), el túnel grande (292 m), el col nevado y una bajada con dos horquillas.
  `seco:[a,b]` separa la cara sur (pasto seco, `H.norte` cerca de 0) de la cara norte (nieve).
- **Túneles** (`tuneles:[[inicio, fin, alto de la montaña, media anchura, alto del risco]]`): cada uno tiene que ser **un solo arco** `['A',…]`. La montaña es terreno de verdad (`makeHeightCD`), la carretera la cruza por un tubo
  (`tunMallas`: tapa, bóveda, bocas, lámparas) y dentro sólo se choca con la pared (`kind` 6). `H.tunAt(x,z)` dice dónde cae un punto. `defs5.js` avisa si la montaña tapa otro trozo de carretera.
- **Luz:** la calcula el sombreador por posición (`tunF`). Ese código, entre `/*T<*/` y `/*>T*/`, sólo se compila en los tramos con túnel (`GL.litDe`): ponerlo en todos alargaba el arranque casi 1 s en las pruebas.
- Dentro: faros encendidos, eco del motor, sin lluvia ni nieve, y la cámara (también la de la repetición) no se sale del tubo (`tunCam`).
- **Campeonato:** la primera pasada es de día y la segunda, de regreso y **de noche**. Con `rojas:1`, de noche la afición lleva bengalas rojas; una parte las lanza a la orilla cuando se acerca el carro. Iluminan la nieve y la gente
  (al carro le llega menos, para que se lea la librea). Hay topes según la calidad.
- La nota "Túnel" sale sólo en la tarjeta: la voz grabada no tiene esa palabra.
- **Hielo:** un comentario se comía el código que pinta las placas (`iceCanvas`), desde noviembre. Ya se ven, también en Tallsjön y Valle helado, y acaban en punta.
- Prueba nueva: `node test/tunel.test.js`.
- Inspiración: el tramo nocturno de 2024 con bengalas rojas (onboard de Evans en YouTube), el aviso de la FIA de 2026 sobre bengalas y niebla y las carreteras talladas de Combe Laval. La idea de entrar en seco y salir a lo
  resbaladizo viene de un extracto de Motorsport.com sobre 2021 que no se pudo abrir para comprobarlo.

## Piso del Bosque de pinos y sombra del carro (24 de diciembre, DEV)

- El ambiente nuevo de facetas (sólo lo usa Bosque de pinos) pintaba el camino con un color liso. Ahora `facPiso` le da grava, tierra suelta y piedras (nieve en invierno), las roderas se marcan y la hierba tiene briznas.
- A los lados del camino había una zanja (44 % de la orilla): junto a la carretera la malla general se hunde y la tapa una franja fina (`VERGE`), pero `facRoad` la hacía de sólo 2,6 m. Ahora llega igual de lejos que en los
  otros ambientes. Lo vigila `node test/suelo.test.js` (11 tramos × 3 ambientes).
- El carro parecía flotar en todos los tramos: la luz pasaba por debajo. En el mapa de sombras se añade una pieza que hace de bajos (`bajos`) y la sombra de contacto es más fuerte.
- `node tools/conectar.js <dirección> <clave pública>` cambia el proyecto de Supabase del DEV y arma el zip de itch.io. Rechaza las claves secretas.

## Una librea menos en el Rayo R4 (24 de diciembre, DEV)

- Emilio pidió quitar la primera librea de premio del Rayo. Se borró del juego, con su dibujo. Garrazo 28 pasa a ser la primera (5 medallas); las demás no cambian. Quedan 31 libreas de premio.
- Las que siguen conservan su número (`rayo:1` a `rayo:4`), y `settings.libsV` ajusta una vez la elegida: quien tenía otra la conserva; quien tenía ésa vuelve a la de equipo.

## Premios de las libreas

*De equipo* es de todos. Las demás se ganan (`LIB_NEED`): m medallas, s platas o mejor, g oros, c dificultad de campeonato ganada.
Desde la 27.12-B ningún carro tiene colores lisos: sólo la principal y sus libreas.

## Pruebas

`python3 test/version-ligera.py` hace la copia para equipos sin tarjeta gráfica. Con `--menu-clasico`, los menús de antes, que son los que recorren
`rally`, `etapa1`-`etapa3`, `progresion`, `botones` y `camara-menu`. Los menús nuevos los recorre `garaje.test.js`; el resto, con los nuevos.

## Pendiente

- FPS en iPhone y iPad de verdad.
- SQL en Supabase: `ranking/supabase-v3.sql` y `ranking/supabase-v4-reto.sql`. Sólo aceptan Titán, Nopal y Lino; los otros cuatro carros guardan el tiempo en el aparato.

## Petrovouni (Grecia) en lugar de Dunas rojas (25 de diciembre, DEV)

- Tramo `grecia` en el mismo puesto (TC4): 2,65 km de grava y 93 m de desnivel. Pinar, tres horquillas, cornisa, cresta con salto y molinos, ruinas, bajada por una mina de tierra roja, pueblo empedrado y olivar con otro salto. Trazado: `tools/tramos/defs6.js`.
- Sale del Acrópolis real: pista clara y rota con piedra suelta, pino carrasco y matorral, el empedrado de Tarzán y la tierra roja de las minas de bauxita.
- Motor: `flora:'egeo'`, `ruinas`, `ermita`, `cabras`, `piedras`, `mina` (tiñe suelo y camino, `H.mina`), `adoquin` y `tarK` (el empedrado agarra menos que el asfalto).
- **Dunas rojas:** sus medallas siguen contando para los premios (`PRG_VIEJOS`), su número en los códigos de reto queda reservado (`RT_ST`) y el récord del Rally clásico empieza de nuevo (`rally:v7`).
- **La clasificación necesita `ranking/supabase-v7.sql`**, encima de la v6. Los límites de los otros diez tramos no cambiaron.
- La foto del menú lleva las ruinas. El sol va del lado que las ilumina.

## Bosques más llenos (25 de diciembre, DEV)

- En las zonas de bosque de los 11 tramos (`pineZ`): más árboles de orilla, una **segunda fila** entre 8 y 42 m (`rcono`, `rcopa`: sólidos, 31 y 34 triángulos), matas blandas y un fondo más cerrado. Usan su propio azar: lo que ya estaba no se movió.
- Los tiempos del piloto automático son idénticos (`test/ref-tiempos.js`).
- Los árboles nuevos pueden frenar al que se pasa de largo. En los tramos donde ir a fondo sin frenar queda cerca del oro (`justo`), por fuera de las curvas van más lejos, y en Finlandia y España sólo hay segunda fila. Lo vigila `test/sin-frenar.test.js`.
- Costo en calidad media: unos 21 % más triángulos por cuadro de promedio y casi las mismas llamadas de dibujo. La segunda fila no hace sombra dinámica; en calidad baja sólo se dibuja la cercana. **Falta medirlo en una tableta de verdad.**

## Tramos con nombre de país y Grecia en el campeonato (25 de diciembre, DEV)

Emilio pidió que cada tramo se llame como el país que lo inspiró. Los `id` no cambian, así que récords, medallas y clasificación siguen igual. Si un país inspiró dos, el del campeonato lleva el nombre solo y el otro, número.

| id | Nombre | Antes | Por qué |
|---|---|---|---|
| `bosque` | Finlandia 2 | Bosque de pinos | Rehecho con la investigación del Rally de Finlandia |
| `nieve` | Suecia 2 | Valle helado | Rehecho con las referencias del Rally de Suecia |
| `asfalto` | Alemania | Puerto de montaña | Viñas en ladera del Rally de Alemania; también se miraron Córcega, Croacia y Europa Central |
| `grecia` | Grecia | Petrovouni | Rally Acrópolis |
| `colinas` | Reino Unido | Colinas del norte | Lomas y muros del norte de Gran Bretaña |
| `riudecanyes` | España 2 | Riudecanyes | Rally de Cataluña |
| `montecarlo` | Montecarlo | Col des Lacets | |
| `suecia` | Suecia | Tallsjön | |
| `portugal` | Portugal | Serra das Fragas | |
| `finlandia` | Finlandia | Harjuvaara | |
| `vallserena` | España | Vallserena | |

- En el campeonato, Suecia, Finlandia y España corren sus dos tramos, de ida; Montecarlo, Portugal y Grecia, el suyo de ida y de regreso. Son nueve tramos distintos.
- **Campeonato de 12 tramos** (`champ:v4`, asistencia tras 2, 4, 6, 8 y 10). `champPasa` sigue un campeonato a medias del de 10; quien ya había corrido España 1 repite esa ronda después de Grecia.
- Prueba: `node test/campeonato.test.js`.

## Página web (25 de diciembre, sin publicar)

- `web/` es la portada (HTML, CSS y JS sin librerías, español e inglés). `web/tramos.js` trae el trazado, el desnivel y las notas reales de los 11 tramos: si se cambia un tramo, se vuelven a sacar con `node tools/web-tramos.js`.
- `node tools/web.js` la junta con el juego (`jugar/`) en `dist-web/`. Prueba: `WEB=dist-web node test/web.test.js`.
- `main` ya sirve otra app (Business AI) en GitHub Pages: el juego necesita su propio repositorio o dominio. Al publicar, `og:image` debe llevar la dirección completa.

## Versión para portales de juegos (25 de diciembre, sin enviar)

- `node tools/portal.js crazygames` saca `dist-crazygames/index.html` y su zip desde la DEV. Sólo cambia `PORTAL`: quita el botón propio de pantalla completa y los enlaces hacia fuera, que CrazyGames prohíbe. Prueba: `node test/portal.test.js`.
- En la clasificación hay un aviso de qué datos se guardan (`lbPriv`), en todas las versiones.
- Videos de presentación (16:9 y 2:3, sin sonido): `bash tools/video/portal.sh carpeta portada-16x9.png portada-2x3.png`.
- El lanzamiento básico no paga ni necesita su SDK. Para el completo sí hace falta (anuncios, guardado en su cuenta y entrar a jugar con un clic como máximo).
- Los Legend y la pintura del Lince se quedan como están por decisión de Emilio: si un portal reclama, se rediseñan. No salen en las portadas ni en los videos.

## Imagen limpia: rayas, cielo y menú (25 de diciembre, DEV)

- Rayas verticales en paredes (sólo en ultra): la oclusión ambiental calculaba cada punto entre dos píxeles de profundidad cuando bajaba la resolución (`Post.esc` < 1). Ahora usa el centro exacto del píxel (`vtex`/`tx` en `PP_AO`).
- Cielo de día: sube el azul de arriba y pasa por celeste a media altura (`e.med`, `uMed`); la viñeta baja de 0.34 a 0.2. No cambia de noche, con lluvia ni en Rendimiento.
- Menú: las tomas de la afición sólo usan grupos con el sol de cara (`luz` en `Cine.reset`).
- Casas del pueblo: puertas y esquinas ya no comparten plano con el zócalo y la pared.
- Prueba: `node test/imagen.test.js`.

## Salirse no es un salto, opciones y menú (26 de diciembre, DEV)

- `vertical()`: el escalón de 25 cm entre calzada y pasto ya no lanza el carro al volver (pasaba en 1 de cada 3 regresos) ni lo deja en el aire al salir. Fuera de la calzada, y medio segundo después de volver, la rueda sigue el suelo en desniveles de hasta `PEGA_M` (0.6 m). En la pista no cambia nada: tiempos del piloto iguales salvo Grecia de regreso (-0.46 s). Prueba: `node test/salida.test.js`.
- Al no volar fuera, ir a fondo en España ganaba oro: `ORO_K.vallserena` pasa de 0.97 a 0.945.
- Alemania con el Lino: a fondo y con 10 choques se puede llegar al oro si no se atora en el metro 2000 (3 de 24 intentos). Conocido y aceptado.
- Oclusión: el giro de las muestras sale de una tabla de enteros (con `fract(sin())` salían rayas en el suelo en una tableta de 2960 px de ancho).
- Opciones: los botones miden lo que su texto. Menú: primero las tomas con la afición iluminada y sin árboles que tapen el sol.
- `VERSION`: súbela en cada entrega. Se ve al final de Opciones y junto a los FPS.
- Los nombres internos de los ambientes no coinciden con los que se ven: `fac` es «Nuevo», `new` es «Normal» y `old` es «Rendimiento».

## Pausa y menú (26.12-B, 26 de diciembre, DEV)

- «Volver a la pista (+5 s)» se quedaba pegado en el menú y el garaje si se salía al menú estando atorado: `toMenu()` ahora lo esconde.
- El aviso de daño tapaba «Continuar» al pausar: `pauseGame()` lo quita (el daño sigue igual). Prueba: `node test/pausa-menu.test.js`.
- Emilio mandó un video de saltos al ir al ras de la orilla en Finlandia 2 con el Titán. Era una versión anterior a la 26.12-A (sin número junto a los FPS). En esa zona (120-240 m) volvía saltando en 47 de 80 pruebas; con la 26.12-A, en 0 de 80. No se tocó la física. Los dos saltos de verdad (947 y 2118 m) siguen igual: 1.27 s y 0.84 s en el aire con el piloto automático.

## Ruedas en los saltos (26.12-C, 26 de diciembre)

- Pedido por Emilio: en el aire la rueda delantera quedaba metida en la salpicadera, porque la carrocería se inclinaba y las ruedas no. Ahora las cuatro siguen a la carrocería y cuelgan 10 cm (`SUS_BAJA`); al tocar el suelo suben solas y la carrocería se hunde unos 4 cm y vuelve sin rebotar (`susTick`, `susPon`). Cerca del suelo el morro no baja más de lo que cede la suspensión (`SUS_TOPE`).
- Es sólo dibujo: los 22 tiempos de `ref-tiempos.js` son idénticos a los de la 26.12-B. Vale también en la repetición y en la sombra. El fantasma y el garaje se dibujan como antes.
- Prueba: `node test/suspension.test.js` (salto del metro 1376 de Portugal con los 11 carros).

## Prueba de nieve (26 de diciembre, aparte: no está en la DEV ni en la estable)

- Pedida por Emilio para ver mejores efectos en la nieve. `python3 tools/nieve/construir.py salida.html` saca de la DEV una copia de 6 MB con sólo Suecia y el Nopal R2, guardado propio (`btrnieve1:`) y sin clasificación. Los efectos están en `tools/nieve/nieve.js`.
- Cuatro efectos con botón (`NV.on`): huellas con relieve y dibujo de llanta (`huellas`), nieve que levantan las ruedas (`salpica`), nieve pegada al carro (`sucio`) y haz de los faros (`haz`, sólo de noche o con nevada). Otro botón cambia entre día, nevada, noche y noche con nevada.
- Prueba: `node tools/nieve/probar.js salida.html`. Los FPS en iPhone, iPad y tableta los confirma el autor. Si le gustan, pasarlos a la DEV es otro paso, con su permiso.

## Libreas del Titán y del Lince, y garaje en teléfono (27.12-A, 27 de diciembre)

- Pedido por Emilio: cuatro libreas propias para el Titán (Relampo 4, Garrazo 8, Relampo 3, Relampo 20) y cuatro para el Lince (Nopalub 18, Relampo 22, Garrazo 55, Gravazul 13). Salen del repositorio `rea`, commit `951364d`; se meten con `tools/carros/libreas_r1_lince.py`. Son premios (`LIB_NEED`); ahora hay 39.
- **27.12-B:** Emilio pidió quitar los colores lisos del Titán y del Lince. Quedan la principal y las cuatro suyas; quien tenía un color liso vuelve a la principal (`settings.libsV=3`). `LIVERIES` sigue en el código para el menú clásico de las pruebas. `rin_tras` del Titán también toma el color de rin.
- **Error corregido, ya estaba en la 26.12-C:** en teléfono acostado, con muchas libreas ganadas, la fila empujaba «Llevarme este» fuera de la pantalla y no se podía correr con el Titán ni el Lince. Ahora la fila se desliza. Prueba: `node test/garaje-ancho.test.js`.
- Pesaba 15.5 MB (el tope de la página de prueba es 16 MiB). Desde la 28.12-B va comprimido: ver «Carros comprimidos».

## Subida a itch.io (27 de diciembre)

- `.github/workflows/itch.yml` sube la estable con butler cuando cambia `tools/itch/publicar.txt` (primera línea, la versión; segunda, `usuario/juego`). `tools/itch/preparar.sh` comprueba que la estable sea esa versión. **Sólo se cambia ese archivo cuando Emilio pide publicar.**
- Necesita el secreto `BUTLER_API_KEY` en el repositorio, que pone él; nunca por el chat. La primera vez hay que marcar en itch.io que se juega en el navegador y quitar el archivo subido a mano.
- Probado aquí: la descarga de butler y `preparar.sh`. **Sin probar:** la subida de verdad.
- **Camino directo (31 de diciembre), preferido:** `tools/itch/subir.sh juego.html versión` sube desde la sesión el archivo con las voces nuevas, que no puede pasar por el repositorio público. Sin `--subir` sólo ensaya. La clave la guarda el autor en los «Network secrets» del entorno Rally (host `api.itch.io`, cabecera `Authorization`, la clave sola). `api.itch.io` ya está permitido. Primera subida hecha el 1 de enero (01.01-A). **El campo «Prefijo» del secreto va vacío**: viene con «Bearer» y así no sirve. Si itch.io dice `invalid key`, la clave guardada está mal o revocada. Cambia el archivo del juego, no los textos ni las fotos de la página.

## App instalable (PWA) para PWABuilder y Google Play (27 de diciembre, sin publicar)

- `node tools/pwa/construir.js` arma `dist-pwa/` a partir de la **estable, sin modificarla**: raíz con `.nojekyll` y una página que lleva a `born-to-rally/`, donde va el juego con `manifest.json`, `sw.js` e íconos (`pwa/`, dibujados con `tools/pwa/iconos.js`). Se detiene si queda alguna marca, dato personal o clave secreta.
- Va en `/born-to-rally/` y no en la raíz porque `emiliosretama-beep.github.io` también sirve otras apps (`/Rea/...`) y un service worker en la raíz las tocaría. `assetlinks.json` sí va en la raíz: `/.well-known/assetlinks.json`.
- Actualizaciones: la versión de `sw.js` sale del contenido, así que cambia sola. La nueva se baja al abrir y se ve la siguiente vez. Si GitHub Pages aún entrega el juego anterior, no se guarda con el número nuevo.
- Diferencias con la estable: sin la etiqueta de búsqueda de la página de prueba, el enlace de los retos es el de la propia página, y la descripción dice 12 carreras.
- Prueba: `node test/pwa.test.js`. No correr varias a la vez.
- Pendiente para Google Play: política de privacidad (la clasificación manda un nombre, un identificador al azar y los tiempos a Supabase), botón Atrás de Android y `assetlinks.json` con la huella de la firma de Play.

## Súbito Imperio, carro 12 (27.12-C, DEV y estable)

- Rally Legend, 4×4 turbo, 300 CV, 1230 kg, 6 marchas, 220 km/h. Va entre el Coloso y la Centella: el piloto automático tarda 0.978 de lo que tarda el Nopal R2 (Coloso 0.953, Centella 1.000). Es el índice 11 de `CARS`, al final, para no mover los ajustes guardados; el orden en pantalla lo da `CAR_ORD`.
- 5 libreas: la principal y 4 que se ganan (`LIB_NEED.subito`). Cabina propia con pantallas; motor bóxer en `MOT`.
- Al sumar un carro hay que tocar también `tags` (español e inglés), `CAR_FAB`, `CAR_REF_K`, `CAR_BASE` y `CAR_ORD`. Si falta `tags`, el garaje dice «undefined»; ahora lo revisa `test/carros.test.js`.
- En los filtros de Tiempos los Legend salen sólo con la primera palabra («Súbito»), porque el nombre entero no cabe.
- `tools/carros/legend_*.py` aceptan un solo carro, `meter_legend.py` lo mete en `legend-data` y `aligerar.py` recomprime las imágenes sin perder ni un píxel (comprobado): 16.42 → 15.82 MB con el carro incluido.
- Clasificación: `ranking/supabase-v8.sql`, generado con `CARRO=subito node test/medir-limites.js > test/limites-v8.json && node ranking/generar-v8.js` y probado con `test/sql-v8.test.sh` y 264 envíos reales.

## Ligas de amigos (28.12-A, sólo DEV)

- Dentro de Reto semanal, pestañas «Todos» y «Ligas» (`renderWeekTabs`, `ligaShow`, `ligaPinta`). Se crea una liga, se manda un código `LIGA-XXXXXX` y se entra pegando el código o el mensaje entero, también en «¿Te retaron?».
- No hay carrera nueva: cuenta el mejor tiempo del reto semanal, ya validado por `rally7_week_submit`. Puntos por puesto dentro de la liga: 25, 18, 15, 12, 10, 8, 6, 4, 2 y 1. Temporada de 4 semanas desde la semana en que se creó; después se enseña al campeón y se empieza de cero.
- A cada piloto le cuentan las semanas desde que entró. Empate exacto: los dos se llevan los puntos del puesto.
- Topes en el servidor: 30 pilotos por liga, 5 ligas por piloto, 120 ligas nuevas por hora en total. Los nombres pasan por `rally_clean_name` (2 a 14 letras, sin groserías). Sólo ve la tabla quien está dentro.
- Sin cuentas: el piloto es el aparato (`lbId`). En otro aparato, o si se borran los datos del navegador, es otro piloto. Quien crea la liga no puede sacar a nadie.
- Se piden con `LB.call` y no con `LB.pide`, para que un 404 de las ligas no apague la clasificación.
- Descartado por ahora: tramo diario (con pocos jugadores se ve vacío) e intentos limitados (sin cuentas es fácil saltárselos).

## Carros comprimidos sin pérdida (28.12-B, sólo DEV): 15.84 → 9.72 MB

- `python3 tools/carros/comprimir.py`: la geometría de los carros y cabinas va con deflate (en enteros de 16 bits, con diferencias cuando ayuda) y las libreas en WebP sin pérdida. Se puede repetir y se salta lo ya hecho. **Correrlo después de meter un carro** con `meter_legend.py`. Sustituye a `aligerar.py`.
- El juego abre cada pieza al usarla: `bina()` y el descompresor propio `infla()`, que responde al momento y no necesita `DecompressionStream` (falta en iOS anterior a 16.4). Cada carro tarda de 2 a 5 ms en la computadora de pruebas. `bina()` también acepta piezas sin comprimir.
- `node test/comprimido.test.js antes.html despues.html` compara las 199 piezas dato por dato, cada píxel de las 67 imágenes, el descompresor contra zlib y el tiempo de carga.
- Con esto, un carro completo como el Súbito ocupa 0.43 MB (antes, cerca de 0.9).

## Borroso en teléfono sin motivo (arreglado en la 28.12-C, sólo DEV)

- Síntoma del autor: en celular «a veces se ve muy trabado y borroso, como pixeles». La calidad automática bajaba hasta Baja a 0.65x y ahí se quedaba, aunque la gráfica fuera sobrada. Pasaba con el tope de 30 cuadros (bajo consumo) si se perdía alguno, y siempre que el freno no era la gráfica. Además se recordaba tres días.
- Ahora bajar es una prueba: mide segundo y medio, baja a la resolución mínima y, si no gana al menos un 10 % de cuadros, vuelve a la nítida y espera 20, 60 y 180 s antes de probar otra vez (`Elas.pr`, `Elas.inutil`). Con los escalones igual: si no mejora un 7 %, regresa y no prueba otro en 90 s (`escPrueba`). Si la GPU está ocupada de verdad al empezar cada cuadro, baja enseguida, como antes.
- `esc:v1` pasa a `esc:v2`: lo que recordó la versión con el error no se usa.
- El mapa ya no mide la página en cada cuadro. El JavaScript usa 2 a 4 ms por cuadro con el procesador frenado 4 veces: no es el cuello de botella.
- `test/calidad-auto.test.js` simula teléfonos con la gráfica sobrada; con la 28.12-B fallan 5 comprobaciones. La lentitud de la prueba ahora depende de la calidad: antes suponía un aparato igual de lento con cualquiera.
- Se comprobó simulando el reloj; el autor confirmó en su teléfono, el 28 de diciembre, que ya se ve bien (sin captura del contador de FPS).

## Menús por país y primera vez (29.12-A, sólo DEV)

- El autor sentía los menús poco intuitivos para quien llega por primera vez. Antes: 6 toques hasta correr, 22 botones en la pantalla del tramo y siempre en inglés.
- **Jugar → país → tramo → ¡A correr!** `PAISES` (8 países, cada uno con sus tramos del más corto al más largo), `LUGAR` (nombre propio de cada tramo), pantallas `scrPais` y `scrOut`. Con tres tramos salen «Corto», «Medio» y «Largo». Para sumar un tramo: `PAISES`, `LUGAR` y lo de siempre.
- **Primera vez** (`uiNuevo`): sin ventanas; el primer Jugar entra a la carrera guiada y al terminar se elige país. La oferta `tutAsk` sólo queda en el menú clásico de las pruebas.
- El carro ya viene puesto; se cambia desde el tramo («Cambiar carro») o con «Garaje» en la portada. Estación, hora, clima y sentido van en «Condiciones», con palabras.
- **Idioma:** el del aparato (español o inglés), una sola vez (`langDev`). Lo elegido en Opciones se respeta (`langSet`). Cambia lo decidido en noviembre (siempre en inglés).
- Meta: con medalla, lo grande es «Siguiente tramo»; sin medalla, «Repetir». Pausa y meta usan las formas redondas de los menús.
- `test/menus.test.js` recorre todo en seis tamaños, español e inglés, y con teclado. `etapa1` pasa a correrse con `$C`.
- En clasificación, campeonato y reto los tramos siguen llamándose como el país (`stName`).

### Lo que sigue: 3 tramos por país

El autor pidió corto, medio y largo en cada país (24 en total), con referencias reales, pueblos más grandes, gente más variada y más detalle en todos. Portugal es el piloto (29.12-C, 13 tramos). Con su visto bueno, los otros 11; **la tabla mundial de todos los nuevos se hace en un solo SQL al final** (hasta entonces `nuevo:true` y `hasBoard` los deja sin tabla).

## Portugal con tres tramos y más detalle en todos (29.12-B, sólo DEV)

**Los tres trazados** (`tools/tramos/defs7.js` comprueba ritmo, cruces y perfil, y dibuja los mapas). Al autor no le gustó el primer diseño (29.12-B): era recta-curva-recta, ninguna curva enlazada y 69 a 75 % de recta. Rehechos en la **29.12-C**, siguiendo el orden de momentos de las guías reales (prensa de rally):
- `xisto` · Vale do Xisto · corto, 1.5 km (Lousã): curva tras curva subiendo entre árboles, la cresta, cascada de cinco horquillas con la aldea a la vista, dos esquinas empedradas entre las casas y el salto del puente.
- `portugal` · Serra das Fragas · medio, 2.4 km (Fafe): eucaliptos, la aldea, la sierra pelada casi a fondo, primer salto, bajada en horquillas, cruce de asfalto, horquilla en subida, rápidas y el gran salto a 300 m de la meta. **Cambia el trazado del tramo que ya se corre en itch.io**: récords `@4` y `sinTabla:true` hasta el SQL.
- `cerdeiro` · Monte Cerdeiro · largo, 3.8 km (Amarante): bosque ancho con ritmo, horquilla, puente, subida, la villa, 800 m de asfalto, horquilla de asfalto a tierra, la cresta, los peñascos, el gran salto y la bajada más empinada con la meta en plena frenada.
- Recta: 47, 35 y 31 %. Curvas enlazadas: 16, 19 y 35.
- Tipo nuevo de trazado `['K',grados,radio]`: ondulación a fondo que no es recta ni se canta (en `defs7.js`, `['W',m]`).
- Tipo nuevo de paisaje: `pelado` (sin árboles y suelo de brezo en las zonas `moor`), `penedos` (peñascos de 5 a 11 m junto al camino) y `sideH` (hasta dónde sube o baja la ladera; antes siempre 38 m).
- **29.12-D, por lo que dijo el autor (plano, valle vacío, notas mal medidas):** más curvas medias, el camino sube y baja todo el tiempo (tercer dato de cada marca en `defs7.js`), `relieve` (montes desde la cuneta), `valle` (parcelas de colores, bosquetes, caseríos y rebaños donde el monte queda más de 11 m por debajo del camino) y `agua` (embalse a esa altura). El borde del mundo se hunde para que no se vea el corte.
- **Antes de subirlo a itch.io:** el SQL tiene que dar tabla nueva a `portugal` (como se hizo con `rally2`), porque los tiempos de antes son de otro trazado, y revisar el reto semanal, que también usa `portugal`.
- El recorrido y los nombres son inventados. Heredan de Portugal estaciones, luz y sonidos (`LOOK`, `SEASON_FX`, `AMB`). No entran en el campeonato ni en el reto semanal. En `FREE` van al final y en `RT_ST` también, para no mover los números de lo que ya existe.
- `nextFree`: en un país con tres tramos, después de cada uno viene el siguiente de ese país.
- Propiedades nuevas de un tramo: `pais`, `aldeas:[[m0,m1,filas,calle]]`, `roofs`, `pizarra`, `nuevo`.

**Detalle en todos** (`genDetalle`, `detPieza`, `detCasa`, `detDibuja`):
- Barrios de hasta 52 casas detrás de cada pueblo o aldea; coches aparcados, puestos, mesas, farolas, huertos, tendederos, tendido eléctrico, rebaños con cerca, tractores, autocaravanas y puestos de comida detrás del público.
- Lo propio de cada país: hórreos y cruceiro (pt), árbol de mayo (de), cabina roja (uk), caballo de madera (se), barca (fi), tinajas (gr).
- Se decide en `genDecorCD` con su propio azar, no en el dibujo: **lo sólido es igual en cualquier calidad**. Nada sólido a menos de 5 m del borde, salvo las mesas de la plaza (4.6 m).
- Va en mallas por zonas de 120 m; lo pequeño sólo se pinta cerca (`detLejos`: 80 m en Baja, 170 en Media, 260 en Alta).
- Gente: 8 cuerpos (`FAN_T`), 5 cosas en la cabeza (`FAN_G`) y 6 tonos de piel. Con frío, gorros. De paso se corrigió que a los tranquilos les rebotaba la cabeza separada del cuerpo.
- Helicóptero de la televisión delante del carro (`heliDibuja`); se quita si el aparato va justo.
- Costo por cuadro medido por software: de +2 a +12 % en Media y de +3 a +7 % en Baja. Falta medirlo en un teléfono de verdad.

## Números del copiloto: dicen la velocidad, no el radio (29.12-D, todos los tramos, sólo DEV)

- **El defecto:** `sevOf` miraba sólo el radio del centro del camino y todo lo de más de 31 m era "6". El 56 % de las curvas de Portugal (y más de un tercio de las demás) cantaba "6" para velocidades de 56 a 141 km/h; una curva corta de radio chico cantaba "4" y se pasaba casi a fondo.
- **Ahora** `numeraNotas`: `trazadaDe` calcula la línea de menor curvatura dentro del camino (usa el ancho y une las enlazadas; de 3 a 40 ms por tramo) y el número sale del radio más cerrado de esa línea en el centro de la curva, sin bajar del radio del camino ni pasar de 1.7 veces ese radio. Cortes en `NUM_R`: 11, 17, 27, 42 y 72 m.
- Velocidad real mediana de un piloto que corta las curvas: 2 = 57 km/h, 3 = 71, 4 = 94, 5 = 112, 6 = 133.
- `n.num` es lo que se ve y se oye, y `n.rl` decide cuándo avisar. **`n.sev` se queda como estaba** porque coloca público, señales y árboles: así el decorado y los tiempos de los tramos de siempre no cambian.
- `test/notas.test.js` lo comprueba en los 13 tramos, de ida y de regreso.

## Finlandia con tres tramos: Aaltokangas (29.12-I, sólo DEV)

- Portugal quedó aprobado por el autor (29 de diciembre) y pidió seguir con Finlandia. Ya tenía mediano (`bosque`, Mäntymäki, 2.4 km) y largo (`finlandia`, Harjuvaara, 3.4 km): faltaba el **corto**, `aalto` · Aaltokangas, 1.6 km. Los otros dos no cambian.
- Sigue el orden de Ruuhimäki según la guía del rally: camino estrecho y rápido, un trozo de asfalto (aquí, la calle de un pueblo de madera), bosque junto al lago y, en el camino principal, **cinco saltos seguidos a fondo** cada 88 m, con el grande 52 m antes de la meta. Curvas, nombre y lugar son inventados.
- Trazado `AA` en `tools/tramos/defs7.js`. Las olas del final son perfil (±1.2 m) más `kicks` crecientes (0.75 a 1.9 m). El piloto automático vuela en los cinco (0.3 a 1.2 s) y no se sale, ni de regreso.
- Una granja (`farms`) puesta por dentro de una esquina cae encima del camino: probar siempre el tramo con el piloto antes de darlo por bueno.
- `nuevo:true`: sin tabla mundial hasta el SQL. Hereda estaciones, luz y sonidos de `finlandia`. Oro con el Lince: 67 s.

## El tramo vivo (29.12-K, todos los tramos, sólo DEV)

- **Por qué:** el autor dijo que los tramos se veían «muertos» y pidió que correr fuera divertido y vivo, con más detalles y más textura en la tierra. En calidad de teléfono: el camino era liso con dos rayas, los 6 m junto al camino estaban casi vacíos y nada reaccionaba al carro. Poner más cosas al fondo no lo arregla.
- **Tierra** (`roadCanvasGravel`, 512x1024): huellas que serpentean, montones de grava, piedras con sombra, baches, manchas húmedas y orillas mordidas por la hierba. El tono cambia a lo largo del tramo. Suelo nuevo con briznas, tréboles y terrones (`groundCanvas`). **Nieve y asfalto siguen con su textura de antes.**
- **Orillas** (`vivDecor`, `VIV_G`): piedras, helechos, flores, ramas y hongos según el país y la zona, unas 7 piezas por metro en tierra. Celdas de 30 m, sólo se pintan cerca (`VIV_D`).
- **Reacciona:** la hierba se acuesta al paso (`uPas` en el sombreador), los charcos salpican y suenan (`vivPasa`, `Snd.agua`), las bandadas levantan el vuelo y los animales del país huyen monte adentro (`vivBichos`).
- **Gente** en grupitos donde no había nadie en 60 m.
- Es sólo dibujo y con azar propio. `test/vivo.test.js` comprueba que ningún animal pise el camino, que los charcos estén dentro y que nada brille solo.
- **Trampa:** un color de vértice de 1.05 o más se dibuja como luz encendida (blanco). Topar siempre los colores.
- Costo por software: de 0 a +9 % en Media y de 0 a +4 % en Baja; +2 % de triángulos. Falta medirlo en un teléfono de verdad.

## Motores de verdad (29.12-N, sólo DEV)

- El sonido fabricado se probó dos veces y no sirvió: el autor dijo que sonaba plano y, con más capas (29.12-M), «muy electrónico, no parece motor de verdad». **No volver a proponer motores sintetizados.**
- Ahora son **grabaciones reales CC0** (lista en `docs/CREDITOS-SONIDO.md`). `tools/motor/banco.py` sigue el tono del motor a lo largo de una aceleración, la plancha en ángulo de cigüeñal y corta bucles de ciclos enteros cada ~15 % de vueltas; los vecinos quedan a la par.
- En el juego (`MOTB`, unos 0.8 MB): `Snd.banco` abre la grabación, `Snd.motor` pone a girar todos los bucles a la vez y `Snd.engine` funde los dos más cercanos a las vueltas, con gas y suelto. Cinco grabaciones para doce carros: cambian por `k` (tono), `eq` y la mezcla en `MOT`.
- Se quitaron los tonos puros (silbido de caja y de turbo). Quedan: soplo del turbo, corte al subir de marcha, golpe de gas al reducir, corte de encendido a tope, limitador real en la salida y explosiones reales (`Snd.pops`).
- El mp3 empieza con un clic: marca el principio, porque cada navegador deja un hueco distinto al abrirlo.
- Lo comprueba `test/motor.test.js` (12 carros, sin altavoces).

## Frenada de cine (29.12-V, sólo DEV)

- El autor aprobó los sonidos de Rally1 y Rally2 («quedó bien, me gusta»). Pidió truenos 20 % más bajos por fuera y 30 % en cabina, **menos en los Rally2**, que suben 10 % en las cámaras de fuera y en cabina se quedan igual (`tf` en `MOT`; `TF` para los demás).
- Al frenar, en las dos cámaras de fuera, la cámara se acerca (`S.frK`; en la 29.12-W el autor pidió la mitad en la cercana: 0.7 m contando lo que ya se acercaba sola al bajar la velocidad, y 2 m en la lejana), baja un poco y cierra el ángulo; entra en unas décimas y se suelta más despacio. Con la vibración apagada, menos de la mitad. En cabina y capó no cambia.
- Luces de freno (`S.frL`): núcleo vivo y halo en las calaveras, también de día y en la repetición. Un halo más grande pintaba de rojo todo el carro.
- Lo comprueba `test/freno.test.js`.

## Truenos al frenar y sin patrones (29.12-U, sólo DEV)

- El autor: al frenar sonaba a carro de calle desacelerando en primera; quiere el estallido, el «trrr». Medido en las frenadas de sus cuatro videos: al soltar, el escape da **una explosión por ciclo del motor** (cada 15 a 20 ms), seca y casi en silencio entre una y otra, en ráfagas con pausas.
- `Snd.truenos` arma una pista de 7 s con 46 explosiones reales sueltas (`chis`), una por ciclo, con huecos y acentos al azar; `Snd.engine` la abre al soltar con el motor alto, más si frena (`frena`), y baja el motor arrastrado. Las reducciones traen además uno a tres truenos grandes. El reparto por octavas de cada explosión sigue lo medido en cinco frenadas.
- Fuerza por `als`: Rally1 1 y 0.95; Rally2 0.42 y 0.4. **El autor lo quiere muy fuerte en Rally1 y claramente menos en Rally2.**
- **Patrones repetidos:** el bucle del Titán volvía calcado (0.86 de 1). Ahora `plancha` (armar.py) iguala cada banda a lo largo del bucle y `Snd.baraja` lo alarga a 3 a 5 s con ciclos en desorden. En una vuelta de verdad, el parecido entre trozos bajó de 0.34 a 0.19.
- Sólo queda abierta en memoria la grabación del carro de ahora (unos 20 MB).

## Voz nueva del copiloto en español (29.12-T, sólo DEV)

- La eligió el autor en el chat de voces («Gemini C») y ahí autorizó meterla **sólo en la DEV**. **El 30 de diciembre decidió que sea la voz del juego, también en itch.io** (ver `tools/voces/gemini-c/README.md`). Reservas con licencia libre en `tools/voces/pruebas/`.
- **Los audios no van en el repositorio, que es público**: el autor pidió quitarlos. La DEV del repositorio lleva la voz de antes; la página privada, la nueva, puesta con `python3 tools/voces/pon_voz.py vo-es.json born-to-rally-DEV.html salida.html`. No subir nunca una copia con esa voz.
- 67 clips. Las uniones dicen «para» en vez de «y», también en el texto escrito (`t('chain')`).
- El copiloto ya canta «Túnel» en español (`vozTun`, `notasVoz`, `noteKeys`). En inglés falta grabar esa palabra y no se canta.
- Pendiente: `test/medir-notas.js` da FALLA con la voz vieja y con la nueva (pide 700 notas por ritmo y salen unas 630; las tardías pasan apenas del 4 %). No es de la voz: hay que revisar el umbral.

## Rally1 medido contra videos reales (29.12-S, sólo DEV)

- La mezcla de la 29.12-R le gustó («ya se oye bien»). Mandó dos grabaciones de pantalla de dos Rally1, por fuera, desde atrás y a bordo. Mismo proceso que el Rally2; de ellas sólo quedan números en `medidas.json`.
- Bancos `r1a`/`r1ac` (Titán) y `r1b`/`r1bc` (Lince). Giran más alto que un Rally2: cambian cerca de 7700 vueltas y caen a unas 6300 (`max` 8700).
- Por dentro casi no se oye la caja en los videos: `sil` 0.35, muy por debajo del Rally2.
- Por octavas, de 125 a 4000 Hz, los dos quedan a unos 5 dB o menos de la referencia, por fuera y en cabina; casi todo a 3 o menos.
- Los bancos de cabina van a 64 kbps (casi no tienen agudos). El juego pesa unos 13 MB; si hace falta aligerar, los bancos de sonido son 3 MB.

## Manda el carro, y silbido por marchas (29.12-R, sólo DEV)

- El autor oía más a la gente y al copiloto que al carro. Medido junto a mucho público: **la gente sonaba 6 dB más que el carro**, y cada vez que hablaba el copiloto `Snd.duck` le quitaba 40 % a todo, también al motor (el copiloto quedaba 13 a 18 dB por encima).
- Ahora: motor más fuerte y parejo entre los doce (`vol`), público 0.18 por fuera y 0.05 en cabina, cornetas más bajas y espaciadas, y `duck` sólo baja 10 % (al público, más: `Snd.hab`). El carro queda unos 14 dB sobre la gente por fuera y más de 20 por dentro; el copiloto, unos 5 a 8 dB sobre el carro.
- **Silbido de la caja:** le gustó, pero muy marcado y continuo. Ahora sube con las vueltas dentro de cada marcha, se corta en el cambio, vuelve a subir, se apaga en rectas largas y no suena al soltar (`camT`). En los videos el silbido es continuo; se hizo como él lo pidió.
- El cambio suena con dos golpes secos («ta, ta»).

## Rally2 medido contra videos reales (29.12-Q, sólo DEV)

- Al autor no le convenció ningún Rally1 a Rally4 de la 29.12-P. Mandó dos grabaciones de pantalla con dos Rally2, a bordo y por fuera. Se midieron y **su audio no se usó ni se guardó**: sólo quedan números en `tools/motor/medidas.json`.
- `tools/motor/parecer.py`: `mide` saca la fuerza de cada medio orden y el ruido por frecuencia, según las vueltas y con o sin gas; `moldea` pone eso en nuestros bucles reales. `armar.py` hace con ello `r2a`/`r2ac` (Nopal, fuera y cabina) y `r2b`/`r2bc` (Lanza).
- Lo medido: cambian a unas 6300 vueltas y caen a unas 5000 (por eso `max` bajó a 7150 y 7350); por dentro manda el zumbido de 250 Hz y lo demás va 10 dB o más por debajo; **la caja silba con la velocidad** (unos 27 Hz por km/h), no con las vueltas.
- El silbido (`silbo`, campo `sil` en `MOT`) es de la caja de un auto de rally real, a tono fijo y con su temblor.
- Resultado por octavas de 63 a 4000 Hz: Nopal por fuera a 5 dB o menos (casi todo a 1 o 2). La cabina se acerca más que antes, con hasta 8 dB de diferencia en agudos.
- Faltan Rally1 (Titán, Lince), Rally3 (Fiera) y Rally4 (Rayo, Lino): mismo proceso con los videos que mande.

## Cada carro con su motor (29.12-P, sólo DEV)

- El autor pidió el sonido real de cada carro, empezando por un Rally2. No hay ninguna grabación libre de un Rally2 actual; lo más cercano es un auto de rally con el micrófono en el escape (banco `rally`), y por dentro la cabina de carreras que ya estaba.
- Nuevos bancos: `rally` (R1, Lince, Nopal, Lanza), `flat6` (Saeta) y `boxer` (Súbito: bóxer con los armónicos de un escape bóxer turbo real; los medios órdenes dan el borboteo). `seis` sigue en Coloso y Coyote: al Coloso le falta un cinco cilindros de verdad (hay un video CC BY 3.0 en Wikimedia; el 29 de diciembre rechazaba descargas por exceso de peticiones).
- Comprobado por octavas contra tres autos de rally grabados al pasar en un rally: los modernos quedan a unos 5 dB o menos de 125 a 4000 Hz.
- El audio de videos ajenos de YouTube no se copia; sirven de referencia si el autor manda un fragmento.

## Motor sin cortes y cabina real (29.12-O, sólo DEV)

- **Se oía cortado**: medido en una vuelta (`Coloso`, Mäntymäki, 121 s), cada salto cortaba el encendido 13 veces por segundo (28 cortes) y había 422 explosiones de escape. Ahora: 0 cortes en el aire y 96 explosiones, sólo tras pisar más de 0.9 s y con 2.4 s de descanso (`car.gasT`, `car.bfC`). El audio pide además un colchón mayor (`latencyHint:'balanced'`).
- **Cabina**: sale de una grabación hecha dentro de un auto de rally (banco `cabina`), con grava real bajo el piso (`grava`) y la carrocería quitando agudos (`Snd.cl`). Los carros de 5 y 6 cilindros usan su motor, apagado. Al cambiar de cámara, `Snd.engine` vuelve a llamar a `motor(id,cab)`.
- Comparado por octavas con la grabación real: de 125 a 4000 Hz queda a unos 5 dB o menos en casi todas.
- El autor es piloto: su oído manda. Pidió acercarse a videos reales de cada carro. Los videos sirven de referencia para medir; su audio no se copia.

## Repetición: la toma aérea es la del helicóptero (29.12-M, sólo DEV)

- `repEstaciones` pone toma aérea **sólo** en los trozos de `heliRuta`: primero plano `cola` (se le ve llegar) y luego `heli`, desde la posición real del aparato. En el resto no hay plano aéreo.
- `heliPaso(fijo,corte)` lleva la posición; `heliDibuja` sólo pinta, y no lo pinta cuando la cámara va en él (`S.rep.enHeli`).
- La cámara «Helicóptero» del botón va en él si está en ese trozo; si no, es la toma aérea de siempre.
- El helicóptero ya se dibuja también en los modos ligeros: son dos piezas, y sin él la repetición no tendría sentido.

## Helicóptero sólo donde se ve (29.12-L, sólo DEV)

- El autor: «que se vea en lugares donde no hay tantos árboles, en pendientes, barrancos, donde a huevo lo debes de ver; si no, no tiene sentido». Antes iba siempre 92 m por delante.
- `heliRuta(W,trk)` recorre el tramo una vez (de 20 a 130 ms, en la cuenta regresiva), traza la línea de la cámara al aparato contra árboles, casas y terreno (`W.altos`) y elige trozos despejados, con preferencia por el lado donde el terreno cae. Al menos dos por tramo y como mucho el 45 % del recorrido.
- Ahí va a 44 m, 15 m a un lado y 10.5 m por encima (`HELI`); entra y sale apartándose. Tiene sonido de rotor (`AmbS.rotor`).
- Medido en los 14 tramos con la cámara de persecución: siempre dentro de la pantalla y sin nada delante del 95 al 100 % de las veces.

## Tirones sueltos en la tableta (29.12-L, todos los tramos, sólo DEV)

- El autor notó tirones ligeros en su tableta con la 29.12-K. Medido cuadro por cuadro (`gl.draw*` apagado): el procesador trabaja igual que antes (0.6 ms) y no se compila nada a media carrera. Era la gráfica al límite. **Falta confirmarlo en su tableta.**
- **Desperdicio que ya venía de antes:** `vis` sólo descartaba lo de detrás de la cámara, no lo de los lados; y el decorado iba en bloques de 230 m, así que la sombra cercana (18 m) dibujaba bloques enteros.
- **Ahora:** `vis` usa también los planos izquierdo y derecho de la vista, los bloques son de 150 m con su círculo exacto, lo bajo (`m.bajo`) no se pinta más allá de la niebla y las aves y animales se estrenan en la cuenta regresiva.
- En Media, Aaltokangas pasó de 536 mil a 328 mil triángulos y de 371 a 299 llamadas; en Baja, de 316 a 178 mil. Queda por debajo de lo que costaba antes del tramo vivo.
- Se comprobó comparando imágenes de las dos versiones: sólo cambian bordes sueltos de un píxel. Ojo: las siluetas del fondo asoman entre la niebla; si se recorta la distancia, desaparecen (se vio en el lago de Suecia).

## Grava de Finlandia (29.12-J, sólo DEV)

- **Mäntymäki ya no tiene suelo de triángulos** (el estilo "facetas" de prueba): al autor no le gustó. Se borraron `facRoad`, `facTono`, `facPiso` y `facCanvas`; quedan su luz y los pinos por pisos. No volver a proponerlo.
- **Color:** la grava se veía gris (Harjuvaara, Aaltokangas) o naranja (Mäntymäki). Medido en videos de reconocimiento del Rally de Finlandia 2026: café arena mate, tono 30-34° y saturación 0.21-0.41. Ahora las tres dan unos 32° y 0.4-0.5 ya iluminadas. La luz del juego sube mucho la saturación: comparar siempre la imagen final, no el color del código.
- Sólo cambia el dibujo; la física y los tiempos son los mismos.

## Tablero y botones de metal, sin minimapa (29.12-H, sólo DEV)

- El autor vio tres estilos y eligió: base de **piezas de metal** (dirección, pedales, tablero digital con luces) y **tacómetro redondo sólo en los clásicos** (`claseDe(...)==='RallyLegend'` → `#clock.ana`). Antes rechazó el HUD en cuadros inclinados de colores (29.12-G): no volver a proponerlo.
- El freno de mano es una palanca vertical (`#pal`) que gira al tocarla; la palanca acostada de la muestra no le gustó.
- Las piezas son SVG con degradados compartidos (`#mtA`, y `#mtB` al pisar). El área del dedo es el rectángulo entero.
- Las luces y el arco sólo se tocan cuando cambia su valor (`HUDE.rv`).
- **Minimapa quitado** a petición del autor, con su opción (`opt_map`) y `drawMap`.

## Notas del copiloto: la curva de ahora (29.12-E) y la fila de arriba (29.12-F, sólo DEV)

- **De dónde sale:** el autor grabó sus tres carreras en Portugal (29 de diciembre). Entrando a una derecha, la tarjeta ya decía «Izquierda 4»: cambiaba al entrar en la curva. Medido: dentro de una curva enseñaba **otra** el 52 a 59 % del tiempo. Con curvas sueltas casi no se notaba; con enlazadas, sí.
- El parcial no debe chocar con el freno de mano: `.lbtns` va fuera del flujo (con «Saltar» lo empujaba). Lo comprueba `test/notas.test.js`.
- **Cuál es la de ahora:** la curva de enfrente hasta pasar el 70 % de ella (`TARJ_SUELTA`, `noteShow`).
- **La fila (29.12-F):** el autor pidió las notas arriba al centro, como en los simuladores de rally; la tarjeta amarilla ya no existe. `filaNotas` dibuja cuadros en `#pace`: a la izquierda, tenue, la que ya pasó; la de ahora, grande y con barra que se vacía en los últimos 110 m; a la derecha, hasta dos más si están a menos de `NOTA_VE` metros. El último cuadro es la bandera de meta.
  - El número de la esquina son los **metros que faltan desde el carro**, en todos los cuadros.
  - Color por lo cerrada (`NOTA_C`): de rojo (horquilla y 1) a verde (6). Insignias: `!` ojo, `✻` hielo o nieve, `••` grava, `+` larga.
  - Hay seis cuadros que se reciclan (`NT_POOL`) y sólo cambian de `data-p`: el deslizamiento es CSS (transform y opacity). Se repintan escondidos, tres notas antes.
  - En vertical cabe entre los botones y el reloj, sin la que ya pasó. `#paceTx` lleva el texto para lectores de pantalla.
- En la primera parte de la curva el error bajó a 0-2 % (Mäntymäki 5 %, por rasantes que caen dentro de una curva). `test/notas.test.js` lo comprueba.
- Los cables de la luz ya no cruzan el camino: en las horquillas pasaban frente a la cámara.
- `ORO_K` de los tres de Portugal: el autor sacó oro chocando dos veces. Con el Lince, oro a 72.5, 93 y 148.5 s.
- `test/medir-notas.js` comparaba con otra lista de notas en los tramos con túnel (daba 16 % tarde en Montecarlo sin ser cierto); corregido.

## 29.12-X — Rally3, volumen del motor, cámara al frenar y casco del copiloto

- **Fiera (Rally3):** medida contra el video del autor, por fuera y a bordo (`r3a_fuera`, `r3a_cabina` en `tools/motor/medidas.json`). Es de tres cilindros: `parecer.py` ya mide 3, 4 y 5 cilindros y la grabación de base es la del seis en línea (mismo orden de encendido, 1.5 y 3). Casi sin silbido de caja y truena menos que un Rally2 al soltar. Del video sólo se toman números, nunca el audio.
- La cabina del video viene muy apagada (cámara dentro del casco): se devolvieron hasta 13 dB de agudos para que se entienda el motor.
- **Opciones > Volumen del motor** (`carVol`, 80 % = lo de siempre): baja o sube todo lo que hace el carro (motor, caja, grava, derrape, truenos) sin tocar música, gente ni copiloto.
- **Opciones > Cámara al frenar** (`brakeCam`, encendida): apagada, la cámara no se acerca; las luces de freno siguen.
- **Copiloto con un poco de casco**, sólo en español: se aplica en `VO.casco`, sin tocar los audios, y el volumen de la voz va después del efecto. Suena igual de fuerte que antes.
- Prueba nueva: `test/opciones-sonido.test.js`; `test/freno.test.js` cubre también el interruptor.

## 29.12-Y — Rally4: Lino y Rayo medidos contra video

- **Lino** (tres cilindros, `r4a_fuera`/`r4a_cabina`) y **Rayo** (cuatro cilindros, `r4b_fuera`/`r4b_cabina`): cada uno con su propio sonido por fuera y a bordo, medido en los videos del autor. Sólo se toman números, nunca el audio.
- Truenos al soltar: en los videos el Lino truena por fuera (unas 20 explosiones por segundo) y el Rayo más o menos la mitad de fuerte; a bordo casi no se oyen en ninguno. Fuerza por fuera: Rally2 0.46, Lino 0.27, Fiera 0.24, Rayo 0.15.
- Se quitó el banco `turbo4`, que ya no usaba ningún carro. `armar.py` trabaja en paralelo (10 s en vez de más de un minuto) y los demás carros quedan idénticos.
- `test/motor.test.js`: la caída al soltar en cabina se medía con una sola soltada de 0.4 s y dependía del azar de las ráfagas (de 5 a 8 dB también en la 29.12-X); ahora promedia seis, con el mismo límite.
- El juego pesa 14.1 MB: conviene aligerar los sonidos antes de pasarlo a la estable.

## 29.12-Z — Coloso y Súbito medidos, y sonidos más ligeros

- **Coloso** (cinco cilindros): la cabina se midió de un video a bordo (`q5_cabina`); el exterior (`q5_fuera`) se dedujo. **Súbito** (bóxer): el exterior se midió (`bx_fuera`) y la cabina (`bx_cabina`) se dedujo. De los videos sólo se toman números.
- `tools/motor/derivar.py`: cuando sólo hay una de las dos medidas, saca la otra con la diferencia típica entre fuera y cabina de los cinco carros que tienen ambas (es muy parecida en todos).
- Sonidos a 64 kbps por fuera y 56 en cabina (antes 96 y 64): el balance de graves y agudos no cambia y el ruido de la compresión queda al menos 7 dB bajo el motor en los agudos y 15 o más en el resto, como en las cabinas que ya había. El juego baja de 14.1 a 13.7 MB aun con cuatro bancos nuevos. Las libreas ya estaban al mínimo sin pérdida.
- Faltan Centella, Saeta y Coyote. YouTube pide verificación a ratos y Wikimedia limita las consultas: no se saltan esos controles.
- `test/opciones-sonido.test.js` va por http: abriendo el archivo directo, el navegador de pruebas a veces entrega el almacén vacío al recargar (antes de que corra el juego). Por http, 16 de 16.

## 29.12-AA — un error ya no congela el juego

- El autor reportó que en la 29.12-Z, al empezar un tramo, la pantalla se traba y ya no responde. **No se pudo reproducir** en el navegador de pruebas (14 tramos, 12 carros, táctil, dentro de un marco, con el procesador frenado al triple): la causa concreta sigue sin conocerse.
- Defecto confirmado: `frame()` pedía el cuadro siguiente al final, así que cualquier error dentro de un cuadro dejaba la imagen congelada para siempre. Ahora `frame()` envuelve a `cuadro()`: el error se apunta (`Falla`), se vuelve a lanzar aparte para que lo vean las pruebas, y el juego sigue. Si falla 20 cuadros seguidos sale un aviso con versión, tramo, carro, cámara, calidad y el texto del error.
- En carrera se guarda cada 2 s por dónde va (`tramo3d:vivo`). Si la página muere o se cuelga, la siguiente vez sale en Opciones, junto a la versión («Corte: ...»). También el último error.
- Prueba nueva: `test/no-se-congela.test.js` (con la 29.12-Z falla).

## 29.12-AB — el Coloso ya no se traba al frenar de noche

- Causa del trabón de la 29.12-Z, encontrada con el aviso de la 29.12-AA y la captura del autor (`offset is out of bounds` en `put`, Coloso, asfalto, de noche): las luces de freno de la 29.12-U suman dos brillos por piloto trasero y `glowData` sólo tenía 12 lugares. El Coloso lleva 14 de noche o en túnel. Los otros once llegan a 12 como mucho.
- `glowData` pasa a 64 y `flameData` a 96, y ninguno escribe fuera aunque se pase.
- Prueba nueva: `test/luces-noche.test.js`, los doce carros frenando de noche en las cuatro cámaras. `test/freno.test.js` sólo probaba de día y con el Nopal.

## 29.12-AC — clásicos medidos contra los videos del autor

- **Coloso**: el exterior ya es medido (`q5_fuera`), antes era deducido. **Centella** (`c4_*`), **Saeta** (seis en V, `v6_*`) y **Coyote** (seis opuestos, `f6_*`): por fuera y a bordo. Antes el Saeta usaba la grabación del bóxer y el Coyote la del seis en línea, al revés.
- **Súbito**: se queda como estaba (exterior medido, cabina deducida), ya aprobado. El video a bordo trae 5 s con la voz del copiloto encima y no sirve para medir; otro a bordo da un balance muy parecido al deducido.
- `parecer.py` mide también seis cilindros. Los doce carros tienen banco propio por fuera y en cabina; las grabaciones genéricas (`rally`, `cabina`, `seis`, `flat6`, `cuatro`, `boxer`) quedan sólo como ingrediente y ya no van dentro del juego.

## 29.12-AD — truenos de los clásicos como en los videos

Explosiones por segundo al soltar, contadas igual en los videos y en el juego (Rally1 real: 5.5 a 6.9):

| Carro | Video | 29.12-AC | 29.12-AD |
|---|---|---|---|
| Súbito | 6.8 | 9.6 | igual (sí lleva antilag) |
| Coloso | 2.4 a 2.7 | 9.9 | unas 3, sueltas |
| Centella | 1.3 (lo mismo que con gas) | 1.7 | 0.9 |
| Saeta | 0.4 | 0.5 | 0.4 |
| Coyote | 2.3 suaves | 0.7 | 1.3 suaves |

- El Coloso pierde las ráfagas y gana el chiflido del turbo contra el aire (`chifla`): dos o tres silbidos de una décima que caen de 3300 a 2600 Hz al soltar y al subir de marcha.
- En `MOT`: `trr:0` quita las ráfagas, `pop`/`pv` ponen truenos sueltos, `pet` baja el petardeo tras pisar un buen rato y `chi` activa el chiflido. Los Rally1 a Rally4 no cambian.

## 29.12-AE — tres tramos por país: diez nuevos (24 en total)

El autor pidió seguir con los mapas y hacerlos todos. Cada uno sigue el orden de momentos de un tramo real; curvas, nombres y lugares son inventados.

| Tramo | id | País | Largo | Referencia | Lo que se recuerda |
|---|---|---|---|---|---|
| Björkheden | `bjork` | Suecia | 1.5 km | Vargåsen | lago helado y salto con derecha rápida |
| Col de la Brise | `brise` | Montecarlo | 1.3 km | Sisteron–Thoard | col con hielo, meta en el pueblo |
| Col des Corneilles | `corneilles` | Montecarlo | 3.4 km | La Bollène–Sospel | garganta, lazos, balcón |
| Weinhalde | `weinhalde` | Alemania | 1.5 km | viñedos del Mosela | cuatro horquillas entre viñas, río |
| Steinplatte | `steinplatte` | Alemania | 3.6 km | Panzerplatte | hormigón, cruces de 90°, piedras a los lados |
| Kakia Petra | `kakia` | Grecia | 1.2 km | Loutraki | junto al mar, subida rota |
| Elatos | `elatos` | Grecia | 3.3 km | Elatia y Tarzan | pueblo empedrado, cornisa, lago |
| Terra Blanca | `terra` | España | 3.2 km | La Fatarella–Vilalba | tierra y asfalto en el mismo tramo |
| Cwm Oer | `cwm` | Reino Unido | 1.3 km | Sweet Lamb | la hondonada, el vado, dos saltos |
| Coed Mawr | `coed` | Reino Unido | 3.5 km | Hafren y Dyfi | bosque a fondo, embalse, molinos |

- Trazados en `tools/tramos/defs8.js` (los comprueba `SOLO=BJ,BR node tools/tramos/defs7.js`) y fichas en `tools/tramos/fichas8.js`, que genera el código que va después de `STAGES`. No editar ese bloque en el juego.
- `MADRE`/`idM`: de qué tramo hereda cada uno la luz, las estaciones, el cielo y los sonidos. Para otro tramo nuevo basta con sumarlo ahí.
- Piezas nuevas: `hinkel` (piedras de un metro a los dos lados cada 4.6 m, chocan) y `vado` (agua que cruza el camino y salpica).
- `nuevo:true`: sin tabla mundial hasta el SQL v10. No entran en el campeonato ni en el reto semanal. Después del largo, «Siguiente» lleva al corto del país siguiente.
- Björkheden se podía ganar a fondo sin frenar (lo vio `test/sin-frenar.test.js`): se cerraron cuatro curvas.
- Costo por cuadro en Media, por software: de 322 a 550 mil triángulos de media; los de antes, de 413 a 490 mil. Terra Blanca es el más cargado (se bajó su densidad). Falta verlo en tableta.
- Pruebas: `test/tramos-nuevos.test.js` (nueva); `vivo`, `orilla`, `suelo`, `notas`, `meta`, `sin-frenar` y `tramos` ya cubren los 24.

## 29.12-AF — medallas por país y regreso de Corneilles

- Pantalla de Piloto: los 24 tramos por país, con bandera y nombre propio; en pantallas anchas, dos columnas sin deslizar. Son 48 medallas (ida y regreso).
- Col des Corneilles: el regreso se recortaba 366 m porque la meta no cabía entre el pueblo y la garganta; ahora hay sitio al salir del pueblo y mide casi lo que la ida (3.40 y 3.44 km).
- Pruebas al día con 24 tramos. En `vivo`, las piezas de cerca se piden por kilómetro (180) y a los tramos de menos de 1.6 km se les pide una salida del helicóptero, no dos: sólo sale donde hay vista libre.

## 29.12-AG: premios para las 48 medallas

Las metas eran de cuando había 14 tramos: la más cara pedía 14 medallas de 48. Ahora:

- **Cada medalla trae un premio.** 1 a 14, la librea fácil de cada carro (menos la 5 y la 10); 18, 24, 30, 36 y 48, otras libreas; en las demás, 10 colores de rines, 4 de faros y 4 de llamas de escape (`EXTRAS`), que sirven en los doce carros, se pintan por código y no pesan.
- **Una librea por país** (`['p','fi']`): las seis medallas de sus tres tramos, ida y regreso. El resto pide platas (4 a 40), oros (3 a 30) o un campeonato.
- **Apartadas para los carros nuevos**: 5, 10, 15 y 20 medallas para los carros; 17, 22, 26, 31, 35, 39, 41, 44 y 46 para nueve de sus dieciséis libreas. Las otras siete irán con platas, oros o campeonatos.
- **Nadie pierde lo ganado**: `prgEco` calcula una sola vez lo que se tenía con las metas de antes (`LIB_ANTES`) y lo guarda en `PRG.own`. No quitar `LIB_ANTES`: la versión estable usa esas metas.
- En Premios: primero lo ganado y luego lo más cercano. Rines, faros y llamas se ponen tocando la tarjeta y se quitan tocándola otra vez (`settings.ext`).
- El color de la luz de los faros es ahora el uniforme `uHC`; sin premio puesto es el de siempre.
- Prueba: `test/metas.test.js` (`PARTE=1..4` para correrla en partes a la vez).

## 29.12-AH: Yarará R1, el primer carro que se gana

- Carro 13 (`yarara1`, índice 12 de `CARS`, al final para no mover ajustes): Rally1, 505 CV, 1255 kg. El piloto automático tarda lo mismo que con Titán y Lince (0.3 % de diferencia o menos): es premio, no ventaja.
- **Se gana con 20 medallas** (`need` en `CARS`; `pk` es su número entre los premios, `car:3`, y no se cambia). Sus cuatro libreas: 22, 35 y 44 medallas, y 28 platas.
- En el garaje se ve completo, con candado, «Se gana con 20 medallas» y el avance; no se puede llevar. Al salir de ahí vuelve el último carro propio (`carroOk`). En Premios, su tarjeta lleva al garaje.
- `nuevo:true`: sin tabla mundial ni filtro en Tiempos hasta que esté su SQL (v10). Al hacerlo, quitar la marca.
- **Sonido prestado del Lince**: falta medir su video.
- Se metió con `legend_carros.py`, `legend_libreas.py` y `legend_cabinas.py` (con `yarara1 yarara1`), `meter_legend.py` y `comprimir.py`. Las luces traseras se ponen a mano en `carros.json` (`cala`): el modelo no separa la calavera de la barra roja.
- Peso: 13.94 → 14.42 MB con cabina y cinco libreas, sin sonido propio.
- **Se va a cambiar**: al autor no le gustaron la forma ni las libreas de los dos Yarará y pidió rehacerlos al chat de los carros. Rehechos en la 29.12-AL.

## 29.12-AJ: Mítico VI y Lino 206

- Dos Rally Legend 4×4 turbo que se ganan: **Mítico VI** (`mitico`, 290 CV) con **10 medallas** y **Lino 206** (`lino206`, 300 CV) con **15**. El piloto automático tarda lo mismo que con el Súbito (0.976 a 0.982 del Nopal).
- Libreas: Mítico, 17 y 39 medallas, 9 oros y 20 platas; Lino 206, 26 y 41 medallas, 15 oros y 16 platas. Quedan apartadas 5, 31 y 46 medallas para el Yarará R2.
- **Sonidos prestados** (del Nopal y del Lanza) y sin tabla mundial, como el Yarará R1.
- En la lista de categorías los clásicos pierden el año (dos cifras), pero «Lino 206» conserva su número porque hay otro Lino.
- Peso: 15.25 MB. Cada carro suma cerca de 0.42 MB, y el sonido propio 0.29 más: con el Yarará R2 y los cuatro sonidos se pasa de 16.78 MB. Antes de eso, cargar los carros aparte.
- `test/suspension.test.js` usaba un salto de Portugal que desapareció al rediseñar el tramo: ahora usa el del metro 829 de Harjuvaara.
- `test/carros.test.js` quita el tope de la calidad automática antes de mirar los efectos: con el equipo ocupado fallaba sin motivo.

## 29.12-AL: los dos Yarará rehechos

- El autor pidió rehacerlos y dio el visto bueno a los nuevos. El **R1** cambió entero (carro, cabina y libreas; el acomodo de la textura es otro, no mezclar con los anteriores) y conserva sus metas.
- **Yarará R2** (`yarara2`, Rally2, 290 CV): se gana con **5 medallas** y corre como el Nopal y el Lanza (0.997 a 1.001). La principal es la blanca y tiene cuatro para ganar, elegidas por el autor sobre las fotos: Gravazul 11 (14 platas), Relampo 20 (31 medallas), Nopalub 27 (46) y ERAGames 28 (18 oros). Descartó la roja, la clásica y la montaña.
- Con esto **las 48 medallas traen premio**: 81 en total (4 carros, 59 libreas y 18 rines, faros y llamas). Lo revisa `test/metas.test.js`.
- En estos dos modelos `calavera` es el fondo oscuro y lo que prende es `luz_roja`: `legend_carros.py` ya lo trata aparte, y `cala` se pone a mano.
- La librea arcoíris es distinta de cada lado a propósito.
- Los cuatro carros nuevos siguen con sonido prestado y sin tabla mundial. Peso: 15.67 MB; con los cuatro sonidos propios (unos 0.29 cada uno) serían cerca de 16.83 y no cabrían en la página privada (16.78). Cargarlos aparte obliga a repartir el juego en varios archivos (.zip en itch.io): **preguntar antes al autor**.

## 29.12-AM: categoría Rally 2000s

- Pedida por el autor: **Súbito Imperio, Lino 206 y Mítico VI** salen de Legend y forman `Rally2000s`, entre Rally 4 y Legend. Legend se queda con Coloso, Centella, Saeta y Coyote. No cambia manejo, premios ni tiempos: la tabla mundial del Súbito va por carro, no por categoría.
- Conservan el tacómetro redondo de los Legend (en el Súbito ya estaba aprobado).
- Al sumar una categoría hay que tocar: `CLASES`, `CLASE_FOTO`, `catN` y `clsL` (español e inglés), los colores y el número de columnas y filas de `#catL`, y `#lbCls`.
- `tools/ver/foto-clase.js` hace la foto de una categoría con el garaje del juego (horizontal y vertical); se guarda en JPG de calidad 80.
- Con seis categorías se achicaron un poco números y textos en teléfonos; revisado en 667×375, 844×390, 1180×820, 390×844 y 360×640.

## 29.12-AN y AO: carpa de asistencia, campeonato por dificultad, carro girando y ligas más claras

Cuatro cosas pedidas por el autor después de probar la AM:

- **Campeonato según la dificultad** (`CH_CAL`): Debutante, 6 tramos (el corto de cada país); Amateur, 12 (corto y medio); Profesional, 18 (los tres; el largo con lluvia o nevada); Leyenda, 18 con lluvia, de noche o las dos cosas, y 20 minutos de asistencia en lugar de 30. Los campeonatos nuevos llevan `cal:2`; los que ya iban a medias no lo tienen y siguen con el calendario de 12 de antes (`CHAMP`, no borrarlo). La asistencia va al cambiar de país (`svToca`).
- **Carpa** (`Carpa`): al reparar en el campeonato se ve el carro en burros, con llantas quitadas y seis personas del equipo con los colores del carro. Lo quitado depende del daño que falta: al reparar la dirección vuelve la llanta de adelante, y la trasera la de atrás; lo último que se toca trabaja más rápido y suelta chispas. Suelo según el país siguiente (nieve, tierra o pasto) y de noche si el tramo lo es. 6500 triángulos, se libera al salir. La tarjeta `#service` ocupa media pantalla, como la de meta.
- **Carro en 3D en la pantalla del tramo** (`MiniC`): gira en el hueco `#outVer`, sobre el botón de cambiar carro. Se dibuja en la misma pasada que el mundo con otra ventana y otra cámara, y deja las matrices como estaban.
- **Ligas y retos para quien llega**: pestañas «Todo el mundo» y «Con amigos», tres pasos numerados, «Crear mi liga» o «Tengo un código», y un solo campo que acepta el código de una liga (`LIGA-`) o el de un reto (`BTR-`). Con la liga recién creada, «Invitar» es el botón grande. El campeonato explica de qué va antes de empezar.
- Se intentó ver fotos de asistencias en Wikimedia, pero limitó las peticiones (429): la carpa está hecha sin fotos de referencia.
- AO: en teléfonos acostados la tarjeta de asistencia se pasaba de alto y cortaba un botón; ahora los dos botones van lado a lado.
- Prueba: `test/carpa.test.js` (`PARTE=1..4`).

## 30.12-A y B: lo que pidió la auditoría

El autor leyó la auditoría de la 29.12-AO y contestó «sí, mejorar todo».

- **Entrar antes** (`tools/carga/partir.py`): los datos van en pedazos y en este orden: fotos de los tramos, carro inicial (Fiera), código, sonidos de la primera carrera, voz y, uno por uno, los demás carros con su motor. Se juega con unos 2.3 MB bajados en lugar de 15.8; el resto sigue bajando con el juego abierto. Con 4 Mbps simulados: menú a los 8.6 s y tutorial corriendo a los 13.6 (antes 25.7 y con el menú muerto 17). El juego sigue siendo **un solo HTML**, sin .zip.
  - Las herramientas de carros, motores y voces usan `juntar()` al leer y `partir()` al escribir: siguen viendo los cuatro bloques de siempre. Un carro nuevo se apunta en `ORDEN`.
  - `Carga` (arriba del todo) es la pantalla con el avance de verdad: cuenta las letras que ya llegaron de cada `<script>`. `Baja` (en el código) contesta si un carro, motor o voz ya llegó. Mientras falta, el Fiera ocupa su lugar en los menús, el garaje dice «Bajando el carro… 46 %» y la salida del tramo espera; si la descarga se para 12 s, deja correr con lo que haya.
  - Si con esa conexión lo que falta llega en menos de 3 s, espera a tenerlo todo. En el menú, un aparato lento le cede tiempo a la lectura del archivo.
- **Tutorial**: la primera lección sólo gasta su tiempo con el carro andando; el pedal de Gas brilla, y si el jugador se queda parado a medio tramo vuelve la ayuda. Se corre con el Rally3, que también es el primer carro de un jugador nuevo.
- **Avisos**: «Calidad ajustada» sale chico, a un lado y sólo en carrera; el parcial va junto al tacómetro redondo y no sobre el carro.
- **Un nombre por tramo**: `stName` da siempre el del lugar (Harjuvaara…), con el país aparte. `FREE` sigue el orden de los países, así que los TC van del 1 al 24 sin saltos. «Tiempos» se filtra por bandera y luego por tramo.
- Botones y pantallas se llaman igual (Premios, Tiempos, Garaje); «Ambiente: nuevo» pasó a «Paisaje: cálido, natural o ligero»; un solo estilo de botón; ningún texto de menos de 14 px; los premios con las mismas medallas van del más fácil al más difícil.
- **Alemania**: casas de entramado de madera, con tejado inclinado y jardineras, en Weinhalde, Rebental y Steinplatte. Sin balcones de hierro ni banderines.
- **Tabla mundial de todo** (`ranking/supabase-v10.sql`, **aplicado por el autor el 30 de diciembre** y comprobado sólo leyendo: `rally10_on()` da `true`, los tramos y carros nuevos responden y los tiempos de antes siguen): los 14 tramos que faltaban y los 4 carros nuevos. El Serra das Fragas rehecho estrena tabla (`portugal2`). El juego pregunta una vez con `rally10_on()`: mientras no esté, no manda nada de eso y la meta dice que abre pronto. El reto semanal cambia al Portugal nuevo en la semana 2983 (marzo de 2027), que es la próxima que le toca: **la versión publicada tiene que ser ésta o posterior para entonces**.
- **Rival estrella** (30.12-B): uno por país, en su tramo largo, con tu mismo carro, de día y en seco. Su tiempo es el oro más 2 % y su fantasma es una pasada del piloto automático hecha en el momento. Ganarle da unos rines de dos colores, delante y detrás. Se guarda en `PRG.e`. Los premios son 89.
- **Clip** (30.12-B): en la repetición, «Grabar clip» busca los diez segundos con más derrape y saltos, los graba con sonido en 720p y los comparte o los guarda. No sube nada a ningún sitio. Si el aparato no puede grabar, el botón no sale. **Falta probarlo en iPhone y en la tableta.**
- Los nombres de marcas salieron de la documentación y de las herramientas; la carpeta de cada modelo va en `tools/carros/modelos.local.json`, que no se sube. El historial de git los conserva.
- Pruebas nuevas: `carga`, `estrella`, `clip` y `sql-v10.test.sh`. `version-ligera.py` conserva el Rally2 como primer carro para que las demás pruebas midan lo de siempre.

## 30.12-C: los tres detalles de la segunda auditoría

La segunda auditoría (30.12-B) dio 7.6 de 10; la primera, 7.2. El autor pidió arreglar los tres detalles nuevos:

- **El primer premio es para el carro inicial**: la medalla 1 da una pintura del Fiera (`fiera:0`) y la del Nopal (`r2:0`) pasó a las 6 medallas. `PRG.eco` sube a 2: a quien ya tenía la del Nopal con la meta de antes no se le quita.
- **El rival estrella se explica antes de correr** (`estHoja`, `#outDuel`): dónde, qué se gana, qué tiempo hay que vencer con el carro elegido y que su fantasma va en la pista. El fondo se oscurece y tocar fuera la cierra sin arrancar nada. `estMs` calcula el tiempo sin tocar los ajustes.
- **Fotos** de Monte Cerdeiro (en grava; es la de la tarjeta de Portugal), Steinplatte (la de Alemania) y Rebental, con el pueblo de entramado. Van en `thumb-data`, de 520×222.

## 30.12-D: sonido propio para los cuatro carros nuevos

El autor mandó un video con los cuatro, por fuera y en cabina. Sólo se midió (`tools/motor/medidas.json`: `mi_*`, `l6_*`, `y1_*`, `y2_*`); los bucles se arman con las grabaciones libres de siempre (`tools/motor/armar.py`) y no llevan audio del video.

- Mítico VI y Lino 206: cuatro cilindros con banco `rally`; el Lino 206 truena suelto (`trr:0`), como en el video. Yarará R1: truena como Rally1. Yarará R2: tres cilindros, truena más suave.
- El tono queda casi siempre a menos de 4 dB por octava de lo medido, por fuera y en cabina. `vc` (nuevo en `MOT`) ajusta sólo el volumen de la cabina.
- **Aprobados por el autor** el 30 de diciembre: «me gustan los cuatro».
- El archivo pasa de 15.8 a 17.0 MB, pero se empieza a jugar igual de pronto: cada motor baja con su carro.

## 30.12-E: Personalizar

Idea del autor: «un botón de personalizar en el garaje, y en inglés Customize». Antes, los rines, faros y llamas sólo se ponían desde Premios, sin ver el carro.

- `#garPer` abre `#garCus`: Pintura, Rines, Faros y Llamas (`CUS`, `cusX`, `cusPon`). La pintura (`#garLiv`) se mudó ahí. El carro se acerca y se acomoda solo; con Faros se prenden y con Llamas truena para ver el color (`Gar.luces`).
- **Cada carro guarda lo suyo**: `settings.extC[carro][tipo]` manda sobre `settings.ext`, que sigue siendo lo de todos. `null` en `extC` es «de serie». «Ponerlo en todos» y «Usar» en Premios escriben en `ext` y borran lo de cada carro (`extTodos`). Lo que un jugador ya tenía puesto no cambia.
- Lo que falta por ganar se puede **probar**: se ve en el carro y dice cómo se gana, pero vive en `garPrb`, no se guarda y se borra al cerrar, cambiar de carro o salir del garaje.
- El punto rojo del botón avisa de premios sin estrenar y se quita al abrir la hoja.
- Prueba nueva: `personalizar`. `garaje-ancho` mide ahora con la hoja abierta.

## 30.12-F: en vertical, «¡A correr!» siempre completo

El autor grabó su iPhone (393×738 útiles dentro del visor): el botón quedaba casi todo por debajo. Lo compacto sólo entraba por debajo de 720 px y entre 720 y unos 820 no cabía (hasta 81 px fuera). El navegador de Instagram o Safari dejan alturas parecidas o menores.

- `#outMap` cede el alto que falte; barra, nombre y botones no se encogen. Bajo 560 px se quitan el carro en 3D y el mejor tiempo.
- El resumen del Rally de 5 desliza su lista y deja a la vista «Empezar rally» (se salía hasta 360 px).
- «Saltar» espera a que se quite el letrero del tutorial, y el nombre del paisaje sale abajo en Opciones.
- Prueba nueva: `alto` (todas las pantallas en 12 tamaños y los 24 tramos de 480 a 900 px de alto).
- La estable tenía el mismo problema, más leve, por debajo de unos 650 px (41 px fuera a 600): corregido en la 27.12-D (y en la 28.12-D, el archivo para itch.io).

## 30.12-G: lo que se vio en las grabaciones del iPhone y la tableta

- **Tope de 30 del aparato** (`Tope`): el iPhone del autor iba en bajo consumo (batería amarilla; en ese modo iOS deja las páginas en 30 cuadros). Con uno perdido de cada pocos, el promedio salía en 26 y la detección de antes no lo veía: minuto y medio a 0.85x y con paisaje ligero, sin ganar fluidez. Ahora se cuenta cuadro por cuadro (casi todos de 33 ms y ninguno más rápido) y en unos 7 s devuelve la nitidez. Simulado con uno perdido de cada seis: antes borroso el 95 % del tiempo; ahora, 2 % o menos. **Falta confirmarlo en el iPhone.**
- Si hay tope, Opciones → Calidad lo dice y menciona el ahorro de batería.
- **Meta**: los botones quedan fijos abajo y se desliza lo de arriba (`.finB` ya no es caja). En 393×738 «Repetición» y «Otro tramo» quedaban fuera. `alto` lo comprueba en 11 tamaños.
- El aviso al cambiar de cámara sale chico y a un lado; antes tapaba el carro y la cuenta atrás.
- Tableta con la 30.12-E, en Weinhalde de día y de noche: casi siempre de 53 a 60 cuadros (mínimo visto, 48), pero a 0.85x: la gráfica va al tope.

## 30.12-H: Terra Blanca en el iPhone, en bajo consumo

El autor grabó una carrera con la 30.12-G. En Media daba de 22 a 27 cuadros, también a 0.85x y con paisaje ligero; en Baja, 30 fijos. El tope se detectó a los 25 s de carrera, cuando ya se había bajado a Baja a 1.00x.

- `Tope` se recuerda un día (`store 'tope'`) y ya no pierde la cuenta por un tirón de carga: se nota en el menú. Si el aparato pasa de 30 lo olvida en un segundo.
- Con tope, la medida es la media de 4.5 s: por debajo de 25 va directo a la calidad de abajo, sin pasar por el paisaje ligero, y se queda sólo si gana un 7 %. Si no, vuelve y no lo repite en diez minutos.
- Baja con tope conserva hasta 1.5x de nitidez (`Tope.nitido`): ahí lo que ahoga es el procesador (sombras y objetos), no los píxeles. La resolución elástica sigue vigilando.
- **Lupa de iOS**: al tocar dos veces y dejar el dedo en el Gas salía la lupa de texto encima del pedal, aun con `user-select:none`. Se para el `touchstart` en los pedales y la pista, sólo en carrera. **Falta confirmarlo en el iPhone.**

## 30.12-I: con tope, nunca en Ultra a 13 cuadros

Segunda grabación de Terra Blanca, con la 30.12-H y Ultra elegida: 25 s a 12-14 cuadros y luego 30 parejos en Baja a 1.50x. La causa era de la 30.12-H: comparó una medida del menú con otra de la carrera, dio por inútil bajar, volvió a Ultra y no lo intentaba en diez minutos.

- Con tope decide sólo `Tope.pasa`, aparte de lo de siempre: 4.5 s por debajo de 26, o dos medidas por debajo de 21, y baja; de Alta o Ultra, derecho a Media. Sólo al llegar a Baja compara con el principio: si no ganó un 12 %, vuelve, nunca por encima de Media. Las medidas se borran al cargar un tramo.
- En teléfono y tableta, con tope se empieza como mucho en Media (`Tope.movil`), y la calidad encontrada se recuerda tal cual.
- `calidad-auto` prueba 72 carreras al azar: decide bien en todas. Con un 7 % en lugar del 12 % acertaba casi siempre, no siempre.
- El **carro fantasma** se desvanece a menos de unos 8 m de la cámara: en la salida, desde la cabina, tapaba el parabrisas.

## 30.12-J: decidir en la cuenta atrás

Col des Lacets de noche en el iPhone (30.12-I, bajo consumo): 13 s a 20-26 cuadros al salir y después de 28 a 30, nítido. La prueba de calidad se había hecho en el menú, no sirvió, y eso frenó la de la carrera.

- En el menú `Tope.pasa` ya no decide (sólo quita el tope si ni el menú se mueve) y olvida lo intentado. La cuenta atrás sí cuenta, así que el cambio cae antes de salir.
- Dos medidas seguidas por debajo de 23.5 (antes 21) bastan para bajar.

## 30.12-K: sombras lejanas uno de cada cuatro cuadros en Media

Steinplatte en el iPhone sin bajo consumo (30.12-J, batería en rojo y grabando la pantalla): de 28 a 60 cuadros, alrededor de 50, y lo más lento hacia el pueblo del final. Bajar a 0.85x no ayudaba, así que el freno no eran los píxeles.

- Medido: 600 a 950 órdenes de WebGL y 330 a 480 mil triángulos por cuadro; las sombras son casi la mitad de lo que se dibuja. No hay órdenes repetidas que quitar (`GL.vuelca` ya lo hace).
- La cascada lejana se rehacía un cuadro sí y otro no, y los cuadros pesados perdían el turno. En Media ahora es uno de cada cuatro o cada 6 m (Alta y Ultra, igual que antes). La mitad de cuadros pesados y un 5 % menos de triángulos; la imagen no cambia.
- **Falta** repetirlo en el iPhone con batería: con la carga en rojo el propio teléfono puede ir más lento.

## 30.12-L y M: el toque que atravesaba el logo y el Rally de 5 con los menús nuevos

El autor abrió el juego, tocó «Toca para entrar» y apareció en el garaje y luego en una fila de tramos del 1 al 24: «como en la versión vieja».

- **El toque atravesaba el logo**: se quitaba al bajar el dedo, y el click, que llega al soltarlo, caía en lo de debajo («Rally de 5» o «Campeonato»). `ERATraga` se come ese click, también en la pantalla de carga (30.12-M: y si ésta se quita sola con el dedo todavía puesto). Prueba nueva: `entrar`.
- **Rally de 5** usaba todavía la fila de números. Ahora cada tramo se elige igual que en Jugar: país y sus tres tramos con foto. Arriba dice «Rally de 5 · Tramo 1/5»; en los países, «Tramo 1/5: elige un país»; Atrás desde ahí vuelve al tramo. Prueba nueva: `rally5`.
- La placa del país es un botón (`#outPlate`) en los dos modos: lleva a los países.

**Comprobado en el iPhone del autor con la 30.12-M** (sin bajo consumo, 10 % de batería y grabando): Kakia Petra completa a 57-60 cuadros y 1.50x, con una sola caída a 41 al salir. El toque de entrada ya deja en el inicio. Falta repetir Steinplatte y Terra Blanca sin bajo consumo.

## 30.12-N: nombres largos en el garaje

«Súbito Imperio» se montaba en los medidores en teléfonos en vertical (lo vio el chat de videos). `garCabe` achica el nombre hasta que quepa. `personalizar` mide ahora el texto y no la caja, con los 16 carros en 11 tamaños.

## 30.12-O: voz nueva en inglés y paso a la estable

- Voz inglesa elegida por el autor (chat de voces): 67 clips limpios, con `yL1`…, `tun` y `ytun`. Llevan el mismo casco que la española (`VO.play`). Comprobado: las 927 notas de los 24 tramos tienen clip en los dos idiomas.
- `medir-notas` (umbral de cantidad bajado de 700 a 600: son 13 tramos con unas 780 notas por ritmo): 0 % sin decir y 0.4 % tarde como mucho, en inglés y en español.
- `pon_voz.py` acepta la inglesa como cuarto argumento. **Nadie la ha oído todavía manejando.**
- Prueba grande de la 30.12-N completa en verde (46 partes); la O sólo cambia el casco del inglés y se repitieron las de voz, túnel, menús y entrada.

## 30.12-P: el tutorial, en el tramo más corto

Pedido del autor: «el tramo que jueguen sea el más fácil y el más corto». La primera carrera era Mäntymäki (2.4 km).

- Ahora es **Kakia Petra** (Grecia, 1.24 km): el más corto de los 24. Tiene dificultad 3 de 5, la misma que Mäntymäki pero en la mitad de camino. **Björkheden (Suecia) se propuso primero y el autor lo descartó: no le gusta.**
- Medido con un novato simulado (teclas, 0.25 s de retraso, giro impreciso), Fiera R3, media de 4 carreras, 220 s como mucho. Salidas por carrera y cuántas veces llega: Björkheden 0, 4 de 4; Kakia 3.8, 4 de 4; Aaltokangas 4, 0 de 4; Mäntymäki 5, 0 de 4; Cwm Oer 5.3, 4 de 4; Vale do Xisto 5.5, 1 de 4; Col de la Brise 5.8, 4 de 4; Weinhalde 8.3, 4 de 4.
- Los metros de cada lección están juntos en `TUT_T` (antes, repartidos por el código): frenar en la horquilla 1, freno de mano en la 2 y reintento en la 3. Si se cambia el trazado de Kakia hay que volver a medirlos.
- La lección 4 dura hasta 14 s para que no se acabe antes de la curva a quien va despacio.
- **Falta** que lo pruebe una persona que no conozca el juego.
- `carga` se corre con el juego completo, no con la ligera: ésta conserva el Rally2 como primer carro y la prueba falla ahí.

### Auditoría de lanzamiento de la 30.12-P (30 de diciembre)

Sobre el archivo exacto para itch.io (con voces, sha256 `88473490ebaed998…`), sin modificarlo. Programas en `tools/auditoria/`.

- El archivo es la DEV más las voces: sólo cambian 3 líneas. De la O a la P sólo cambia el tutorial. Sin claves privadas, correos ni marcas reales.
- `todos.js`: 24 de 24 tramos llegan a la meta y los 16 carros cargan modelo y motor, sin errores.
- `guardados.js` y `actualizar`: viniendo de la 28.12-C, 27.12-C y 26.12-C se conservan carro (los 11 o 12), ajustes, idioma y nombre; de la 28.12-C, también medallas, récords y campeonato a medias.
- `itch.js`: jugador nuevo, táctil, dentro de un iframe de otro dominio: tutorial, meta y otro tramo. Igual con la red caída, con error 500, colgada y con el guardado prohibido.
- Pruebas de modos sobre ese archivo, en verde: campeonato, Rally de 5, ligas, retos, clip, rival estrella, personalizar, carpa, menús y notas. La del campeonato se quedó sin tiempo con la máquina llena y pasó sola.
- **Detalles sin arreglar:** «Repetir tramo» sale cortado en la meta con 667 px de ancho o menos; con el guardado bloqueado, Jugar no ofrece el tutorial.
- **No comprobado:** Safari real en iPhone con esta versión, la página de itch.io (pide verificación humana) y los términos de Google para las voces: la sección 5(e) de los términos de sus APIs deja la duda.

## App para jugar sin internet en iPhone y iPad (30 de diciembre, publicada)

El autor la pidió para un vuelo. Un `.html` suelto no se abre como juego en el iPhone y la página privada necesita internet, así que se usa la PWA.

- Se arma con `node tools/pwa/construir.js <carpeta> <juego.html>`. Está hecha con el archivo de itch.io (30.12-P con voces). **El autor pidió ponerle las voces nuevas** aunque la carpeta sea pública; fuera de ahí, `index.html` y la DEV siguen sin ellas.
- Aviso nuevo en pantalla: «Guardando el juego…» y «✓ Guardado: ya se puede jugar sin internet», que mira la copia de verdad. Si algo borra la copia, se vuelve a guardar al abrir con internet.
- Lugar: carpeta `born-to-rally/` en la rama `main` de este repositorio (`emiliosretama-beep.github.io/Rally/born-to-rally/`), junto a Business AI y sin tocarla. Autorizado por el autor; en `main` sólo se toca esa carpeta. El `sw.js` de Business AI borra las copias ajenas cuando se actualiza; por eso lo de volver a guardar.
- Probado en Chromium (`tools/auditoria/avion.js`): tres tramos sin red, cerrar y abrir, copia borrada. **Falta** en iPhone y iPad de verdad.
- **Sale con todo ganado** (48 oros, 4 copas, 8 rivales y sus 89 premios), a petición del autor: `TODO=1 node tools/pwa/construir.js …`. Vale para cualquiera que abra ese enlace. **Para Google Play hay que construirla sin `TODO`.**

## 30.12-Q: la repetición del ganador del reto semanal

El autor quiere hacerle un video al ganador del reto, y «que el único video que nos llegue sea el más rápido». Llegan datos de la carrera (27 KB), no un video.

- `ranking/supabase-v11.sql` (**aplicado por el autor y comprobado sólo leyendo** el 30 de diciembre): `rally11_replay` guarda una fila por semana, la de quien va primero; quien lo rebasa la reemplaza. Sólo quedan la semana en curso y la anterior. `rally11_put` comprueba que el tiempo sea el primero de la tabla. `rally11_get` sólo contesta cuando el reto ya terminó (dos horas después).
- En el juego, `Gan`: empaca `S.rec` (canal por canal, diferencias, deflate) y lo manda si el servidor contesta puesto 1 y mejora. Si falla la red queda en `repPend` y se intenta al volver al reto.
- **Para verla:** Reto semanal → «¿Te retaron?» → escribir `GANADOR` → Aceptar. Se abre la del reto anterior con su carro, pintura, rines y apodo, con todas las cámaras y «Grabar clip». No está anunciado en el juego, pero cualquiera que sepa la palabra puede verla.
- Aviso en el reto, en los dos idiomas: si vas primero, se manda tu repetición y podría salir en un video con tu apodo.
- Quien gane con una versión anterior sale con nombre y tiempo, sin repetición.
- Pruebas: `test/sql-v11.test.sh` y `ganador` (servidor de mentira). En el servidor real responde y está cerrado lo que debe; **falta** que llegue la primera repetición de verdad.

## PRUEBA: Paso del Cóndor (Argentina), 30 de diciembre. No está en el juego

Lo piden varios jugadores. El autor quiso probar sólo este tramo, sin tocar el juego. Vive en `tools/tramos/condor/` y se arma aparte:

`python3 tools/tramos/condor/aplica.py born-to-rally-DEV.html salida.html` (con `completo` al final deja todos los menús y tramos). `node tools/tramos/condor/corre.js salida.html` lo recorre con el piloto automático.

- Referencias: videos de El Cóndor–Copina (sólo mirados). Trazado `EC` en `defs8.js`, 2.66 km: meseta, lomos de granito, arco de roca (inventado, lo pidió el autor), tres puentes colgantes con torres de piedra, cornisa, dos horquillas, salto, balcón y meta entre peñas con la gente arriba.
- Piezas nuevas del motor, que sólo actúan si la ficha las trae: `quebradas` (barrancos con arroyo y puente), `lomos` (domos de piedra; la gente va en sus vértices), `arco`, `granito` (roca en las laderas y piedras al borde), `sierra` (sin árboles, pajonal, plumeros, carpas, llanura abajo y sierras con bruma).
- Medido: 200 a 394 mil triángulos por cuadro en Media (Portugal, 323 a 390; Elatos, 373 a 419) y carga en 1.3 s. El piloto lo termina en 121 a 141 s sin salirse, de ida y de regreso. Chocando a fondo contra puentes, arco y cornisa no atraviesa nada.
- **Falta:** que lo pruebe el autor en el iPhone. Para meterlo al juego: los otros dos tramos del país, premios (54 medallas), rival estrella, tabla en Supabase, fantasmas y campeonato.

### Cóndor 2 (31 de diciembre)
- Referencia: un video a bordo que mandó el autor. Desde aquí sólo se pudieron ver 4 imágenes públicas, no el video completo.
- Puentes con tierra encima (los tablones asoman en las orillas), torres más delgadas, cinta roja, camino más colorado y un poco más angosto, cielo más azul, menos bruma.
- Plumeros más altos que el carro pegados al camino, sobre todo a la entrada de los puentes; más peñas en las laderas.
- Medido: 274-371 mil triángulos por cuadro en Media y 426 mil en el metro 1890 (el punto más pesado, por el público). El bot termina de ida (121-141 s) y de regreso (119-123 s) sin salirse; no se atraviesan puentes, arco ni paredes.
- Falta probarlo en iPhone y tableta.

### Cóndor 3 (31 de diciembre)
- El autor mandó una grabación de 4 minutos de un video a bordo. Se midió el giro del carro cuadro por cuadro (corrigiendo la deriva con el sol) en los 134 s seguidos que trae: de ahí sale el ORDEN de curvas de la primera parte (metros 0 a 1380). Los radios y las distancias son aproximados: la velocidad real no se conoce. La segunda parte (puentes y Copina) es inventada con ese estilo; en el real los puentes también van al final.
- El trazado EC cambió: 2,4 km, una sola horquilla, puentes en 1425, 1735 y 2022.
- Nuevo en la ficha: `talud` (el camino va hundido, alto a cada lado) e `hileras` (público en fila arriba del talud). Sol a 16° casi de frente y cielo azul fuerte.
- Medido: 242-390 mil triángulos por cuadro en Media. El bot termina de ida (107-125 s) y de regreso (105-109 s) sin salirse; día, noche, lluvia e invierno sin errores.
- Falta probarlo en iPhone y tableta.

### Cóndor 4: banderas (31 de diciembre)
- El autor aprobó el Cóndor 3 («Si») y pidió muchas banderas de Argentina en las rocas, iguales a la oficial: tres franjas iguales, 5:8 y Sol de Mayo con disco y rayos (`telaAr` en `plantas.js`; dónde van, en `banderas.js`). Hay en lomos, peñas, torres de los puentes, arco, trapos delante del público, telas extendidas sobre la piedra y en manos de la gente; muchas camisetas celestes y blancas.
- Medido: 271-410 mil triángulos por cuadro en Media. Los cuatro climas sin errores.
- Siguiente: un tramo inspirado en Mina Clavero–Giulio Cesare (lo pidió un jugador). Se ve en las imágenes públicas: camino de arena clara, bolas enormes de granito, monte verde y un puente de fierro. Falta la grabación del video a bordo para sacar el orden de las curvas, y después el tercer tramo.

### Cóndor 5: banderas en su lugar (31 de diciembre)
- La 4 tenía 543 banderas y al autor le pareció demasiado («se ve muy mal tantas y algunas atraviesan piedras»). Ahora son 38: 22 de palo (arco, una en cada punta de los puentes, cima de los lomos con gente, salida y meta), 4 trapos y 12 en mano. No volver a ponerlas al azar ni sobre las peñas o extendidas en la piedra.
- `banderas.js` sólo pone una bandera si la tela queda en el aire (`libre`: terreno, lomos, peñas, plantas, arco, torres y otras banderas). Se revisó una foto de cada una.
- También se quita a la gente que caía dentro de carpas, carros o animales (14 personas).
- Medido: 258-382 mil triángulos por cuadro en Media.

### Argentina 6: Cuesta Giulio, segundo tramo de prueba (31 de diciembre)
- Lo pidió un jugador (Mina Clavero–Giulio Cesare). El nombre «Cuesta Giulio» es provisional. Ficha en `tools/tramos/condor/ficha2.js`, trazado GC en `defs8.js`: 3,0 km, sin horquillas, sin cruces. Es el largo de Argentina.
- El orden de curvas sale de unos 4 minutos de video a bordo grabados por el autor, en siete pedazos (la grabación tiene saltos). Como casi no se ve el sol, la medida tiene deriva: se corrigió suponiendo que el camino no da vueltas completas. Ángulos y distancias son aproximados.
- Suyo: camino de arena clara, bolas de granito, monte bajo pegado al camino, peña que se asoma (metro 1087), vado de concreto con agua (1345), postes de luz, salto (1960), árboles de otoño y casas en la llegada.
- La página de prueba trae los dos tramos (`aplica.py` los mete juntos). `ficha.js` exporta `emite`, que usa `ficha2.js`.
- Medido: 270-397 mil triángulos por cuadro en Media entre los dos. El bot termina los dos de ida y de regreso; en el Giulio, a ritmo 1.4, se abre un poco en 2 o 3 curvas. Los cuatro climas sin errores. 34 banderas en el Giulio, revisadas en foto.
- Falta: probarlos en iPhone y tableta, y el tercer tramo.

## DEV 30.12-R: gravilla negra en el último escalón de calidad (31 de diciembre)
- Error del juego entero, también en la 30.12-Q que está en itch.io. Salió en una grabación del autor en su iPhone («baja ligero 2»): en el último escalón de Baja no hay MSAA, y la gravilla suelta de las curvas cerradas (`W.cut`) y los remiendos (`W.patches`) dependen del alfa a cobertura. Sin MSAA el fondo transparente se pintaba negro.
- Arreglo: `atcOn`/`atcOff` mezclan con transparencia cuando `Post.ns` es 0. Prueba nueva `test/gravilla.test.js` (falla en la 30.12-Q en kakia, elatos, xisto y cwm; pasa en la 30.12-R).
- Pruebas con la 30.12-R: calidad-auto, carga, suelo, tramos-nuevos, no-se-congela, ambiente, orilla y gravilla pasan. `imagen.test.js` falla en una toma del menú a contraluz de corneilles, igual que en la 30.12-Q: queda pendiente. No se corrió la batería completa.
- La estable (`index.html`) sigue en 30.12-Q, sin el arreglo, hasta que el autor lo autorice.

### Argentina 7 (prueba), según la misma grabación
- iPhone en modo de ahorro de batería y grabando pantalla: el arranque del Giulio iba a 21-28 FPS en Media; ya en Baja, los dos tramos van casi siempre a 28-31 (en ese modo el tope es 30).
- Menos público en los primeros 850 m del Giulio. Los cerros lejanos ya no se ven con la punta cortada. Oro más difícil en los dos tramos (sacó oro chocando).

### Argentina 8: Vado del Tala, tercer tramo de prueba (31 de diciembre)
- El corto de Argentina: 1,4 km, tres cruces del río por el agua (metros 270, 772 y 1154), un salto (600), una horquilla y el campamento de la afición antes de la meta. Ficha en `ficha3.js`, trazado VT en `defs8.js`. Nombre provisional. Sin video a bordo: las curvas son inventadas; el ambiente sale de imágenes públicas del valle de Calamuchita.
- Quebrada tipo 2 (río) junto con el `vado` del juego; salpicadura más alta y blanca en estos tramos.
- Salió en una grabación del autor en cabina: al salirse, la vista quedaba tapada dentro de la roca. Las piedras del corte (borde 9) sólo tenían choque por el lado del camino; ahora también por atrás. Los matorrales y plumeros se aplastan cuando la cámara les pasa encima. Medido con `pruebas/tapado.js` en el Giulio, metros 850-1150: de 6 vistas tapadas a 0 en 180 salidas. En los tramos completos quedan paredes en sombra vistas de frente, con el carro afuera.
- Medido: 302-411 mil triángulos por cuadro en Media en el Tala. El bot termina los tres de ida y de regreso. Cuatro climas sin errores. 11 banderas.
- Pruebas de estos tramos en `tools/tramos/condor/pruebas/` (variable `T` = tala, condor o giulio).
- Falta para meterlos al juego: que el autor los pruebe y apruebe, medallas y premios, rival estrella, tablas del récord (SQL), fantasmas y campeonato.

## DEV 31.12-A: Argentina en el juego (31 de diciembre)
- El autor aprobó los tres tramos y decidió su alcance: **sólo cuentan para ganar medallas** (cambió el 1 de enero: ver 01.01-A). No tienen rival estrella, premios nuevos, tabla mundial, SQL, reto semanal ni campeonato. Piensa meter Chile después de la misma forma (no empezarlo sin que lo pida).
- 27 tramos en 9 países; Vado del Tala (TC25, corto), Paso del Cóndor (TC26, medio) y Cuesta Giulio (TC27, largo). Argentina va al final de `PAISES` para no mover los números de los demás. 54 medallas; los premios que se ganan con 48 o menos no cambiaron.
- `sinRecord:true` en la ficha apaga todo lo de récord mundial: `hasBoard(i)` lo lee, la meta no manda nada ni muestra puesto y la pestaña del país no sale en Récords. Un país nuevo sólo necesita su fila en `PAISES` y esa marca en sus fichas.
- Se generó con `python3 tools/tramos/condor/aplica.py <DEV 30.12-R> <salida> juego`.
- Los códigos de reto entre amigos guardan el tramo en 5 bits: caben 32. Hoy se usan 28; con tres de Chile serían 31.
- Comprobado: los 24 tramos de antes salen idénticos (trazado, objetos, choques, público y tiempos de los rivales) y Argentina, igual a la página que aprobó el autor. Prueba nueva: `test/argentina.test.js`.
- La estable no se tocó.

## DEV 31.12-B: la repetición se trababa en Argentina (31 de diciembre)
- Salió en una captura del autor: `The provided value is non-finite · lejos < repOido`. Las barreras de Argentina son tipos nuevos (8, piedras del borde; 9, roca del corte) y `REP_MURO`, la tabla de alturas de las cámaras de tele, sólo llegaba al 7: esas cámaras quedaban sin altura (NaN), el cuadro no se dibujaba y fallaba el sonido. Pasaba hasta con una carrera limpia. **Un tipo de barrera nuevo necesita su valor en `BOFF` y en `REP_MURO`.**
- `repeticion.test.js` no corría ningún tramo de Argentina y su cuenta de «fuera del cuadro» no veía los NaN. Ahora corre los tres y exige que toda cámara tenga un lugar válido.
- Cámara al caer a un barranco (`caido`, `camCae`): el terreno tapaba el carro. Si el carro está más de 1.3 m por debajo del camino, la cámara de atrás sube hasta verlo, en carrera y en la repetición; las de tele se cambian a esa vista mientras dura la caída. Caídas medidas junto a los puentes del Cóndor: carro a la vista de 33, 62 y 74 % a 87, 95 y 97 %. Con una carrera limpia, la cámara es idéntica cuadro por cuadro en los 27 tramos.
- La toma del helicóptero sube hasta 8 m si una loma le tapa el carro (en el Vado del Tala lo perdía 0.9 s). `vivo.test.js` ya recorre también los tres tramos de Argentina; antes sólo los 24 de siempre.
- Desde aquí la DEV se edita directamente; `aplica.py` sólo sirve para rehacer la 31.12-A.

## DEV 31.12-C: puente colgante en el Vado del Tala (1 de enero)
- Lo pidió el autor: «un puente en el primer tramo de Argentina», «como los de Argentina». Es el mismo puente colgante del Cóndor (torres de piedra, cables, tablones) sobre el río ancho, en el metro 1265, entre el tercer vado y el campamento. **Un puente de hierro que probé antes lo descartó: no volver a proponerlo.**
- Trazado VT: sección nueva `#puente` con una recta de 84 m; el tramo pasa de 1,40 a 1,49 km. Siguen los tres vados y el salto. Oro de 59,5 a 62 s.
- Quebrada tipo 3 (`rio3`): puente con el río ancho abajo. Tipo 1, losa con agua; tipo 2, río a ras del camino; sin tipo, barranco con arroyo.
- Debajo de los puentes de Argentina (también los tres del Cóndor) el terreno dibujado seguía al camino y se veía una pared de tierra; ahora queda el hueco (`hueco` en `buildWorld`). La física no cambió.
- Comprobado: los otros 26 tramos salen idénticos (carreras y cámara), ida y regreso con el piloto automático, cuatro climas, 10 banderas, 306-316 mil triángulos en Media junto al puente.

## DEV 31.12-D: todos los puentes con hueco por abajo (1 de enero)
- Lo pidió el autor. Hay 12 puentes: cuatro colgantes en Argentina (ya abiertos en la 31.12-C) y ocho de piedra en Mäntymäki, Kalldal, Corneilles, Xisto, Cerdeiro, Elatos, Vallserena y Terra Blanca. En los ocho, el arco era un semicírculo negro pintado sobre una pared; en Kalldal lo tapaba el banco de nieve.
- `tools/tramos/puente_arco.js` (copia de la pieza que va en `cdBuild`): arco abierto con caras de sillares, dovelas y bóveda. El arcén de encima va en una tira aparte (`arP`) con su textura de siempre; el terreno dibujado baja al cauce (`hueco`), y el pretil y la nieve ya no llegan al suelo por delante.
- Sólo dibujo: `H`, los choques y las carreras no cambiaron (27 tramos idénticos). Desde el camino se ve igual.
- Prueba nueva: `test/puentes.test.js`, un rayo por el cauce de cada puente contra las mallas fijas. En la 31.12-B daba tapados los 11 que había.

## DEV 31.12-E: revisión completa (1 de enero)
- Batería completa sobre la 31.12-D (rally 596, progresión 214, etapas 1-3, menús, garaje, medallas, campeonato, retos, ligas, controles, sonido, repeticiones) sin fallos reales. `calidad-auto` mide tiempos: con la máquina cargada puede fallar; sola pasa. 104 vistas lejos de los puentes salen iguales a las de la 31.12-B.
- Corregido: en el paisaje Natural, el menú de Col des Corneilles quedaba a contraluz (venía de antes de la 30.12-Q). Ahora el sol entra por el mismo lado que en Cálido.
- `imagen.test.js`: el cielo de Argentina tiene su propio límite, porque su azul es más fuerte a propósito.

## DEV 01.01-A: récord mundial de Argentina (1 de enero)
- El autor cambió de idea sobre «sólo medallas»: Vado del Tala, Paso del Cóndor y Cuesta Giulio ya tienen tabla mundial. Siguen sin rival estrella, reto semanal ni campeonato.
- `ranking/supabase-v12.sql`: 96 filas (3 tramos x 16 carros x seco y mojado) y `rally12_on()`. No cambia nada de lo que había (`test/sql-v12.test.sh`, en un PostgreSQL local). **Aplicado el 1 de enero** con el conector de Supabase, a petición del autor, y comprobado: 96 filas idénticas al archivo; las 868 tablas y las funciones de antes, sin cambios. Se puede aplicar antes o después de publicar el juego: sin él no se manda nada de Argentina y la meta dice «abre pronto».
- En el juego: la marca del tramo es `sql12` (antes `sinRecord`, que sigue sirviendo para un tramo sin tabla); `LB.abierta(tramo)` pregunta `rally10_on` o `rally12_on` una vez. Si da 404 vuelve a preguntar en la siguiente carrera.
- **Desde que se aplique el SQL, no cambiar el trazado de esos tres tramos**: los límites y los puntos de control salen de la 31.12-E. Si hace falta, tabla nueva, como `portugal2`.
- Tiempos: nueve banderas y el Rally en dos filas de cinco, también en vertical; los nombres largos parten en dos renglones; en 320 px los filtros ya no tapan el título.

## DEV 02.01-A: fotos de Argentina y Grecia en «Elige un país» (1 de enero, noche)
- `PAIS_FOTO` (en `thumb-data`): foto vertical propia para la tarjeta de un país; los demás usan la de su tramo largo. Argentina: puente del Cóndor, toma elegida por el autor (metro 1808, 12 m a un lado, 7 de alto). Grecia: templo de Petrovouni. Originales en `tools/tramos/fotos/`. También cambiaron las miniaturas del Paso del Cóndor y de Petrovouni. Montecarlo se queda como estaba (lo pidió).
- App instalable del autor (carpeta `born-to-rally/` de `main`, `TODO=1`): actualizada de la 30.12-P a la 02.01-A, a petición suya; 54 oros y todos los premios. Probada sin red con `tools/auditoria/avion.js`.
