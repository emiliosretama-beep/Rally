# Born to Rally: qué hay ahora (24 de diciembre de 2026)

Versión buena: `index.html`, rama `claude/born-to-rally-jolt-dev`, commit `85d3052` (la estable). La de itch.io cambia cuando Emilio suba el zip nuevo.

## En el juego
- **11 carros en 5 categorías** (la estable anterior tenía 3 carros):
  - Rally 1: Titán R1, Lince R1 · Rally 2: Nopal R2, Lanza R2 · Rally 3: Fiera R3 · Rally 4: Lino 208, Rayo R4
  - Rally Legend: Coloso 85, Centella 82, Saeta 74, Coyote 84
- **11 tramos**, de ida o de regreso: Bosque de pinos, Valle helado, Puerto de montaña, Dunas rojas, Colinas del norte, Riudecanyes, Col des Lacets, Tallsjön, Serra das Fragas, Harjuvaara y Vallserena.
- **Superficies**: grava, asfalto, nieve y arena. **Clima**: 4 estaciones, día o noche, seco o con lluvia o nieve (Valle helado, Col des Lacets y Tallsjön, siempre en invierno).
- **Daños** visibles que afectan al manejo. En el campeonato pasan de un tramo a otro, con asistencia para reparar.
- **Campeonato** de 10 tramos en 5 países con **4 dificultades**: Debutante, Amateur, Profesional y Leyenda. También Rally de 5 y tramo suelto.
- **Reto semanal**: cada lunes cambian tramo, carro (Titán, Nopal o Lino) y clima.
- **Repetición** con cámaras de TV, helicóptero, persecución y cabina, y cámara lenta.
- **Recompensas**: medallas y libreas que se ganan jugando.
- **Salida con semáforo y arco**, público, bengalas y carpas. Cabina propia en cada carro. Un motor distinto por carro (sintetizado, no son grabaciones de carros reales).
- **Clasificación online** nueva de los 11 carros, por carro, por categoría o todos juntos.

## Lo que se quitó o cambió
- La barra de avance al manejar. El estilo gráfico es ahora low-poly con luz cálida.
- El ritmo real es un 20 % más pausado; el velocímetro sigue marcando lo mismo.

## Qué está probado y qué no
- Todo lo de arriba pasa las pruebas automáticas en Chromium.
- **La clasificación online (también la del reto) necesita que Emilio aplique un SQL en Supabase.** No anunciarla como activa hasta que lo confirme.
- Sin probar en iPhone, iPad ni Mac reales.

## Cuidado al publicar
- No usar nombres de marcas ni de carros reales: en el juego son inventados.
- Los cuatro Rally Legend (tomas 12 a 15, y aparecen en la 20) **se parecen mucho a clásicos reales**. Se recomienda no usarlos en el anuncio, o darles poco protagonismo, hasta cambiarles rasgos. Lo decide Emilio.

## Revisión del guion
| Frase | ¿Es cierta? |
|---|---|
| 11 carros, antes 3 | Sí |
| Reto semanal | Sí; su clasificación, cuando se aplique el SQL |
| Repeticiones | Sí |
| 4 dificultades | Sí, en el campeonato |
| El daño pasa de tramo a tramo | Sólo en el campeonato |
| Un motor por carro | Sí, sintetizados |
