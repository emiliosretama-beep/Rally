# Born to Rally: diseño de la progresión

Base: `born-to-rally-DEV.html`. Tres piezas: dificultad del campeonato, decoraciones ganadas y pantalla de piloto. Nada de lo abierto se cierra. Física, medallas, tiempos y clasificación online no cambian. Estilo: clases existentes (`.scr`, `.topbar`, `.dock`, `.panel`, `.seg`, `.tiles`, `.cta`, `.btn2`, `.back`), todo lo tocable de 44 px o más.

**Medido** = ejecutado en el juego (Chromium sin GPU, `/supabase/` bloqueado). **Estimado** = cálculo o supuesto.

## 1. Dificultad del campeonato

### 1.1 Reglas
- `champStartNew()` guarda `p.dif` (1 a 4). `champRivalTimes` hace `Math.round(b*f*DIF[p.dif]*100)/100`, con `DIF={1:1.28,2:1.14,3:1.05,4:1}`.
- Guardado sin `dif`, o con un valor raro: 4 (la de hoy). `v` sigue en 3. Los `p.rt` ya guardados no se recalculan.
- Se elige al empezar y no se cambia a medias. Para cambiar: "Nuevo campeonato".

| dif | Español | English | Multiplicador | Para quién |
|---|---|---|---|---|
| 1 | Debutante | Rookie | 1,28 | Cerca del bronce |
| 2 | Amateur | Amateur | 1,14 | Cerca de la plata |
| 3 | Profesional | Pro | 1,05 | Entre plata y oro |
| 4 | Leyenda | Legend | 1,00 (hoy) | Oro o mejor |

### 1.2 Prueba numérica (medido)
10.000 campeonatos de 10 tramos, tiempos de `champRivalTimes` reales. Jugador: "P veces el piloto automático" (base `oro/1,03`) con ruido de ±1,75 % y 6 % de error (+5 a +12 %) por tramo. **El modelo del jugador es un supuesto.** Celdas: % de ganar / % de podio / puesto medio.

| P del jugador | Debutante 1,28 | Amateur 1,14 | Profesional 1,05 | Leyenda 1,00 |
|---|---|---|---|---|
| 1,00 | 100/100/1,0 | 100/100/1,0 | 100/100/1,0 | 98/100/1,0 |
| 1,03 (oro) | 100/100/1,0 | 100/100/1,0 | 100/100/1,0 | 6/100/2,2 |
| 1,08 | 100/100/1,0 | 100/100/1,0 | 8/100/2,1 | 0/0/4,7 |
| 1,16 (plata) | 100/100/1,0 | 50/100/1,5 | 0/0/5,9 | 0/0/7,2 |
| 1,25 | 100/100/1,0 | 0/0/5,5 | 0/0/8,0 | 0/0/9,0 |
| 1,33 (bronce) | 0/99/2,6 | 0/0/7,4 | 0/0/9,4 | 0/0/10 |
| 1,35 | 0/61/3,4 | 0/0/8,0 | 0/0/10 | 0/0/10 |
| 1,40 | 0/0/5,4 | 0/0/9,0 | 0/0/10 | 0/0/10 |

- El novato de 1,33 a 1,35 pelea el podio en Debutante y no gana. El de 1,03 queda segundo de media en Leyenda.
- Sin ruido en el jugador los resultados son casi iguales (medido).
- **Por qué cuatro y no tres**: los rivales van muy juntos y en 10 tramos el ruido se promedia; cada nivel solo es emocionante en unos 4 puntos de ritmo. Con tres (1,28 / 1,14 / 1,00) el jugador de 1,08 gana siempre en la media y no hace podio en la de arriba.
- El multiplicador no depende del coche (los rivales salen de las medallas del coche elegido). El daño, que solo sufre el jugador, no está simulado.

### 1.3 Pantalla
- Flujo: Campeonato > "Empezar" > **Dificultad (1/2)** > Coche (2/2). La pantalla nueva `scrDiff` son cuatro botones con nombre y una línea, en columna (en horizontal bajo, 2×2). Tocar uno pasa al coche.
- Preseleccionada: la última usada (`settings.dif`); la primera vez, Debutante.
- `scrChamp` muestra el nombre de la dificultad junto al progreso; el podio final, en su etiqueta. El botón "Nuevo campeonato" del final ya lleva a este flujo.

