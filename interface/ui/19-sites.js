/* ---------- mes sites : les fiches de type « site », qu'on ouvre d'un geste ---------- */
/* S.si : ce qu'on peut changer (nom, adresse, code, description) ; SITES : le reste de la fiche (logo, notes). */
const SITES = parK(R0.sites, "id"), tousS = () => S.si.map(s => ({ ...SITES.get(s.id), ...s, co: couleurSite(s.id) })), adr = u => String(u || "").replace(/^https?:\/\//, "").replace(/\/$/, ""), adrC = u => u ? esc(adr(u)).replace(/\//g, "/<wbr>") : "Adresse à ajouter";
/* L'image fournie, sinon l'initiale à la couleur du site ; une image qui manque laisse voir l'initiale */
const RATES = new Set(); racine.addEventListener("error", e => { const i = e.target; if (i.dataset?.apercu != null) { RATES.add("im:" + i.dataset.apercu); PAGES.at(-1)?.sites && PAGES.at(-1).redessine(); return; } if (i.dataset?.logo == null) return; RATES.add(i.dataset.logo); const p = PAGES.at(-1); if (p?.sites) p.redessine(); if (F.contains(i)) i.replaceWith(Object.assign(document.createElement("span"), { className: "logo sans", textContent: "·" })); }, true);
const imgS = (s, c = "") => s.lo && !RATES.has(s.id) ? `<img class="${c}" src="${esc(s.lo)}" alt="" data-logo="${esc(s.id)}">` : "";
const logoS = s => imgS(s, "logo") || `<span class="logo sans" ${s.co ? `style="--s:${s.co}"` : ""} aria-hidden="true">${esc([...s.n.trim()][0]?.toUpperCase() || "·")}</span>`;
const versS = (s, c, t, plus = "") => lienOk(s.u) ? `<a class="${c}" href="${esc(lienOk(s.u))}" target="_blank" rel="noopener noreferrer" ${plus}>${t}</a>` : "";
const ligneS = s => `<button type="button" class="l lsite" data-a="site" data-k="${esc(s.id)}">${logoS(s)}<span><b>${esc(s.n)}</b><small>${adrC(s.u)}</small></span>${chev}</button>`;
const chercheS = q => { const M = mots(q).split(" ").filter(Boolean); return M.length ? tousS().filter(s => { const z = " " + mots([s.n, s.o, adr(s.u), ...(s.tg || [])].join(" ")) + " mes sites"; return M.every(m => z.includes(" " + m)); }) : []; };
const pageSites = () => {
  const p = pousser(nomRetour(), `<div class="defile" id="p-sites"><h1 class="titre large">Mes sites</h1><div id="si-l"></div></div>`, "", "Mes sites"); p.classList.add("racine"); p.sites = 1;
  p.redessine = () => {
    const A = tousS(), ap = s => s.im && !RATES.has("im:" + s.id) ? `<img src="${esc(s.im)}" alt="" data-apercu="${esc(s.id)}">` : `<span class="vig" ${s.co ? `style="--s:${s.co}"` : ""}>${imgS(s) || `<b class="large" aria-hidden="true">${esc([...s.n.trim()][0]?.toUpperCase() || "·")}</b>`}</span>`;
    $("#si-l", p).innerHTML = `${A.length ? `<div class="sites">${A.map(s => `<article class="site">${versS(s, "ap", ap(s), `aria-label="Ouvrir ${esc(s.n)}"`) || `<div class="ap">${ap(s)}</div>`}${ligneS(s)}<div class="duo2">${lienOk(s.u) ? `${versS(s, "gros", "Ouvrir")}<button type="button" class="gros vide" data-a="siteC" data-k="${esc(s.id)}">${P("copie")}Copier le lien</button>` : `<button type="button" class="gros vide" data-a="siteM" data-k="${esc(s.id)}">Ajouter l’adresse</button>`}</div></article>`).join("")}</div>` : `<p class="muet">Aucun site pour l’instant. Ajoute le premier avec son nom et son adresse.</p>`}<button type="button" class="gros vide autre" data-a="siteN">${P("plus")}Ajouter un site</button>`; marquer();
  };
  p.redessine();
};
const ouvrirSite = id => {
  const s = tousS().find(s => s.id === id); if (!s) return; const k = esc(s.id);
  feuille(`${fTete(s.n)}<div class="f-corps"><div class="fi-t">${logoS(s)}<div><p>${adrC(s.u)}</p><p class="muet">${esc([s.st ? maj1(s.st) : "", s.mj ? `mis à jour le ${jm(s.mj)}` : ""].filter(Boolean).join(", "))}</p></div></div>
  <div class="trio">${versS(s, "", `${P("sites")}Ouvrir`)}${lienOk(s.u) ? `<button type="button" data-a="siteC" data-k="${k}">${P("copie")}Copier</button>` : ""}${lienOk(s.d) ? `<a href="${esc(s.d)}" target="_blank" rel="noopener noreferrer">${P("code")}Code</a>` : ""}<button type="button" data-a="siteM" data-k="${k}">${P("crayon")}Modifier</button></div>
  ${s.o ? `<p style="line-height:1.45;padding-top:8px">${esc(s.o)}</p>` : ""}${s.f?.length ? `<p class="etiq">À faire</p>${s.f.map(x => `<p style="line-height:1.45">${esc(x)}</p>`).join("")}` : ""}${s.r ? `<p class="etiq">Notes</p><p class="notes">${esc(s.r)}</p>` : ""}</div>`, { nom: s.n }); REFAIRE = () => ouvrirSite(id);
};
const champU = (id, n, v = "") => `<label class="ligne-c"><span>${n}</span><input id="${id}" type="text" inputmode="url" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="off" placeholder="https://" value="${esc(v)}"></label>`;
const adresseS = v => { let u = null; try { u = new URL(/^[a-z][a-z0-9+.-]*:/i.test(v) ? v : "https://" + v); } catch { } return u && u.protocol === "https:" && u.hostname.includes(".") && !u.hostname.includes("%") ? u.href : ""; };
const formS = (s = {}) => { // ajouter : deux champs ; modifier : tout ce que la fiche montre
  const t = s.id ? "Modifier le site" : "Ajouter un site"; empiler();
  feuille(`${fTete(t)}<div class="f-corps">${champD("si-n", "Nom", s.n, s.id ? "" : 'autofocus')}${champU("si-u", "Adresse", s.u)}${s.id ? `${champU("si-d", "Adresse du code (facultatif)", s.d)}<label class="ligne-c"><span>À quoi il sert (facultatif)</span><textarea class="boite" id="si-o" rows="3">${esc(s.o).replace(/\u00a0/g, " ")}</textarea></label>` : ""}<p class="alerte" id="si-e" hidden></p><button type="button" class="gros" data-a="siteOk" data-k="${esc(s.id || "")}" style="margin-top:16px">${s.id ? "Enregistrer" : "Ajouter"}</button>${s.id ? `<button type="button" class="lien si-x" data-a="siteX" data-k="${esc(s.id)}">Retirer ce site</button>` : ""}</div>`, { nom: t });
  if (!s.id || pc) $("#si-n").focus({ preventScroll: true });
};
Object.assign(PAGE, { sites: pageSites }); CASE4.push(["sites", "Mes sites"]);
Object.assign(ACT, {
  site: b => { empiler(); ouvrirSite(b.dataset.k); }, siteC: b => { const s = tousS().find(s => s.id === b.dataset.k); if (s) copier(s.u, "Lien copié"); },
  siteN: () => formS(), siteM: b => { const s = tousS().find(s => s.id === b.dataset.k); if (s) formS(s); },
  siteOk: () => {
    const k = $("[data-a=siteOk]", F).dataset.k, n = $("#si-n").value.trim(), v = $("#si-u").value.trim(), u = adresseS(v), w = $("#si-d")?.value.trim() || "", d = w && adresseS(w), e = m => { const z = $("#si-e"); z.textContent = m; z.hidden = false; };
    if (!n) return e("Il manque le nom."); if (!u) return e("Cette adresse ne marche pas. Elle ressemble à https://monsite.com."); if (w && !d) return e("L’adresse du code ne marche pas. Elle ressemble à https://github.com/…");
    const av = photo(), s = k && S.si.find(s => s.id === k); s ? Object.assign(s, { n, u, d, o: $("#si-o").value.trim(), mj: AUJ }) : S.si.push({ id: nouvelId("p"), n, u, d: "", o: "", mj: AUJ }); garder(); fermer(); redessine(); dire(s ? "Site modifié" : `${n} ajouté`, av);
  },
  siteX: b => { const k = b.dataset.k, s = tousS().find(s => s.id === k); demander("Retirer ce site ?", `<div class="fi-t">${logoS(s)}<div><p>${esc(s.n)}</p><p class="muet">${adrC(s.u)}</p></div></div><p style="line-height:1.45">Sa fiche s’efface du Hub${s.r || s.f?.length ? ", notes comprises" : ""}. Le site, lui, reste en ligne. Tu pourras annuler juste après.</p>`, "Retirer", () => { const av = photo(); S.si = S.si.filter(x => x.id !== k); garder(); fermer(); redessine(); dire(`${s.n} retiré`, av); }); }
});
