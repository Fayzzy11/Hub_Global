/* ---------- message bref, avec retour en arrière ---------- */
let tm;
const dire = (t, avant) => {
  const b = $("#toast"); b.innerHTML = `<span>${esc(t)}</span>${avant ? '<button type="button" data-a="annuler">Annuler</button>' : ""}`; b.classList.add("la"); dire.avant = avant || null;
  clearTimeout(tm); tm = setTimeout(() => b.classList.remove("la"), avant ? 6000 : 2800);
};
const photo = () => JSON.stringify(S);
const copier = async (t, ok) => { try { await navigator.clipboard.writeText(t); dire(ok); return true; } catch { dire("La copie est bloquée ici. Garde le doigt sur le texte pour le copier."); return false; } };

/* ---------- onglets : chacun garde sa position ---------- */
const ONG = [["accueil", "Accueil"], ["cal", "Calendrier"], ["plus", "Ajouter"], ["marche", "Marché"], ["tout", "Tout"]];
let ong = "accueil";
const COTE = [["accueil", "Accueil", "accueil"], ["cal", "Calendrier", "cal"], ["marche", "Marché", "marche"], ["briefs", "Briefs", "briefs"], ["reseau", "Réseau", "reseau"], ["offres", "Offres", "offres"], ["patrimoine", "Patrimoine", "patrimoine"], ["documents", "Documents", "dossier"], ["sites", "Mes sites", "sites"], ["reglages", "Réglages", "reglages"]];
let place = "accueil"; // ce qui est ouvert, vu du menu de l'ordinateur
const barre = () => { $("#barre").innerHTML = pc ? `<b class="marque large">${LOGO()}My Hub</b><button type="button" class="aj" data-a="plus">${P("plus")}<span>Ajouter</span><kbd>N</kbd></button><button type="button" class="ch-pc" data-a="chercher" data-k="tout">${P("loupe")}<span>Chercher</span><kbd>/</kbd></button>${COTE.map(([k, n, i]) => `<button type="button" ${k ? `data-a="lieu" data-k="${k}"` : "disabled"} ${k && k === place ? 'aria-current="page"' : ""}>${i[0] === "<" ? i : P(i)}<span>${n}</span>${k ? `<em>${compte(k)}</em>` : ""}</button>`).join("")}` : ONG.map(([k, n]) => k === "plus" ? `<button type="button" class="plus" data-a="plus" aria-label="Ajouter">${P("plus")}</button>` : `<button type="button" data-a="onglet" data-k="${k}" ${(ONG.some(o => o[0] === (PAGES.at(-1)?.dataset.ong || ong)) ? PAGES.at(-1)?.dataset.ong || ong : "tout") === k ? 'aria-current="page"' : ""}>${P(k)}<span>${n}</span></button>`).join(""); };
const aller = k => {
  if (k === ong) { if (k === "cal") allerJour(AUJ, 1); else $("#v-" + k).scrollTo({ top: 0, behavior: "smooth" }); return; }
  const v = $("#v-" + ong), y = v.scrollTop; v.dataset.y = y; v.hidden = true; ong = k;
  const n = $("#v-" + k); n.hidden = false; place = k; RENDU[k](); n.scrollTop = +n.dataset.y || 0; barre(); teinte();
  if (k === "cal") caler();
};
const teinte = () => { const p = PAGES.at(-1); $("#etat").classList.toggle("clair", clos() || (!p && (ong === "cal" || (ong === "accueil" && $("#v-accueil").scrollTop < ($("#v-accueil .bleu")?.offsetHeight || 0) - 40)))); NEUF.barre(!pc && $("#etat").classList.contains("clair")); };

