# Born to Rally: diseño de las tres etapas

Base: `born-to-rally-DEV.html`. La física y los tiempos no cambian. Estilo: solo clases existentes (`.overlay .card`, `.card.fin`, `.btns`, `.cta`, `.btn2`, `.panel`, `.seg`, `.bar`, el aspecto de `#intro`). Todo lo tocable mide 44 px o más. Sin estética nueva.

## Etapa 1: "Aprende a correr"

### 1.1 Entrada, salida y estado
- **Desde la 30.12-P el tutorial es en `kakia`** (Kakia Petra) y sus metros están en `TUT_T`; lo de abajo sobre `bosque` es el diseño original.
- **Condiciones fijas**: `bosque`, verano, día, seco, ida, Rally 2, `damage` apagado, `ghost` apagado. Se conservan `autoGas`, `manual`, `steerSens`, `lang`, `cam`, voz y sonido del jugador.
- **Restaurar ajustes**: usa el mecanismo de `CH_OV` (guarda `car`, `season`, `night`, `rain`, `rev`, `damage`, `ghost`; `champRestore()` al salir). Así `saveSettings()` (por ejemplo, al cambiar cámara con C) nunca graba lo forzado.
- **No guarda nada**: en `startRace` con `S.tut`: `S.best=null`, sin fantasma. `finishRace` sale antes: sin `saveBest`, medallas, `lbFinish` ni claves de rally o campeonato.
- **Oferta (una sola vez)**: al llegar al título tras el splash, si no existe `tutSeen` y no hay ninguna clave `tramo3d:best*`, `tramo3d:champ*` ni `tramo3d:rally*`. Cualquier respuesta guarda `tutSeen=1`. Esc o B equivalen a "Ahora no". Quien tiene récords no la ve.
- **Repetir**: botón `.btn2` `tutReplay` arriba del panel de Controles (`#scrHelp`).

### 1.2 Flujo pantalla por pantalla
| Paso | Pantalla | Acciones |
|---|---|---|
| 1 | Tarjeta `.overlay .card`: `tutAskT`, `tutAskP` | `.cta` `tutYes`, `.btn2` `tutNo`. Foco en `tutYes` |
| 2 | Cuenta atrás normal; `#intro` dice TC1, `tutName` | Botón `tutSkip` ya visible |
| 3 | Carrera con las 5 lecciones | `tutSkip` (`.btn2`, bajo pausa y cámara, en `.lbtns`) |
| 4 | Meta: tarjeta `#finish` con `tutDoneT`, `tutDoneP`; sin tiempo, medallas ni puesto | `.cta` `tutMenu` (al título), `.btn2` `tutAgain` |

- **Saltar**: un toque, sin confirmación; va al título y restaura ajustes. Con teclado o mando: pausa y "Salir del tutorial".
- **Pausa**: misma tarjeta. `restartBtn` visible (reinicia lecciones), `quitBtn` dice `tutQuit`. Los relojes de lección se congelan y el aviso se oculta.
- **Perder el foco o página oculta**: se pausa (ya ocurre). Al continuar, sigue el mismo aviso con el tiempo que le quedaba.
- **Recarga** (contexto 3D perdido): vuelve al menú; no se vuelve a ofrecer.

### 1.3 Aviso en pantalla
- Uno solo a la vez. Caja con el estilo de `#intro`: placa `1/5`, `b` título, `small` texto. Sin `uppercase` en `small`.
- Posición: la de `#dmgAlert` (124 px bajo el borde en pantallas bajas, 190 px en vertical) para no tapar controles ni `#pace`. `pointer-events:none`.
- Además se marca el control que toca (contorno de 3 px `var(--yel)` en `.pad`; en la lección 2, en `#pace`; en la 5, en `#resetBtn`). En teclado y mando no hay pads.
- Al cumplirse: título cambia a `tutOk` durante 0.8 s y se cierra.
- El texto se elige por el último dispositivo usado (toque, tecla o mando) y se actualiza si cambia.

### 1.4 Cámara lenta
- En `frame()`: `acc+=dt*S.tutK`. `FIX` no cambia, `render(dt)` usa el `dt` real. `S.tutK` baja y sube en 0.25 s reales.
- Duraciones en segundos reales. Termina antes si se cumple la condición (mínimo 1.2 s). Nunca durante la cuenta atrás.

