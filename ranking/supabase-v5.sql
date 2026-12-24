-- Born to Rally · clasificación de los 11 carros y reto semanal (temporada nueva) · PostgreSQL / Supabase
-- Pega este archivo en Supabase → SQL Editor → Run. Sólo necesita que supabase.sql ya esté aplicado (lo está si la
-- clasificación funcionaba). No hace falta aplicar antes supabase-v3.sql ni supabase-v4-reto.sql.
-- Qué hace: crea las tablas rally5_boards, rally5_scores y rally5_weekly y las funciones rally5_…
-- No borra nada (no hay drop, truncate ni delete) y no cambia las tablas ni las funciones que ya existen.
-- Se puede repetir sin perder tiempos: todo usa "if not exists", "or replace" u "on conflict".
-- Los tiempos de antes se quedan guardados en sus tablas; no se copian porque el ritmo del juego cambió.
-- Este archivo lo escribe ranking/generar-v5.js: para cambiar los límites, no lo edites a mano.

create table if not exists public.rally5_boards (
  stage    text    not null,          -- tramo de ida ('bosque', ...) o 'rally' (el rally clásico de 5 tramos)
  car      text    not null,
  wet      boolean not null,          -- false = seco, true = mojado (lluvia o nieve cayendo)
  min_ms   int     not null,          -- tiempo mínimo creíble
  cp_count int,                       -- puntos de control de 40 m (null en 'rally')
  first_ms int,                       -- primer punto de control, desde parado
  seg_ms   int,                       -- 40 m más rápidos
  win_ms   int,                       -- 400 m más rápidos
  primary key (stage, car, wet)
);

