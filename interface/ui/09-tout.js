/* ---------- tout ---------- */
RENDU.tout = () => {
  const cas = (ic, n, gros, mot, k) => `<button type="button" data-a="page" data-k="${k}"><span>${P(ic)}<b>${n}</b></span><span class="g">${gros ? `<b class="large">${gros}</b>` : P("ok")}${mot}</span></button>`, na = compte("reseau"), no = compte("offres"), at = compte("documents");
  $("#v-tout").innerHTML = `<header class="grand-t"><h1 class="titre large">Tout</h1><button type="button" class="cher" data-a="chercher" data-k="tout">${P("loupe")}Chercher partout</button></header>
  <div class="quatre-c">${cas("offres", "Offres", no, no ? quandBot() : motOffres(), "offres")}${cas("reseau", "Réseau", na, na ? "à faire" : "à jour", "reseau")}${cas("briefs", "Briefs", ...nbB(), "briefs")}${cas("contact", "Annuaire", nbf(TOUSC.length), "", "contacts")}</div>
  <section class="bloc" style="padding-top:8px;padding-bottom:28px">${[...(ONG.some(o => o[0] === "marche") ? [] : [["marche", "Marché", "marche", ""]]), ["patrimoine", "Patrimoine", "patrimoine", ""], ["dossier", "Documents", "documents", at ? `${at} à ranger` : ""], ["sites", "Mes sites", "sites", String(tousS().length || "")], ...AVANT.slice(0, 3).filter(([k]) => vueLa(k)).map(([k, n]) => [icoV(k), n, "@" + k, ""]), ["reglages", "Réglages", "reglages", ""]].map(([ic, n, k, s]) => `<button type="button" class="l" data-a="page" data-k="${k}">${ic[0] === "<" ? ic : P(ic)}<b>${n}</b>${s ? `<span class="fin">${s}</span>` : ""}${chev}</button>`).join("")}</section>`;
};

