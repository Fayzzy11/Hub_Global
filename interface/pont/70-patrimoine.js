/* ---------- patrimoine : le coffre (PAT, dans app.js) ⇄ l'écran ---------- */
/* Le coffre s'ouvre pendant que l'écran est là : rien ne passe par donnees(), l'écran relit PATRI à chaque dessin. Les calculs
   (total, change, budget, charges fixes) sont ceux de app.js. Une modification passe par PATRI.modifier(f), qui enregistre et
   rend un numéro ; ce numéro va dans S.pver, et « Annuler », qui remet l'ancien, retire cette modification et elle seule. */
const PATRI = {
  v: 0, etapes: {}, change: () => {}, page: () => false, deposer: () => {}, // les trois derniers sont fournis par l'écran
  TYPES: { courant: ["Quotidien", "var(--c-reseau)"], epargne: ["Épargne", "var(--orange)"], courtage: ["Bourse", "var(--c-cours)"], autre: ["Autre", "var(--c-autre)"] },
  cent: x => Math.round(x * 100) / 100,
  auj: () => isoJour(new Date()),
  oublier() { PATRI.etapes = {}; },
  modifier(f) { const avant = JSON.stringify(PAT.d); f(PAT.d); patSauver(); PATRI.etapes = { [PATRI.v]: avant, [PATRI.v + 1]: JSON.stringify(PAT.d) }; return ++PATRI.v; },
  revenir(de, a) { // si un autre appareil a écrit entre-temps, ses ajouts restent
    const A = PATRI.etapes[de], B = PATRI.etapes[a]; if (de === a || !A || !B || !PAT.d) return;
    patRemplacer(patFusion(JSON.parse(A), JSON.parse(B), PAT.d)); PATRI.v = a; PATRI.etapes = {}; patSauver();
  },

  /* ---------- lire ---------- */
  comptes: () => tab(PAT.d?.comptes).map(c => ({ id: c.id, n: c.nom, t: PATRI.TYPES[c.type] ? c.type : "autre", s: c.solde, dv: c.devise || "EUR", d: c.solde_date || "", e: enEuros(c.solde, c.devise), vieux: !!c.solde_date && joursDepuis(c.solde_date) > 35, main: c.source !== "ibkr" })),
  synthese() {
    const net = patTotal(), auj = PATRI.auj(), H = tab(PAT.d.historique).filter(h => h.date < auj && h.total != null).map(h => ({ d: h.date, x: h.total })), C = PATRI.comptes(), il = n => { const j = new Date(); j.setDate(j.getDate() - n); return isoJour(j); };
    const ref = H.findLast(h => h.d <= il(30)) || H[0], par = new Map(); C.forEach(c => { if (c.e != null) par.set(c.t, (par.get(c.t) || 0) + c.e); });
    const de = il(183), k = H.findIndex(h => h.d >= de), T = k < 0 ? H.slice(-1) : H.slice(Math.max(0, k - 1)); T.push({ d: auj, x: net });
    return { net, C, sans: [...new Set(sansTaux().map(c => c.devise))], evo: ref ? { x: net - ref.x, d: ref.d, n: joursDepuis(ref.d) } : null, h: T,
      par: [...par].map(([t, x]) => [PATRI.TYPES[t][0], x, PATRI.TYPES[t][1]]).sort((a, b) => b[1] - a[1]), but: +PAT.d.perso?.objectif || 0, ops: tab(PAT.d.operations).length };
  },
  op: o => ({ id: o.id, n: !o.saisie && nomMarchand(cleMarchand(o.libelle)) || o.libelle || o.categorie, l: o.libelle || "", m: o.montant, dv: o.devise || "EUR", c: o.categorie, d: o.date, cpt: o.compte, main: !!o.saisie, solde: !!o.au_solde }),
  opDe: id => { const o = tab(PAT.d?.operations).find(x => x.id === id); return o ? PATRI.op(o) : null; },
  moisDe: n => decalMois(moisBudget(AUJ()), -n), // n mois avant le mois de budget en cours
  mois(m) {
    const b = budgetMois(m), p = persoPat(), H = b.O.filter(o => p.hors_budget.includes(o.categorie)), C = b.cats.map(([c, x]) => [c, x, p.budgets?.[c] || 0]);
    for (const [c, x] of Object.entries(p.budgets || {})) if (x > 0 && !C.some(q => q[0] === c)) C.push([c, 0, x]);
    const [du, au] = bornesMois(m), cp = comptesBudget(), prem = tab(PAT.d.operations).reduce((a, o) => cp.has(o.compte) && (!a || o.date < a) ? o.date : a, "");
    return { m, R: b.rev, D: b.dep, C, O: b.O.map(PATRI.op).sort((x, y) => y.d.localeCompare(x.d)), pl: -H.reduce((s, o) => s + (enEuros(o.montant, o.devise) ?? 0), 0), place: H.every(o => o.categorie === "Épargne et placements"), du, au, decale: jourDebut() > 1, prem: prem && moisBudget(prem) };
  },
  fixes() { const A = analyseBudget(6); return recurrents(A).filter(r => r.actif).map(r => ({ n: nomMarchand(r.k), x: r.moy, j: +A.ops.filter(q => cleMarchand(q.o.libelle) === r.k).reduce((a, q) => q.o.date > a ? q.o.date : a, "").slice(8) })); },
  moyenne: c => { const A = analyseBudget(6); return A.passes.length > 1 && A.moyCat.has(c) ? A.moyCat.get(c) : null; },
  plafond: c => +persoPat().budgets?.[c] || 0,
  cats: () => catsPat(),
  cle: p => p.compte + "|" + p.symbole,
  suivie(p) { // le cours du marché, quand l'onglet Marché suit cette valeur, dans la même devise, et qu'une part vaut bien son cours
    const t = valeurM(p.symbole); if (t?.cours == null || t.devise !== p.devise || !p.quantite || !p.prix || Math.abs(p.valeur / (p.quantite * p.prix) - 1) > .02) return null; return t;
  },
  places() {
    const L = tab(PAT.d.positions).map(p => { const t = valeurM(p.symbole), s = PATRI.suivie(p); return { k: PATRI.cle(p), s: p.symbole, n: p.nom || p.symbole, t: p.classe || "Autre", dv: p.devise || "EUR", q: p.quantite, p: p.prix, v: p.valeur, e: valPos(p) ?? 0, c: p.cout, g: p.pnl, ge: enEuros(p.pnl, p.devise), d: p.date || "", cpt: p.compte, j: t ? varP(t, "1J") : null, jd: t?.date_cours, neuf: s && s.date_cours > (p.date || "") && s.cours !== p.prix ? s : null }; }).sort((a, b) => b.e - a.e);
    const G = L.filter(p => p.ge != null), par = k => [...L.reduce((M, p) => M.set(p[k], (M.get(p[k]) || 0) + p.e), new Map())].sort((a, b) => b[1] - a[1]);
    const g = G.reduce((s, p) => s + p.ge, 0), mise = G.reduce((s, p) => s + p.e - p.ge, 0); return { L, T: L.reduce((s, p) => s + p.e, 0), g: G.length ? g : null, pc: mise > 0 ? g / mise * 100 : null, dv: par("dv"), ty: par("t"), d: L.reduce((a, p) => p.d && (!a || p.d < a) ? p.d : a, ""), neufs: L.filter(p => p.neuf) };
  },

  /* ---------- écrire (à l'intérieur de PATRI.modifier) ---------- */
  compte: (d, id) => d.comptes.find(c => c.id === id),
  bouger(d, id, x, date) { const c = PATRI.compte(d, id); if (!c || !x) return; c.solde = PATRI.cent((c.solde || 0) + x); if (date && date > (c.solde_date || "")) c.solde_date = date; },
  creerCompte(d, q) { const c = { id: PONT.id("c"), nom: q.nom, type: q.type || "courant", devise: q.devise || "EUR", solde: q.solde ?? null, solde_date: q.date || PATRI.auj(), source: q.source || "manuel" }; d.comptes.push(c); return c; },
  oterCompte(d, id) { d.comptes = d.comptes.filter(c => c.id !== id); d.operations = d.operations.filter(o => o.compte !== id); d.positions = d.positions.filter(p => p.compte !== id); if (Array.isArray(d.perso?.comptes_budget)) d.perso.comptes_budget = d.perso.comptes_budget.filter(i => i !== id); },
  creerOp(d, q) { d.operations.push({ id: PONT.id("o"), compte: q.compte, date: q.date, libelle: nettoyerLib(q.n) || q.c, montant: q.m, devise: PATRI.compte(d, q.compte).devise, categorie: q.c, saisie: true, ...(q.solde ? { au_solde: true } : {}) }); if (q.solde) PATRI.bouger(d, q.compte, q.m, q.date); },
  changerOp(d, id, ch) {
    const o = d.operations.find(x => x.id === id); if (!o) return; if (o.au_solde) PATRI.bouger(d, o.compte, -o.montant);
    if ("n" in ch) o.libelle = nettoyerLib(ch.n) || o.libelle; if ("m" in ch) o.montant = ch.m; if ("d" in ch) o.date = ch.d; if ("c" in ch) o.categorie = ch.c; if ("cpt" in ch) { o.compte = ch.cpt; o.devise = PATRI.compte(d, ch.cpt).devise; } if ("solde" in ch) ch.solde ? o.au_solde = true : delete o.au_solde;
    if (o.au_solde) PATRI.bouger(d, o.compte, o.montant, o.date);
  },
  oterOp(d, id) { const o = d.operations.find(x => x.id === id); if (o?.au_solde) PATRI.bouger(d, o.compte, -o.montant); d.operations = d.operations.filter(x => x !== o); },
  /* « Monoprix Paris » : les mots qui reconnaissent les opérations semblables, et ces opérations */
  motDe(n) { const M = motsLib(n).trim().split(" ").filter(m => m.length > 2 && !MOTS_VIDES_LIB.test(m) && !/^\d+$/.test(m)), m2 = M.slice(0, 2).join(" "); return m2 && motsLib(n).includes(motsLib(m2)) ? m2 : M[0] || ""; },
  semblables: (id, c) => { const o = tab(PAT.d.operations).find(x => x.id === id), mot = o && PATRI.motDe(o.libelle); return mot ? { mot, n: PAT.d.operations.filter(x => x.id !== id && x.categorie !== c && motsLib(x.libelle).includes(motsLib(mot))).length } : { mot: "", n: 0 }; },
  regle(d, mot, categorie) { d.regles = [{ mot, categorie }, ...tab(d.regles).filter(r => r.mot !== mot)]; d.operations.forEach(o => { if (motsLib(o.libelle).includes(motsLib(mot))) o.categorie = categorie; }); },
  perso(d, ch) { d.perso = { ...(d.perso || {}), ...ch }; },
  plafonner(d, c, x) { const b = { ...(d.perso?.budgets || {}) }; x > 0 ? b[c] = PATRI.cent(x) : delete b[c]; PATRI.perso(d, { budgets: b }); },
  part: p => p.quantite && p.prix && Math.abs(p.valeur / (p.quantite * p.prix) - 1) > .02 ? p.valeur / (p.quantite * p.prix) : 1, // une option vaut cent fois son cours
  valoriser(p, part = 1) { p.valeur = PATRI.cent((p.quantite || 0) * (p.prix || 0) * part); if (p.cout != null) p.pnl = PATRI.cent(p.valeur - p.cout); else delete p.pnl; },
  enDevise: (x, de, vers) => { const e = enEuros(x, de), t = taux(vers); return e == null || t == null ? 0 : e * t; },
  creerPos(d, q) { // la même valeur dans le même compte : les parts s'ajoutent
    const p = { compte: q.compte, symbole: q.s, nom: q.n, classe: q.t || "Actions", devise: q.dv, quantite: q.q, prix: q.p, cout: q.c ?? null, date: q.d || PATRI.auj(), saisie: true }, x = d.positions.find(y => PATRI.cle(y) === PATRI.cle(p)); let avant = 0;
    if (x) { avant = x.valeur || 0; p.quantite = PATRI.arr(p.quantite + (x.quantite || 0)); p.cout = p.cout != null && x.cout != null ? p.cout + x.cout : null; Object.assign(x, p, { nom: x.nom || p.nom, classe: x.classe || p.classe }); PATRI.valoriser(x); } else { PATRI.valoriser(p); d.positions.push(p); }
    if (q.solde) PATRI.bouger(d, q.compte, PATRI.enDevise((x || p).valeur - avant, q.dv, PATRI.compte(d, q.compte).devise), PATRI.auj());
  },
  arr: x => Math.round(x * 1e8) / 1e8,
  changerPos(d, k, ch, solde) {
    const p = d.positions.find(x => PATRI.cle(x) === k); if (!p) return; const v = p.valeur || 0, part = PATRI.part(p); if ("q" in ch) { if (p.cout != null && p.quantite) p.cout = PATRI.cent(p.cout / p.quantite * ch.q); p.quantite = ch.q; } if ("p" in ch) { p.prix = ch.p; p.date = ch.d || PATRI.auj(); } if ("r" in ch) p.cout = ch.r == null ? null : PATRI.cent(ch.r * (p.quantite || 0)); // r : le prix payé par part
    PATRI.valoriser(p, part); if (solde) PATRI.bouger(d, p.compte, PATRI.enDevise(p.valeur - v, p.devise, PATRI.compte(d, p.compte)?.devise), PATRI.auj());
  },
  oterPos(d, k) { d.positions = d.positions.filter(p => PATRI.cle(p) !== k); },
  auxCours(d) { // les lignes que le Marché suit passent à son dernier cours, et le solde du compte suit
    for (const p of d.positions) { const t = PATRI.suivie(p); if (!t || !(t.date_cours > (p.date || "")) || t.cours === p.prix) continue; const v = p.valeur, g = p.pnl; p.prix = t.cours; p.valeur = PATRI.cent(p.quantite * t.cours); if (p.cout != null) p.pnl = PATRI.cent(p.valeur - p.cout); else if (g != null) p.pnl = PATRI.cent(g + p.valeur - v); p.date = t.date_cours; PATRI.bouger(d, p.compte, PATRI.enDevise(p.valeur - v, p.devise, PATRI.compte(d, p.compte)?.devise), t.date_cours); }
  },

  /* ---------- relevés : lus ici, dans le navigateur ; app.js sait lire les CSV, les OFX et les relevés Interactive Brokers ---------- */
  async lire(f) {
    const txt = await lireTexte(f), e = ext(f.name), I = { nom: f.name };
    if (["ofx", "qfx"].includes(e) || /<OFX>/i.test(txt.slice(0, 2000))) return { ...I, sorte: "releve", source: "ofx", R: lireOFX(txt) };
    if (/^\ufeff?"?Statement"?,"?Header/m.test(txt.slice(0, 400)) || /^Open Positions,Header/m.test(txt)) return { ...I, sorte: "ibkr", I: lireIBKR(txt) };
    if (!["csv", "txt"].includes(e)) return null; const P = analyserReleve(lireCSV(txt)); return { ...I, sorte: "releve", source: "csv", P, R: opsReleve(P) };
  },
  relire: q => { q.R = opsReleve(q.P); },
  soldeDepasse(q, id) { // un vieux relevé : le compte a déjà un solde plus récent, on ne propose pas de revenir en arrière
    const c = PATRI.compte(PAT.d, id), j = q.R.soldeDate; if (!c || c.solde == null || !j) return false; const O = PAT.d.operations.filter(o => o.compte === id);
    return O.some(o => !o.saisie && o.date > j) || ((c.solde_date || "") > j && !O.some(o => o.au_solde && o.date === c.solde_date)); // une opération tapée avance la date du solde sans le rendre plus sûr
  },
  entetes: P => P.iE >= 0 ? P.L[P.iE].map((h, i) => h || `Colonne ${i + 1}`) : (P.L[0] || []).map((_, i) => `Colonne ${i + 1}`),
  compteDe(q) { // le compte le plus probable
    const C = tab(PAT.d.comptes); if (q.sorte === "ibkr") return C.find(c => c.type === "courtage" && /interactive|ibkr/i.test(c.nom))?.id || "";
    const L = C.filter(c => c.type !== "courtage"); return L.find(c => norm(q.nom).includes(norm(c.nom).split(" ")[0]))?.id || (L.length === 1 ? L[0].id : "");
  },
  cles: L => { const n = new Map(); return L.map(o => { const k = cleOp(o), i = (n.get(k) || 0) + 1; n.set(k, i); return k + "#" + i; }); },
  neuves: (ops, id) => { const deja = new Set(PATRI.cles(tab(PAT.d.operations).filter(o => o.compte === id))); return PATRI.cles(ops).filter(k => !deja.has(k)).length; },
  importer(d, q, id, nom, type, solde) {
    const R = q.R, c = PATRI.compte(d, id) || PATRI.creerCompte(d, { nom, type, devise: R.devise, source: q.source }), avant = new Set(d.operations);
    ajouterOps(c, R.ops); const A = d.operations.filter(o => !avant.has(o)), pris = new Set(); let reunies = 0;
    for (const m of d.operations.filter(o => o.saisie && o.compte === c.id)) { // tapée à la main, puis lue dans le relevé : une seule reste, avec ta catégorie
      const o = A.find(x => !pris.has(x) && x.montant === m.montant && Math.abs(deIso(x.date) - deIso(m.date)) < 4 * 864e5); if (!o) continue; pris.add(o); o.categorie = m.categorie; d.operations.splice(d.operations.indexOf(m), 1); reunies++;
    }
    if (solde != null) { // celui du relevé vaut à sa date : les opérations tapées ensuite s'y ajoutent ; un solde tapé est celui d'aujourd'hui
      const lu = R.solde != null && Math.abs(solde - R.solde) < .005 && R.soldeDate; c.solde = solde; c.solde_date = lu || PATRI.auj();
      if (lu) d.operations.filter(o => o.compte === c.id && o.au_solde && o.date > lu).forEach(o => PATRI.bouger(d, c.id, o.montant, o.date));
    }
    c.source = q.source; c.import = PATRI.auj(); return { n: A.length, reunies };
  },
  importerIbkr(d, q, id, nom) {
    const I = q.I, base = I.base || "EUR", j = I.date || PATRI.auj(), c = PATRI.compte(d, id) || PATRI.creerCompte(d, { nom, type: "courtage" }); c.devise = base; c.type = "courtage";
    d.positions = d.positions.filter(p => p.compte !== c.id).concat(I.positions.map(p => ({ ...p, compte: c.id, date: j })), I.liquidites.filter(l => l.montant).map(l => ({ compte: c.id, symbole: l.devise, nom: "Liquidités " + l.devise, classe: "Liquidités", devise: l.devise, quantite: null, prix: null, valeur: l.montant, date: j })));
    const nav = PATRI.navIbkr(I); if (nav != null) { c.solde = nav; c.solde_date = j; } c.source = "ibkr"; c.import = PATRI.auj();
  },
  navIbkr: I => I.nav ?? (I.cash != null ? I.cash + I.positions.reduce((a, p) => a + (p.devise === (I.base || "EUR") ? p.valeur : PATRI.enDevise(p.valeur, p.devise, I.base || "EUR")), 0) : null),
  cherche(q) { const s = sansAccents(q).trim(); return s.length < 2 ? [] : tab(D.market?.tickers).filter(t => t.cours != null && ["Actions", "ETF", "Secteurs", "Styles et facteurs"].includes(t.groupe) && (sansAccents(t.nom).split(/[\s(]+/).some(m => m.startsWith(s)) || sansAccents(t.symbole).startsWith(s))).slice(0, 4).map(t => ({ s: t.symbole, n: String(t.nom).replace(/\s*\([A-Z0-9.]{2,6}\)$/, ""), p: t.cours, dv: t.devise, d: t.date_cours, t: t.groupe === "Actions" ? "Actions" : "ETF" })); }
};
PONT.ajouter({
  etat: () => ({ pver: PATRI.v, mm: R.patMasque ? 1 : 0 }),
  ecrire: { pver: (avant, apres) => { if (apres !== PATRI.v) PATRI.revenir(avant, apres); }, mm: (avant, apres) => { R.patMasque = !!apres; sauverReglages(); } }
});
{ // au bas du menu et sur l'Accueil : l'enregistrement du coffre compte aussi
  const autres = PONT.synchro; PONT.synchro = () => {
    const s = autres(), e = PAT.erreur || ""; if (PAT.etat !== "ouvert" || !(PAT.attente || PAT.autreCode)) return s; const att = PAT.attente ? [...s.att, "patrimoine"] : s.att;
    if (s.q || ACTU.en) return { ...s, att, t: s.q === "hors" && att.length ? "Hors ligne, tes ajouts partiront plus tard" : s.t };
    if (PAT.autreCode) return { t: "Patrimoine : tape ton nouveau code", k: "souci", q: "code", att };
    if (!e) return { t: "Enregistrement…", k: "envoi", att };
    return /^Jeton/.test(e) ? { t: "Jeton refusé ou expiré", k: "souci", q: "jeton", att } : /^(Accès|Introuvable)/.test(e) ? { t: "GitHub refuse l’accès", k: "souci", q: "acces", att } : { t: "Patrimoine pas encore envoyé", k: "souci", q: /^Pas de connexion/.test(e) ? "hors" : "github", att };
  };
}
