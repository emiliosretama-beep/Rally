# Born to Rally

Juego de rally contra el crono en 3D que se juega en el navegador. Todo está en un solo
archivo, `index.html`: WebGL 2, Web Audio y voz del copiloto grabada (con la síntesis de voz del
sistema de respaldo), sin librerías ni recursos externos: hasta las fuentes van dentro del archivo, así funciona sin internet.

- **11 tramos**, cada uno con el nombre del país que lo inspiró: **Finlandia 2** (grava), **Suecia 2** (nieve), **Alemania** (asfalto), **Grecia** (grava rota de montaña), **Reino Unido** (grava rápida con muchos saltos),
  **España 2** (asfalto) y los de siempre del campeonato: **Montecarlo**, **Suecia**, **Portugal**, **Finlandia** y **España**. Los nombres anteriores están en `docs/DEV-UNIDO.md`.
  Cada uno se puede correr **de ida o de regreso**. El campeonato visita seis países: Suecia, Finlandia y España con sus dos tramos, y Montecarlo, Portugal y Grecia con el suyo de ida y de regreso.
- **Condiciones**: 4 estaciones, día o noche, seco o lluvia/nieve. Cada combinación cambia
  el agarre y el aspecto del tramo.
- **11 coches en 5 categorías** (Rally 1, 2, 3, 4 y Rally Legend), con cabina propia, y libreas que se ganan jugando.
- **Modos**: **Campeonato** (12 carreras en 6 países, con rivales y puntos) y **Juego libre**: tramo único o un rally de
  5 tramos hecho a tu gusto.
- Copiloto con notas de ritmo en pantalla y por voz, coche fantasma, daños, medallas.
- Voz grabada del copiloto: George (británico) en inglés y un copiloto sereno de España en español.
  En Opciones → Voz se puede volver a la voz del sistema. Cómo se hicieron: `tools/voces/README.md`.

## Cómo jugar

Abre `index.html` en Chrome, Edge, Firefox o Safari recientes (hace falta WebGL 2).

| Acción | Teclado | Mando | Táctil |
|---|---|---|---|
| Girar | ← → / A D | Stick izquierdo o cruceta | Flechas abajo a la izquierda |
| Acelerar / frenar | ↑ / ↓, W / S | RT / LT (analógicos) | Gas / Freno |
| Freno de mano | Espacio | A o X | Freno de mano |
| Bajar / subir marcha (cambio manual) | Q / E | LB / RB | − / + |
| Volver a la pista (+5 s) | R | View | Botón que aparece al quedarte atascado |
| Cambiar cámara | C | Y | Icono de cámara |
| Pausa | P / Esc | Menu | Icono de pausa |
| Pantalla completa | F | — | Botón en la pantalla de inicio |
| En meta: repetir / siguiente / menú | R / N / Esc | A, B | Botones |

En los menús se navega con las flechas o la cruceta; Enter o A acepta y Esc o B vuelve atrás.

## Versiones

- `index.html`: la **estable**. Desde el 26 de diciembre de 2026 es la **26.12-B** (detalles en `docs/DEV-UNIDO.md`).
- `born-to-rally-DEV.html`: donde se trabaja; se pasa copiándola encima de `index.html` con permiso de Emilio. Hoy lleva además la suspensión que cuelga en los saltos (26.12-C).
- `respaldos/born-to-rally-ESTABLE-2026-12-24.html`: la estable anterior (la de noviembre también está ahí). Para volver a ella, cópiala encima de `index.html`.
- **Clasificación online de los 11 carros**: tablas nuevas, desde cero (`ranking/supabase-v5.sql`, pasos en `ranking/README.md`). Mientras no se
  apliquen en Supabase, el juego avisa y no manda nada. La estable de antes de este cambio, con la clasificación en pausa, es la del commit `7f4648c`.
- Los récords de tiempo empiezan de cero por el ritmo nuevo; medallas, ajustes y campeonato de quien ya jugaba se conservan (`node test/actualizar.test.js`).

## Novedades de esta versión

**Notas del copiloto a tiempo (diciembre de 2026)**
- Cada nota se planifica por tiempo (`paceNotes`): cuenta lo que dura la frase, la frenada y las notas que vienen detrás. Si el
  copiloto va justo, acorta la frase y no dice la distancia. Se ajusta con `NOTE_REACT` (segundos de margen).