-- Medidos con el piloto automático (test/medir-limites.js): mejor tiempo × 0,72; salida × 0,70; 40 m × 0,60; 400 m × 0,65
insert into public.rally5_boards (stage, car, wet, min_ms, cp_count, first_ms, seg_ms, win_ms) values
  ('asfalto', 'centella', true, 100400, 53, 2513, 1090, 15256),
  ('asfalto', 'centella', false, 91500, 53, 2191, 990, 13968),
  ('asfalto', 'coloso', true, 96400, 53, 2233, 1045, 14703),
  ('asfalto', 'coloso', false, 87500, 53, 1967, 950, 13403),
  ('asfalto', 'coyote', true, 102900, 53, 2506, 1120, 15613),
  ('asfalto', 'coyote', false, 94200, 53, 2317, 1025, 14365),
  ('asfalto', 'fiera', true, 103200, 53, 2527, 1140, 15600),
  ('asfalto', 'fiera', false, 94100, 53, 2443, 1045, 14326),
  ('asfalto', 'lanza', true, 99100, 53, 2373, 1085, 15093),
  ('asfalto', 'lanza', false, 90600, 53, 2226, 995, 13813),
  ('asfalto', 'lince', true, 91200, 53, 2128, 1005, 13982),
  ('asfalto', 'lince', false, 83400, 53, 1981, 925, 12747),
  ('asfalto', 'lino', true, 108100, 53, 2779, 1185, 16322),
  ('asfalto', 'lino', false, 97800, 53, 2464, 1090, 14976),
  ('asfalto', 'r1', true, 91200, 53, 2121, 1005, 13988),
  ('asfalto', 'r1', false, 83500, 53, 1974, 920, 12753),
  ('asfalto', 'r2', true, 99200, 53, 2373, 1090, 15087),
  ('asfalto', 'r2', false, 90500, 53, 2261, 995, 13780),
  ('asfalto', 'rayo', true, 107600, 53, 2751, 1180, 16276),
  ('asfalto', 'rayo', false, 97500, 53, 2443, 1085, 14924),
  ('asfalto', 'saeta', true, 102400, 53, 2583, 1115, 15548),
  ('asfalto', 'saeta', false, 93400, 53, 2254, 1015, 14216),
  ('bosque', 'centella', true, 95300, 48, 2625, 1055, 15548),
  ('bosque', 'centella', false, 85100, 48, 2394, 985, 14144),
  ('bosque', 'coloso', true, 92800, 48, 2366, 1005, 14970),
  ('bosque', 'coloso', false, 82300, 48, 2170, 925, 13527),
  ('bosque', 'coyote', true, 97800, 48, 2632, 1095, 16036),
  ('bosque', 'coyote', false, 87500, 48, 2513, 1020, 14528),
  ('bosque', 'fiera', true, 97200, 48, 2674, 1130, 16101),
  ('bosque', 'fiera', false, 87400, 48, 2632, 1090, 14742),
  ('bosque', 'lanza', true, 93900, 48, 2464, 1060, 15483),
  ('bosque', 'lanza', false, 84300, 48, 2415, 1015, 14157),
  ('bosque', 'lince', true, 86700, 48, 2233, 980, 14326),
  ('bosque', 'lince', false, 77800, 48, 2156, 930, 13039),
  ('bosque', 'lino', true, 102200, 48, 2877, 1165, 16822),
  ('bosque', 'lino', false, 91000, 48, 2674, 1125, 15268),
  ('bosque', 'r1', true, 86700, 48, 2233, 980, 14313),
  ('bosque', 'r1', false, 77800, 48, 2142, 925, 13020),
  ('bosque', 'r2', true, 93900, 48, 2499, 1065, 15483),
  ('bosque', 'r2', false, 84200, 48, 2443, 1025, 14092),
  ('bosque', 'rayo', true, 101800, 48, 2849, 1160, 16757),
  ('bosque', 'rayo', false, 90800, 48, 2653, 1115, 15236),
  ('bosque', 'saeta', true, 97000, 48, 2695, 1085, 15873),
  ('bosque', 'saeta', false, 86600, 48, 2464, 1020, 14456),
  ('colinas', 'centella', true, 95400, 52, 2534, 975, 15022),
  ('colinas', 'centella', false, 84800, 52, 2317, 900, 13618),
  ('colinas', 'coloso', true, 93200, 52, 2233, 925, 14690),
  ('colinas', 'coloso', false, 82300, 52, 2051, 855, 13013),
  ('colinas', 'coyote', true, 98100, 52, 2513, 1010, 15464),
  ('colinas', 'coyote', false, 87400, 52, 2394, 915, 13995),
  ('colinas', 'fiera', true, 97600, 52, 2534, 1015, 15587),
  ('colinas', 'fiera', false, 87400, 52, 2534, 940, 13936),
  ('colinas', 'lanza', true, 94300, 52, 2317, 980, 14983),
  ('colinas', 'lanza', false, 84000, 52, 2296, 900, 13475),
  ('colinas', 'lince', true, 86900, 52, 2114, 905, 13787),
  ('colinas', 'lince', false, 77600, 52, 2044, 830, 12441),
  ('colinas', 'lino', true, 103100, 52, 2779, 1055, 16335),
  ('colinas', 'lino', false, 91700, 52, 2604, 970, 14618),
  ('colinas', 'r1', true, 87000, 52, 2114, 905, 13845),
  ('colinas', 'r1', false, 77600, 52, 2030, 830, 12441),
  ('colinas', 'r2', true, 94100, 52, 2345, 975, 14989),
  ('colinas', 'r2', false, 84100, 52, 2338, 895, 13507),
  ('colinas', 'rayo', true, 102700, 52, 2758, 1055, 16270),
  ('colinas', 'rayo', false, 91400, 52, 2576, 970, 14618),
  ('colinas', 'saeta', true, 96900, 52, 2604, 1000, 15327),
  ('colinas', 'saeta', false, 86000, 52, 2394, 920, 13670),
  ('desierto', 'centella', true, 107700, 58, 2674, 935, 14943),
  ('desierto', 'centella', false, 101400, 58, 2527, 915, 14008),
  ('desierto', 'coloso', true, 105100, 58, 2380, 855, 14645),
  ('desierto', 'coloso', false, 98600, 58, 2254, 840, 13767),
  ('desierto', 'coyote', true, 110200, 58, 2653, 965, 15308),
  ('desierto', 'coyote', false, 104000, 58, 2527, 945, 14404),
  ('desierto', 'fiera', true, 109900, 58, 2625, 1060, 15308),
  ('desierto', 'fiera', false, 104200, 58, 2611, 1025, 14502),
  ('desierto', 'lanza', true, 106200, 58, 2429, 1000, 14807),
  ('desierto', 'lanza', false, 100100, 58, 2394, 970, 13864),
  ('desierto', 'lince', true, 98000, 58, 2233, 910, 13747),
  ('desierto', 'lince', false, 92600, 58, 2149, 885, 12916),
  ('desierto', 'lino', true, 117000, 58, 2905, 1080, 16270),
  ('desierto', 'lino', false, 109600, 58, 2786, 1050, 15230),
  ('desierto', 'r1', true, 98200, 58, 2226, 900, 13800),
  ('desierto', 'r1', false, 92700, 58, 2142, 885, 12968),
  ('desierto', 'r2', true, 106100, 58, 2443, 1000, 14872),
  ('desierto', 'r2', false, 100100, 58, 2429, 975, 13923),
  ('desierto', 'rayo', true, 116400, 58, 2884, 1070, 16231),
  ('desierto', 'rayo', false, 109100, 58, 2765, 1045, 15236),
  ('desierto', 'saeta', true, 109400, 58, 2737, 970, 15106),
  ('desierto', 'saeta', false, 103100, 58, 2597, 955, 14281),
  ('finlandia', 'centella', true, 51400, 50, 2450, 625, 7280),
  ('finlandia', 'centella', false, 47700, 50, 2254, 595, 6968),
  ('finlandia', 'coloso', true, 50800, 50, 2149, 640, 8040),
  ('finlandia', 'coloso', false, 45200, 50, 2009, 560, 6565),
  ('finlandia', 'coyote', true, 52900, 50, 2443, 635, 7378),
  ('finlandia', 'coyote', false, 48600, 50, 2387, 600, 6994),
  ('finlandia', 'fiera', true, 53500, 50, 2527, 675, 7813),
  ('finlandia', 'fiera', false, 51300, 50, 2527, 660, 7651),
  ('finlandia', 'lanza', true, 50800, 50, 2289, 635, 7390),
  ('finlandia', 'lanza', false, 48500, 50, 2289, 615, 7215),
  ('finlandia', 'lince', true, 47500, 50, 2058, 600, 6988),
  ('finlandia', 'lince', false, 45600, 50, 2044, 590, 6858),
  ('finlandia', 'lino', true, 55600, 50, 2716, 695, 8080),
  ('finlandia', 'lino', false, 53100, 50, 2555, 680, 7911),
  ('finlandia', 'r1', true, 47400, 50, 2058, 600, 6975),
  ('finlandia', 'r1', false, 45400, 50, 2023, 590, 6838),
  ('finlandia', 'r2', true, 51000, 50, 2331, 635, 7417),
  ('finlandia', 'r2', false, 48700, 50, 2331, 620, 7254),
  ('finlandia', 'rayo', true, 55300, 50, 2695, 690, 8034),
  ('finlandia', 'rayo', false, 52800, 50, 2534, 675, 7859),
  ('finlandia', 'saeta', true, 51900, 50, 2520, 640, 7410),
  ('finlandia', 'saeta', false, 49100, 50, 2331, 615, 7202),
  ('montecarlo', 'centella', true, 106900, 51, 2730, 1005, 15951),
  ('montecarlo', 'centella', false, 81400, 51, 2226, 895, 12350),
  ('montecarlo', 'coloso', true, 103600, 51, 2408, 965, 15593),
  ('montecarlo', 'coloso', false, 81100, 51, 1981, 830, 12526),
  ('montecarlo', 'coyote', true, 108700, 51, 2674, 1055, 16341),
  ('montecarlo', 'coyote', false, 84200, 51, 2303, 900, 12968),
  ('montecarlo', 'fiera', true, 108000, 51, 2555, 1095, 16439),
  ('montecarlo', 'fiera', false, 85400, 51, 2436, 925, 13124),
  ('montecarlo', 'lanza', true, 104100, 51, 2401, 1015, 15899),
  ('montecarlo', 'lanza', false, 81200, 51, 2219, 890, 12656),
  ('montecarlo', 'lince', true, 95400, 51, 2219, 950, 14482),
  ('montecarlo', 'lince', false, 74400, 51, 1974, 820, 11603),
  ('montecarlo', 'lino', true, 118000, 51, 2926, 1135, 17680),
  ('montecarlo', 'lino', false, 88900, 51, 2499, 955, 13897),
  ('montecarlo', 'r1', true, 95600, 51, 2219, 960, 14554),
  ('montecarlo', 'r1', false, 75200, 51, 1953, 820, 11895),
  ('montecarlo', 'r2', true, 103700, 51, 2401, 1020, 15782),
  ('montecarlo', 'r2', false, 82300, 51, 2254, 890, 12760),
  ('montecarlo', 'rayo', true, 116900, 51, 2905, 1135, 17576),
  ('montecarlo', 'rayo', false, 89300, 51, 2478, 955, 14001),
  ('montecarlo', 'saeta', true, 107800, 51, 2793, 1020, 16068),
  ('montecarlo', 'saeta', false, 83400, 51, 2296, 915, 12617),
  ('nieve', 'centella', true, 98200, 50, 2709, 1065, 15529),
  ('nieve', 'centella', false, 95000, 50, 2639, 1045, 15067),
  ('nieve', 'coloso', true, 95600, 50, 2387, 1005, 15028),
  ('nieve', 'coloso', false, 92300, 50, 2324, 990, 14606),
  ('nieve', 'coyote', true, 100900, 50, 2709, 1120, 16016),
  ('nieve', 'coyote', false, 97600, 50, 2646, 1100, 15535),
  ('nieve', 'fiera', true, 100400, 50, 2737, 1150, 16036),
  ('nieve', 'fiera', false, 97300, 50, 2737, 1130, 15555),
  ('nieve', 'lanza', true, 97000, 50, 2499, 1085, 15425),
  ('nieve', 'lanza', false, 93800, 50, 2485, 1070, 15015),
  ('nieve', 'lince', true, 89500, 50, 2268, 995, 14320),
  ('nieve', 'lince', false, 86600, 50, 2226, 980, 13878),
  ('nieve', 'lino', true, 106200, 50, 2996, 1195, 16777),
  ('nieve', 'lino', false, 102500, 50, 2933, 1205, 16237),
  ('nieve', 'r1', true, 89600, 50, 2268, 990, 14326),
  ('nieve', 'r1', false, 86700, 50, 2226, 975, 13864),
  ('nieve', 'r2', true, 96900, 50, 2527, 1090, 15425),
  ('nieve', 'r2', false, 93700, 50, 2527, 1075, 15022),
  ('nieve', 'rayo', true, 105600, 50, 2961, 1185, 16731),
  ('nieve', 'rayo', false, 102000, 50, 2905, 1175, 16198),
  ('nieve', 'saeta', true, 99900, 50, 2786, 1090, 15847),
  ('nieve', 'saeta', false, 96600, 50, 2716, 1075, 15372),
  ('portugal', 'centella', true, 66700, 49, 2534, 715, 9035),
  ('portugal', 'centella', false, 61800, 49, 2338, 705, 8561),
  ('portugal', 'coloso', true, 64400, 49, 2226, 670, 8658),
  ('portugal', 'coloso', false, 58300, 49, 2079, 665, 8249),
  ('portugal', 'coyote', true, 67800, 49, 2534, 710, 9217),
  ('portugal', 'coyote', false, 63200, 49, 2436, 700, 8697),
  ('portugal', 'fiera', true, 69100, 49, 2576, 780, 9529),
  ('portugal', 'fiera', false, 64700, 49, 2576, 765, 9081),
  ('portugal', 'lanza', true, 65700, 49, 2345, 735, 9107),
  ('portugal', 'lanza', false, 61800, 49, 2345, 725, 8645),
  ('portugal', 'lince', true, 61200, 49, 2128, 700, 8619),
  ('portugal', 'lince', false, 57400, 49, 2079, 695, 8210),
  ('portugal', 'lino', true, 72200, 49, 2814, 805, 9919),
  ('portugal', 'lino', false, 67200, 49, 2639, 795, 9438),
  ('portugal', 'r1', true, 61000, 49, 2128, 700, 8600),
  ('portugal', 'r1', false, 57200, 49, 2065, 690, 8190),
  ('portugal', 'r2', true, 65900, 49, 2387, 740, 9120),
  ('portugal', 'r2', false, 61800, 49, 2387, 730, 8658),
  ('portugal', 'rayo', true, 72000, 49, 2779, 805, 9861),
  ('portugal', 'rayo', false, 66800, 49, 2611, 790, 9393),
  ('portugal', 'saeta', true, 68400, 49, 2611, 740, 9295),
  ('portugal', 'saeta', false, 63900, 49, 2415, 730, 8801),
  ('riudecanyes', 'centella', true, 94700, 52, 2632, 905, 14099),
  ('riudecanyes', 'centella', false, 77700, 52, 2170, 845, 11726),
  ('riudecanyes', 'coloso', true, 93700, 52, 2324, 840, 13390),
  ('riudecanyes', 'coloso', false, 73600, 52, 1939, 775, 11180),
  ('riudecanyes', 'coyote', true, 100400, 52, 2590, 950, 14385),
  ('riudecanyes', 'coyote', false, 80000, 52, 2303, 855, 12090),
  ('riudecanyes', 'fiera', true, 98900, 52, 2499, 1010, 14469),
  ('riudecanyes', 'fiera', false, 81200, 52, 2436, 900, 12272),
  ('riudecanyes', 'lanza', true, 97200, 52, 2338, 935, 13943),
  ('riudecanyes', 'lanza', false, 77600, 52, 2219, 860, 11707),
  ('riudecanyes', 'lince', true, 89200, 52, 2156, 875, 12864),
  ('riudecanyes', 'lince', false, 71500, 52, 1974, 790, 10901),
  ('riudecanyes', 'lino', true, 105900, 52, 2835, 1050, 15035),
  ('riudecanyes', 'lino', false, 83700, 52, 2457, 925, 12727),
  ('riudecanyes', 'r1', true, 89200, 52, 2156, 870, 12857),
  ('riudecanyes', 'r1', false, 71300, 52, 1953, 790, 10888),
  ('riudecanyes', 'r2', true, 95300, 52, 2345, 945, 13930),
  ('riudecanyes', 'r2', false, 77600, 52, 2254, 855, 11693),
  ('riudecanyes', 'rayo', true, 105700, 52, 2814, 1040, 14976),
  ('riudecanyes', 'rayo', false, 83300, 52, 2436, 925, 12675),
  ('riudecanyes', 'saeta', true, 96100, 52, 2695, 935, 14397),
  ('riudecanyes', 'saeta', false, 79700, 52, 2240, 870, 11999),
  ('suecia', 'centella', true, 59800, 50, 2562, 685, 8808),
  ('suecia', 'centella', false, 58400, 50, 2499, 675, 8639),
  ('suecia', 'coloso', true, 57200, 50, 2247, 640, 8294),
  ('suecia', 'coloso', false, 55600, 50, 2198, 635, 8086),
  ('suecia', 'coyote', true, 61500, 50, 2569, 695, 8977),
  ('suecia', 'coyote', false, 60100, 50, 2520, 690, 8925),
  ('suecia', 'fiera', true, 63400, 50, 2653, 785, 9783),
  ('suecia', 'fiera', false, 62200, 50, 2653, 785, 9666),
  ('suecia', 'lanza', true, 60100, 50, 2415, 725, 9068),
  ('suecia', 'lanza', false, 58800, 50, 2415, 725, 8951),
  ('suecia', 'lince', true, 56100, 50, 2163, 720, 8743),
  ('suecia', 'lince', false, 55000, 50, 2149, 710, 8652),
  ('suecia', 'lino', true, 65800, 50, 2849, 805, 10082),
  ('suecia', 'lino', false, 64500, 50, 2793, 805, 9958),
  ('suecia', 'r1', true, 56100, 50, 2156, 725, 8756),
  ('suecia', 'r1', false, 55000, 50, 2128, 715, 8658),
  ('suecia', 'r2', true, 60300, 50, 2457, 725, 9074),
  ('suecia', 'r2', false, 59000, 50, 2457, 725, 8964),
  ('suecia', 'rayo', true, 65800, 50, 2821, 805, 10049),
  ('suecia', 'rayo', false, 64300, 50, 2772, 805, 9932),
  ('suecia', 'saeta', true, 61200, 50, 2639, 710, 9055),
  ('suecia', 'saeta', false, 59700, 50, 2576, 695, 8886),
  ('vallserena', 'centella', true, 92400, 55, 2611, 845, 10927),
  ('vallserena', 'centella', false, 76800, 55, 2170, 710, 9217),
  ('vallserena', 'coloso', true, 88600, 55, 2310, 790, 10413),
  ('vallserena', 'coloso', false, 72600, 55, 1939, 680, 8808),
  ('vallserena', 'coyote', true, 94600, 55, 2569, 850, 11206),
  ('vallserena', 'coyote', false, 79100, 55, 2303, 730, 9510),
  ('vallserena', 'fiera', true, 94300, 55, 2492, 875, 11427),
  ('vallserena', 'fiera', false, 80000, 55, 2436, 785, 9692),
  ('vallserena', 'lanza', true, 90500, 55, 2324, 835, 10933),
  ('vallserena', 'lanza', false, 76100, 55, 2219, 725, 9152),
  ('vallserena', 'lince', true, 83600, 55, 2142, 775, 10134),
  ('vallserena', 'lince', false, 70600, 55, 1974, 695, 8600),
  ('vallserena', 'lino', true, 98600, 55, 2828, 905, 11843),
  ('vallserena', 'lino', false, 82700, 55, 2457, 815, 10049),
  ('vallserena', 'r1', true, 83600, 55, 2142, 775, 10121),
  ('vallserena', 'r1', false, 70600, 55, 1953, 690, 8632),
  ('vallserena', 'r2', true, 90600, 55, 2331, 840, 10914),
  ('vallserena', 'r2', false, 76200, 55, 2254, 725, 9146),
  ('vallserena', 'rayo', true, 98500, 55, 2807, 900, 11791),
  ('vallserena', 'rayo', false, 82400, 55, 2436, 820, 10004),
  ('vallserena', 'saeta', true, 94600, 55, 2681, 865, 11187),
  ('vallserena', 'saeta', false, 78700, 55, 2240, 725, 9425),
  ('rally', 'centella', false, 457800, null, null, null, null),
  ('rally', 'centella', true, 497000, null, null, null, null),
  ('rally', 'coloso', false, 443000, null, null, null, null),
  ('rally', 'coloso', true, 483100, null, null, null, null),
  ('rally', 'coyote', false, 470700, null, null, null, null),
  ('rally', 'coyote', true, 509900, null, null, null, null),
  ('rally', 'fiera', false, 470400, null, null, null, null),
  ('rally', 'fiera', true, 508300, null, null, null, null),
  ('rally', 'lanza', false, 452800, null, null, null, null),
  ('rally', 'lanza', true, 490500, null, null, null, null),
  ('rally', 'lince', false, 418000, null, null, null, null),
  ('rally', 'lince', true, 452300, null, null, null, null),
  ('rally', 'lino', false, 492600, null, null, null, null),
  ('rally', 'lino', true, 536600, null, null, null, null),
  ('rally', 'r1', false, 418300, null, null, null, null),
  ('rally', 'r1', true, 452700, null, null, null, null),
  ('rally', 'r2', false, 452600, null, null, null, null),
  ('rally', 'r2', true, 490200, null, null, null, null),
  ('rally', 'rayo', false, 490800, null, null, null, null),
  ('rally', 'rayo', true, 534100, null, null, null, null),
  ('rally', 'saeta', false, 465700, null, null, null, null),
  ('rally', 'saeta', true, 505600, null, null, null, null)
