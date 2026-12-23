/* ---------- départ ---------- */

racine.addEventListener("click", e => { if (e.timeStamp < fige && !(pc && e.target.closest?.("#barre"))) { e.preventDefault(); e.stopPropagation(); } }, true); // un double appui n'agit pas sur ce qui vient de s'ouvrir
racine.addEventListener("click", e => { const b = e.target.closest("[data-a]"); if (!b || b.disabled || b.type === "checkbox") return; if (!F.contains(b) && b.id !== "voile") touche = b; ACT[b.dataset.a]?.(b, e); });
racine.addEventListener("change", e => { const i = e.target; if (i.dataset.a === "faite") { oublier(); const c = i.dataset.id, k = S.faits.indexOf(c); i.checked ? k < 0 && S.faits.push(c) : k >= 0 && S.faits.splice(k, 1); garder(); setTimeout(() => { C.peint.clear(); RENDU[ong](); }, 260); } else if (i.dataset.a) ACT[i.dataset.a]?.(i, e); else if (i.dataset.c && (doigt || i.dataset.tape) && /^(date|time)$/.test(i.type)) { if (i.value) i.parentElement.firstChild.textContent = i.type === "date" ? maj1(court(i.value)) : i.value; i.dataset.change = 1; } // la roue reste ouverte : on valide quand elle se ferme
  else if (i.dataset.c) CH[i.dataset.c]?.(i); });
racine.addEventListener("pointerdown", e => { // une heure tapée au clavier est validée avant le clic, et le bouton qui bouge reçoit quand même ce clic
  const a = racine.activeElement, b = e.target.closest?.("#feuille [data-a]"), souris = e.pointerType === "mouse"; if (!a?.dataset?.change) return;
  if (!b) { const l = e.target.closest?.("#feuille label, #feuille input, #feuille textarea"); if (l && !l.contains(a) && !souris) a.blur(); return; } // au doigt, la fiche se redessine avant que le champ touché s'ouvre
  const s = ["a", "k"].filter(x => b.dataset[x] != null).map(x => `[data-${x}="${b.dataset[x]}"]`).join("");
  a.blur(); const n = $(s, F); if (!n || racine.elementFromPoint(e.clientX, e.clientY)?.closest("[data-a]") === b) return; let fait = 0; const k = x => { if (cible(x).closest?.("[data-a]")) fait = 1; }, z = x => { // au doigt le vrai clic arrive après : on l'attend, sinon l'action se ferait deux fois ; un doigt qui fait défiler n'appuie pas
    removeEventListener("pointerup", z); removeEventListener("pointercancel", z); if (x.type === "pointercancel" || Math.hypot(x.clientX - e.clientX, x.clientY - e.clientY) > 10) fait = 1;
    setTimeout(() => { removeEventListener("click", k, true); if (!fait && n.isConnected) n.click(); }, souris ? 0 : 400);
  };
  addEventListener("click", k, true); addEventListener("pointerup", z); addEventListener("pointercancel", z);
}, true);
racine.addEventListener("focusout", e => { const i = e.target, v = e.relatedTarget; if (i.dataset) delete i.dataset.tape; if (i.dataset?.change) { delete i.dataset.change; if (!i.value && /^ev[DH]$/.test(i.dataset.c)) ouvrirEv(); else if (!i.value && i.dataset.c === "ajD") relire(); else CH[i.dataset.c]?.(i);
  if (v?.id && !v.isConnected) setTimeout(() => { const n = $("#" + CSS.escape(v.id), F); if (n && !F.querySelector(":focus")) n.focus({ preventScroll: true }); }, 0); } }); // le champ où l'on allait vient d'être redessiné : on y va quand même