- La ficha amarilla pasa a la siguiente nota al entrar en la curva, si ya toca prepararse (`noteShow`, `NOTE_SHOW`).
- Arreglo en Safari de Mac: las fotos de los tramos, los dibujos y las barras de los coches salían vacíos (`node test/botones.test.js`).
- La cámara del menú y del podio se aparta de muros y vallas para no tapar el coche (`camFree`, `node test/camara-menu.test.js`).
- Prueba: `node test/medir-notas.js` y `node test/medir-notas.js born-to-rally-DEV.html en`.

**Progresión (diciembre de 2026)**
- **Cuatro dificultades en el campeonato** (Debutante, Amateur, Profesional y Leyenda). Sólo cambia el ritmo de los rivales (`DIF`);
  Leyenda es el de siempre. Un campeonato empezado antes sigue en Leyenda.
- **Las medallas cuentan**: 22 (11 tramos, ida y regreso; vale la mejor con cualquier coche y clima). Los récords que ya estaban
  guardados se cuentan solos la primera vez.
- **10 decoraciones de premio** (`LIVERIES` con `need`): 6 por medallas y 4 por ganar el campeonato en cada dificultad. Sólo son color.
- **Pantalla Piloto**: medallas, copas y premios. Se entra por la placa `7/22` de la pantalla de inicio.
- Si cambian la física, un tramo o un coche: `node test/ref-medallas.js` comprueba la tabla `PRG_REF`, con la que se cuentan los récords viejos.
- Diseño en `docs/DISENO-PROGRESION.md`. Prueba: `node test/progresion.test.js`.

**Tramo guiado, asistencia y clasificación justa (diciembre de 2026)**
- **Aprende a correr**: cinco avisos en Bosque de pinos con cámara lenta, y textos distintos para táctil, teclado y mando. Se ofrece
  una vez a quien no tiene récords, se repite desde Controles y se puede saltar siempre. No guarda tiempos ni cambia ajustes.
- **Daño entre tramos y asistencia** (sólo campeonato): el daño pasa al tramo siguiente, con tope. Al cambiar de país hay 30 minutos
  para reparar: cada 10 % cuesta 5 min en el motor, 4 en la dirección y 2 en la trasera (`SV_COST`, `SV_CAP`).
- **Clasificación por tramo, coche y seco/mojado**. Necesita `ranking/supabase-v3.sql` (pasos en `ranking/README.md`); mientras no
  esté aplicado, el juego usa la clasificación anterior.
- Arreglo: chocar ya no vuelve más fáciles las medallas ni más lentos a los rivales.
- Diseño en `docs/DISENO-ETAPAS.md`. Pruebas: `node test/etapa1.test.js`, `etapa2` y `etapa3`; la batería completa con
  `GAME=born-to-rally-DEV.html node test/rally.test.js`; y `node test/ref-tiempos.js`, que debe dar lo mismo que `test/ref-base.json`.

**Menú nuevo, Juego libre, campeonato de 10 tramos y tramos de ida y regreso (DEV)**
- **Menú principal** en este orden: 1. Campeonato, 2. Juego libre, 3. Controles, 4. Clasificación (y 5. Opciones, que sigue
  ahí). Los números se recolocan solos si la clasificación online no está disponible.
- **Juego libre**: primero eliges **Tramo único** o **Crear rally (5 tramos)**. Para cada tramo (uno, o los cinco uno por uno):
  el tramo y, en la pantalla de condiciones, el sentido (ida o regreso), la estación, día o noche y seco o lluvia. Después el
  coche y un **resumen** con todo antes de salir. *Atrás* (botón, Esc o B del mando) funciona en todas las pantallas; en el
  rally vuelve al tramo anterior con lo que tenía elegido.
  - Si en el rally dejas lo que propone (TC1 a TC5, de ida y con las mismas condiciones) es el **Rally clásico** de siempre:
    sigue yendo a su tabla online. Un rally a tu gusto guarda su récord en el aparato.
- **Campeonato de 10 tramos**: 5 países con 2 tramos cada uno, con los 11 tramos que ya había (no se inventó ninguno; Dunas
  rojas queda fuera): Montecarlo (Col des Lacets de noche y Puerto de montaña), Suecia (Tallsjön y Valle helado), Portugal
  (Serra das Fragas y Bosque de pinos), Finlandia (Harjuvaara y Colinas del norte) y España (Vallserena y Riudecanyes).
  Misma lógica de siempre: puntos en cada tramo (25-18-15…), tiempos de los rivales y progreso guardado. Un campeonato a
  medias de la versión de 5 tramos no se puede continuar (el calendario cambió): empieza uno nuevo.
