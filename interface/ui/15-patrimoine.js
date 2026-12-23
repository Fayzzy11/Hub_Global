/* ---------- patrimoine : le coffre chiffré de app.js, lu par PATRI (pont/70-patrimoine.js) à chaque dessin ---------- */
const eur = (x, d = 0, s = "") => S.mm ? "••••" : `${x < 0 && Math.abs(x) >= .5 / 10 ** d ? "−" : s && x > 0 ? "+" : ""}${prixf(Math.abs(x), d)} €`;
const SIGNE_D = { EUR: "€", USD: "$", GBP: "£", JPY: "¥" }, NOM_D = { EUR: "Euro", USD: "Dollar", GBP: "Livre", CHF: "Franc suisse", JPY: "Yen" };
const argent = (x, dv = "EUR", d = 2, s = "") => eur(x, d, s).replace("€", SIGNE_D[dv] || esc(dv));
const partsB = (A, nom) => { const T = A.reduce((s, a) => s + Math.max(0, a[1]), 0), q = a => a[1] > 0 ? `${Math.round(a[1] / T * 100)} %` : ""; return `<div class="parts" role="img" aria-label="${esc(nom)} : ${A.filter(q).map(a => `${esc(a[0])} ${q(a)}`).join(", ")}">${A.filter(q).map(a => `<i style="flex:${a[1].toFixed(2)};background:${a[2]}"></i>`).join("")}</div>${A.map(a => `<div class="reg pr"><i style="background:${a[2]}"></i><span>${esc(a[0])}</span><b>${eur(a[1])}</b><em>${q(a)}</em></div>`).join("")}`; };
const COUL5 = ["var(--c-cours)", "var(--c-reseau)", "var(--orange)", "var(--c-perso)", "var(--c-autre)"];
const enParts = (L, nom = k => k) => (L.length > 5 ? [...L.slice(0, 4), ["Autres", L.slice(4).reduce((s, q) => s + q[1], 0)]] : L).map(([k, x], i) => [nom(k), x, COUL5[i]]);
/* La courbe : un point par jour où un solde a changé, à sa vraie date, sur six mois au plus */
const courbeP = (H, net) => {
  const L = pc ? 620 : 362, haut = pc ? 220 : 150, j0 = J(H[0].d), n = Math.max(1, ecart(H[0].d, AUJ)), y = trace(H.map(h => h.x), L, haut - 24, 10), p = H.map((h, i) => [ecart(H[0].d, h.d) / n * L, y[i][1]]), T = [];
  if (n >= 75) for (let i = 0; i < 7; i++) { const d = iso(new Date(j0.getFullYear(), j0.getMonth() + i, 1)); if (d >= H[0].d && d <= AUJ) T.push([ecart(H[0].d, d) / n * L, MC[+d.slice(5, 7) - 1]]); }
  else T.push([0, jm(H[0].d)], [L, "aujourd’hui"]);
  return `<svg class="cp" viewBox="0 0 ${L} ${haut}" role="img" aria-label="Patrimoine depuis le ${jm(H[0].d)}${S.mm ? "" : `, de ${prixf(H[0].x, 0)} à ${prixf(net, 0)} euros`}"><path d="${chemin(p)}L${L} ${haut - 24}L0 ${haut - 24}Z" fill="var(--bleu-doux)"/><path d="${chemin(p)}" fill="none" stroke="var(--bleu)" stroke-width="3" stroke-linejoin="round"/><circle cx="${L - 6}" cy="${p.at(-1)[1].toFixed(1)}" r="6" fill="var(--bleu)" stroke="var(--fond)" stroke-width="2"/>${T.map(([x, t]) => `<text x="${x.toFixed(1)}" y="${haut - 4}" text-anchor="${x < 16 ? "start" : x > L - 16 ? "end" : "middle"}">${t}</text>`).join("")}</svg>`;
};
const moisBarres = m => { const mx = Math.max(m.R, m.D) || 1; return `<div class="rd"><span>Entrées</span><i>${m.R ? `<u style="width:${m.R / mx * 100}%"></u>` : ""}</i><b>${eur(m.R)}</b><span>Dépenses</span><i>${m.D ? `<u class="bas" style="width:${m.D / mx * 100}%"></u>` : ""}</i><b>${eur(m.D)}</b></div>`; };
const ligneOp = o => `<button type="button" class="l op" data-a="patOp" data-k="${esc(o.id)}"><span class="jd">${JOURS[J(o.d).getDay()].slice(0, 3)}.<b class="large">${num(o.d).replace(/\D/g, "")}</b></span><span><b>${esc(o.n)}</b><small>${esc(o.c)}</small></span><b class="${o.m > 0 ? "plus-v" : ""}">${argent(o.m, o.dv, 2, "+")}</b></button>`;
const nomMois = k => `${maj1(MOIS[+k.slice(5) - 1])}${k.slice(0, 4) === AUJ.slice(0, 4) ? "" : " " + k.slice(0, 4)}`;
const motPl = m => m.place ? "placés" : "hors budget";
const lesParts = p => p.q == null ? "" : `, ${p.q.toLocaleString("fr-FR", { maximumFractionDigits: 4 })} part${Math.abs(p.q) >= 2 ? "s" : ""}`;
const bImport = (t, c = "") => `<label class="gros ${c}">${P("envoi")}${t}<input type="file" accept=".csv,.ofx,.qfx,.txt" multiple data-c="releve"></label>`;
const bPat = (a, t, c = "vide", k = "") => `<button type="button" class="gros ${c}" data-a="${a}" ${k ? `data-k="${esc(k)}"` : ""}>${t}</button>`;
const lPat = (a, t) => `<button type="button" class="lien plein" data-a="${a}">${t}${P("droite")}</button>`;
const PATV = [["synthese", "Synthèse"], ["budget", "Budget"], ["comptes", "Comptes"], ["places", "Placements"]];
const VUEP = {
  synthese: () => {
    const d = PATRI.synthese(), m = PATRI.mois(PATRI.moisDe(0)), r = m.R - m.D - m.pl, bouge = d.h.length > 1 && Math.max(...d.h.map(h => h.x)) - Math.min(...d.h.map(h => h.x)) >= 1, e = d.evo;
    return `<div class="p-g"><section><p class="gros-n large">${eur(d.net)}</p>${e ? `<p class="${Math.round(e.x) ? cls(e.x) : ""}" style="font-weight:700">${Math.round(e.x) ? eur(e.x, 0, "+") : "Stable"} ${e.n >= 28 && e.n <= 33 ? "en 30 jours" : `depuis le ${jm(e.d)}`}</p>` : ""}${d.sans.length ? `<p class="alerte">Sans taux de change pour ${esc(d.sans.join(", "))} : ces comptes ne sont pas comptés.</p>` : ""}${bouge ? courbeP(d.h, d.net) : `<p class="muet">Ta courbe se dessine ici dès qu’un solde change.</p>`}</section>
    <section><h2 class="h2">Où il est</h2>${d.par.length > 1 ? partsB(d.par, "Répartition") : d.C.map(c => `<button type="button" class="reg pr" data-a="patCpt" data-k="${esc(c.id)}"><i style="background:${PATRI.TYPES[c.t][1]}"></i><span>${esc(c.n)}</span><b>${c.s == null ? "solde ?" : argent(c.s, c.dv, 0)}</b></button>`).join("")}${d.C.length === 1 ? bPat("patCptN", "Ajouter un autre compte", "vide pat-suite") : ""}</section>
    ${d.ops ? `<section><h2 class="h2">${nomMois(m.m)}</h2>${m.R || m.D || m.pl ? `${moisBarres(m)}<button type="button" class="l" data-a="patV" data-k="budget"><span><b>${r >= 0 ? `Il te reste ${eur(r)}` : m.R ? `${eur(-r)} de plus que tes entrées` : "Aucune entrée pour l’instant"}</b>${m.pl > 0 ? `<small>${eur(m.pl)} déjà ${motPl(m)}</small>` : ""}</span>${chev}</button>` : `<p class="muet">Aucune opération ce mois-ci.</p>${bImport("Importer un relevé", "vide")}`}</section>` : `<section><h2 class="h2">Ton budget</h2><p class="muet">Il se calcule avec le relevé de ton compte courant : entrées, dépenses, abonnements.</p>${bImport("Importer un relevé")}${lPat("patAide", "Où trouver mes relevés")}</section>`}
    <section>${d.but ? `<div class="tete2"><h2 class="h2">Objectif ${eur(d.but)}</h2><button type="button" class="lien" data-a="patBut">Changer</button></div><div class="obj"><i style="width:${borne(d.net / d.but * 100, 0, 100)}%"></i></div><p class="muet">${d.net >= d.but ? "Atteint" : `${Math.max(0, Math.floor(d.net / d.but * 100))} %, encore ${eur(d.but - d.net)}`}</p>` : `<h2 class="h2">Objectif</h2><p class="muet">Un montant à atteindre, et une barre qui dit où tu en es.</p>${bPat("patBut", "Fixer un objectif")}`}</section></div>`;
  },
  budget: () => {
    const i = S.pm || 0, m = PATRI.mois(PATRI.moisDe(i)), mx = Math.max(1, ...m.C.map(q => Math.max(q[1], q[2]))), FX = PATRI.fixes(), T = FX.reduce((s, f) => s + f.x, 0), r = m.R - m.D - m.pl;
    return `<div class="p-m"><button type="button" class="ic" data-a="patM" data-k="1" aria-label="Mois d’avant" ${m.prem && m.m > m.prem ? "" : "disabled"}>${P("gauche")}</button><b class="large">${nomMois(m.m)}</b><button type="button" class="ic" data-a="patM" data-k="-1" aria-label="Mois d’après" ${i ? "" : "disabled"}>${P("droite")}</button></div>${m.decale ? `<p class="muet pat-du">Du ${jm(m.du)} au ${jm(m.au)}</p>` : ""}
    ${!m.prem ? `<div class="p-g"><section><h2 class="h2">Pas encore d’opération</h2><p class="muet">Importe un relevé de ton compte courant : tout se range par catégorie.</p>${bImport("Importer un relevé")}${bPat("patOpN", "En taper une à la main", "vide pat-suite")}${lPat("patAide", "Où trouver mes relevés")}</section></div>` : `<div class="p-g"><section>${moisBarres(m)}<p class="gros-n large">${eur(Math.abs(r))}</p><p class="muet" style="padding-top:0">${r >= 0 ? `reste${m.pl > 0 ? ` après ${eur(m.pl)} ${motPl(m)}` : ""}` : !m.R ? `${m.pl > 0 ? "dépensés ou placés" : "dépensés"}, aucune entrée pour l’instant` : `de plus que tes entrées${m.pl > 0 ? `, avec les ${eur(m.pl)} ${motPl(m)}` : ""}`}</p></section>
    <section><h2 class="h2">Dépenses</h2>${m.C.length ? `<div class="cat">${m.C.map(([c, x, pf]) => `<button type="button" data-a="patCat" data-k="${esc(c)}"><span>${esc(c)}</span><i>${x ? `<u class="${pf && x > pf ? "trop" : ""}" style="width:${(x / mx * 100).toFixed(1)}%"></u>` : ""}${pf ? `<s style="left:${(pf / mx * 100).toFixed(1)}%"></s>` : ""}</i><b>${eur(x)}${pf ? `<small class="${x > pf ? "urgent" : ""}">sur ${eur(pf)}</small>` : ""}</b></button>`).join("")}</div>${m.C.some(q => q[2]) ? "" : `<p class="muet">Touche une catégorie pour voir ses opérations ou lui fixer un plafond.</p>`}` : `<p class="muet">Aucune dépense ce mois-ci.</p>`}</section>
    <section><h2 class="h2">Chaque mois${FX.length ? `, ${eur(T)}` : ""}</h2>${FX.length ? FX.map(f => `<div class="reg pr"><span>${esc(f.n)}</span><em>le ${f.j === 1 ? "1er" : f.j}</em><b>${eur(f.x, 2)}</b></div>`).join("") : `<p class="muet">Loyer, abonnements : ce qui revient s’affiche ici après trois mois de relevés.</p>`}</section>
    <section><h2 class="h2">Opérations</h2>${S.po && m.O.length > 6 ? `<label class="cher">${P("loupe")}<input type="search" id="pat-q" placeholder="Chercher" aria-label="Chercher une opération" value="${esc(S.pq || "")}" autocomplete="off"></label>` : ""}<div id="pat-ops">${listeOps(m)}</div>${bPat("patOpN", "Ajouter une opération", "vide pat-suite")}</section>
    <section>${lPat("patReg", "Régler le budget")}</section></div>`}`;
  },
  comptes: () => {
    const C = PATRI.comptes(), R1 = tab(PAT.d.regles);
    return `<div class="p-g"><section>${C.map(c => `<button type="button" class="cpt" data-a="patCpt" data-k="${esc(c.id)}" style="--c:${PATRI.TYPES[c.t][1]}"><span><b>${esc(c.n)}</b><small>${PATRI.TYPES[c.t][0]}${c.d ? `, au ${jm(c.d)}` : ""}${c.vieux ? '<br><i class="urgent">à mettre à jour</i>' : ""}</small></span><b class="large">${c.s == null ? "solde ?" : argent(c.s, c.dv)}</b></button>`).join("")}</section>
    <section>${bImport("Importer un relevé")}<p class="muet">CSV ou OFX de ta banque, ou relevé Interactive Brokers. Le Hub classe les opérations tout seul.</p>${bPat("patCptN", "Ajouter un compte")}${lPat("patAide", "Où trouver mes relevés")}</section>
    ${R1.length ? `<section><h2 class="h2">Rangé tout seul</h2>${R1.map((r, i) => `<div class="reg pr"><span>${esc(nomMarchand(r.mot))}</span><b>${esc(r.categorie)}</b><button type="button" class="ic" data-a="patRegle" data-k="${i}" aria-label="Ne plus ranger ${esc(r.mot)}">${P("croix")}</button></div>`).join("")}</section>` : ""}
    <section><h2 class="h2">Ton coffre</h2>${tab(PAT.copie?.anciens).length ? `<p class="alerte">Des ajouts faits ici attendent : un autre de tes codes les protège.</p>${bPat("patAncien", "Les retrouver", "")}` : ""}${PAT.etat === "demo" ? '<p class="muet">Avec ton dépôt connecté, tes comptes sont chiffrés avec un code à toi.</p>' : `<p class="muet">Chiffré avec ton code, qui n’est enregistré nulle part.</p>${lPat("patFerme", "Verrouiller")}${lPat("patCode", "Changer le code")}`}${lPat("patCopie", "Télécharger une copie")}</section></div>`;
  },
  places: () => {
    const p = PATRI.places(), mx = Math.max(1, p.L[0]?.e || 0);
    if (!p.L.length) return `<div class="p-g"><section><h2 class="h2">Pas encore de placement</h2><p class="muet">Ton relevé Interactive Brokers (CSV, en anglais) remplit cette page d’un coup. Sinon, ajoute tes lignes une par une.</p>${bImport("Importer un relevé")}${bPat("patPosN", "Ajouter une ligne", "vide pat-suite")}${lPat("patAide", "Où trouver mes relevés")}</section></div>`;
    return `<div class="p-g"><section><p class="gros-n large">${eur(p.T)}</p>${p.g != null ? `<p class="${cls(p.g)}" style="font-weight:700">${eur(p.g, 0, "+")} ${p.g >= 0 ? "de gain" : "de perte"}${p.pc != null ? `, ${p.pc >= 0 ? "+" : "−"}${prixf(Math.abs(p.pc), Math.abs(p.pc) < 10 ? 1 : 0)} %` : ""}</p>` : ""}${p.d ? `<p class="muet">Aux cours du ${jm(p.d)}</p>` : ""}${p.neufs.length ? bPat("patCours", `Passer ${p.neufs.length === p.L.length ? "tout" : pl(p.neufs.length, "ligne")} aux cours du ${jm(p.neufs.reduce((a, q) => q.neuf.date_cours > a ? q.neuf.date_cours : a, ""))}`) : ""}</section>
    <section><h2 class="h2">Tes lignes</h2><div class="cat pos">${p.L.map(q => `<button type="button" data-a="patPos" data-k="${esc(q.k)}"><span>${esc(q.n)}<small>${esc(q.s)}${lesParts(q)}</small></span><i>${q.e > 0 ? `<u style="width:${(q.e / mx * 100).toFixed(1)}%"></u>` : ""}</i><b>${eur(q.e)}</b></button>`).join("")}</div>${bPat("patPosN", "Ajouter une ligne", "vide pat-suite")}</section>
    ${p.ty.length > 1 ? `<section><h2 class="h2">Par type</h2>${partsB(enParts(p.ty), "Types")}</section>` : ""}<section><h2 class="h2">Par devise</h2>${partsB(enParts(p.dv, k => NOM_D[k] || k), "Devises")}</section></div>`;
  }
};
const listeOps = m => {
  const q = sans(S.po ? S.pq || "" : "").trim(), L = q ? m.O.filter(o => sans(`${o.n} ${o.l} ${o.c}`).includes(q)) : m.O;
  return L.slice(0, S.po ? 300 : 6).map(ligneOp).join("") + (!L.length ? `<p class="muet">${q ? "Rien à ce nom ce mois-ci." : "Aucune opération ce mois-ci."}</p>` : L.length > 6 && !S.po ? `<button type="button" class="gros vide" data-a="patO" style="margin-top:12px">Voir les ${L.length}</button>` : "");
};

