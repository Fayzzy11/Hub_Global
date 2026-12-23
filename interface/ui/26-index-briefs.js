/* ---------- préparer les briefs : titres, pages, rubriques et couverture de chacun, tirés de son PDF ----------
   Un PDF à la fois, du plus récent au plus ancien, quand l'app est ouverte et que tu ne touches à rien. Ce qui est fait est
   rangé par petits lots dans data/briefs-articles.json et n'est jamais refait, sauf si le PDF a été remplacé. */
const LOT_B = 6, COUV_B = 48, DEBUTS_B = 120, ARRET_B = { arret: 1 };
const aPreparer = () => GH.pret ? BRIEFS.filter(b => b.f && !BRIEFS_APP.rates.has(b.f) && (BRIEFS_APP.perimes.has(b.f) || !BRIEFS_APP.index(b.f))) : [];
const aRangerB = () => Object.keys(BRIEFS_APP.frais).length + Object.keys(BRIEFS_APP.textes).length; // préparés, mais l'enregistrement n'est pas passé
const resteB = () => { const n = aPreparer().length; return n ? `Encore ${pl(n, "brief")} à préparer pour chercher article par article.` : ""; };
const nbB = () => NART && !aPreparer().length ? [nbf(NART), NART > 1 ? "articles" : "article"] : [String(BRIEFS.length), BRIEFS.length > 1 ? "briefs" : "brief"]; // le nombre d'articles, seulement s'il est complet
const dormirB = ms => new Promise(ok => setTimeout(ok, ms));
const libreB = () => new Promise(ok => window.requestIdleCallback ? requestIdleCallback(ok, { timeout: 600 }) : setTimeout(ok, 40));
const interditB = () => FIN.signal.aborted || document.hidden || clos() || !!LJ || navigator.onLine === false;
const tranquilleB = async () => { for (;;) { if (interditB()) throw ARRET_B; if (Date.now() - VERROU.derniere > 2500 && !F.classList.contains("la")) return libreB(); await dormirB(500); } };

