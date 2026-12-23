/* ---------- blocs de marché : l'Accueil montre ceux qu'on a choisis ---------- */
const BL0 = [{ t: "val", k: "^FCHI" }, { t: "val", k: "^GSPC" }, { t: "mouv" }], BLT = () => S.wm || BL0, blVu = b => b.t === "val" ? VK.has(b.k) : BMAR[b.t] && !!BMAR[b.t][1](), BL = () => BLT().filter(blVu); // un bloc dont les cours manquent se cache, sans être oublié
const nomV = v => { const q = paysEch(v); return q ? `${q[0]}, ${q[1]} ans` : simple(v); }, sens = x => x > 0 ? "bm-h" : x < 0 ? "bm-b" : ""; // sans variation : ni l’un ni l’autre
const COURT = { "Consommation de base": "Conso. de base", "Consommation cyclique": "Conso. cyclique", "Biens de consommation": "Biens de conso.", "Construction et matériaux": "Construction", "Alimentation et boissons": "Alimentation", "Voyages et loisirs": "Voyages, loisirs" }, secB = v => COURT[secN(v)] || secN(v);
const dates = v => vieux(v) || depuis(v); // la variation ne part pas d'hier : on le dit
/* six cases : le nom, la variation du jour, et la couleur dit le sens */
const caseB = (v, nom = simple(v), gros, fin) => !v ? "" : `<button type="button" class="${sens(signe(v, "1 jour"))}" data-a="val" data-k="${esc(v.k)}"><span>${cesure(esc(nom))}</span><b class="${cls(signe(v, "1 jour"))}">${gros || varT(v, "1 jour")}</b>${fin || dates(v) ? `<small>${fin || dates(v)}</small>` : ""}</button>`;
const bouts = (A, nom) => { const B = A.filter(v => v.dt >= DERNIER && !v.de); A = (B.length > 5 ? B : [...A]).filter(v => v.v["1 jour"] != null).sort((a, b) => b.v["1 jour"] - a.v["1 jour"]); if (A.length < 6) return ""; return [...A.slice(0, 3), ...A.slice(-3).reverse()].map(v => caseB(v, nom?.(v))).join(""); };
const casesK = K => K.map(([k, n]) => caseB(VK.get(k), n)).join("");
const BMAR = {
  mouv: ["Hausses et baisses", () => bouts(VAL.filter(CLASSES[0][1]))],
  monde: ["Indices du monde", () => casesK([["^FCHI", "CAC 40"], ["^STOXX50E", "Euro Stoxx 50"], ["^GDAXI", "DAX"], ["^GSPC", "S&P 500"], ["^NDX", "Nasdaq 100"], ["^N225", "Nikkei 225"]])],
  taux: ["Taux à 10 ans", () => { const f = VK.get("FR10Y-FR"), d = VK.get("DE10Y-DE"), t = (k, n) => { const v = VK.get(k); return v ? caseB(v, n, `${prixf(v.p, 2)} %`, varT(v, "1 jour")) : ""; }, e = f && d ? Math.round((f.p - d.p) * 100) : 0, x = f?.pb && d?.pb && f.v["1 jour"] != null && d.v["1 jour"] != null ? Math.round(f.pb["1 jour"] - d.pb["1 jour"]) || 0 : null; return t("FR10Y-FR", "France") + t("DE10Y-DE", "Allemagne") + t("IT10Y-IT", "Italie") + t("US10Y", "États-Unis") + t("GB10Y-GB", "Royaume-Uni") + (f && d ? `<button type="button" class="${sens(x)}" data-a="val" data-k="${esc(f.k)}" aria-label="Écart entre la France et l’Allemagne, ${e} points de base"><span>OAT moins Bund</span><b class="${cls(x || null)}">${e} pb</b>${x == null ? "" : `<small>${pbT(x)}</small>`}</button>` : ""); }],
  sectE: ["Secteurs en Europe", () => bouts(sousG("Secteurs", "Europe"), secB)],
  sectU: ["Secteurs aux États-Unis", () => bouts(sousG("Secteurs", "États-Unis"), secB)],
  dev: ["Devises", () => casesK([["EURUSD=X", "EUR/USD"], ["EURGBP=X", "EUR/GBP"], ["EURCHF=X", "EUR/CHF"], ["USDJPY=X", "USD/JPY"], ["GBPUSD=X", "GBP/USD"], ["DX-Y.NYB", "Indice dollar"]])],
  mat: ["Matières premières", () => casesK([["BZ=F", "Brent"], ["TTF=F", "Gaz Europe"], ["GC=F", "Or"], ["HG=F", "Cuivre"], ["ZW=F", "Blé"], ["KC=F", "Café"]])],
  fav: ["Mes valeurs", () => S.fav.map(k => VK.get(k)).filter(Boolean).slice(0, 5).map(v => ligneVal(v, "1 jour")).join("") || `<p class="muet">Touche l’étoile d’une valeur pour la voir ici.</p>`]
};
const nomBl = b => b.t === "val" ? nomV(VK.get(b.k)) : BMAR[b.t][0];
const blocG = t => `<section class="bm-g"><h3>${BMAR[t][0]}</h3><div class="${t === "fav" ? "bm-l" : "bm-6"} ${/mouv|sect/.test(t) ? "hb" : ""}">${BMAR[t][1]()}</div></section>`;
const blocP = (v, seul) => { const q = serieD(v, "1 mois"), p = trace(q.y, 160, 48, 4), d = chemin(p), x = signe(v, "1 jour"); return `<button type="button" class="bm-p ${sens(x)} ${seul ? "seul" : ""}" data-a="val" data-k="${esc(v.k)}" aria-label="${esc(v.n)}, ${prixf(v.p, v.d)}${v.u || ""}, ${varT(v, "1 jour")}"><b>${esc(nomV(v))}</b><b class="large">${prixf(v.p, v.d)}${v.u || ""}</b><b class="${cls(x)}">${varT(v, "1 jour")}${dates(v) ? ` <small>${dates(v)}</small>` : ""}</b>${trait2(v) ? `<svg viewBox="0 0 160 48" preserveAspectRatio="none" aria-hidden="true"><path d="${d}L160 48L0 48Z"/><path d="${d}"/></svg>` : ""}</button>`; };
const grilleB = L => { let n = 0; return `<div class="blocs">${L.map((b, i) => { if (b.t !== "val") { n = 0; return blocG(b.t); } n++; return blocP(VK.get(b.k), n % 2 && L[i + 1]?.t !== "val"); }).join("")}</div>`; };
const quandB = () => !JMAJ ? "" : D.market?.exemple ? "cours inventés" : retardM() ? `cours du ${jm(DERNIER)}` : FERME ? `cours de ${JOURS[J(DERNIER).getDay()]}` : [jourDe(JMAJ), MAJ.marche.slice(11)].filter(Boolean).join(", ");
const blocsM = () => { const L = BL(); if (!VAL.length) return `<section class="bloc s-marche" style="padding-bottom:28px"><div class="tete2"><h2>Marché</h2></div>${sansCours()}</section>`; return `<section class="bloc s-marche" style="padding-bottom:28px"><div class="tete2"><h2>Marché <i class="date">${quandB()}</i></h2><button type="button" class="lien" data-a="onglet" data-k="marche">Tout voir${P("droite")}</button></div>${L.length ? grilleB(L) : ""}<button type="button" class="gros vide" style="margin-top:12px" data-a="blocs" data-k="accueil">${P("reglages")}Choisir mes blocs</button></section>`; };
/* choisir : ce qui est sur l'Accueil en haut, ce qu'on peut ajouter dessous, déjà dessiné */
const dessineBlocs = () => {
  const L = BL(), y = $("#bl-o", F) ? $(".f-corps", F).scrollTop : 0;
  feuille(`${fTete("Mes blocs")}<div class="f-corps" id="bl-o">${L.length ? `<p class="etiq">Sur ton Accueil</p><ol class="bm-o">${L.map((b, i) => `<li><b>${esc(nomBl(b))}</b><button type="button" class="ic" data-a="blHaut" data-i="${i}" ${i ? "" : "disabled"} aria-label="Monter ${esc(nomBl(b))}">${P("bas")}</button><button type="button" class="ic" data-a="blOte" data-i="${i}" aria-label="Retirer ${esc(nomBl(b))}">${P("croix")}</button></li>`).join("")}</ol>` : ""}
  <p class="etiq">Ajouter</p><button type="button" class="l" data-a="blVal" data-k="0">${P("loupe")}<span style="flex:1"><b>Une valeur</b><small>Son cours et sa courbe sur un mois</small></span>${P("plus")}</button>
  ${Object.keys(BMAR).filter(t => !BLT().some(b => b.t === t) && (t === "fav" || BMAR[t][1]())).map(t => `<div class="bm-x"><button type="button" data-a="blPlus" data-k="${t}" aria-label="Ajouter ${BMAR[t][0]}">${P("plus")}</button><div inert>${blocG(t)}</div></div>`).join("")}</div>`, { nom: "Mes blocs" });
  $(".f-corps", F).scrollTop = y; REFAIRE = dessineBlocs;
};
const poseBl = (L, mot, av) => { S.wm = [...L, ...BLT().filter(b => !blVu(b))]; garder(); if (ong === "accueil") tenir(fSource, RENDU.accueil); if (mot) dire(mot, av); };
/* une valeur à choisir : pour un bloc de l'Accueil, ou pour la comparer à une autre */
let CHV = null; // a : ce que fait la ligne touchée ; ok : celles qu'on peut prendre ; k : celles proposées avant de chercher
const choixVal = (a, ok, k) => { empiler(); CHV = { a, ok, k }; feuille(`${fTete("Une valeur")}<div class="f-corps"><label class="cher">${P("loupe")}<input id="bl-q" type="text" autocorrect="off" spellcheck="false" autocomplete="off" enterkeyhint="search" placeholder="Nom ou code" aria-label="Chercher une valeur"></label><div id="bl-l"></div></div>`, { nom: "Une valeur", haute: true }); listeBV(); if (pc) $("#bl-q").focus({ preventScroll: true }); };
const listeBV = () => { const q = $("#bl-q").value, A = (q.trim() ? chercheV(q) : CHV.k.map(k => VK.get(k)).filter((v, i, T) => v && T.indexOf(v) === i)).filter(CHV.ok).slice(0, 30); $("#bl-l").innerHTML = A.map(v => ligneVal(v, "1 jour").replace('data-a="val"', `data-a="${CHV.a}"`)).join("") || `<p class="muet">${q.trim() ? `Rien à ajouter pour « ${esc(q)} ».` : "Tape un nom ou un code."}</p>`; };
racine.addEventListener("input", e => { if (e.target.id === "bl-q") listeBV(); });
Object.assign(ACT, {
  blocs: () => { if (!$("#bl-o", F)) dansF = false; dessineBlocs(); },
  blHaut: b => { const i = +b.dataset.i, L = [...BL()]; [L[i - 1], L[i]] = [L[i], L[i - 1]]; poseBl(L); dessineBlocs(); ($(`[data-a=blHaut][data-i="${i - 1}"]:not(:disabled)`, F) || $("[data-a=blOte]", F))?.focus({ preventScroll: true }); },
  blOte: b => { const av = photo(), L = [...BL()], [x] = L.splice(+b.dataset.i, 1); poseBl(L, `${nomBl(x)} retiré de l’Accueil`, av); dessineBlocs(); },
  blPlus: b => { const av = photo(), t = b.dataset.k; poseBl([...BL(), { t }], `${BMAR[t][0]} : ajouté à l’Accueil`, av); dessineBlocs(); },
  blVal: () => { const D = new Set(BL().map(b => b.k)); choixVal("blAj", v => !D.has(v.k), [...S.fav, "^STOXX50E", "^NDX", "FR10Y-FR", "EURUSD=X", "BZ=F", "GC=F", "BTC-USD"]); },
  cmp: () => { const v = W.v; choixVal("cmpOk", x => x !== v && !x.pb === !v.pb && trait2(x), [{ "CAC 40": "^FCHI", "Euro Stoxx": "^STOXX50E", "Actions US": "^GSPC" }[v.g], ...VAL.filter(x => x.g === v.g && (v.pb && paysEch(v) ? paysEch(x)?.[1] === paysEch(v)[1] : x.sg === v.sg)).map(x => x.k), ...S.fav]); }, // un taux se compare à un taux
  cmpOk: b => { FP.at(-1).W.c = VK.get(b.dataset.k); depiler(); }, cmpOte: () => { delete W.c; dessineVal(); },
  blAj: b => { const av = photo(), k = b.dataset.k, L = [...BL()]; let i = L.length; while (i && L[i - 1].t !== "val") i--; L.splice(i, 0, { t: "val", k }); poseBl(L); depiler(); dire(`${nomV(VK.get(k))} : ajouté à l’Accueil`, av); },
  blV: () => { const av = photo(), k = W.v.k, L = BL(), d = L.some(b => b.k === k); if (d) poseBl(L.filter(b => b.k !== k)); else { const M = [...L]; let i = M.length; while (i && M[i - 1].t !== "val") i--; M.splice(i, 0, { t: "val", k }); poseBl(M); } dessineVal(); dire(d ? "Retiré de l’Accueil" : "Ajouté à l’Accueil", av); }
});

/* le logo : deux colonnes de la semaine, la case du jour les relie, le tout monte et dessine un H ; nu = sans son carré bleu */
function LOGO(nu) { const r = (x, y, h, c) => `<rect x="${x}" y="${y}" width="98" height="${h}" rx="26" fill="${c}"/>`; return `<svg class="logo-h" viewBox="${nu ? "98 106 316 300" : "0 0 512 512"}" aria-hidden="true">${nu ? "" : '<rect width="512" height="512" rx="114" fill="#1D3BE0"/>'}${r(98, 142, 264, "#fff")}${r(207, 207, 98, "#FF7A3D")}${r(316, 106, 264, "#fff")}</svg>`; }