/* ---------- les états du coffre ---------- */
const codeP = (id, t, neuf) => `<label class="ligne-c"><span>${t}</span><input type="password" id="${id}" autocomplete="${neuf ? "new" : "current"}-password" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="go" required></label>`;
const motHL = () => ({ jeton: "Jeton refusé", acces: "Accès refusé", github: "GitHub ne répond pas" })[PONT.synchro().q] || "Hors ligne"; // pourquoi le dépôt n'a pas été lu
const COFFRE = {
  chargement: () => `<p class="muet" role="status">Lecture de ton coffre…</p>`,
  erreur: () => `<h2 class="h2">Lecture impossible</h2><p>${PAT.erreur === "Pas de connexion" ? "Tu es hors ligne, et cet appareil n’a pas encore de copie de ton coffre." : esc(PAT.erreur)}</p>${bPat("patRelit", "Réessayer", "pat-suite")}`,
  absent: () => `<h2 class="h2">Crée ton coffre</h2><p>Tes comptes, ton budget et tes placements, chiffrés sur cet appareil avant d’aller dans ton dépôt privé. Sans ton code, personne ne peut les lire, même avec ton jeton GitHub.</p><p class="alerte"><span><b>Si tu l’oublies, les données sont perdues.</b> Il faudra réimporter tes relevés.</span></p>${PAT.clair ? "<p>Un fichier non chiffré a été trouvé : il sera chiffré avec ce code.</p>" : ""}<form data-f="creer">${codeP("pat-c1", "Code, 8 caractères au moins", 1)}${codeP("pat-c2", "Le même code, encore une fois", 1)}<p class="alerte" id="pat-err" role="alert"></p><button type="submit" class="gros">Créer le coffre</button></form>`,
  ferme: () => `<h2 class="h2">Tape ton code</h2><p>Ton coffre est chiffré. Le code reste sur cet appareil le temps de la session.</p>${PAT.horsLigne ? `<p class="alerte">${motHL()} : voici la dernière copie gardée ici.</p>` : ""}<form data-f="ouvrir">${codeP("pat-c1", "Code du patrimoine")}<p class="alerte" id="pat-err" role="alert"></p><button type="submit" class="gros">Ouvrir</button></form>`
};
const FORMP = {
  creer: () => { const a = $("#pat-c1").value; if (a.length < 8) return "8 caractères au moins."; if (a !== $("#pat-c2").value) return "Les deux codes sont différents."; patCreer(a); return ""; },
  ouvrir: async () => { const s = await patOuvrir($("#pat-c1").value); if (!s && tab(PAT.copie?.anciens).length) dire("Des ajouts faits ici attendent ton autre code. Va dans Comptes, tout en bas."); return s; },
  changer: () => { const a = $("#pat-n1").value; if (a.length < 8) return "8 caractères au moins."; if (a !== $("#pat-n2").value) return "Les deux codes sont différents."; return patNouveauCode(a).then(() => { fermer(); dire("Code changé, ton coffre est rechiffré"); return ""; }); },
  ancien: async () => { if (!await patRetrouver($("#pat-n1").value)) return "Ce code ne les ouvre pas."; fermer(); redessine(); dire("Tes ajouts ont retrouvé leur place"); return ""; }
};
racine.addEventListener("submit", async e => {
  const f = e.target, k = f.dataset.f; if (!FORMP[k]) return; e.preventDefault(); const b = $("[type=submit]", f), er = $("#pat-err", f), t = b.textContent; er.textContent = ""; b.disabled = true; b.textContent = "Un instant…"; await new Promise(r => setTimeout(r, 30));
  let s; try { s = await FORMP[k](); } catch (x) { s = x.message; } b.disabled = false; b.textContent = t;
  if (s) { er.textContent = s.replace(/'/g, "’"); const c = $("input", f); if (!doigt) c.focus(); c.select?.(); return; } $$("input", f).forEach(i => i.value = ""); if (k === "ouvrir" || k === "creer") PAGES.at(-1)?.redessine?.();
});
const peindreEtatP = () => { // rien à dire quand tout est enregistré
  const z = $("#pat-etat"); if (!z) return; const q = PAT.etat === "ouvert" && PAT.attente;
  z.innerHTML = PAT.etat === "demo" ? '<p class="ex">Exemple avec des chiffres inventés</p>' : PAT.etat === "ouvert" && PAT.autreCode ? '<p class="pat-et"><span class="sync souci">Code changé sur un autre appareil</span><button type="button" class="lien" data-a="patFerme">Taper le nouveau</button></p>' : q && PAT.erreur ? `<p class="pat-et"><span class="sync souci">${PAT.garde ? "Pas encore envoyé, gardé ici" : "Pas encore envoyé, garde l’app ouverte"}</span><button type="button" class="lien" data-a="patEnvoie">Réessayer</button></p>` : PAT.etat === "ouvert" && PAT.horsLigne ? `<p class="pat-et"><span class="sync">${motHL()}, dernière copie connue</span></p>` : "";
};
const pagePatrimoine = () => {
  const p = pousser(nomRetour(), `<div class="defile" id="p-pat"></div>`, "", "Patrimoine"); p.classList.add("racine"); p.pat = 1;
  p.redessine = () => {
    const z = $("#p-pat", p), y = z.scrollTop, la = ["ouvert", "demo"].includes(PAT.etat), vide = la && !tab(PAT.d.comptes).length;
    z.innerHTML = `<div class="tete2"><h1 class="titre large">Patrimoine</h1>${la && !vide ? `<button type="button" class="ic" data-a="patOeil" aria-pressed="${!!S.mm}" aria-label="Masquer les montants">${P(S.mm ? "oeilx" : "oeil")}</button>` : ""}</div><div id="pat-etat"></div>${!la ? `<div class="coffre">${(COFFRE[PAT.etat] || COFFRE.chargement)()}</div>` : vide ? `<div class="coffre"><h2 class="h2">Commence par un compte</h2><p>Un relevé de ta banque remplit tout d’un coup : le solde, les opérations, les catégories. Tu peux aussi taper un solde à la main.</p>${bImport("Importer un relevé")}${bPat("patCptN", "Ajouter un compte", "vide pat-suite")}${lPat("patAide", "Où trouver mes relevés")}</div>`
      : `<div class="choix" role="group" aria-label="Vue">${PATV.map(([k, n]) => `<button type="button" data-a="patV" data-k="${k}" aria-pressed="${S.pa === k}">${n}</button>`).join("")}</div>${VUEP[VUEP[S.pa] ? S.pa : "synthese"]()}`}`; z.scrollTop = y; peindreEtatP();
  };
  const lire = async force => { await patCharger(force); if (!p.isConnected) return; p.redessine(); if (pc && PAT.etat === "ferme" && PAGES.at(-1) === p) $("#pat-c1", p)?.focus(); };
  p.relit = () => { PAT.etat = "inconnu"; p.redessine(); lire(true); };
  p.redessine(); if (["inconnu", "erreur"].includes(PAT.etat)) lire(PAT.etat === "erreur"); else if (PAT.etat === "chargement") { const t = setInterval(() => { if (PAT.etat !== "chargement") { clearInterval(t); if (p.isConnected) p.redessine(); } }, 200); } else voirAilleurs();
};
const pageP = () => PAGES.at(-1)?.pat ? PAGES.at(-1) : null;
PATRI.change = reuni => { peindreEtat(); const p = pageP(); if (!p) return; reuni && !$("input:focus", p) ? p.redessine() : peindreEtatP(); };
PATRI.page = () => !!pageP() && ["ouvert", "demo"].includes(PAT.etat);
/* un autre appareil a pu écrire : on regarde en arrivant sur la page, une fois par minute au plus */
const voirAilleurs = async () => { if (!PAT.horsLigne && Date.now() - (PATRI.vuLe || 0) < 6e4) return; PATRI.vuLe = Date.now(); await patRelire() ? PATRI.change(true) : peindreEtatP(); };
addEventListener("online", () => { if (pageP()) voirAilleurs(); });
document.addEventListener("visibilitychange", () => {
  const a = racine.activeElement; if (document.hidden) { if (a?.dataset?.p) a.blur(); } else if (pageP()) voirAilleurs(); // l'app se ferme pendant une saisie : elle est enregistrée
}, { signal: FIN.signal });

/* ---------- une modification : enregistrée tout de suite, avec retour en arrière ---------- */
const noterP = (t, f) => { S.pver = PATRI.v; const av = photo(); S.pver = PATRI.modifier(f); garder(); redessine(); dire(t, av); };
const nb = v => { const n = nombre(v); return n == null || !isFinite(n) ? null : n; }, enChamp = x => x == null ? "" : String(PATRI.arr(x)).replace(".", ",");
const enMontant = x => x == null ? "" : x.toLocaleString("fr-FR", { minimumFractionDigits: Number.isInteger(x) ? 0 : 2, maximumFractionDigits: 2 }).replace(/\s/g, " ");
const erreurP = m => { const z = $("#pat-e", F); if (z) { z.textContent = m; z.hidden = !m; } };
const champM = (id, v, dv = "EUR", signe) => `<label class="pat-m"><input class="large" id="${id}" data-p="${id}" inputmode="decimal" placeholder="${S.mm && v != null ? "••••" : "0"}" value="${S.mm ? "" : enMontant(v)}" aria-label="Montant" autocomplete="off" enterkeyhint="done"><b class="large">${SIGNE_D[dv] || esc(dv)}</b>${signe ? `<button type="button" class="pa" data-a="patSigne" data-k="${id}" aria-label="Changer le signe">+/−</button>` : ""}</label>`;
const ligneT = (id, t, v = "", plus = "") => `<label class="ligne-c"><span>${t}</span><input type="text" id="${id}" data-p="${id}" value="${esc(v)}" autocomplete="off" ${plus}></label>`;
const regS = (id, t, L, v) => `<label class="reg"><span>${t}</span><b>${esc(L.find(q => String(q[0]) === String(v))?.[1] ?? "")}</b>${P("bas")}<select id="${id}" data-p="${id}" aria-label="${t}">${L.map(([k, n]) => `<option value="${esc(k)}" ${String(k) === String(v) ? "selected" : ""}>${esc(n)}</option>`).join("")}</select></label>`;
const regD = (id, t, v) => `<label class="reg"><span>${t}</span><b>${maj1(court(v))}</b>${P("bas")}<input type="date" id="${id}" data-p="${id}" value="${v}" max="${AUJ}" aria-label="${t}"></label>`;
const bascP = (id, t, s, la) => `<label class="reg pat-b"><span><b>${t}</b>${s ? `<small>${s}</small>` : ""}</span><input type="checkbox" switch class="sw" id="${id}" data-p="${id}" ${la ? "checked" : ""}></label>`;
const deuxP = (a, b, k) => `<div class="choix" role="group">${[a, b].map(([v, n]) => `<button type="button" data-a="patSens" data-k="${v}" aria-pressed="${k === v}">${n}</button>`).join("")}</div>`;
const DEVISES = v => [...new Set(["EUR", "USD", "GBP", "CHF", "JPY", "CAD", v].filter(Boolean))].map(k => [k, NOM_D[k] ? `${NOM_D[k]} (${k})` : k]);

/* une opération : à la main, tout se change ; venue d'un relevé, seule sa catégorie se change */
let OP = null;
const feuilleOp = id => {
  const o = id && PATRI.opDe(id), C = PATRI.comptes(), L = C.map(c => [c.id, c.n]), cats = PATRI.cats().map(c => [c, c]); if (id && !o) return fermer(); if (!C.length) return feuilleCpt();
  const der = [...comptesBudget()].find(i => C.some(c => c.id === i)) || C[0].id; OP = o ? { ...o } : { m: -1, c: "Autre", d: AUJ, cpt: der, solde: PATRI.comptes().find(c => c.id === der).s != null }; const dv = o?.dv || C.find(c => c.id === OP.cpt).dv, z = o && !S.mm ? PATRI.semblables(o.id, o.c) : { n: 0 };
  feuille(`${fTete(o ? o.main ? "Ton opération" : maj1(long(o.d)) : "Nouvelle opération")}<div class="f-corps">${o && !o.main ? `<p class="gros-n large ${o.m > 0 ? "plus-v" : ""}">${argent(o.m, o.dv, 2, "+")}</p><p class="pat-lib">${esc(o.n)}</p><p class="muet">${o.l !== o.n ? `${esc(o.l)}<br>` : ""}${esc(C.find(c => c.id === o.cpt)?.n || "")}, d’après ton relevé</p>` : `${deuxP(["-", "Dépense"], ["+", "Entrée"], OP.m > 0 ? "+" : "-")}${champM("poM", o && Math.abs(o.m), dv)}${ligneT("poN", "Quoi", o?.n, `maxlength="80" enterkeyhint="done" placeholder="Courses, loyer, remboursement"`)}`}
  <div class="pat-regs">${regS("poC", "Catégorie", cats, OP.c)}${o && !o.main ? "" : `${regD("poD", "Date", OP.d)}${C.length > 1 ? regS("poK", "Compte", L, OP.cpt) : ""}${bascP("poS", "Reporter sur le solde", o ? "" : "À couper si ton solde en tient déjà compte", OP.solde)}`}</div>
  ${z.n ? bPat("patSembl", `Ranger aussi ${pl(z.n, "autre")} « ${esc(nomMarchand(z.mot))} » ici`, "vide pat-suite", o.id) : ""}<p class="alerte" id="pat-e" hidden></p>${o ? `<div class="duo une"><button type="button" class="sup" data-a="patOpS" data-k="${esc(o.id)}">Supprimer</button></div>` : bPat("patOpOk", "Ajouter", "pat-suite")}</div>`, { nom: "Opération", haute: doigt && !o }); if (o) REFAIRE = () => feuilleOp(id); else if (pc) $("#poM").focus({ preventScroll: true });
};
const lireOp = () => { const m = nb($("#poM").value), n = $("#poN").value.trim(); if (!m) { erreurP("Il manque le montant."); return null; } return { m: (OP.m > 0 ? 1 : -1) * PATRI.cent(Math.abs(m)), n, c: OP.c, date: OP.d, compte: OP.cpt, solde: OP.solde }; };
const changeOp = (t, ch) => { Object.assign(OP, ch); if (OP.id) noterP(t, d => PATRI.changerOp(d, OP.id, ch)); };

/* un compte : son nom, sa sorte, son solde */
let CP = null;
const feuilleCpt = id => {
  const c = id && PATRI.comptes().find(x => x.id === id); if (id && !c) return fermer(); CP = c ? { ...c } : { t: "courant", dv: "EUR", d: AUJ }; const O = c ? tab(PAT.d.operations).filter(o => o.compte === id).sort((a, b) => b.date.localeCompare(a.date)) : [], np = c ? PAT.d.positions.filter(p => p.compte === id).length : 0;
  feuille(`${fTete(c ? c.n : "Nouveau compte")}<div class="f-corps">${c ? "" : ligneT("pcN", "Nom", "", `maxlength="40" enterkeyhint="next" placeholder="Compte courant, Livret A"`)}<p class="etiq">Solde</p>${champM("pcS", c?.s, CP.dv, 1)}<div class="choix" role="group" aria-label="Sorte de compte">${Object.entries(PATRI.TYPES).map(([k, [n]]) => `<button type="button" data-a="patSorte" data-k="${k}" aria-pressed="${CP.t === k}">${n}</button>`).join("")}</div>
  <div class="pat-regs">${regD("pcD", "Solde du", CP.d || AUJ)}${regS("pcV", "Devise", DEVISES(CP.dv), CP.dv)}</div><p class="alerte" id="pat-e" hidden></p>${c ? ligneT("pcN", "Nom", c.n, 'maxlength="40" enterkeyhint="done"') : bPat("patCptOk", "Ajouter", "pat-suite")}
  ${np ? `<button type="button" class="lien plein" data-a="patVoirP">${pl(np, "placement")} dans ce compte${P("droite")}</button>` : ""}${O.length ? `<p class="etiq">Dernières opérations</p>${O.slice(0, 8).map(o => ligneOp(PATRI.op(o))).join("")}` : ""}${c ? `<div class="duo une"><button type="button" class="sup" data-a="patCptS" data-k="${esc(c.id)}">Supprimer ce compte</button></div>` : ""}</div>`, { nom: c ? c.n : "Nouveau compte", haute: doigt && !c }); if (c) REFAIRE = () => feuilleCpt(id); else if (pc) $("#pcN").focus({ preventScroll: true });
};
const changeCpt = (t, ch) => { Object.assign(CP, ch); if (CP.id) noterP(t, d => { const c = PATRI.compte(d, CP.id), K = { n: "nom", t: "type", s: "solde", d: "solde_date", dv: "devise" }; for (const k in ch) c[K[k]] = ch[k]; if ("s" in ch && !("d" in ch)) { c.solde_date = PATRI.auj(); CP.d = c.solde_date; } }); };

/* une ligne de placement */
let PO = null;
const feuillePos = k => {
  const q = k && PATRI.places().L.find(p => p.k === k), C = PATRI.comptes().filter(c => c.t === "courtage"); if (k && !q) return fermer(); PO = q ? { k, dv: q.dv, solde: 1 } : { dv: "EUR", cpt: C[0]?.id || "", s: "", t: "Actions", solde: C[0] ? 0 : 1 };
  const T = q ? PATRI.places().T : 0;
  feuille(`${fTete(q ? q.n : "Nouvelle ligne")}<div class="f-corps">${q ? `<p class="gros-n large">${argent(q.v ?? 0, q.dv, 2)}</p>${q.g != null ? `<p class="${cls(q.g)}" style="font-weight:700">${argent(q.g, q.dv, 2, "+")} ${q.g >= 0 ? "de gain" : "de perte"}</p>` : ""}<p class="muet">${[esc(q.s), T > 0 ? `${Math.round(q.e / T * 100)} % de tes placements` : "", q.d ? `au cours du ${jm(q.d)}` : ""].filter(Boolean).join(", ")}</p>${q.j != null ? `<button type="button" class="reg pr" ${VK.has(q.s) ? `data-a="val" data-k="${esc(q.s)}"` : "disabled"}><span>Sur 1 jour, le ${jm(q.jd)}</span><b class="${cls(q.j)}">${pct(q.j)}</b>${VK.has(q.s) ? P("droite") : ""}</button>` : ""}` : `${ligneT("ppN", "Quoi", "", 'maxlength="60" enterkeyhint="next" placeholder="Nom ou symbole"')}<div class="pastilles" id="ppL"></div>`}
  ${q && q.q == null ? "" : `<div class="pat-2">${ligneT("ppQ", "Parts", enChamp(q?.q), 'inputmode="decimal"')}${ligneT("ppP", `Cours (${SIGNE_D[PO.dv] || esc(PO.dv)})`, enChamp(q?.p), 'inputmode="decimal"')}</div>${ligneT("ppR", "Prix payé par part, si tu le connais", S.mm ? "" : enChamp(q?.c != null && q.q ? Math.round(q.c / q.q * 1e4) / 1e4 : null), `inputmode="decimal" placeholder="${S.mm && q?.c != null ? "••••" : ""}"`)}`}
  <div class="pat-regs">${q ? "" : `${regS("ppV", "Devise", DEVISES(PO.dv), PO.dv)}${regS("ppK", "Compte", [...C.map(c => [c.id, c.n]), ["", "Nouveau compte"]], PO.cpt)}`}${q && q.q == null ? "" : bascP("ppS", "Reporter sur le solde", q ? "Le solde du compte suit la valeur" : "À couper si le solde du compte la compte déjà", PO.solde)}</div>
  <p class="alerte" id="pat-e" hidden></p>${q ? `<div class="duo une"><button type="button" class="sup" data-a="patPosS" data-k="${esc(q.k)}">Supprimer</button></div>` : bPat("patPosOk", "Ajouter", "pat-suite")}</div>`, { nom: q ? q.n : "Nouvelle ligne", haute: doigt && !q }); if (q) REFAIRE = () => feuillePos(k); else if (pc) $("#ppN").focus({ preventScroll: true });
};
const changePos = (t, ch) => noterP(t, d => PATRI.changerPos(d, PO.k, ch, PO.solde));

/* une catégorie : ses opérations du mois, son plafond */
const feuilleCat = c => {
  const m = PATRI.mois(PATRI.moisDe(S.pm || 0)), x = m.C.find(q => q[0] === c)?.[1] || 0, moy = PATRI.moyenne(c), L = m.O.filter(o => o.c === c);
  feuille(`${fTete(c)}<div class="f-corps"><p class="gros-n large">${eur(x)}</p><p class="muet" style="padding-top:0">en ${nomMois(m.m).toLowerCase()}${moy != null ? `, ${eur(moy)} par mois en moyenne` : ""}</p>${ligneT("pfM", "Plafond par mois, en euros", S.mm ? "" : enMontant(PATRI.plafond(c) || null), `inputmode="decimal" enterkeyhint="done" placeholder="${S.mm && PATRI.plafond(c) ? "••••" : "Aucun"}" data-k="${esc(c)}"`)}${L.length ? `<p class="etiq">${pl(L.length, "opération")}</p>${L.map(ligneOp).join("")}` : '<p class="muet">Aucune opération ce mois-ci.</p>'}</div>`, { nom: c }); REFAIRE = () => feuilleCat(c);
};
const feuilleBut = () => { const b = +PAT.d.perso?.objectif || 0; feuille(`${fTete(b ? "Ton objectif" : "Fixer un objectif")}<div class="f-corps">${champM("pbM", b || null)}<p class="muet">Il se compare au total de tes comptes.</p><p class="alerte" id="pat-e" hidden></p>${bPat("patButOk", "Enregistrer", "")}${b ? `<div class="duo une"><button type="button" class="sup" data-a="patButS">Retirer l’objectif</button></div>` : ""}</div>`, { nom: "Objectif" }); if (pc || !b) $("#pbM").focus({ preventScroll: true }); };
/* les règles du budget : début du mois, comptes comptés, catégories à part */
const feuilleReg = () => {
  const p = persoPat(), jp = jourPaieSuggere(), K = comptesBudget(), G = (t, L) => `<section class="grp"><h3 class="h2">${t}</h3><div>${L}</div></section>`, sw = (id, k, n, la) => `<label class="rgl"><span><b>${esc(n)}</b></span><input type="checkbox" switch class="sw" data-p="${id}" data-k="${esc(k)}" ${la ? "checked" : ""}></label>`;
  feuille(`${fTete("Régler le budget")}<div class="f-corps">${G("Le mois", `<label class="rgl"><span><b>Commence le</b></span><em>${jourDebut() === 1 ? "1er" : jourDebut()}</em>${P("bas")}<select data-p="prJ" aria-label="Le mois commence le">${opts(Array.from({ length: 28 }, (_, i) => [i + 1, i ? i + 1 : "1er"]), jourDebut())}</select></label>`)}${jp && jp > 1 && jp !== jourDebut() ? `<p class="muet">Ton plus gros revenu arrive vers le ${jp}.</p>${bPat("patJour", `Commencer le ${jp}`, "vide", String(jp))}` : ""}
  ${G("Comptes comptés", PATRI.comptes().map(c => sw("prK", c.id, c.n, K.has(c.id))).join(""))}
  ${G("À part", PATRI.cats().map(c => sw("prH", c, c, p.hors_budget.includes(c))).join(""))}<p class="muet">Ni dépense ni entrée : de l’argent qui change de poche, comme l’épargne ou un virement entre tes comptes.</p>
  ${G("Tes catégories", tab(p.categories).map((c, i) => `<div class="rgl"><span><b>${esc(c.nom)}</b></span><button type="button" class="ic" data-a="patCatS" data-k="${i}" aria-label="Supprimer ${esc(c.nom)}">${P("croix")}</button></div>`).join("") + `<div class="rgl"><input type="text" id="prC" data-p="prC" maxlength="30" placeholder="Nouvelle catégorie" aria-label="Nouvelle catégorie" enterkeyhint="done" autocomplete="off"><button type="button" class="lien" data-a="patCatN">Ajouter</button></div>`)}</div>`, { nom: "Régler le budget", haute: true }); REFAIRE = feuilleReg;
};
const refaitP = () => { const f = REFAIRE; if (f && F.classList.contains("la")) refaire(f, $(".f-corps", F)?.scrollTop || 0); }; // la feuille ouverte suit

/* ---------- importer un relevé : on vérifie avant d'écrire ---------- */
let IM = null; const FILE = [];
const suivantP = async () => {
  if (!FILE.length) return; const f = FILE.shift(); let q = null; try { q = await PATRI.lire(f); } catch (x) { dire(`« ${f.name} » : ${x.message}`); return setTimeout(suivantP, 2500); }
  if (!q) { dire(`« ${f.name} » n’est pas un relevé CSV ou OFX.`); return FILE.length ? setTimeout(suivantP, 2500) : 0; }
  IM = { q, id: PATRI.compteDe(q), t: "courant" }; feuilleImport();
};
PATRI.deposer = L => { FILE.push(...L); suivantP(); };
const versCompte = types => { const C = PATRI.comptes().filter(c => types.includes(c.t)); return `<div class="pat-regs">${regS("piK", "Compte", [...C.map(c => [c.id, c.n]), ["", "Nouveau compte"]], IM.id)}</div>${IM.id ? "" : `${ligneT("piN", "Nom du nouveau compte", IM.q.sorte === "ibkr" ? "Interactive Brokers" : IM.n || "Compte courant", 'maxlength="40"')}${IM.q.sorte === "ibkr" ? "" : `<div class="choix" role="group">${["courant", "epargne", "autre"].map(k => `<button type="button" data-a="patSorteI" data-k="${k}" aria-pressed="${IM.t === k}">${PATRI.TYPES[k][0]}</button>`).join("")}</div>`}`}`; };
const feuilleImport = () => {
  const { q } = IM, y = F.classList.contains("la") ? $(".f-corps", F)?.scrollTop || 0 : 0; let h;
  if (q.sorte === "ibkr") {
    const I = q.I, nav = PATRI.navIbkr(I), base = I.base || "EUR", ok = I.positions.length || nav != null;
    h = ok ? `<p class="gros-n large">${nav != null ? argent(nav, base) : pl(I.positions.length, "ligne")}</p><p class="muet" style="padding-top:0">${[pl(I.positions.length, "ligne"), I.cash != null ? `${argent(I.cash, base)} de liquidités` : "", I.date ? `au ${jm(I.date)}` : ""].filter(Boolean).join(", ")}</p>${I.positions.slice(0, 6).map(p => `<div class="reg pr"><span>${esc(p.nom || p.symbole)}</span><b>${argent(p.valeur || 0, p.devise, 0)}</b></div>`).join("")}${versCompte(["courtage"])}<p class="muet">Les lignes de ce compte sont remplacées par celles du relevé, et la valeur nette devient son solde.</p>${bPat("patImpOk", "Mettre à jour", "")}`
      : `<p>Ce fichier n’a ni positions ni valeur nette. Exporte le relevé d’activité (Activity Statement) au format CSV, en anglais.</p>${lPat("patAide", "Où trouver mes relevés")}`;
  } else {
    const O = [...q.R.ops].sort((a, b) => b.date.localeCompare(a.date)), n = O.length ? IM.id ? PATRI.neuves(q.R.ops, IM.id) : O.length : 0, E = q.P && PATRI.entetes(q.P), col = (r, t) => regS("piC" + r, t, [[-1, "Aucune"], ...E.map((x, i) => [i, x])], q.P.cols[r]);
    if (IM.s == null) IM.s = PATRI.soldeDepasse(q, IM.id) ? "" : enMontant(q.R.solde); if (!O.length && q.P) IM.col = 1;
    h = `<p class="pat-lib">${esc(q.nom)}</p>${O.length ? `<p class="muet">${pl(O.length, "opération")}, ${O[0].date === O.at(-1).date ? `le ${jm(O[0].date)}` : `du ${jm(O.at(-1).date)} au ${jm(O[0].date)}`}</p>${O.slice(0, 3).map(o => `<div class="reg pr"><span>${esc(nettoyerLib(o.libelle))}</span><b class="${o.montant > 0 ? "plus-v" : ""}">${argent(o.montant, q.R.devise, 2, "+")}</b></div>`).join("")}` : `<p class="alerte">Aucune opération lisible. Dis où sont la date et le montant.</p>`}
    ${q.P ? IM.col ? `<div class="pat-regs">${col("date", "Date")}${col("libelle", "Libellé")}${col("montant", "Montant")}${col("debit", "Débit")}${col("credit", "Crédit")}${col("solde", "Solde")}</div>` : lPat("patCols", "Corriger les colonnes") : ""}
    ${versCompte(["courant", "epargne", "autre"])}${ligneT("piS", "Solde du compte aujourd’hui, si tu le connais", IM.s, 'inputmode="decimal"')}<p class="muet">${O.length - n ? `${pl(O.length - n, "opération est", "opérations sont")} déjà là, rien ne sera compté deux fois. ` : ""}Aucun numéro de compte n’est gardé.</p>${bPat("patImpOk", n ? `Importer ${pl(n, "opération")}` : IM.s ? "Mettre le solde à jour" : "Rien de nouveau", "")}`;
  }
  feuille(`${fTete(q.sorte === "ibkr" ? "Interactive Brokers" : "Importer un relevé")}<div class="f-corps">${h}</div>`, { nom: "Importer un relevé", ferme: () => { IM = null; if (FILE.length) setTimeout(suivantP, 400); } }); $(".f-corps", F).scrollTop = y;
};

Object.assign(ACT, {
  patV: b => { S.pa = b.dataset.k; garder(); $("#p-pat").scrollTop = 0; PAGES.at(-1).redessine(); }, patOeil: () => { S.mm = S.mm ? 0 : 1; garder(); PAGES.at(-1).redessine(); },
  patM: b => { S.pm = Math.max(0, (S.pm || 0) + +b.dataset.k); S.po = 0; S.pq = ""; garder(); PAGES.at(-1).redessine(); }, patO: () => { S.po = 1; S.pq = ""; PAGES.at(-1).redessine(); },
  patRelit: () => pageP()?.relit(), patEnvoie: () => { patEnvoyer(); $("#pat-etat .sync")?.replaceChildren("Envoi…"); },
  patOp: b => { empiler(); feuilleOp(b.dataset.k); }, patOpN: () => feuilleOp(), patCpt: b => { empiler(); feuilleCpt(b.dataset.k); }, patCptN: () => feuilleCpt(), patPos: b => { empiler(); feuillePos(b.dataset.k); }, patPosN: () => feuillePos(), patCat: b => feuilleCat(b.dataset.k), patBut: () => feuilleBut(), patReg: () => feuilleReg(),
  patSens: b => { $$("[data-a=patSens]", F).forEach(x => x.setAttribute("aria-pressed", x === b)); const m = (b.dataset.k === "+" ? 1 : -1) * Math.abs(OP.m); if (OP.id) return m !== OP.m && changeOp("Enregistré", { m }); OP.m = m; devineCat(); },
  patOpOk: () => { const q = lireOp(); if (!q) return; const dep = S.pm; fermer(); noterP(q.m < 0 ? "Dépense ajoutée" : "Entrée ajoutée", d => PATRI.creerOp(d, q)); if (dep) { S.pm = 0; redessine(); } },
  patOpS: b => { const id = b.dataset.k; FP.length ? depiler() : fermer(); noterP("Opération supprimée", d => PATRI.oterOp(d, id)); refaitP(); },
  patSembl: b => { const { mot } = PATRI.semblables(b.dataset.k, OP.c), c = OP.c; noterP(`« ${nomMarchand(mot)} » va maintenant dans ${c}`, d => PATRI.regle(d, mot, c)); refaitP(); },
  patRegle: b => { const i = +b.dataset.k; noterP("Règle retirée", d => d.regles.splice(i, 1)); },
  patSigne: b => { const i = $("#" + b.dataset.k), n = nb(i.value); if (!n) { i.value = i.value.trim() ? "" : "-"; i.focus(); } else { i.value = enMontant(-n); i.dispatchEvent(new Event("change", { bubbles: true })); } },
  patSorte: b => { $$("[data-a=patSorte]", F).forEach(x => x.setAttribute("aria-pressed", x === b)); changeCpt("Enregistré", { t: b.dataset.k }); },
  patCptOk: () => { const n = $("#pcN").value.trim(), v = $("#pcS").value.trim(), s = nb(v); if (!n) return erreurP("Il manque le nom."); if (v && s == null) return erreurP("Ce solde n’est pas un nombre."); const q = CP; fermer(); noterP(`${n} ajouté`, d => PATRI.creerCompte(d, { nom: n, type: q.t, devise: q.dv, solde: s == null ? null : PATRI.cent(s), date: q.d })); },
  patCptS: b => { // deux appuis : tout ce que le compte contient part avec lui
    const id = b.dataset.k, n = PAT.d.operations.filter(o => o.compte === id).length, m = PAT.d.positions.filter(p => p.compte === id).length; if (!b.dataset.sur && (n || m)) { b.dataset.sur = 1; b.textContent = `Supprimer aussi ${[n && pl(n, "opération"), m && pl(m, "placement")].filter(Boolean).join(" et ")} ?`; return; }
    const nom = CP.n; fermer(); noterP(`${nom} supprimé`, d => PATRI.oterCompte(d, id));
  },
  patVoirP: () => { fermer(); ACT.patV({ dataset: { k: "places" } }); },
  patPosOk: () => {
    const n = $("#ppN").value.trim(), q = nb($("#ppQ").value), p = nb($("#ppP").value), r = nb($("#ppR").value); if (!n) return erreurP("Il manque le nom."); if (!(q > 0)) return erreurP("Il manque le nombre de parts."); if (!(p > 0)) return erreurP("Il manque le cours.");
    const z = PO, s = z.s && z.nom === n ? z.s : n.toUpperCase().slice(0, 24); fermer();
    noterP(`${n} ajouté`, d => { const id = z.cpt || PATRI.creerCompte(d, { nom: "Bourse", type: "courtage", devise: "EUR", solde: 0 }).id; PATRI.creerPos(d, { compte: id, s, n, t: z.t, dv: z.dv, q, p, c: r > 0 ? PATRI.cent(r * q) : null, d: z.s && z.p === p ? z.d : null, solde: z.solde }); });
  },
  patPosS: b => { const k = b.dataset.k; fermer(); noterP("Ligne supprimée", d => PATRI.oterPos(d, k)); },
  patProp: b => { const t = PO.L[+b.dataset.k]; Object.assign(PO, t, { nom: t.n }); $("#ppN").value = t.n; $("#ppP").value = enChamp(t.p); $("#ppV").value = t.dv; choixVu($("#ppV")); $("#ppP").previousElementSibling.textContent = `Cours (${SIGNE_D[t.dv] || t.dv})`; $("#ppL").innerHTML = ""; $("#ppQ").focus({ preventScroll: true }); },
  patCours: () => noterP("Lignes mises au dernier cours", d => PATRI.auxCours(d)),
  patButOk: () => { const x = nb($("#pbM").value); if (!(x > 0)) return erreurP("Tape un montant."); fermer(); noterP("Objectif enregistré", d => PATRI.perso(d, { objectif: PATRI.cent(x) })); }, patButS: () => { fermer(); noterP("Objectif retiré", d => { delete d.perso.objectif; }); },
  patJour: b => { const j = +b.dataset.k; noterP(`Le mois commence le ${j}`, d => PATRI.perso(d, { debut_mois: j })); S.pm = 0; refaitP(); },
  patCatN: () => { const n = $("#prC").value.trim().replace(/\s+/g, " "); if (!n) return; if (catsPat().some(c => norm(c) === norm(n))) return dire("Cette catégorie existe déjà"); $("#prC").value = ""; noterP(`${n} ajoutée`, d => { const L = tab(d.perso?.categories); PATRI.perso(d, { categories: [...L, { nom: n, couleur: COUL_PERSO[L.length % COUL_PERSO.length] }] }); }); refaitP(); },
  patCatS: b => { const c = tab(PAT.d.perso?.categories)[+b.dataset.k]?.nom; if (!c) return; noterP(`${c} supprimée, ses opérations sont reclassées`, d => { const p = d.perso, b2 = { ...(p.budgets || {}) }; delete b2[c]; PATRI.perso(d, { categories: p.categories.filter(x => x.nom !== c), budgets: b2, ...(p.hors_budget ? { hors_budget: p.hors_budget.filter(x => x !== c) } : {}) }); d.regles = tab(d.regles).filter(r => r.categorie !== c); d.operations.forEach(o => { if (o.categorie === c) o.categorie = categoriser(o.libelle, o.montant); }); }); refaitP(); },
  patCols: () => { IM.col = 1; feuilleImport(); }, patSorteI: b => { IM.t = b.dataset.k; IM.n = $("#piN")?.value; feuilleImport(); },
  patImpOk: () => {
    const { q, id, t } = IM, nom = $("#piN")?.value.trim() || "Compte"; let r = { n: 0, reunies: 0 };
    if (q.sorte === "ibkr") { fermer(); S.pa = "places"; return noterP("Placements mis à jour", d => PATRI.importerIbkr(d, q, id, nom)); }
    const v = $("#piS").value.trim(), s = nb(v); if (v && s == null) return dire("Ce solde n’est pas un nombre."); if (!q.R.ops.length && s == null) return dire("Rien à importer.");
    fermer(); S.pver = PATRI.v; const av = photo(); S.pver = PATRI.modifier(d => { r = PATRI.importer(d, q, id, nom, t, s == null ? null : PATRI.cent(s)); }); garder(); redessine(); dire(r.n ? `${pl(r.n, "opération ajoutée", "opérations ajoutées")}${r.reunies ? `, ${pl(r.reunies, "était déjà notée", "étaient déjà notées")} à la main` : ""}` : s != null ? "Solde mis à jour" : "Rien de nouveau dans ce relevé", av);
  },
  patAide: () => { empiler(); feuille(`${fTete("Où trouver mes relevés")}<div class="f-corps pat-aide"><h3>Ta banque</h3><p>Sur son site (rarement dans l’app), cherche « Télécharger », « Exporter » ou « Relevé d’opérations ». Prends OFX, Money ou Quicken si c’est proposé, sinon CSV. Un fichier Excel ne se lit pas ici : ouvre-le et enregistre-le en CSV. Trois mois suffisent pour commencer, puis un relevé par mois.</p><h3>Interactive Brokers</h3><p>Dans le portail client : Performance & Reports, Statements, Activity. Période « Month to date », format CSV, en anglais. Tes lignes, tes liquidités et la valeur nette se remplissent.</p><h3>Ensuite</h3><p>Le fichier est lu sur ton appareil et n’est envoyé nulle part. Seuls les opérations et les soldes sont gardés, chiffrés.</p></div>`, { nom: "Où trouver mes relevés" }); },
  patFerme: async () => { if (!await patFermer()) return dire("Pas encore enregistré, réessaie dans un instant"); fermer(); oublier(); pageP()?.relit(); },
  patCode: () => { feuille(`${fTete("Changer le code")}<div class="f-corps"><p class="alerte"><span><b>Si tu l’oublies, les données sont perdues.</b> Tes autres appareils demanderont le nouveau.</span></p><form data-f="changer">${codeP("pat-n1", "Nouveau code, 8 caractères au moins", 1)}${codeP("pat-n2", "Le même code, encore une fois", 1)}<p class="alerte" id="pat-err" role="alert"></p><button type="submit" class="gros">Changer</button></form></div>`, { nom: "Changer le code" }); },
  patAncien: () => { feuille(`${fTete("Retrouver mes ajouts")}<div class="f-corps"><p>Ils ont été faits ici avec un autre code, avant qu’il change. Tape ce code-là : ils rejoindront le reste.</p><form data-f="ancien">${codeP("pat-n1", "L’autre code")}<p class="alerte" id="pat-err" role="alert"></p><button type="submit" class="gros">Les retrouver</button></form></div>`, { nom: "Retrouver mes ajouts" }); },
  patCopie: () => feuille(`${fTete("Télécharger une copie")}<div class="f-corps"><p>Cette copie n’est pas chiffrée : garde-la en lieu sûr.</p>${bPat("patCopieOk", "Télécharger", "pat-suite")}</div>`, { nom: "Télécharger une copie" }),
  patCopieOk: () => { telecharger(`patrimoine-${AUJ}.json`, JSON.stringify(PAT.d, null, 1)); fermer(); dire("Copie téléchargée"); }
});
CH.releve = i => { const L = [...i.files]; i.value = ""; if (L.length) PATRI.deposer(L); };

/* ---------- les champs du patrimoine (data-p) : dans une fiche existante, tout s'enregistre sur place ---------- */
const choixVu = i => { const b = i.parentElement.querySelector("b"); if (b) b.textContent = i.tagName === "SELECT" ? i.selectedOptions[0]?.textContent : maj1(court(i.value)); };
const devineCat = () => { if (OP.id || OP.choisi) return; const c = categoriser($("#poN").value, OP.m); if (c !== OP.c) { OP.c = c; $("#poC").value = c; choixVu($("#poC")); } };
const muetP = i => S.mm && !i.value.trim(); // montants masqués : un champ laissé vide n’a pas été changé
const montantLu = (i, avant, f) => { if (muetP(i)) return; const x = nb(i.value); if (x == null || (avant != null && x === avant)) { if (x == null) { i.value = S.mm ? "" : enMontant(avant); dire("Ce n’est pas un nombre."); } return; } f(x); };
const LUS = {
  poM: i => { if (OP.id) montantLu(i, Math.abs(OP.m), x => changeOp("Montant enregistré", { m: (OP.m > 0 ? 1 : -1) * PATRI.cent(Math.abs(x)) })); },
  poN: i => { const n = i.value.trim(); if (OP.id && n && n !== OP.n) changeOp("Enregistré", { n }); }, poC: i => { OP.choisi = 1; if (OP.id) { changeOp(`Rangé dans ${i.value}`, { c: i.value }); refaitP(); } else OP.c = i.value; },
  poD: i => changeOp("Date changée", { d: i.value }), poK: i => changeOp("Compte changé", { cpt: i.value }), poS: i => changeOp(i.checked ? "Reporté sur le solde" : "Retiré du solde", { solde: i.checked }),
  pcN: i => { const n = i.value.trim(); if (CP.id && n && n !== CP.n) { changeCpt("Nom enregistré", { n }); $(".f-tete h2", F).textContent = n; } }, pcS: i => { if (CP.id && (i.value.trim() || CP.s != null)) montantLu(i, CP.s, x => changeCpt("Solde enregistré", { s: PATRI.cent(x) })); },
  pcD: i => changeCpt("Date enregistrée", { d: i.value }), pcV: i => { changeCpt("Devise enregistrée", { dv: i.value }); $(".pat-m b", F).textContent = SIGNE_D[i.value] || i.value; },
  ppQ: i => { if (PO.k) montantLu(i, null, x => changePos("Parts enregistrées", { q: PATRI.arr(x) })); }, ppP: i => { if (PO.k) montantLu(i, null, x => changePos("Cours enregistré", { p: x })); }, ppR: i => { if (PO.k && !muetP(i)) changePos("Prix payé enregistré", { r: nb(i.value) }); },
  ppV: i => { PO.dv = i.value; $("#ppP").previousElementSibling.textContent = `Cours (${SIGNE_D[PO.dv] || PO.dv})`; }, ppK: i => { PO.cpt = i.value; if (!i.value) { PO.solde = 1; $("#ppS").checked = true; } }, ppS: i => { PO.solde = i.checked ? 1 : 0; },
  pfM: i => { if (muetP(i)) return; const c = i.dataset.k, x = nb(i.value) || 0; if (x !== PATRI.plafond(c)) noterP(x > 0 ? `Plafond de ${c} enregistré` : "Plafond retiré", d => PATRI.plafonner(d, c, x)); },
  prJ: i => { const j = +i.value; noterP(`Le mois commence le ${j === 1 ? "1er" : j}`, d => PATRI.perso(d, { debut_mois: j })); S.pm = 0; refaitP(); },
  prK: i => { const L = $$("[data-p=prK]", F).filter(x => x.checked).map(x => x.dataset.k), def = PAT.d.comptes.filter(c => ["courant", "autre"].includes(c.type)).map(c => c.id); noterP("Comptes du budget changés", d => PATRI.perso(d, { comptes_budget: L.length === def.length && L.every(k => def.includes(k)) ? null : L })); },
  prH: i => { const L = $$("[data-p=prH]", F).filter(x => x.checked).map(x => x.dataset.k); noterP("Budget recalculé", d => PATRI.perso(d, { hors_budget: L })); },
  piK: i => { IM.id = i.value; if (!IM.tape) IM.s = null; feuilleImport(); }, piS: i => { IM.s = i.value; IM.tape = 1; }, piN: i => { IM.n = i.value; }
};
for (const r of ["date", "libelle", "montant", "debit", "credit", "solde"]) LUS["piC" + r] = i => { IM.q.P.cols[r] = +i.value; PATRI.relire(IM.q); IM.s = null; IM.tape = 0; feuilleImport(); };
racine.addEventListener("change", e => { const i = e.target, f = LUS[i.dataset?.p]; if (!f) return; if (i.type === "date") { if (!i.value) return; choixVu(i); if (OP?.id || CP?.id) { i.dataset.roule = 1; return; } } else if (i.tagName === "SELECT" && i.closest(".reg")) choixVu(i); f(i); }); // la roue des dates reste ouverte : dans une fiche, on enregistre quand elle se ferme
racine.addEventListener("focusout", e => { const i = e.target; if (i.dataset?.roule) { delete i.dataset.roule; LUS[i.dataset.p]?.(i); } });
racine.addEventListener("input", e => {
  const i = e.target; if (i.id === "pat-q") { S.pq = i.value; $("#pat-ops").innerHTML = listeOps(PATRI.mois(PATRI.moisDe(S.pm || 0))); } else if (i.id === "poN") devineCat();
  else if (i.id === "ppN") { PO.L = PATRI.cherche(i.value); $("#ppL").innerHTML = PO.L.map((t, k) => `<button type="button" class="pa" data-a="patProp" data-k="${k}">${esc(t.n)}</button>`).join(""); }
});
const SUITE = { poM: "patOpOk", poN: "patOpOk", pcS: "patCptOk", pbM: "patButOk", ppR: "patPosOk", prC: "patCatN" };
racine.addEventListener("keydown", e => { const i = e.target; if (e.key !== "Enter" || !i.dataset?.p || i.tagName !== "INPUT") return; e.preventDefault(); e.stopPropagation(); if (i.id === "prC" || $(`[data-a=${SUITE[i.id]}]`, F)) return ACT[SUITE[i.id]](); const L = $$("input[type=text][data-p],.pat-m input", F), n = !(OP?.id || CP?.id || PO?.k) && L[L.indexOf(i) + 1]; n ? n.focus() : i.blur(); });
