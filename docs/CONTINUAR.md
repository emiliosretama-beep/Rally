# Para seguir con Born to Rally en otra sesión (30 de diciembre de 2026)

Léelo antes de tocar nada. El detalle de cada sistema está en `docs/DEV-UNIDO.md`.

## Dónde está todo

- **DEV 02.01-A** (1 de enero, noche; fotos nuevas de Argentina y Grecia en la pantalla de países, no subida a itch.io): Argentina con tres tramos, medallas y **récord mundial** (`ranking/supabase-v12.sql`, ya aplicado), puente colgante en el Vado del Tala, los 12 puentes abiertos por abajo y los arreglos de la gravilla negra y de la repetición. Sólo en la DEV.
- **1 de enero, noche: la 01.01-A (con Argentina) se subió a itch.io** a petición del autor, con `tools/itch/subir.sh` y su clave en los Network secrets del entorno (primera subida directa; canal `html5`, archivo 22405765). El archivo anterior, la 30.12-Q subida a mano (22273292), ya no es la que se juega (quedó como descarga; conviene que la borre). El autor confirmó que la página abre la 01.01-A. Las siguientes subidas reemplazan la del canal. Textos en `docs/ITCH-01.01-A.md`. La estable sigue en la 30.12-Q: pedirle permiso aparte. Desde aquí no cambiar los trazados de Argentina.
- **`ranking/supabase-v10.sql` ya está aplicado** (30 de diciembre) y comprobado sólo con lecturas.
- **DEV 30.12-Q** (repetición del ganador del reto): entregada para itch.io junto con `ranking/supabase-v11.sql`, ya aplicado. **El autor confirmó el 30 de diciembre que la subió a itch.io** (la página no se puede comprobar desde aquí: pide verificación humana). **También es la estable** (`index.html`), autorizada por él, con respaldo de la 30.12-O.
- **DEV 30.12-P** (tutorial en Kakia Petra): entregada para itch.io en lugar de la O, con las dos voces. La reemplazó la Q.
- **30 de diciembre: la DEV 30.12-O pasó a la estable** (`index.html`), autorizada por el autor, con respaldo de la 27.12-D. El archivo para itch.io es el mismo juego con las voces nuevas en español e inglés (`tools/voces/pon_voz.py vo-es.json entrada salida vo-en.json`); lo sube el autor. Textos en `docs/ITCH-30.12-O.md`. Falta que confirme que ya está arriba.
- **Rama de trabajo:** `claude/born-to-rally-jolt-dev`. Última entrega: versión **30.12-Q**, en la DEV, en la estable y en itch.io (menús por país, Portugal con tres tramos y más detalle en todos); la 28.12-C (ligas, carros comprimidos y arreglo de lo borroso) se entregó para itch.io; la de itch.io es la misma con las voces nuevas (`VERSION` en el juego; se ve al final de Opciones y junto a los FPS).
- **`born-to-rally-DEV.html`** es la fuente y se edita directamente (17.0 MB, un solo HTML con WebGL2 y sin librerías). Los datos van en pedazos: ver `tools/carga/partir.py`.
- **`index.html`** en esta rama es la **estable**: la 27.12-C. La anterior está en `respaldos/born-to-rally-ESTABLE-27.12-B.html`.
- La rama `main` sirve **otra aplicación** (Business AI) en GitHub Pages. No pisarla.
- `web/` + `node tools/web.js` arman la página web con el juego. `node tools/portal.js crazygames` arma la versión para portales.
- `claude/rally-portadas` (`portadas/taller`): programas para hacer portadas. `tools/video/`: videos cuadro por cuadro.

## Reglas del proyecto