const couperB = (s, n) => s.length <= n ? s : s.slice(0, n).replace(/\s+\S*$/, "");
const articlesDe = X => { // [page, rubrique, titre, premiers mots], dans l'ordre des titres de rendreFlux
  const A = []; X.forEach((E, p) => E.forEach((e, i) => { if (e.k === "h") A.push([p, E[i - 1]?.k === "r" ? couperB(net(E[i - 1].s), 60) : "", couperB(net(e.s).trim(), 220), ""]); else if (A.length && !A.at(-1)[3] && (e.k === "p" || e.k === "b") && net(e.s).trim().length > 14) A.at(-1)[3] = couperB(net(e.s).trim(), 80); })); return A;
};
const premierePage = async doc => { // une petite image, assez nette pour reconnaître la page
  const pg = await doc.getPage(1), v = pg.getViewport({ scale: 1 }), vv = pg.getViewport({ scale: 200 / v.width }), c = document.createElement("canvas"); c.width = 200; c.height = Math.min(320, Math.round(vv.height)); const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height);
  await pg.render({ canvasContext: x, viewport: vv }).promise; let u = ""; for (const q of [.6, .5, .4, .3, .2]) { u = c.toDataURL("image/jpeg", q); if (u.length < 7000) break; } c.width = c.height = 0; return u.length < 12000 ? u : "";
};
/* Un brief : lit son PDF et range le résultat dans BRIEFS_APP.frais. o.vif : tu attends, on ne souffle pas ; o.neuf : le PDF vient de changer */
const indexerB = async (b, o = {}) => {
  const souffle = o.vif ? null : tranquilleB, lib = await pdfLib().catch(() => { throw { status: 0 }; }), avant = BRIEFS_APP.index(b.f), t = o.buf || await BRIEFS_APP.pdf(b.f, false, !!avant), s = await BRIEFS_APP.empreinte(t), neuf = o.neuf || (!!avant?.s && avant.s !== s);
  const doc = await ouvreDoc(lib, t).catch(e => { throw /worker/i.test(e?.message) ? { status: 0 } : { s, name: e?.name }; }); // le lecteur n'a pas pu démarrer : ce n'est pas la faute du PDF
  try {
    const P1 = await pagesFlux(doc, lib, souffle); await souffle?.(); const X = fluxDoc(P1, MOTS_B), A = articlesDe(X); await souffle?.(); const couv = await premierePage(doc).catch(() => "");
    let T = neuf ? "" : texteB(b); if (!T) { T = P1.slice(0, 80).map(p => p.t + "\n\n").join("").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim(); if (T) BRIEFS_APP.textes[b.f] = { date: b.d, texte: T }; } // le même texte que texteDuPdf()
    const O = placerB(A, T, P1.map(p => lettresB(p.t).length)), mots = X.flat().reduce((n, e) => n + (e.s || e.L?.flat().join(" ") || "").split(/\s+/).length, 0);
    BRIEFS_APP.frais[b.f] = { s, np: doc.numPages, m: REGLES.minutes(P1[0]?.t) || REGLES.minutes(T) || Math.max(1, Math.round(mots / 230)), nt: T.length, couv, art: A.map((a, i) => [...a, O[i]]) }; BRIEFS_APP.perimes.delete(b.f);
  } finally { doc.destroy(); }
};
/* Enregistrer : le texte d'abord (l'index s'y réfère), puis l'index */
const rangerIndex = async () => {
  const T = BRIEFS_APP.textes, d = D["briefs-articles"]; if (Object.keys(T).length) {
    BRIEFS_APP.textes = {}; try { await enregistrerTextes(T); } catch (e) { BRIEFS_APP.textes = { ...T, ...BRIEFS_APP.textes }; throw e; }
    textesLus(); // la recherche regarde tout de suite dans ces textes
    let bouge = 0; for (const r of tab(D["morning-brief"]?.briefs)) { const t = r?.fichier_pdf && T[cheminPdf(r)]; if (!t) continue; const av = JSON.stringify(r); enrichirBrief(r, t.texte); if (JSON.stringify(r) !== av) bouge = 1; } if (bouge) sauver("morning-brief");
  }
  const N = BRIEFS_APP.frais; if (!d || !Object.keys(N).length) return; BRIEFS_APP.frais = {}; Object.assign(d.briefs ??= {}, N);
  const L = BRIEFS_APP.liste().filter(b => b.fichier_pdf).sort((a, b) => b.date.localeCompare(a.date)).map(cheminPdf); if (L.length && !M["morning-brief"]?.erreur) for (const k of Object.keys(d.briefs)) { const i = L.indexOf(k); if (i < 0) delete d.briefs[k]; else { if (i >= COUV_B) d.briefs[k].couv = ""; if (i >= DEBUTS_B) tab(d.briefs[k].art).forEach(a => { a[3] = ""; }); } } // le fichier est lu à chaque ouverture, il doit rester petit : les plus vieux briefs ne gardent que leurs titres, et la date en guise de couverture
  sauver("briefs-articles");
};
/* ce qui est à l'écran suit, sans rien redessiner d'autre */
const rafraichirBrief = b => {
  const r = tab(D["morning-brief"]?.briefs).find(r => r?.fichier_pdf && cheminPdf(r) === b.f); if (r) Object.assign(b, BRIEFS_APP.fiche(r)); poserArt();
  const p = PAGES.find(p => $("#br-l", p)), z = p && $(`.cou[data-k="${CSS.escape(b.id)}"]`, p), une = b === BRIEFS[0]; if (z) z.outerHTML = couv1(b); if (p && une && $(".une-g", p)) $(".une-g", p).outerHTML = uneG(); if (p && $("#br-prep", p)) $("#br-prep", p).textContent = resteB(); else if (p) p.redessine();
  const u = une && $("#v-accueil .une-du"); if (u) u.outerHTML = bandeBrief();
};
const preparerBriefs = async () => {
  if (BRIEFS_APP.en || interditB() || M["briefs-articles"]?.erreur || Date.now() < BRIEFS_APP.pause || (!aPreparer().length && !aRangerB())) return; BRIEFS_APP.en = true; let n = 0;
  try {
    await tranquilleB(); if (!await lireTextes()) throw { status: 0 };
    for (let b; (b = aPreparer()[0]);) {
      try { await tranquilleB(); await indexerB(b); }
      catch (e) { if (e.arret || [0, 401, 403, 429].includes(e.status) || e.status >= 500) throw e; if (e.status === 404) BRIEFS_APP.rates.add(b.f); else BRIEFS_APP.frais[b.f] = { e: 1, s: e.s, art: [] }; BRIEFS_APP.perimes.delete(b.f); } // absent : on réessaiera un autre jour ; illisible : on ne le rouvre plus pour rien
      if (FIN.signal.aborted) break; rafraichirBrief(b); if (++n % LOT_B === 0) await rangerIndex();
    }
  } catch (e) { if (!e.arret) BRIEFS_APP.pause = Date.now() + 3e5; } // pas de réseau : dans cinq minutes
  finally { await rangerIndex().catch(() => { BRIEFS_APP.pause = Date.now() + 3e5; }); BRIEFS_APP.en = false; }
};
setInterval(preparerBriefs, 4000);
/* À l'ouverture d'un brief : si son PDF a été remplacé depuis, son index est à refaire */
const verifierIndex = async b => { const x = BRIEFS_APP.index(b.f), g = BRIEFS_APP.tampons.get(b.f); if (x?.s && g && g.s !== x.s) BRIEFS_APP.perimes.add(b.f); };