- **Tramos de ida y regreso**: cada tramo se puede correr en los dos sentidos, en tramo único y en cada tramo del rally.
  El escenario es el mismo; se invierten el trazado, las curvas, los saltos, las placas de hielo y nieve, las notas del
  copiloto, las barreras y las señales de curva. La salida del regreso está donde la ida tenía el STOP y la meta y el STOP
  van donde caben sin tocar casas, muros ni agua (en Vallserena y Portugal el STOP queda en la plaza del pueblo). El
  regreso mide casi lo mismo que la ida (unos 40 m menos; Montecarlo 0,3 km menos, porque el pueblo y los muros no dejan
  sitio para la meta antes). Tiene sus propios récords, medallas y fantasma, y no va a la clasificación online.
  El campeonato sigue de ida (está listo para usar el regreso, ver `CAMPEONATO.md`).
- Arreglo: tras la meta, el piloto automático que lleva el coche hasta el STOP frena para las curvas (sólo hacía falta en
  el regreso: en la ida, tras la meta siempre hay recta).
- **Clasificación online de los tramos del campeonato**: TC7 Col des Lacets, TC8 Tallsjön, TC9 Serra das Fragas, TC10
  Harjuvaara y TC11 Vallserena ya tienen su tabla (12 pestañas; en vertical, en dos filas). Sus tiempos se envían desde el
  juego libre y desde el campeonato. **Hay que ejecutar el SQL nuevo en Supabase** (ver `ranking/README.md`); hasta
  entonces esos tramos no enseñan el puesto en la tarjeta de meta.
- **Campeonato de ida y vuelta**: cada país corre su tramo propio de ida y después de regreso: Col des Lacets (ida de
  noche, regreso de día), Tallsjön, Serra das Fragas, Harjuvaara y Vallserena, 10 tramos. El calendario y las tarjetas
  dicen "(regreso)". Un campeonato a medias de la versión anterior no se puede continuar: empieza uno nuevo.
- Los tramos de siempre (TC1-TC6) siguen en el juego libre, con su clasificación y el Rally clásico; sólo salen del campeonato.
- **El juego se abre en inglés** (antes, en el idioma del aparato). A quien lo tenía guardado en español se le pasa a inglés
  una sola vez; si después elige *Español* en Opciones, el juego lo recuerda.
- **Fuentes dentro del juego**: Saira Condensed y Kalam (licencia SIL OFL) van en `index.html` en vez de cargarse de Google
  Fonts. La tipografía se ve igual en cualquier sitio, también en visores sin internet (en la vista previa de la app de
  Claude salía una fuente de reserva más ancha). El archivo pasa de unos 500 KB a unos 700 KB.

**Arreglos: selector de tramos y noches (DEV)**
- Cambiar de tramo o de estación rápido en el menú ya no traba el juego ni deja la pantalla negra: el fondo 3D se construye
  una sola vez, 0,2 s después del último toque (antes, una vez por toque: 10 toques eran 12 s de bloqueo), y el mundo viejo
  se libera antes de construir el nuevo (antes convivían un momento y el iPhone/iPad se quedaba sin memoria gráfica).
- Serra das Fragas y Harjuvaara de noche se colgaban al cargar (les faltaba su cielo nocturno): ya tienen el suyo, y cualquier
  tramo sin cielo propio usa uno por defecto.
- Revisado: los 11 tramos se juegan en sus 140 condiciones (estación × día/noche × seco/lluvia) con el piloto automático,
  hasta la meta y sin errores. La batería carga y dibuja las 140 en cada pasada.

**Interfaz con estilo de rally en todo el juego (DEV)**
- Un solo lenguaje visual (el de los menús): negro, amarillo y rojo, cortes en ángulo, franjas y letra condensada.
- **Controles táctiles nuevos**: dirección con placas en forma de señal de curva y chevrones dobles (se pintan de amarillo al
  tocarlas), **pedales** de gas (borde amarillo) y freno (borde rojo) con estrías de goma que se hunden al pisarlos, y el
  freno de mano con su palanca. Siguen midiendo 44 px o más y funcionan a la vez con varios dedos.
