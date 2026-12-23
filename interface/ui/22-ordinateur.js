/* ---------- la version ordinateur : même app, même données, autre disposition ---------- */
const compte = k => k === "documents" ? String(DOCS.filter(d => sans(ouD(d)).startsWith("a trier")).length || "") : ({ reseau: String(ACTIONS.filter(a => !faite(a)).length || ""), offres: String(NEUVES.filter(o => !stO(o)).length || "") })[k] || "";
const LARGE = 1240; // en dessous, l'écran d'ordinateur est montré réduit
const mesurer = () => {
  const s = $("#scene"), t = $("#tel"); if (!pc) { t.style.cssText = ""; s.classList.remove("reduit"); return; }
  const q = getComputedStyle(s), L = innerWidth - parseFloat(q.paddingLeft) - parseFloat(q.paddingRight), H = innerHeight - parseFloat(q.paddingTop), k = L >= LARGE ? 1 : Math.max(L / LARGE, L < 560 ? .62 : .5); s.classList.toggle("reduit", k < 1); // sans la barre d'état de l'iPad
  t.style.cssText = k < 1 ? `width:${LARGE}px;height:${H / k}px;transform:scale(${k});margin:0 ${-LARGE * (1 - k)}px ${-H * (1 / k - 1)}px 0` : "";
};
/* Passer du téléphone à l'ordinateur et retour (fenêtre redimensionnée, iPad qu'on tourne) : les pages ouvertes et la fiche restent, à leur place, avec ce qu'on y a tapé */
const ecran = v => {
  if (pc === v) return; const fiche = F.classList.contains("la"), Y = PAGES.map(p => $$(".defile", p).map(z => [z, z.scrollTop])); HOTE.classList.add("sans-mvt");
  pc = v; $("#scene").classList.toggle("pc", pc); $("#scene").classList.toggle("volet", pc && fiche); mesurer(); if (pc && ong === "tout") aller("accueil");
  const bas = PAGES[0], cle = bas && (bas.ancien ? "@" + PONT_GEN.ouverte() : CLES_P[bas.getAttribute("aria-label")]), fixe = !!bas && !pc && cle === S.b4; // sur téléphone, le quatrième onglet garde la barre du bas
  if (bas) { bas.classList.toggle("fixe", fixe); fixe ? bas.dataset.ong = cle : bas.removeAttribute("data-ong"); }
  place = COTE.some(c => c[0] === cle) ? cle : ong; C.peint.clear(); if (C.vue === "mois") vueCal("mois"); /* le mois n'est pas dessiné au même endroit */ RENDU[ong](); PAGES.forEach((p, i) => { p.redessine?.(); Y[i].forEach(([z, y]) => { z.scrollTop = y; }); }); barre(); caler();
  $("#voile").classList.toggle("la", !pc && fiche); fond(); $("#pages").inert = !pc && fiche; if (!pc && fiche) $("#vues").inert = $("#barre").inert = true;
  if (fiche && REFAIRE && !F.contains(racine.activeElement)) refaire(REFAIRE, $(".f-corps", F)?.scrollTop || 0); $("#scene").scrollLeft = pc && fiche ? 1e4 : 0; peindreEtat(); setTimeout(() => HOTE.classList.remove("sans-mvt"), 60);
};
Object.assign(ACT, {
  lieu: b => { const k = b.dataset.k; fermer(); while (PAGES.length) { PAGES.at(-1).source = null; retour(); } if (RENDU[k]) { if (k !== ong) aller(k); place = k; } else { place = k; PAGE[k](b); } barre(); }
});
addEventListener("keydown", e => { // au clavier, comme dans une app d'ordinateur
  if (!pc || clos() || dialogue() || e.metaKey || e.ctrlKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(cible(e).tagName)) return;
  const k = e.key.toLowerCase(), v = { j: "jour", s: "semaine", m: "mois" }[k];
  if (k === "n" || k === "/") touche = null; if (k === "n") { e.preventDefault(); ajouter(); } else if (k === "/") { e.preventDefault(); if ($("#rech")) return $("#rech").select(); ACT.chercher({ dataset: { k: "tout" } }); }
  else if (ong === "cal" && !PAGES.length && v) vueCal(v); else if (ong === "cal" && !PAGES.length && k === "a") ACT.auj();
});