/* ---------- pages qui entrent par la droite ---------- */
const PAGES = [], clos = () => PONT.ferme();
const fond = () => { const n = PAGES.length; $("#vues").classList.toggle("recule", !!n); $("#vues").inert = !!n || clos(); $("#barre").inert = pc || PAGES.at(-1)?.dataset.ong ? clos() : $("#vues").inert; $("#etat").inert = clos(); PAGES.forEach((p, i) => p.inert = i < n - 1); teinte(); };
const pousser = (retour, corps, droite = "", nom = "") => {
  const p = document.createElement("section"); p.className = "page"; p.setAttribute("aria-label", nom); p.tabIndex = -1;
  p.innerHTML = `<header class="page-tete"><button type="button" class="retour" data-a="retour">${P("gauche")}${esc(retour)}</button>${droite}</header>${corps}`;
  $("#pages").append(p); p.offsetWidth; p.classList.add("la"); p.source = touche; figer(); PAGES.push(p); fond(); p.focus({ preventScroll: true }); return p;
};
const GARDE = {}; // le quatrième onglet retrouve sa place et sa recherche
const retour = () => { const p = PAGES.pop(); if (!p) return; p.parti?.(); if (p.dataset.ong) GARDE[p.dataset.ong] = { y: $(".defile", p)?.scrollTop || 0, f: { ...p.f }, n: p.n, re: S.re }; if (!pc) PAGES.at(-1)?.rendre?.(); PAGES.at(-1)?.redessine?.(); p.classList.remove("la", "tire"); p.style.transform = ""; if (p.dataset.ong) p.remove(); else setTimeout(() => p.remove(), 400); fond(); RENDU[ong](); if (!pc) barre(); revenir(p.source); };
{ // revenir en glissant vers la droite
  let g = null; const z = $("#pages");
  z.addEventListener("pointerdown", e => { const p = PAGES.at(-1); g = p && !p.dataset.ong && !(p.ancien && e.clientX - p.getBoundingClientRect().left > 30) && !e.target.closest(".une,.graph,.jr,.rangee,.azr,input:not([type=checkbox]),textarea") && e.pointerType !== "mouse" ? { x: e.clientX, y: e.clientY, p, t: e.timeStamp } : null; });
  z.addEventListener("pointermove", e => { if (!g) return; const dx = e.clientX - g.x, dy = e.clientY - g.y; if (!g.ok) { if (Math.abs(dy) > 10 && Math.abs(dy) > dx) return void (g = null); if (dx < 12) return; g.ok = 1; g.p.classList.add("tire"); } g.dx = Math.max(0, dx); g.p.style.transform = `translateX(${g.dx}px)`; });
  const fin = e => { if (g?.ok) { g.p.classList.remove("tire"); if (e.type === "pointerup" && (g.dx > 130 || g.dx / (e.timeStamp - g.t) > .5)) retour(); else g.p.style.transform = ""; } g = null; };
  z.addEventListener("pointerup", fin); z.addEventListener("pointercancel", fin);
}

/* ---------- feuille qui monte du bas ---------- */
const F = $("#feuille"); let fSource = null, fFerme = null, fCible = "", dansF = false;
["pointerdown", "click", "keydown"].forEach(q => racine.addEventListener(q, e => { dansF = F.contains(e.target) && (q !== "keydown" || /^(Enter| )$/.test(e.key)); }, true));
const FP = []; let REFAIRE = null, dernierF = null; // les fiches d'où l'on vient, et de quoi redessiner celle qui est ouverte
racine.addEventListener("click", e => { dernierF = e.target.closest?.("#feuille [data-a][data-k]"); }, true);
const empiler = () => { if (dansF && F.classList.contains("la")) FP.push({ n: [...F.childNodes], y: $(".f-corps", F)?.scrollTop || 0, c: F.className, s: F.style.cssText, l: F.getAttribute("aria-label"), f: fFerme, W, MSG, r: REFAIRE, b: dernierF ? `[data-a="${dernierF.dataset.a}"][data-k="${CSS.escape(dernierF.dataset.k)}"]` : "" }); };
const refaire = (r, y) => { dansF = true; r(); const z = $(".f-corps", F); if (z) z.scrollTop = y; }; // la même fiche, avec ce qui a changé depuis
const depiler = () => { const q = FP.pop(); if (!q) return fermer(); F.replaceChildren(...q.n); F.className = q.c; F.style.cssText = q.s; F.setAttribute("aria-label", q.l); fFerme = q.f; W = q.W; MSG = q.MSG; REFAIRE = q.r; const z = $(".f-corps", F); if (q.r) refaire(q.r, q.y); else if (z) z.scrollTop = q.y; ((pc && q.b && $(q.b, F)) || F).focus({ preventScroll: true }); };
const tenir = (el, fn) => { // la largeur ou la liste change : la ligne touchée reste sous la souris, même redessinée
  const c = el?.dataset, cle = c?.k != null ? `[data-a="${c.a}"][data-k="${CSS.escape(c.k)}"]` : "", sorte = x => x.tagName + x.className.replace(/\b(ouverte|[nhb]\d)\b|\s/g, ""), so = el && sorte(el);
  const la = () => el?.isConnected ? el : cle ? $$(cle, $("#tel")).find(x => !F.contains(x) && sorte(x) === so) : null, y = la()?.getBoundingClientRect().top; fn(); const b = la(); if (y == null || !b) return;
  for (let p = b.parentElement; p; p = p.parentElement) { const d = b.getBoundingClientRect().top - y; if (Math.abs(d) < 1) return; if (/auto|scroll/.test(getComputedStyle(p).overflowY)) p.scrollTop += d / (p.getBoundingClientRect().height / p.offsetHeight || 1); }
};
const feuille = (html, { haute, nom = "Détail", ferme, teinte: tt } = {}) => {
  if (!dansF) { FP.length = 0; const c = touche?.dataset; fCible = c && ["offre", "contact", "val", "action"].includes(c.a) ? `[data-a="${c.a}"][data-k="${CSS.escape(c.k)}"]:not(td>button)` : ""; } REFAIRE = null; if (!F.classList.contains("la")) { fSource = touche; figer(); }
  F.className = "la" + (haute ? " haute" : "") + (tt ? " teinte" : ""); F.style.cssText = tt ? coul(tt) : ""; F.setAttribute("aria-label", nom); F.style.transform = ""; fFerme = ferme || null;
  F.innerHTML = `<div class="poignee"></div>${html}`; if (FP.length) $(".f-tete", F)?.insertAdjacentHTML("afterbegin", `<button type="button" class="ic rev-f" data-a="fRetour" aria-label="Revenir">${P("gauche")}</button>`); if (pc) { if (!$("#scene").classList.contains("volet")) { tenir(touche, () => { $("#scene").classList.add("volet"); peindreCarte(); }); caler(); } $("#scene").scrollLeft = 1e4; } else { $("#voile").classList.add("la"); $("#vues").inert = $("#pages").inert = $("#barre").inert = true; }
  if (!F.contains(racine.activeElement)) F.focus({ preventScroll: true });
  marquer();
};
const fermer = () => {
  if (!F.classList.contains("la")) return; FP.length = 0; REFAIRE = null; racine.activeElement?.blur?.(); $$("[data-change]", F).forEach(i => { delete i.dataset.change; CH[i.dataset.c]?.(i); }); F.classList.remove("la", "tire"); F.style.transform = ""; $("#voile").classList.remove("la"); $("#pages").inert = false; if ($("#scene").classList.contains("volet")) { tenir(fSource, () => { $("#scene").classList.remove("volet"); peindreCarte(); }); $("#scene").scrollLeft = 0; caler(); } fond();
  const f = fFerme; fFerme = null; f?.(); $$(".fantome,.gj.vise").forEach(x => x.classList.contains("gj") ? x.classList.remove("vise") : x.remove()); marquer(); revenir(fSource);
};
{ // on la tire vers le bas pour la fermer
  let g = null;
  F.addEventListener("pointerdown", e => { if (e.target.closest(".poignee,.f-tete") && !e.target.closest("button,input,select")) { g = { y: e.clientY, t: e.timeStamp, dy: 0 }; F.setPointerCapture(e.pointerId); F.classList.add("tire"); } });
  F.addEventListener("pointermove", e => { if (!g) return; g.dy = Math.max(0, e.clientY - g.y); F.style.transform = `translateY(${g.dy}px)`; });
  const fin = e => { if (!g) return; const q = g; g = null; F.classList.remove("tire"); if (e.type === "pointerup" && (q.dy > 110 || (q.dy > 24 && q.dy / (e.timeStamp - q.t) > .55))) fermer(); else F.style.transform = ""; };
  F.addEventListener("pointerup", fin); F.addEventListener("pointercancel", fin);
}
$("#tel").addEventListener("scroll", () => { $("#tel").scrollTop = 0; }); // un champ qui prend le focus ne doit pas décaler tout l'écran
if (window.visualViewport) { // le clavier de l'iPhone ne doit rien cacher
  const k = () => { const h = Math.max(0, innerHeight - visualViewport.height - visualViewport.offsetTop); HOTE.style.setProperty("--clavier", h > 90 ? h + "px" : "0px"); };
  visualViewport.addEventListener("resize", k); visualViewport.addEventListener("scroll", k);
}