on conflict (stage, car, wet) do update set
  min_ms = excluded.min_ms, cp_count = excluded.cp_count, first_ms = excluded.first_ms,
  seg_ms = excluded.seg_ms, win_ms = excluded.win_ms;

create table if not exists public.rally5_scores (
  stage      text        not null,
  car        text        not null,
  wet        boolean     not null,
  player     uuid        not null references public.rally_players(id) on delete cascade,
  time_ms    int         not null,
  cond       text        not null,
  created_at timestamptz not null default now(),
  primary key (stage, car, wet, player),
  foreign key (stage, car, wet) references public.rally5_boards (stage, car, wet)
);
create index if not exists rally5_scores_rank on public.rally5_scores (stage, wet, time_ms, created_at);

create table if not exists public.rally5_weekly (
  week       int         not null,    -- número de semana: cambia los lunes a las 00:00 UTC
  player     uuid        not null references public.rally_players(id) on delete cascade,
  time_ms    int         not null,
  created_at timestamptz not null default now(),
  primary key (week, player)
);
create index if not exists rally5_weekly_rank on public.rally5_weekly (week, time_ms, created_at);

-- Sin políticas: con la clave pública nadie puede tocar las tablas directamente
alter table public.rally5_boards enable row level security;
alter table public.rally5_scores enable row level security;
alter table public.rally5_weekly enable row level security;
revoke all on public.rally5_boards, public.rally5_scores, public.rally5_weekly from public, anon, authenticated;

