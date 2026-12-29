# Voz «Gemini C» del copiloto en español (sólo para la DEV)

Elegida por el autor el 29 de diciembre de 2026. **No pasarla a una versión publicada** hasta aclarar los términos de Google: no dicen con claridad si estos audios pueden ir en un juego publicado.

- Modelo `gemini-3.8-flash-tts`, voz de catálogo `es-es-concierge-12`, capa gratis. Audios originales en `emiliosretama-beep/rea`, carpeta `voces-gemini/` (tandas 1b, 2, 3, 4 y 5).
- **Los audios no van en este repositorio**, que es público (lo pidió el autor). `vo-es.json` (67 clips en mp3 mono de 48 kbps y base64, para reemplazar `VO_DATA.es`) está guardado en la página privada «Voces del copiloto» del autor, como `guardado/vo-es-gemini-c.json`. Se pone en el juego con `tools/voces/pon_voz.py`. El inglés no cambia.
- Las uniones dicen «para» en vez de «y»; las claves siguen siendo `yL1`, `yR3`…
- Claves nuevas: `tun` («Túnel») y `ytun` («Para túnel»). Para que suenen, el juego debe devolver `tun` en `noteKeys`; en inglés aún no existen.
- Para volver a empaquetar desde los WAV recortados: `pack.py <carpeta> - <html>` (el guion conserva el inglés del html).