- **HUD** negro en lugar de azul marino: pausa y cámara con esquina cortada, el reloj con raya roja, el minimapa y los
  parciales a juego. *Volver a la pista* es una placa amarilla con franjas.
- **Botones secundarios** (pausa, meta, campeonato) en ángulo con raya roja y flecha; al elegirlos, en amarillo. Las tarjetas
  de pausa y meta ya no tienen esquinas redondeadas (una regla de base mandaba sobre la de rally) y las medallas son placas.

**Todos los tramos en el modo libre (DEV)**
- El modo libre tiene ahora los **11 tramos**: los 6 de siempre (TC1-TC6) y los del campeonato en el orden del calendario,
  TC7 Col des Lacets, TC8 Tallsjön, TC9 Serra das Fragas, TC10 Harjuvaara y TC11 Vallserena, con sus medallas, su mejor
  tiempo y su fantasma. Montecarlo y Suecia siguen siendo sólo de invierno.
- Los del campeonato todavía no tenían tabla en la clasificación online (ya la tienen: ver la versión siguiente).
- Con tantos tramos, la lista se desplaza dentro de su hueco y el botón *Siguiente* queda siempre a la vista.

**Dirección tocada, más suave y con aviso (DEV)**
- Antes, con cualquier golpe de lado el coche ya tiraba hacia ese lado (con un 10 % de daño se iba 0,75 m en 2 s) y no se
  sabía por qué. Ahora con un golpe leve va recto; sólo cuando un lado tiene más de un 20 % de daño que el otro el coche
  tira hacia el lado dañado (como una rueda torcida), cada vez más. Con los daños apagados en Opciones no pasa nunca.
- **Aviso de daño** en todos los modos: un panel con franjas de peligro, el coche visto desde arriba con la zona tocada
  parpadeando, un pitido y el texto grande, durante 3,6 s (si llegan dos, salen uno detrás de otro): *Dirección tocada* (tira
  a la derecha o a la izquierda), *Motor tocado* (frente al 25 %: pierde potencia), *Motor muy tocado* (al 50 %: echa humo y
  falla) y *Trasera tocada* (al 30 %). Antes sólo existía el de la dirección, y en el modo libre casi todos los golpes son de
  frente contra árboles, por eso sólo salía en el campeonato.

**Podio en el campeonato (DEV)**
- Al terminar cada país sale el **podio** antes de la tarjeta de meta: la cámara se pone delante de tu coche y abajo aparece
  tu puesto (con copa de oro, plata o bronce si quedas entre los 3) y la tabla de los 3 primeros con su bandera, piloto,
  copiloto, tiempo (o la diferencia con el primero) y puntos. Si no estás entre los 3, tu fila sale debajo.
- Al acabar el campeonato sale un segundo podio con la **clasificación final** (tiempo total y puntos) y "¡Campeón!" si ganas.
- *Continuar* (o Enter, N, Esc, A o B del mando) pasa a la tarjeta de siempre. Los rivales tienen ahora copiloto (inventado).
- El coche se ve entero en el podio aunque conduzcas con la cámara de cabina o la de capó (antes sólo salían la cabina o nada).

**Finlandia: Harjuvaara (DEV, campeonato)** — con ella el campeonato tiene sus 5 países hechos a mano
- Cuarto país de la fase 3 (2 km, en verano), con el carácter de los tramos de Jämsä de Dirt Rally 2.0: **grava muy rápida
  y estrecha** (el piloto automático va a 122 km/h de media, el tramo más rápido del juego), rasantes ciegas y **3 saltos**
  (el grande, en los campos, con público).
- Bosque de pinos y abedules, la **orilla de un lago de verdad** (con agua; si acabas dentro, vuelves a la carretera con +5 s),
  una **granja roja** en un cruce cerrado a la derecha y **campos con pacas de silo** blancas y verdes.
- Oro con el Rally 2: 1:01.

**Portugal: Serra das Fragas (DEV, campeonato)**
- Tercer país de la fase 3 (2 km, en primavera). Dirt Rally 2.0 no tiene rally en Portugal (sólo el rallycross de Montalegre),
  así que se inspira en el **Rally de Portugal real** con el manejo en grava de Dirt Rally.
- **Grava suelta fuera de la trazada**: el centro está limpio y agarra; hacia el borde hay piedra suelta y se pierde hasta un 20 %
  de agarre. Piedras arrastradas al cortar las curvas lentas y mucho polvo.