-- Valida un envío y guarda el mejor tiempo del jugador en ese tramo, carro y clima.
-- Devuelve {rank, total, best_ms, improved, name} o {error: board|time|cond|name|cp|rate}.
create or replace function public.rally5_submit(
  p_player uuid, p_name text, p_stage text, p_car text, p_wet boolean, p_time_ms int, p_cond text, p_cp int[]
) returns json
language plpgsql security definer set search_path = public as $$
declare
  b public.rally5_boards;
  pl public.rally_players;
  es_rally boolean := p_stage = 'rally';
  n text; k int; m int; d int; suma int := 0; lim int;
  dmax int := 0; dmin int := 2147483647;
  improved boolean := false; best int; rk int; tot int;
begin
  -- 1. Tabla (tramo, carro y clima)
  select * into b from public.rally5_boards where stage = p_stage and car = p_car and wet = p_wet;
  if not found then return json_build_object('error', 'board'); end if;

  -- 2. Tiempo total
  if p_player is null or p_time_ms is null or p_time_ms < b.min_ms or p_time_ms > 3600000 then
    return json_build_object('error', 'time'); end if;

  -- 3. Condición: texto limpio, sin tramos de regreso y de acuerdo con el clima ('noche-lluvia-otono'; en el rally, 'otono:nr')
  if p_cond is null or p_cond !~ '^[a-z0-9:\-]{1,40}$' or p_cond like '%regreso%' then
    return json_build_object('error', 'cond'); end if;
  if (case when es_rally then split_part(p_cond, ':', 2) like '%r%' else p_cond like '%lluvia%' end) <> p_wet then
    return json_build_object('error', 'cond'); end if;

  -- 4. Nombre
  n := public.rally_clean_name(p_name);
  if n is null then return json_build_object('error', 'name'); end if;

  -- 5. Parciales
  if p_cp is null or coalesce(array_ndims(p_cp), 0) <> 1 or coalesce(array_lower(p_cp, 1), 0) <> 1
     or array_position(p_cp, null) is not null then return json_build_object('error', 'cp'); end if;
  m := cardinality(p_cp);
  if es_rally then
    -- los cinco tramos, cada uno creíble con ese carro y ese clima, y que sumen el total
    if m <> 5 then return json_build_object('error', 'cp'); end if;
    for k in 1 .. 5 loop
      select x.min_ms into lim from public.rally5_boards x
        where x.stage = (array['bosque','nieve','asfalto','desierto','colinas'])[k] and x.car = p_car and x.wet = p_wet;
      if lim is null or p_cp[k] < lim or p_cp[k] > 3600000 then return json_build_object('error', 'cp'); end if;
      suma := suma + p_cp[k];
    end loop;
    if abs(suma - p_time_ms) > 10 then return json_build_object('error', 'cp'); end if;
  else
    -- un tiempo acumulado cada 40 m, en orden y a velocidad posible
    if m < 2 or abs(m - b.cp_count) > 1 or p_cp[1] < b.first_ms or p_cp[m] > p_time_ms then
      return json_build_object('error', 'cp'); end if;
    for k in 2 .. m loop
      if p_cp[k] <= p_cp[k - 1] then return json_build_object('error', 'cp'); end if;
      d := p_cp[k] - p_cp[k - 1];
      if d < b.seg_ms then return json_build_object('error', 'cp'); end if;
      dmax := greatest(dmax, d); dmin := least(dmin, d);
      if k > 10 and p_cp[k] - p_cp[k - 10] < b.win_ms then return json_build_object('error', 'cp'); end if;
    end loop;
    -- un carro de verdad acelera y frena: los parciales no pueden ser todos iguales
    if dmax - dmin < 150 then return json_build_object('error', 'cp'); end if;
  end if;

  -- 6. Ritmo: nadie termina dos tramos (o dos rallies) en menos tiempo del que dura uno.
  --    El último tramo y el total del rally llegan a la vez, por eso llevan relojes distintos
  insert into public.rally_players (id, name) values (p_player, n) on conflict (id) do nothing;
  select * into pl from public.rally_players where id = p_player for update;
  if not es_rally and pl.last_stage_at > now() - make_interval(secs => 40) then return json_build_object('error', 'rate'); end if;
  if es_rally and pl.last_rally_at > now() - make_interval(secs => b.min_ms / 1000 * 0.9) then return json_build_object('error', 'rate'); end if;
  update public.rally_players set name = n,
    last_stage_at = case when es_rally then last_stage_at else now() end,
    last_rally_at = case when es_rally then now() else last_rally_at end
    where id = p_player;

  -- 7. Sólo se guarda el mejor tiempo del jugador en cada tramo, carro y clima
  select s.time_ms into best from public.rally5_scores s
    where s.stage = p_stage and s.car = p_car and s.wet = p_wet and s.player = p_player;
  if best is null or p_time_ms < best then
    insert into public.rally5_scores (stage, car, wet, player, time_ms, cond)
      values (p_stage, p_car, p_wet, p_player, p_time_ms, p_cond)
      on conflict (stage, car, wet, player) do update
        set time_ms = excluded.time_ms, cond = excluded.cond, created_at = now();
    best := p_time_ms; improved := true;
  end if;

  -- Posición con ese carro: en un empate va primero el que llegó antes
  select count(*) + 1 into rk from public.rally5_scores s
    where s.stage = p_stage and s.car = p_car and s.wet = p_wet
      and (s.time_ms < best or (s.time_ms = best and s.created_at <
        (select s2.created_at from public.rally5_scores s2
          where s2.stage = p_stage and s2.car = p_car and s2.wet = p_wet and s2.player = p_player)));
  select count(*) into tot from public.rally5_scores s where s.stage = p_stage and s.car = p_car and s.wet = p_wet;
  return json_build_object('rank', rk, 'total', tot, 'best_ms', best, 'improved', improved, 'name', n);
