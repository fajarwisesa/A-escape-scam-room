// Membuat game tetap bisa dibuka tanpa internet. Versi dan daftar filenya diisi saat build, lihat scripts/offline.ts.
const CACHE = 'cyber-escape-__VERSION__', FILES = __FILES__, MARK = 'name="cyber-escape" content="2"';
const HOME = new URL('./', self.location).href, own = new Set(FILES.map(f => new URL(f, self.location).href));
const mine = () => caches.keys().then(all => all.filter(k => k.startsWith('cyber-escape-')));
const kept = () => caches.match(HOME);

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'no-cache' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(mine().then(all => Promise.all(all.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

/** Situsnya sudah dikembalikan ke versi lama. Simpanan ini tidak boleh ikut campur lagi. */
const leave = () => mine().then(all => Promise.all([self.registration.unregister(), ...all.map(k => caches.delete(k))]));

/** Halamannya selalu diminta ke server dulu, supaya versi baru langsung terpakai. Simpanan dipakai kalau server tidak menjawab dalam 4 detik. */
function page(e) {
  const fresh = fetch(e.request).then(r => { if (r.ok) e.waitUntil(r.clone().text().then(x => x.includes(MARK) || leave())); return r; });
  e.waitUntil(fresh.catch(() => {}));
  const slow = new Promise(done => setTimeout(done, 4000)).then(kept).then(k => k ?? fresh);
  return Promise.race([fresh.then(async r => (r.status < 500 ? r : (await kept()) ?? r)), slow]).catch(async () => (await kept()) ?? Response.error());
}

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = e.request.url.split(/[?#]/)[0];
  if (e.request.mode === 'navigate') { if (url === HOME || url === `${HOME}index.html`) e.respondWith(page(e)); }
  else if (own.has(url)) e.respondWith(caches.match(url).then(k => k ?? fetch(e.request)));
});