- Sale de una **aldea de granito** (casas de piedra gris y encaladas con tejas naranjas), sube entre **eucaliptos** con una
  horquilla, cruza la cima entre tojo amarillo, bolos de granito y **molinos de viento** (las palas giran) y llega al
  **salto grande** (el copiloto avisa *¡Salto grande!*: más de un segundo en el aire) con la ladera llena de público.
  Baja rápido entre pinos con otra horquilla y acaba entre **muros de granito**, sin biondas.
- Oro con el Rally 2: 1:13,5.

**Suecia: Tallsjön (DEV, campeonato)**
- Segundo país de la fase 3 (2 km, sólo en invierno), con el carácter de los tramos de Värmland de Dirt Rally 2.0: **nieve
  compacta y muy rápida** (unos 100 km/h de media), bosque cerrado de pinos nevados y abedules sin hojas, sol muy bajo y dorado.
- **Carretera angosta** (5,8 m, la más estrecha del juego): hay poco margen entre los bancos y cuesta más trazar limpio.
- **Bancos de nieve** a los dos lados, de más de un metro: el coche se puede apoyar en ellos para sostener una curva; la nieve lo
  endereza y lo devuelve a la carretera sin rebote ni daño (sólo un golpe fortísimo cuenta como golpe).
- Una **granja de madera roja** (casas con esquinas blancas y tejados nevados) en un cruce en ángulo recto, **dos saltos**
  con público y el **cruce de un lago helado** (bancos más bajos, pinos pequeños marcando el camino y algo de hielo bajo la nieve).
- Oro con el Rally 2: 1:12.

**Montecarlo: Col des Lacets (DEV, campeonato)**
- Primer país construido de la fase 3 (2,1 km, sólo en invierno, de noche en el campeonato). Trazado propio con el carácter
  del Col de Turini: salida en un pueblo de piedra de los Alpes Marítimos (tejados con nieve), **seis horquillas**
  (cinco encadenadas en la subida por la ladera), pretiles de piedra sobre el barranco, un desfiladero en sombra con
  peñascos de caliza, el col nevado con mucho público y una bajada rápida entre abetos.
- **Placas de hielo**: cinco, en la sombra del desfiladero, en el col y antes de la horquilla de la bajada. Sobre el hielo el
  coche agarra la mitad (frenada, tracción y de lado). Se ven brillar sobre el asfalto (de noche, con los faros) y el
  copiloto las avisa: «¡Ojo! Izquierda 2 con hielo». El piloto automático levanta el pie antes, así que las medallas las tienen
  en cuenta.
- **Superficie mezclada, como el Montecarlo de Dirt Rally 2.0**: en el mismo tramo hay asfalto seco, **asfalto mojado** por el agua
  de la nieve (agarra un 12 % menos), **placas de nieve** con roderas (un 30 % menos; el copiloto canta «con nieve») y el hielo.
- Postes de nieve rojos y blancos en los arcenes, paneles de flechas rojas por fuera de las horquillas y las curvas lentas,
  pretiles y muros de piedra gris, nieve apartada en los arcenes, rocas con nieve, montañas nevadas al fondo y la bandera de
  Mónaco en el control STOP. Oro con el Rally 2: 1:36.

**Modo Campeonato (DEV, fase 2)**
- Nuevo botón *Campeonato* en el menú: 5 países en el orden del calendario real (Montecarlo → Suecia →
  Portugal → Finlandia → España), un tramo cada uno con condiciones fijas, sin repetir.
- 9 rivales inventados con su ritmo y su superficie favorita (a veces se equivocan). Sus tiempos salen del
  mismo cálculo que las medallas, con el coche elegido: con un tiempo de oro se pelea el primer puesto.
- Puntos 25-18-15-12-10-8-6-4-2-1 por país, clasificación general y campeón al final.
- Se guarda al terminar cada país: puedes salir (*Guardar y salir*) y seguir otro día. Si abandonas a
  mitad de un tramo, al volver se corre otra vez ese país.
- Las condiciones de cada país no tocan las que tienes elegidas en el modo libre.
- Los 5 países son definitivos: Montecarlo (Col des Lacets), Suecia (Tallsjön), Portugal (Serra das Fragas), Finlandia
  (Harjuvaara) y España (Vallserena).