end $$;

-- Los mejores de un tramo y clima con los carros de la lista (uno, los de una categoría o null = todos) y la posición
-- del jugador. Cada piloto sale una vez, con su mejor carro. No enseña los id de los demás
create or replace function public.rally5_top(p_stage text, p_cars text[], p_wet boolean, p_player uuid, p_limit int default 10)
returns json
language sql stable security definer set search_path = public as $$
  with b as (
    select distinct on (s.player) s.player, s.car, s.time_ms, s.cond, s.created_at
    from public.rally5_scores s
    where s.stage = p_stage and s.wet = p_wet and (p_cars is null or s.car = any(p_cars))
    order by s.player, s.time_ms, s.created_at),
  r as (
    select row_number() over (order by b.time_ms, b.created_at) as rank, p.name, b.time_ms, b.car, b.cond,
           coalesce(b.player = p_player, false) as me
    from b join public.rally_players p on p.id = b.player)
  select json_build_object(
    'top',   coalesce((select json_agg(json_build_object('rank', rank, 'name', name, 'time_ms', time_ms, 'car', car, 'cond', cond, 'me', me) order by rank)
                       from r where rank <= least(greatest(coalesce(p_limit, 10), 1), 50)), '[]'::json),
    'me',    (select json_build_object('rank', rank, 'name', name, 'time_ms', time_ms, 'car', car, 'cond', cond, 'me', true) from r where me),
    'total', (select count(*) from r));
