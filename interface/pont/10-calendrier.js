/* ---------- calendrier : data/calendrier.json ⇄ S.ev et S.faits ---------- */
/* Les champs d'origine d'un événement (titre, date, debut, fin, categorie, icone, rappel, repetition, jusqua, lieu, notes)
   gardent leur sens. Ceux-ci s'ajoutent, seulement quand ils servent :
   - sauf : [dates], les séances retirées d'une répétition ; au : le dernier jour, quand il en dure plusieurs ;
   - fait : [dates] cochées ; bilan : { date: texte }, « Comment ça s'est passé ? » ; notes_dates : { date: note d'une seule séance } ;
   - serie : la répétition dont il a été détaché ; contact : la fiche du réseau à relancer ;
   - agenda : l'empreinte de ce qui a été envoyé à l'agenda du téléphone ("" : jamais envoyé ; absent : on ne sait pas).
   Une règle d'écriture ne touche que ce qui a changé à l'écran : tout le reste de l'événement est conservé. */
const PONT_CAL = {
  corbeille: new Map(), brouillon: null, // ce qui vient d'être supprimé (pour « Annuler »), et la saisie laissée en route : en mémoire seulement
  REP: { "Chaque semaine": 1, "Chaque mois": "m", "Chaque année": "a" },
  mn: h => { const m = /^(\d{1,2}):(\d\d)/.exec(h || ""); return m && +m[1] < 24 ? m[1] * 60 + +m[2] : null; },
  hm: m => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`,
  jour: d => /^\d{4}-\d\d-\d\d$/.test(d || ""),
  vide: x => x == null || x === "" || (typeof x === "object" && !Object.keys(x).length),
  L: () => { const c = D.calendrier; if (!Array.isArray(c.evenements)) c.evenements = []; return c.evenements; },
  id: e => /^[\w.:-]+$/.test(e.id ?? "") ? String(e.id) : "z-" + hache(JSON.stringify([e.id, e.titre, e.date, e.debut])).replace("-", "n"), // un événement écrit à la main peut ne pas avoir d'identifiant
  trouver: id => PONT_CAL.L().find(e => PONT_CAL.id(e) === id),
  heures(e) { // fin absente : une heure ; fin avant le début : le lendemain
    const h1 = PONT_CAL.mn(e.debut), f = PONT_CAL.mn(e.fin); if (h1 == null) return { h1: null, h2: null };
    return { h1, h2: f == null || f === h1 ? Math.min(h1 + 60, 1440) : f > h1 ? f : f + 1440 };
  },
  empreinte: e => hache([e.date, e.debut, e.fin, e.rappel, e.repetition, e.jusqua, e.au, ...tab(e.sauf)].join("|")),
  versEcran(e) { // un événement du Hub, comme l'écran le lit : heures en minutes, répétition courte
    const { h1, h2 } = PONT_CAL.heures(e), rep = PONT_CAL.REP[e.repetition] || 0, x = { id: PONT_CAL.id(e), t: String(e.titre || "").trim() || "Sans titre", d: e.date, h1, h2, c: String(e.categorie || "Autre"), l: String(e.lieu || ""), n: String(e.notes || ""), r: RAPPELS[e.rappel] ?? null, rep, fin: rep && PONT_CAL.jour(e.jusqua) ? e.jusqua : null, sauf: tab(e.sauf) };
    if (!rep && PONT_CAL.jour(e.au) && e.au > e.date) x.au = e.au;
    if (!PONT_CAL.vide(e.notes_dates)) x.nd = { ...e.notes_dates }; if (!PONT_CAL.vide(e.bilan)) x.b = { ...e.bilan }; if (e.serie) x.s = String(e.serie); if (e.contact) x.rc = e.contact;
    x.ag = e.agenda == null ? 3 : e.agenda === "" ? 0 : e.agenda === PONT_CAL.empreinte(e) ? 1 : 2; return x;
  },
  poser(e, de, x) { // écrit dans l'événement « e » ce qui diffère entre l'écran d'avant (« de ») et celui d'après (« x ») ; un autre appareil a pu y écrire entre-temps : ses notes et ses séances retirées restent
    const dif = k => JSON.stringify(de[k] ?? null) !== JSON.stringify(x[k] ?? null), ou = (k, v) => { PONT_CAL.vide(v) ? delete e[k] : e[k] = v; };
    for (const [k, c] of [["t", "titre"], ["d", "date"], ["c", "categorie"], ["l", "lieu"]]) if (dif(k)) e[c] = x[k] ?? ""; if (dif("n")) e.notes = fusion(de.n ?? "", x.n ?? "", e.notes ?? "", "notes");
    if (dif("h1") || dif("h2")) {
      const sans = de.h1 != null && !e.fin; e.debut = x.h1 == null ? "" : PONT_CAL.hm(x.h1);
      if (x.h1 == null) e.fin = ""; else if (!sans || PONT_CAL.heures(e).h2 !== x.h2) e.fin = PONT_CAL.hm(Math.min(x.h2, x.h1 + 1439));
    }
    if (dif("r")) e.rappel = Object.keys(RAPPELS).find(k => RAPPELS[k] === (x.r ?? null)) || "Aucun";
    if (dif("rep")) e.repetition = Object.keys(PONT_CAL.REP).find(k => PONT_CAL.REP[k] === x.rep) || "Aucune";
    if (dif("fin") || dif("rep")) e.jusqua = x.rep && x.fin || "";
    if (dif("sauf")) ou("sauf", fusion(tab(de.sauf), tab(x.sauf), tab(e.sauf))); if (dif("au")) ou("au", x.au); if (dif("nd")) ou("notes_dates", fusion(de.nd ?? {}, x.nd ?? {}, e.notes_dates ?? {}, "notes_dates")); if (dif("b")) ou("bilan", fusion(de.b ?? {}, x.b ?? {}, e.bilan ?? {}, "bilan")); if (dif("s")) ou("serie", x.s); if (dif("rc")) ou("contact", x.rc);
    if (x.ag === 1 && de.ag !== 1) e.agenda = PONT_CAL.empreinte(e);
  },
  neuf(x) { // créé à l'écran ; copié ou détaché d'un autre, il en garde le pictogramme et tout ce que l'écran ne montre pas
    const de = PONT_CAL.trouver(x.de || x.s) || PONT_CAL.corbeille.get(x.de || x.s)?.e, e = de ? JSON.parse(JSON.stringify(de)) : { id: "", titre: "", date: "", debut: "", fin: "", categorie: "", icone: "auto", rappel: "Aucun", repetition: "Aucune", jusqua: "", lieu: "", notes: "" };
    for (const k of ["sauf", "au", "fait", "bilan", "notes_dates", "serie", "contact"]) delete e[k]; e.id = x.id; e.agenda = "";
    PONT_CAL.poser(e, de ? PONT_CAL.versEcran(e) : {}, x); return e;
  },
  /* Les examens de la base de cours s'affichent aussi, en lecture seule (sauf si le calendrier en a déjà un ce jour-là, à la même heure ou sans heure) */
  examens() { const pris = x => PONT_CAL.L().some(e => e.categorie === "Examen" && e.date === x.date && (!e.debut || !x.debut || e.debut === x.debut)); return evenementsLies().filter(e => e.lie === "cours" && PONT_CAL.jour(e.date) && !pris(e)).map(e => ({ ...PONT_CAL.versEcran(e), r: null, ag: 1, lie: "cours" })); },
  /* Vers l'agenda de l'appareil : la feuille de partage sur téléphone, un fichier .ics ailleurs. Rend "partage", "fichier" ou "" (annulé). */
  async envoyer(evs, nom) {
    const f = new File([ics(evs)], nom, { type: "text/calendar" });
    if (matchMedia("(pointer:coarse)").matches && navigator.canShare?.({ files: [f] })) try { await navigator.share({ files: [f] }); return "partage"; } catch (e) { if (e.name === "AbortError") return ""; }
    const a = document.createElement("a"); a.href = URL.createObjectURL(f); a.download = nom; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); return "fichier";
  },
  /* « Ajouter » range aussi une note dans un cours, ou un contact dans le réseau. S.aj : ce qui vient d'être ajouté ainsi ; l'annuler l'enlève. */
  ranger(x, oter) {
    if (x.k === "contact") { const n = D.networking; if (!Array.isArray(n.contacts)) n.contacts = []; n.contacts = n.contacts.filter(c => c.id !== x.id); if (!oter) n.contacts.push({ id: x.id, nom: x.t, statut: "À contacter", canal: "LinkedIn", origine: "app", ...(x.d ? { prochaine_relance: x.d } : {}) }); return "networking"; }
    const c = tab(D.courses?.cours).find(c => c.nom === x.c); if (!c) return ""; c.notes = tab(c.notes).filter(n => n.id !== x.id); if (!oter) { c.notes.push({ id: x.id, titre: x.t, origine: "mes notes", date: isoJour(new Date()), tags: [], contenu: x.n }); c.derniere_maj = isoJour(new Date()); } return "courses";
  },
  async noteFichier(texte, titre) { // sans cours : un fichier texte dans tes documents
    const d = new Date(), chemin = await televerser(new File([texte], `${isoJour(d)} ${PONT_CAL.hm(d.getHours() * 60 + d.getMinutes()).replace(":", "h")} ${titre.slice(0, 40).trim()}.txt`, { type: "text/plain" }), "documents/notes");
    if (ARBRE.items && !ARBRE.items.some(x => x.path === chemin)) ARBRE.items.push({ path: chemin }); setTimeout(() => { NEUF.enAttente = true; }, 3000); // le message a eu le temps d'être lu
  }
};
PONT.PREFS.push("masq"); // les catégories masquées : un choix d'affichage, propre à cet appareil
PONT.CODES.masq = { // leur nom peut être personnel : seule son empreinte est gardée en clair
  ecrire: L => tab(L).map(n => /^h:/.test(n) ? n : "h:" + hache(n)),
  lire: L => { const N = new Map([...categories().map(c => c.nom), ...PONT_CAL.L().map(e => String(e.categorie || "Autre"))].map(n => ["h:" + hache(String(n)), n])); return tab(L).map(h => N.get(h) || h); }
};
PONT.ajouter({
  donnees() {
    const E = PONT_CAL.L(), K = categories(), noms = [...new Set([...K.map(c => c.nom), ...E.map(e => e.categorie)].filter(Boolean).map(String))];
    return { ev: E.filter(e => PONT_CAL.jour(e.date)).map(PONT_CAL.versEcran), cats: noms, catCoul: Object.fromEntries(K.filter(c => /^#[0-9a-f]{6}$/i.test(c.couleur || "")).map(c => [c.nom, c.couleur])) };
  },
  etat: () => ({ ev: [...PONT_CAL.L().filter(e => PONT_CAL.jour(e.date)).map(PONT_CAL.versEcran), ...PONT_CAL.examens()], faits: PONT_CAL.L().flatMap(e => tab(e.fait).map(d => `${PONT_CAL.id(e)}|${d}`)), aj: [] }),
  ecrire: {
    ev(avant, apres) {
      const L = PONT_CAL.L(), A = new Map(avant.map(e => [e.id, e])), B = new Map(apres.map(e => [e.id, e]));
      for (const id of A.keys()) if (!B.has(id)) { const i = L.findIndex(e => PONT_CAL.id(e) === id); if (i >= 0) PONT_CAL.corbeille.set(id, { e: L.splice(i, 1)[0], i }); }
      for (const [id, x] of B) {
        const av = A.get(id); if (x.lie || (av && JSON.stringify(av) === JSON.stringify(x))) continue;
        const e = PONT_CAL.trouver(id); if (e) { e.id = id; PONT_CAL.poser(e, av || PONT_CAL.versEcran(PONT_CAL.corbeille.get(id)?.e || e), x); continue; } // supprimé ici mais changé ailleurs, il est déjà revenu : « Annuler » n'y touche pas
        const c = PONT_CAL.corbeille.get(id); if (c) { PONT_CAL.corbeille.delete(id); PONT_CAL.poser(c.e, PONT_CAL.versEcran(c.e), x); L.splice(Math.min(c.i, L.length), 0, c.e); } // « Annuler » : il revient tel qu'il était
        else L.push(PONT_CAL.neuf(x));
      }
      sauver("calendrier");
    },
    faits(avant, apres) { // les coches : « identifiant|date »
      let n = 0; const A = new Set(avant), B = new Set(apres);
      for (const k of new Set([...avant, ...apres])) if (A.has(k) !== B.has(k)) {
        const i = k.lastIndexOf("|"), d = k.slice(i + 1), e = PONT_CAL.trouver(k.slice(0, i)); if (!e) continue;
        const F = tab(e.fait).filter(x => x !== d); if (B.has(k)) F.push(d); F.length ? e.fait = F.sort() : delete e.fait; n++;
      }
      if (n) sauver("calendrier");
    },
    aj(avant, apres) {
      const J = new Set([...avant.filter(x => !apres.some(y => y.id === x.id)).map(x => PONT_CAL.ranger(x, 1)), ...apres.filter(x => !avant.some(y => y.id === x.id)).map(x => PONT_CAL.ranger(x))]);
      J.forEach(j => j && sauver(j)); setTimeout(() => { NEUF.enAttente = true; }, 7000); // les autres écrans le montrent dès que « Annuler » n'est plus proposé
    }
  }
});