## 2. Medallas

### 2.1 Qué se cuenta
- Unidad: **tramo + sentido**. 11 tramos × 2 = **22 medallas posibles**.
- Cada una guarda la mejor conseguida con cualquier coche, estación, hora y clima: 1 bronce, 2 plata, 3 oro.
- **El bronce cuenta**. "Medallas" = casillas con 1 o más; "platas" = con 2 o más; "oros" = con 3. Sin puntos ni estrellas.
- Cuentan juego libre, rally y campeonato (todos pasan por `finishRace` con un tiempo total). El tramo guiado no. La medalla del rally completo no cuenta.

### 2.2 Guardado
Clave `tramo3d:prg:v1`:
```
{v:1, m:{"bosque":3,"bosque~r":2}, w:[4], seen:["pizarra"], mig:1}
```
`w` = dificultades de campeonato ganadas. `seen` = premios ya vistos en la pantalla de piloto.
- En `finishRace`, `medalOf` ya está calculado: si sube la casilla, se guarda. Coste cero.
- En `champFinish`, al último tramo, si el puesto es 1: añadir `dif` a `w`.
- Los premios no se guardan: se calculan con `m` y `w`.

### 2.3 Coste medido
| Operación | Escritorio | CPU frenada ×4 |
|---|---|---|
| `botTime`, una referencia | media 43 a 50 ms, máx. 92 | media 157 ms, máx. 216 |
| 22 referencias | 0,95 a 1,1 s | 3,4 s |
| `revOf` (mundo del regreso, una vez por tramo) | media 244 ms, máx. 657 | no medido |

"×4" imita un móvil; en el iPhone real es una estimación. Calcular al abrir el menú **congelaría** la pantalla. Además, `renderMenu` ya llama a `medalsFor` por cada tramo con récord (esto ya pasa hoy y no se toca aquí).

### 2.4 Migración de récords viejos: tabla fija
- Los tiempos del piloto dependen de tramo, sentido, estación, seco/lluvia y coche; no de día/noche (la noche solo multiplica el umbral por 1,03). Son **420 valores** (8 tramos × 4 estaciones + 3 solo de invierno, × 2 sentidos × 2 climas × 3 coches), unos 2 KB.
- Una herramienta nueva, `test/ref-medallas.js`, los genera con el juego y los pega como `PRG_REF` (unos 20 s, estimado). Cero `botTime` en el aparato.
- Migración, si falta `mig`: recorrer las claves `best:v3:*`, leer `id[:condiciones][:coche]` (sin condiciones = día, seco; sin coche = Rally 2; sin estación = verano, o invierno en `nieve`, `montecarlo`, `suecia`; `-regreso` = sentido), aplicar `refTime` y quedarse con el máximo. 10 claves por `setTimeout`, después del primer dibujo. Los récords con fantasma pesan: por eso va en trozos.
- Campeonatos: todo `champ:v1`, `champ:v2` o `champ:v3` terminado y ganado añade 4 (Leyenda) a `w`.
- La migración solo sube casillas y se puede repetir sin daño. La tabla solo sirve para lo viejo; lo nuevo se calcula en vivo. Si la física cambia, `PRG_REF` no se regenera: los récords viejos se juzgan con la referencia de su física.

## 3. Recompensas

10 decoraciones nuevas (14 con las 4 de hoy), al final de `LIVERIES` con `id` propio. Solo colores; dos claves opcionales nuevas en `buildCar`: `roof` (panel del techo, hoy `body`) y `skirt` (faldón, hoy el del modelo). Sin geometría ni modelos nuevos. Ganar una dificultad da también las de las inferiores.

### 3.1 Umbrales y tiempos (estimados)
Supuesto: un intento dura unos 2,5 min (piloto automático: 86 s de media, medido; jugador ×1,2 más cuenta atrás y menús). Intentos por casilla: bronce 1,5; plata 3,5; oro 8. Campeonato: 25 a 30 min.