$$;

-- ===== Reto semanal =====
-- Semana de un momento (la 0 empezó el lunes 29 de diciembre de 1969)
create or replace function public.rally5_week(p_at timestamptz) returns int
language sql immutable set search_path = public as $$
  select floor((extract(epoch from p_at) / 86400 + 3) / 7)::int $$;

-- Tramo, carro y clima de una semana. TIENE QUE SER IGUAL que retoDe() del juego (lo comprueba test/sql-v5.test.sh).
create or replace function public.rally5_challenge(p_week int, out stage text, out car text, out wet boolean, out cond text)
language plpgsql immutable set search_path = public as $$
declare sea text;
begin
  stage := (array['bosque','suecia','portugal','asfalto','finlandia','desierto','montecarlo','vallserena','colinas','nieve','riudecanyes'])[p_week % 11 + 1];
  car   := (array['r2','r1','lino'])[p_week % 3 + 1];
  sea   := (array['verano','otono','invierno','primavera'])[p_week % 4 + 1];
  wet   := p_week % 7 in (2, 5);
  cond  := case when p_week % 5 = 3 then 'noche' else 'dia' end || case when wet then '-lluvia' else '' end
        || case when stage in ('nieve', 'montecarlo', 'suecia') or sea = 'verano' then '' else '-' || sea end;
