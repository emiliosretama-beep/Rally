# Lista de "terminado" (escrita antes de programar)

| # | Criterio | Cómo se comprueba |
|---|---|---|
| 1 | La estable no cambia | `sha256sum index.html` = `e13497971abec625a863913be79d3e7a8e0669249ed62771c23ec9ee8b927ffb` y sus pruebas (`test/rally.test.js`) pasan |
| 2 | Las 11 pistas, con el mismo trazado, nombres, sólidos, notas, física y medallas, de ida y de regreso | `test/pistas.test.js` compara los datos de los dos juegos |
| 3 | El piloto automático hace el mismo tiempo exacto en los dos juegos | `test/pistas.test.js` |
| 4 | "Ambiente original" se ve igual que la estable, píxel a píxel | `test/original.test.js` |
| 5 | Ambiente nuevo visible en las 11 pistas | `test/fotos.js`: antes/después de cada una |
| 6 | Carga y pinta en todas las estaciones, día/noche, seco/lluvia, sin errores | `test/condiciones.test.js` |
| 7 | FPS en vista móvil no notablemente peor (objetivo: -15 % como mucho en Media) | `test/fps.test.js`, los dos juegos en el mismo equipo |
| 8 | Controles y HUD legibles a 360 px y en horizontal | `test/interfaz.test.js` y capturas |
| 9 | Interruptor de ambiente en Opciones y en Pausa, sin perder la carrera | `test/interfaz.test.js` |
| 10 | Nada del otro juego en el código | búsqueda de su nombre, dominio y archivos; todo se genera con código propio |
