/* ---------- documents : les fichiers du dossier documents/ du dépôt privé ---------- */
/* L'écran range tout de suite, l'envoi part en fond. Un document est désigné par le chemin qu'il avait à la dernière lecture (k) :
   - dm : k → chemin voulu (null : supprimé), l'état de l'écran (S.dm) ; « Annuler » le remet comme avant ;
   - ou : k → chemin réel dans le dépôt, quand il a bougé depuis la lecture.
   Ce qui reste à envoyer est l'écart entre les deux : annuler marche donc avant comme après l'envoi. */
const FICHIERS = {
  base: [], dm: {}, ou: {}, vides: [], fiches: {}, // fiches : la ligne d'un cours, gardée quand son fichier s'en va
  etat: "attente", erreur: "", // attente : pas encore lu ; ok ; copie : dernière liste connue ; coupe : rien à montrer
  source: null, attendus: [], relu: false, lecture: false, envoi: false, panne: false, essais: 0, apres: 0, lu: 0, minuterie: 0, calme: 2500, depot: null,
  ecran: null, tenu: null, // donnés par l'interface : prévenir l'écran, savoir si on peut changer la liste sous ses yeux
  voulu: k => k in FICHIERS.dm ? FICHIERS.dm[k] : k,
  reel: k => k in FICHIERS.ou ? FICHIERS.ou[k] : k,
  fiche: k => FICHIERS.base.find(x => x.path === k),
  reste: () => [...new Set([...Object.keys(FICHIERS.dm), ...Object.keys(FICHIERS.ou)])].map(k => ({ k, de: FICHIERS.reel(k), vers: FICHIERS.voulu(k) })).filter(o => o.de !== o.vers),
  dire: o => FICHIERS.ecran?.(o || {}),

  /* Les noms des dossiers techniques, comme dans la vue d'avant : cours, projet, contact */
  noms(ch) {
    const Q = ch.split("/"), maj = s => s ? (s = s.normalize("NFC"), s[0].toUpperCase() + s.slice(1)) : s;
    return Q.map((s, i) => (i === 1 && Q[0] === "cours" && coursTous().find(c => c.id === s)?.nom) || (i === 1 && Q[0] === "projets" && projet(s)?.nom)
      || (i === 2 && Q[0] === "networking" && Q[1] === "calls" && (contacts().find(c => dossierCalls({ c, cle: c.id }).endsWith("/" + s))?.nom || s.replace(/^li-/, "").split("-").map(maj).join(" "))) || maj(s));
  },
  /* Les dossiers qui existent même vides : un par cours, un par projet */
  fixes: () => [...coursTous().map(c => "cours/" + c.id), ...projets().filter(p => p.type !== "outil").map(p => "projets/" + p.id)],
  aTrier: () => { const x = FICHIERS.base.find(x => sansAccents(x.path.split("/")[1]) === "a trier" && x.path.split("/").length > 2); return x ? x.path.split("/")[1] : "à trier"; },
  docs() {
    const B = new Map(tab(D["morning-brief"]?.briefs).filter(b => b.fichier_pdf).map(b => [cheminPdf(b), b.id])), C = new Map(coursTous().flatMap(c => tab(c.documents).filter(d => d.fichier).map(d => [d.fichier, d.date || ""])));
    return FICHIERS.base.map(x => { const r = FICHIERS.reel(x.path) || x.path; return { id: x.path, t: x.size || 0, b: B.get(r) ?? null, j: dateDansNom(r.split("/").pop()) || C.get(r) || "" }; });
  },
  /* Un nom libre à l'arrivée : on ne remplace jamais un fichier sans le dire. Majuscules et façon d'écrire les accents ne
     suffisent pas à distinguer deux noms (un Mac les confond). */
  cle: p => p.normalize("NFC").toLowerCase(),
  libre(chemin, pris) {
    pris ||= new Set(FICHIERS.base.map(x => FICHIERS.voulu(x.path)).filter(Boolean).map(FICHIERS.cle));
    let c = chemin; for (let n = 2; pris.has(FICHIERS.cle(c)); n++) c = chemin.replace(/(\.[^./]+)?$/, ` (${n})$1`); return c;
  },

  /* Lecture : la copie chiffrée de cet appareil d'abord (avec les rangements pas encore partis), puis le dépôt */
  async charger() {
    if (!GH.pret || FICHIERS.lecture) return; FICHIERS.lecture = true;
    try {
      if (!FICHIERS.relu) {
        const c = await cacheLire("hub.cache.documents", null), b = await cacheLire("hub.brouillon.documents", null); FICHIERS.relu = true;
        if (!FICHIERS.base.length) { FICHIERS.vides = tab(b?.vides); FICHIERS.poser(tab(c?.items), tab(b?.ops)); FICHIERS.attendus = tab(b?.ops).filter(o => o.de && !FICHIERS.fiche(o.de)); if (c) FICHIERS.etat = "copie"; FICHIERS.dire({ liste: 1 }); }
      }
      await arbre(); FICHIERS.erreur = ""; FICHIERS.apres = 0;
    } catch (e) { FICHIERS.erreur = e.message; FICHIERS.apres = Date.now() + 3e4; FICHIERS.etat = FICHIERS.base.length ? "copie" : "coupe"; FICHIERS.dire({ coupe: 1 }); }
    FICHIERS.lecture = false; FICHIERS.suivre();
  },
  poser(items, ops) { // la nouvelle liste, et par-dessus ce qui n'est pas encore parti
    const la = new Map(items.map(x => [x.path, x])), fiches = {}; FICHIERS.base = [...items]; FICHIERS.dm = {}; FICHIERS.ou = {};
    for (const o of ops) {
      if (o.de && o.vers === null && o.sha && la.has(o.de) && la.get(o.de).sha !== o.sha) continue; // à supprimer, mais remplacé ailleurs depuis : on garde le nouveau
      if (o.de && la.has(o.de)) { FICHIERS.dm[o.de] = o.vers; if (o.fiche) fiches[o.de] = o.fiche; }
      else if (!o.de && o.vers && !la.has(o.vers)) { FICHIERS.base.push({ path: o.vers, sha: o.sha, size: o.size }); FICHIERS.ou[o.vers] = null; if (o.fiche) fiches[o.vers] = o.fiche; } // supprimé puis remis
    } // sinon il est déjà arrivé, ou il n'existe plus
    FICHIERS.fiches = fiches;
  },
  ops: () => FICHIERS.reste().map(o => { const f = FICHIERS.fiche(o.k); return { de: o.de, vers: o.vers, sha: f?.sha, size: f?.size, fiche: FICHIERS.fiches[o.k] }; }),
  estDoc: x => x.path.startsWith("documents/") && x.path.split("/").pop()[0] !== ".",
  connait(T) { // la liste d'ici dit-elle la même chose que le dépôt ?
    const B = new Map(FICHIERS.base.map(x => [FICHIERS.reel(x.path), x.sha]).filter(x => x[0])), L = T.filter(FICHIERS.estDoc); return L.length === B.size && L.every(x => B.get(x.path) === x.sha);
  },
  recevoir(items) {
    FICHIERS.source = items; FICHIERS.lu = Date.now(); const ops = [...FICHIERS.attendus, ...FICHIERS.ops()]; FICHIERS.attendus = []; FICHIERS.poser(items.filter(FICHIERS.estDoc), ops);
    const V = FICHIERS.vides.filter(v => !FICHIERS.base.some(x => x.path.startsWith(`documents/${v}/`))); FICHIERS.vides = V; FICHIERS.etat = "ok"; FICHIERS.garderCopie(); FICHIERS.noter(); FICHIERS.dire({ liste: 1 });
  },
  garderCopie() { if (GH.pret) cacheEcrire("hub.cache.documents", { t: Date.now(), items: FICHIERS.base.map(x => ({ ...x, path: FICHIERS.reel(x.path) })).filter(x => x.path) }); },
  noter() { // ce qui n'est pas parti survit à la fermeture de l'app (chiffré, comme les brouillons)
    if (!GH.pret || !FICHIERS.relu) return; const ops = [...FICHIERS.attendus, ...FICHIERS.ops()];
    ops.length || FICHIERS.vides.length ? cacheEcrire("hub.brouillon.documents", { t: Date.now(), ops, vides: FICHIERS.vides }) : cacheOter("hub.brouillon.documents");
  },
  /* Appelé régulièrement : relit la liste quand une autre partie de l'app l'a changée, renvoie ce qui attend */
  suivre() {
    if (!GH.pret || FICHIERS.envoi || FICHIERS.depot?.en) return;
    if (ARBRE.items && ARBRE.items !== FICHIERS.source) { if (!FICHIERS.tenu?.()) FICHIERS.recevoir(ARBRE.items); }
    else if (!ARBRE.items && !FICHIERS.lecture && Date.now() >= FICHIERS.apres) FICHIERS.charger();
    if (!FICHIERS.minuterie && FICHIERS.source && Date.now() >= FICHIERS.apres && FICHIERS.reste().length) FICHIERS.envoyer();
  },
  reveil() { FICHIERS.apres = 0; FICHIERS.suivre(); },
  /* À l'ouverture de Documents : un autre appareil a pu ajouter ou ranger des fichiers depuis la dernière lecture */
  async rafraichir() {
    if (!GH.pret || !ARBRE.items || FICHIERS.lecture || FICHIERS.envoi || FICHIERS.depot?.en || Date.now() - FICHIERS.lu < 6e4 || navigator.onLine === false) return;
    FICHIERS.lecture = true; FICHIERS.lu = Date.now(); const avant = ARBRE.items;
    try { const T = await lireArbre(GH.cfg.branche || "main"); if (ARBRE.items === avant && !FICHIERS.envoi && !FICHIERS.depot?.en && !FICHIERS.connait(T)) ARBRE.items = T; } catch {} // pas de réseau : la liste d'ici reste
    FICHIERS.lecture = false; FICHIERS.suivre();
  },

  /* Écriture */
  vouloir(dm) { FICHIERS.dm = dm; FICHIERS.noter(); FICHIERS.programmer(); },
  programmer() { clearTimeout(FICHIERS.minuterie); FICHIERS.minuterie = FICHIERS.reste().length ? setTimeout(() => FICHIERS.envoyer(), FICHIERS.calme) : 0; },
  async envoyer(ajout) { // tout ce qui attend part en un seul enregistrement ; ajout : un ajout de fichiers attend que ce soit fait
    clearTimeout(FICHIERS.minuterie); FICHIERS.minuterie = 0; if (FICHIERS.envoi || (FICHIERS.depot?.en && !ajout) || !GH.pret) return; const R = FICHIERS.reste(); if (!R.length) return;
    FICHIERS.envoi = true; M.documents = { envoi: true }; FICHIERS.dire(); // M.documents : le verrou attend la fin de l'envoi
    const remis = (o, v) => { if (FICHIERS.voulu(o.k) === o.vers) v === o.k ? delete FICHIERS.dm[o.k] : FICHIERS.dm[o.k] = v; }, nom = p => p.split("/").pop();
    let T = [], E = new Map(), faits = [], perdus = [], gardes = [], ailleurs = [];
    const decider = async base => { // refait à chaque essai, sur l'arbre exact du dépôt (voir commitArbre)
      T = await lireArbre(base); E = new Map(); faits = []; perdus = []; gardes = []; ailleurs = [];
      const la = new Map(T.map(x => [x.path, x])), autre = o => { const g = FICHIERS.fiche(o.k); return !!g?.sha && la.get(o.de)?.sha !== g.sha; }, fait = o => o.de && o.vers && autre(o) && la.get(o.vers)?.sha === FICHIERS.fiche(o.k).sha;
      const venus = new Set(R.filter(fait).map(o => o.vers)), change = o => o.vers === null && autre(o) && !venus.has(o.de); // venus : déjà à leur place, l'enregistrement était passé mais sa réponse s'est perdue
      const P = R.filter(o => la.has(o.de) && !change(o) && !fait(o) && !(o.vers === null && venus.has(o.de))), partent = new Set(P.map(o => o.de)), pris = new Set([...la.keys()].filter(p => !partent.has(p)).map(FICHIERS.cle));
      P.forEach(o => E.set(o.de, null));
      for (const o of R) {
        const g = FICHIERS.fiche(o.k), f = fait(o) || (o.vers === null && venus.has(o.de)) ? null : o.de ? la.get(o.de) : g; // remis après suppression : le dépôt garde le contenu dans son historique
        if (!f) { // déjà fait (réponse perdue), rangé ou supprimé par un autre appareil
          let v = o.vers && la.get(o.vers)?.sha === g?.sha ? o.vers : null, ici = 1; if (o.vers && !v) { const I = new Set(FICHIERS.base.map(x => FICHIERS.reel(x.path))), A = T.filter(x => x.sha === g?.sha && FICHIERS.estDoc(x) && !I.has(x.path)); A.length ? (ici = 0, ailleurs.push(v = A[0].path)) : perdus.push(o.k); }
          faits.push({ ...o, vers: v, deja: 1, ici }); continue;
        }
        if (o.de && change(o)) { gardes.push(o.k); faits.push({ ...o, vers: o.de }); continue; } // à supprimer, mais remplacé ailleurs depuis : on garde le nouveau
        if (o.vers) { const v = FICHIERS.libre(o.vers, pris); pris.add(FICHIERS.cle(v)); E.set(v, f); if (v !== o.vers) { remis(o, v); o.vers = v; } }
        faits.push({ ...o });
      }
      return [...E].map(([path, f]) => ({ path, sha: f ? f.sha : null }));
    };
    const titre = () => { const L = faits.filter(o => !o.deja && o.de !== o.vers), ran = L.filter(o => o.vers), un = L.length === 1 && L[0]; return un ? `Hub : ${un.vers ? "déplacement" : "suppression"} de ${nom(un.vers || un.de || un.k)}` : `Hub : ${[ran.length && `rangement de ${ran.length} document${ran.length > 1 ? "s" : ""}`, L.length > ran.length && `suppression de ${L.length - ran.length}`].filter(Boolean).join(", ")}`; };
    try {
      await commitArbre(decider, titre); const memes = FICHIERS.connait(T);
      ARBRE.items = T.filter(x => !E.has(x.path)).concat([...E].filter(x => x[1]).map(([path, f]) => ({ path, sha: f.sha, size: f.size }))); FICHIERS.source = memes ? ARBRE.items : T; DOCS.items = null; // le dépôt a changé par ailleurs : la liste sera refaite (voir suivre)
      faits.forEach(o => { remis(R.find(x => x.k === o.k), o.vers); o.vers === o.k ? delete FICHIERS.ou[o.k] : FICHIERS.ou[o.k] = o.vers; }); FICHIERS.inscrire(faits.filter(o => !o.deja || o.ici)); FICHIERS.panne = false; FICHIERS.essais = 0; FICHIERS.apres = 0; FICHIERS.etat = "ok"; FICHIERS.erreur = "";
      FICHIERS.envoi = M.documents.envoi = false; FICHIERS.garderCopie(); FICHIERS.noter(); FICHIERS.dire({ rangement: 1, perdus, gardes, ailleurs }); FICHIERS.programmer();
    } catch (e) {
      FICHIERS.envoi = M.documents.envoi = false; FICHIERS.apres = Date.now() + 3e4;
      if (e.status === 0 || ((!e.status || e.status >= 500) && ++FICHIERS.essais < 3)) { FICHIERS.panne = true; FICHIERS.dire(); return; } // pas de réseau : gardé, renvoyé plus tard
      R.forEach(o => remis(o, o.de)); FICHIERS.panne = false; FICHIERS.essais = 0; FICHIERS.noter(); FICHIERS.dire({ rangement: 1, echec: e.message, k: R.map(o => o.k) });
    }
  },
  /* Un cours garde la liste de ses fichiers, un brief le chemin de son PDF : ils suivent le déplacement */
  inscrire(L) {
    const auj = isoJour(new Date()); let nc = 0, nb = 0;
    for (const { k, de, vers } of L) {
      if (de === vers) continue;
      if (de) coursTous().forEach(c => { const d = tab(c.documents).find(o => o.fichier === de); if (!d) return; FICHIERS.fiches[k] = { ...d }; c.documents = c.documents.filter(o => o !== d); c.derniere_maj = auj; nc++; });
      const id = vers?.match(/^documents\/cours\/([^/]+)\//)?.[1], c = id && coursTous().find(x => x.id === id), nom = p => sansExt(p.split("/").pop());
      if (c) { const d = { id: uid("d-"), titre: nom(vers), type: typeDoc(vers), origine: origines()[0], date: auj, ...FICHIERS.fiches[k] }; if (d.fichier && d.titre === nom(d.fichier)) d.titre = nom(vers); c.documents = [...tab(c.documents).filter(o => o.fichier !== vers), { ...d, fichier: vers }]; c.derniere_maj = auj; nc++; }
      if (de && vers) tab(D["morning-brief"]?.briefs).forEach(b => { if (b.fichier_pdf && cheminPdf(b) === de) { b.fichier_pdf = vers; nb++; } });
    }
    if (nc) sauver("courses"); if (nb) sauver("morning-brief");
  },
  /* Ajout de fichiers dans un dossier (chemin complet). depot dit où l'envoi en est, puis ce qui n'a pas marché.
     repris : les fichiers d'un envoi qui n'a pas abouti ; ceux qui étaient arrivés quand même ne sont pas ajoutés deux fois. */
  async deposer(fichiers, dossier, repris = []) {
    if (FICHIERS.depot?.en) return; let r = null, echec = "", T = [];
    const U = fichiers.filter(fichierUtile), lourds = U.filter(f => f.size > TAILLE_MAX), X = U.filter(f => f.size <= TAILLE_MAX).map(f => ({ ...repris.find(x => x.f === f), f, veut: `${dossier}/${nomSur(f.name)}` }));
    const souci = lourds.length ? `${lourds.length > 1 ? `${lourds.length} fichiers dépassent` : `« ${lourds[0].name.slice(0, 40)} » dépasse`} 50 Mo.` : "";
    if (!X.length) { FICHIERS.depot = { echec: souci || "Aucun fichier à envoyer." }; return FICHIERS.dire(); }
    FICHIERS.depot = { en: 1, t: Date.now(), n: 0, N: X.length, nom: X[0].f.name }; M.documents = { envoi: true }; FICHIERS.dire();
    const placer = (L, arbreLu) => { // les noms se choisissent au moment d'écrire, contre ce qui est vraiment dans le dépôt et ce qui est encore en route
      T = arbreLu; const pris = new Set([...T.map(x => x.path), ...FICHIERS.base.flatMap(x => [x.path, FICHIERS.voulu(x.path)])].filter(Boolean).map(FICHIERS.cle)), A = L.filter(x => !(x.sha && x.chemin && T.some(t => t.path === x.chemin && t.sha === x.sha)));
      for (const x of A) { x.chemin = FICHIERS.libre(x.veut, pris); pris.add(FICHIERS.cle(x.chemin)); } return A.map(x => ({ path: x.chemin, sha: x.sha }));
    };
    try {
      if (navigator.onLine === false) throw Object.assign(Error("Pas de connexion"), { status: 0 });
      while (FICHIERS.envoi) await attendre(150);
      await FICHIERS.envoyer(true); M.documents.envoi = true; // ce qui devait bouger bouge d'abord
      if (ARBRE.items && !FICHIERS.tenu?.()) FICHIERS.recevoir(ARBRE.items); // un fichier déplacé ou supprimé libère son nom : le prochain du même nom n'est pas pris pour lui
      const pas = n => { FICHIERS.depot.n = n; FICHIERS.depot.t = Date.now(); FICHIERS.dire(); };
      try { await envoyerLot(X, pas, placer); }
      catch (e) { // l'envoi groupé n'a pas abouti : un par un, sans jamais remplacer (GitHub refuse un nom déjà pris)
        if ([0, 401].includes(e.status)) throw e; let n = 0, der = e; X.forEach(x => { x.sha = ""; });
        for (const x of X) {
          try { for (let i = 0; !x.sha; i++) { placer([x], await arbre(true)); try { x.sha = await GH.ecrire(x.chemin, b64(await x.f.arrayBuffer()), undefined, `Hub : ajout de ${x.chemin}`); } catch (y) { if (i > 2 || ![409, 422].includes(y.status)) throw y; } } }
          catch (y) { x.erreur = (der = y).message; } pas(++n);
        }
        if (!X.some(x => x.sha)) throw der;
      }
      const ok = X.filter(x => x.sha), N = ok.map(x => ({ path: x.chemin, sha: x.sha, size: x.f.size })), C = new Set(N.map(x => x.path)), avant = T.filter(x => !C.has(x.path)), memes = FICHIERS.connait(avant); ARBRE.items = avant.concat(N); FICHIERS.source = memes ? ARBRE.items : T; DOCS.items = null;
      FICHIERS.base = FICHIERS.base.filter(x => !C.has(x.path)).concat(N); FICHIERS.etat = "ok"; FICHIERS.erreur = "";
      inscrireCours(ok.map(x => ({ chemin: x.chemin, nom: x.f.name }))); FICHIERS.garderCopie(); r = { ok: N.map(n => n.path), dossier };
      const rates = X.filter(x => !x.sha); echec = [souci, rates.length && `Pas envoyé : ${rates.slice(0, 4).map(x => x.f.name).join(", ")}${rates.length > 4 ? "…" : ""}`].filter(Boolean).join(" "); FICHIERS.depot = echec ? { echec, fichiers: rates.map(x => x.f), dossier, repris: rates } : null;
    } catch (e) { FICHIERS.depot = { echec: `Rien n’a été envoyé. ${e.message}.`, fichiers, dossier, repris: X }; ARBRE.items = null; } // la réponse a pu se perdre après l'écriture : la liste sera relue
    M.documents.envoi = false; FICHIERS.dire({ liste: 1, depose: r }); FICHIERS.programmer();
  },
  /* Contenu d'un fichier, à la demande ; les derniers lus restent en mémoire le temps de la session */
  lus: new Map(),
  octets(k) {
    const f = FICHIERS.fiche(k), cle = f?.sha || k, L = FICHIERS.lus; if (!GH.pret || !f) return Promise.reject(Error("Fichier introuvable"));
    if (!L.has(cle)) { const p = GH.api(GH.u(FICHIERS.reel(k) || k) + GH.ref(), { brut: true }).then(r => r.arrayBuffer()); p.taille = f.size || 0; p.catch(() => L.delete(cle)); L.set(cle, p); }
    else { const p = L.get(cle); L.delete(cle); L.set(cle, p); }
    while (L.size > 1 && (L.size > 8 || [...L.values()].reduce((a, p) => a + p.taille, 0) > 4e7)) L.delete(L.keys().next().value);
    return L.get(cle).then(b => b.slice(0)); // une copie : le lecteur de PDF garde celle qu'on lui donne
  }
};
addEventListener("online", () => FICHIERS.reveil());
document.addEventListener("visibilitychange", () => { if (document.hidden) FICHIERS.envoyer(); else FICHIERS.reveil(); });
/* « Enregistré » compte aussi les rangements et les ajouts de fichiers */
{ const base = PONT.synchro; PONT.synchro = () => { const s = base(), n = FICHIERS.reste().length; return s.k !== "ok" ? s : n && FICHIERS.panne ? { t: "Hors ligne, tes ajouts partiront plus tard", k: "souci" } : n || FICHIERS.depot?.en ? { t: "Enregistrement…", k: "envoi" } : s; }; }

/* ---------- mes sites : les fiches de type « site » de data/projects.json, comme dans la vue d'avant ---------- */
const SITES_OTES = {}; // une fiche retirée, entière, pour « Annuler »
const versSite = p => ({ id: p.id, n: p.nom || "", u: p.liens?.site || "", d: p.liens?.depot || "", o: p.objectif || "", mj: p.derniere_maj || "" });
const ecrireSites = (avant, apres) => {
  const A = new Map(tab(avant).map(s => [s.id, s])), B = new Map(tab(apres).map(s => [s.id, s])), P = D.projects.projets = projets();
  for (const id of A.keys()) if (!B.has(id)) { const i = P.findIndex(p => p.id === id); if (i >= 0) SITES_OTES[id] = { i, p: P.splice(i, 1)[0] }; }
  for (const [id, s] of B) {
    let p = projet(id); const g = SITES_OTES[id], a = A.get(id) || (g ? versSite(g.p) : {}), dif = k => a[k] !== s[k]; if (A.has(id) && p && !["n", "u", "d", "o", "mj"].some(dif)) continue;
    if (!p) { p = g?.p || { id, nom: "", type: "site", statut: "actif", objectif: "", resume: "", decisions: [], points_ouverts: [], prochaines_actions: [], fichiers_cles: [], liens: { projet_claude: "", depot: "", site: "" }, tags: [], liens_projets: [], derniere_maj: "", icone: "auto" }; P.splice(g ? Math.min(g.i, P.length) : P.length, 0, p); }
    delete SITES_OTES[id]; if (dif("n")) p.nom = s.n; if (dif("o")) p.objectif = s.o; if (dif("mj")) p.derniere_maj = s.mj; // seulement ce qui a changé ici : un autre appareil a pu changer le reste
    p.liens = { ...p.liens, ...(dif("u") ? { site: s.u } : {}), ...(dif("d") ? { depot: s.d } : {}) };
  }
  sauver("projects");
};
/* La couleur du site, celle de sa fiche dans la vue d'avant ; rien d'autre qu'un code couleur n'entre dans la page */
const couleurSite = id => { const c = couleurDe(projet(id) || { type: "site" }); return /^#[0-9a-f]{3,8}$/i.test(c) ? c : ""; };
PONT.ajouter({
  donnees() {
    return { docs: FICHIERS.docs(), sites: sitesTous().map(p => ({ id: p.id, r: p.resume || "", st: p.statut || "", f: tab(p.prochaines_actions), tg: tab(p.tags), lo: urlSure(p.logo), im: /^assets\/logos\/[\w-]+\.\w+$/.test(p.logo || "") ? p.logo.replace(/\.\w+$/, "-apercu.jpg") : "" })) };
  },
  etat: () => ({ dm: { ...FICHIERS.dm }, dn: [...FICHIERS.vides], si: sitesTous().map(versSite) }),
  ecrire: { dm: (avant, apres) => FICHIERS.vouloir(apres || {}), dn: (avant, apres) => { FICHIERS.vides = tab(apres); FICHIERS.noter(); }, si: ecrireSites }
});
