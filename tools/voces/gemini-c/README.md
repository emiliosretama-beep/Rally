# Voz «Gemini C» del copiloto en español (sólo para la DEV)

Elegida por el autor el 29 de diciembre de 2026. **No pasarla a una versión publicada** hasta aclarar los términos de Google: no dicen con claridad si estos audios pueden ir en un juego publicado.

- Modelo `gemini-3.8-flash-tts`, voz de catálogo `es-es-concierge-12`, capa gratis. Audios originales en `emiliosretama-beep/rea`, carpeta `voces-gemini/` (tandas 1b, 2, 3, 4 y 5).
- `clips/`: 67 clips sin efecto, recortados. `vo-es.json`: los mismos en mp3 mono de 48 kbps y base64, para reemplazar `VO_DATA.es`. El inglés no cambia.
- Las uniones dicen «para» en vez de «y»; las claves siguen siendo `yL1`, `yR3`…
- Claves nuevas: `tun` («Túnel») y `ytun` («Para túnel»). Para que suenen, el juego debe devolver `tun` en `noteKeys`; en inglés aún no existen.
- Para volver a empaquetar: pasar `clips/` a WAV y usar `pack.py <carpeta> - <html>` (el guion conserva el inglés del html).

**Los audios no están en este repositorio** (29 de diciembre de 2026): es público, y el autor pidió quitarlos hasta aclarar la licencia. La versión del repositorio usa la voz de antes; la copia privada de pruebas del autor lleva ésta, puesta con `tools/voces/pon_voz.py`. Si se pierde `vo-es.json`, se saca del bloque `vo-data` de esa página privada.
