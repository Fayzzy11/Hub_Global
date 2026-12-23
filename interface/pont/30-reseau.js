/* ---------- réseau : data/networking.json (le carnet, tenu chaque matin par la routine Claude), data/linkedin.json
   (lecture seule) et data/annuaire.json (tes ajouts) ⇄ l'écran ---------- */
/* Ce que l'écran peut changer, dans S :
   act { action: 1 } cochée ; resDate { action: jour } reportée ; resNote { action: texte } ;
   stc { contact: statut } ; rl { contact: jour de relance, "" pour aucune } ; resChamps { contact: { champ: valeur } } ;
   resNouv { contact: fiche } ajouté ici ; resSup { contact: 1 } supprimé ; resAnn { contact: tes ajouts } ; resPrep { contact: notes d'appel }.
   Un contact suivi a son id du carnet ; une relation LinkedIn pas encore suivie a « li: » et sa clé dans linkedin.json. */
const PONT_RES = {
  CHAMPS: ["nom", ...["statut", "prochaine_relance", "derniere_interaction", "notes", "canal", "poste", "entreprise", "ville"]], // ce que Claude reporte dans son suivi
  base: {}, notes: new Map(), diff: {}, actes: new Map(), otes: {}, pers: [], alias: new Map(), change: null,
  liste: v => (Array.isArray(v) ? v : v ? [v] : []).map(q => typeof q === "string" ? q : [q?.poste || q?.titre || q?.nom, q?.entreprise, q?.periode].filter(Boolean).join(", ")).filter(Boolean),
  jour: d => { const j = String(d || "").slice(0, 10); return /^\d{4}-\d\d-\d\d$/.test(j) ? j : ""; },
  lienLi: (...L) => L.map(u => urlSure(u)).find(u => /^https:\/\/([a-z]+\.)?linkedin\.com\//.test(u)) || "",
  nomCle: n => REGLES.nomSimple(String(n || "").split(",")[0]), // « Jeanne Roy CFA » et « Jeanne Roy, CFA » sont la même personne
  idRelance: id => "relance-" + id, // le rappel posé dans le calendrier porte l'id du contact : ils restent liés après un rechargement
  /* Une seule fiche par personne : le contact du carnet, sa fiche LinkedIn (id, adresse, puis nom), et les doublons de LinkedIn.
     alias : les autres clés sous lesquelles tes ajouts sur cette personne ont pu être rangés (avant qu'elle soit suivie) */
  personnes() {
    const F = Object.entries(D.linkedin?.contacts || {}).filter(([, f]) => f && typeof f === "object" && f.nom), vus = new Set(), adr = u => (String(u || "").match(/\/in\/([^/?#]+)/) || [])[1]?.toLowerCase() || "";
    const parAdr = new Map(F.map(([k, f]) => [adr(f.linkedin || k), f]).filter(x => x[0])), L = [], ids = new Map(), noms = new Map();
    const range = p => { const k = PONT_RES.nomCle(p.c?.nom || p.f.nom); if (k) noms.set(k, [...(noms.get(k) || []), p]); return p; };
    for (const c of contacts()) { if (!c?.id || !c.nom || ids.has(c.id)) continue; const f = ficheLinkedin(c) || parAdr.get(adr(c.linkedin)) || null; if (f) vus.add(f); const p = range({ cle: c.id, c, f, plus: [] }); ids.set(c.id, p); L.push(p); }
    const maisonP = p => maison(p.c?.entreprise || p.f?.profil?.entreprise);
    for (const [k, f] of F) {
      if (vus.has(f)) continue; const m = maison(f.profil?.entreprise), p = ids.get(f.networking_id) || (noms.get(PONT_RES.nomCle(f.nom)) || []).find(q => m && maisonP(q) === m);
      if (p) { if (p.f) p.plus.push(f); else p.f = f; } else L.push(range({ cle: "li:" + k, c: null, f, plus: [] }));
    }
    const A = D.annuaire || {}, cles = new Set(L.map(p => p.cle)), liDe = new Map(F.map(([k, f]) => [f, "li:" + k])); PONT_RES.alias = new Map(); PONT_RES.pers = L;
    const autre = (p, k) => { if (k && k !== p.cle && !cles.has(k)) PONT_RES.alias.set(p.cle, [...new Set([...(PONT_RES.alias.get(p.cle) || []), k])]); };
    for (const p of L) [p.f, ...p.plus].forEach(f => f && autre(p, liDe.get(f)));
    const pris = new Set([...PONT_RES.alias.values()].flat()); for (const [k, f] of Object.entries(A.fiches || {})) { const q = !cles.has(k) && !pris.has(k) && noms.get(PONT_RES.nomCle(f?.nom)); if (q?.length === 1) autre(q[0], k); }
    return L;
  },
  /* tes ajouts sur une personne, réunis s'ils sont rangés sous plusieurs clés */
  ajouts(cle) {
    const A = D.annuaire || {}, K = [cle, ...(PONT_RES.alias.get(cle) || [])], F = K.map(k => A.fiches?.[k]).filter(Boolean), O = K.map(k => A.coordonnees?.[k]).filter(Boolean), un = k => [...new Set(F.flatMap(f => PONT_RES.liste(f[k])))], mot = (L, k) => L.map(x => x[k]).find(Boolean) || "";
    return F.length || O.length ? { parcours: un("parcours"), ecole: un("ecole"), certifications: un("certifications"), notes: [...new Set(F.map(f => f.notes).filter(Boolean))].join("\n"), telephone: mot(O, "telephone"), email: mot(O, "email") } : null;
  },
  /* Les échanges : la chronologie du carnet, puis LinkedIn. [jour, type, texte, lien] */
  autour(p) {
    const c = p.c || {}, T = [p.f, ...p.plus].filter(Boolean), pr = p.f?.profil || {}, li = [], vu = new Set(), pose = (d, y, t, l) => { d = PONT_RES.jour(d); const k = d + y + (l || t); if (d && !vu.has(k)) { vu.add(k); li.push([d, y, t || "", lienOkLi(l)]); } }, lienOkLi = l => PONT_RES.lienLi(l);
    for (const f of T) { tab(f.evenements).forEach(e => pose(e.date, e.type, e.resume || e.extrait, e.lien)); const m = f.dernier_message; if (m && !tab(f.evenements).some(e => e.lien && e.lien === m.lien && PONT_RES.jour(e.date) === PONT_RES.jour(m.date))) pose(m.date, "message", m.resume || m.extrait, m.lien); }
    const dm = li.filter(e => e[1] === "message").sort((a, b) => a[0] < b[0] ? 1 : -1)[0], pa = PONT_RES.liste(c.parcours), av = pr.precedent;
    if (av?.entreprise && !pa.some(q => sansAccents(q).includes(sansAccents(av.entreprise)))) pa.unshift([av.poste, av.entreprise].filter(Boolean).join(", "));
    return { rg: /^t/i.test(c.registre || "") ? "Tu" : /^v/i.test(c.registre || "") ? "Vous" : "", lg: /^(en|angl)/i.test(c.langue || "") ? "EN" : /^fr/i.test(c.langue || "") ? "FR" : "", ec: PONT_RES.liste(c.ecole), ce: PONT_RES.liste(c.certifications), pa,
      ch: tab(c.chronologie).filter(e => e && e.fait !== false).map(e => [PONT_RES.jour(e.date), String(e.titre || ""), e.note || "", e.categorie || ""]).filter(e => e[0]), li, dm: dm || null, pm: PONT_RES.jour(c.premier_msg), ca: c.canal || "", vu: PONT_RES.jour(pr.vu_le), or: c.origine || "", tel: c.telephone || c.tel || "", mail: c.email || c.mail || "" };
  },
  /* Ce que tu as changé depuis le dernier passage de Claude : { contact: { champ: valeur d'avant } } */
  depuisClaude() {
    const n = D.networking || {}, t0 = Date.parse(n.jour?.genere_at || n.maj || "") || 0, M = {};
    for (const j of tab(n.journal)) if (j?.id && !(Date.parse(j.t) < t0)) { M[j.id] ??= {}; for (const [k, v] of Object.entries(j.avant || {})) if (!(k in M[j.id])) M[j.id][k] = v; }
    return M;
  },
  aReprendre: () => tab(D.networking?.jour?.actions).filter(a => a.fait_app && !a.fait_page).length + tab(D.networking?.journal).length,
  relancesCal: () => new Map(tab(D.calendrier?.evenements).filter(e => String(e.id).startsWith("relance-")).map(e => [String(e.id).slice(8), e.date])),
  /* Un champ d'un contact change. Tout ce qui change dans le même geste fait une seule ligne de journal et un seul envoi. */
  poser(id, champ, v, v0) {
    const c = contacts().find(x => x.id === id); if (!c) return; const B = PONT_RES.base[id] ??= {}; if (!(champ in B)) B[champ] = c[champ];
    let x = v === undefined ? B[champ] : v;
    if (champ === "notes") { const vue = PONT_RES.notes.get(id) ?? ""; x = PONT_RES.lignes(v0 ?? vue, v ?? vue, c.notes); if (x === (B.notes ?? "")) x = B.notes; } // la routine a pu écrire depuis que la fiche est à l'écran : sa note reste
    if ((c[champ] ?? "") === (x ?? "")) return;
    const q = PONT_RES.diff[id] ??= { avant: {}, apres: {} }; if (!(champ in q.avant)) q.avant[champ] = c[champ] ?? ""; q.apres[champ] = x ?? "";
    if (x === undefined) delete c[champ]; else c[champ] = x; PONT_RES.envoyer("networking");
  },
  aEnvoyer: new Set(),
  envoyer(jeu) { if (!PONT_RES.aEnvoyer.size) queueMicrotask(PONT_RES.clore); PONT_RES.aEnvoyer.add(jeu); },
  clore() {
    const Q = PONT_RES.diff, J = [...PONT_RES.aEnvoyer]; PONT_RES.diff = {}; PONT_RES.aEnvoyer.clear();
    for (const [id, { avant, apres }] of Object.entries(Q)) {
      const c = contacts().find(x => x.id === id), K = PONT_RES.CHAMPS.filter(k => k in apres), L = tab(D.networking.journal), d = L.at(-1); if (!c || !K.length) continue;
      if (d?.id === id && d.avant && Object.keys(d.apres || {}).length === K.length && K.every(k => (d.apres[k] ?? "") === (avant[k] ?? "") && (d.avant[k] ?? "") === (apres[k] ?? ""))) { L.pop(); continue; } // défait aussitôt : Claude n'a rien à reporter
      const garde = o => Object.fromEntries(K.map(k => [k, o[k]])); journaliser(c, garde(avant), garde(apres), apres.statut === "Relance faite" ? `relance faite le ${isoJour(new Date())}` : "modifié dans l'app");
    }
    J.forEach(sauver);
  },
  // la même action, même si la liste a changé entre-temps ; celle d'hier, encore à l'écran, est maintenant dans l'historique
  liste1: a => [D.networking?.jour, ...tab(D.networking?.historique)].find(j => tab(j?.actions).includes(a)),
  acte: k => { const q = PONT_RES.actes.get(String(k)), n = D.networking, de = j => tab(j?.actions).find(a => a.rang === q.rang && (a.titre || "") === q.titre); return q && (de(n?.jour) || de(tab(n?.historique).find(j => q.jour && j?.date === q.jour))); },
  /* Deux textes partis du même : les lignes ajoutées ou ôtées ici sont reportées sur l'autre. Une note ne remplace jamais celle d'un autre. */
  lignes(depart, ici, labas) {
    [depart, ici, labas] = [depart, ici, labas].map(t => String(t ?? "")); if (labas === depart) return ici; if (ici === depart || ici === labas) return labas;
    const [A, I, B] = [depart, ici, labas].map(t => t ? t.split("\n") : []), moins = (X, Y) => { const R = [...Y]; return X.filter(x => { const i = R.indexOf(x); if (i < 0) return true; R.splice(i, 1); return false; }); };
    return [...moins(B, moins(A, I)), ...moins(moins(I, A), moins(B, A))].join("\n");
  },
  /* La routine a écrit le carnet pendant que tu le modifiais (ou un autre appareil). La règle générale compare champ par champ, sauf ici :
     la liste du jour est celle de la routine, avec tes coches, tes notes et tes reports remis dessus ; les notes d'un contact s'ajoutent ;
     un contact sans identifiant, ou qui a celui d'un autre, ne se dédouble pas. */
  reunir(depart, ici, labas) {
    const A = { ...depart }, I = { ...ici }, B = { ...labas }, T = [A, I, B], copie = x => JSON.parse(JSON.stringify(x));
    for (const o of T) if (Array.isArray(o.contacts)) { const n = {}; for (const c of o.contacts) n[c?.id] = (n[c?.id] || 0) + 1; o.contacts = o.contacts.map(c => c?.id && n[c.id] === 1 ? c : { id: "\0" + JSON.stringify(c) }); }
    const [cA, cI, cB] = T.map(o => new Map(tab(o.contacts).map(c => [c.id, c]))), N = PONT_RES.notesReunies(cA, cI, cB, "notes");
    if (N.size) {
      for (const o of [I, B]) o.contacts = o.contacts.map(c => N.has(c.id) ? { ...c, notes: N.get(c.id) } : c);
      I.journal = [...tab(I.journal)]; for (const [id, t] of N) { const i = I.journal.findLastIndex(j => j?.id === id && j.apres?.notes === cI.get(id).notes), j = I.journal[i]; if (j) I.journal[i] = { ...j, avant: { ...j.avant, notes: cB.get(id).notes || "" }, apres: { ...j.apres, notes: t } }; } // Claude relit le journal : il y trouve la note entière
    }
    for (const [id, b] of Object.entries(PONT_RES.base)) for (const k in b) if (cA.has(id) && cB.has(id) && !pareil(cA.get(id)[k], cB.get(id)[k])) b[k] = cB.get(id)[k]; // « Annuler » rendra ce que la routine vient d'écrire
    if (estObjet(A.jour) && estObjet(I.jour) && estObjet(B.jour) && !pareil(A.jour, I.jour) && !pareil(A.jour, B.jour)) {
      const J = copie(B.jour), H = copie(tab(B.historique)), hier = H.find(h => h?.date && h.date === I.jour.date), meme = (L, a) => { const M = tab(L).filter(x => (x?.titre || "") === (a.titre || "") && (x?.qui || "") === (a.qui || "")); return M.find(x => x.rang === a.rang) || (M.length === 1 ? M[0] : null); };
      for (const a of tab(I.jour.actions)) {
        const a0 = a && meme(A.jour.actions, a), K = a0 ? ["fait_app", "note", "echeance", "echeance_iso", "reportee"].filter(k => !pareil(a[k], a0[k])) : [], b = K.length && (meme(J.actions, a) || meme(hier?.actions, a)); if (!b) continue;
        for (const k of K) { const x = k === "note" ? fusion(a0.note, a.note, b.note, "note") : a[k]; if (x === undefined) delete b[k]; else b[k] = x; } if (K.includes("fait_app")) b.fait = !!(b.fait_page || b.fait_app);
      }
      for (const j of [J, hier]) if (j && "faits" in j) j.faits = tab(j.actions).filter(x => x?.fait).length;
      I.jour = B.jour = J; if (Array.isArray(B.historique)) I.historique = B.historique = H;
    }
    const r = fusion(A, I, B); if (Array.isArray(r.contacts)) r.contacts = r.contacts.map(c => c.id[0] === "\0" ? JSON.parse(c.id.slice(1)) : c); return r;
  },
  /* les textes changés des deux côtés, réunis : { clé: texte } */
  notesReunies(A, I, B, k) { const R = new Map(), t = x => String(x?.[k] ?? ""); for (const [id, x] of I) { const a = t(A.get(id)), i = t(x), b = t(B.get(id)); if (B.has(id) && i !== a && b !== a && i !== b) R.set(id, PONT_RES.lignes(a, i, b)); } return R; },
  union: (a, b) => new Set([...Object.keys(a || {}), ...Object.keys(b || {})]),
  /* chaque élément qui a changé entre deux états d'une même clé de S */
  chaque: (a, b, f) => { for (const k of PONT_RES.union(a, b)) if (JSON.stringify(a?.[k]) !== JSON.stringify(b?.[k])) f(k, b?.[k], a?.[k]); },
  nomDe: cle => contacts().find(c => c.id === cle)?.nom || D.linkedin?.contacts?.[cle.slice(3)]?.nom || ""
};
/* Un rappel « Relancer … » du calendrier sait de quel contact il parle (rc) */
if (typeof PONT_CAL === "object" && PONT_CAL.versEcran) { const v = PONT_CAL.versEcran; PONT_CAL.versEcran = e => { const x = v(e); if (String(e.id).startsWith("relance-")) x.rc = String(e.id).slice(8); return x; }; }
PONT.fusions.networking = (...V) => PONT_RES.reunir(...V);
PONT.fusions.annuaire = (...V) => { // deux appareils ont écrit sur la même personne : leurs notes s'ajoutent
  V = V.map(o => ({ ...o })); for (const [z, k] of [["fiches", "notes"], ["appels", "texte"]]) {
    const N = PONT_RES.notesReunies(...V.map(o => new Map(Object.entries(o[z] || {}))), k); if (N.size) for (const o of V.slice(1)) { o[z] = { ...o[z] }; for (const [id, t] of N) o[z][id] = { ...o[z][id], [k]: t }; }
  }
  return fusion(...V);
};
PONT.ajouter({
  donnees() {
    const n = D.networking || {}, J = n.jour || {}, auj = isoJour(new Date()), M = PONT_RES.depuisClaude(), C = [], R = [], ids = new Map(), cleF = new Map(Object.entries(D.linkedin?.contacts || {}).map(([k, f]) => [f, k])); PONT_RES.base = {}; PONT_RES.notes = new Map(); PONT_RES.actes = new Map(); PONT_RES.otes = {};
    for (const p of PONT_RES.personnes()) {
      const c = p.c || {}, pr = p.f?.profil || {}, m = M[p.cle] || {}, x = PONT_RES.autour(p), de = p.c ? PONT_RES.lienLi(c.linkedin, p.f?.linkedin) : PONT_RES.lienLi(p.f.linkedin); [p.f, ...p.plus].forEach(f => { if (f) { ids.set(cleF.get(f), p.cle); if (f.linkedin) ids.set(f.linkedin, p.cle); } });
      if (p.c) { PONT_RES.notes.set(p.cle, c.notes || ""); for (const k of ["statut", "prochaine_relance"]) if (k in m) (PONT_RES.base[p.cle] ??= {})[k] = m[k]; } // les deux champs que l'écran montre comme avant ton geste ; « Annuler » rend aux autres leur valeur du moment
      (p.c ? C : R).push([p.cle, c.nom || p.f.nom, c.entreprise || pr.entreprise || "", c.poste || pr.poste || "", REGLES.villeSure(c.ville) || pr.ville || "", p.c ? m.statut || c.statut || "À contacter" : "LinkedIn", PONT_RES.jour(c.derniere_interaction), PONT_RES.jour("prochaine_relance" in m ? m.prochaine_relance : c.prochaine_relance), c.prochaine_action || "", c.notes || "", de, "", "", maison(c.entreprise || pr.entreprise), x]);
    }
    for (const [id] of PONT_RES.relancesCal()) PONT_RES.base[id] = { prochaine_relance: "", ...PONT_RES.base[id] };
    const actions = tab(J.actions).map((a, i) => {
      const q = String(a.qui || "").split(";").map(z => z.trim()).filter(Boolean), titre = a.titre || "", k = PONT_RES.actes.has(String(a.rang ?? i)) ? `${a.rang}-${i}` : String(a.rang ?? i); PONT_RES.actes.set(k, { rang: a.rang, titre, jour: J.date });
      return { k, c: a.categorie || "", t: titre || a.categorie || q[0] || "Action", x: a.texte || "", q, e: a.echeance || "", ei: PONT_RES.jour(a.echeance_iso) || PONT_RES.jour(J.date) || auj, l: a.langue || "", ca: a.canal || "", m: blocsMessages(a.message).map(b => [b.tete || (q.length === 1 ? q[0] : ""), b.corps]), fp: a.fait_page ? 1 : 0, n: a.note || "" };
    });
    return { jourR: PONT_RES.jour(J.date), reseauL: { claude: urlSure(J.lien_claude || n.liens?.projet_claude), page: urlSure(n.liens?.page_checklist) }, compteurs: n.compteurs || {}, statuts: statuts(), modeles: tab(n.modeles).filter(m => m?.texte).map(m => ({ t: m.titre || "Message", x: m.texte })), actions, contacts: C, linkedin: R,
      nouv: tab(D.linkedin?.nouveautes).filter(x => x?.nom).map(x => ({ d: String(x.date || x.ajoute_le || ""), y: x.type, n: x.nom, i: ids.get(x.contact) || x.networking_id || "", r: x.resume || "", l: urlSure(x.lien) })).filter(x => PONT_RES.jour(x.d)).sort((a, b) => a.d < b.d ? 1 : a.d > b.d ? -1 : 0) };
  },
  etat() {
    const M = PONT_RES.depuisClaude(), A = D.annuaire || {}, RC = PONT_RES.relancesCal(), act = {}, resNote = {}, stc = {}, rl = {}, resAnn = {}, resPrep = {}, n = {};
    tab(D.networking?.jour?.actions).forEach((a, i) => { const r = String(a.rang ?? i), k = n[r] ? `${a.rang}-${i}` : r; n[r] = 1; if (a.fait) act[k] = 1; if (a.note) resNote[k] = a.note; });
    for (const c of contacts()) { const m = M[c.id]; if (m && "statut" in m && c.statut !== m.statut) stc[c.id] = c.statut; if (m && "prochaine_relance" in m || (RC.has(c.id) && RC.get(c.id) === c.prochaine_relance)) rl[c.id] = PONT_RES.jour(c.prochaine_relance); }
    for (const p of PONT_RES.pers) { const x = PONT_RES.ajouts(p.cle), t = [p.cle, ...(PONT_RES.alias.get(p.cle) || [])].map(k => A.appels?.[k]?.texte).filter(Boolean).join("\n"); if (x) resAnn[p.cle] = x; if (t) resPrep[p.cle] = t; }
    return { act, resDate: {}, resNote, stc, rl, resChamps: {}, resNouv: {}, resSup: {}, resAnn, resPrep };
  },
  ecrire: {
    // les contacts ajoutés d'abord : un statut ou une relance posés dans le même geste trouvent leur fiche
    resNouv: (av, ap) => { PONT_RES.chaque(av, ap, (id, f) => {
      const L = D.networking.contacts = contacts();
      if (f && !L.some(c => c.id === id)) { const { de, ...c } = f; L.push({ id, ...c, origine: "app" }); } else if (!f) D.networking.contacts = L.filter(c => c.id !== id);
      PONT_RES.envoyer("networking"); }); PONT_RES.change?.(); },
    resSup: (av, ap) => { PONT_RES.chaque(av, ap, (id, oui) => {
      const L = contacts(), J = D.networking.journal ??= [];
      if (oui) { const i = L.findIndex(c => c.id === id), c = L[i]; if (!c) return; let j = null; if (c.origine && c.origine !== "app") J.push(j = { t: new Date().toISOString(), id, nom: c.nom, avant: { statut: c.statut }, apres: { statut: "Supprimé dans l'app" }, texte: "supprimé dans l'app" }); PONT_RES.otes[id] = { c, i, j }; D.networking.contacts = L.filter(x => x !== c); }
      else { // il est peut-être déjà revenu, avec ce qu'un autre appareil y a changé ; la ligne « supprimé » du journal, elle, s'en va toujours
        const o = PONT_RES.otes[id]; if (!o) return; if (!L.some(c => c.id === id)) L.splice(o.i, 0, o.c);
        if (o.j) { const d = J.find(x => x.id === id && x.t === o.j.t), r = d && Object.keys(d.apres || {}).filter(k => k !== "statut"); if (r?.length) { delete d.avant?.statut; delete d.apres.statut; d.texte = "modifié dans l'app"; } else D.networking.journal = J.filter(x => x !== d); }
      }
      PONT_RES.envoyer("networking"); }); PONT_RES.change?.(); },
    act: (av, ap) => PONT_RES.chaque(av, ap, (k, oui) => {
      const a = PONT_RES.acte(k), j = PONT_RES.liste1(a); if (!a || a.fait_page || !!a.fait === !!oui) return;
      a.fait_app = !!oui; a.fait = !!(a.fait_page || a.fait_app); j.faits = j.actions.filter(x => x.fait).length; PONT_RES.envoyer("networking"); }),
    resDate: (av, ap) => { PONT_RES.chaque(av, ap, (k, d) => {
      const a = PONT_RES.acte(k); if (!a) return; const B = PONT_RES.base["action " + k] ??= { echeance: a.echeance, echeance_iso: a.echeance_iso, reportee: a.reportee };
      Object.assign(a, d ? { echeance: "reporté au " + deIso(d).toLocaleDateString("fr-FR", { day: "numeric", month: "long" }), echeance_iso: d, reportee: true } : B); PONT_RES.envoyer("networking"); }); PONT_RES.change?.(); },
    resNote: (av, ap) => PONT_RES.chaque(av, ap, (k, t, t0) => { // la note va sur l'action, et dans le journal que Claude relit si l'action parle d'un contact suivi
      const a = PONT_RES.acte(k); if (!a) return; a.note = fusion(t0 ?? "", t ?? "", a.note ?? "", "note"); const q = sansAccents(String(a.qui || "").split(/ · |;/)[0]).trim(), c = contacts().find(x => q && sansAccents(x.nom).trim() === q), J = D.networking.journal ??= [], z = `note sur l'action « ${a.titre || a.categorie} »`, d = J.find(x => x.id === c?.id && x.texte === z);
      if (d) { d.apres.note = a.note; d.t = new Date().toISOString(); if (d.apres.note === d.avant.note) J.splice(J.indexOf(d), 1); } else if (c?.origine && c.origine !== "app") J.push({ t: new Date().toISOString(), id: c.id, nom: c.nom, avant: { note: t0 || "" }, apres: { note: a.note }, texte: z });
      PONT_RES.envoyer("networking"); }),
    stc: (av, ap) => PONT_RES.chaque(av, ap, (id, v) => PONT_RES.poser(id, "statut", v)),
    rl: (av, ap) => PONT_RES.chaque(av, ap, (id, v) => PONT_RES.poser(id, "prochaine_relance", v)),
    resChamps: (av, ap) => { for (const id of PONT_RES.union(av, ap)) PONT_RES.chaque(av?.[id], ap?.[id], (k, v, v0) => PONT_RES.poser(id, k, v, v0)); PONT_RES.change?.(); },
    resAnn: (av, ap) => { PONT_RES.chaque(av, ap, (cle, v, v0) => { // seulement ce que tu viens de changer : le reste, un autre appareil l'a peut-être complété depuis
      const A = annuaire(), F = A.fiches ??= {}, O = A.coordonnees ??= {}, C = PONT_RES.ajouts(cle) || {}, plein = o => Object.fromEntries(Object.entries(o).filter(([, x]) => Array.isArray(x) ? x.length : x)), K = ["parcours", "ecole", "certifications", "notes"], T = ["telephone", "email"], n = {}, cle1 = x => JSON.stringify(x?.length ? x : "");
      for (const k of [...K, ...T]) { const x = v?.[k] ?? "", x0 = v0?.[k] ?? ""; n[k] = cle1(x) === cle1(x0) ? C[k] : k === "notes" ? PONT_RES.lignes(x0, x, C.notes) : Array.isArray(x) && Array.isArray(C[k]) ? fusion(tab(x0), x, C[k]) : x; }
      const range = (Z, L) => { const x = plein(Object.fromEntries(L.map(k => [k, n[k] ?? ""]))), reste = Object.fromEntries(Object.entries(Z[cle] || {}).filter(([k]) => ![...L, "nom", "maj"].includes(k))); if (Object.keys(x).length || Object.keys(reste).length) Z[cle] = { ...reste, ...x, ...(Z === F ? { nom: PONT_RES.nomDe(cle) || Z[cle]?.nom || "" } : {}), maj: isoJour(new Date()) }; else delete Z[cle]; };
      range(F, K); range(O, T); if (!Object.keys(O).length) delete A.coordonnees;
      for (const k of PONT_RES.alias.get(cle) || []) { delete F[k]; delete O[k]; } // tout est maintenant sous une seule clé
      PONT_RES.envoyer("annuaire"); }); PONT_RES.change?.(); },
    resPrep: (av, ap) => PONT_RES.chaque(av, ap, (cle, t, t0) => { const A = annuaire(); t = fusion(t0 ?? "", t ?? "", [cle, ...(PONT_RES.alias.get(cle) || [])].map(k => A.appels?.[k]?.texte).filter(Boolean).join("\n"), "texte"); for (const k of PONT_RES.alias.get(cle) || []) if (A.appels) delete A.appels[k]; if (t?.trim()) (A.appels ??= {})[cle] = { texte: t, maj: isoJour(new Date()) }; else if (A.appels) delete A.appels[cle]; PONT_RES.envoyer("annuaire"); })
  }
});