/* ---------- briefs : tes vrais PDF ---------- */
const blocDate = d => `<span class="jd">${JOURS[J(d).getDay()].slice(0, 3)}.<b class="large">${J(d).getDate()}</b></span>`;
const nomRetour = () => PAGES.length ? "Retour" : (ONG.find(o => o[0] === ong) || [, "Retour"])[1];
/* ---------- ce que font les boutons ---------- */
const PAGE = {}; // chaque écran s'y inscrit
const redessine = () => { if (PAGES.at(-1)?.redessine) PAGES.at(-1).redessine(); RENDU[ong](); barre(); marquer(); };
let B1 = null;
Object.assign(ACT, {
  versCal: b => { aller("cal"); if (C.vue !== "jour") vueCal("jour"); allerJour(b.dataset.d); },
  onglet: b => { // le quatrième onglet se comporte comme les autres : la barre reste, sans bouton de retour
    const k = b.dataset.k; if (PAGES.at(-1)?.dataset.ong === k) return $(".defile", PAGES.at(-1))?.scrollTo({ top: 0, behavior: "smooth" }); const n = PAGES.length; while (PAGES.length) { PAGES.at(-1).source = null; retour(); }
    if (RENDU[k]) return n && k === ong ? undefined : aller(k); const m = b.garde ? null : GARDE[k]; if (k === "reseau" && !b.garde) S.re = m?.re || "jour"; PAGE[k](b); const p = PAGES.at(-1); p.dataset.ong = k; p.classList.add("fixe");
    if (m) { if (p.f) { Object.assign(p.f, m.f); const i = $("[data-f]", p); if (i) i.value = p.f.q || ""; } if (m.n) p.n = m.n; p.redessine(); $(".defile", p).scrollTop = m.y; } fond(); barre();
  }, retour, fermer,
  versSem: () => { if (ong !== "cal") aller("cal"); vueCal("semaine"); allerJour(AUJ); },
  fRetour: () => depiler(),
  versJ: b => { if (ong !== "cal") aller("cal"); vueCal("semaine"); allerJour(b.dataset.d); },
  page: b => { fermer(); const k = b.dataset.k; if (k === "contacts") { S.re = "annuaire"; Object.assign(FC, { q: b.dataset.q || "", s: b.dataset.s || "", e: b.dataset.e || "", v: "" }); } if (pc) return ACT.lieu({ dataset: { k: k === "contacts" ? "reseau" : k } }); if (RENDU[k]) return aller(k); if (k === "reseau") S.re = "jour"; const p = PAGES.at(-1); if (p?.getAttribute("aria-label") === "Réseau" && /reseau|contacts/.test(k)) { $("[data-f]", p).value = k === "contacts" ? FC.q : ""; $("#p-res", p).scrollTop = 0; return p.redessine(); } PAGE[k](b); },
  voirT: b => { const { k, q } = b.dataset; if (k === "offres") { S.fo = { t: S.fo.t, v: "voir", c: "", m: "", l: "", q }; garder(); } if (k === "marche") { MQ = q; MTT = 0; } ACT.page(b); if (k === "marche") { const i = $("[data-f=marche]"); if (i) i.value = q; return RENDU.marche(); } if (k === "contacts") return; const p = PAGES.at(-1), i = $("[data-f]", p); if (i) i.value = q; if (p.f) p.f.q = q; p.redessine(); }, // de la recherche générale à la liste complète
  brief: b => { fermer(); lireBrief(b.dataset.k); },
  per: b => { S.per = +b.dataset.k; garder(); peindreM(); }, perVal: b => { S.pv = +b.dataset.k; garder(); dessineVal(); },
  carte: b => { S.carte = b.dataset.k; garder(); peindreM(); }, pays: b => { S.pays = b.dataset.k; garder(); peindreM(); },
  carreau: b => { if (VK.has(b.dataset.k)) ACT.val(b); else dire(b.getAttribute("aria-label")); },
  val: b => { empiler(); W = { v: VK.get(b.dataset.k) }; if (W.v) dessineVal(); },
  fav: () => { const k = W.v.k, i = S.fav.indexOf(k); i < 0 ? S.fav.push(k) : S.fav.splice(i, 1); garder(); dessineVal(); if (ong === "marche" || ong === "accueil") tenir(fSource, RENDU[ong]); dire(i < 0 ? "Ajouté à mes valeurs" : "Retiré de mes valeurs"); },
  action: b => { empiler(); ouvrirAction(b.dataset.k); }, contact: b => { empiler(); ouvrirContact(b.dataset.k); }, offre: b => { empiler(); ouvrirOffre(b.dataset.k); },
  actFaite: i => { oublier(); const k = i.dataset.k; i.checked ? S.act[k] = 1 : delete S.act[k]; garder(); setTimeout(() => { redessine(); const f = F.classList.contains("la") && REFAIRE; if (f) refaire(f, $(".f-corps", F)?.scrollTop || 0); }, 280); }, // la fiche ouverte à côté suit
  actOk: b => { const k = b.dataset.k, av = photo(); S.act[k] ? delete S.act[k] : S.act[k] = 1; garder(); fermer(); redessine(); dire(S.act[k] ? "C’est fait" : "Remis à faire", av); },
  copieM: b => copier(MSG[+b.dataset.i], "Message copié, prêt à coller"),
  nouv: b => { const x = NOUV[+b.dataset.i], c = CK.get(x.i) || CONTACTS.find(c => sans(c.n) === sans(x.n)) || RELATIONS.find(c => sans(c.n) === sans(x.n)); if (c) return ouvrirContact(c.id); feuille(`${fTete(x.n)}<div class="f-corps"><p>${esc(x.r)}</p>${lienOk(x.l) ? `<a class="gros" style="margin-top:14px" href="${esc(x.l)}" target="_blank" rel="noopener noreferrer">Ouvrir LinkedIn</a>` : ""}</div>`, { nom: x.n }); },
  relances: b => { const { d, r } = b.dataset, L = relancesPar().filter(q => r ? q[0] <= AUJ : q[0] === d).flatMap(q => q[1]); feuille(`${fTete(r ? "À suivre maintenant" : maj1(long(d)))}<div class="f-corps">${L.map(ligneR).join("")}</div>`, { nom: "Relances" }); REFAIRE = () => ACT.relances({ dataset: { d, r } }); },
  foV: b => { S.fo.v = b.dataset.k; PAGES.at(-1).n = 40; garder(); PAGES.at(-1).redessine(); }, offPlus: () => { const p = PAGES.at(-1); p.n += 80; p.redessine(); },
  offSt: b => { const { id, k } = b.dataset, o = OK_.get(id), av = photo(), avant = stO(o); S.of[id] = avant === k ? "" : k; garder(); redessine(); ouvrirOffre(id); dire(avant === k ? "Suivi retiré" : { garde: "Offre gardée", candidate: "Candidature notée", ecarte: "Offre écartée" }[k], av); },
  trierNeuves: () => { fermer(); pile(); }, trieRev: () => { const p = PAGES.at(-1), i = p.ordre?.pop(); if (i == null) return; delete p.T[i]; delete S.of[p.A[i].id]; garder(); p.redessine(); barre(); }, finTri: b => { const fo = { t: S.fo.t, v: b.dataset.v, c: "", m: "", l: "", q: "" }; if (pc) { S.fo = fo; garder(); return ACT.lieu({ dataset: { k: "offres" } }); } const d = PAGES.at(-2)?.getAttribute("aria-label") === "Offres"; retour(); S.fo = fo; garder(); if (d) { const p = PAGES.at(-1); $("[data-f]", p).value = ""; p.redessine(); } else pageOffres(); }, foZero: () => { S.fo = { t: S.fo.t, v: S.fo.v, c: "", m: "", l: "", q: "" }; garder(); const p = PAGES.at(-1); $("[data-f]", p).value = ""; p.redessine(); }, trie: b => trier(b.dataset.k, +b.dataset.i, +b.dataset.v),
  bilan: b => { B1 = { id: b.dataset.id, j: 7 }; const e = ev(B1.id); feuille(`${fTete("Comment ça s’est passé ?")}<div class="f-corps"><p class="muet" style="padding:0 0 10px">${esc(e.t)}</p><textarea class="boite" id="bilan-t" rows="4" placeholder="Une phrase suffit" aria-label="Ton compte rendu"></textarea><p class="etiq">Me rappeler de relancer</p><div class="choix" role="group">${[[3, "3 jours"], [7, "1 semaine"], [14, "2 semaines"], [0, "Non"]].map(([k, n]) => `<button type="button" data-a="bilanJ" data-k="${k}" aria-pressed="${k === 7}">${n}</button>`).join("")}</div><button type="button" class="gros" data-a="bilanOk">Enregistrer</button></div>`, { nom: "Compte rendu", haute: doigt }); },
  bilanJ: b => { B1.j = +b.dataset.k; $$("[data-a=bilanJ]", F).forEach(x => x.setAttribute("aria-pressed", x === b)); },
  bilanOk: () => { const av = photo(), e = ev(B1.id), t = $("#bilan-t").value.trim(); (e.b ||= {})[[AUJ, plus(AUJ, -1)].find(d => occ(d, 1).includes(e)) || e.d] = t; let d = null; if (B1.j) { d = plus(AUJ, B1.j); if (!J(d).getDay()) d = plus(d, 1); S.ev.push({ id: nouvelId("e"), t: "Relancer : " + e.t, d, h1: 600, h2: 615, c: "Networking", l: "", n: t, r: 0 }); } fermer(); maj(); dire(d ? `Relance notée ${long(d)}` : "Enregistré", av); }
});
Object.assign(CH, { foC: i => { S.fo.c = i.value; ACT.foV({ dataset: { k: S.fo.v } }); }, foL: i => { S.fo.l = i.value; ACT.foV({ dataset: { k: S.fo.v } }); } });
racine.addEventListener("input", e => { const f = e.target.dataset?.f, p = PAGES.at(-1); if (f === "marche") { const av = !!MQ.trim(); MQ = e.target.value; MTT = 0; if (av !== !!MQ.trim()) RENDU.marche(); else peindreM(); return; } if (!f || !p?.f && f !== "offres") return; if (f === "offres") { S.fo.q = e.target.value; p.n = 40; } else { p.f.q = e.target.value; p.f.n = 60; } p.redessine(); });

