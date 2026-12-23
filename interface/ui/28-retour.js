/* ---------- le « Retour » du navigateur, d'Android ou de la souris ferme ce qui est ouvert, au lieu de quitter l'app ---------- */
/* Chaque niveau ouvert (un autre écran que l'Accueil, une page, une fiche) pose une entrée dans l'historique : { hub : combien
   de niveaux, rang : sa place }. Rien d'autre n'y est écrit. Un niveau fermé à l'écran laisse une entrée morte, que « Retour »
   saute. L'app installée sur iPhone n'a pas de bouton « Retour » : elle garde ses gestes, on n'y touche pas. */
if (navigator.standalone !== true) {
  const socle = p => !!p.dataset.ong || (pc && p === PAGES[0] && (p.classList.contains("racine") || place[0] === "@")); // l'écran choisi dans le menu
  const niveau = () => (F.classList.contains("la") ? 1 + FP.length : 0) + PAGES.filter(p => !socle(p)).length + (ong !== "accueil" || PAGES.some(socle) ? 1 : 0);
  const reculer = () => { const p = PAGES.at(-1); if (F.classList.contains("la")) FP.length ? ACT.fRetour() : fermer(); else if (p && !socle(p)) retour(); else NEUF.ui.vers("accueil"); };
  const suivre = () => {
    if (clos() || !NEUF.ui) return; const n = niveau(); let e = history.state;
    if (e?.hub == null) { NEUF.rang = (NEUF.rang ?? -1) + 1; e = { hub: NEUF.rang ? n : 0, rang: NEUF.rang }; history.replaceState(e, ""); }
    if (e.hub > n) history.replaceState({ hub: n, rang: e.rang }, ""); else for (let h = e.hub; h < n; ) history.pushState({ hub: ++h, rang: ++NEUF.rang }, "");
  };
  if (history.state?.hub != null) NEUF.rang = history.state.rang; // page relue
  const oeil = new MutationObserver(suivre); oeil.observe(F, { attributes: true, attributeFilter: ["class"], childList: true }); oeil.observe($("#pages"), { childList: true }); oeil.observe($("#barre"), { childList: true });
  FIN.signal.addEventListener("abort", () => oeil.disconnect()); setTimeout(suivre, 0);
  addEventListener("popstate", e => {
    const s = e.state; if (s?.hub == null) return void setTimeout(suivre, 0); // un lien « #/… » d'une vue d'avant
    const arriere = s.rang < NEUF.rang; NEUF.rang = s.rang; if (clos()) return;
    if (!arriere) return suivre(); // « Suivant » ne rouvre rien
    if (dialogue()) { document.querySelector("dialog[open]").close(); return suivre(); }
    if (niveau() <= s.hub) return history.back(); // entrée morte
    for (let i = 0; i < 9 && niveau() > s.hub; i++) reculer(); suivre();
  });
}