- Los tramos del campeonato no tienen tabla en la clasificación online, así que sus tiempos no se envían.
- Arreglo: el botón *Rally completo* del menú no hacía nada desde que se unió Costa Daurada. Las pruebas
  automáticas ahora tocan los botones del menú de verdad.

**Un solo motor: Born to Rally + Costa Daurada (DEV)**
- El juego incluye ahora todo lo de *Born to Rally: Costa Daurada*: tramos hechos a mano con perfil de
  alturas, pueblos, muros, viñas, olivos, el pantano, la riera con su puente y colisiones con todo lo sólido.
- **TC6 Riudecanyes** (asfalto, 2,1 km) se suma al modo libre. **Vallserena** queda reservado para el
  campeonato (España), que llega en la siguiente fase.
- **Física nueva en todos los tramos** (la de Costa Daurada): frenada, dirección y freno de mano más
  realistas, Rally 1 y Rally 2 4x4 y Lino de tracción delantera. Ajustada también para tierra, nieve y arena:
  allí se frena casi con el mismo agarre con el que se gira y el volante tiene más ángulo a alta velocidad.
  Los récords locales empiezan de cero (`best:v3`) y la clasificación abre la **Temporada 2**
  (ver `ranking/README.md`: hay que ejecutar el SQL nuevo en Supabase).
- El piloto automático levanta el gas al derrapar o al subvirar, como un piloto: las medallas de cada coche
  salen de una conducción coherente en todas las superficies.

**Estabilidad y equilibrio (DEV)**
- Medallas por coche: los tiempos de oro, plata y bronce se calculan con el coche elegido
  (antes siempre con el Rally 2, así que el Rally 1 sacaba oro sobrado y el Lino casi nunca).
- Si el iPhone o el iPad liberan la GPU, el juego ya no se congela: avisa, se recarga solo al
  volver el 3D (con botón *Recargar* si tarda) y conserva ajustes y récords.
- Sólo el mundo del tramo actual vive en la GPU (antes se quedaban los 5 cargados).
- Pruebas automáticas: `node test/rally.test.js` (ver más abajo).


**Contenido**
- Tramo 5, *Colinas del norte*: grava muy rápida entre abedules, con lomas y saltos. Modelo
  nuevo de abedul y aspecto propio en las cuatro estaciones.
- Modo *Rally completo*: los cinco tramos seguidos con el mismo coche y condiciones, sin
  repetir. Clasificación en cada parada, tiempo total, medallas de rally y récord guardado
  por estación, hora, clima y coche.

**Final de tramo como en un rally de verdad**
- 100 m antes de la meta, carteles amarillos con reloj; en la meta lanzada, el rojo con
  reloj y el de cuadros a los dos lados. La carretera sigue 240 m más y el coche rueda solo,
  frenando suave, hasta el **control STOP** 200 m después: cartel rojo de STOP, carpa azul de
  cronometraje (mesa, portátil, silla y banderín) en el lado más llano y dos comisarios con
  chaleco, uno que hace señas para que frenes y otro con la carpeta que se gira hacia el coche.
- Cambia con el tramo: nieve sobre la lona en invierno y en el Valle helado, sacos de arena
  en las patas en el desierto (ya no hay ninguno); de noche la carpa se ilumina por dentro y los carteles
  reflejan. Carpa, postes y comisarios son sólidos.
- La tarjeta de meta sale cuando el coche se ha parado en el STOP (unos 9 s). El tramo
  cronometrado, el decorado y los tiempos no cambian, así que los tiempos de la
  clasificación online siguen siendo comparables.

**Controles**
- Soporte de mando (Xbox, PlayStation y compatibles): dirección y pedales analógicos,
  vibración en golpes y aterrizajes y navegación completa por los menús.
- Cambio manual opcional (Q/E, LB/RB o botones táctiles).
- Navegación con flechas por todos los menús y las tarjetas de pausa y meta, con el foco
  bien visible; atajos en la meta.
- Los controles táctiles sólo aparecen en pantallas táctiles.

**Interfaz de carrera**
- Minimapa que gira con el coche: carretera por delante, parciales, saltos, meta y fantasma.
- Barra de revoluciones que parpadea en el corte de encendido.
- Diferencia en vivo con tu mejor tiempo, cada 40 m.
- Cartel de presentación del tramo durante la cuenta atrás.
- En la meta: tiempos por sector comparados con tu mejor pasada, y velocidad media y máxima.
  La tarjeta usa dos columnas en pantallas apaisadas para que todo quepa.