/* ---------- les vues d'avant, dans une page : les trois premières n'ont pas de nouvel écran, les autres gardent leurs fonctions rares ---------- */
const AVANT = [["univers", "Univers", "Tes projets reliés, en 3D"], ["agent", "Agent", "Tes projets et tes cours, en questions"], ["cours", "Cours", "Documents, examens et notes de chaque cours"], ["marche", "Marché", "Tableau à colonnes, pages à toi"], ["reseau", "Réseau", ""], ["documents", "Documents", ""], ["bot", "Offres", ""], ["calendrier", "Calendrier", ""], ["patrimoine", "Patrimoine", ""], ["bibliotheque", "Bibliothèque", ""], ["reglages", "Réglages", "Décor 3D, ordre des vues, installation"]];
const dialogue = () => !!document.querySelector("dialog[open]"); // une fenêtre d'avant est ouverte : le clavier est pour elle
addEventListener("keydown", e => { if (e.key === "Escape" && PAGES.at(-1)?.ancien && !dialogue() && document.querySelector("#fiche.ouverte")) { e.stopImmediatePropagation(); fermerFiche(); } }, true);
const vueLa = id => !PONT_GEN.masquees().includes(id), icoV = id => svgVue(id).replace("<svg", '<svg class="p"'); // masquée dans les réglages d'avant : elle ne s'affiche que là-bas
const pageAncienne = id => {
  const p = pousser(nomRetour(), `<div class="ancien"><slot name="ancien"></slot></div>`, "", "Autre vue"); p.ancien = 1; p.redessine = () => {};
  p.parti = () => { NEUF.finAncien(); if (pc && place[0] === "@") { place = ong; barre(); } }; NEUF.ancien(id); return p;
};
AVANT.forEach(([k]) => { PAGE["@" + k] = () => pageAncienne(k); });
/* ---------- la recherche trouve aussi les écrans et les réglages, et on y revient en quittant la page qu'elle a ouverte ---------- */
const LIEUX = [["accueil", "Accueil", "aujourd'hui"], ["cal", "Calendrier", "agenda semaine jour mois"], ["marche", "Marché", "bourse cours actions taux devises"], ["briefs", "Briefs", "articles presse matin"], ["reseau", "Réseau", "networking contacts relances messages"], ["contacts", "Annuaire", "contacts personnes"], ["offres", "Offres", "emploi stage candidatures"], ["patrimoine", "Patrimoine", "comptes argent"], ["documents", "Documents", "fichiers pdf"], ["sites", "Mes sites", "liens adresses"], ...AVANT.slice(0, 3).filter(([k]) => vueLa(k)).map(([k, n]) => ["@" + k, n, k === "univers" ? "projets 3d" : k === "agent" ? "questions" : "examens notes"]), ["reglages", "Réglages", "options"],
  // un réglage : son nom, ce qu'on peut taper pour le trouver, et sa ligne dans l'écran
  ["", "Thème", "jour nuit sombre clair apparence", "[data-a=theme]"], ["", "Langue", "français anglais italien chinois english", "[data-c=rgL]"], ["", "Quatrième onglet", "barre du bas", "[data-c=rgB]"], ["", "Blocs de marché", "accueil", "[data-a=blocs]"], ["", "Se verrouille après", "verrouillage sécurité minutes", "[data-c=rgV]"], ["", "Verrouiller maintenant", "sécurité", "[data-a=verrouille]"], ["", "Remplacer le jeton", "github expiré connexion sécurité", "[data-a=jeton]"], ["", "Changer de dépôt ou de code", "github connexion sécurité mot de passe", "[data-k=f-depot]"], ["", "Connecter mon dépôt", "github connexion jeton", "[data-a=connecter]"], ["", "Mon profil", "prénom école emploi du temps skema", "[data-a=profil]"], ["", "Semaine en blocs ou en liste", "calendrier", "[data-c=rgS]"], ["", "Catégories affichées", "calendrier masquer", "[data-a=calPlus]"], ["", "Actualiser le marché", "robot cours", "[data-a=robotM]"], ["", "Lancer le robot des offres", "", "[data-a=robotO]"], ["", "Tout relire", "actualiser données", "[data-a=relireTout]"], ["", "Télécharger une copie", "sauvegarde exporter données", "[data-a=copieD]"], ["", "Vues d’avant", "ancienne version", "[data-a=ancienne]"]];
