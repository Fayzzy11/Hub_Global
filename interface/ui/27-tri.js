/* ---------- trier ses documents : un à la fois, comme les offres ---------- */
/* À droite : dans le dossier proposé. À gauche : plus tard. Chaque choix est gardé tout de suite (S.dm, puis brouillon chiffré) ;
   l'envoi part en une fois quand on s'arrête, à la fin, ou quand l'app passe derrière. */
const LOURD = 8e6; // au-delà, l'aperçu attend qu'on le demande
const apercuD = async (d, L) => { // la première page, l'image, ou les premières lignes ; null : rien à montrer
  const t = MIMES[d.e]; if (!t) return null; const o = await FICHIERS.octets(d.id);
  if (t.startsWith("image/")) { const i = new Image(); i.src = URL.createObjectURL(new Blob([o], { type: t })); i.alt = ""; i.draggable = false; await i.decode(); return i; }
  if (t !== "application/pdf") { const x = document.createElement("pre"); x.textContent = new TextDecoder().decode(o.slice(0, 1500)); return x; }
  const lib = await pdfLib(), doc = await ouvreDoc(lib, o);
  try { const pg = await doc.getPage(1), v = pg.getViewport({ scale: 1 }), vp = pg.getViewport({ scale: L * Math.min(devicePixelRatio || 1, 2) / v.width }), c = document.createElement("canvas"); c.width = vp.width; c.height = vp.height; await pg.render({ canvasContext: c.getContext("2d"), viewport: vp }).promise; return c; } finally { doc.destroy(); }
};
const pileD = () => {
  const L = attendD().sort((a, b) => fichD(a).localeCompare(fichD(b), "fr", { numeric: true })).map(d => d.id); if (!L.length) return;
  const p = pousser(nomRetour(), `${pc ? '<h1 class="titre large">Trier tes documents</h1>' : ""}<div class="pile td"></div>${pc ? '<aside class="file td-f"></aside>' : ""}<span class="sens g">Plus tard</span><span class="sens d"></span>`, '<button type="button" class="lien rev" data-a="tdRev" hidden>Annuler</button>', "Tri des documents");
  p.tri = 1; p.L = L; const T = p.T = {}; p.ordre = []; p.recents = []; p.vus = new Map(); FICHIERS.calme = 2e4;
  p.parti = () => { FICHIERS.calme = 2500; FICHIERS.envoyer(); for (const x of p.vus.values()) x.then(i => i?.src && URL.revokeObjectURL(i.src), () => {}); };
  const voir = d => { if (!p.vus.has(d.id)) { const x = apercuD(d, Math.min($(".pile", p).clientWidth, 640)); x.catch(() => p.vus.delete(d.id)); p.vus.set(d.id, x); if (p.vus.size > 5) { const [k, v] = p.vus.entries().next().value; p.vus.delete(k); v.then(i => i?.src && URL.revokeObjectURL(i.src), () => {}); } } return p.vus.get(d.id); };
  p.apercu = async force => {
    const i = L.findIndex(k => !(k in T)), d = DK.get(L[i]), z = $(".td-ap", p); if (!d || !z) return;
    if (!MIMES[d.e]) return void (z.innerHTML = `${tuileD(d)}<span>Pas d’aperçu<b>${partage() ? "Ouvrir dans une autre app" : "Télécharger"}</b></span>`), void (z.dataset.a = "docSort");
    if (d.t > LOURD && !force && !p.vus.has(d.id)) return void (z.innerHTML = `${tuileD(d)}<span><b>Voir l’aperçu</b>${esc(fTaille(d.t))}</span>`), void (z.dataset.a = "tdVoir");
    z.dataset.a = "docLire"; z.innerHTML = "<span>Aperçu…</span>";
    try { const x = await voir(d); if (z.isConnected && x) { z.replaceChildren(x); z.classList.add("la"); } }
    catch (e) { if (z.isConnected) z.innerHTML = `${tuileD(d)}<span>${e?.message === "Pas de connexion" ? "Pas de connexion" : "Aperçu impossible"}</span>`; return; }
    const s = DK.get(L.slice(i + 1).find(k => !(k in T))); if (s && MIMES[s.e] && s.t < 3e6 && z.isConnected) voir(s).catch(() => {}); // la carte suivante est déjà prête
  };
  p.redessine = () => {
    const i = L.findIndex(k => !(k in T)), n = Object.keys(T).length, z = $(".pile", p), nb = v => Object.values(T).filter(x => x.v === v).length, file = $(".file", p); $(".rev", p).hidden = !p.ordre.length;
    if (file) { file.innerHTML = L.map((k, j) => { const d = DK.get(k), t = T[k]; return `<div class="l ${j === i ? "la" : ""} ${t ? "fait" : ""}"><span class="ro">${t ? P({ r: "ok", t: "cal", s: "croix" }[t.v]) : ""}</span><span><b>${esc(nomD(d))}</b><small>${t ? esc({ r: nomsD(t.ch || TRI).at(-1), t: "Plus tard", s: "Supprimé" }[t.v]) : esc(detailD(d))}</small></span></div>`; }).join(""); const l = $(".la", file); if (l) file.scrollTop = l.offsetTop - file.offsetTop - 70; }
    if (i < 0) {
      const r = nb("r"), t = nb("t"), s = nb("s"); FICHIERS.envoyer();
      z.innerHTML = `<div class="prog"><i style="width:100%"></i></div><div class="rien" style="padding-inline:0"><b class="large">${t ? "C’est fini pour cette fois" : "Tout est rangé"}</b><p>${esc([r && pl(r, "document rangé", "documents rangés"), s && pl(s, "supprimé"), t && `${t} pour plus tard`].filter(Boolean).join(", "))}.</p><p class="td-e" role="status"></p><button type="button" class="gros" data-a="tdFin">Voir mes documents</button>${t ? `<button type="button" class="gros vide" data-a="tdEncore" style="margin-top:10px">${t > 1 ? `Reprendre les ${t}` : "Reprendre le dernier"}</button>` : ""}</div>`; p.suite({}); return;
    }
    const d = DK.get(L[i]), A = p.prop = proposeD(d, 4, p.recents), sur = A[0]?.[1] >= 1;
    z.innerHTML = `<div class="prog" role="img" aria-label="${n} sur ${L.length}"><i style="width:${n / L.length * 100}%"></i></div><div class="une td-c" data-k="docs" data-i="${i}"><p class="muet">${i + 1} sur ${L.length}</p><button type="button" class="td-ap" data-a="docLire" data-k="${esc(d.id)}" aria-label="Ouvrir le document"></button><h2 class="large">${esc(nomD(d))}</h2><p class="muet">${esc(detailD(d))}</p></div><p class="etiq">Ranger dans</p><div class="td-d">${A.map(([x], j) => `<button type="button" class="${!j && sur ? "fort" : ""}" data-a="tdR" data-d="${esc(x)}"><b>${esc(nomsD(x).at(-1))}</b>${x.includes("/") ? `<small>${esc(nomsD(x).slice(0, -1).join(", "))}</small>` : ""}${pc ? `<kbd>${j + 1}</kbd>` : ""}</button>`).join("")}</div><div class="td-x"><button type="button" data-a="tdAutre">Autre dossier</button><button type="button" data-a="tdTard">Plus tard</button><button type="button" class="sup" data-a="tdSup">Supprimer</button></div>`;
    p.apercu(); const u = $(".une", z), sg = $(".sens.g", p), sd = $(".sens.d", p); let s = null, tire = 0; sd.textContent = A[0] ? nomsD(A[0][0]).at(-1) : ""; sg.style.opacity = sd.style.opacity = 0;
    u.addEventListener("pointerdown", e => { tire = 0; s = { x: e.clientX, y: e.clientY }; });
    u.addEventListener("pointermove", e => { if (!s) return; const dx = e.clientX - s.x, dy = e.clientY - s.y; if (!s.ok) { if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) return void (s = null); if (Math.abs(dx) < 10) return; s.ok = tire = 1; u.setPointerCapture(e.pointerId); u.classList.add("tire"); } s.dx = dx; u.style.transform = `translateX(${dx}px) rotate(${dx / 40}deg)`; sd.style.opacity = A[0] ? borne(dx / 100, 0, 1) : 0; sg.style.opacity = borne(-dx / 100, 0, 1); });
    const f = e => { if (s?.ok) { u.classList.remove("tire"); if (e.type === "pointerup" && Math.abs(s.dx) > 100 && (s.dx < 0 || A[0])) s.dx > 0 ? trancherD(p, "r", A[0][0]) : trancherD(p, "t"); else { u.style.transform = ""; sg.style.opacity = sd.style.opacity = 0; } } s = null; };
    u.addEventListener("pointerup", f); u.addEventListener("pointercancel", f); u.addEventListener("click", e => { if (tire) { e.stopPropagation(); e.preventDefault(); tire = 0; } }, true); // un glissé n'ouvre pas l'aperçu
  };
  p.suite = o => { // un envoi est parti, arrivé, ou revenu
    if (o.echec) { o.k.forEach(k => { delete T[k]; }); p.ordre = p.ordre.filter(x => !o.k.includes(x.k)); fermer(); return p.redessine(); }
    const z = $(".td-e", p), r = FICHIERS.reste().length; if (z) z.textContent = FICHIERS.panne && r ? "Hors ligne. L’enregistrement se fera dès que le réseau revient." : FICHIERS.envoi || r ? "Enregistrement…" : "C’est enregistré.";
  };
  p.redessine();
};
const trancherD = (p, v, ch) => { // r : rangé dans ch ; t : plus tard ; s : supprimé
  const u = $(".une", p), k = p.L.find(k => !(k in p.T)); if (!u || u.dataset.parti || !k) return; u.dataset.parti = 1; fermer(); oublier();
  u.style.transform = v === "s" ? "translateY(40%) scale(.92)" : `translateX(${v === "r" ? 115 : -115}%) rotate(${v === "r" ? 8 : -8}deg)`; u.style.opacity = 0;
  setTimeout(() => {
    p.ordre.push({ k, av: S.dm[k] }); p.T[k] = { v, ch }; if (v === "r") { S.dm[k] = versD(DK.get(k), ch); p.recents = [ch, ...p.recents.filter(x => x !== ch)].slice(0, 4); } if (v === "s") S.dm[k] = null;
    garder(); nTri = compte0(); p.redessine(); barre();
  }, 200);
};
Object.assign(ACT, {
  tdR: b => trancherD(PAGES.at(-1), "r", b.dataset.d), tdTard: () => trancherD(PAGES.at(-1), "t"), tdVoir: () => PAGES.at(-1).apercu(1),
  tdAutre: () => { const p = PAGES.at(-1); choisirD("Ranger dans", ch => trancherD(p, "r", ch), { sauf: dansTri }); },
  tdSup: () => { const p = PAGES.at(-1); supprimerD(p.L.find(k => !(k in p.T)), () => trancherD(p, "s")); },
  tdRev: () => { const p = PAGES.at(-1), x = p.ordre?.pop(); if (!x) return; fermer(); delete p.T[x.k]; x.av === undefined ? delete S.dm[x.k] : S.dm[x.k] = x.av; garder(); nTri = compte0(); p.redessine(); barre(); },
  tdFin: () => { retour(); }, tdEncore: () => { const p = PAGES.at(-1); p.L = p.L.filter(k => p.T[k]?.v === "t"); const s = p.source; p.source = null; retour(); pileD(); if (PAGES.at(-1)?.tri) PAGES.at(-1).source = s; }
});
addEventListener("keydown", e => { // ordinateur : 1 à 4 pour un dossier, flèches comme les offres
  const p = PAGES.at(-1); if (!p?.tri || clos() || F.classList.contains("la") || e.altKey || /INPUT|TEXTAREA|SELECT/.test(cible(e).tagName)) return;
  if (e.key.toLowerCase() === "z" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); return ACT.tdRev(); } if (e.metaKey || e.ctrlKey) return;
  const j = e.key === "ArrowRight" ? 0 : /^[1-4]$/.test(e.key) ? +e.key - 1 : -1; if (j >= 0 && p.prop?.[j]) { e.preventDefault(); trancherD(p, "r", p.prop[j][0]); } else if (e.key === "ArrowLeft") { e.preventDefault(); trancherD(p, "t"); }
});
