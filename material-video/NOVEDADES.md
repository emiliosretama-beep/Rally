# Born to Rally: qué hay ahora (24 de diciembre de 2026, segunda entrega)

**Versión de estas tomas:** `born-to-rally-DEV.html`, rama `claude/born-to-rally-jolt-dev`, commit `e85dec0`. Es la versión de desarrollo: la estable (`index.html`) y la de itch.io **todavía no
tienen lo de "Lo más nuevo"**. Emilio decide cuándo pasa. No publicar el video como "ya disponible" hasta entonces.

## Lo más nuevo (desde la primera entrega)

**1. Los carros se ensucian.** Salen limpios y se van cubriendo mientras corres. En tierra, de lodo; en arena, de arena; en nieve, de blanco; en asfalto, sólo algo de polvo. Con lluvia y
fuera del camino se ensucian más. Se queda en la parte baja, las ruedas y la defensa: el número y la librea se leen siempre. Es sólo visual, no cambia el manejo.

**2. Siete tramos rehechos a mano**, con subidas, bajadas, saltos y paisaje propio. Los trazados son inventados, inspirados en rallies reales:

| Tramo | Largo | Lo que enseña |
|---|---|---|
| Harjuvaara (Finlandia) | 3,1 km (antes 2,0) | Grava gris y rápida, lomas ciegas, lago y salto de unos 50 m junto a la casa amarilla |
| Tallsjön (Suecia) | 2,8 km | Bosque blanco de escarcha, bancos de nieve, granja roja, lago helado y salto de casi 40 m con letreros de distancia |
| Serra das Fragas (Portugal) | 2,3 km | Tierra clara, arbustos amarillos, rocas, un trozo de asfalto, molinos y salto frente a una ladera con gente |
| Bosque de pinos | 2,4 km | Tres horquillas, cresta con salto, bajada fuerte, aserradero y puente |
| Colinas del norte | 2,6 km | Barranco, muros de piedra, molinos, salto de unos 54 m y final de montaña rusa |
| Valle helado | 2,4 km | Horquillas de bajada, aldea de madera de colores, río y lago helados |
| Puerto de montaña | 2,7 km | Viñas, pueblo de piedra, horquillas entre muros, garganta y bosque cuesta abajo |

**3. Meta nueva.** Al cruzar, la cámara corta y el carro entra derrapando y se para junto al comisario. El panel deja ver el carro, el tiempo, las medallas y Repetir en grande.

**4. Retar a un amigo.** Al terminar un tramo, "Retar" crea un código con tu tiempo, carro, tramo y clima. Tu amigo lo pega en Reto semanal y corre contra tu tiempo. No necesita servidor.

## Lo que ya estaba
- **11 carros en 5 categorías**: Rally 1 (Titán R1, Lince R1), Rally 2 (Nopal R2, Lanza R2), Rally 3 (Fiera R3), Rally 4 (Lino 208, Rayo R4), Rally Legend (Coloso 85, Centella 82, Saeta 74, Coyote 84).
- **11 tramos**, de ida o de regreso: los siete de arriba más Dunas rojas, Riudecanyes, Col des Lacets y Vallserena. Grava, asfalto, nieve y arena; 4 estaciones; día o noche; seco, lluvia o nieve.
- **Campeonato** de 10 tramos en 5 países con 4 dificultades (Debutante, Amateur, Profesional, Leyenda), Rally de 5 y tramo suelto. **Reto semanal**, el mismo para todos.
- **Daños** que se ven y afectan al manejo; en el campeonato pasan de un tramo a otro, con asistencia para reparar.
- **Repetición** con cámaras de TV, helicóptero, persecución, cabina y cámara lenta. Copiloto con voz en español e inglés. Medallas y libreas que se ganan jugando.
- Semáforo y arco de salida, público, bengalas, carpas, cabina propia y sonido de motor distinto en cada carro (sintetizado).

## Lo que se quitó o cambió
- La barra de avance al manejar. Ya no hay que seguir manejando hasta el comisario al terminar.
- El ritmo real es un 20 % más pausado; el velocímetro marca lo mismo.

## Cómo fijar la suciedad desde código (para la horquilla de Montecarlo)
- `S.mud`: de 0 (limpio) a 1 (cubierto). `S.mudC=null` después de cambiar de carro, tramo o clima, para que se recalcule el color. El juego la sube solo en cada `tick(FIX)`, así que **hay que
  fijarla después de los tick y antes de `render()`**. `startRace()` la pone en 0. En la repetición crece poco a poco: usa `S.mode==='run'`.
- El color sale de `sucioCol(S.st)`. **Col des Lacets es asfalto y ahí no nieva mientras corres: en el juego el carro sólo agarra polvo gris (hasta 0,34), no queda blanco.** Para que salga blanco
  en la toma hay que poner a mano `S.mudC=[0.86,0.90,0.97]`; es un efecto para el video, no lo que hace el juego. Una horquilla nevada en la que sí pasa de verdad: Valle helado, metros 422 a 453 y 568 a 600.
- Ejemplo hecho: `mud:[0,1]` en `tools/video/tomas.js` (tomas 22 y 23).

## Revisión del guion
| Frase | ¿Es cierta? |
|---|---|
| "Race on gravel, it comes out filthy." | Sí |
| "Race on snow, it comes out white." | Sí, sobre todo la mitad de abajo; la librea se sigue viendo |
| 11 carros, antes 3 | Sí |
| Reto semanal · Repeticiones · 4 dificultades | Sí (las dificultades, en el campeonato) |
| El daño pasa de tramo a tramo | Sólo en el campeonato |
| Retar a un amigo con un código | Sí, en la versión de desarrollo |
| Somos los únicos con copiloto | **No decirlo**: otros juegos de rally también lo anuncian |

## Qué está probado y qué no
- Todo pasa las pruebas automáticas en Chromium. **Sin probar en iPhone, iPad ni Mac reales.**
- **La clasificación online necesita que Emilio aplique un SQL en Supabase.** No anunciarla como activa hasta que lo confirme. Por eso no se ve en las tomas 18 y 32.

## Cuidado al publicar
- No usar nombres de marcas ni de carros reales: en el juego son inventados.
- Los cuatro Rally Legend (tomas 12 a 15 y 20) se parecen mucho a clásicos reales. Se recomendó no usarlos hasta cambiarles rasgos; según tu mensaje, Emilio decidió que sí salen.
