-- Born to Rally · carro nuevo: Súbito Imperio · PostgreSQL / Supabase
-- Pega este archivo en Supabase → SQL Editor → Run. Necesita que supabase-v7.sql ya esté aplicado.
-- Qué hace: suma 24 filas a rally6_boards (los 11 tramos y el Rally clásico, en seco y mojado) para el carro nuevo.
-- No borra nada, no cambia ninguna función y no toca ningún tiempo ni los límites de los otros 11 carros.
-- Se puede repetir sin problema. Lo escribe ranking/generar-v8.js: no lo edites a mano.

insert into public.rally6_boards (stage, car, wet, min_ms, cp_count, first_ms, seg_ms, win_ms) values
  ('asfalto', 'subito', true, 87600, 66, 2254, 700, 9087),
  ('asfalto', 'subito', false, 79900, 66, 2100, 630, 8262),
  ('bosque', 'subito', true, 92400, 60, 2275, 805, 10907),
  ('bosque', 'subito', false, 84400, 60, 2226, 785, 9997),
  ('colinas', 'subito', true, 81100, 64, 2247, 700, 9074),
  ('colinas', 'subito', false, 74400, 64, 2177, 690, 8437),
  ('finlandia', 'subito', true, 88500, 86, 2219, 600, 7332),
  ('finlandia', 'subito', false, 82000, 86, 2170, 600, 7098),
  ('grecia', 'subito', true, 100600, 66, 2303, 845, 11531),
  ('grecia', 'subito', false, 92000, 66, 2219, 805, 10524),
  ('montecarlo', 'subito', true, 114900, 66, 2380, 630, 8788),
  ('montecarlo', 'subito', false, 90000, 66, 2100, 615, 8021),
  ('nieve', 'subito', true, 80100, 59, 2380, 740, 8723),
  ('nieve', 'subito', false, 77900, 59, 2338, 720, 8483),
  ('portugal', 'subito', true, 81100, 60, 2289, 705, 8840),
  ('portugal', 'subito', false, 74400, 60, 2219, 680, 8307),
  ('riudecanyes', 'subito', true, 94500, 52, 2324, 920, 13702),
  ('riudecanyes', 'subito', false, 75800, 52, 2100, 825, 11577),
  ('suecia', 'subito', true, 78600, 69, 2324, 660, 7937),
  ('suecia', 'subito', false, 77100, 69, 2289, 660, 7904),
  ('vallserena', 'subito', true, 89400, 55, 2303, 815, 10745),
  ('vallserena', 'subito', false, 74900, 55, 2100, 705, 9087),
  ('rally2', 'subito', false, 408600, null, null, null, null),
  ('rally2', 'subito', true, 441800, null, null, null, null)
on conflict (stage, car, wet) do update set
  min_ms = excluded.min_ms, cp_count = excluded.cp_count, first_ms = excluded.first_ms,
  seg_ms = excluded.seg_ms, win_ms = excluded.win_ms;