### 1.5 Notas reales de `bosque` (ida, medidas en el juego)
Metros desde la salida; largo total 1920 m. El piloto automático tarda 94 s. **Sí hay horquillas**: 605 (izquierda), 1216 (dcha.), 1239 (izq.), 1277 (dcha.) y 1585 (izq.). El bot no usa freno de mano en ellas (R 12 m), así que es útil pero no obligatorio.
Formato `metro Lado+severidad` (I/D; L larga; H horquilla):
`42 I2L, 57 D2, 68 D5, 88 D4, 119 salto, 168 I4L, 201 I3, 218 D4, 234 D2, 252 salto, 294 D3, 313 I6, 365 I5, 407 D2, 420 I3L, 441 D5, 529 D5, 555 salto, 605 HI, 648 D3, 678 I3L, 703 D2, 721 salto, 757 D5L, 819 I4, 870 D3, 913 D6, 932 I3L, 971 D2L, 1006 I2, 1021 I4, 1048 D5, 1069 D4L, 1105 I3L, 1129 I1L, 1143 D5, 1180 I2, 1201 D2, 1209 I2, 1216 HD, 1239 HI, 1263 D4, 1277 HD, 1301 I5, 1321 D5, 1344 I3L, 1382 D2L, 1399 I2L, 1416 I4L, 1446 D4, 1502 D2L, 1521 I4, 1585 HI, 1608 D1, 1634 D2, 1641 D5L, 1692 I6, 1734 I4, 1755 I4, 1763 I4, 1777 D4L, 1813 I4L, 1884 D4`

### 1.6 Lecciones
"Metro" = `(car.ti*SP - trk.startD)*PX2M`.

| # | Disparador | Aprendida cuando | Máx. | Cámara lenta |
|---|---|---|---|---|
| 1 Manejar | Al "¡Ya!" (metro 0) | Más de 30 km/h y ha girado a ambos lados (0.3 s cada uno). Con `manual`, además ha subido a 2ª | 12 s | 0.5 durante 3 s |
| 2 Copiloto | Metro 135 (antes de I4L a 168) | Pasa el metro 201 sin salirse | 8 s | 0.35 durante 4 s |
| 3 Frenar | Metro 378 (antes de D2 a 407) | Freno 0.2 s o más antes del metro 420 | 8 s | 0.3 hasta frenar, metro 400 o 6 s |
| 4 Freno de mano | Metro 570 (tras el salto, antes de la horquilla a 605) | Freno de mano 0.15 s o más entre 570 y 630 | 10 s | 0.25 hasta usarlo, metro 612 o 8 s |
| 5 Volver | Fuera de la pista 1 s (cualquier punto); si no ha pasado, informativa en el metro 792 | Usa volver a la pista o regresa a ella por sí mismo | 8 s | 0.4 durante 3 s (informativa: 0.35, 4 s) |

- **Reintentos** (uno solo, mismo texto): lección 3 en metro 1475 (D2L a 1502); lección 4 en metro 1545 (horquilla a 1585).
- Un disparador de posición cierra el aviso anterior. La lección 5 por salida tiene prioridad; si al terminarla ya pasó la ventana de otra, esa va a su reintento o se omite.
- Lección 5 por salida: muestra `#resetBtn` de inmediato (sin esperar `stuckT`). En la informativa no se muestra el botón.
- Cada lección sale una vez por intento (volver a la pista no la repite). Si el jugador ya usó volver a la pista antes, la 5 cuenta como aprendida.
- Tras la 5 (o el metro 850): la misma caja muestra `tutFree` 3 s (no `toast`, que es de letra grande) y `tutSkip` cambia a `tutEnd` (misma acción, pero muestra la tarjeta final).

### 1.7 Textos
Sufijo: T táctil, K teclado, P mando.