end $$;

-- Guarda una pasada del reto. rally5_submit la valida entera y la guarda también en la tabla normal del tramo. La semana la
-- decide el servidor: acepta la actual y, durante dos horas, la que acaba de terminar.
-- Devuelve {week, rank, total, best_ms, improved, name} o {error: week|board|time|cond|name|cp|rate}.
create or replace function public.rally5_week_submit(p_player uuid, p_name text, p_week int, p_time_ms int, p_cp int[]) returns json
language plpgsql security definer set search_path = public as $$
declare c record; r json; best int; improved boolean := false; rk int; tot int;
begin
  if p_week is null or p_week > public.rally5_week(now()) or p_week < public.rally5_week(now() - interval '2 hours') then
    return json_build_object('error', 'week'); end if;
  select * into c from public.rally5_challenge(p_week);
  r := public.rally5_submit(p_player, p_name, c.stage, c.car, c.wet, p_time_ms, c.cond, p_cp);
  if r->>'error' is not null then return r; end if;
  select s.time_ms into best from public.rally5_weekly s where s.week = p_week and s.player = p_player;
  if best is null or p_time_ms < best then
    insert into public.rally5_weekly (week, player, time_ms) values (p_week, p_player, p_time_ms)
      on conflict (week, player) do update set time_ms = excluded.time_ms, created_at = now();
    best := p_time_ms; improved := true;
  end if;
  select count(*) + 1 into rk from public.rally5_weekly s
    where s.week = p_week and (s.time_ms < best or (s.time_ms = best and s.created_at <
      (select s2.created_at from public.rally5_weekly s2 where s2.week = p_week and s2.player = p_player)));
  select count(*) into tot from public.rally5_weekly s where s.week = p_week;
  return json_build_object('week', p_week, 'rank', rk, 'total', tot, 'best_ms', best, 'improved', improved, 'name', r->>'name');
