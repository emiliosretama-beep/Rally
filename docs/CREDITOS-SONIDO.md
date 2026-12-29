# Sonidos de motor: de dónde salen

Grabaciones reales de Freesound, casi todas con licencia **CC0 1.0** (dominio público: se pueden usar, cambiar y vender sin pedir permiso ni dar crédito). **La de la cabina es CC BY 3.0:** también se puede vender, pero hay que dar crédito. Ya sale en Opciones, junto a la versión; ponerlo también en la página de itch.io. Licencia comprobada en la página de cada una el 29 de diciembre de 2026. Se bajó la vista previa de alta calidad.

| Uso en el juego | Página | Autor |
|---|---|---|
| **Dentro de un auto de rally (cabina)**, CC BY 3.0, «Interior Rally Racing Car», cambiada | https://freesound.org/s/193679/ | efksound |
| Turbo de 4 con micrófonos pegados al motor | https://freesound.org/s/669622/ | TheLittleCrow |
| Grava bajo el piso, desde dentro | https://freesound.org/s/784177/ | loganzsound |
| Bóxer de 4 en banco de potencia, subiendo y bajando de vueltas | https://freesound.org/s/183654/ | dezoris |
| Seis cilindros turbo en banco de potencia | https://freesound.org/s/496171/ | editboy23 |
| Cuatro cilindros de carburador, bajo el cofre | https://freesound.org/s/141240/ | lovretta |
| Limitador de salida de un bóxer turbo | https://freesound.org/s/369797/ | t33kno |
| Truenos grandes, **CC BY 4.0**, cambiado (crédito en Opciones y en itch.io) | https://freesound.org/s/873008/ | klankbeeld |
| Explosiones sueltas de una subida de montaña | https://freesound.org/s/814880/ | monte32 |
| Explosiones de escape (antilag) | https://freesound.org/s/797835/ | modusmogulus |

De la colección gratuita **#GameAudioGDC de Sonniss** (licencia leída completa el 29 de diciembre de 2026: permite usarlos en juegos, también comerciales, en proyectos ilimitados y sin dar crédito; no permite venderlos sueltos ni decir que son propios):

| Uso en el juego | Grabó |
|---|---|
| Auto de rally con el micrófono en el escape, a fondo y soltando (`rally`) | Pole Position |
| Silbido de la caja de un auto de rally clásico (`silbo`) | Pole Position |
| Seis cilindros opuestos de los setenta, a bordo (`flat6`) | Pole Position |
| Bóxer turbo: escape a 5000 vueltas y bajada (`subaru`) | Soundholder |

Los archivos originales no se guardan en el repositorio.

Las marcas de los autos grabados no se nombran dentro del juego.

Para rehacerlos: `tools/motor/banco.py` (sigue las vueltas y corta los bucles, un motor por carpeta `b_<motor>`) y luego `tools/motor/armar.py` (los junta y escribe `motor-data.js`).
