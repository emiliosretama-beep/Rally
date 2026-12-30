# Voz «Gemini C» del copiloto en español

Elegida por el autor el 29 de diciembre de 2026. Los términos de Google no dicen con claridad si estos audios pueden ir en un juego publicado.

- Modelo `gemini-3.8-flash-tts`, voz de catálogo `es-es-concierge-12`, capa gratis. Audios originales en `emiliosretama-beep/rea`, carpeta `voces-gemini/` (tandas 1b, 2, 3, 4 y 5).
- **Los audios no van en este repositorio**, que es público (lo pidió el autor). `vo-es.json` (67 clips en mp3 mono de 48 kbps y base64, para reemplazar `VO_DATA.es`) está guardado en la página privada «Voces del copiloto» del autor, como `guardado/vo-es-gemini-c.json`. Se pone en el juego con `tools/voces/pon_voz.py`. El inglés no cambia.
- Las uniones dicen «para» en vez de «y»; las claves siguen siendo `yL1`, `yR3`…
- Claves nuevas: `tun` («Túnel») y `ytun` («Para túnel»). Para que suenen, el juego debe devolver `tun` en `noteKeys`; en inglés aún no existen.
- Para volver a empaquetar desde los WAV recortados: `pack.py <carpeta> - <html>` (el guion conserva el inglés del html).

## Inglés

- Elegida por el autor el 30 de diciembre de 2026: mismo modelo, voz de catálogo `en-gb-training-12`. 67 clips con las mismas claves que el español (uniones completas «into …», `tun` y `ytun`).
- Audio fuera del repositorio: página privada «Voces del copiloto», `guardado/vo-en-gemini.json` (para `VO_DATA.en`).
- `yL1`…`yR6` se subieron 2 semitonos con `rubberband=pitch=1.122:formant=preserved`, porque salieron más graves que las curvas sueltas. En las frases de meta se acortaron las pausas.
- El efecto de casco lo pone el juego; los clips van limpios.
- El autor decidió el 30 de diciembre usar las dos voces también en la versión pública. La duda sobre los términos de Google sigue abierta.