| Clave | Español | English |
|---|---|---|
| tutName | Aprende a correr | Learn to rally |
| tutAskT | ¿Primera vez? | First time? |
| tutAskP | Un tramo corto y guiado. Puedes saltarlo cuando quieras. | A short guided stage. Skip it any time. |
| tutYes | Enséñame | Show me |
| tutNo | Ahora no | Not now |
| tutReplay | Repetir el tutorial | Replay tutorial |
| tutSkip | Saltar | Skip |
| tutEnd | Terminar | Finish |
| tutQuit | Salir del tutorial | Quit tutorial |
| tutOk | ¡Eso! | Nice! |
| tutDriveH | Acelera y gira | Gas and steer |
| tutDriveT | Mantén Gas y gira con las flechas. | Hold Gas and steer with the arrows. |
| tutDriveK | Acelera con ↑ o W. Gira con ← → o A D. | Gas with ↑ or W. Steer with ← → or A D. |
| tutDriveP | Acelera con RT. Gira con el stick izquierdo. | Gas with RT. Steer with the left stick. |
| tutAutoT | El coche acelera solo. Gira con las flechas. | The car accelerates by itself. Steer with the arrows. |
| tutAutoK | El coche acelera solo. Gira con ← → o A D. | The car accelerates by itself. Steer with ← → or A D. |
| tutAutoP | El coche acelera solo. Gira con el stick izquierdo. | The car accelerates by itself. Steer with the left stick. |
| tutShiftT | Cambias tú: toca + para subir de marcha. | You shift: tap + to shift up. |
| tutShiftK | Cambias tú: E sube y Q baja de marcha. | You shift: E up, Q down. |
| tutShiftP | Cambias tú: RB sube y LB baja de marcha. | You shift: RB up, LB down. |
| tutNoteH | Escucha al copiloto | Listen to your co-driver |
| tutNote | 1 es muy cerrada y 6 casi recta. La flecha marca el lado. | 1 is very tight, 6 is almost flat. The arrow shows the way. |
| tutBrakeH | Frena antes | Brake early |
| tutBrakeT | Toca Freno ahora, en recta. Luego gira. | Tap Brake now, on the straight. Then turn. |
| tutBrakeK | Frena ahora con ↓ o S, en recta. Luego gira. | Brake now with ↓ or S, on the straight. Then turn. |
| tutBrakeP | Frena ahora con LT, en recta. Luego gira. | Brake now with LT, on the straight. Then turn. |
| tutHandH | Horquilla | Hairpin |
| tutHandT | Frena, gira y toca el freno de mano un momento. | Brake, turn and tap the handbrake briefly. |
| tutHandK | Frena, gira y pulsa Espacio un momento. | Brake, turn and tap Space briefly. |
| tutHandP | Frena, gira y pulsa A un momento. | Brake, turn and tap A briefly. |
| tutBackH | ¿Fuera de pista? | Off the road? |
| tutBackT | Toca Volver a la pista. Cuesta 5 segundos. | Tap Back to track. It costs 5 seconds. |
| tutBackK | Pulsa R para volver. Cuesta 5 segundos. | Press R to get back. It costs 5 seconds. |
| tutBackP | Pulsa View para volver. Cuesta 5 segundos. | Press View to get back. It costs 5 seconds. |
| tutBackInfoT | Si te sales y te atoras, sale el botón Volver a la pista. También está en Pausa. | If you go off and get stuck, a Back to track button appears. It is also in Pause. |
| tutBackInfoK | Si te sales y te atoras, pulsa R. Cuesta 5 segundos. | If you go off and get stuck, press R. It costs 5 seconds. |
| tutBackInfoP | Si te sales y te atoras, pulsa View. Cuesta 5 segundos. | If you go off and get stuck, press View. It costs 5 seconds. |
| tutFree | Ahora tú. ¡A la meta! | Your turn. Go to the finish! |
| tutDoneT | ¡Ya sabes correr! | You're ready to rally! |
| tutDoneP | Este tramo no guarda tiempos. Ahora va en serio. | No times are saved here. Now it's for real. |
| tutMenu | Ir al menú | Main menu |
| tutAgain | Repetir tutorial | Replay tutorial |

Lección 1: con `autoGas` usa `tutAuto*` (título `tutDriveH`); con `manual` añade `tutShift*` como segunda línea. El botón real de freno táctil dice "Freno"/"Brake": que el texto coincida con `T.brake`.

## Etapa 2: daño y asistencia (solo campeonato)