| # | Condición | Decoración | Tiempo acumulado aprox. |
|---|---|---|---|
| 1 | 1 medalla | Pizarra | 5 min (primera sesión) |
| 2 | 5 medallas | Turquesa | 20 min |
| 3 | 11 medallas | Morado | 45 min |
| 4 | 22 medallas | Naranja | 1,5 a 2,5 h |
| 5 | 11 platas | Plata | 1,5 a 3 h |
| 6 | 22 oros | Oro | 8 a 15 h |
| 7 | Ganar en Debutante | Celeste | 30 min si ya va a 1,25 o mejor |
| 8 | Ganar en Amateur | Rosa | 2 a 4 h |
| 9 | Ganar en Profesional | Lima | 4 a 8 h |
| 10 | Ganar en Leyenda | Granate | 8 h o más, quizá nunca |

### 3.2 Aspecto
"Doble" = `s1` y `s2` distintos. "Mono" = `s1` igual a `s2`. `s1` pinta franja lateral, una del capó, una del techo, banda trasera y el nombre; `s2` las otras.

| Nombre | body | s1 | s2 | Extra | Patrón |
|---|---|---|---|---|---|
| Pizarra | #3b4252 | #ff7a1a | #ff7a1a | | mono naranja |
| Turquesa | #0e8f9e | #ffffff | #0b2b33 | | doble |
| Morado | #4b2a7a | #f2c230 | #e6e8ec | | doble |
| Naranja | #e8590c | #1b1e24 | #ffffff | roof #1b1e24 | doble, techo negro |
| Plata | #b8bfc8 | #17181c | #d7263d | roof #17181c | doble, techo negro |
| Oro | #c9a227 | #141414 | #fff3c4 | roof y skirt #141414 | doble, bajos y techo negros |
| Celeste | #7ec8f0 | #12356b | #ffffff | | doble |
| Rosa | #d9487a | #ffffff | #2a1a3a | | doble |
| Lima | #17181c | #35d07f | #35d07f | | mono |
| Granate | #7a0f2b | #d8b23a | #fff3c4 | roof #d8b23a | doble, techo dorado |

Antes de aprobar: captura de cada una en los 3 coches y revisión de que ninguna recuerde a un equipo real.

### 3.3 Selector de coche
Solo aparecen las ganadas. La fila `#liveries` se desliza en horizontal (`overflow-x:auto`, `min-width:0`), con la elegida a la vista. Las bloqueadas se ven en Piloto. `settings.livery` sigue siendo el índice; si apunta a una no ganada o inexistente, 0.

## 4. Pantalla de piloto

### 4.1 Entrada
Sin sexto botón en el menú. Una placa pequeña arriba a la derecha del título (`#btnPilot`, 44 px): icono de casco y `7/22`. Va a `right:22px`, debajo del botón de pantalla completa si está visible, o en su sitio si no. Punto amarillo si hay un premio sin ver. En el título se llega con ↑ desde "Campeonato". Esc o B vuelven.

### 4.2 Datos
| Dato | De dónde sale |
|---|---|
| Nombre | `lbName` si existe; si no, "Piloto". No se crea aquí |
| Medallas x/22, oros, platas, bronces | `prg.m` |
| Rejilla: tramo, ida y regreso, medalla | `prg.m`, `STAGES` en el orden de `FREE` |
| Copas por dificultad (ganada o no) | `prg.w` |
| Premios: muestra, condición, avance `3/5` | `prg.m`, `prg.w` |
| "Usar" en un premio ganado | `settings.livery`, `saveSettings`, `ensureCar` |

Sin kilómetros, horas ni historial: hoy no se guardan.

### 4.3 Distribución
| Tamaño | Disposición |
|---|---|
| 1440×900 | Barra superior (Atrás, "Piloto", nombre, x/22). Dos columnas, máx. 1100 px: izquierda rejilla de 11 filas de 48 px; derecha resumen, 4 copas en fila y premios 2×5. El coche 3D queda visible a los lados. Sin deslizar |
| 1180×820 | Igual, columnas 45/55, filas de 46 px, premios 2×5 compactos. Sin deslizar |
| 844×390 | Pestañas `.seg` "Medallas" y "Premios". Medallas: rejilla en dos columnas (6 y 5 tramos), filas de 36 px no tocables. Premios: 5×2 tarjetas de unos 150×90; copas como texto en las tarjetas 7 a 10 |
| 667×375 | Igual; nombres con puntos suspensivos; premios 4 columnas que se deslizan en vertical |
| 390×844 | Una columna con las mismas pestañas. Medallas: 11 filas de 44 px. Premios: 2 columnas, el panel se desliza; Atrás y pestañas quedan fijas |