- No tocar la estable sin autorización expresa en el chat. Al pasarla, guardar antes un respaldo en `respaldos/`.
- No publicar en ningún sitio por cuenta propia. En itch.io, sólo cuando el autor lo pide para esa versión, con `tools/itch/publicar.txt` (ver «Subida a itch.io» en `DEV-UNIDO.md`).
- Supabase: el autor conectó el conector oficial. Un SQL sólo se aplica cuando él lo pide para ese archivo, ya probado en local, con una lectura antes y otra después para comprobar que lo demás no cambió. Sin el conector, se entrega el SQL con los pasos. Tablas y funciones nuevas sin borrar ni cambiar las que hay. En el juego sólo va la clave pública.
- En las pruebas, bloquear siempre las peticiones a Supabase.
- Decir qué se comprobó y qué no. Lo que sólo se ve en un aparato real (FPS, rayas de un chip móvil) lo confirma el autor.
- Nada de identificadores de modelos en lo que se sube. No crear pull request si no se pide.

## Decisiones que siguen valiendo

- Estilo low-poly. El autor vio una prueba más realista (hojas, corteza, piedra, grano y luz de tarde) y la descartó el 28 de diciembre: no volver a proponerla. Lo que más importa después de que se vea bien son los **FPS en tableta**.
- 27 tramos, tres por país (Argentina, sin rival estrella, reto semanal ni campeonato; Chile irá igual cuando el autor lo pida), cada uno con el nombre de su lugar y nada más. Campeonato de 6 países, de 6 a 18 tramos según la dificultad; Alemania y Reino Unido quedan fuera.
- Las libreas son premios. Los arcos sólo llevan patrocinadores inventados; los letreros de cuadros junto a la meta se quedan. Sin barra de avance en carrera.
- Hasta 1.5 m fuera de la pista no frena. 5 marchas (Coloso y Súbito Imperio, 6). El mundo va al 80 % de lo que marca el velocímetro (`RITMO`).
- Sin neumáticos a elegir. Parrillas iguales. Tres paisajes: Cálido (`fac`), Natural (`new`) y Ligero (`old`).
- El oro no se debe poder ganar a fondo sin frenar (`test/sin-frenar.test.js`).

## Cómo trabajar

- El HTML tiene líneas base64 enormes: leer con `grep -v base64 … | cut -c1-300`. Nunca usar `grep -o` con comodines sobre él: se queda colgado. Editar con Python y `assert s.count(viejo)==1`.
- Unidades: `K=0.08` m por px, `SP=6` px entre puntos de la pista.
- Pruebas: `. test/bateria.sh` define `$L`, `$C` y `run`.
  - Con `$C` (menú clásico): `rally`, `etapa2`, `etapa3`, `progresion` (necesita el historial completo de git) y `camara-menu` (ésta recibe además el archivo como argumento). Las demás, con `$L`.
  - `rally.test.js` tarda de 10 a 14 minutos: en segundo plano, con 1500 s de margen. Debe dar 264 OK.
  - Con más de 3 pruebas pesadas a la vez, la máquina se satura y salen fallos falsos de tiempo agotado.
  - Si se toca la física: `node test/ref-tiempos.js` contra `test/ref-base.json`, más `sin-frenar`, `orilla`, `salida`, `rivales` y `etapa1`.
- Ver el juego: `OUT=carpeta node tools/ver/cabina.js born-to-rally-DEV.html prefijo` (ruta completa del archivo). También `cielos.js`, `gente.js` y `opciones.js`; `python3 tools/ver/hoja.py salida.png ancho columnas fotos…` las junta.
- Los errores gráficos del chip de la tableta no salen aquí (dibujo por software). `test/imagen.test.js` imita la falta de precisión.
- **Subir `VERSION` en cada entrega** y poner la fecha en el nombre del archivo, para no confundir versiones.

## Última batería

En la 29.12-H: notas 11, táctil 18, suelo 40, repetición 30, menus 36, rally 292, progresión 213, etapa1 48 (con `$C`), etapa2 117, etapa3 95, ambiente 74, carros 47, sin-frenar 42, garaje 41, tramos 39, ligas 29, meta 28, orilla 27, calidad-auto 24, portal 20, reto 20, túnel 17, campeonato 13, garaje-ancho 10 y actualizar; los 11 tramos de antes, con tiempos del piloto idénticos. `rally` tarda más con 13 tramos: darle 1500 s.

