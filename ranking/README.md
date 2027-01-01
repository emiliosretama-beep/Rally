# Clasificación online de Born to Rally

El juego guarda los mejores tiempos de todos los jugadores en una base de datos gratuita de
[Supabase](https://supabase.com). Hay una tabla por tramo (TC1–TC11, de ida) y otra para el Rally completo, por temporada.
Cada jugador aparece una sola vez por tabla, con su mejor tiempo, el coche y las condiciones.

Mientras `LB_CFG` (en `index.html`) esté vacío, el juego funciona igual que antes: sin botón de
clasificación y sin conexiones a internet.

## Ligas de amigos (`supabase-v9.sql`, para la 28.12-A)

Va **encima de la v7** (y de la v8, en cualquier orden). Crea dos tablas y cinco funciones `rally9_*`; no cambia nada de lo que hay.

1. Supabase → **SQL Editor** → **New query** → pega todo `ranking/supabase-v9.sql` → **Run** (*Success*).
2. `select count(*) from public.rally9_leagues;` debe responder **0** la primera vez.

- Mientras no esté, el juego dice «Las ligas todavía no están activas» y todo lo demás sigue igual.
- Se prueba con `bash test/sql-v9.test.sh` y, de punta a punta, con `node test/ligas.test.js`.

## Carro nuevo: Súbito Imperio (`supabase-v8.sql`, para la 27.12-C)

Va **encima de la v7** y sólo suma 24 filas. No cambia funciones, tiempos ni los límites de los otros carros.

1. Supabase → **SQL Editor** → **New query** → pega todo `ranking/supabase-v8.sql` → **Run** (*Success*).
2. `select count(*) from public.rally6_boards;` debe responder **332**.

- Se puede pegar antes de subir el juego nuevo: a la versión anterior no le afecta. Si no está, el carro nuevo se puede correr, pero sus tiempos no se guardan en línea.

## Grecia en lugar de Dunas rojas (`supabase-v7.sql`, para la versión DEV del 25 de diciembre)

Va **encima de la v6** y sólo suma: 44 filas (Petrovouni y el Rally clásico nuevo) y tres funciones `rally7_*`. No cambia tablas, tiempos ni funciones: la versión con Dunas rojas sigue funcionando igual, y los otros diez tramos comparten tiempos.

1. Supabase → **SQL Editor** → **New query** → pega todo `ranking/supabase-v7.sql` → **Run** (*Success*).
2. `select count(*) from public.rally6_boards;` debe responder **308**.

- Pégalo **antes** de subir el juego nuevo. Si no está, los diez tramos de siempre siguen mandando sus tiempos a la v6; Grecia y el Rally clásico avisan que su tabla aún no está activa.
- El Rally clásico nuevo es la tabla `rally2`. La semana del reto que era de Dunas rojas se guarda aparte (`semana + 1000000`).
- Se genera con `node test/medir-limites.js > test/limites-v7.json && node ranking/generar-v7.js` y se prueba con `test/sql-v7.test.sh`.

## Temporada con los tramos rehechos (`supabase-v6.sql`, para la versión DEV del 24 de diciembre)

Igual que la de abajo, con tablas `rally6_*` vacías, los límites de los siete tramos rehechos y dos datos más al llegar a la meta: quién va delante y a cuántos rebasas.

1. Supabase → **SQL Editor** → **New query** → pega todo `ranking/supabase-v6.sql` → **Run** (*Success*).
2. `select count(*) from public.rally6_boards;` debe responder **264**.

**Si ya pegaste la v6 antes de los arreglos de la auditoría o de rehacer Montecarlo (24 de diciembre: cambiaron Harjuvaara, Serra das Fragas, Colinas del norte, Tallsjön y Col des Lacets), pégala otra vez:** actualiza los límites y no borra tiempos. Los que se hubieran
guardado con los trazados anteriores se quedarían en la tabla.

**Si todavía no aplicaste la v5 y vas a subir ya esta versión, aplica sólo la v6.** La v5 es para la versión que está hoy en `index.html`. Pueden convivir y ninguna borra nada.
Se genera con `node test/medir-limites.js > test/limites-v6.json && node ranking/generar-v6.js` y se prueba con `test/sql-v6.test.sh`.

**Proyecto nuevo de Supabase:** el que usaba el juego se borró el 24 de diciembre. El DEV ya usa el nuevo (`okoeddyqqciilpyncpmq`), con el SQL aplicado; la versión de `index.html` todavía apunta al borrado y no tiene clasificación. En uno vacío se pega primero `supabase.sql` y después `supabase-v6.sql` (o los dos seguidos en la misma consulta), y se conecta con
`node tools/conectar.js <dirección> <clave pública>`.

## Temporada de los 11 carros (`supabase-v5.sql`, para la versión de `index.html`)

Tablas nuevas y vacías para los 11 carros, en seco y en mojado, en los 11 tramos y el rally de cinco (264), más el reto semanal.
En el juego se ven todos juntos, por categoría o por carro; cada piloto sale una vez, con su mejor tiempo.

1. Supabase → **SQL Editor** → **New query** → pega todo `ranking/supabase-v5.sql` → **Run** (*Success*).
2. Comprueba con esta consulta; debe responder **264**:

   ```sql
   select count(*) from public.rally5_boards;
   ```

3. Abre el juego, corre un tramo de ida y mira que la tarjeta de meta enseñe tu puesto.

- Sólo necesita `supabase.sql`, que ya está aplicado. **No hacen falta** `supabase-v3.sql` ni `supabase-v4-reto.sql`: quedan sustituidos.
- No borra ni cambia nada: los tiempos viejos siguen en sus tablas, pero el juego ya no las lee ni les manda nada. No se copian: el ritmo cambió.
- Si el juego sale antes que el SQL no pasa nada: avisa de que la clasificación aún no está activa y guarda el récord en el aparato.
- Las versiones ya publicadas siguen usando sus tablas de siempre hasta que subas la nueva.
- Si cambias la física o un tramo: `node test/medir-limites.js > test/limites-v5.json && node ranking/generar-v5.js`, y vuelve a pegar el SQL.
- Prueba: `node test/envios-reales.js envios.json`, `VOLCADO=reto.json node test/reto.test.js` y `bash test/sql-v5.test.sh envios.json reto.json`.

Moderación (los nombres se guardan en `rally_players`):

```sql
delete from rally5_scores where player in (select id from rally_players where name = 'Tramposo');
delete from rally5_weekly where player in (select id from rally_players where name = 'Tramposo');
```

## Puesta en marcha (unos 10 minutos)

1. Entra en <https://supabase.com>, pulsa **Start your project** e inicia sesión con GitHub.
2. **New project**: nombre `born-to-rally`, genera una contraseña de base de datos (guárdala, aunque el
   juego no la usa), la región más cercana a tus jugadores y el plan **Free**.
3. Cuando el proyecto esté listo: **SQL Editor** → **New query** → pega todo `ranking/supabase.sql` →
   **Run**. Debe responder *Success*.
4. Pulsa **Connect** (arriba) o ve a **Project Settings → API Keys** y copia:
   - la **Project URL** (`https://xxxxxxxx.supabase.co`);
   - la clave pública: **publishable key** (`sb_publishable_…`) o, en proyectos antiguos, la **anon key**.

   Nunca uses la *secret key* ni la *service_role key*: esas dan acceso total.
5. Pon los dos valores en `index.html`:

   ```js
   const LB_CFG={url:'https://xxxxxxxx.supabase.co',key:'sb_publishable_…'};
   ```

6. Vuelve a subir el zip a itch.io (ver el README principal).

La clave pública puede ir dentro del juego: con ella solo se pueden llamar las tres funciones de
`supabase.sql`. Las tablas no se pueden leer ni modificar directamente.

## Temporada 2 (física nueva, noviembre de 2026)

Con la física nueva los tiempos ya no se comparan con los de antes, así que el juego manda sus tiempos a
tableros nuevos con el prefijo `s2:` (`s2:bosque`, …, `s2:riudecanyes` y `s2:rally`). **Para activarla:**

1. Supabase → **SQL Editor** → **New query** → pega todo `ranking/supabase.sql` → **Run** (*Success*).
   Sólo añade los tableros nuevos y actualiza `rally_submit`; no borra ni cambia ningún tiempo de la
   temporada 1, que se queda guardada en los tableros sin prefijo.
2. Hazlo **antes** de subir la versión nueva a itch.io. Si el juego nuevo sale antes, sus tiempos se
   rechazan (el servidor no conoce los tableros `s2:`) hasta que ejecutes el SQL.

Los límites de la temporada 2 se midieron igual que los de la 1 (bot más rápido × 0,72, en las 16
condiciones). El SQL se probó en un PostgreSQL 16 local: tiempo válido, tiempo imposible, tablero
desconocido, rally de la temporada 2 y rally de la temporada 1.

## Tramos del campeonato: TC7–TC11 (noviembre de 2026)

El juego manda también los tiempos de los cinco tramos del campeonato, desde el juego libre y desde el campeonato:
`s2:montecarlo` (TC7 Col des Lacets), `s2:suecia` (TC8 Tallsjön), `s2:portugal` (TC9 Serra das Fragas),
`s2:finlandia` (TC10 Harjuvaara) y `s2:vallserena` (TC11 Vallserena). El regreso de un tramo no tiene tabla (es otro
recorrido). **Para activarlo:**

1. Supabase → **SQL Editor** → **New query** → pega todo `ranking/supabase.sql` → **Run** (*Success*).
   Sólo añade las cinco tablas nuevas; no borra ni cambia ningún tiempo.
2. Mejor **antes** de subir la versión nueva a itch.io. Si el juego nuevo sale antes no pasa nada grave: en esos cinco
   tramos la tarjeta de meta no enseña el puesto (el servidor aún no conoce sus tablas) y la pestaña sale vacía, hasta
   que ejecutes el SQL. El resto de tramos funciona como siempre.

Límites medidos como los demás (bot más rápido de los 3 coches en todas sus condiciones × 0,72; Montecarlo y Suecia,
sólo invierno). El SQL se probó en un PostgreSQL 16 local encima de la base de antes: el tiempo que ya había se conserva,
los cinco tramos aceptan un tiempo válido, se rechazan un tiempo imposible, puntos de control de menos y un tablero
desconocido, el Rally clásico sigue funcionando y el SQL se puede ejecutar dos veces seguidas.

## Clasificación justa: por tramo, coche y clima (sustituida por la temporada nueva)

Cada tramo de ida pasa a tener **6 tablas**: Rally 1, Rally 2 y Lino, cada uno en seco y en mojado (lluvia o nieve
cayendo). Son 66 en total. Va en un archivo aparte, `ranking/supabase-v3.sql`, que sólo **añade** dos tablas
(`rally3_boards`, `rally3_scores`) y dos funciones (`rally3_submit`, `rally3_top`). No borra ni cambia nada de lo actual, y
la versión publicada del juego sigue funcionando igual. El Rally clásico se queda en su tabla de siempre.

**Para activarla:**

1. Supabase → **SQL Editor** → **New query** → pega todo `ranking/supabase-v3.sql` → **Run** (*Success*). Se puede
   ejecutar más de una vez. Necesita que `ranking/supabase.sql` ya esté aplicado (lo está si la clasificación funciona hoy).
2. Comprueba que quedó bien con esta consulta; debe responder **66**:

   ```sql
   select count(*) from public.rally3_boards;
   ```

3. Abre el juego DEV, corre un tramo de ida y mira que la tarjeta de meta enseñe tu puesto.
4. **Decide si quieres conservar los tiempos actuales en las tablas nuevas.** Nacen vacías. Al final del SQL hay un bloque
   comentado que copia los tiempos de la temporada 2 a la tabla de su coche y su clima, sin borrar los originales. Para
   usarlo, copia esas líneas en una consulta nueva, quita los `-- ` del principio y pulsa **Run**. Ojo: hasta ahora sólo se
   guardaba el mejor tiempo de cada jugador por tramo, así que se copia uno por tramo, no uno por coche.

No hay prisa: si el servidor aún no tiene lo nuevo, el juego se da cuenta solo y usa la clasificación anterior.

**Qué comprueba** (además del nombre y de los 40 s entre tramos): un tiempo mínimo propio de cada tramo, coche y clima (el
mejor del piloto automático × 0,72); que estén todos los puntos de control; que ni la salida, ni ningún trozo de 40 m, ni
ninguno de 400 m sean más rápidos de lo posible; que los parciales no sean todos iguales, y que el clima declarado
coincida con las condiciones. Los límites se miden con `node test/medir-limites.js`, y el SQL se prueba con
`bash test/sql-v3.test.sh` en un PostgreSQL 16 local. Si cambias la física o un tramo, hay que volver a medirlos.

**Para deshacerla** (borra los tiempos nuevos, no los de siempre):

```sql
drop function public.rally3_submit(uuid, text, text, text, boolean, int, text, int[]);
drop function public.rally3_top(text, text, boolean, uuid, int);
drop table public.rally3_scores, public.rally3_boards;
```

## Reto semanal (sustituido por la temporada nueva)

Cada lunes a las 00:00 UTC cambian el tramo, el coche y el clima, iguales para todos. Va en `ranking/supabase-v4-reto.sql`, que
sólo **añade** la tabla `rally4_weekly` y cuatro funciones `rally4_…`. No borra ni cambia nada de lo actual.

**Para activarlo:**

1. Aplica antes `ranking/supabase-v3.sql` (el reto usa su validación y sus límites).
2. Supabase → **SQL Editor** → **New query** → pega todo `ranking/supabase-v4-reto.sql` → **Run** (*Success*). Se puede repetir.
3. Comprueba con esta consulta que sale el reto de esta semana, el mismo que enseña el juego:

   ```sql
   select public.rally4_week(now()) as semana, c.* from public.rally4_challenge(public.rally4_week(now())) c;
   ```

Mientras no lo apliques, el reto funciona igual con el récord de cada dispositivo, y los tiempos van a la tabla normal del tramo.
Cada pasada del reto cuenta también en la tabla normal. El servidor decide la semana: no acepta tiempos de otra (sólo da dos horas
de margen al cambiar). Para deshacerlo: `drop function public.rally4_top, public.rally4_submit, public.rally4_challenge,
public.rally4_week; drop table public.rally4_weekly;` (borra las clasificaciones del reto).

## Qué comprueba el servidor

- **Tiempo mínimo por tramo**: el piloto automático más rápido (cualquier coche y condición) × 0,72.
  Por debajo de eso se rechaza.
- **Puntos de control**: el juego manda el tiempo de cada punto de control de 40 m. Tienen que estar
  todos, en orden y a una velocidad posible (menos de 240 km/h).
- **Rally**: los cinco tiempos tienen que ser creíbles y sumar el total.
- **Ritmo**: nadie termina dos tramos en menos de 40 s reales, ni dos rallies en menos de lo que dura uno.
- **Nombres**: de 2 a 14 letras, números, espacios o `_ . -`, con un filtro básico de groserías.

Esto frena casi todas las trampas fáciles. En un juego de navegador no se puede impedir al 100 %:
alguien con conocimientos podría fabricar una pasada creíble. Para esos casos queda el borrado a mano.

## Moderación (en el SQL Editor)

```sql
-- ver los 20 mejores de un tramo
select p.name, s.time_ms, s.car, s.cond, s.created_at from rally_scores s
  join rally_players p on p.id = s.player where s.board = 'bosque' order by s.time_ms limit 20;

-- borrar todos los tiempos de un jugador
delete from rally_scores where player in (select id from rally_players where name = 'Tramposo');

-- cambiar el nombre de un jugador
update rally_players set name = 'Piloto' where name = 'NombreFeo';
```

## Notas

- Si cambias la longitud de un tramo o la física de los coches, actualiza `min_ms` y `cp_count` de ese
  tramo en `rally_boards` (están al principio de `supabase.sql`; el número de puntos de control es la
  longitud del tramo en metros ÷ 40, sin decimales).
- Supabase pausa los proyectos gratuitos que pasan una semana sin actividad. Si eso ocurre, el juego
  muestra "Sin conexión con la clasificación" y todo lo demás sigue funcionando. Se reactiva desde el
  panel de Supabase.
- El identificador de cada jugador se guarda en su navegador. Si borra los datos del navegador o
  juega en otro dispositivo, aparece como un jugador nuevo.
- `supabase-v10.sql` suma las tablas de los tramos y carros nuevos y `rally10_on()`. Necesita v7, v8 y v9. Se prueba con `bash test/sql-v10.test.sh`.
- `supabase-v11.sql` guarda la repetición de quien va primero en el reto semanal (`rally11_put`, `rally11_get`). Necesita v7. Se prueba con `bash test/sql-v11.test.sh`.
- `supabase-v12.sql` suma las tablas de Argentina (Vado del Tala, Paso del Cóndor y Cuesta Giulio; 96 filas) y `rally12_on()`. Necesita v7 a v10. Lo escribe `generar-v12.js` con `test/limites-v12.json`; se prueba con `bash test/sql-v12.test.sh`. **Con la tabla abierta, no cambiar el trazado de esos tramos**: si hace falta, tabla nueva, como `portugal2`.