end $$;

create or replace function public.rally5_week_top(p_week int, p_player uuid, p_limit int default 10) returns json
language sql stable security definer set search_path = public as $$
  with r as (
    select row_number() over (order by s.time_ms, s.created_at) as rank, p.name, s.time_ms, coalesce(s.player = p_player, false) as me
    from public.rally5_weekly s join public.rally_players p on p.id = s.player where s.week = p_week)
  select json_build_object(
    'top',   coalesce((select json_agg(json_build_object('rank', rank, 'name', name, 'time_ms', time_ms, 'me', me) order by rank)
                       from r where rank <= least(greatest(coalesce(p_limit, 10), 1), 50)), '[]'::json),
    'me',    (select json_build_object('rank', rank, 'name', name, 'time_ms', time_ms, 'me', true) from r where me),
    'total', (select count(*) from r));
$$;

-- El juego sólo puede llamar a estas cuatro
revoke all on function public.rally5_submit(uuid, text, text, text, boolean, int, text, int[]) from public, anon, authenticated;
revoke all on function public.rally5_top(text, text[], boolean, uuid, int) from public, anon, authenticated;
revoke all on function public.rally5_week(timestamptz) from public, anon, authenticated;
revoke all on function public.rally5_challenge(int) from public, anon, authenticated;
revoke all on function public.rally5_week_submit(uuid, text, int, int, int[]) from public, anon, authenticated;
revoke all on function public.rally5_week_top(int, uuid, int) from public, anon, authenticated;
grant execute on function public.rally5_submit(uuid, text, text, text, boolean, int, text, int[]) to anon, authenticated;
grant execute on function public.rally5_top(text, text[], boolean, uuid, int) to anon, authenticated;
grant execute on function public.rally5_week_submit(uuid, text, int, int, int[]) to anon, authenticated;
grant execute on function public.rally5_week_top(int, uuid, int) to anon, authenticated;
