/* ---------- un de ses propres PDF, lu sur l'appareil avec pdf.js ---------- */
const trouverColonnes = (I, L, H) => { // les lignes de même corps qui s'empilent forment une colonne
  const poids = {}; I.forEach(i => { const k = Math.round(i.h * 2) / 2; poids[k] = (poids[k] || 0) + i.s.length; }); const corps = +(Object.entries(poids).sort((a, b) => b[1] - a[1])[0]?.[0] || 0); if (!corps) return { corps: 10, C: [] };
  const T = I.filter(i => Math.abs(i.h - corps) < corps * .22).sort((a, b) => a.y - b.y), G = [], R = []; // d'abord les lignes, puis leurs morceaux de gauche à droite
  for (const i of T) { const g = G.at(-1); if (g && i.y - g.y < corps * .3) g.L.push(i); else G.push({ y: i.y, L: [i] }); }
  for (const g of G) { let r = null; for (const i of g.L.sort((a, b) => a.x - b.x)) { if (r && i.x - r.x2 < corps * .62) { r.s += (i.x - r.x2 > corps * .12 && !/\s$/.test(r.s) ? " " : "") + i.s; r.x2 = Math.max(r.x2, i.x + i.w); } else R.push(r = { x: i.x, x2: i.x + i.w, y: g.y, s: i.s }); } }
  const B = []; for (const r of R.sort((a, b) => a.y - b.y)) { let v = null, md = 1e9; for (const b of B) { const d = r.y - b.y2; if (d < corps * .6 || d > corps * 2.7 || (d > corps * 2.1 && R.some(o => o !== r && Math.abs(o.y - r.y) < corps * .3 && o.x < b.x2 && o.x2 > b.x))) continue; const c = Math.min(r.x2, b.x2) - Math.max(r.x, b.x); if (c > .6 * Math.min(r.x2 - r.x, b.x2 - b.x) && Math.abs(r.x - b.x) < corps * 3.2 && d < md) { v = b; md = d; } } if (v) { v.R.push(r); v.y2 = r.y; v.x = Math.min(v.x, r.x); v.x2 = Math.max(v.x2, r.x2); } else B.push({ x: r.x, x2: r.x2, y: r.y, y2: r.y, R: [r] }); }
  let C = B.filter(b => b.R.length >= 2 && b.x2 - b.x > corps * 6).map(b => ({ x: b.x - corps * .3, y: b.y - corps * 1.1, w: b.x2 - b.x + corps * .6, h: b.y2 - b.y + corps * 1.6, R: b.R }));
  C = C.filter(c => !C.some(o => o !== c && o.w * o.h > c.w * c.h && c.x >= o.x - 3 && c.x + c.w <= o.x + o.w + 3 && c.y >= o.y - 3 && c.y + c.h <= o.y + o.h + 3));
  const pris = new Set(C.flatMap(c => c.R)); for (const r of R) if (!pris.has(r)) { const c = C.find(c => r.x > c.x - corps && r.x2 < c.x + c.w + corps && r.y > c.y && r.y < c.y + c.h); if (c) c.R.push(r); } // une ligne justifiée coupée en deux
  for (const c of C) { const L = []; for (const r of c.R.sort((a, b) => a.y - b.y || a.x - b.x)) { const l = L.at(-1); if (l && Math.abs(l.y - r.y) < corps * .3) l.s += " " + r.s; else L.push({ x: r.x, y: r.y, s: r.s }); } c.R = L; }
  const rang = []; for (const c of C.sort((a, b) => a.y - b.y || a.x - b.x)) { const g = rang.find(g => Math.abs(g.y - c.y) < corps * 3 && g.L.some(o => Math.abs(o.x + o.w - c.x) < corps * 4 || Math.abs(c.x + c.w - o.x) < corps * 4)); if (g) g.L.push(c); else rang.push({ y: c.y, L: [c] }); }
  rang.forEach(g => { g.L.sort((a, b) => a.x - b.x); g.x = g.L[0].x; g.b = Math.max(...g.L.map(c => c.y + c.h)); });
  const gros = I.filter(i => i.h > corps * 1.25).sort((a, b) => b.y - a.y);
  for (const g of rang) { const x2 = Math.max(...g.L.map(c => c.x + c.w)), T = []; for (const i of gros) { if (i.y > g.L[0].y + corps || i.x + i.w < g.x || i.x > x2) continue; const u = T.at(-1); if (u && (Math.abs(i.h - u.h) > u.h * .15 || u.y - i.y > u.h * 1.7)) break; if (!u && C.some(c => c.y + c.h > i.y && c.y + c.h < g.L[0].y + corps && c.x < x2 && c.x + c.w > g.x)) break; T.push(i); } if (T.length) { g.y = T.at(-1).y - T.at(-1).h; g.L[0].t = T.sort((a, b) => Math.abs(a.y - b.y) > 3 ? a.y - b.y : a.x - b.x).map(i => i.s.trim()).join(" "); } } rang.sort((a, b) => { const c = Math.min(a.b, b.b) - Math.max(a.y, b.y); return c > .3 * Math.min(a.b - a.y, b.b - b.y) ? a.x - b.x : a.y - b.y; });
  return { corps, C: rang.flatMap(g => g.L) };
};
const pdfLib = () => { // le lecteur de PDF de l'app, chargé à la première ouverture
  if (!Promise.withResolvers) Promise.withResolvers = () => { let a, b; const p = new Promise((x, y) => { a = x; b = y; }); return { promise: p, resolve: a, reject: b }; };
  return chargerPdfJs();
};
const ouvreDoc = async (lib, data) => { const q = lib.getDocument({ data, isEvalSupported: false }); try { return await q.promise; } catch (e) { q.destroy().catch(() => {}); throw e; } }; // un PDF qui ne s'ouvre pas ne laisse pas son lecteur en mémoire
/* le texte de toutes les pages, avec les mots qu'il apprend au passage ; souffle() laisse la main entre deux pages */
const pagesFlux = async (doc, lib, souffle) => { const X = []; for (let p = 1; p <= doc.numPages; p++) { await souffle?.(); const pg = await doc.getPage(p); X.push(await pageFlux(pg, lib)); if (souffle) pg.cleanup(); } apprendreB(X.map(p => p.t).join("\n\n")); return X; };
const lireBrief = (id, vise) => {
  const b = BRIEFS.find(b => b.id === String(id)); if (!b) return dire("Ce brief n’est plus dans ta liste.");
  if (!b.f || !GH.pret) return briefSansPdf(b);
  ouvrirPdf({ name: `Brief du ${jm(b.d)}`, vise }, async () => { const t = await BRIEFS_APP.pdf(b.f, 1); verifierIndex(b); return t; }, () => S.jns[b.id] ||= { p: 0, m: "page", c: 0 });
};
const briefSansPdf = b => { // un brief noté à la main, ou la version d'exemple
  const r = tab(D["morning-brief"]?.briefs).find(x => String(x.id) === b.id), P1 = [b.r, r?.texte_indexe].filter(Boolean).join("\n").split(/\n+/).filter(l => l.trim());
  pousser(nomRetour(), `<div class="defile"><h1 class="titre large">${esc(b.t)}</h1><p class="muet">${maj1(long(b.d))}${b.f ? "" : ", sans PDF"}</p><div class="b-mot" style="font-size:${S.taille}px">${P1.map(l => `<p>${esc(l)}</p>`).join("") || "<p>Rien d’écrit pour ce brief.</p>"}</div></div>`, "", b.t).redessine = () => {};
};
const pourquoiPdf = e => e?.status === 0 ? ["Pas de connexion", "Ce PDF s’ouvrira dès que tu seras en ligne."] : e?.status === 404 ? ["PDF introuvable", "Il n’est plus à sa place dans ton dépôt privé."] : e?.status ? ["Ce PDF n’arrive pas", `${e.message}.`] : e?.name === "PasswordException" ? ["Ce PDF est protégé", "Il faut un mot de passe pour l’ouvrir."] : ["Ce PDF ne s’ouvre pas", "Le fichier est peut-être abîmé."];
/* f : un fichier choisi ici, ou { name, vise } avec donnees : une promesse (ou une fonction, pour pouvoir réessayer) qui rend le contenu */
const ouvrirPdf = async (f, donnees, garde) => {
  fermer(); const nom = f.name.replace(/\.pdf$/i, ""), dOu = nomRetour(), att = pousser(dOu, `<div class="defile"><div class="rien" style="padding-inline:0"><b class="large">Ouverture…</b><p>${esc(nom)}</p></div></div>`, "", nom); att.redessine = () => {};
  try {
    const lib = await pdfLib();
    const doc = await ouvreDoc(lib, await (typeof donnees === "function" ? donnees() : donnees) || await f.arrayBuffer()), P1 = await doc.getPage(1), v1 = P1.getViewport({ scale: 1 }), L = v1.width, H = v1.height, memo = {}, tache = { r: null };
    let tour = 0; const peindre = async (z, p, k) => { const moi = ++tour, pg = await doc.getPage(p + 1); if (moi !== tour) return; const v = pg.getViewport({ scale: 1 }), b = L / v.width, e = Math.min(k * b * Math.min(devicePixelRatio || 1, 3), Math.sqrt(13e6 / (v.width * v.height))), c = document.createElement("canvas"), vv = pg.getViewport({ scale: e }); c.width = vv.width; c.height = vv.height; c.style.cssText = `width:${v.width * b}px;height:${v.height * b}px;display:block;background:#fff`; try { tache.r?.cancel(); } catch {} tache.r = pg.render({ canvasContext: c.getContext("2d"), viewport: vv }); await tache.r.promise; z.replaceChildren(c); };
    const info = async p => memo[p] ||= (async () => { const pg = await doc.getPage(p + 1), v = pg.getViewport({ scale: 1 }), b = L / v.width, tc = await pg.getTextContent(), I = tc.items.filter(i => i.str?.trim()).map(i => { const m = lib.Util.transform(v.transform, i.transform); return { s: i.str, x: m[4] * b, y: m[5] * b, w: i.width * b, h: Math.hypot(m[2], m[3]) * b, droit: Math.abs(m[1]) < .01 }; }).filter(i => i.droit); return { ...trouverColonnes(I, L, H), H: v.height * b }; })();
    const vu = {}, mini = {}; const D = { garde, fin: () => { doc.destroy(); LECTURE.envoyer(); }, hautDe: p => vu[p]?.H, nom, n: doc.numPages, L, H, corps: 10, corpsDe: p => vu[p]?.corps || 10,
      poser: async (z, p) => { await peindre(z, p, 1.4 * (z.closest(".jr-v").clientWidth / L)); }, net: (z, p, k) => peindre(z, p, k).catch(() => {}),
      cols: async p => (vu[p] = await info(p)).C, vign: p => mini[p] ? `<img class="cv" style="aspect-ratio:auto" src="${mini[p]}" alt="">` : '<span class="cv vide-v"></span>',
      remplir: async z => { for (const s of $$("[data-v]", z)) { const p = +s.dataset.v; if (!s.isConnected) return; if (!mini[p]) { const pg = await doc.getPage(p + 1), v = pg.getViewport({ scale: 1 }), c = document.createElement("canvas"), vv = pg.getViewport({ scale: 240 / v.width }); c.width = vv.width; c.height = vv.height; await pg.render({ canvasContext: c.getContext("2d"), viewport: vv }).promise; mini[p] = c.toDataURL("image/jpeg", .8); } s.innerHTML = D.vign(p); } },
      texte: async (p, c) => { const P = [], x0 = c.x, G = c.R.slice(1).map((r, i) => r.y - c.R[i].y).sort((a, b) => a - b), pas = G[G.length >> 1] || 0; let y = null; for (const r of c.R) { const s = r.s.trim(), saut = y != null && r.y - y > pas * 1.3; y = r.y; if (saut) P.push(s); else if (P.length && /[a-zà-ÿ]-$/.test(P.at(-1))) P[P.length - 1] = P.at(-1).slice(0, -1) + s; else if (P.length && r.x - x0 < vu[p].corps * 1.2) P[P.length - 1] += " " + s; else P.push(s); } return { t: c.t || "", P }; } };
    if (garde) D.flux = () => D._f ||= pagesFlux(doc, lib).then(X => fluxDoc(X, MOTS_B)).catch(e => { D._f = null; throw e; });
    if (!PAGES.includes(att)) return void doc.destroy(); att.source = null; retour(); VISE = f.vise || null; lecteur(D, PAGES.at(-1)?.getAttribute("aria-label") === "Briefs" ? "Briefs" : dOu);
  } catch (e) { const [t, x] = pourquoiPdf(e); att.encore = typeof donnees === "function" ? () => { att.source = null; retour(); ouvrirPdf(f, donnees, garde); } : null; if (PAGES.includes(att)) $(".rien", att).innerHTML = `<b class="large">${t}</b><p>${esc(x)}</p>${att.encore && e?.status !== 404 ? '<button type="button" class="gros vide" data-a="pdfEncore">Réessayer</button>' : ""}`; }
};
ACT.pdfEncore = () => PAGES.at(-1)?.encore?.();