const ecransR = (q, bloc) => {
  const m = sans(q).split(/[\s’']+/).filter(x => x.length > 1), z = x => " " + sans(x).replace(/[’']/g, " "), rang = L => m.every(x => z(L[1]).includes(" " + x)) ? 0 : m.every(x => z(L[1] + " " + L[2]).includes(" " + x)) ? 1 : 2, la = L => L[0] || (exemple() ? !/jeton|depot|profil|relire|copieD|rgV|verrouille/.test(L[3]) : !/connecter/.test(L[3])) && !(pc && /rgB/.test(L[3]));
  const A = m.length ? LIEUX.map((L, i) => [rang(L), i, L]).filter(([r, , L]) => r < 2 && la(L)).sort((a, b) => a[0] - b[0] || a[1] - b[1]) : [], ic = k => k[0] === "@" ? icoV(k.slice(1)) : P(k === "contacts" ? "contact" : COTE.find(c => c[0] === (k || "reglages"))[2]);
  return bloc("Écrans et réglages", A.slice(0, 6).map(([, i, L]) => `<button type="button" class="l" data-a="ecranR" data-k="${i}">${ic(L[0])}<span><b>${L[1]}</b>${L[0] ? "" : "<small>Réglages</small>"}</span>${chev}</button>`));
};
const motsEntiers = (q, L) => { const m = sans(q).split(/\s+/).filter(Boolean), r = x => { const z = ` ${sans(x.n)} `; return m.every(w => z.includes(` ${w} `)) ? 0 : 1; }; return [...L].sort((a, b) => r(a) - r(b)); }; // « cac » : le CAC 40 avant le cacao
let RECH = null;
racine.addEventListener("click", e => {
  if (!e.target.closest?.("#trouves [data-a]")) return; const q = RECH = { q: $("#rech").value, k: Q, y: $("#trouves").scrollTop, tout: RV, n: PAGES.length };
  setTimeout(() => { // une page s'est ouverte : en la quittant, la recherche revient comme on l'avait laissée
    const p = PAGES[q.n]; if (!p || pc && p.classList.contains("racine")) return; const f = p.parti;
    p.parti = () => { f?.(); if (p.source && RECH === q) setTimeout(() => { if (F.classList.contains("la") || PAGES.length > q.n || clos()) return; ACT.chercher({ dataset: { k: q.k } }); $("#rech").value = q.q; RV = q.tout; REFAIRE(); $("#trouves").scrollTop = q.y; if (doigt) $("#rech").blur(); }, 0); };
  }, 0);
}, true);
ACT.ecranR = b => {
  const [k, , , s] = LIEUX[+b.dataset.k]; if (k) return ACT.page({ dataset: { k } }); ACT.page({ dataset: { k: "reglages" } });
  const r = $(s, PAGES.at(-1))?.closest(".rgl,.rgl-b"); if (!r) return; r.scrollIntoView({ block: "center" }); r.classList.add("vise-r"); setTimeout(() => r.classList.remove("vise-r"), 1800);
};
COTE.splice(-1, 0, ...AVANT.slice(0, 3).filter(([k]) => vueLa(k)).map(([k, n]) => ["@" + k, n, icoV(k)])); // sur ordinateur, dans le menu
ACT.ancienne = b => pageAncienne(b.dataset.k);