racine.addEventListener("input", e => { const i = e.target; if (i.dataset.i === "phrase") { if (i.value === N.txt) return; if (!i.value.trim()) N.f = {}; const a = lire(N.txt, N.base), b = lire(i.value, N.base); for (const k of ["d", "h1", "c", "du"]) if (a[k] !== b[k]) delete N.f[k]; if (a.h1 != null && b.h1 != null && a.c === b.c && a.h2 - a.h1 !== b.h2 - b.h1) delete N.f.du; N.txt = i.value; relire(); } else if (i.dataset.i === "rech") $("#trouves").innerHTML = resultats(i.value); else if (i.id === "ev-n" || i.id === "ev-t") haut(i); else if (i.dataset.i === "petit") $("#petit-ok").disabled = !i.value.trim(); });
racine.addEventListener("click", e => { const i = e.target; if (i.matches?.("input[type=date],input[type=time]") && matchMedia("(pointer:fine)").matches) try { i.showPicker(); } catch {} });
addEventListener("keydown", e => {
  const ci = cible(e);
  if (clos() || dialogue()) return; // rien ne marche derrière le verrou, ni derrière une fenêtre d'avant
  if (e.key === "Enter" && ci.id === "ev-t") { e.preventDefault(); ci.blur(); return; }
  if (/^(date|time)$/.test(ci.type)) { if (e.key === "Enter") { e.preventDefault(); ci.blur(); return; } if (e.key !== "Tab" && e.key !== "Escape") ci.dataset.tape = 1; }
  if (e.key === "Enter" && ci.id === "phrase") { e.preventDefault(); ACT.ajOk(); return; }
  if (e.key === "Enter" && ci.id === "si-n") { e.preventDefault(); $("#si-u").focus(); return; }
  if (e.key === "Enter" && ci.id === "si-u") { e.preventDefault(); ACT.siteOk(); return; }
  if (e.key.toLowerCase() === "z" && (e.metaKey || e.ctrlKey) && !/INPUT|TEXTAREA/.test(ci.tagName) && $("#toast").classList.contains("la") && dire.avant) { e.preventDefault(); ACT.annuler(); return; }
  if (ci.id === "rech" && (e.key === "Enter" || e.key === "ArrowDown")) { e.preventDefault(); const b = $("#trouves [data-a]"); if (e.key === "Enter" && !pc) ci.blur(); else if (b) e.key === "Enter" ? b.click() : b.focus(); return; }
  if (/^Arrow(Up|Down)$/.test(e.key) && ci.closest?.("#trouves")) { e.preventDefault(); const L = $$("#trouves [data-a]"), i = L.indexOf(ci) + (e.key === "ArrowDown" ? 1 : -1); (i < 0 ? $("#rech") : L[i] || L.at(-1)).focus(); return; }
  if (e.key === "Escape") { F.classList.contains("la") ? fermer() : PAGES.length && !(pc && PAGES.at(-1).classList.contains("racine")) && retour(); return; }
  const pg = PAGES.at(-1); if (pg && !F.classList.contains("la") && !/INPUT|TEXTAREA|SELECT/.test(ci.tagName) && !e.metaKey && !e.ctrlKey) { if (pg === LJ?.page) return void LJ.touche(e); const u = $(".une", pg), s = { ArrowLeft: 0, ArrowRight: 1 }[e.key]; if (u && s != null) { e.preventDefault(); trier(u.dataset.k, +u.dataset.i, s); return; } }
  if (/INPUT|TEXTAREA|SELECT/.test(ci.tagName) || (F.classList.contains("la") && !pc) || PAGES.length || ong !== "cal") return;
  const s = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (s) { e.preventDefault(); if (C.vue === "mois") ACT.calPas({ dataset: { k: s } }); else { allerJour(plus(C.d, C.vue === "semaine" ? 7 * s : s), 1); peindreSem(); } }
});
$("#v-accueil").addEventListener("scroll", teinte, { passive: true });
/* L'état de l'enregistrement : au bas du menu sur ordinateur, dans l'Accueil sur téléphone quand quelque chose cloche */
const peindreEtat = () => {
  const s = PONT.synchro(), t = `<button type="button" class="sync ${s.k}" data-a="etatS">${s.t}</button>`, mis = (z, h) => { if (z && z.html !== h) z.innerHTML = z.html = h; };
  mis($("#etat"), pc ? `${t}<button type="button" class="${ACTU.en ? "tourne" : ""}" data-a="relireTout" aria-label="Actualiser">${P("actu")}</button>` : ""); mis($("#rg-etat"), ligneC1());
  const z = $("#v-accueil .haut"); if (z) { if (!$(".e", z)) z.insertAdjacentHTML("beforeend", '<span class="e"></span>'); mis($(".e", z), pc || /ok|demo/.test(s.k) || (s.k === "envoi" && !ACTU.en) ? "" : t); } // un envoi ordinaire ne se remarque pas, et l'exemple a son bandeau
};
ACT.relireTout = () => { fermer(); PONT_GEN.actualiser(); };
const GRAND = () => innerWidth >= 1000 && innerHeight >= 560;
/* Où l'on est, pour revenir au même endroit quand les données sont relues */
const CLES_P = { Offres: "offres", "Réseau": "reseau", Briefs: "briefs", Patrimoine: "patrimoine", Documents: "documents", "Mes sites": "sites", "Réglages": "reglages" };
const position = () => { const p = PAGES[0], S1 = { ...S }; for (const d of PONT.domaines) for (const k of Object.keys(d.etat?.() || {})) delete S1[k]; return { S: S1, ong, vue: C.vue, d: C.d, y: $("#v-" + ong).scrollTop, page: p && CLES_P[p.getAttribute("aria-label")], py: p && $(".defile", p)?.scrollTop, n: p?.n, f: p?.f && { ...p.f }, ch: p?.ch }; };
const reprendre = q => {
  if (q.ong !== ong && !(pc && q.ong === "tout")) aller(q.ong); $("#v-" + ong).scrollTop = q.y;
  if (!q.page) return; pc ? ACT.lieu({ dataset: { k: q.page } }) : q.page === S.b4 ? ACT.onglet({ dataset: { k: q.page }, garde: 1 }) : PAGE[q.page]();
  const p = PAGES.at(-1); if (!p) return; if (q.f && p.f) { Object.assign(p.f, q.f); const i = $("[data-f]", p); if (i) i.value = q.f.q || ""; } if (q.n) p.n = q.n; if (q.ch != null) p.ch = q.ch; p.redessine?.(); const z = $(".defile", p); if (z) z.scrollTop = q.py || 0;
};
theme(); poserOng(); batirCal(); vueCal(reprise?.vue || S.vue || "semaine"); choisir(reprise?.d >= DEBUT ? reprise.d : AUJ); RENDU.accueil(); RENDU.marche(); RENDU.tout(); barre(); fond(); if (GRAND()) ecran(true, 1);
if (reprise) { HOTE.classList.add("sans-mvt"); reprendre(reprise); fige = 0; /* rien ne vient de s'ouvrir sous le doigt : le prochain appui compte */ setTimeout(() => HOTE.classList.remove("sans-mvt"), 60); }
peindreEtat();
let lg = "", ht = 0; const taille = new ResizeObserver(() => { const l = $("#tel").clientWidth + "|" + $("#vues").clientWidth, h = $("#jours").parentElement.clientHeight; if (l !== lg) { lg = l; if (ong === "cal" && C.vue === "mois") titreCal(); /* téléphone tourné : le mois reprend une hauteur qui tient */ caler(); if ($("#graph")) courbe(); } if (Math.abs(h - ht) > 30 && h) { ht = h; if (ong === "cal") { if (C.vue === "mois") $$("#jours > div").forEach(x => delete x.dataset.vu); C.peint.clear(); RENDU.cal(); } } }); taille.observe($("#tel")); taille.observe($("#vues")); taille.observe($(".corps"));
addEventListener("resize", () => { if (GRAND() !== pc) ecran(!pc, 1); else if (pc) mesurer(); });
setInterval(() => { if (document.hidden || (F.classList.contains("la") && !pc) || PAGES.length || $("#v-cal").classList.contains("prise") || $(".fantome")) return; if (ong === "accueil") RENDU.accueil(); else if (ong === "cal") { C.peint.clear(); peindre(rang(C.d), 1); peindreSem(); marquer(); } }, 6e4);

