/* ---------- les robots : ce que montre l'app pendant qu'ils travaillent (le vrai suivi est dans pont/45-robots.js) ---------- */
const ROBOTS = {
  marche: { fin: "Cours à jour", suite: "Tu peux continuer, les cours changeront tout seuls." },
  offres: { fin: "Recherche terminée", suite: "Tu peux fermer l’app, le robot continue sans elle." }
};
const robE = k => PONT_ROBOTS.E[k], robEn = k => PONT_ROBOTS.actif(k);
const btActu = k => `<button type="button" class="actu ${robEn(k) || (k === "offres" && (PONT_OFFRES.relit || R0.robot.etat === "lecture")) ? "tourne" : ""}" data-a="actualiser" data-k="${k}" ${robEn(k) && k === "marche" ? "disabled" : ""}>${P("actu")}Actualiser</button>`;
const dureeR = ms => { const s = Math.max(0, Math.round(ms / 1e3)), m = Math.floor(s / 60); return m < 1 ? `${s} s` : m < 10 ? `${m} min ${pad(s % 60)} s` : duree(m); };
const environ = ms => ms < 5e4 ? "moins d’une minute" : `environ ${duree(Math.max(1, Math.round(ms / 6e4)))}`;
/* Ce qui bloque, et quoi faire : [titre, phrase, aide pour le jeton ?] */
const souciR = (k, r) => {
  const dep = esc(PONT_ROBOTS.R[k].depot() || ""), T = "Le robot n’est pas parti", F1 = "Le robot s’est arrêté";
  return { demo: [T, "C’est un exemple : il n’y a pas de robot à lancer ici."], depot: [T, "Aucun robot n’est relié : indique son dépôt dans ton profil, dans les Réglages."],
    jeton: [T, "Il manque le jeton « Hub robot », qui donne le droit de le lancer.", 1], droit: [T, `Le jeton « Hub robot » n’a pas ce droit : donne-lui « Actions : Read and write » sur ${dep}.`, 1], expire: ["GitHub refuse le jeton", "Il est expiré ou retiré : crée-en un nouveau, puis colle-le dans l’app.", 1],
    reseau: [T, "Pas de connexion : réessaie quand tu as du réseau."], arrete: [T, `GitHub l’a sans doute mis en pause : réactive-le dans l’onglet Actions de ${dep}.`], github: [T, `GitHub ne répond pas bien (erreur ${r.code}) : réessaie dans quelques minutes.`],
    absent: [T, "GitHub n’a pas pris la demande : réessaie dans quelques minutes."], perdu: ["Le robot ne donne plus de nouvelles", "Regarde où il en est sur GitHub, ou relance-le plus tard."],
    annule: [F1, "Le passage a été annulé sur GitHub. Tu peux le relancer."], rate: [F1, `${r.nom && !/^Le robot/.test(r.nom) ? `Il a échoué à l’étape « ${esc(r.nom)} ». ` : ""}Relance-le. Si ça recommence, regarde le détail sur GitHub.`] }[r.pourquoi] || [T, "Réessaie dans quelques minutes."];
};
const finR = (k, r) => { // ce que le passage a donné, sans rien supposer
  const en = r.duree > 1000 ? ` en ${dureeR(r.duree)}` : ""; if (!r.lu) return "Son résultat n’a pas pu être lu : il sera là à la prochaine ouverture.";
  if (!r.neuf) return k === "marche" ? "Rien de nouveau : tu avais déjà les derniers cours." : "La liste n’a pas changé.";
  return k === "marche" ? `Mis à jour${en}.` : r.nb ? `${maj1(pl(r.nb, "nouvelle offre", "nouvelles offres"))}${en}.` : `Pas de nouvelle offre cette fois.`;
};
const bandeRob = k => {
  const r = robE(k), R = ROBOTS[k]; if (!r) return ""; const x = `<button type="button" class="ic" data-a="robOk" data-k="${k}" aria-label="Fermer">${P("croix")}</button>`;
  if (r.e === "fini") return `<div class="rob fini"><span>${P("ok")}<b>${R.fin}</b></span><p>${finR(k, r)}</p>${x}</div>`;
  if (r.e === "echec") { const [t, m, aide] = souciR(k, r), b = [aide && `<button type="button" class="lien" data-a="robAide">Comment faire${P("droite")}</button>`, r.lien && `<a class="lien" href="${esc(r.lien)}" target="_blank" rel="noopener noreferrer">Voir sur GitHub${P("droite")}</a>`].filter(Boolean).join(""); return `<div class="rob fini souci"><b>${t}</b><p>${colle(m)}</p>${b ? `<div class="rob-b">${b}</div>` : ""}${x}</div>`; }
  const t = Date.now() - r.d, nom = { envoi: "Demande envoyée à GitHub", file: "Le robot va démarrer", lecture: "Lecture du résultat" }[r.e] || r.nom || "Le robot travaille";
  const q = r.e === "lecture" ? 1 : r.e !== "cours" ? 0 : r.hab ? Math.min(.96, t / r.hab) : r.sur ? r.n / r.sur : 0; // le temps passé sur la durée habituelle ; à défaut, les étapes finies
  const p = r.e === "envoi" ? "Un instant." : r.coupe ? "Pas de connexion : le robot continue, le suivi reprendra tout seul." : `Depuis ${dureeR(t)}${!r.hab ? "" : t > r.hab * 1.3 ? `, plus long que d’habitude (${environ(r.hab)})` : `, d’habitude ${environ(r.hab)}`}. ${R.suite}`;
  return `<div class="rob"><b>${esc(nom)}</b><i><u style="width:${(q * 100).toFixed(1)}%"></u></i><p>${p}</p></div>`;
};
const peindreRob = k => $$(`[data-rob="${k}"]`).forEach(z => { const h = bandeRob(k); if (z.html !== h) z.innerHTML = z.html = h; });
const redessineRob = k => { if (k === "marche" && ong === "marche") RENDU.marche(); const p = PAGES.at(-1); if (p?.classList.contains("racine")) p.redessine?.(); peindreRob(k); };
const sousLesYeux = k => $$(`[data-rob="${k}"]`).some(z => { const b = z.getBoundingClientRect(); return b.height > 0 && b.top >= 0 && b.bottom <= innerHeight; });
/* Le pont prévient à chaque changement d'état ; entre deux, seul le temps passé avance */
PONT_ROBOTS.voir = k => {
  const r = robE(k); redessineRob(k);
  if (r?.e === "fini") dire(!r.lu ? "Le robot a fini" : k === "marche" ? r.neuf ? "Cours mis à jour" : "Les cours n’ont pas changé" : r.nb && r.neuf ? pl(r.nb, "nouvelle offre", "nouvelles offres") : "Pas de nouvelle offre"); else if (r?.e === "echec" && !r.auto && !sousLesYeux(k)) dire(souciR(k, r)[0]);
};
setInterval(() => { for (const k in ROBOTS) if (robEn(k)) peindreRob(k); }, 1000);
PONT_ROBOTS.reprendre();
Object.assign(ACT, {
  actualiser: async b => {
    if (b.dataset.k === "marche") return PONT_ROBOTS.lancer("marche"); if (PONT_OFFRES.relit) return;
    const f = PONT_OFFRES.relire(); PAGES.at(-1)?.redessine?.(); const r = await f; // l'interface a pu être refaite : c'est la nouvelle qui parle
    NEUF.ui?.dire({ neuf: "Liste à jour", pareil: "Le robot n’est pas repassé depuis", demo: "C’est un exemple : il n’y a pas de liste à relire", panne: "La liste n’a pas pu être relue" }[r] || "La liste du robot n’a pas pu être lue");
  },
  robotO: () => PONT_ROBOTS.lancer("offres"), robotM: () => PONT_ROBOTS.lancer("marche"), robOk: b => PONT_ROBOTS.oublier(b.dataset.k),
  robAide: () => { // les droits du jeton : une fois par appareil
    const L = [...new Set([depotBot(), depotApp()].filter(Boolean))].map(d => `<b>${esc(d)}</b>`).join(" et ");
    feuille(colle(`${fTete("Donner le droit à l’app")}<div class="f-corps"><ol class="aide-r"><li>Ouvre <a href="https://github.com/settings/personal-access-tokens" target="_blank" rel="noopener noreferrer">tes jetons GitHub</a> et choisis « Hub robot ». S’il n’existe pas, crée-le avec ce nom.</li><li>Dans « Repository access », coche ${L || "le dépôt du robot"}.</li><li>Dans « Permissions », mets <b translate="no">Contents</b> sur « Read-only » (lire les offres) et <b translate="no">Actions</b> sur « Read and write » (lancer le robot).</li><li>${GH.jetonRobot ? "Enregistre avec « Update » : rien à recoller ici. Si GitHub te donne un nouveau jeton, colle-le dans l’app." : "Copie le jeton, puis colle-le dans l’app, carte « Robot du marché »."}</li></ol><button type="button" class="gros${GH.jetonRobot ? " vide" : ""}" data-a="robJeton">${GH.jetonRobot ? "Changer le jeton" : "Coller le jeton"}</button></div>`), { nom: "Droits du robot" });
  },
  robJeton: () => { fermer(); pageAncienne("reglages"); setTimeout(() => document.querySelector("#r-robot")?.scrollIntoView({ block: "start" }), 350); }
});
