const V = "evans-languages-1.0.22";

const ARQ = ["./", "index.html", "style.css", "app.js", "raquel.js", "idioma.js", "linguas.js", "trad/fr-en-1.js", "en01.js", "en02.js", "en03.js", "en04.js", "en05.js", "en06.js", "en07.js", "en08.js", "en09.js", "en10.js", "en11.js", "en12.js", "es01.js", "es02.js", "es03.js", "es04.js", "es05.js", "es06.js", "es07.js", "es08.js", "es09.js", "es10.js", "es11.js", "es12.js", "de01.js", "de02.js", "de03.js", "de04.js", "de05.js", "de06.js", "de07.js", "de08.js", "de09.js", "de10.js", "de11.js", "de12.js", "pt01.js", "pt02.js", "pt03.js", "pt04.js", "pt05.js", "pt06.js", "pt07.js", "pt08.js", "pt09.js", "pt10.js", "pt11.js", "pt12.js", "config.js", "conta.js", "licoes1.js", "licoes2.js", "licoes3.js", "licoes4.js", "licoes5.js", "licoes6.js", "licoes7.js", "licoes8.js", "licoes9.js", "licoes10.js", "licoes11.js", "licoes12.js", "licoes-a1-mais.js", "licoes-c2-mais.js", "licoes-c1-mais.js", "licoes-b2-mais.js", "licoes-b1-mais.js", "licoes-a2-mais.js", "fonts/bricolage.woff2", "fonts/lexend.woff2", "manifest.webmanifest", "icon.svg", "icon-192.png", "icon-512.png", "privacidade.html", "vendor/firebase/firebase-app.js", "vendor/firebase/firebase-auth.js", "vendor/firebase/firebase-firestore.js"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(ARQ.map(u => new Request(u, { cache: "reload" }))))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== V).map(n => caches.delete(n))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
