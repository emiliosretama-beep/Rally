// Guarda el juego para que abra sin internet. VERSION la pone tools/pwa/construir.js y cambia con cada juego distinto:
// el navegador nota que este archivo cambió, baja la versión nueva completa y la usa la siguiente vez que se abre.
const VERSION = '30.12-P-d1b1c049', CACHE = 'born-to-rally-' + VERSION;
const ARCHIVOS = ['./', 'manifest.json', 'iconos/icono-192.png', 'iconos/icono-512.png', 'iconos/icono-maskable-512.png', 'iconos/apple-touch-icon.png'];

self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  try {
    for (const f of ARCHIVOS) {
      const r = await fetch(new Request(f, { cache: 'reload' })); // sin la copia vieja del navegador
      if (!r.ok) throw new Error(f + ' ' + r.status);
      // si el servidor todavía entrega el juego anterior, no se guarda con el número nuevo: se intenta otra vez más tarde
      if (f === './' && !(await r.clone().text()).includes('<meta name="version" content="' + VERSION + '">')) throw new Error('el servidor aún no tiene ' + VERSION);
      await c.put(f, r);
    }
  } catch (err) { await caches.delete(CACHE); throw err; }
  // el juego abierto es un solo archivo ya cargado: activar la versión nueva no lo interrumpe
  await self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  // sólo se borran las copias viejas de este juego: en la misma dirección puede haber otras apps
  for (const k of await caches.keys()) if (k.startsWith('born-to-rally-') && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return; // la clasificación online va directa
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const inicio = q.mode === 'navigate' && /\/(index\.html)?$/.test(u.pathname);
    // si no está guardado (p. ej. justo mientras cambia de versión), se pregunta al servidor: la copia propia del navegador puede ser vieja
    const g = await c.match(inicio ? './' : q, { ignoreSearch: true });
    if (g) return g;
    const r = await fetch(inicio ? new Request(self.registration.scope, { cache: 'no-cache' }) : q);
    // si algo borró la copia (otra app de la misma dirección, o el aparato sin espacio), se vuelve a guardar
    if (inicio && r.ok) { const k = r.clone(); e.waitUntil(k.clone().text().then(t => t.includes('<meta name="version" content="' + VERSION + '">') ? c.put('./', k) : null).catch(() => {})); }
    return r;
  })());
});
