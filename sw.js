/* =====================================================================
   sw.js: CADANGAN LURING
   Menyimpan halaman, skrip, foto, dan PDF yang pernah dibuka, supaya tetap bisa dibuka
   saat internet terputus. Selama internet ada, selalu mengambil versi terbaru dari server.
   Aktif hanya di https (hosting) atau localhost (Live Server). File audio tidak disimpan.
   Kalau menambah file inti baru, naikkan angka VERSI supaya simpanan lama diganti.
   ===================================================================== */
const VERSI = 'nusantara-hayati-v1';
const INTI = [
  './', 'index.html', 'seri.html', 'css/style.css',
  'js/data.js', 'js/script.js', 'js/peta.js',
  'lib/lucide.min.js', 'lib/pdf.min.js', 'lib/pdf.worker.min.js', 'lib/page-flip.browser.js'
];
const BATAS_TUNGGU = 5000;   /* jaringan yang terlalu lambat (ms): pakai simpanan dulu kalau ada */

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(VERSI)
      .then((c) => Promise.allSettled(INTI.map((u) => c.add(u))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((nama) => Promise.all(nama.filter((n) => n !== VERSI).map((n) => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

function dariSimpanan(req) {
  const navigasi = req.mode === 'navigate';
  /* halaman seri.html?pulau=... yang belum pernah dibuka tetap bisa tampil: isinya dibuat dari data.js */
  return caches.match(req, { ignoreSearch: navigasi })
    .then((hit) => hit || (navigasi ? caches.match('index.html') : undefined));
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;                 /* CDN dan font: biarkan browser */
  if (req.headers.has('range') || /\.(mp3|m4a|wav|ogg|mp4)$/i.test(url.pathname)) return;   /* audio/video: tidak dicampuri */

  e.respondWith(new Promise((selesai) => {
    let terjawab = false;
    const jawab = (res) => { if (!terjawab && res) { terjawab = true; selesai(res); return true; } return false; };

    const timer = setTimeout(() => { dariSimpanan(req).then(jawab); }, BATAS_TUNGGU);

    fetch(req).then((res) => {
      clearTimeout(timer);
      if (res && res.status === 200 && res.type === 'basic') {
        const salinan = res.clone();
        caches.open(VERSI).then((c) => c.put(req, salinan));
      }
      jawab(res);
    }).catch(() => {
      clearTimeout(timer);
      dariSimpanan(req).then((hit) => { if (!jawab(hit)) jawab(Response.error()); });
    });
  }));
});