En la 28.12-C: calidad-auto 24, rally 264, progresión 213, etapa1 48, etapa2 117, etapa3 95, carros 47, garaje 41, repetición 30, ligas 29, meta 28, portal 20, reto 20, táctil 18, imagen 14, campeonato 13 y actualizar 10 (desde la 27.12-C); tiempos del piloto idénticos.

En la 28.12-B: comprimido 199 piezas idénticas, carros 47, garaje 41, garaje-ancho 10, suspensión 26, ligas 29, rally 264, progresión 213, etapa1 48, etapa2 117, etapa3 95, repetición 30, meta 28, portal 20, reto 20, imagen 14, campeonato 13 y actualizar 10 (desde la 27.12-C); tiempos del piloto idénticos.

En la 28.12-A: ligas 29 (`node test/ligas.test.js`, necesita PostgreSQL 16 local y root), `sql-v9` 32, rally 264, progresión 213, etapa1 48, etapa2 117, etapa3 95, garaje 41, repetición 30, meta 28, portal 20, reto 20, táctil 18, campeonato 13, actualizar 10 (desde la 27.12-C), pausa-menu 5 y botones; tiempos del piloto idénticos.

En la 27.12-C (12 carros): rally 264, progresión 213, etapa1 48, etapa2 117, etapa3 95, carros 47, garaje 41, garaje-ancho 10, sin-frenar 36, repetición 30, meta 28, suspensión 26, portal 20, reto 20, imagen 14, campeonato 13, actualizar 10 (desde la 27.12-B) y `sql-v8` 39. Los tiempos del piloto con los carros de antes son idénticos.

En la 27.12-B: rally 253, progresión 213, etapa1 48, etapa2 117, etapa3 95, carros 43, garaje 41, garaje-ancho 10, repetición 30, meta 28, suspensión 24, portal 20, reto 20, táctil 18, web 18, imagen 14, campeonato 13, actualizar 10, pausa-menu 5 y botones; tiempos del piloto idénticos (rally, etapa3, repetición, meta, imagen y suspensión, antes del arreglo del garaje, que es sólo CSS y orden de botones).

En la 26.12-C se repitió casi todo, con el mismo resultado, y se añadió suspensión 24. Los tiempos del piloto son idénticos.

rally 253, progresión 213, etapa1 48, etapa2 117, etapa3 95, ambiente 65, carros 43, tramos 39, garaje 36, suelo 34, repetición 30, meta 28, portal 20, reto 20, táctil 18, web 18, túnel 17, imagen 14, rivales 14, campeonato 13, actualizar 10 (`node test/actualizar.test.js index.html born-to-rally-DEV.html`), pausa-menu 5, salida 4 y botones. También orilla 23 y sin-frenar 36.

## Clasificación online

Proyecto de Supabase del autor con `ranking/supabase-v7.sql` **ya aplicado** y comprobado (Grecia y el rally de cinco responden). La dirección y la clave pública están en `LB_CFG`. 

`ranking/supabase-v8.sql` (24 filas del Súbito Imperio) también está **aplicado**: el autor mandó la captura con «Success» el 27 de diciembre. Falta ver un tiempo real de ese carro en la tabla.

## Pendiente

- **Motores con grabaciones reales y cabina de verdad (29.12-S; los doce carros ya medidos contra videos; sólo la cabina del Súbito es deducida) y repetición con helicóptero (29.12-M):** falta que el autor los oiga y diga qué carro cambiar. Los sintetizados los rechazó.
- **Tramo vivo (29.12-K) y más ligero (29.12-L):** al autor le gustó; falta que confirme en su tableta y su iPhone que ya no da tirones; después, lo mismo para la textura de nieve y asfalto.
- **Tramos por país (29.12-J):** Portugal, notas, tablero y botones aprobados por el autor. Finlandia ya tiene tres; **falta su visto bueno**. Quedan 10 tramos: Suecia 1, Montecarlo 2, Alemania 2, Grecia 2, Reino Unido 2 y España 1. Al final, un solo SQL con todas las tablas nuevas.
- **Dos jugadores en vivo:** lo pidió un seguidor en TikTok (29 de diciembre). Hoy sólo existe el fantasma propio. Propuesto y sin autorizar: primero el fantasma del amigo en ligas y retos, después carrera en vivo.

