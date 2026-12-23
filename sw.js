/* Service worker du hub : rend l'application installable et utilisable hors ligne.
   - Coquille de l'app (page, code, icônes, marché) : copiée dès l'installation, donc l'app s'ouvre hors ligne même
     juste après une mise à jour. Si cette copie échoue, l'ancienne version reste en place.
   - Le reste : réseau d'abord ; la copie sert sans connexion, ou quand le réseau tarde trop (métro, wifi faible).
   - Polices Google : copie d'abord (elles ne changent pas), pour ne pas bloquer l'ouverture.
   Les appels à l'API de GitHub (données privées) ne sont jamais mis en cache ici. */
const V = "24"; // à augmenter à chaque mise en ligne, ici ET dans index.html (?v=…) : la page ne reçoit jamais un script d'une autre version. v24 : nouvelle interface (v23 : nouveau style ; v22 : coquille copiée à l'installation, délai sur réseau lent ; v21 : patrimoine)
const CACHE = "hub-v" + V;
const COQUILLE = ["./", ...["interface.js", "app.js", "assets/langue.js", "assets/ios.js"].map(f => `${f}?v=${V}`), "assets/icone-180.png", "assets/icone-192.png", "assets/icone-512.png", "assets/icone.svg", "manifest.webmanifest", "data/market.json", "data/heatmap.json"];
const VERIFIES = new Set([...COQUILLE, "index.html"].map(f => { const x = new URL(f, location); return x.origin + x.pathname; })); // GitHub Pages les laisse dix minutes au navigateur : on demande chaque fois s'ils ont changé
const POLICES = ["fonts.googleapis.com", "fonts.gstatic.com"];
const DELAI = 4000; // en millisecondes, seulement quand une copie existe
const aGarder = u => { const x = new URL(u); return POLICES.includes(x.hostname) || x.pathname.includes("/i18n/"); };

self.addEventListener("install", e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(COQUILLE.map(f => new Request(f, { cache: "no-cache" })))).then(() => self.skipWaiting())
));
self.addEventListener("activate", e => e.waitUntil((async () => {
  const neuf = await caches.open(CACHE);
  for (const n of (await caches.keys()).filter(n => n !== CACHE)) {
    const vieux = await caches.open(n);
    for (const r of await vieux.keys()) if (aGarder(r.url) && !await neuf.match(r)) await neuf.put(r, await vieux.match(r)); // polices et langue : gardées d'une version à l'autre
    await caches.delete(n);
  }
  await self.clients.claim();
})()));

self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.hostname === "api.github.com") return;
  const copie = () => caches.match(e.request, { ignoreSearch: u.origin === location.origin });
  const reseau = fetch(VERIFIES.has(u.origin + u.pathname) ? new Request(e.request.url, { cache: "no-cache" }) : e.request).then(r => {
    if (r.ok || r.type === "opaque") { const c = r.clone(); e.waitUntil(caches.open(CACHE).then(k => k.put(e.request, c)).catch(() => {})); }
    return r;
  });
  e.waitUntil(reseau.catch(() => {})); // une réponse tardive met quand même la copie à jour
  e.respondWith((async () => {
    if (POLICES.includes(u.hostname)) { const c = await copie(); if (c) return c; }
    const lent = new Promise(ok => setTimeout(ok, DELAI)).then(copie).then(c => c || reseau); // sans copie, on attend le réseau
    try { return await Promise.race([reseau, lent]); } catch { return (await copie()) || Response.error(); }
  })());
});