### 2.1 Reglas
- El daño de fin de tramo se guarda en `champ:v3` como `p.dmg={f,b,l,r}` (entrada del siguiente). `v` sigue en 3; sin `p.dmg`, todo en 0. Los guardados viejos cargan igual.
- **Tope de entrada** (al guardar y al cargar): `f ≤ 0.5`, `l ≤ 0.5`, `r ≤ 0.5`, `b ≤ 0.6`. Con `f ≤ 0.5` no hay fallos de motor (empiezan en 0.55). Peor entrada: 4% menos de velocidad punta, 19% menos de potencia (14 motor + 5 trasera), 5% menos de agarre. Valores bajo 0.02 = 0.
- Al arrancar: después de `resetDamage()`, copia `p.dmg` a `S.dmg` y, si hay daño, `v=1` (para el icono `#dmg`). Las abolladuras no se recrean; el parabrisas estrellado sale solo.
- **Asistencia** tras los tramos 2, 4, 6 y 8 (`p.sv=true`). No tras 1, 3, 5, 7, 9 ni 10. Si no hay daño, no se muestra y la tarjeta de meta añade `svClean` en `#finCond`.
- **Daños apagados**: no se aplica `p.dmg`, no hay asistencia, `p.sv` se borra y al terminar el tramo se guarda 0.
- **Salir a medias**: `p` no se toca; al volver, el tramo arranca con el daño de entrada. El daño hecho en el intento se descarta.
- **Nuevo campeonato**: daño 0. Los rivales no cambian.

### 2.2 Costos (30 minutos)
Se repara por pasos de 10 puntos (`pasos = ceil(daño*10)`; el último paso deja 0).

| Pieza | Campo | Min. por paso | Máximo posible | Efecto que se quita por paso |
|---|---|---|---|---|
| Motor | `f` | 5 | 25 (5 pasos) | 0.8% de punta y 2.8% de potencia |
| Dirección | `l`, `r` | 4 | 40 (10 pasos) | Tirón (solo si `l` y `r` difieren más de 0.2) y 1% de agarre |
| Trasera | `b` | 2 | 12 (6 pasos) | 0.8% de potencia |

Dirección es una sola fila: su daño son los pasos de `l` más los de `r`; cada paso baja primero el lado más dañado. Barra de la fila: `max(l,r)`; número de pasos al lado.

### 2.3 Ejemplos
- **Tramo bueno**: f .18 (2 pasos, 10), l .25 (3, 12), b .20 (2, 4). Total 26 de 30: se arregla todo y sobran 4.
- **Tramo medio**: f .30 (15), r .50 (20), b .30 (6). Total 41. A) dirección completa (20) + 2 de motor (10) = 30, queda motor .10 y trasera .30. B) motor (15) + trasera (6) + 2 de dirección (8) = 29, queda `r` .30 y todavía tira un poco.
- **Tramo malo**: f .50 (25), l .40 + r .10 (5 pasos, 20), b .60 (12). Total 57. A) motor + 1 de dirección (29): quita potencia perdida, sigue tirando. B) 3 de dirección (12, deja l .10 sin tirón) + 3 de motor (15) + 1 de trasera (2) = 29. Nunca alcanza para todo.

### 2.4 Flujo
1. Meta, podio y tarjeta `#finish` como hoy. Si `p.sv`, `nextBtn` dice `svGo`.
2. `champRun(p)` con `p.sv` abre la asistencia (un solo punto de entrada: también "Continuar" desde `#scrChamp`).
3. Tarjeta `.overlay .card.fin`: izquierda `h2` `svTitle`, `svSub`, minutos libres en grande (estilo `#finTime`); derecha tres filas (nombre, ayuda, barra `.bar`, `−`, `+` de 44x44, minutos usados) y `.btns`: `.cta` `svOut`, `.btn2` `svLater`. En vertical, una columna.
4. `svOut` aplica, guarda `p.dmg`, borra `p.sv` y arranca el tramo. Si queda daño y aún cabe al menos un paso, primer toque cambia a `svSure` (patrón `dataset.sure`, 3 s).
5. `svLater` vuelve a `#scrChamp` sin aplicar; `p.sv` sigue y la asistencia reaparece intacta.