**Coches rediseñados**
- Carrocerías con forma de verdad (por secciones) en lugar de cajas, pasos de rueda con
  aletas ensanchadas, cristales oscuros con pilares negros, retrovisores y llantas de radios.
- **Rally 1** (estilo WRC actual): muy ancho, alerón alto con soportes de cuello de cisne,
  splitter con aletas, rejillas en capó y aletas, toma de techo y difusor; llantas doradas.
- **Rally 2**: hatchback con aletas ensanchadas, alerón de techo y ala en el portón, barra de
  cuatro faros, faldillas y llantas blancas.
- **Lino 206** (inspirado en el Peugeot 206): compacto y redondeado, capó inclinado, faros
  grandes que suben por la aleta, boca de rejilla ancha, pilotos verticales y alerón pequeño.

**Gráficos**
- Sombras reales del sol: árboles, público, pórticos y coche proyectan sombra sobre la
  carretera (mapa de sombras con filtrado suave que sigue al coche).
- Posprocesado: resplandor en faros, pilotos, sol y relámpagos; viñeta; gradación de color
  según estación, hora y clima; antialiasing MSAA.
- Nubes que se mueven (cielo cubierto con lluvia, despejado en Grecia) y luz del sol
  dispersa en la niebla al mirar hacia él.
- Pintura del coche con brillo y reflejo del cielo; árboles que se mecen con el viento (más
  fuerte con lluvia).
- Opción **Gráficos: Baja / Media / Alta / Ultra** (Media por defecto en móviles, Alta en ordenador).
- Sombras sin dientes ni manchas: filtrado suave propio que se ve igual en cualquier GPU (también
  en tabletas y móviles que no suavizan el mapa de sombras), sombras algo más claras y sin rayas
  sobre el coche.
- En calidad Baja las sombras de árboles y rocas siguen el terreno, tienen borde difuso, salen
  desde el tronco según el sol de cada estación y se aclaran con lluvia o de noche.
- El asfalto en otoño ya no tiene óvalos negros que parecían sombras: ahora son corros de hojas
  mojadas.
- Corregido: las sombras lejanas salían en sitios sin nada (los árboles se proyectaban con la
  posición del coche) y los árboles a media distancia se quedaban sin sombra.

**Sonido**
- Motor nuevo (armónicos de 4 cilindros, saturación y filtro resonante), turbo y válvula de
  descarga, corte al cambiar de marcha, petardeo con llamaradas en el escape, piedras bajo
  las ruedas, viento y chirrido de neumáticos en asfalto.
- Volumen general y volumen de la voz del copiloto; sonidos suaves en los menús.

**Correcciones y rendimiento**
- Los récords ya no se pierden cuando el almacenamiento del navegador se llena: se borran
  los fantasmas más antiguos y se conservan todos los tiempos.
- Mantener pulsada la R ya no suma +5 s en cada repetición de la tecla.
- Menos trabajo por fotograma (partículas y HUD) y resolución dinámica que también vuelve a
  subir cuando el equipo va sobrado.
- La cámara de persecución se abre un poco en los derrapes para que se vea el ángulo del coche.
- Botón y tecla de pantalla completa, icono y metadatos para móvil, menú principal ajustado
  a móviles en horizontal.

## Publicar en itch.io

1. Comprime `index.html` en un zip (el archivo debe quedar en la raíz del zip):
   `zip -j Born_to_Rally_itch.zip index.html`
2. En itch.io: *Kind of project* → **HTML**, sube el zip y marca
   **This file will be played in the browser**.
3. Recomendado en *Embed options*: tamaño 1280 × 720, activar **Mobile friendly** (orientación
   automática o apaisada) y **Fullscreen button**.

Los récords y las opciones se guardan en el `localStorage` del navegador de cada jugador.

## Pruebas automáticas

`node test/rally.test.js` abre el juego en Chromium sin pantalla (Playwright) y comprueba:
arranque sin errores, medallas ordenadas por coche, que el piloto automático termina los
5 tramos con los 3 coches dentro del bronce (cuenta atrás, meta lanzada y tarjeta de meta
incluidas), que sólo hay un mundo en la GPU, una carrera dibujada y la recuperación tras
perder el contexto 3D. Bloquea Supabase, así que no toca la clasificación real. Las capturas
quedan en `test/shots/`.
