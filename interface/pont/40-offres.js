/* ---------- offres : le dépôt du bot (lecture), data/offres.json (ton suivi) ---------- */
/* L'importance (r) et l'ordre sont ceux du bot : REGLES.rang().
   3 : stage en gestion ou en analyse ; 2 : autre stage ; 1 : gestion ou analyse, autre contrat ; 0 : le reste.
   fini : 1, l'annonce n'est plus dans la liste ; 2, on ne sait pas (liste du bot pas lue). */
const PONT_OFFRES = {
  MOTS: { interesse: "garde", candidate: "candidate", ecarte: "ecarte" }, // le statut enregistré, et son nom à l'écran
  relit: false, // « Actualiser » est en cours
  photo: {}, // par offre : son suivi d'avant le dernier changement, pour qu'« Annuler » le remette tel quel
  vues: new Map(), // la liste montrée à l'écran, par id
  guet: 0, montre: "",
  lu: () => !!BOT.donnees && !BOT.donnees.seulLinkedin,
  /* Où en est la liste du bot : lecture, ok, demo, aucun (pas de bot relié), jeton (absent), acces (refusé), panne (hors ligne…) */
  etat() { const e = BOT.erreur; return S.demo ? "demo" : !e ? BOT.donnees ? "ok" : "lecture" : ["aucun", "jeton", "acces"].includes(e) ? e : "panne"; },
  jour(s) { s = String(s || ""); const d = new Date(s); return s.length <= 10 || isNaN(d) ? (/^\d{4}-\d\d-\d\d/.exec(s) || [""])[0] : isoJour(d); }, // le bot écrit en heure universelle
  ville: o => o.city && !/^autres?$/i.test(o.city) ? o.city : String(o.location || "").split(/[,;(|]/)[0].trim().slice(0, 40),
  source: s => String(s || "").replace(/^(.+) \(site\)$/, "le site $1"),
  liste() { // les règles sont celles de la maquette : REGLES.offres (06-regles.js)
    const S2 = Object.fromEntries(Object.entries(D.offres?.suivi || {}).filter(([, s]) => s?.statut || s?.note)), L = tab(BOT.donnees?.offres).filter(o => o && o.active !== false && !String(o.id).startsWith("li:"));
    const X = REGLES.offres(L.map(o => ({ ...o, city: PONT_OFFRES.ville(o) })), tab(D.linkedin?.offres_linkedin).filter(o => o?.id), S2, []);
    PONT_OFFRES.vues = new Map(X.map(o => [o.id, o]));
    return X.map(({ st, co, ...o }) => { const u = urlSure(o.u); return { ...o, u: /^https?:/i.test(u) ? u : "", d: PONT_OFFRES.jour(o.h), rv: REGLES.rang(o)[3], b: PONT_OFFRES.source(o.b), fini: o.fini ? PONT_OFFRES.lu() ? 1 : 2 : 0 }; });
  },
  /* Un changement de statut ou de note, écrit comme l'ancienne vue : { statut, maj, offre (copie, au cas où le bot l'oublie), note } */
  noter(id, quoi) {
    const S2 = suiviOffres(), av = S2[id], v = PONT_OFFRES.vues.get(id), p = PONT_OFFRES.photo[id];
    const o = tab(BOT.donnees?.offres).find(x => String(x.id) === id) || av?.offre || (v && { title: v.t, company: v.s, city: v.v, contract: v.c, function: v.f, url: v.u, found_at: v.h, source: v.b });
    if (quoi.statut != null && p && p.statut === quoi.statut) { // on revient en arrière : la date et la copie d'avant aussi
      delete PONT_OFFRES.photo[id]; const h = JSON.parse(p.entree), s = { ...h, ...av }; for (const k of ["statut", "maj", "offre"]) if (k in h) s[k] = h[k]; else delete s[k]; if (!av?.note) delete s.note; // ta note, et ce qu'un autre appareil a ajouté depuis, restent
      if (s.statut || s.note) S2[id] = s; else delete S2[id]; return;
    }
    if (quoi.statut != null) PONT_OFFRES.photo[id] = { statut: av?.statut || "", entree: JSON.stringify(av || {}) };
    const s = S2[id] = { ...av, ...quoi, maj: AUJ() };
    if (o) s.offre = { ...av?.offre, title: o.title, company: o.company, city: o.city, contract: o.contract, function: o.function, url: o.url, found_at: o.found_at, source: o.source };
    if (!s.statut && !s.note) delete S2[id];
  },
  changees: (a, b) => [...new Set([...Object.keys(a || {}), ...Object.keys(b || {})])].filter(id => (a?.[id] || "") !== (b?.[id] || "")),
  /* À l'ouverture, app.js lit le bot après avoir montré l'écran : quand c'est fini, même en échec, l'écran suit */
  guetter() {
    if (PONT_OFFRES.guet) return;
    PONT_OFFRES.guet = setInterval(() => { if (PONT_OFFRES.etat() === "lecture") return; clearInterval(PONT_OFFRES.guet); PONT_OFFRES.guet = 0; if (PONT_OFFRES.montre === "lecture") NEUF.relire(); }, 400);
  },
  /* « Actualiser » : relit la liste du bot (sans le lancer). Rend "neuf", "pareil" ou la raison de l'échec */
  async relire() {
    if (PONT_OFFRES.relit || S.demo) return S.demo ? "demo" : "";
    PONT_OFFRES.relit = true; const avant = BOT.donnees?.etat?.last_run;
    try { await lireBot(true); } finally { PONT_OFFRES.relit = false; }
    NEUF.relire(); const e = PONT_OFFRES.etat(); return e !== "ok" ? e : BOT.donnees.etat?.last_run !== avant ? "neuf" : "pareil";
  }
};
PONT.ajouter({
  donnees() {
    const etat = PONT_OFFRES.montre = PONT_OFFRES.etat(); if (etat === "lecture") PONT_OFFRES.guetter();
    return { offres: PONT_OFFRES.liste(), robot: { etat, lu: PONT_OFFRES.lu(), n: PONT_GEN.nombre(BOT.donnees?.etat?.last_new), passe: !!PONT_GEN.date(BOT.donnees?.etat?.last_run), depot: depotBot(), hors: BOT.erreur === "Pas de connexion" } };
  },
  etat() {
    const of = {}, on = {};
    for (const [id, s] of Object.entries(D.offres?.suivi || {})) { const m = PONT_OFFRES.MOTS[s?.statut]; if (m) of[id] = m; if (s?.note) on[id] = s.note; }
    return { of, on }; // of : ce que tu as décidé ; on : tes notes
  },
  ecrire: {
    of(avant, apres) { const L = PONT_OFFRES.changees(avant, apres), M1 = Object.fromEntries(Object.entries(PONT_OFFRES.MOTS).map(([k, m]) => [m, k])); for (const id of L) PONT_OFFRES.noter(id, { statut: M1[apres[id]] || "" }); if (L.length) sauver("offres"); },
    on(avant, apres) { const L = PONT_OFFRES.changees(avant, apres); for (const id of L) PONT_OFFRES.noter(id, { note: fusion(avant[id] || "", String(apres[id] || "").trim(), D.offres?.suivi?.[id]?.note || "", "note") }); // une note écrite entre-temps sur un autre appareil reste
      if (L.length) sauver("offres"); }
  }
});