- `+` desactivado si no alcanza (`svNoTime` en la fila al intentarlo) o si no queda daño. `−` devuelve pasos elegidos en esta visita.
- **Táctil**: toques en `−`/`+`. **Teclado**: ↑↓ fila, ← → quitar o poner, Enter activa el foco, Esc = `svLater`. **Mando**: cruceta o stick igual, A activa, B = `svLater`, Menu = `svOut`. Registrar la tarjeta en `overlayOpen`, `overlayKey`, `padUI` y `primaryOf` (hoy solo conocen pausa, podio y meta). Foco inicial en el primer `+`.
- Pérdida de foco o recarga: nada se aplicó; reaparece desde `p.sv`.

### 2.5 Textos
| Clave | Español | English |
|---|---|---|
| svTitle | Asistencia | Service |
| svSub | 30 minutos. Elige qué reparar. | 30 minutes. Choose what to fix. |
| svLeft | Minutos libres | Minutes left |
| svEng | Motor | Engine |
| svEngH | Dañado: corre menos | Damaged: less speed |
| svSteer | Dirección | Steering |
| svSteerH | Dañada: el coche tira de lado | Damaged: the car pulls |
| svRear | Trasera | Rear |
| svRearH | Dañada: pierde fuerza | Damaged: less power |
| svOk | Como nuevo | Good as new |
| svMin | min | min |
| svNoTime | No alcanza el tiempo | Not enough time |
| svOut | Salir al tramo | Drive out |
| svSure | ¿Salir así? Toca otra vez | Leave it like this? Tap again |
| svLater | Guardar y salir | Save and quit |
| svGo | Ir a la asistencia | Go to service |
| svClean | Coche intacto. No hace falta asistencia. | Car is fine. No service needed. |

Con teclado o mando, `svSure` en inglés "Leave it like this? Press again" (`svSureK`) y en español "¿Salir así? Pulsa otra vez".

## Etapa 3: clasificación por tramo, coche y piso

### 3.1 Modelo
- Tabla = tramo (11, de ida) + coche (`r1`, `r2`, `lino`) + `dry`/`wet`. `wet` = `settings.rain` al correr (lluvia o nieve). Estación y hora no separan tablas. Regreso y tutorial no envían.
- Tablas y funciones nuevas en Supabase; las actuales no se tocan. Límite de tiempo y puntos de control por tramo y coche/piso, sin rechazar tiempos legítimos (el Rally 1 es el más rápido).
- **Rally clásico**: pestaña `rally`, sigue con `rally_submit`/`rally_top` y tabla `s2:rally`, sin filtros de coche ni piso.
- **Sin servidor nuevo**: solo si la función nueva responde 404 (no si hay timeout o sin red), `LB.v=1` para esa sesión: se ocultan coche y piso, y se envía y lee como hoy. Si el envío nuevo da 404, reintenta por el viejo.
- Caché por `tramo|coche|piso`. Descarta respuestas viejas con `lbTok`.

### 3.2 Flujo
- Desde el título: tramo = el elegido, coche = `settings.car`, piso = `settings.rain`.
- Desde `#finRank` (y "Mundial: #n"): abre exactamente la tabla de esa pasada.
- Cambiar tramo conserva coche y piso. Cambiar un filtro recarga solo la lista y mantiene el foco. Nada de esto modifica `settings`.
- Atrás, Esc o B: al título. Pausa no aplica. Perder foco: sin efecto.
- Cada fila: nombre, tiempo y condiciones (estación y hora); sin repetir el coche (en `rally` sí se muestra).

### 3.3 Distribución
Controles: `#lbTabs` (actual), `#lbCar` (`.seg`, 3), `#lbWet` (`.seg`, 2), todos con `aria-pressed` y `min-height:44px`.

| Tamaño | Distribución |
|---|---|
| PC 1440x900, iPad 1180x820 | `.lbPanel` ancho `min(860px,100%)` en dos columnas como `.champPanel`: izquierda 300 px (tramos 4x3, coche, piso); derecha título, lista, mensaje y nombre |
| iPhone 844x390 | Dos columnas: izquierda 260 px (4x3 = 132 px, coche 44, piso 44, separación 6); derecha con scroll propio |
| iPhone 667x375 | Igual, izquierda 232 px, texto de botones 13 px, relleno lateral 2 px; los nombres de la lista cortan con puntos suspensivos |
| iPhone 390x844 | Una columna: tramos 6x2, coche a todo el ancho, piso a todo el ancho, título, lista, nombre. El panel hace scroll |