const marquer = () => { $$(".choisi").forEach(x => x.classList.remove("choisi")); $$(".ouverte").forEach(x => x.classList.remove("ouverte")); if (pc && fCible && F.classList.contains("la")) $$(fCible, $("#tel")).forEach(x => { if (!F.contains(x)) x.classList.add("ouverte"); }); if (pc && V && F.classList.contains("la") && $("#ev-n")) $$(`[data-a=ev][data-id="${V.id}"][data-d="${V.d}"]`, $("#v-cal")).forEach(x => x.classList.add("choisi")); };

/* ---------- balayer à la souris comme au doigt ---------- */
const souris = el => {
  let g = null, bloque = false;
  el.addEventListener("pointerdown", e => { if (e.pointerType === "mouse" && !e.button && !pc && !e.target.closest(".pl-c .b[data-id]")) g = { x: e.clientX, s: el.scrollLeft, i: Math.round(el.scrollLeft / el.clientWidth) }; });
  addEventListener("pointermove", e => { if (!g) return; const dx = e.clientX - g.x; if (!g.ok && Math.abs(dx) < 8) return; g.ok = 1; el.style.scrollSnapType = "none"; el.scrollLeft = g.s - dx; });
  addEventListener("pointerup", e => { if (!g) return; const q = g; g = null; if (!q.ok) return; bloque = true; setTimeout(() => bloque = false, 50); const dx = e.clientX - q.x, i = q.i + (dx < -60 ? 1 : dx > 60 ? -1 : 0); el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" }); setTimeout(() => el.style.scrollSnapType = "", 420); });
  el.addEventListener("click", e => { if (bloque) { e.stopPropagation(); e.preventDefault(); } }, true);
};
const RENDU = {}, ACT = {}, CH = {};
let pc = false; // la même app, posée sur un écran d'ordinateur
