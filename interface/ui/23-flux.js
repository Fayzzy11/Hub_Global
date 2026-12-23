/* ---------- un brief en grand texte : titres, repères, puces, tableaux et paragraphes, dans l'ordre de lecture ---------- */
const REPERES = { THEBIGPICTURE: "The big picture", BIGPICTURE: "The big picture", KEYTAKEAWAY: "Key takeaway", TAKEAWAY: "Takeaway", OVERLAP: "Overlap", KEYPOINTS: "Key points", WHYITMATTERS: "Why it matters", OPENQUESTION: "Open question", OPENQUESTIONS: "Open questions", SUMMARY: "Summary", BACKGROUND: "Background", THEMEMBERS: "The members" };
const NOMS = /\b(federal reserve|middle east|wall street|hong kong|big read|january|february|march|april|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sep|sept|oct|nov|dec|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/g, COMMUNS = /^(markets?|read|media|private|equity|equities|capital|global|energy|companies|technology|tech|policy|trade|data|services|management|assets?|investment|digital|credit|bank|banks|big|first|new)$/;
const SIGLES = new Set("US UK EU UN UAE AI FX EM FT G7 G20 IPO M&A PE VC ETF GDP CPI PCE ECB BOE BOJ IMF WTO NATO OPEC UBS HSBC LNG SEC DOJ FOMC CEO CFO REIT ESG HY IG".split(" "));
const PROPRE = { "\ue081": "(", "\ue082": ")", "\ue088": "-", "\ue089": "–", "\ue092": ":", "\ue097": "<", "\ue0a3": "~", "\u02bc": "’", "\u02ee": "”" };
const nu = s => s.replace(/\s+/g, ""), net = s => s.replace(/[\u0001\u0002]/g, ""), PUCE = /^[•▪■●]/;

/* les mots d'une page, et ce qui est dessiné autour : puces, filets, barres */
const pageFlux = async (pg, lib) => {
  const v = pg.getViewport({ scale: 1 }), O = lib.OPS, U = lib.Util, tc = await pg.getTextContent(), ol = await pg.getOperatorList(), noms = {}, D = [];
  const nom = f => noms[f] ??= (() => { try { return (pg.commonObjs.has(f) && pg.commonObjs.get(f).name) || f; } catch { return f; } })();
  const I = tc.items.filter(i => i.str?.trim()).map(i => { const m = U.transform(v.transform, i.transform), f = nom(i.fontName); return { s: i.str, x: m[4], y: m[5], w: i.width, h: Math.hypot(m[2], m[3]), f, g: /bold|black|heavy|semi/i.test(f) ? 1 : 0, droit: Math.abs(m[1]) < .01 }; }).filter(i => i.droit);
  try {
    let M = v.transform, trace = []; const P = [];
    ol.fnArray.forEach((fn, k) => {
      const a = ol.argsArray[k];
      if (fn === O.save) P.push(M); else if (fn === O.restore || fn === O.paintFormXObjectEnd) M = P.pop() || M; else if (fn === O.transform) M = U.transform(M, a); else if (fn === O.paintFormXObjectBegin) { P.push(M); if (a[0]) M = U.transform(M, a[0]); }
      else if (fn === O.constructPath) { let i = 0, t = null; const pt = (x, y) => t.push(U.applyTransform([x, y], M)), q = a[1]; for (const o of a[0]) if (o === O.rectangle) { trace.push(t = []); pt(q[i], q[i + 1]); pt(q[i] + q[i + 2], q[i + 1] + q[i + 3]); i += 4; } else if (o === O.moveTo) { trace.push(t = []); pt(q[i], q[i + 1]); i += 2; } else if (o === O.lineTo) { pt(q[i], q[i + 1]); i += 2; } else if (o === O.curveTo) { pt(q[i + 4], q[i + 5]); i += 6; } else if (o === O.curveTo2 || o === O.curveTo3) { pt(q[i + 2], q[i + 3]); i += 4; } }
      else if (fn === O.endPath) trace = [];
      else if ([O.fill, O.eoFill, O.fillStroke, O.eoFillStroke, O.stroke].includes(fn)) { for (const t of trace) { const X = t.map(p => p[0]), Y = t.map(p => p[1]), x = Math.min(...X), y = Math.min(...Y); D.push({ x, y, l: Math.max(...X) - x, h: Math.max(...Y) - y }); } trace = []; }
    });
  } catch (e) { console.warn(e); } // sans les dessins, le texte se lit quand même
  for (const d of D) if (d.l > 1.8 && d.l < 6 && d.h > 1.8 && d.h < 6) { // une puce dessinée devient un signe, posé sur la ligne qu'elle ouvre
    const m = d.y + d.h / 2, t = I.filter(i => i.y - m > -1 && i.y - m < i.h * .7 && i.x >= d.x + d.l * .5 && i.x < d.x + i.h * 3).sort((a, b) => a.x - b.x)[0]; if (t && !PUCE.test(t.s)) I.push({ s: "•", x: d.x, y: t.y, w: Math.min(d.l, t.x - d.x - .5), h: t.h, f: "", g: 0, droit: true });
  }
  return { t: tc.items.map(i => (i.str || "") + (i.hasEOL ? "\n" : "")).join(""), I, L: v.width, H: v.height, D: D.filter(d => (d.h < 2.5 && d.l > 15) || (d.l > 12 && d.l < v.width * .8 && d.h >= 6 && d.h < 40)) };
};

/* « WHYITMATTERS » : l'espacement des lettres a mangé les espaces, on retrouve les mots les moins nombreux */
const PETITS = new Set("a i an as at by in is it of on or to up us uk eu ai no we my do go be fx vs".split(" "));
const decouper = (s, mots) => {
  const w = s.toLowerCase(), ok = m => m.length < 3 ? PETITS.has(m) : mots.has(m); if (ok(w)) return s;
  const B = [[0, []]]; for (let i = 1; i <= w.length; i++) for (let j = Math.max(0, i - 18); j < i; j++) { const m = w.slice(j, i); if (B[j] && ok(m)) { const c = B[j][0] + 1 + (m.length < 3 ? .6 : 0); if (!B[i] || c < B[i][0]) B[i] = [c, [...B[j][1], s.slice(j, i)]]; } }
  return B[w.length]?.[1].join(" ");
};
const etiquette = (A, mots) => { // le texte d'une étiquette en capitales, avec ses espaces ; « M A R K E T S » n'en a pas de vrais
  let s = "", x = null; for (const i of A) { const t = i.s.trim().split(/\s+/); s += (x != null && i.x - x > i.h * .3 ? " " : "") + t.join(t.filter(m => m.length < 2).length * 2 >= t.length ? "" : " "); x = i.x + i.w; }
  if (REPERES[nu(s)]) return REPERES[nu(s)];
  return s.split(/([·|&,:()\/ -]|[’'].*?(?= |$)|\d+)/).map(z => /^\p{L}+$/u.test(z) ? decouper(z, mots) || z : /^[·|]$/.test(z) ? " · " : z).join("").replace(/^\s*0\d\s*/, "").replace(/ +/g, " ").trim().toLowerCase();
};

const fluxPage = (p, doc, une) => {
  const { L, H, D = [] } = p, { mots, coller } = doc; let I0 = p.I;
  const poids = {}; I0.forEach(i => { const k = Math.round(i.h * 2) / 2; if (k >= 7.8) poids[k] = (poids[k] || 0) + i.s.trim().length; }); const corps = +(Object.entries(poids).sort((a, b) => b[1] - a[1])[0]?.[0] || 10);
  let ym = -1; if (une) for (const i of I0.filter(i => i.h > corps * 2.2 && i.y < H * .2).sort((a, b) => a.y - b.y)) { if (ym >= 0 && I0.some(o => o.h <= corps * 2.2 && o.y > ym + corps * .5 && o.y < i.y - corps * .5)) break; ym = i.y; } // l'en-tête du journal ne se relit pas ; un grand titre sous la ligne de la date, si
  const lignes = I => { const G = []; for (const i of [...I].sort((a, b) => a.y - b.y)) { const g = G.at(-1); if (g && i.y - g.y < corps * .35) g.L.push(i); else G.push({ y: i.y, L: [i] }); } G.forEach(g => g.L.sort((a, b) => a.x - b.x)); return G; };
  const petit = i => i.h < corps * .86, dit = A => nu(A.map(i => i.s).join("")), repere = (A, n = 3) => { const s = dit(A); return A.length > 0 && A.every(petit) && !/\p{Ll}/u.test(s) && (s.match(/\p{Lu}/gu) || []).length >= n; };
  const texte = A => { let s = "", x = null, h = 0, g = 0; for (const i of A) { let t = i.s; if (!t.trim()) continue; const e = x != null && (i.x - x > Math.min(h, i.h) * .13) && !/\s$/.test(s) && !/^\s/.test(t); if (!!i.g !== !!g) { s += (g ? "\u0002" : "") + (e ? " " : "") + (i.g ? "\u0001" : ""); g = i.g; } else if (e) s += " "; s += t; x = i.x + i.w; h = i.h; } return (s + (g ? "\u0002" : "")).trim(); };
  const tout = A => lignes(A).map(g => texte(g.L)).reduce((a, b) => a ? coller(a, b) : b, "");
  const prendre = f => { const A = I0.filter(f); I0 = I0.filter(i => !A.includes(i)); return A; };

  // un tableau : des filets faits des mêmes morceaux bout à bout, avec du texte entre eux
  const PRETS = [], filets = []; for (const d of D.filter(d => d.h < 2.5).sort((a, b) => a.y - b.y || a.x - b.x)) { const f = filets.at(-1); if (f && Math.abs(f.y - d.y) < 1.5) { if (Math.abs(f.X.at(-1) - d.x) < 2.5) f.X.push(d.x + d.l); } else filets.push({ y: d.y, X: [d.x, d.x + d.l] }); }
  for (let n = 0; n < filets.length; n++) {
    const X = filets[n].X; let m = n; while (X.length > 2 && filets[m + 1]?.X.length === X.length && filets[m + 1].X.every((x, i) => Math.abs(x - X[i]) < 3) && filets[m + 1].y - filets[m].y < H * .25) m++; if (m === n) continue;
    const y0 = filets[n].y, dans = (i, c) => i.x >= X[c] - 2 && i.x < X[c + 1] - 2, T = I0.filter(i => i.y < y0 && i.y > y0 - corps * 4 && petit(i) && i.x >= X[0] - 2 && i.x < X.at(-1)), yt = Math.max(-1, ...T.map(i => i.y)), haut = []; let y = yt; for (const g of lignes(T).reverse()) if (y - g.y < g.L[0].h * 1.6) { haut.push(...g.L); y = g.y; }
    const col = X.slice(1), cel = (A, c) => { const Q = A.filter(i => dans(i, c)); return !Q.length ? "" : repere(Q) ? doc.casse(etiquette(Q, mots)) : tout(Q); }, R = [[...col.map((_, c) => cel(haut, c))]];
    for (let k = n; k < m; k++) { const A = I0.filter(i => i.y > filets[k].y && i.y < filets[k + 1].y && i.x >= X[0] - 2 && i.x < X.at(-1)); if (A.length) R.push(col.map((_, c) => cel(A, c))); }
    prendre(i => haut.includes(i) || (i.y > y0 && i.y < filets[m].y && i.x >= X[0] - 2 && i.x < X.at(-1))); PRETS.push({ y: y0, R: [{ x: X[0], x2: X.at(-1), y: y0, h: corps, A: [], E: { k: "t", L: R } }] }); n = m;
  }
  // une figure en barres : le nom à gauche, la valeur à droite, sur la même ligne
  const barres = []; for (const d of D.filter(d => d.h >= 6).sort((a, b) => a.y - b.y)) { const y = d.y + d.h / 2, m = I0.filter(i => petit(i) && i.y - y > -1 && i.y - y < i.h * .8), x = d.x + d.l, suite = (A, x0) => { const R = []; for (const i of A) { if (Math.abs(i.x - x0) > corps * 1.4) break; R.push(i); x0 = i.x + i.w; } return R; }, v = suite(m.filter(i => i.x >= x - 1).sort((a, b) => a.x - b.x), x), n = m.filter(i => i.x + i.w <= d.x + 1 && i.x > d.x - corps * 9).sort((a, b) => a.x - b.x); if (v.length && n.length) barres.push({ d, n, v }); }
  if (barres.length > 1) { const B = barres.flatMap(b => [...b.n, ...b.v]), mx = Math.max(...barres.map(b => b.d.l)); prendre(i => B.includes(i)); PRETS.push({ y: barres[0].n[0].y, R: [{ x: Math.min(...B.map(i => i.x)), x2: Math.max(...B.map(i => i.x + i.w)), y: barres[0].n[0].y, h: corps, A: [], E: { k: "f", L: barres.map(b => [net(texte(b.n)), net(texte(b.v)), String(Math.round(b.d.l / mx * 100))]) } }] }); }

  // des morceaux posés côte à côte deviennent une ligne ; un grand blanc sépare deux colonnes
  let pied = 0; const G = lignes(I0.filter(i => i.y > ym + (i.h < corps * .96 ? corps * 3.2 : 1) || ym < 0)).filter(g => { const s = dit(g.L); if (g.y > H * .8 && /^preparedfrom(articles|claude)/i.test(s) && !/reader\.\p{L}/iu.test(s)) pied = 1; return !(pied && g.L.every(petit)) && !(g.y > H * .88 && /^(page)?\d+(of|\/)\d+$/i.test(s)); });
  const couper = g => { const R = []; let r = null; for (const i of g.L) { if (r && (i.x - r.x2 < Math.max(corps * .9, i.h * .4) || (/^[•▪■●–]$/.test(dit(r.A)) && i.x - r.x2 < corps * 3))) { r.A.push(i); r.x2 = Math.max(r.x2, i.x + i.w); } else R.push(r = { x: i.x, x2: i.x + i.w, y: i.y, A: [i] }); } R.forEach(r => { const n = r.A.reduce((s, i) => s + i.s.length, 0); r.h = r.A.reduce((s, i) => s + i.h * i.s.length, 0) / n; r.gras = r.A.every(i => i.g); }); return R.filter(r => !(r.A.every(petit) && /^0\d$/.test(dit(r.A)))); }; // le numéro d'un article, posé à l'autre bout de la ligne, ne se lit pas
  const RG = []; // les rangées, dans l'ordre
  for (let n = 0; n < G.length; n++) {
    const R = couper(G[n]), gr = R.filter(r => r.h > corps * 1.08); if (!R.length) continue;
    const chiffres = gr.length >= 3 && gr.length === R.length, dates = !chiffres && R.length >= 3 && R.every(r => r.gras && r.x2 - r.x < L / R.length && !repere(r.A));
    if (chiffres || dates) { // une rangée de chiffres, ou de dates, avec sa légende dessous
      const N = R.map(r => [r, []]); let y = G[n].y, m = n + 1; for (; m < G.length && G[m].y - y < corps * 1.9 && !repere(G[m].L) && (chiffres ? G[m].L.every(petit) : couper(G[m]).every(r => N.some(([c], j) => Math.abs(c.x - r.x) < 3 && r.x2 < (N[j + 1]?.[0].x ?? L)))); m++) { y = G[m].y; for (const i of G[m].L) (N.findLast(c => c[0].x <= i.x + 3) || N[0])[1].push(i); }
      if (m > n + 1) { RG.push({ y: G[n].y, R: [{ x: Math.min(...R.map(r => r.x)), x2: Math.max(...G.slice(n, m).flatMap(g => g.L.map(i => i.x + i.w))), y: G[n].y, h: corps, A: [], E: { k: "n", d: dates, L: N.map(([a, I]) => [net(texte(a.A)), net(tout(I))]) } }] }); n = m - 1; continue; }
    }
    RG.push({ y: G[n].y, R });
  }
  RG.push(...PRETS); RG.sort((a, b) => a.y - b.y);
  const titre = r => !r.E && (r.h > corps * 1.15 || (r.gras && r.h > corps * 1.04 && r.A.length) || (doc.capitales && (s => !/\p{Ll}/u.test(s) && (s.match(/\p{Lu}/gu) || []).length > 9)(dit(r.A))));
  RG.forEach((g, n) => { const t = RG[n + 1]?.R; if (g.R.length > 1 && t?.length === 1 && titre(t[0]) && t[0].y - g.y < t[0].h + corps * 1.6 && g.R.every(r => repere(r.A) && !REPERES[dit(r.A)])) { const [a, ...B] = g.R; B.forEach(b => a.A.push({ ...b.A[0], s: "·", x: a.x2 + a.h, w: 0 }, ...b.A)); a.x2 = B.at(-1).x2; g.R = [a]; } }); // deux étiquettes au-dessus d'un titre n'en font qu'une
  const T = RG.flatMap(g => g.R), gauche = Math.min(...T.map(r => r.x));
  const blancs = R => { const X = R.map(r => [r.x, r.x2]).sort((a, b) => a[0] - b[0]), B = []; let f = X[0]?.[1]; for (const [a, b] of X) { if (a - f > corps * .9) B.push([f, a]); f = Math.max(f, b); } return B.sort((a, b) => (b[1] - b[0]) - (a[1] - a[0])); };
  // chaque titre qui n'a rien à sa droite ouvre un article
  const articles = RG => { const S1 = [[]]; RG.forEach((g, n) => { const t = g.R[0], av = RG[n - 1], u = g.R.length === 1 && titre(t) && !(av?.R.length === 1 && titre(av.R[0]) && g.y - av.y < t.h * 1.8); const cote = u && T.some(o => o.x > t.x2 + corps && Math.abs(o.y - t.y) < corps * 2.2 && T.some(q => Math.abs(q.x - o.x) < corps && q.y < t.y && q.y > t.y - corps * 5) && T.some(q => Math.abs(q.x - o.x) < corps && q.y > t.y && q.y < t.y + corps * 3)); if (u && !cote) { const k = S1.at(-1).at(-1), kic = k && k.R.length === 1 && repere(k.R[0].A) && g.y - k.y < t.h + corps * 1.6 ? S1.at(-1).pop() : null; S1.push(kic ? [kic] : []); } S1.at(-1).push(g); }); return S1; };
  // une page montée en deux colonnes de journal, avec des titres des deux côtés, se lit colonne par colonne
  let sections = null; for (let s = 0; s < RG.length - 10 && !sections; s++) for (let k = RG.length; k > RG.length - 5 && !sections; k--) { const U = RG.slice(s, k).flatMap(g => g.R), [q] = blancs(U); if (!q) continue; const A = U.filter(r => r.x < q[1] - 1), B = U.filter(r => r.x >= q[1] - 1); if (!A.some(titre) || !B.some(titre) || B.length < 8) continue; const cote = X => RG.slice(s, k).map(g => ({ y: g.y, R: g.R.filter(r => X.includes(r)) })).filter(g => g.R.length); sections = [...articles(RG.slice(0, s)), ...articles(cote(A)), ...articles(cote(B)), ...articles(RG.slice(k))]; }
  sections ||= articles(RG);
  const SUITE = []; let nf = 0; // les lignes, dans l'ordre où on les lit
  const lire1 = (Q, prof = 0) => {
    let i = 0, plein = null; while (i < Q.length) {
      let bon = 0; const U = []; for (let k = i; k < Q.length; k++) { U.push(...Q[k].R); if (blancs(U).length) bon = k + 1; else if (Math.max(...U.map(r => r.x2)) - Math.min(...U.map(r => r.x)) > (L - 2 * gauche) * .94) break; }
      if (bon && prof < 4) {
        let P = Q.slice(i, bon); const [, x] = blancs(P.flatMap(g => g.R))[0], aDroite = g => g.R.some(r => r.x >= x - 1), d = P.findLastIndex(aDroite), c = P.findIndex((g, k) => k > d && repere([g.R[0].A[0]].filter(Boolean).concat(g.R[0].A.slice(1).filter(petit)))); if (c > 0) P = P.slice(0, c);
        let k = 0; while (plein != null && k < P.findIndex(aDroite) && P[k].y - Q[i + k - 1].y < corps * 1.9 && !repere(P[k].R[0].A.filter((a, n, A) => n < 1 || petit(a)))) k++; // une fin de paragraphe courte, juste au-dessus de deux colonnes, reste au paragraphe
        if (k) { for (const g of P.slice(0, k)) for (const r of g.R) SUITE.push({ ...r, f: plein }); i += k; continue; }
        const A = P.map(g => ({ y: g.y, R: g.R.filter(r => r.x < x - 1) })).filter(g => g.R.length), B = P.map(g => ({ y: g.y, R: g.R.filter(r => r.x >= x - 1) })).filter(g => g.R.length);
        plein = null; lire1(A, prof + 1); lire1(B, prof + 1); i += P.length; continue;
      }
      if (plein == null) plein = ++nf; for (const r of Q[i].R) SUITE.push({ ...r, f: plein }); i++;
    }
  };
  sections.forEach(q => lire1(q));

  // les lignes deviennent des paragraphes
  const PAS = {}, BORD = {}; SUITE.forEach((r, i) => { const o = SUITE[i - 1]; BORD[r.f] = Math.max(BORD[r.f] || 0, r.x2); if (o && o.f === r.f && r.y - o.y < corps * 2 && r.y > o.y) (PAS[r.f] ||= []).push(r.y - o.y); }); const pas = f => { const P = (PAS[f] || [corps * 1.4]).sort((a, b) => a - b); return P[P.length >> 1]; };
  const E = []; let av = null, cle = "", neuf = 0;
  SUITE.forEach((r, n) => {
    const der = E.at(-1), t0 = av, sui = SUITE[n + 1]; av = r;
    if (r.E) { neuf = 1; return void E.push(r.E); }
    if (titre(r)) { cle = ""; neuf = 1; const s = net(texte(r.A)); if (der?.k === "h" && (t0.f === r.f || (r.y > t0.y && Math.abs(r.x - t0.x) < corps)) && r.y - t0.y < r.h * 1.8 && Math.abs(der.h - r.h) < r.h * .15) der.s = coller(der.s, s); else E.push({ k: "h", s, h: r.h }); return; }
    let A = r.A, j = 0, avant = ""; const puce = PUCE.test(dit(A)); if (puce) { const i = A[0]; A = dit([i]).length > 1 ? [{ ...i, s: i.s.replace(/^\s*[•▪■●]\s*/, "") }, ...A.slice(1)] : A.slice(1); if (!A.length) return void (av = t0); }
    const x0 = A[0].x;
    while (j < A.length && petit(A[j])) j++; if (repere(A.slice(0, j), j < A.length && A[0].g ? 2 : 3)) {
      const lab = etiquette(A.slice(0, j), mots), connu = REPERES[dit(A.slice(0, j))]; A = A.slice(j); cle = connu || "";
      if (puce && A.length) avant = lab; else { E.push({ k: !A.length && sui && titre(sui) && sui.f === r.f ? "r" : "l", s: lab, c: !connu }); neuf = 1; if (!A.length) return; }
    }
    const s = texte(A), pt = A.every(petit); if (!s) return void (av = t0);
    // une ligne courte, toute en gras, seule au-dessus d'un paragraphe : c'est un intertitre
    const der1 = E.at(-1), fin = der1 && /[.!?:”"’')…]$/.test(net(der1.s || "")), memeF = t0 && t0.f === r.f, dy = memeF ? r.y - t0.y : 0;
    if (!puce && (!pt || /^(sources?|notes?)$/i.test(net(s))) && r.gras && sui && !sui.gras && !titre(sui) && sui.f === r.f && r.x2 < BORD[r.f] - corps * 6 && !/[.,;:]$/.test(net(s)) && (neuf || fin || der1?.k !== "p")) { neuf = 1; cle = ""; return void E.push({ k: "l", s: net(s) }); }
    const k = pt ? "s" : puce || (cle === "Key points" && !doc.puces) ? "b" : "p", d = der1;
    const suit = !neuf && !puce && d && (d.k === k || (k === "p" && d.k === "b")) && (memeF ? dy > 0 ? d.k === "b" && d.x != null ? r.x > d.x - 2 && dy < pas(r.f) * 1.5 : k === "s" ? dy < r.h * 1.8 : dy < pas(r.f) * 1.14 && !(fin && t0.x2 < BORD[r.f] - corps * 5 && r.x <= t0.x + 2) : dy > -corps * .4 : !fin && (/^[\u0001\u0002]?\p{Ll}/u.test(s) || (k !== "s" && t0 && t0.x2 > BORD[t0.f] - corps * 2.5))); // la même phrase continue
    const adr = k === "s" && suit && /https?:\/\/\S+$/.test(net(d.s)), long = adr && t0.x2 > BORD[r.f] - corps * 3; // une adresse trop longue reprend à la ligne, sans espace ; sinon c'est la source suivante
    if (suit && (!adr || long)) d.s = long ? d.s + s : coller(d.s, s); else E.push({ k, s, ...(avant ? { a: avant } : {}), ...(k === "b" ? { x: x0 } : {}), ...(puce ? { u: 1 } : {}) }); neuf = 0;
  });
  E.forEach((e, i) => { if (e.k === "p" && E[i - 1]?.k === "h" && e.s.length < 150 && /· *(The )?Financial Times/.test(e.s)) e.k = "s"; }); return E;
};

/* le brief entier : ce qu'on ne sait qu'en voyant toutes les pages */
const fluxDoc = (P, mots = new Set()) => {
  const J0 = P.flatMap(p => p.I);
  J0.forEach(i => { i.s = i.s.replace(/[\ue000-\uf8ff\u02bc\u02ee]/g, c => PROPRE[c] ?? " "); });
  // le gras d'une police variable garde le nom « Regular » : à lettres égales, il est plus large que le texte courant
  const F = {}; J0.forEach(i => { const f = F[i.f] ||= { nom: i.f.replace(/^[A-Z]{6}\+/, ""), n: 0, W: {} }, c = i.s.trim(); f.n += c.length; if (c.length === 1 && i.h) (f.W[c] ||= []).push(i.w / i.h / i.s.length); });
  const moy = A => A.reduce((a, b) => a + b, 0) / A.length, gras = new Set(); for (const f in F) { const o = Object.values(F).filter(o => o !== F[f] && o.nom === F[f].nom && o.n > F[f].n).sort((a, b) => b.n - a.n)[0]; if (!o) continue; const C = Object.keys(F[f].W).filter(c => o.W[c]); if (C.length > 4 && moy(C.map(c => moy(F[f].W[c]) / moy(o.W[c]))) > 1.015) gras.add(f); } J0.forEach(i => { if (gras.has(i.f)) i.g = 1; });
  // quand le brief coupe ses mots avec un signe de césure à part (U+2010), son « - » est toujours un vrai trait d'union
  const bout = c => J0.filter(i => i.s.trimEnd().endsWith(c) && !J0.some(o => o !== i && Math.abs(o.y - i.y) < 1 && o.x > i.x && o.x - i.x - i.w < i.h)).length, signe = bout("\u2010"), sur = signe > 0 && bout("-") <= signe * 2 + 1; if (sur) J0.forEach(i => { i.s = i.s.replace(/-/g, "\u2011"); });
  const coller = (a, b) => { // recoller deux lignes : la césure s'efface, le vrai trait d'union reste
    const m = net(a).match(/(\p{L}+)([-\u2010\u2011\u00ad])$/u), q = net(b).match(/^\p{L}+/u); if (!m || !q) return /\S[-–\u2010\u2011]$/.test(net(a)) && /^[\d\p{L}]/u.test(net(b)) ? a + b : a + " " + b;
    const x = m[1].toLowerCase(), y = q[0].toLowerCase(), colle = mots.has(x + y), deux = y.length < 3 ? mots.has(x) && /^\p{L}+[-\u2011]/u.test(net(b)) : mots.has(x) && mots.has(y) || ((mots.has(x) || mots.has(y)) && (x.length > 4 ? y.length > 3 : mots.has(x) && x.length > 3 && y.length > 5));
    const garde = sur ? m[2] !== "\u2010" : m[2] !== "\u00ad" && (mots.has(x + "-" + y) || (!colle && (deux || m[1] === m[1].toUpperCase() || /^\p{Lu}/u.test(q[0]) || !doc.coupe))); if (colle && !deux) doc.coupe = true;
    return (garde ? a : a.replace(/[-\u2010\u00ad](\u0002?)$/, "$1")) + b;
  };
  const doc = { mots, coller, puces: J0.some(i => PUCE.test(i.s.trim())), casse: s => s, coupe: false, capitales: false };
  doc.capitales = !P.map((p, n) => fluxPage(p, doc, n === 0)).some(E => E.some(e => e.k === "h")); // un premier passage, pour savoir si ce brief coupe les mots en fin de ligne, et si ses titres ne se voient qu'à leurs capitales
  const X = P.map((p, n) => fluxPage(p, doc, n === 0));
  if (X[0]) X[0] = X[0].filter((e, i) => i > 2 || !/^(\p{L}+day,? .*20\d\d$|\p{L}+(di|manche),? \d.* 20\d\d$|page \d+$|\d+ (articles|items|topics)\b.*min)/iu.test(net(e.s || ""))); // la date et le sommaire de l'en-tête
  // une phrase coupée par le bas de page finit sur la page où elle commence
  X.forEach((E, n) => { const a = X.slice(0, n).findLast(e => e.length)?.at(-1), b = E[0]; if (a && b && ["p", "b"].includes(a.k) && (b.k === "p" || (b.k === "b" && !b.u)) && !b.a && !/[.!?:”"’')…]$/.test(net(a.s))) { a.s = coller(a.s, b.s); E.shift(); } });
  X.forEach((E, n) => { const o = X[n - 1]?.at(-1); if (o?.k === "l" && o.c && E[0]?.k === "h") { X[n - 1].pop(); o.k = "r"; E.unshift(o); } }); // une rubrique restée en bas de page rejoint son titre
  // un article a un titre de la grande taille et sa source dessous ; les autres titres sont des intertitres
  const suite = X.flat(), H = suite.filter(e => e.k === "h"), src = H.filter(e => suite[suite.indexOf(e) + 1]?.k === "s"), T = (src.length ? src : H).map(e => e.h).sort((a, b) => a - b), ref = T[T.length >> 1] || 0; H.forEach(e => { if (e.h < ref * .9 || (src.length && !src.includes(e))) e.k = "i"; });
  // les étiquettes quittent les capitales : un nom propre se reconnaît à la façon dont le brief l'écrit
  const V = {}; suite.forEach(e => { if (e.c || e.k === "h") return; for (const m of net(e.s || e.L?.flat().join(" ; ") || "").matchAll(/(?<=[\p{Ll},;] )\p{L}[\p{L}\p{N}]*|(?<=[.?!] )\p{Ll}+/gu)) { const v = V[m[0].toLowerCase()] ||= {}; v[m[0]] = (v[m[0]] || 0) + 1; } });
  const casse = s => s.replace(/\b([a-z]) ?& ?([a-z])\b/g, (_, a, b) => `${a}&${b}`.toUpperCase()).replace(/[\p{L}\p{N}]+/gu, m => { if (SIGLES.has(m.toUpperCase())) return m.toUpperCase(); if (/s$/.test(m) && SIGLES.has(m.slice(0, -1).toUpperCase()) && m.length > 3) return m.slice(0, -1).toUpperCase() + "s"; const v = V[m]; return !v || v[m] || COMMUNS.test(m) ? m : Object.entries(v).sort((a, b) => b[1] - a[1])[0][0]; }).replace(NOMS, m => m.replace(/\b[a-z]/g, c => c.toUpperCase())).replace(/([’'])S\b/g, "$1s").replace(/(^|· )(\p{Ll})/gu, (_, a, b) => a + b.toUpperCase());
  suite.forEach(e => { if (e.c) e.s = casse(e.s); if (e.a) e.s = `\u0001${casse(e.a)}:\u0002 ${e.s}`; if (e.k === "t") e.L = e.L.map((R, i) => R.map((c, j) => (i === 0 || j === 0) && c === c.toLowerCase() ? casse(c) : c)); });
  const propre = s => s.replace(/\u0002( ?)\u0001/g, "$1").replace(/[\u2010\u2011]/g, "-").replace(/ +/g, " "); suite.forEach(e => { if (e.s) e.s = propre(e.s); if (e.L) e.L = e.L.map(R => R.map(propre)); });
  return X;
};
const rendreFlux = X => {
  let n = 0; const g = s => esc(s || "").replace(/\u0001/g, "<b>").replace(/\u0002/g, "</b>");
  const un = { h: e => `<h2 class="large" data-t="${n++}">${g(e.s)}</h2>`, i: e => `<h3 class="large inter">${g(e.s)}</h3>`, l: e => `<h3>${g(e.s)}</h3>`, s: e => `<p class="src">${g(e.s)}</p>`, b: e => `<p class="pt">${g(e.s)}</p>`, p: e => `<p>${g(e.s)}</p>`,
    n: e => `<div class="nbs${e.d ? " dates" : ""}">${e.L.map(([a, b]) => `<span><b class="large">${esc(a)}</b>${esc(b)}</span>`).join("")}</div>`,
    t: e => `<div class="tabl">${e.L.slice(1).map(R => `<div><b>${g(R[0])}</b>${R.slice(1).map((c, j) => c ? `<p>${e.L[0][j + 1] ? `<i>${g(e.L[0][j + 1])}</i>` : ""}<span>${g(c)}</span></p>` : "").join("")}</div>`).join("")}</div>`,
    f: e => `<div class="figb">${e.L.map(([a, b, l]) => `<p><span>${esc(a)}</span><u style="width:${l}%"></u><b>${esc(b)}</b></p>`).join("")}</div>` };
  return X.map((E, p) => `<section data-pg="${p}">${E.map((e, i) => e.k === "r" ? `<p class="rub${E[i + 1]?.k === "h" ? "" : " nu"}">${g(e.s)}</p>` : un[e.k](e)).join("")}</section>`).join("");
};
