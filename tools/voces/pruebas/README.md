# Pruebas de voz del copiloto (29 de diciembre de 2026)

Programas de trabajo y muestras de las dos voces españolas candidatas con licencia comercial. No forman parte del juego.

- Modelos: Qwen3-TTS-12Hz-1.7B VoiceDesign (diseño) y Base (clips), Apache-2.0. Comprobación: faster-whisper small, MIT.
- Voces inventadas a partir de texto (`disenos.py`); no imitan a nadie.
- `muestras/es_esF_21.*`: grave y firme; al armar los clips se acelera con `atempo=1.15`. `muestras/es_esD_11.*`: más aguda y rápida. `.c` = tono tranquilo, `.u` = tono urgente, de la misma toma. Para `clona.py` hay que pasarlas a WAV en `ref/`.
- Texto de esas muestras: `ES_C` y `ES_U` en `disenos.py`.
- `motor.js` graba el motor real del juego y `mezcla.js` mezcla por la misma cadena (bloquea Supabase). `corta.py` parte en clips un audio con varias notas.
- Descartada F 23: repetía la última palabra de la muestra («cincuenta») al empezar varios clips.
- Las voces de Gemini que escuchó el autor están en otro repositorio. No pasarlas a una versión publicada: sus términos no aclaran si se puede.
