/* ---------- profil, réglages, connexion, copie des données ---------- */
/* Où va chaque réglage : le thème, le verrouillage, la langue et les cours à l'ouverture dans R (hub.reglages, partagés avec
   l'ancienne vue) ; le quatrième onglet dans les préférences de l'interface ; le profil dans data/profil.json (dépôt privé). */
const PONT_GEN = {
  THEMES: { light: "clair", dark: "nuit", auto: "auto" }, EDT: "SKEMA (page My Calendar)", occupe: false, coffre: null,
  ouverte: () => S.vue, // la vue d'avant affichée, s'il y en a une (dans l'interface, S est autre chose)
  masquees: () => tab(R.masquees), // les vues que les réglages d'avant ont masquées
  jeux: () => Object.keys(JEUX).filter(n => JEUX[n].prive && M[n]),
  nomJeu: n => ({ projects: "Projets et sites", networking: "Réseau", courses: "Cours", calendrier: "Calendrier", "morning-brief": "Briefs", offres: "Offres", "marche-perso": "Marché", profil: "Profil", annuaire: "Annuaire", patrimoine: "Patrimoine" })[n] || JEUX[n].nom,
  nombre: x => Number.isFinite(x) ? x : null, // un champ attendu en nombre et qui n'en est pas un ne passe pas à l'écran
  date(s) { const d = s ? new Date(s) : null; return d && !isNaN(d) ? `${isoJour(d)}T${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}` : /^\d{4}-\d\d-\d\d(T\d\d:\d\d)?/.exec(s || "")?.[0] || ""; }, // une date illisible ne passe pas telle quelle à l'écran
  /* Ce qui n'est pas parti (réseau coupé, GitHub en panne) repart tout seul, et ce qui n'a pas pu être lu est relu */
  async reprendre() {
    if (S.demo || !GH.pret || PONT_GEN.occupe || ACTU.en || navigator.onLine === false) return;
    const L = PONT_GEN.jeux().filter(n => M[n].erreur && !M[n].envoi && !/^Jeton/.test(M[n].erreur)); if (!L.length) return; // un jeton refusé le restera : on ne frappe pas à la porte toutes les minutes
    PONT_GEN.occupe = true; try { await Promise.all(L.map(n => M[n].attente ? envoyer(n) : chargerJeu(n))); } finally { PONT_GEN.occupe = false; }
    rendreNav(); if (L.some(n => !M[n].erreur)) NEUF.relire();
  },
  /* « Actualiser » : ce qui attend part d'abord, puis tout est relu */
  async actualiser() {
    if (S.demo) return toast("C'est un exemple : il n'y a rien à relire"); if (ACTU.en || PONT_GEN.occupe) return;
    if (navigator.onLine === false) return toast("Pas de connexion. Tu vois la dernière copie gardée ici.");
    PONT_GEN.occupe = true; try { await Promise.all(PONT_GEN.jeux().filter(n => M[n].attente && !M[n].envoi).map(n => envoyer(n))); } finally { PONT_GEN.occupe = false; }
    if (PAT.etat === "ouvert") PAT.attente ? patEnvoyer() : patRelire().then(x => PATRI.change(x)); // le coffre aussi
    await actualiserTout();
  },
  /* Un jeton expire. Le remplacer sur place garde tout : la copie, ce qui attend, le code de protection. */
  async changerJeton(jeton, code) {
    try { await dechiffrer(GH.cfg.jetonChiffre, code); } catch { throw new Error("Ce n’est pas ton code de protection."); }
    try { await (await GH.api("", { jeton })).json(); await GH.api("contents/data" + GH.ref(), { jeton }).catch(e => { if (e.status !== 404) throw e; }); } // 404 : dépôt encore vide
    catch (e) { throw new Error(e.status === 401 ? "GitHub refuse ce jeton. Vérifie qu’il est copié en entier." : e.status === 404 || e.status === 403 ? `Ce jeton n’a pas accès à ${GH.cfg.proprietaire}/${GH.cfg.depot}.` : "Pas de connexion. Réessaie quand tu as du réseau."); }
    GH.cfg = { ...GH.cfg, jetonChiffre: await chiffrer({ jeton }, code), code_v: 2 }; GH.jeton = jeton; LS.ecrire("hub.depot", GH.cfg); PONT_GEN.actualiser();
  },
  /* Verrouiller : attend la fin d'un envoi en cours, sinon verrouiller() ne ferait rien sans le dire */
  async verrouiller() { for (let i = 0; i < 40 && Object.values(M).some(m => m?.envoi); i++) await attendre(250); return verrouiller(); },
  /* La copie : toutes les données lisibles, plus le patrimoine tel qu'il est au dépôt (il reste chiffré) */
  preparerCopie() {
    const ici = () => { const c = LS.lire("hub.cache.patrimoine", null); return estChiffre(c) ? c : c?.brouillon; }; // pas de réponse, ou plus d'accès au dépôt : la copie gardée ici
    PONT_GEN.coffre = Promise.race([GH.lire(PAT_FICHIER).then(r => r ? JSON.parse(r.texte) : ici()), attendre(6000).then(ici)]).catch(ici);
  },
  async copie() {
    const coffre = await PONT_GEN.coffre; // sa lecture peut durer plus que la feuille : sans attendre, la copie partirait sans lui
    const donnees = Object.fromEntries(PONT_GEN.jeux().map(n => [n, D[n]])), nom = `hub-copie-${isoJour(new Date())}.json`;
    const f = new File([JSON.stringify({ hub_copie: 1, le: new Date().toISOString(), donnees, ...(estChiffre(coffre) ? { patrimoine_chiffre: coffre } : {}) }, null, 1)], nom, { type: "application/json" });
    if (matchMedia("(pointer:coarse)").matches && navigator.canShare?.({ files: [f] })) try { await navigator.share({ files: [f] }); return "partage"; } catch (e) { if (e.name === "AbortError") return ""; }
    telecharger(nom, await f.text()); return "fichier";
  }
};
PONT.PREFS.push("b4"); // le quatrième onglet : un choix d'affichage, propre à cet appareil
addEventListener("online", () => PONT_GEN.reprendre());
addEventListener("offline", () => { if (NEUF.ui) rendreNav(); });
document.addEventListener("visibilitychange", () => { if (!document.hidden) PONT_GEN.reprendre(); });
setInterval(() => { if (!document.hidden) PONT_GEN.reprendre(); }, 60000);
PONT.ajouter({
  donnees(R) {
    const date = PONT_GEN.date;
    return { maj: { marche: date(D.market?.derniere_maj), offres: date(BOT.donnees?.etat?.last_run) || isoJour(new Date()), reseau: REGLES.releve(D.networking?.jour?.genere_at || D.networking?.maj, D.networking?.jour?.date), brief: R.briefs?.[0]?.d || "" }, profil: { p: PROFIL().prenom || "", e: PROFIL().ecole || "" } };
  },
  etat: () => ({
    th: Object.keys(PONT_GEN.THEMES).find(k => PONT_GEN.THEMES[k] === R.theme) || "auto", mm: R.patMasque ? 1 : 0, bilan: [],
    rg: { am: R.marche.auto === false ? 0 : 1, v: R.verrouMin || 15, l: LANGUE() },
    pr: { p: PROFIL().prenom || "", e: PROFIL().ecole || "", edt: importSkema() ? 1 : 0, bot: PROFIL().depot_bot || "" }
  }),
  ecrire: {
    th(avant, apres) { R.theme = PONT_GEN.THEMES[apres] || "auto"; sauverReglages(); appliquerTheme(); },
    rg(avant, apres) {
      if (apres.v !== avant.v) { R.verrouMin = apres.v; activite(); }
      if (!!apres.am !== !!avant.am) R.marche.auto = !!apres.am;
      if (apres.l !== avant.l) R.langue = apres.l;
      sauverReglages();
    },
    pr(avant, apres) {
      const P = D.profil = { ...PROFIL(), version: 1 }, mis = (k, v) => { P[k] = v; };
      if (apres.p !== avant.p) mis("prenom", apres.p); if (apres.e !== avant.e) mis("ecole", apres.e); if (apres.edt !== avant.edt) mis("import_edt", apres.edt ? "skema" : "");
      if (apres.bot !== avant.bot) { mis("depot_bot", apres.bot); BOT.erreur = ""; if (GH.pret) lireBot(true).then(() => NEUF.relire()).catch(() => {}); }
      sauver("profil"); appliquerProfil();
    }
  }
});