/* ---------- ajouter un brief : le PDF part dans documents/briefs/<date>.pdf, comme dans la Bibliothèque d'avant ---------- */
let AJB = null;
const dejaB = d => BRIEFS_APP.liste().find(b => b.date.slice(0, 10) === d), cheminB = d => `documents/briefs/${d}.pdf`;
const feuilleB = () => {
  AJB.L.forEach(x => { x.dit = x.la === x.d || dejaB(x.d) ? x.d : ""; }); // ce que la feuille annonce : on ne remplace rien d'autre
  const L = AJB.L, D1 = L.map(x => x.d), double = new Set(D1).size < D1.length;
  feuille(`${fTete(L.length > 1 ? `Ajouter ${L.length} briefs` : "Ajouter un brief")}<div class="f-corps">${L.map((x, i) => `<div class="aj-b"><b>${esc(x.f.name)}</b><label class="pa compris"><span>${maj1(long(x.d))}</span><input type="date" data-c="briefD" data-k="${i}" value="${x.d}" aria-label="Date du brief"></label>${x.err ? `<p class="souci">${esc(x.err)}</p>` : x.la === x.d ? `<p class="souci">Un PDF est déjà rangé à cette date dans ton dépôt. Il sera remplacé si tu continues.</p>` : dejaB(x.d) ? `<p class="muet">Il remplacera le brief déjà rangé à cette date.</p>` : ""}</div>`).join("")}${double ? '<p class="souci">Deux fichiers ont la même date. Change l’une des deux.</p>' : ""}<button type="button" class="gros" data-a="briefOk" ${double ? "disabled" : ""}>${L.some(x => x.err) ? "Réessayer" : "Ajouter"}</button><p class="muet" id="aj-b-etat" role="status"></p></div>`, { nom: "Ajouter un brief" });
};
const rangerBrief = async x => {
  const chemin = await televerser(new File([x.f], `${x.d}.pdf`, { type: "application/pdf" }), "documents/briefs"), B = D["morning-brief"].briefs ??= []; let r = dejaB(x.d);
  if (r) { const o = { resume: "" }, t = TXT.donnees?.textes?.[r.fichier_pdf ? cheminPdf(r) : ""]?.texte; if (t) enrichirBrief(o, t); if (r.resume === o.resume) r.resume = ""; r.fichier_pdf = chemin; } // un résumé tiré de l'ancien PDF ne vaut plus ; un résumé écrit à la main reste
  else B.push(r = { id: uid("b-"), titre: `Morning brief du ${fDate(x.d)}`, date: x.d, tags: [], tickers: [], themes: [], resume: "", fichier_pdf: chemin, texte_indexe: "" });
  invaliderArbre(); BRIEFS_APP.tampons.delete(chemin); BRIEFS_APP.rates.delete(chemin); BRIEFS_APP.perimes.add(chemin); await sauver("morning-brief"); return r;
};
Object.assign(CH, {
  briefAj: i => {
    const L = [...i.files].filter(f => ext(f.name) === "pdf"); i.value = ""; if (!GH.pret) return dire("Ici, c’est un exemple. Connecte ton dépôt privé pour ajouter tes briefs."); if (!L.length) return dire("Choisis un fichier PDF.");
    AJB = { L: L.map(f => ({ f, d: dateDansNom(f.name) || (L.length > 1 ? iso(new Date(f.lastModified || Date.now())) : AUJ) })) }; touche = null; dansF = false; feuilleB();
  },
  briefD: i => { if (!AJB || AJB.en) return; if (i.value) AJB.L[+i.dataset.k].d = i.value; dansF = true; feuilleB(); }
});
ACT.briefOk = async b => {
  const A = AJB; if (!A || A.en) return; A.en = 1; b.disabled = true; const dit = t => { const z = $("#aj-b-etat"); if (z) z.textContent = t; }, tous = A.L.length, faits = [];
  if (navigator.onLine !== false) { // la liste d'ici peut être vieille : un brief ajouté entre-temps ne doit pas disparaître sans prévenir
    dit("Un instant…"); await chargerJeu("morning-brief"); const T = await lireArbre(GH.cfg.branche || "main").catch(() => []), P1 = new Set(T.map(t => t.path)), N = A.L.filter(x => x.dit !== x.d && (dejaB(x.d) || P1.has(cheminB(x.d)))); N.forEach(x => { x.la = x.d; });
    if (N.length) { A.en = 0; if ($("#aj-b-etat")) { dansF = true; feuilleB(); } else { AJB = null; dire("Ce brief n’est pas parti : un PDF est déjà rangé à cette date."); } return; }
  }
  await lireTextes();
  for (const [i, x] of [...A.L].entries()) {
    dit(tous > 1 ? `Envoi ${i + 1} sur ${tous}…` : "Envoi du PDF…");
    try { const r = await rangerBrief(x); faits.push(x); A.L.splice(A.L.indexOf(x), 1); if (tous === 1) { dit("Lecture des articles…"); try { await indexerB(BRIEFS_APP.fiche(r), { buf: await x.f.arrayBuffer(), vif: 1, neuf: 1 }); await rangerIndex(); } catch {} } } // le brief est rangé : si sa lecture échoue, elle reprendra plus tard
    catch (e) { x.err = e.status === 0 ? "Pas de connexion : ce brief n’est pas parti." : `Pas parti : ${e.message}`; }
  }
  A.en = 0; const la = $("#aj-b-etat"); if (A.L.length) { if (faits.length) NEUF.enAttente = true; if (la) { dansF = true; feuilleB(); } else NEUF.ui.dire(A.L[0].err); return; }
  AJB = null; if (la) fermer(); NEUF.relire(); NEUF.ui.dire(faits.length > 1 ? `${faits.length} briefs ajoutés` : `Brief du ${jm(faits[0].d)} ajouté`);
};