Cada casilla muestra el círculo de medalla (`.medal`) con forma además de color: letra O, P o B dentro (G, S, B en inglés). Vacía: aro gris. Las tarjetas bloqueadas muestran la muestra de color, la condición y el avance, sin candado grande. El foco recorre pestañas, premios y Atrás.

## 5. Aviso de recompensa
- **Dónde**: una línea en `#finCond` de la tarjeta de meta (como `svClean`), en amarillo. Forma parte de la tarjeta: no flota ni tapa nada. El podio va antes y no cambia.
- **Medalla**: solo si la casilla mejora: `prgNewMedal`. **Premio**: `prgNewLiv`; si caen varios, `prgNewLivN`. Si hay premio, la línea de medalla se omite.
- **Copiloto y sonido**: nada nuevo.
- **Quien actualiza**: ninguna ventana. Solo el punto amarillo en la placa; los premios sin ver dicen `prgNew`. Al abrir Piloto se marcan en `seen`.

## 6. Textos
| Clave | Español | English |
|---|---|---|
| prgPilot | Piloto | Driver |
| prgDiffT | Dificultad | Difficulty |
| prgD1 / prgD1S | Debutante / Rivales tranquilos | Rookie / Relaxed rivals |
| prgD2 / prgD2S | Amateur / Para ritmo de plata | Amateur / For silver pace |
| prgD3 / prgD3S | Profesional / Casi sin errores | Pro / Few mistakes allowed |
| prgD4 / prgD4S | Leyenda / Para ritmo de oro | Legend / For gold pace |
| prgMedals | Medallas | Medals |
| prgRewards | Premios | Rewards |
| prgGold / prgSilver / prgBronze | Oros / Platas / Bronces | Golds / Silvers / Bronzes |
| prgDir | Ida · Regreso | Forward · Reverse |
| prgCups | Campeonatos ganados | Championships won |
| prgNeedM | {n} medallas | {n} medals |
| prgNeed1 | 1 medalla | 1 medal |
| prgNeedS | {n} platas o mejor | {n} silvers or better |
| prgNeedG | {n} oros | {n} golds |
| prgNeedC | Gana en {d} | Win on {d} |
| prgUse / prgUsing | Usar / En uso | Use / In use |
| prgNew | Nuevo | New |
| prgNewMedal | Medalla nueva: {n}/22 | New medal: {n}/22 |
| prgNewLiv | Decoración nueva: {l} | New livery: {l} |
| prgNewLivN | {n} decoraciones nuevas. Míralas en Piloto. | {n} new liveries. See them in Driver. |
| prgL1 a prgL5 | Pizarra, Turquesa, Morado, Naranja, Plata | Slate, Teal, Purple, Orange, Silver |
| prgL6 a prgL10 | Oro, Celeste, Rosa, Lima, Granate | Gold, Sky, Pink, Lime, Maroon |

## 7. Casos límite
- **Almacenamiento lleno**: `prg:v1` se guarda con la misma poda de fantasmas que `saveBest`. Si aún falla, vive en memoria y sin `mig`. Las medallas se reconstruyen de los récords; una copa no se puede reconstruir si se empieza otro campeonato.
- **Datos corruptos**: `prg` que no sea objeto o sin `v:1` se rehace migrando. Niveles fuera de 1 a 3, ids desconocidos y tiempos no finitos se ignoran. `dif` raro = 4.
- **Sin almacenamiento** (modo privado): todo funciona en la sesión, sin errores.
- **Cambio de coche**: las medallas no bajan; la decoración se aplica a los 3.
- **Cambio de idioma**: `prg` guarda ids, nunca textos.
- **Jugador con casi todo**: la placa dice por ejemplo `20/22`, varios premios quedan "Nuevo", sin ventanas ni ráfaga de avisos.
- **Récords borrados a mano**: `prg` conserva las medallas.
- **Récords de física anterior** (`best:v1`, `v2`): el juego ya no los usa y no cuentan.
- **Dos pestañas**: releer `prg` antes de escribir y unir por máximo.
- **Migración a medias** (se cierra la app): sin `mig`, se repite.

