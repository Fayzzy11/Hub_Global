/* ---------- réglages ---------- */
const theme = () => { S.th === "auto" ? delete HOTE.dataset.theme : HOTE.dataset.theme = S.th; };
const CASE4 = [["marche", "Marché"], ["offres", "Offres"], ["reseau", "Réseau"], ["briefs", "Briefs"], ["patrimoine", "Patrimoine"]];
const poserOng = () => { const i = ONG.findIndex(o => o[0] !== "accueil" && o[0] !== "cal" && o[0] !== "plus" && o[0] !== "tout"); ONG[i] = CASE4.find(c => c[0] === S.b4) || CASE4[0]; };
const inter = (k, n, s = "") => `<label class="rgl"><span><b>${n}</b>${s ? `<small>${s}</small>` : ""}</span><input type="checkbox" switch class="sw" data-a="rgT" data-k="${k}" ${S.rg[k] ? "checked" : ""}></label>`;
const choixR = (c, n, L, v) => `<label class="rgl"><span><b>${n}</b></span><em>${esc(L.find(q => String(q[0]) === String(v))?.[1] || "")}</em>${P("bas")}<select data-c="${c}" aria-label="${n}">${opts(L, v)}</select></label>`;
const infoR = (n, v) => `<div class="rgl"><span><b>${n}</b></span><em>${v}</em></div>`, boutR = (a, k, ic, n, s = "") => `<button type="button" class="rgl" data-a="${a}" data-k="${k}">${ic ? P(ic) : ""}<span><b>${n}</b>${s ? `<small>${s}</small>` : ""}</span>${chev}</button>`;
const valR = (a, n, v) => `<button type="button" class="rgl" data-a="${a}"><span><b>${n}</b></span><em translate="no">${v}</em>${chev}</button>`; // une valeur qui se change
const groupeR = (n, L, id = "") => `<section class="grp"${id ? ` id="${id}"` : ""}><h2 class="h2">${n}</h2><div>${L.join("")}</div></section>`;
const exemple = () => PONT.synchro().k === "demo";
/* La connexion, en un mot ; quand quelque chose cloche, la ligne s'ouvre et dit quoi faire */
const ligneC1 = () => { const s = PONT.synchro(), m = { hors: "Hors ligne", jeton: "Jeton refusé", acces: "Accès refusé", github: "GitHub ne répond pas" }[s.q]; return m ? `<button type="button" class="rgl" data-a="etatS"><span><b>Dépôt privé</b></span><em class="souci">${m}</em>${chev}</button>` : infoR("Dépôt privé", "Connecté"); };
const pageReglages = () => {
  const p = pousser(nomRetour(), `<div class="defile" id="p-reg"></div>`, "", "Réglages"); p.classList.add("racine");
  p.redessine = () => {
    const z = $("#p-reg", p), y = z.scrollTop, h = q => MAJ[q] ? quandM(MAJ[q]) : "jamais", d = exemple();
    z.innerHTML = `<h1 class="titre large">Réglages</h1><div class="grps"><div>
    ${d ? groupeR("Connexion", [`<div class="rgl"><span><b>Tu regardes un exemple</b><small>Rien n’est enregistré. Connecte ton dépôt GitHub privé pour y mettre tes données.</small></span></div>`, `<div class="rgl-b"><button type="button" class="gros" data-a="connecter">Connecter mon dépôt</button></div>`])
      : groupeR("Sécurité", [`<div id="rg-etat">${ligneC1()}</div>`, choixR("rgV", "Se verrouille après", [[5, "5 minutes"], [15, "15 minutes"], [30, "30 minutes"], [60, "1 heure"]], S.rg.v), boutR("verrouille", "", "cadenas", "Verrouiller maintenant"), boutR("jeton", "", "actu", "Remplacer le jeton", "Quand il a expiré, sans rien perdre"), boutR("avantR", "f-depot", "code", "Changer de dépôt ou de code")])}
    ${groupeR("Robots", [`<div data-rob="marche">${bandeRob("marche")}</div>`, boutR("robotM", "", "actu", "Actualiser le marché", `Dernier passage : ${h("marche").toLowerCase()}`), `<div data-rob="offres">${bandeRob("offres")}</div>`, boutR("robotO", "", "robot", "Lancer le robot des offres", `Dernier passage : ${BOT.donnees?.etat?.last_run ? h("offres").toLowerCase() : "inconnu"}`),
      d ? "" : GH.jetonRobot ? inter("am", "Cours à jour à l’ouverture", "En semaine, s’ils ont plus d’une heure") : boutR("avantR", "r-robot", "marche", "Cours à jour à l’ouverture", "Il faut d’abord un jeton pour le robot")])}
    ${d ? "" : groupeR("Profil", [valR("profil", "Prénom", esc(S.pr.p) || "À remplir"), valR("profil", "École", esc(S.pr.e) || "À remplir"), boutR("profil", "", "", "Emploi du temps et robot des offres")])}</div><div>
    ${groupeR("Apparence", [`<div class="rgl pleine"><div class="choix" role="group" aria-label="Thème">${[["light", "Jour"], ["dark", "Nuit"], ["auto", "Auto"]].map(([k, n]) => `<button type="button" data-a="theme" data-k="${k}" aria-pressed="${S.th === k}">${n}</button>`).join("")}</div></div>`, choixR("rgL", "Langue", [["fr", "Français"], ["en", "English"], ["it", "Italiano"], ["zh", "中文"]], S.rg.l).replace("<em>", '<em translate="no">').replace("<select ", '<select translate="no" '), ...(pc ? [] : [choixR("rgB", "Quatrième onglet", CASE4, S.b4)]), boutR("blocs", "reglages", "marche", "Blocs de marché", "Sur l’Accueil")])}
    ${groupeR("Calendrier", [choixR("rgS", "Semaine", [["blocs", "En blocs"], ["liste", "En liste"]], S.sem), boutR("calPlus", "", "cal", "Catégories affichées")])}
    ${d ? "" : groupeR("Données", [infoR("Réseau", h("reseau")), infoR("Dernier brief", h("brief")), boutR("relireTout", "", "actu", "Tout relire", "Tes données, le marché et les offres"), boutR("copieD", "", "envoi", "Télécharger une copie")])}</div></div>
    ${groupeR("Vues d’avant", AVANT.map(([k, n, s]) => `<button type="button" class="rgl" data-a="ancienne" data-k="${k}">${icoV(k)}<span><b>${n}</b>${s ? `<small>${s}</small>` : ""}</span>${chev}</button>`), "rg-avant")}`; z.scrollTop = y;
  };
  p.redessine();
};
/* ce qui cloche, ce qui attend, et quoi faire */
const listeEt = L => L.length < 2 ? L.join("") : `${L.slice(0, -1).join(", ")} et ${L.at(-1)}`;
const etatSync = () => {
  const s = PONT.synchro(); if (s.k === "demo") return ACT.connecter();
  const att = s.att.length ? `<p>${s.k === "envoi" ? "En cours d’envoi" : "Pas encore envoyé"} : ${listeEt(s.att.map(n => esc(PONT_GEN.nomJeu(n))))}. ${s.q ? "C’est gardé sur cet appareil, chiffré. Ça partira tout seul." : ""}</p>` : "";
  const dit = { hors: "Tu vois la dernière copie gardée sur cet appareil.", jeton: "GitHub refuse ton jeton : il a expiré, ou il a été retiré. Crées-en un nouveau, puis remplace-le ici.", acces: "Le jeton n’a plus accès à ton dépôt. Vérifie ses droits sur GitHub, ou remplace-le.", github: "GitHub n’a pas répondu comme prévu. Réessaie dans un instant." }[s.q];
  feuille(`${fTete(s.q ? s.q === "hors" ? "Hors ligne" : s.t : s.k === "envoi" ? s.t : "Tout est enregistré")}<div class="f-corps f-txt">${dit ? `<p>${dit}</p>` : s.att.length ? "" : "<p>Rien n’attend sur cet appareil : tout est dans ton dépôt privé.</p>"}${s.q === "jeton" ? att.replace(" Ça partira tout seul.", " Ça partira avec le nouveau jeton.") : att}
  ${/jeton|acces/.test(s.q || "") ? `<button type="button" class="gros" data-a="jeton">Remplacer le jeton</button><button type="button" class="gros vide" data-a="relireTout">Réessayer</button>` : `<button type="button" class="gros" data-a="relireTout">${s.q ? "Réessayer" : "Tout relire"}</button>`}</div>`, { nom: "Enregistrement" });
};
const champC = (id, n, v = "", plus = "") => `<label class="ligne-c"><span>${n}</span><input id="${id}" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(v)}" ${plus}></label>`;
const dirErreur = (id, t) => { const z = $("#" + id, F); if (z) { z.textContent = t; z.hidden = !t; } };
/* ouvre une vue d'avant, et amène sa carte sous les yeux */
const vueAvant = (id, carte) => { fermer(); if (PAGES.at(-1)?.ancien) NEUF.ancien(id); else pageAncienne(id); const vise = () => document.getElementById(carte)?.closest(".carte")?.scrollIntoView({ block: "start" }); if (carte) { vise(); setTimeout(vise, 420); } };
Object.assign(ACT, {
  theme: b => { S.th = b.dataset.k; theme(); garder(); PAGES.at(-1)?.redessine?.(); }, rgT: i => { S.rg[i.dataset.k] = i.checked ? 1 : 0; garder(); },
  verrouille: async () => { fermer(); dire("Verrouillage…"); await PONT_GEN.verrouiller(); dire("Un envoi est encore en cours. Réessaie dans un instant."); }, // une fois verrouillée, la page est relue : on n'arrive ici que si ça n'a pas marché
  etatS: etatSync, connecter: () => vueAvant("reglages", "f-depot"), avantR: b => vueAvant("reglages", b.dataset.k === "f-depot" && GH.pret ? "r-verrou" : b.dataset.k),
  profil: () => {
    const q = S.pr; feuille(`${fTete("Mon profil")}<div class="f-corps">${champC("pr-p", "Prénom", q.p, 'type="text" maxlength="60"')}${champC("pr-e", "École ou université", q.e, 'type="text" maxlength="90"')}
    <label class="reg pr-edt"><span>Emploi du temps</span><b>${q.edt ? "SKEMA" : "Aucun import"}</b>${P("bas")}<select id="pr-edt" data-c="prEdt" aria-label="Emploi du temps à importer">${opts([[0, "Aucun import"], [1, "SKEMA (My Calendar)"]], q.edt)}</select></label>
    ${champC("pr-bot", "Dépôt du robot des offres", q.bot, 'type="text" inputmode="url" placeholder="compte/nom-du-depot"')}<p class="muet">Gardé dans ton dépôt privé.</p><p class="alerte" id="pr-err" role="alert" hidden></p><button type="button" class="gros" data-a="profilOk">Enregistrer</button></div>`, { nom: "Mon profil", haute: doigt });
  },
  profilOk: () => {
    const v = id => $("#" + id, F).value.trim(), bot = v("pr-bot").replace(/^https?:\/\/github\.com\//i, "").replace(/\.git$|\/+$/g, ""); if (bot && !/^[\w.-]+\/[\w.-]+$/.test(bot)) return dirErreur("pr-err", "Le dépôt s’écrit compte/nom-du-depot.");
    const q = { p: v("pr-p"), e: v("pr-e"), edt: +v("pr-edt"), bot }, av = photo(); if (JSON.stringify(q) === JSON.stringify(S.pr)) return fermer(); S.pr = q; garder(); fermer(); PAGES.at(-1)?.redessine?.(); dire("Profil enregistré", av); setTimeout(() => { NEUF.enAttente = true; }, 7000); // les autres écrans suivent quand « Annuler » n'est plus proposé
  },
  jeton: () => {
    if (exemple()) return ACT.connecter(); empiler(); const u = "https://github.com/settings/personal-access-tokens";
    feuille(`${fTete("Remplacer le jeton")}<div class="f-corps f-txt"><p>Sur GitHub, ouvre <a href="${u}" target="_blank" rel="noopener noreferrer">tes jetons</a> et renouvelle celui du Hub : accès à <b translate="no">${esc(GH.cfg.depot)}</b> seulement, droit « Contents : Read and write ». Colle-le ici.</p>${champC("jt-j", "Nouveau jeton", "", 'type="password" placeholder="github_pat_…"')}${champC("jt-c", "Ton code de protection", "", 'type="password"')}<p class="alerte" id="jt-err" role="alert" hidden></p><button type="button" class="gros" data-a="jetonOk">Remplacer</button><p class="muet">Il reste chiffré sur cet appareil. Tes données et ce qui attend d’être envoyé ne bougent pas.</p></div>`, { nom: "Remplacer le jeton", haute: doigt });
  },
  jetonOk: async b => {
    const j = $("#jt-j", F).value.trim(), c = $("#jt-c", F).value; if (!j || !c) return dirErreur("jt-err", j ? "Il manque ton code de protection." : "Il manque le nouveau jeton.");
    dirErreur("jt-err", ""); b.disabled = true; b.textContent = "Vérification…"; try { await PONT_GEN.changerJeton(j, c); fermer(); dire("Jeton remplacé"); } catch (e) { b.disabled = false; b.textContent = "Remplacer"; dirErreur("jt-err", e.message); }
  },
  copieD: () => {
    if (exemple()) return dire("C’est un exemple : il n’y a rien à copier."); PONT_GEN.preparerCopie();
    feuille(`${fTete("Télécharger une copie")}<div class="f-corps f-txt"><p><b>Ce fichier n’est pas chiffré.</b> Toute personne qui l’ouvre peut le lire. Range-le en lieu sûr.</p><p>Il contient ton calendrier, ton réseau, tes cours, ton suivi des offres, tes projets, ton profil, tes valeurs suivies et la liste de tes briefs, avec leurs résumés. Si tu tiens ton patrimoine ici, il y est aussi, mais toujours fermé par son code.</p><p>Tes PDF et tes documents n’y sont pas : ils sont dans ton dépôt.</p><button type="button" class="gros" data-a="copieOk">${P("envoi")}Télécharger quand même</button></div>`, { nom: "Télécharger une copie" });
  },
  copieOk: async () => { const r = await PONT_GEN.copie(); if (!r) return; fermer(); dire(r === "partage" ? "Copie enregistrée" : "Copie téléchargée"); }
});
Object.assign(CH, {
  rgV: i => { S.rg.v = +i.value; garder(); PAGES.at(-1).redessine(); }, prEdt: i => { i.parentElement.querySelector("b").textContent = +i.value ? "SKEMA" : "Aucun import"; },
  rgL: async i => { S.rg.l = i.value; garder(); dire(exemple() ? "La langue change…" : "La langue change. Ton code sera redemandé."); await attendreCache(); setTimeout(() => location.reload(), exemple() ? 500 : 1400); }, // l'app se relit dans l'autre langue, comme avant
  rgB: i => { S.b4 = i.value; poserOng(); garder(); PAGES.at(-1).redessine(); barre(); }, rgS: i => { ACT.affCal({ dataset: { k: i.value } }); PAGES.at(-1)?.redessine?.(); }
});

Object.assign(PAGE, { patrimoine: pagePatrimoine, documents: pageDocs, reglages: pageReglages, briefs: listeBriefs, offres: pageOffres, reseau: b => pageReseau(b?.dataset?.v, b?.dataset?.s), contacts: () => pageReseau("annuaire") });
