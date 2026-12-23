/* ---------- le pont : entre les données de app.js (D, M, GH, sauver…) et l'interface ---------- */
/* Un domaine (calendrier, réseau, offres…) s'inscrit par PONT.ajouter({ donnees, etat, ecrire }) :
   - donnees(R) : ce que l'écran affiche, tiré de D ; rendu une fois par création de l'interface, sans rien modifier ;
   - etat() : la part de S qui vient des données (ce que tu peux changer) ;
   - ecrire : { cle: (avant, apres, S) => … } appelé par garder() quand S[cle] a changé ; il modifie D puis appelle sauver().
   Ainsi « Annuler », qui remet S comme avant, enregistre aussi l'annulation. */
const sansAccents = s => String(s ?? "").replace(/æ/gi, "ae").replace(/œ/gi, "oe").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const PONT = {
  domaines: [], vu: {}, fusions: {}, // fusions : par jeu, comment réunir cet appareil et le dépôt quand la règle générale (fusion, app.js) ne suffit pas
  ajouter: d => { PONT.domaines.push(d); },
  id: p => `${p}-${[...crypto.getRandomValues(new Uint8Array(6))].map(x => "abcdefghijklmnopqrstuvwxyz0123456789"[x % 36]).join("")}`,
  donnees() { const R = {}; for (const d of PONT.domaines) if (d.donnees) Object.assign(R, d.donnees(R)); return R; },
  etat() { return Object.assign({}, ...PONT.domaines.map(d => d.etat?.() || {})); },
  // Préférences d'affichage : rien de personnel, gardées en clair sur cet appareil
  PREFS: ["jour", "sem", "vue", "per", "pv", "taille", "ms", "zs", "ti", "carte", "pays", "pa"],
  prefs() { const p = LS.lire("hub.interface", {}) || {}; return Object.fromEntries(PONT.PREFS.filter(k => p[k] != null).map(k => [k, PONT.CODES[k]?.lire(p[k]) ?? p[k]])); },
  CODES: {}, // une préférence qui porte un nom choisi par toi ne se garde pas en clair : { nom: { lire, ecrire } }
  depart(S) { PONT.vu = {}; for (const d of PONT.domaines) for (const k of Object.keys(d.ecrire || {})) PONT.vu[k] = JSON.stringify(S[k]) ?? "null"; return PONT.vu; },
  // vu : l'état de départ de l'écran qui enregistre. S'il a été refait entre-temps (partage resté ouvert…), seul son propre changement est écrit, et le nouvel écran se relit.
  garder(S, vu = PONT.vu) {
    let n = 0; for (const d of PONT.domaines) for (const [k, f] of Object.entries(d.ecrire || {})) {
      const j = JSON.stringify(S[k]) ?? "null"; if (j === vu[k]) continue;
      const avant = JSON.parse(vu[k]); vu[k] = j; n++; f(avant, JSON.parse(j), S);
    }
    if (vu !== PONT.vu) { if (n) NEUF.relire(); return; }
    LS.ecrire("hub.interface", Object.fromEntries(PONT.PREFS.filter(k => S[k] != null).map(k => [k, PONT.CODES[k]?.ecrire(S[k]) ?? S[k]])));
  },
  ferme: () => document.querySelector("#verrou").classList.contains("vu"),
  // L'état de la synchronisation, en deux mots : { t: texte, k: "ok" | "envoi" | "souci" | "demo", att: les jeux pas encore envoyés }
  // En cas de souci, q dit d'où il vient : "hors" (pas de réseau), "jeton" (refusé ou expiré), "acces" (droits, dépôt introuvable), "github" (le reste)
  synchro() {
    const L = Object.keys(JEUX).filter(n => JEUX[n].prive && M[n]), att = S.demo ? [] : L.filter(n => M[n].attente), n = att.length;
    if (S.demo) return { t: "Exemple, rien n’est enregistré", k: "demo", att };
    if (ACTU.en) return { t: "Mise à jour…", k: "envoi", att };
    const E = L.map(n => M[n].erreur).filter(Boolean), q = navigator.onLine === false ? "hors" : !E.length ? "" : E.some(e => /^Jeton/.test(e)) ? "jeton" : E.every(e => /^Pas de connexion/.test(e)) ? "hors" : E.some(e => /^(Accès|Introuvable)/.test(e)) ? "acces" : "github";
    if (q) return { t: q === "hors" ? n ? "Hors ligne, tes ajouts partiront plus tard" : "Hors ligne" : q === "jeton" ? "Jeton refusé ou expiré" : q === "acces" ? "GitHub refuse l’accès" : n ? "Pas encore enregistré" : "Données pas à jour", k: "souci", q, att };
    return n ? { t: "Enregistrement…", k: "envoi", att } : { t: "Enregistré", k: "ok", att };
  }
};