## 8. Aceptación
- [ ] Un `champ:v3` sin `dif` a medias carga y sus rivales dan los mismos tiempos que hoy con la misma semilla.
- [ ] Con `dif` 1, 2 y 3, `p.rt` es el de hoy por 1,28, 1,14 y 1,05 (±0,01).
- [ ] La dificultad no cambia medallas, récords, envíos online ni `test/ref-tiempos.js`.
- [ ] Récords de los 3 coches, con y sin lluvia, noche, estación y regreso, migran a la misma medalla que `medalOf` en vivo (muestra de 20).
- [ ] Migrar 200 récords no ejecuta `botTime` y ningún bloque pasa de 50 ms con CPU ×4.
- [ ] Un bronce nuevo enseña Pizarra en la tarjeta de meta; repetirlo no vuelve a avisar.
- [ ] El tramo guiado no escribe `prg`.
- [ ] Las 4 decoraciones de hoy se ven igual píxel a píxel.
- [ ] Piloto y Dificultad en los 5 tamaños: sin solapes, 44 px, teclado, mando y táctil, es y en.
- [ ] Cuota llena y `prg` corrupto: sin errores en consola.
- [ ] La oferta del tutorial sigue igual en un perfil limpio.

## 9. Lo que NO haría
- Cerrar coches, tramos o dificultades. Leyenda se puede elegir desde el primer día.
- Monedas, experiencia, niveles de piloto, retos diarios, rachas, avisos emergentes, confeti.
- Medallas por coche o por clima (más de 400 casillas: nadie las entiende).
- Premios que cambien agarre, potencia o daño.
- Contar el rally completo o la clasificación online como medalla.
- Recalcular medallas con el piloto automático en el menú.

## 10. Dudas para el director
1. ¿Cuatro dificultades, o tres aceptando el hueco del jugador de 1,08? Recomiendo cuatro.
2. El multiplicador 1,00 gana el 98 % de las veces a quien iguala al piloto automático: no hay nada más difícil que hoy. ¿Basta?
3. De noche los umbrales son 3 % más holgados y la física es la misma: es el camino fácil al oro. Lo dejaría así.
4. No medido: si un coche hace el oro más fácil que otro para una persona.
5. ¿"22 oros" (8 a 15 h, estimado) es demasiado? Alternativa: 15 oros.
6. ¿Cuenta un `champ:v1` ganado (versión de 5 tramos)? Lo he contado, por la decisión 1.
7. Los tiempos de las recompensas son estimados: conviene medir con Emilio cuántos intentos le cuesta un oro.

## Decisiones del director (mandan sobre lo anterior; pendientes de aprobación de Emilio)
- Cuatro dificultades con `DIF={1:1.34,2:1.18,3:1.07,4:1}`. Con 1,28, un jugador de ritmo bronce (1,33) no ganaba nunca en la más fácil, y la simulación ni siquiera cuenta su daño. Medido con 4.000 campeonatos, % de ganar / podio:

| Ritmo del jugador | Debutante 1,34 | Amateur 1,18 | Profesional 1,07 | Leyenda 1,00 |
|---|---|---|---|---|
| 1,03 (oro) | 100/100 | 100/100 | 100/100 | 6/100 |
| 1,08 | 100/100 | 100/100 | 84/100 | 0/0 |
| 1,12 | 100/100 | 100/100 | 0/89 | 0/0 |
| 1,20 | 100/100 | 54/100 | 0/0 | 0/0 |
| 1,33 (bronce) | 100/100 | 0/0 | 0/0 | 0/0 |
| 1,36 | 66/100 | 0/0 | 0/0 | 0/0 |
| 1,40 | 0/95 | 0/0 | 0/0 | 0/0 |

- Oro pasa a negro con franjas doradas (`#121316`, `#e0b02e`, `#fff3c4`): dorado entero se confundía con el Amarillo gratis. Lima pasa a verde (`#8fd12a`, `#17181c`, `#ffffff`): en negro casi no se veía.
- 22 oros se queda como meta larga. Un campeonato antiguo ganado cuenta. Los umbrales de noche no se tocan.
- No se añade nada más difícil que hoy hasta saber qué ritmo hacen jugadores reales.