return {
  detruire: () => { FIN.abort(); taille.disconnect(); }, position, etat: peindreEtat, dire,
  // on ne refait rien sous les doigts : feuille ouverte, page de lecture ou de tri, champ en cours, bloc que l'on déplace
  occupe: () => F.classList.contains("la") || (dire.avant && $("#toast").classList.contains("la")) /* « Annuler » est encore proposé */ || PAGES.some(p => !p.classList.contains("racine") && !p.dataset.ong) || racine.activeElement?.matches?.(`input:not([type=checkbox])${pc ? ":not([data-f=briefs]:placeholder-shown)" : ""},textarea,select`) /* sur ordinateur, la recherche des briefs prend le curseur à l'ouverture : vide, elle ne retient rien */ || !!$(".fantome") || $("#v-cal").classList.contains("prise"),
  vers: k => { fermer(); if (pc) return ACT.lieu({ dataset: { k: k === "tout" ? "accueil" : k } }); while (PAGES.length) { PAGES.at(-1).source = null; retour(); } RENDU[k] ? k !== ong && aller(k) : k === S.b4 ? ACT.onglet({ dataset: { k } }) : PAGE[k](); barre(); },
  ancienne: id => { fermer(); if (!PAGES.at(-1)?.ancien) return void pageAncienne(id); NEUF.ancien(id); if (pc && COTE.some(c => c[0] === "@" + id)) { place = "@" + id; barre(); } }
};