/* ---------- la nouvelle interface dans la page ---------- */
const NEUF = {
  bleu: false, // la barre de l'iPhone au-dessus d'un aplat bleu
  ui: null, hote: null, enAttente: false, interne: false,
  actif: () => !new URLSearchParams(location.search).has("ancien"), // ?ancien : l'affichage d'avant, en secours
  // Les anciennes adresses (#/bot…) mènent aux nouveaux écrans ; celles sans équivalent s'ouvrent dans une page
  VUES: { accueil: "accueil", calendrier: "cal", marche: "marche", bibliotheque: "briefs", reseau: "reseau", bot: "offres", patrimoine: "patrimoine", documents: "documents", sites: "sites", reglages: "reglages" },
  demarrer() { document.body.classList.add("interface"); NEUF.construire(null); addEventListener("visibilitychange", () => { if (!document.hidden) NEUF.jour(); }); setInterval(() => { NEUF.jour(); if (NEUF.enAttente) NEUF.relire(); }, 1500); },
  construire(reprise) {
    const app = document.querySelector(".app"), h = document.createElement("div"); h.id = "interface"; NEUF.ui?.detruire(); NEUF.date = isoJour(new Date()); NEUF.enAttente = false; S.vue = "";
    const racine = h.attachShadow({ mode: "open" }); app.slot = "ancien"; h.append(app); if (NEUF.hote) NEUF.hote.replaceWith(h); else document.body.prepend(h); NEUF.hote = h;
    try { NEUF.ui = creerInterface(racine, h, PONT.donnees(), reprise); suivreLangue(racine); }
    catch (e) { console.error(e); if (reprise) return NEUF.construire(null); NEUF.secours(); }
  },
  /* Filet de sécurité : si la nouvelle interface ne peut pas s'afficher, celle d'avant prend le relais */
  secours() {
    const app = document.querySelector(".app"); app.removeAttribute("slot"); NEUF.hote.replaceWith(app); NEUF.hote = NEUF.ui = null; NEUF.enPanne = true; document.body.classList.remove("interface");
    aller(vuesVisibles()[0]); toast("Affichage de secours : la nouvelle interface n’a pas pu s’ouvrir");
  },
  /* Les données ont changé (autre appareil, robot, « Actualiser ») : l'interface est refaite au même endroit. Pendant une
     saisie ou une lecture, elle attend. */
  relire() { if (!NEUF.ui) return; if (NEUF.ui.occupe()) { NEUF.enAttente = true; return; } NEUF.construire(NEUF.ui.position()); },
  jour() { if (NEUF.ui && NEUF.date !== isoJour(new Date())) NEUF.relire(); }, // minuit est passé
  barre(bleu) { if (NEUF.bleu !== !!bleu) { NEUF.bleu = !!bleu; if (NEUF.ui) couleurBarre(); } },
  prend(id) {
    if (!NEUF.ui || NEUF.interne || (id && id === S.vue)) return false; // une vue d'avant déjà ouverte se redessine sur place
    const avant = S.vue; if (location.hash) history.replaceState(null, "", location.pathname + location.search); // le même lien doit pouvoir resservir
    NEUF.VUES[id] && !(avant && id === "reglages") ? NEUF.ui.vers(NEUF.VUES[id]) : NEUF.ui.ancienne(id); return true; // d'une vue d'avant, « Réglages » mène à ceux d'avant : elle parle de leurs cartes
  },
  ancien(id) { NEUF.interne = true; if (!S.vue) NEUF.trace = NEUF.empreinte(); try { aller(id); } finally { NEUF.interne = false; } }, // la vue d'avant, dans la page que l'interface vient d'ouvrir
  finAncien() { S.vue = ""; fermerFiche(); univActif(false); if (NEUF.trace !== NEUF.empreinte()) setTimeout(NEUF.relire, 430); }, // elle a changé quelque chose : la nouvelle interface suit, une fois la page partie
  empreinte: () => hache(JSON.stringify([R, MODIFS, Object.keys(JEUX).map(n => M[n]?.source), tab(ARBRE.items).map(x => x.path), PAT.etat, PAT.sha, BOT.donnees?.etat?.last_run, D.market?.derniere_maj])) // ce que ses boutons peuvent changer
};
