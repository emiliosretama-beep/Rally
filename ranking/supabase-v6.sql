-- Born to Rally · temporada con Harjuvaara, Bosque de pinos y Colinas del norte rehechos · PostgreSQL / Supabase
-- Pega este archivo en Supabase → SQL Editor → Run. Sólo necesita que supabase.sql ya esté aplicado (lo está si la
-- clasificación funcionaba). No hace falta aplicar antes ninguno de los otros (v3, v4-reto, v5).
-- Qué hace: crea las tablas rally6_boards, rally6_scores y rally6_weekly y las funciones rally6_…
-- No borra nada (no hay drop, truncate ni delete) y no cambia las tablas ni las funciones que ya existen.
-- Se puede repetir sin perder tiempos: todo usa "if not exists", "or replace" u "on conflict".
-- Los tiempos de antes se quedan guardados en sus tablas; no se copian porque el ritmo del juego cambió.
-- Este archivo lo escribe ranking/generar-v6.js: para cambiar los límites, no lo edites a mano.

create table if not exists public.rally6_boards (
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
insert into public.rally6_boards (stage, car, wet, min_ms, cp_count, first_ms, seg_ms, win_ms) values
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
  ('bosque', 'centella', true, 94500, 60, 2499, 810, 11083),
  ('bosque', 'centella', false, 86300, 60, 2317, 770, 10153),
  ('bosque', 'coloso', true, 92000, 60, 2191, 770, 10641),
  ('bosque', 'coloso', false, 82400, 60, 2065, 745, 9770),
  ('bosque', 'coyote', true, 97200, 60, 2499, 830, 11388),
  ('bosque', 'coyote', false, 88900, 60, 2443, 800, 10420),
  ('bosque', 'fiera', true, 97800, 60, 2583, 885, 11525),
  ('bosque', 'fiera', false, 90000, 60, 2583, 870, 10667),
  ('bosque', 'lanza', true, 93600, 60, 2352, 830, 11063),
  ('bosque', 'lanza', false, 86200, 60, 2352, 810, 10218),
  ('bosque', 'lince', true, 86700, 60, 2114, 775, 10342),
  ('bosque', 'lince', false, 79500, 60, 2093, 770, 9549),
  ('bosque', 'lino', true, 102500, 60, 2779, 910, 11986),
  ('bosque', 'lino', false, 93400, 60, 2625, 900, 11070),
  ('bosque', 'r1', true, 86700, 60, 2107, 775, 10335),
  ('bosque', 'r1', false, 79500, 60, 2079, 765, 9536),
  ('bosque', 'r2', true, 93800, 60, 2394, 830, 11018),
  ('bosque', 'r2', false, 86200, 60, 2394, 815, 10231),
  ('bosque', 'rayo', true, 102200, 60, 2751, 910, 11947),
  ('bosque', 'rayo', false, 92900, 60, 2597, 890, 11031),
  ('bosque', 'saeta', true, 96700, 60, 2576, 835, 11336),
  ('bosque', 'saeta', false, 88800, 60, 2394, 800, 10394),
  ('colinas', 'centella', true, 82600, 64, 2492, 740, 9204),
  ('colinas', 'centella', false, 75700, 64, 2289, 715, 8658),
  ('colinas', 'coloso', true, 79000, 64, 2184, 710, 8892),
  ('colinas', 'coloso', false, 72300, 64, 2037, 685, 8262),
  ('colinas', 'coyote', true, 84900, 64, 2485, 765, 9471),
  ('colinas', 'coyote', false, 77500, 64, 2387, 730, 8749),
  ('colinas', 'fiera', true, 85700, 64, 2527, 815, 9672),
  ('colinas', 'fiera', false, 79000, 64, 2527, 770, 9009),
  ('colinas', 'lanza', true, 82300, 64, 2296, 775, 9308),
  ('colinas', 'lanza', false, 75600, 64, 2296, 735, 8645),
  ('colinas', 'lince', true, 76400, 64, 2086, 720, 8717),
  ('colinas', 'lince', false, 70300, 64, 2044, 690, 8164),
  ('colinas', 'lino', true, 89300, 64, 2758, 850, 10069),
  ('colinas', 'lino', false, 82000, 64, 2583, 795, 9373),
  ('colinas', 'r1', true, 76300, 64, 2079, 715, 8697),
  ('colinas', 'r1', false, 70200, 64, 2023, 690, 8145),
  ('colinas', 'r2', true, 82300, 64, 2331, 780, 9315),
  ('colinas', 'r2', false, 75700, 64, 2331, 735, 8652),
  ('colinas', 'rayo', true, 89100, 64, 2730, 845, 10030),
  ('colinas', 'rayo', false, 81700, 64, 2562, 795, 9334),
  ('colinas', 'saeta', true, 84500, 64, 2569, 770, 9425),
  ('colinas', 'saeta', false, 77600, 64, 2366, 730, 8873),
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
  ('finlandia', 'centella', true, 83900, 78, 2450, 625, 7625),
  ('finlandia', 'centella', false, 77700, 78, 2254, 615, 7196),
  ('finlandia', 'coloso', true, 80700, 78, 2149, 585, 7293),
  ('finlandia', 'coloso', false, 74200, 78, 2009, 580, 6877),
  ('finlandia', 'coyote', true, 85900, 78, 2443, 625, 7826),
  ('finlandia', 'coyote', false, 79800, 78, 2387, 625, 7358),
  ('finlandia', 'fiera', true, 88000, 78, 2527, 690, 8184),
  ('finlandia', 'fiera', false, 82400, 78, 2527, 675, 7586),
  ('finlandia', 'lanza', true, 84000, 78, 2289, 650, 7833),
  ('finlandia', 'lanza', false, 78300, 78, 2289, 635, 7241),
  ('finlandia', 'lince', true, 78300, 78, 2058, 620, 7306),
  ('finlandia', 'lince', false, 73500, 78, 2044, 600, 6780),
  ('finlandia', 'lino', true, 92000, 78, 2716, 715, 8470),
  ('finlandia', 'lino', false, 85500, 78, 2555, 690, 7859),
  ('finlandia', 'r1', true, 78600, 78, 2058, 615, 7306),
  ('finlandia', 'r1', false, 73400, 78, 2023, 600, 6786),
  ('finlandia', 'r2', true, 84200, 78, 2331, 655, 7852),
  ('finlandia', 'r2', false, 78600, 78, 2331, 635, 7248),
  ('finlandia', 'rayo', true, 91800, 78, 2695, 710, 8463),
  ('finlandia', 'rayo', false, 85100, 78, 2534, 690, 7826),
  ('finlandia', 'saeta', true, 85900, 78, 2520, 645, 7852),
  ('finlandia', 'saeta', false, 79700, 78, 2331, 640, 7358),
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
  ('rally', 'centella', false, 449900, null, null, null, null),
  ('rally', 'centella', true, 483400, null, null, null, null),
  ('rally', 'coloso', false, 433100, null, null, null, null),
  ('rally', 'coloso', true, 468100, null, null, null, null),
  ('rally', 'coyote', false, 462200, null, null, null, null),
  ('rally', 'coyote', true, 496100, null, null, null, null),
  ('rally', 'fiera', false, 464600, null, null, null, null),
  ('rally', 'fiera', true, 497000, null, null, null, null),
  ('rally', 'lanza', false, 446300, null, null, null, null),
  ('rally', 'lanza', true, 478200, null, null, null, null),
  ('rally', 'lince', false, 412400, null, null, null, null),
  ('rally', 'lince', true, 441800, null, null, null, null),
  ('rally', 'lino', false, 485300, null, null, null, null),
  ('rally', 'lino', true, 523100, null, null, null, null),
  ('rally', 'r1', false, 412600, null, null, null, null),
  ('rally', 'r1', true, 442000, null, null, null, null),
  ('rally', 'r2', false, 446200, null, null, null, null),
  ('rally', 'r2', true, 478300, null, null, null, null),
  ('rally', 'rayo', false, 483200, null, null, null, null),
  ('rally', 'rayo', true, 520900, null, null, null, null),
  ('rally', 'saeta', false, 459500, null, null, null, null),
  ('rally', 'saeta', true, 492900, null, null, null, null)
on conflict (stage, car, wet) do update set
  min_ms = excluded.min_ms, cp_count = excluded.cp_count, first_ms = excluded.first_ms,
  seg_ms = excluded.seg_ms, win_ms = excluded.win_ms;

create table if not exists public.rally6_scores (
  stage      text        not null,
  car        text        not null,
  wet        boolean     not null,
  player     uuid        not null references public.rally_players(id) on delete cascade,
  time_ms    int         not null,
  cond       text        not null,
  created_at timestamptz not null default now(),
  primary key (stage, car, wet, player),
  foreign key (stage, car, wet) references public.rally6_boards (stage, car, wet)
);
create index if not exists rally6_scores_rank on public.rally6_scores (stage, wet, time_ms, created_at);

create table if not exists public.rally6_weekly (
  week       int         not null,    -- número de semana: cambia los lunes a las 00:00 UTC
  player     uuid        not null references public.rally_players(id) on delete cascade,
  time_ms    int         not null,
  created_at timestamptz not null default now(),
  primary key (week, player)
);
create index if not exists rally6_weekly_rank on public.rally6_weekly (week, time_ms, created_at);

-- Sin políticas: con la clave pública nadie puede tocar las tablas directamente
alter table public.rally6_boards enable row level security;
alter table public.rally6_scores enable row level security;
alter table public.rally6_weekly enable row level security;
revoke all on public.rally6_boards, public.rally6_scores, public.rally6_weekly from public, anon, authenticated;

-- Valida un envío y guarda el mejor tiempo del jugador en ese tramo, carro y clima.
-- Devuelve {rank, total, best_ms, improved, name, ahead, passed} o {error: board|time|cond|name|cp|rate}.
-- ahead: el que va justo delante {name, gap_ms}; passed: a cuántos rebasa esta pasada y el más rápido de ellos {name, n}
create or replace function public.rally6_submit(
  p_player uuid, p_name text, p_stage text, p_car text, p_wet boolean, p_time_ms int, p_cond text, p_cp int[]
) returns json
language plpgsql security definer set search_path = public as $$
declare
  b public.rally6_boards;
  pl public.rally_players;
  es_rally boolean := p_stage = 'rally';
  n text; k int; m int; d int; suma int := 0; lim int;
  dmax int := 0; dmin int := 2147483647;
  improved boolean := false; best int; antes int; rk int; tot int; ahead json; passed json;
begin
  -- 1. Tabla (tramo, carro y clima)
  select * into b from public.rally6_boards where stage = p_stage and car = p_car and wet = p_wet;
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
      select x.min_ms into lim from public.rally6_boards x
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
  select s.time_ms into best from public.rally6_scores s
    where s.stage = p_stage and s.car = p_car and s.wet = p_wet and s.player = p_player;
  antes := best;
  if best is null or p_time_ms < best then
    insert into public.rally6_scores (stage, car, wet, player, time_ms, cond)
      values (p_stage, p_car, p_wet, p_player, p_time_ms, p_cond)
      on conflict (stage, car, wet, player) do update
        set time_ms = excluded.time_ms, cond = excluded.cond, created_at = now();
    best := p_time_ms; improved := true;
  end if;

  -- Posición con ese carro: en un empate va primero el que llegó antes
  select count(*) + 1 into rk from public.rally6_scores s
    where s.stage = p_stage and s.car = p_car and s.wet = p_wet
      and (s.time_ms < best or (s.time_ms = best and s.created_at <
        (select s2.created_at from public.rally6_scores s2
          where s2.stage = p_stage and s2.car = p_car and s2.wet = p_wet and s2.player = p_player)));
  select count(*) into tot from public.rally6_scores s where s.stage = p_stage and s.car = p_car and s.wet = p_wet;
  -- El que va justo delante y, si mejoró, a quién acaba de rebasar
  select json_build_object('name', p.name, 'gap_ms', best - s.time_ms) into ahead
    from public.rally6_scores s join public.rally_players p on p.id = s.player
    where s.stage = p_stage and s.car = p_car and s.wet = p_wet and s.player <> p_player and s.time_ms < best
    order by s.time_ms desc, s.created_at desc limit 1;
  if improved then
    select json_build_object('n', count(*), 'name', (array_agg(q.name order by q.time_ms, q.created_at))[1]) into passed from (
      select p.name, s.time_ms, s.created_at from public.rally6_scores s join public.rally_players p on p.id = s.player
      where s.stage = p_stage and s.car = p_car and s.wet = p_wet and s.player <> p_player
        and s.time_ms > best and (antes is null or s.time_ms <= antes)) q;
  end if;
  return json_build_object('rank', rk, 'total', tot, 'best_ms', best, 'improved', improved, 'name', n, 'ahead', ahead, 'passed', passed);
end $$;

-- Los mejores de un tramo y clima con los carros de la lista (uno, los de una categoría o null = todos) y la posición
-- del jugador. Cada piloto sale una vez, con su mejor carro. No enseña los id de los demás
create or replace function public.rally6_top(p_stage text, p_cars text[], p_wet boolean, p_player uuid, p_limit int default 10)
returns json
language sql stable security definer set search_path = public as $$
  with b as (
    select distinct on (s.player) s.player, s.car, s.time_ms, s.cond, s.created_at
    from public.rally6_scores s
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
create or replace function public.rally6_week(p_at timestamptz) returns int
language sql immutable set search_path = public as $$
  select floor((extract(epoch from p_at) / 86400 + 3) / 7)::int $$;

-- Tramo, carro y clima de una semana. TIENE QUE SER IGUAL que retoDe() del juego (lo comprueba test/sql-v6.test.sh).
create or replace function public.rally6_challenge(p_week int, out stage text, out car text, out wet boolean, out cond text)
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

-- Guarda una pasada del reto. rally6_submit la valida entera y la guarda también en la tabla normal del tramo. La semana la
-- decide el servidor: acepta la actual y, durante dos horas, la que acaba de terminar.
-- Devuelve {week, rank, total, best_ms, improved, name} o {error: week|board|time|cond|name|cp|rate}.
create or replace function public.rally6_week_submit(p_player uuid, p_name text, p_week int, p_time_ms int, p_cp int[]) returns json
language plpgsql security definer set search_path = public as $$
declare c record; r json; best int; improved boolean := false; rk int; tot int;
begin
  if p_week is null or p_week > public.rally6_week(now()) or p_week < public.rally6_week(now() - interval '2 hours') then
    return json_build_object('error', 'week'); end if;
  select * into c from public.rally6_challenge(p_week);
  r := public.rally6_submit(p_player, p_name, c.stage, c.car, c.wet, p_time_ms, c.cond, p_cp);
  if r->>'error' is not null then return r; end if;
  select s.time_ms into best from public.rally6_weekly s where s.week = p_week and s.player = p_player;
  if best is null or p_time_ms < best then
    insert into public.rally6_weekly (week, player, time_ms) values (p_week, p_player, p_time_ms)
      on conflict (week, player) do update set time_ms = excluded.time_ms, created_at = now();
    best := p_time_ms; improved := true;
  end if;
  select count(*) + 1 into rk from public.rally6_weekly s
    where s.week = p_week and (s.time_ms < best or (s.time_ms = best and s.created_at <
      (select s2.created_at from public.rally6_weekly s2 where s2.week = p_week and s2.player = p_player)));
  select count(*) into tot from public.rally6_weekly s where s.week = p_week;
  return json_build_object('week', p_week, 'rank', rk, 'total', tot, 'best_ms', best, 'improved', improved, 'name', r->>'name');
end $$;

create or replace function public.rally6_week_top(p_week int, p_player uuid, p_limit int default 10) returns json
language sql stable security definer set search_path = public as $$
  with r as (
    select row_number() over (order by s.time_ms, s.created_at) as rank, p.name, s.time_ms, coalesce(s.player = p_player, false) as me
    from public.rally6_weekly s join public.rally_players p on p.id = s.player where s.week = p_week)
  select json_build_object(
    'top',   coalesce((select json_agg(json_build_object('rank', rank, 'name', name, 'time_ms', time_ms, 'me', me) order by rank)
                       from r where rank <= least(greatest(coalesce(p_limit, 10), 1), 50)), '[]'::json),
    'me',    (select json_build_object('rank', rank, 'name', name, 'time_ms', time_ms, 'me', true) from r where me),
    'total', (select count(*) from r));
$$;

-- El juego sólo puede llamar a estas cuatro
revoke all on function public.rally6_submit(uuid, text, text, text, boolean, int, text, int[]) from public, anon, authenticated;
revoke all on function public.rally6_top(text, text[], boolean, uuid, int) from public, anon, authenticated;
revoke all on function public.rally6_week(timestamptz) from public, anon, authenticated;
revoke all on function public.rally6_challenge(int) from public, anon, authenticated;
revoke all on function public.rally6_week_submit(uuid, text, int, int, int[]) from public, anon, authenticated;
revoke all on function public.rally6_week_top(int, uuid, int) from public, anon, authenticated;
grant execute on function public.rally6_submit(uuid, text, text, text, boolean, int, text, int[]) to anon, authenticated;
grant execute on function public.rally6_top(text, text[], boolean, uuid, int) to anon, authenticated;
grant execute on function public.rally6_week_submit(uuid, text, int, int, int[]) to anon, authenticated;
grant execute on function public.rally6_week_top(int, uuid, int) to anon, authenticated;
