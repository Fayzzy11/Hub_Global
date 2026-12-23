/* ---------- marché : data/market.json et data/heatmap.json (publics) → valeurs, courbes de taux, cartes ---------- */
/* Une valeur, comme l'écran la lit : k code, n nom, p cours, d décimales, u unité, g et g2 groupes, sg sous-groupe, dt jour du cours,
   v variation en % par période, pb la même en points de base (taux seulement), null quand l'historique ne remonte pas assez loin,
   x « combien de fois son mouvement habituel », de le vrai point de départ quand une clôture manque, sk nom court de la société,
   h l'historique : d0 premier jour, j écarts en jours, c clôtures, r rang du point de départ de chaque période. */
const PONT_MARCHE = {
  GROUPES: { "Indices actions": "Indices", "Taux et obligations": "Taux", Devises: "Devises", "Matières premières": "Matières", Secteurs: "Secteurs", "Styles et facteurs": "Styles", ETF: "ETF", "Volatilité et crypto": "Crypto et VIX" },
  ACTIONS: { "CAC 40": "CAC 40", "Grandes valeurs US": "Actions US", "Euro Stoxx 50": "Euro Stoxx" },
  FAVORIS: ["^FCHI", "^GSPC", "FR10Y-FR", "EURUSD=X", "BZ=F", "GC=F"], // tant qu'on n'a rien choisi
  arr: (x, n) => Math.round(x * 10 ** n) / 10 ** n,
  // Les dates sont comptées en jours : avec des objets Date, relire un an de clôtures pour 300 valeurs prend cent fois plus de temps
  jour: iso => { const [a, m, j] = String(iso).split("-"); return Date.UTC(a, m - 1, j) / 864e5; },
  iso: n => new Date(n * 864e5).toISOString().slice(0, 10),
  moisAvant(n, mois) { // le même jour, un ou douze mois plus tôt ; le 31 devient le dernier jour d'un mois plus court
    const d = new Date(n * 864e5), a = d.getUTCFullYear(), m = d.getUTCMonth() - mois, fin = new Date(Date.UTC(a, m + 1, 0)).getUTCDate();
    return Date.UTC(a, m, Math.min(d.getUTCDate(), fin)) / 864e5;
  },
  /* Les valeurs sont gardées tant que le fichier n'a pas changé : l'interface est refaite souvent, le marché une fois par heure */
  garde: { cle: "", V: [] },
  valeurs() {
    const m = D.market, G = PONT_MARCHE.garde, cle = m?.derniere_maj ? [m.derniere_maj, tab(m.tickers).length, D.heatmap?.derniere_maj].join("|") : "";
    if (!cle || cle !== G.cle) { G.V = PONT_MARCHE.calculer(m); G.cle = cle; }
    return G.V;
  },
  calculer(m) {
    const { arr, jour, iso, moisAvant } = PONT_MARCHE, T = tab(m?.tickers), st = T.find(t => t.symbole === "^STOXX")?.h, V = [], vus = new Set();
    const VEILLE = st?.j?.length > 1 ? jour(st.d0) + st.j.at(-2) : 0, DERJ = st?.j?.length ? jour(st.d0) + st.j.at(-1) : Infinity; // la dernière séance et celle d'avant
    const ZE = new Set(tab(D.heatmap?.indices).filter(i => i.id === "zone-euro").flatMap(i => tab(i.valeurs).map(x => x.symbole)));
    const BORNES = new Map(), bornes = der => { if (!BORNES.has(der)) BORNES.set(der, { "1 semaine": der - 7, "1 mois": moisAvant(der, 1), "1 an": moisAvant(der, 12) }); return BORNES.get(der); };
    for (const t of T) {
      if (t.cours == null || isNaN(t.cours) || !t.symbole || vus.has(t.symbole)) continue; vus.add(t.symbole); // « indisponible » : aucun cours à montrer
      const h = t.h || {}, p = +t.cours, taux = t.devise === "%"; let j = tab(h.j), c = tab(h.c), d0 = h.d0; if (!d0 || j.length !== c.length || [...j, ...c].some(x => !Number.isFinite(x))) { d0 = t.date_cours || String(m.derniere_maj || isoJour(new Date())).slice(0, 10); j = []; c = []; }
      const n0 = jour(d0), dt = t.date_cours || iso(n0 + (j.at(-1) ?? 0)), fin = jour(dt) - n0, veille = j.at(-1) >= fin ? c.at(-2) : c.at(-1);
      if (j.at(-1) >= fin) c = [...c.slice(0, -1), p]; else { j = [...j, fin]; c = [...c, p]; } // la courbe finit sur le cours affiché
      const der = n0 + j.at(-1), B = bornes(der), r = {}, R = { "1 jour": t.cloture_precedente ?? veille }, v = {};
      for (const k in B) { // la dernière clôture à cette date ; un historique trop court d'une semaine au plus est toléré, au-delà la variation n'est pas dite
        const b = B[k] - n0; let i = j.length - 1; while (i >= 0 && j[i] > b) i--; if (i < 0 && j[0] - b <= 7) i = 0;
        r[k] = i >= 0 && i < j.length - 1 ? i : null; R[k] = r[k] == null ? null : c[r[k]];
      }
      let n = String(t.nom || t.symbole).replace(" · taux", ", taux"); if (t.groupe === "Secteurs") n = n.replace(/\s*\((?:X[A-Z]+|[A-Z0-9]{3,4})\)$/, "");
      const x = { k: t.symbole, n, p, v, d: p >= 1000 && !taux ? 0 : p >= 10 || taux ? 2 : t.groupe === "Devises" ? 4 : 3, u: taux ? " %" : "", g: (t.groupe === "Actions" ? PONT_MARCHE.ACTIONS[t.sous_groupe] : PONT_MARCHE.GROUPES[t.groupe]) || t.groupe || "", sg: t.sous_groupe || "", dt, h: { d0, j, r, c } };
      if (t.groupe === "Actions") x.sk = maison(t.nom || ""); if (ZE.has(t.symbole) && x.g !== "Euro Stoxx") x.g2 = "Euro Stoxx";
      if (taux) { x.pb = {}; for (const k in R) { x.pb[k] = R[k] == null ? null : arr((p - R[k]) * 100, 6); v[k] = R[k] == null ? null : x.pb[k] / 100; } } // un taux se compare en points, jamais en pourcentage de lui-même
      else { for (const k in R) v[k] = R[k] ? arr((p / R[k] - 1) * 100, 6) : null; if (Number.isFinite(t.variation_pct)) v["1 jour"] = t.variation_pct; } // celle du robot, calculée avant d'arrondir les cours
      const saute = VEILLE && j.length > 1 && der >= DERJ && n0 + j.at(-2) < VEILLE && !(t.cloture_precedente && Math.abs(t.cloture_precedente / c.at(-2) - 1) > 1e-6);
      if (saute) x.de = iso(n0 + j.at(-2)); // une clôture manque : « 1 jour » part en fait de cette date
      else if (!taux && c.length >= 30 && v["1 jour"] != null) { const med = c.slice(1).reduce((s, b, i) => s + (c[i] ? Math.abs(b / c[i] - 1) * 100 : 0), 0) / (c.length - 1); if (med) x.x = arr(Math.abs(v["1 jour"]) / med, 2); }
      V.push(x);
    }
    return V;
  },
  /* data/marche-perso.json : { favoris: [codes], pages: […] (vue d'avant), blocs: [{ t: "val", k: code } | { t: sorte }] (blocs de l'Accueil),
     sans_favoris: vrai si on a tout retiré exprès } */
  perso: () => D["marche-perso"] ??= { version: 1, favoris: [], pages: [] }
};
PONT.ajouter({
  donnees() {
    const fi = D.market?.fixed_income, K = fi?.courbes || {}, points = L => tab(L).filter(q => q.a > 0 && Number.isFinite(q.a) && Number.isFinite(q.v)).map(q => [q.a, q.v]);
    return { val: PONT_MARCHE.valeurs(),
      courbes: tab(fi?.pays).filter(p => points(K[p.code]?.points).length > 1).map(p => ({ k: p.code, n: p.nom, d: K[p.code].date, dm: K[p.code].date_mois, a: points(K[p.code].points), b: points(K[p.code].points_mois) })),
      cartes: tab(D.heatmap?.indices).map(i => ({ k: i.id, n: i.nom, q: /indicatif/.test(i.note || "") ? "poids indicatifs" : /rincipales/.test(i.note || "") ? "principales valeurs" : "", v: tab(i.valeurs).filter(x => Number.isFinite(x.poids) && x.poids > 0 && Number.isFinite(x.variation_pct)).map(x => [x.symbole, x.nom || x.symbole, x.poids, x.variation_pct, x.secteur || ""]) })).filter(c => c.v.length) };
  },
  etat() { const P = D["marche-perso"], F = tab(P?.favoris); return { fav: F.length || P?.sans_favoris ? [...F] : [...PONT_MARCHE.FAVORIS], wm: Array.isArray(P?.blocs) ? JSON.parse(JSON.stringify(P.blocs)) : null }; },
  ecrire: {
    // Seul ce qui a changé ici est reporté : une étoile posée entre-temps dans la vue d'avant reste
    fav(avant, apres) {
      const P = PONT_MARCHE.perso(), F = tab(P.favoris), base = F.length || P.sans_favoris ? F : avant;
      P.favoris = pareil(base, avant) ? apres : [...base.filter(k => apres.includes(k) || !avant.includes(k)), ...apres.filter(k => !avant.includes(k) && !base.includes(k))];
      if (P.favoris.length) delete P.sans_favoris; else P.sans_favoris = true; sauverMP();
    },
    wm(avant, apres) { const P = PONT_MARCHE.perso(); const B = fusion(avant ?? undefined, apres ?? undefined, P.blocs); if (B) P.blocs = B; else delete P.blocs; sauverMP(); }
  }
});