En el rally clásico `#lbCar` y `#lbWet` se ocultan y aparece `lbAll` en su lugar.

### 3.4 Textos
| Clave | Español | English |
|---|---|---|
| lbCar | Coche | Car |
| lbWet | Piso | Surface |
| lbDry | Seco | Dry |
| lbRainy | Mojado | Wet |
| lbAll | Todos los coches y condiciones | All cars and conditions |
| lbNone | Aún no hay tiempos con este coche. ¡Sé el primero! | No times with this car yet. Be the first! |

Nombres de coche: los de `CARS` (Rally 1, Rally 2, Lino 206). `lbRainy` incluye nieve cayendo.

## Casos límite
- Tutorial con `manual` y sin subir marcha: la lección 1 insiste; a los 12 s se cierra y sigue (la caja repite `tutShift*` 4 s una vez).
- Jugador parado: los avisos por posición no salen; el 1 se cierra por tiempo. `tutSkip` siempre disponible.
- Mando conectado o teclado a media lección: el texto cambia sin reiniciar el reloj.
- Cambio de idioma: solo en menú, no hay caso en carrera.
- Campeonato guardado a medias sin `p.dmg`: entra con 0 y la primera asistencia llega en el siguiente número par.
- `p.dmg` corrupto o fuera de rango: se limita a [0, tope].
- Cerrar el juego en el podio tras el tramo 2: `p.sv` ya está guardado, la asistencia sale al continuar.
- Clasificación: tiempo en la tabla vieja no aparece en las nuevas (ver nota al director).

## Aceptación
Etapa 1
- [ ] Perfil limpio ve la oferta una vez; con récord guardado no.
- [ ] 5 lecciones en orden con bot o manual; nunca dos cajas a la vez.
- [ ] Textos correctos en táctil, teclado y mando, es y en, con `autoGas` y `manual`.
- [ ] Tras saltar, salir, terminar o recargar, `settings` idénticos y sin claves `best`, `rally`, `champ` nuevas. Cero peticiones `rally_submit`.
- [ ] `test/ref-tiempos.js` da los mismos tiempos.

Etapa 2
- [ ] Asistencia solo tras 2, 4, 6, 8; nunca con daños apagados.
- [ ] Los tres ejemplos suman lo de 2.3; no se gasta más de 30.
- [ ] Salir y volver reanuda con el daño de entrada; un guardado viejo carga.
- [ ] Operable entera con táctil, teclado y mando; cabe en 667x375.

Etapa 3
- [ ] Con Supabase bloqueado o 404 simulado: ver respaldo correcto y mensaje sin conexión.
- [ ] 66 combinaciones envían la clave correcta; rally clásico visible; regreso no envía.
- [ ] Capturas en los 5 tamaños sin recortes; botones de 44 px o más.
- [ ] Consola sin errores; nunca una clave que no sea la pública.

## Decisiones del director (mandan sobre lo anterior)

General
- `botTime` mide con daño cero (`S.dmg=ZDMG` mientras dura y se restaura). Antes, chocar volvía más fáciles las medallas y más lentos a los rivales.

Etapa 1
- No se fuerza `ghost`: basta con `S.best=null` y `S.ghostPlay=null`. Sí se fuerza `damage:false` y `car:1`.
- `tutSkip` va en una esquina que no tape controles; en teclado y mando también funciona desde Pausa.
- El reloj de cada aviso cuenta tiempo real, y se congela en pausa.

Etapa 2
- Con daños apagados, `p.dmg` y `p.sv` no se tocan (quedan dormidos). Borrarlos permitiría curar el coche apagando y encendiendo la opción.
- `p.sv` se pone aunque no haya daño; `champRun` se la salta (y la borra) si no hay nada que reparar.

Etapa 3
- El límite del servidor es por tramo + coche + clima, medido con `test/medir-limites.js`.
- Los nombres siguen en `rally_players`, así que `rally_rename` sirve para las dos clasificaciones.
- Copiar los tiempos `s2:` a las tablas nuevas es un paso aparte y opcional del SQL; lo decide Emilio.
