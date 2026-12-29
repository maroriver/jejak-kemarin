/* Menyimpan game di HP supaya bisa dimainkan tanpa internet.
   Cara kerja: tampilkan versi tersimpan, lalu ambil versi terbaru di latar belakang.
   Setelah Anda mengunggah perubahan, pemain mendapatkannya saat membuka game berikutnya. */
const GUDANG = "jejak-kemarin-v1";
const BERKAS = ["./", "manifest.webmanifest", "ikon-192.png", "ikon-512.png", "ikon-penuh-512.png", "ikon-apple.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(GUDANG)
    .then(g => g.addAll(BERKAS.map(b => new Request(b, {cache: "reload"}))))
    .then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => n.startsWith("jejak-kemarin-") && n !== GUDANG).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if(e.request.method !== "GET" || url.origin !== location.origin) return;
  const kunci = e.request.mode === "navigate" ? new URL("./", self.registration.scope).href : url.href;
  const terbaru = caches.open(GUDANG).then(async g => {
    const j = await fetch(kunci, {cache: "no-cache"});
    if(j.ok && !j.redirected) await g.put(kunci, j.clone());
    return j;
  });
  e.waitUntil(terbaru.catch(() => {}));
  e.respondWith(caches.open(GUDANG).then(g => g.match(kunci)).then(j => j || terbaru));
});