- **Página en itch.io:** https://eragames.itch.io/born-to-rally (para `tools/itch/publicar.txt`: `eragames/born-to-rally`). El autor confirmó que sale en Google al buscar «Born to Rally itch.io».

- **Ligas de amigos (28.12-A) , carros comprimidos (28.12-B) y arreglo de lo borroso en teléfono (28.12-C; la estable y la de itch.io tienen el error):** esperan que el autor las pruebe y dé el visto bueno para la estable. `ranking/supabase-v9.sql` ya está **aplicado** y comprobado el 28 de diciembre (sólo lectura: las funciones responden y la interna está cerrada). El autor pidió la 28.12-C para subirla a itch.io; falta su permiso expreso para pasarla a `index.html`.

0. **Súbito Imperio:** ya está en la estable (27.12-C), con la foto y ficha en `web/` y los textos en 12 carros. La v8 ya está en Supabase. El autor confirmó el 28 de diciembre que ya está en itch.io. La página privada de pruebas admite 16 MiB; la DEV pesa 9.7 MB.

1. **Confirmar en la tableta** que no haya rayas en el suelo en Ultra (se corrigió la causa más probable, sin poder reproducirla). El salto al volver a la pista ya lo dio por bueno el autor. En los videos, mirar siempre el número junto a los FPS.
2. Hecho: el autor subió la 26.12-C a itch.io el 26 de diciembre. La 27.12-C la subió el 28.
3. **CrazyGames** no recibe juegos hasta el **10 de enero de 2027** y sólo desde una computadora; se envía como «Básico». Portadas y textos en `tools/crazygames/`; videos con `tools/video/portal.sh`. Volver a sacar el juego con `tools/portal.js` antes de enviarlo.
4. **Página propia:** Cloudflare con dominio propio, conectada a GitHub. Al publicarla: `og:image` con la dirección completa, aviso de privacidad, que se instale como app y retos con enlace.
5. Texto de la actualización para itch.io, con lo del 25 y 26 de diciembre.

**En pausa (26 de diciembre):** al autor le gustó la prueba de nieve (`tools/nieve/`, detalle en `DEV-UNIDO.md`), pero la deja para después: ya hubo muchas actualizaciones seguidas. No pasarla a la DEV ni sacar otra versión hasta que lo pida, salvo un error grave. Faltan los FPS en sus aparatos.

Ideas ofrecidas y sin autorizar: fantasmas online, modo foto.

## Carros nuevos para desbloquear (pedido por el autor el 29 de diciembre)

- Los 12 carros de ahora se quedan **abiertos para todos**: descartó ponerles candado. Los premios grandes serán carros nuevos; las libreas quedan como premio chico.
- Se pidieron cuatro al chat de los carros y llegan uno por uno. Nombres elegidos por el autor: **Mítico VI**, **Lino 206** (hermano mayor del Lino 208), **Yarará R1** y **Yarará R2** (Rally2, el cuarto, pedido después). Ojo: en los filtros de Tiempos los carros largos salen sólo con la primera palabra; los dos Lino necesitan el número. Aquí toca sonido, manejo, desbloqueo y límites de la tabla.
- **Desbloqueo** (29.12-AG, ver `DEV-UNIDO.md`): Yarará R2 con 5 medallas, Mítico VI con 10, Lino 206 con 15 y Yarará R1 con 20. Cada uno trae **cuatro libreas** (lo pidió el autor); nueve van en 17, 22, 26, 31, 35, 39, 41, 44 y 46 medallas. **Ya están dentro los cuatro** (29.12-AL), con sonido prestado y sin tabla mundial; las 48 medallas traen premio. Al meter los otros, actualizar la lista de apartadas en `test/metas.test.js`. Peso: cada librea ronda 77 KB; con cuatro carros completos el archivo puede pasar de 16.78 MB (tope de la página privada), así que habrá que cargar los carros aparte.
- Idea ofrecida para después: pilotos rivales por país (ya están en `RIVALS`), a los que se les gana contra su fantasma.

