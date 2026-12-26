# Para seguir con Born to Rally en otra sesión (26 de diciembre de 2026)

Léelo antes de tocar nada. El detalle de cada sistema está en `docs/DEV-UNIDO.md`.

## Dónde está todo

- **Rama de trabajo:** `claude/born-to-rally-jolt-dev`. Última entrega: versión **26.12-A** (`VERSION` en el juego; se ve al final de Opciones y junto a los FPS).
- **`born-to-rally-DEV.html`** es la fuente y se edita directamente (14 MB, un solo HTML con WebGL2 y sin librerías).
- **`index.html`** en esta rama es la **estable**, bastante anterior a la DEV: no tiene Grecia, los nombres por país, el campeonato de 12 ni los arreglos del 25 y 26 de diciembre.
- La rama `main` sirve **otra aplicación** (Business AI) en GitHub Pages. No pisarla.
- `web/` + `node tools/web.js` arman la página web con el juego. `node tools/portal.js crazygames` arma la versión para portales.
- `claude/rally-portadas` (`portadas/taller`): programas para hacer portadas. `tools/video/`: videos cuadro por cuadro.

## Reglas del proyecto

- No tocar la estable sin autorización expresa en el chat. Al pasarla, guardar antes un respaldo en `respaldos/`.
- No publicar en itch.io ni en ningún sitio. Eso lo hace el autor.
- No aplicar nada en Supabase: se entrega el SQL con los pasos. Tablas y funciones nuevas sin borrar ni cambiar las que hay. En el juego sólo va la clave pública.
- En las pruebas, bloquear siempre las peticiones a Supabase.
- Decir qué se comprobó y qué no. Lo que sólo se ve en un aparato real (FPS, rayas de un chip móvil) lo confirma el autor.
- Nada de identificadores de modelos en lo que se sube. No crear pull request si no se pide.

## Decisiones que siguen valiendo

- Estilo low-poly. Lo que más importa después de que se vea bien son los **FPS en tableta**.
- 11 tramos con nombre de país; los repetidos llevan número (Finlandia 2, Suecia 2, España 2). Campeonato de **12** carreras y 6 países; Alemania y Reino Unido quedan fuera.
- Las libreas son premios. Los arcos sólo llevan patrocinadores inventados; los letreros de cuadros junto a la meta se quedan. Sin barra de avance en carrera.
- Hasta 1.5 m fuera de la pista no frena. 5 marchas (Coloso, 6). El mundo va al 80 % de lo que marca el velocímetro (`RITMO`).
- Sin neumáticos a elegir. Parrillas iguales. Tres ambientes: Nuevo (`fac`), Normal (`new`) y Rendimiento (`old`).
- El oro no se debe poder ganar a fondo sin frenar (`test/sin-frenar.test.js`).

## Cómo trabajar

- El HTML tiene líneas base64 enormes: leer con `grep -v base64 … | cut -c1-300`. Nunca usar `grep -o` con comodines sobre él: se queda colgado. Editar con Python y `assert s.count(viejo)==1`.
- Unidades: `K=0.08` m por px, `SP=6` px entre puntos de la pista.
- Pruebas: `. test/bateria.sh` define `$L`, `$C` y `run`.
  - Con `$C` (menú clásico): `rally`, `etapa2`, `etapa3` y `camara-menu` (ésta recibe además el archivo como argumento). Las demás, con `$L`.
  - `rally.test.js` tarda de 10 a 14 minutos: en segundo plano, con 1500 s de margen. Debe dar 253 OK.
  - Con más de 3 pruebas pesadas a la vez, la máquina se satura y salen fallos falsos de tiempo agotado.
  - Si se toca la física: `node test/ref-tiempos.js` contra `test/ref-base.json`, más `sin-frenar`, `orilla`, `salida`, `rivales` y `etapa1`.
- Ver el juego: `OUT=carpeta node tools/ver/cabina.js born-to-rally-DEV.html prefijo` (ruta completa del archivo). También `cielos.js`, `gente.js` y `opciones.js`; `python3 tools/ver/hoja.py salida.png ancho columnas fotos…` las junta.
- Los errores gráficos del chip de la tableta no salen aquí (dibujo por software). `test/imagen.test.js` imita la falta de precisión.
- **Subir `VERSION` en cada entrega** y poner la fecha en el nombre del archivo, para no confundir versiones.

## Última batería (26.12-A)

rally 253, etapa1 48, etapa2 117, etapa3 95, ambiente 65, carros 43, meta 28, repetición 30, rivales 14, orilla 23, táctil 18, y todo bien en imagen, salida, sin-frenar, portal y actualizar. En `6a285bb` y `d270642` pasaron además progresión, garaje, túnel, tramos, suelo, web y el SQL v7; de ésas no se han repetido progresión, garaje, suelo ni web desde los cambios del 26.

## Clasificación online

Proyecto de Supabase del autor con `ranking/supabase-v7.sql` **ya aplicado** y comprobado (Grecia y el rally de cinco responden). La dirección y la clave pública están en `LB_CFG`. No hace falta tocar nada.

## Pendiente

1. **Confirmar la 26.12-A en la tableta:** que no haya rayas en el suelo en Ultra (se corrigió la causa más probable, sin poder reproducirla) y que salirse y volver ya no parezca un salto.
2. Pasar la DEV a la estable, cuando el autor lo diga.
3. **CrazyGames** no recibe juegos hasta el **10 de enero de 2027** y sólo desde una computadora; se envía como «Básico». Portadas y textos en `tools/crazygames/`; videos con `tools/video/portal.sh`. Volver a sacar el juego con `tools/portal.js` antes de enviarlo.
4. **Página propia:** Cloudflare con dominio propio, conectada a GitHub. Al publicarla: `og:image` con la dirección completa, aviso de privacidad, que se instale como app y retos con enlace.
5. Texto de la actualización para itch.io, con lo del 25 y 26 de diciembre.

Ideas ofrecidas y sin autorizar: fantasmas online, modo foto.
