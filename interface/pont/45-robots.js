/* ---------- les robots : lancer un vrai passage sur GitHub Actions, et le suivre ---------- */
/* L'état vit ici, hors de l'interface : il reste quand elle est refaite (NEUF.relire). ui/17-robots.js ne fait que le montrer.
   E[k] : { e, d (début), hab (durée habituelle), nom (étape en cours), n, sur (étapes finies, en tout), coupe (sans réseau), … }
   e : envoi (demande partie), file (GitHub ne l'a pas encore commencé), cours, lecture (fini, on lit le résultat), fini, echec */
const PONT_ROBOTS = {
  // pas : entre deux regards ; max : en minutes, au-delà on n'essaie plus de le retrouver
  R: { marche: { wf: "update.yml", depot: () => depotApp(), pas: 5000, max: 20 }, offres: { wf: "veille.yml", depot: () => depotBot(), pas: 12000, max: 90 } },
  E: {}, voir: null, repris: false,
  actif: k => ["envoi", "file", "cours", "lecture"].includes(PONT_ROBOTS.E[k]?.e),
  api: (k, chemin, o = {}) => GH.api("actions/" + chemin, { ...o, depot: PONT_ROBOTS.R[k].depot(), jeton: jetonRobot() }),
  passages: async k => tab((await (await PONT_ROBOTS.api(k, `workflows/${PONT_ROBOTS.R[k].wf}/runs?per_page=15`)).json()).workflow_runs),
  debut: r => Math.min(Date.now(), Date.parse(r.run_started_at || r.created_at) || Date.now()),
  duree: r => Date.parse(r.updated_at) - Date.parse(r.run_started_at || r.created_at) || 0,
  // la durée du milieu, sur les derniers passages réussis
  habitude(L) { const T = L.filter(r => r.conclusion === "success").map(PONT_ROBOTS.duree).filter(x => x > 5e3 && x < 108e5).sort((a, b) => a - b); return T.length ? T[T.length >> 1] : 0; },
  // l'étape en cours, dans les mots du robot ; ce qui est de la cuisine de GitHub est dit simplement
  mots(nom) {
    const n = String(nom || "").replace(/\s*\(.*?\)/g, "").trim();
    return !n || (/^run /i.test(n) && !/^run actions\//i.test(n)) ? "Le robot travaille" : /^set up job|^run actions\/|^initialize|^pre |install|checkout|d[ée]pendances/i.test(n) ? "Le robot se prépare" : /^post |^complete job/i.test(n) ? "Le robot termine" : n;
  },
  etape(J) { const T = J.flatMap(j => tab(j.steps)), s = T.find(x => x.status === "in_progress") || T.find(x => x.status !== "completed"); return { nom: PONT_ROBOTS.mots(s?.name), n: T.filter(x => x.status === "completed").length, sur: T.length }; },
  // l'heure du lancement, rien d'autre : pour retrouver le passage si l'app est fermée entre-temps
  marque(k, t) { LS.ecrire("hub.robots", { ...(LS.lire("hub.robots", {}) || {}), [k]: t || 0 }); },
  // une demande partie il y a peu, que GitHub ne montre pas encore : l'heure du lancement, sinon 0 (pour ne pas en envoyer une deuxième)
  partie(k, L) { const t = (LS.lire("hub.robots", {}) || {})[k] || 0; return t && Date.now() - t < 12e4 && !L.some(r => PONT_ROBOTS.debut(r) > t - 15e3) ? t : 0; },
  dit(k) {
    const E = PONT_ROBOTS.E[k];
    if (k === "marche") { ROBOT.etat = PONT_ROBOTS.actif(k) ? "en cours" : ""; ROBOT.message = ROBOT.etat ? "Mise à jour en cours." : E?.e === "echec" ? "Le robot n’a pas fini son passage." : ""; majEtatRobot(E?.e === "fini"); } // l'ancienne vue Marché suit aussi
    PONT_ROBOTS.voir?.(k);
  },
  oublier(k) { PONT_ROBOTS.E = { ...PONT_ROBOTS.E, [k]: undefined }; PONT_ROBOTS.voir?.(k); },
  finir(k, e, plus = {}) {
    const E = PONT_ROBOTS.E[k]; Object.assign(E, { e, fin: Date.now(), coupe: 0 }, plus); PONT_ROBOTS.marque(k, 0);
    if (E.auto && plus.pourquoi === "reseau") { ROBOT.etat = ""; return PONT_ROBOTS.oublier(k); } // lancé par l'app, sans réseau : elle réessaiera
    PONT_ROBOTS.dit(k); if (E.auto && e === "fini") PONT_ROBOTS.oublier(k);
  },
  raison: e => ({ pourquoi: !e.status ? "reseau" : e.status === 401 ? "expire" : e.status === 403 || e.status === 404 ? (GH.jetonRobot ? "droit" : "jeton") : e.status === 422 ? "arrete" : "github", code: e.status || 0 }),
  /* auto : lancé par l'app à l'ouverture (réglage « Cours à jour à l'ouverture »), sans déranger si ça ne marche pas faute de réseau */
  async lancer(k, auto = false) {
    const R1 = PONT_ROBOTS.R[k]; if (PONT_ROBOTS.actif(k)) return;
    const manque = S.demo || !GH.pret ? "demo" : !R1.depot() ? "depot" : !jetonRobot() ? "jeton" : ""; if (manque && auto) return;
    const E = PONT_ROBOTS.E[k] = { e: "envoi", d: Date.now(), hab: 0, nom: "", n: 0, sur: 0, auto }; if (manque) return PONT_ROBOTS.finir(k, "echec", { pourquoi: manque });
    if (k === "marche") LS.ecrire("hub.robot.dernier", Date.now()); PONT_ROBOTS.dit(k);
    try {
      const L = await PONT_ROBOTS.passages(k), en = L.find(r => r.status !== "completed" && Date.now() - PONT_ROBOTS.debut(r) < R1.max * 6e4); E.hab = PONT_ROBOTS.habitude(L);
      if (en) Object.assign(E, { id: en.id, d: PONT_ROBOTS.debut(en), e: "file" }); // il tourne déjà : on suit ce passage, sans en lancer un deuxième
      else if (PONT_ROBOTS.partie(k, L)) Object.assign(E, { apres: Math.max(-1, ...L.map(r => r.id)), d: PONT_ROBOTS.partie(k, L), e: "file" });
      else { E.apres = Math.max(-1, ...L.map(r => r.id)); await PONT_ROBOTS.api(k, `workflows/${R1.wf}/dispatches`, { methode: "POST", corps: { ref: "main" } }); E.d = Date.now(); E.e = "file"; }
    } catch (e) { return PONT_ROBOTS.finir(k, "echec", PONT_ROBOTS.raison(e)); }
    PONT_ROBOTS.marque(k, E.d); PONT_ROBOTS.dit(k); PONT_ROBOTS.suivre(k, E);
  },
  async suivre(k, E) {
    const R1 = PONT_ROBOTS.R[k]; let vite = true;
    while (PONT_ROBOTS.E[k] === E && PONT_ROBOTS.actif(k)) {
      if (!vite) await attendre(E.id == null ? Math.min(3000, R1.pas) : R1.pas); vite = false; if (document.hidden || !GH.pret) continue;
      let r = null, J = [];
      try { const L = await PONT_ROBOTS.passages(k); r = L.find(x => E.id != null ? x.id === E.id : x.id > E.apres); E.coupe = 0; }
      catch (e) { // réseau coupé ou GitHub saturé : le robot, lui, continue ; on regardera au tour suivant
        if (e.status === 401) return PONT_ROBOTS.finir(k, "echec", PONT_ROBOTS.raison(e)); if (!e.status) E.coupe = 1;
        if (Date.now() - E.d > R1.max * 12e4) return PONT_ROBOTS.finir(k, "echec", { pourquoi: "perdu" }); continue;
      }
      if (!r) { if (Date.now() - E.d > 18e4) return PONT_ROBOTS.finir(k, "echec", { pourquoi: "absent" }); continue; }
      const fini = r.status === "completed", bien = r.conclusion === "success"; E.id = r.id; E.lien = /^https:/.test(urlSure(r.html_url)) ? r.html_url : "";
      if (r.status === "in_progress" || (fini && !bien)) J = tab((await PONT_ROBOTS.api(k, `runs/${r.id}/jobs`).then(x => x.json()).catch(() => null))?.jobs);
      if (fini && !bien) { const s = J.flatMap(j => tab(j.steps)).find(x => x.conclusion === "failure"); return PONT_ROBOTS.finir(k, "echec", { pourquoi: r.conclusion === "cancelled" ? "annule" : "rate", nom: s ? PONT_ROBOTS.mots(s.name) : "" }); }
      if (fini) { E.duree = PONT_ROBOTS.duree(r); E.e = "lecture"; PONT_ROBOTS.dit(k); return PONT_ROBOTS.recevoir(k, E); }
      const ou = r.status === "in_progress" ? "cours" : "file"; if (ou === "cours") Object.assign(E, PONT_ROBOTS.etape(J)); if (ou !== E.e) { E.e = ou; PONT_ROBOTS.dit(k); }
    }
  },
  /* Le passage est réussi : lire ce qu'il a écrit. Le dépôt met parfois quelques secondes à le montrer. */
  async recevoir(k, E) {
    const date = () => k === "marche" ? D.market?.derniere_maj : BOT.donnees?.etat?.last_run, avant = date(); let lu = false;
    for (let i = 0; i < 4 && date() === avant; i++) {
      if (i) await attendre(4000);
      if (k === "offres") { await lireBot(true); lu = !BOT.erreur; continue; }
      const m = await lireMarcheFrais("market"); if (!m) continue; lu = true;
      if (m.derniere_maj !== avant) { const h = await lireMarcheFrais("heatmap"); D.market = normaliserMarche(m); if (h) D.heatmap = h; }
    }
    const neuf = date() !== avant; if (neuf) NEUF.relire();
    PONT_ROBOTS.finir(k, "fini", { lu, neuf, nb: k === "offres" ? PONT_GEN.nombre(BOT.donnees?.etat?.last_new) : null });
  },
  /* L'app a été fermée ou verrouillée pendant un passage : on le retrouve à la réouverture */
  async reprendre() {
    if (PONT_ROBOTS.repris || !GH.pret || S.demo) return; PONT_ROBOTS.repris = true;
    for (const [k, t] of Object.entries(LS.lire("hub.robots", {}) || {})) {
      const R1 = PONT_ROBOTS.R[k]; if (!t || !R1 || !R1.depot()) continue; if (Date.now() - t > R1.max * 6e4) { PONT_ROBOTS.marque(k, 0); continue; }
      const L = await PONT_ROBOTS.passages(k).catch(() => null), r = L?.find(x => x.status !== "completed"); if (!L || PONT_ROBOTS.E[k]) continue;
      if (!r && PONT_ROBOTS.partie(k, L)) { const E = PONT_ROBOTS.E[k] = { e: "file", apres: Math.max(-1, ...L.map(x => x.id)), d: t, hab: PONT_ROBOTS.habitude(L), nom: "", n: 0, sur: 0 }; PONT_ROBOTS.dit(k); PONT_ROBOTS.suivre(k, E); continue; }
      if (!r) { PONT_ROBOTS.marque(k, 0); continue; } // fini entre-temps : les données viennent d'être lues
      const E = PONT_ROBOTS.E[k] = { e: "file", id: r.id, d: PONT_ROBOTS.debut(r), hab: PONT_ROBOTS.habitude(L), nom: "", n: 0, sur: 0 }; PONT_ROBOTS.dit(k); PONT_ROBOTS.suivre(k, E);
    }
  }
};
