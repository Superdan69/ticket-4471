// Keeps the whole app on the phone so it opens with no internet.
// It also adds two headers that let the AI engine use several processor cores.
const V = 'ticket-4';
const FILES = ['./','index.html','style.css','app.js','engine.js','lessons-a.js','lessons-b.js','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png','fonts/gabarito-latin-wght-normal.woff2','fonts/spline-sans-mono-latin-wght-normal.woff2','engine/wllama.js','engine/wllama.wasm','model/info.json'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ticket-') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
const wrap = r => {
  if (!r || r.type === 'opaque') return r;
  const h = new Headers(r.headers);
  h.set('Cross-Origin-Opener-Policy', 'same-origin');
  h.set('Cross-Origin-Embedder-Policy', 'require-corp');
  return new Response(r.body, {status: r.status, statusText: r.statusText, headers: h});
};
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/model/part')) return;
  e.respondWith(caches.open(V).then(c => c.match(e.request, {ignoreSearch: true})).then(hit => wrap(hit) || fetch(e.request).then(wrap)));
});
