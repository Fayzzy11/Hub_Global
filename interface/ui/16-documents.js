/* ---------- documents : tes dossiers, et le tri de ce qui attend ---------- */
/* Un document (d) est désigné par d.id, le chemin qu'il avait à la dernière lecture du dépôt ; S.dm dit où il est maintenant
   (null : supprimé). Les dossiers gardent leur vrai chemin (« cours/<id> ») ; nomsD() donne le nom qu'on lit. Voir pont/60. */
let DOCS = [], DK = new Map();
const NOMS_D = new Map(), nomsD = ch => { if (!NOMS_D.has(ch)) NOMS_D.set(ch, FICHIERS.noms(ch)); return NOMS_D.get(ch); };
let TRI = "à trier"; // le vrai nom du dossier « À trier »
/* « 2 novembre » ne doit pas trouver le 12, ni « 1 décembre » oublier le 1er */
const mot = (s, x) => /^\d{1,2}$/.test(x) ? RegExp(`(^|\\D)0?${+x}(er)?(?!\\d)`).test(s) : s.includes(x);
const dateQ = q => { const s = sans(q), n = s.match(/(?:^|\s)(\d{1,2})\/(\d{1,2})(?:\/(?:20)?(\d\d))?(?=\s|$)/), x = n || s.match(/(?:^|\s)(\d{1,2})(?:er)?\s+([a-z]{3,})\.?(?:\s+20(\d\d))?(?=\s|$)/); if (!x) return null; const m = n ? +n[2] - 1 : MOIS.findIndex(y => sans(y).startsWith(x[2])); return m >= 0 && m < 12 && +x[1] > 0 && +x[1] < 32 ? { j: +x[1], m, a: x[3], r: s.replace(x[0], " ").replace(/(^|\s)(le|du|au)(?=\s|$)/g, " ").trim() } : null; };
const leJour = (q, d) => J(d).getDate() === q.j && J(d).getMonth() === q.m && (!q.a || d.slice(2, 4) === q.a);
const cheminD = d => S.dm[d.id] === undefined ? d.id : S.dm[d.id];
const dosD = d => { const c = cheminD(d); return c == null ? null : c.split("/").slice(1, -1).join("/") || TRI; }; // à la racine de documents/ : pas encore rangé
const ouD = d => { const ch = dosD(d); return ch == null ? "" : nomsD(ch).join(", "); };
const dansTri = ch => ch != null && (ch === TRI || ch.startsWith(TRI + "/")), attendD = () => DOCS.filter(d => dansTri(dosD(d)));
const EXT = { pdf: "pdf", docx: "doc", doc: "doc", xlsx: "xls", xls: "xls", xlsm: "xls", csv: "xls", pptx: "ppt", ppt: "ppt" };
const SORTE = { pdf: "PDF", docx: "Word", doc: "Word", xlsx: "Excel", xls: "Excel", xlsm: "Excel", csv: "Tableau", pptx: "PowerPoint", ppt: "PowerPoint", txt: "Texte", md: "Texte", vtt: "Texte", png: "Image", jpg: "Image", jpeg: "Image", gif: "Image", webp: "Image", zip: "Archive" };
const tuileD = d => `<span class="ext x-${EXT[d.e] || "aut"}">${esc(d.e.toUpperCase().slice(0, 4) || "·")}</span>`;
const nomD = d => { const n = fichD(d); return d.b != null && /^\d{4}-\d\d-\d\d/.test(n) ? `Brief du ${long(n.slice(0, 10))}${/^\d{4}-\d\d-\d\d-(\d+)\./.test(n) ? ", n° " + n.match(/-(\d+)\.[a-z]+$/)[1] : ""}` : n.replace(/\.[a-z0-9]{1,5}$/i, "").replace(/_/g, " "); };
const fichD = d => (cheminD(d) ?? d.id).split("/").pop();
const detailD = d => [SORTE[d.e] || (d.e ? d.e.toUpperCase() : "Fichier"), fTaille(d.t).replace(" ", "\u00a0"), d.j && jm(d.j)].filter(Boolean).join(", ");
const poserDocs = L => { NOMS_D.clear(); TRI = FICHIERS.aTrier(); DOCS = L.map(x => ({ ...x, e: (x.id.match(/\.([a-z0-9]{1,5})$/i)?.[1] || "").toLowerCase() })); DK = new Map(DOCS.map(d => [d.id, d])); };
poserDocs(R0.docs);
const zD = d => sans([ouD(d), fichD(d), nomD(d)].join(" ")), chercheD = q => { const dq = dateQ(q), m = sans(q).split(/\s+/).filter(Boolean), mr = dq ? dq.r.split(/\s+/).filter(Boolean) : m; return m.length ? DOCS.filter(d => { if (cheminD(d) == null) return false; const z = zD(d); if (d.b == null) return m.every(x => mot(z, x)); if (dq && !leJour(dq, fichD(d).slice(0, 10))) return false; const zn = sans(`${ouD(d)} ${nomD(d)}`); return mr.every(x => mot(/^\d{1,2}$/.test(x) ? zn : z, x)); }) : []; }; // dans le dossier où il est maintenant
const ligneD = (d, ou) => `<button type="button" class="l ld" data-a="doc" data-k="${esc(d.id)}">${tuileD(d)}<span><b>${esc(nomD(d))}</b>${ou ? `<small>${esc(ouD(d))}</small>` : ""}</span></button>`;
const interne = ch => /^(cours|projets|networking\/calls)$/.test(ch); // un dossier qui ne fait que ranger les autres
/* Tous les dossiers où l'on peut ranger, avec ceux des cours et des projets même vides */
const destinations = () => { const s = new Set([TRI, ...FICHIERS.fixes(), ...S.dn]); DOCS.forEach(d => { const Q = (dosD(d) || TRI).split("/"); Q.forEach((_, i) => s.add(Q.slice(0, i + 1).join("/"))); }); return [...s].filter(x => !interne(x) && !/^briefs(\/|$)/.test(x)).sort((a, b) => (b === TRI) - (a === TRI) || nomsD(a).join(" ").localeCompare(nomsD(b).join(" "), "fr", { numeric: true })); };
const optsD = v => opts(destinations().map(x => [esc(x), esc(nomsD(x).join(" / "))]), esc(v));
const COUL_D = { briefs: "briefs", cours: "cours", networking: "reseau" };

/* ---------- la page ---------- */
const etatD = () => { // où en sont la lecture et les envois, en une ligne
  const f = FICHIERS, x = f.depot, n = f.reste().length, L = (t, b = "") => `<p class="alerte">${t}${b}</p>`, re = (a, t = "Réessayer") => `<button type="button" data-a="${a}">${t}</button>`;
  if (x?.en) return `<div class="d-env"><p>Envoi ${x.N > 1 ? `${Math.min(x.n + 1, x.N)} sur ${x.N}` : `de « ${esc(x.nom.slice(0, 60))} »`}. ${Date.now() - x.t > 15e3 ? "C’est plus long que prévu, l’app réessaie toute seule. " : ""}Garde l’app ouverte.</p><div class="prog ${x.N > 1 ? "" : "va"}"><i style="width:${x.N > 1 ? x.n / x.N * 100 : 30}%"></i></div></div>`;
  if (x?.echec) return L(esc(x.echec), x.fichiers?.length ? re("docEncore") : re("docVu", "OK"));
  const attend = n ? `${n > 1 ? `Tes ${n} rangements partiront` : "Ton rangement partira"} dès que le réseau revient.` : "";
  if (f.panne && n) return L(`Hors ligne. ${attend}`);
  if (f.etat === "copie" && f.erreur) return L(f.erreur === "Pas de connexion" ? `Hors ligne : voici la dernière liste connue. ${attend}` : `Liste pas à jour. ${esc(f.erreur)}.`, re("docRelire"));
  return "";
};
const peindreEtatD = () => { $$(".doc-e").forEach(z => { const h = etatD(); if (z.dataset.h !== h) { z.dataset.h = h; z.innerHTML = h; } }); };
const btAjout = (vide, t) => `<label class="gros ${vide ? "vide" : ""}">${P("envoi")}${t}<input type="file" multiple data-c="docP" aria-label="${t}"></label>`;
const pageDocs = () => {
  const p = pousser(nomRetour(), `<div class="defile" id="p-doc"><div id="doc-h"></div><div class="doc-e"></div><label class="cher">${P("loupe")}<input data-f="docs" type="text" autocorrect="off" spellcheck="false" enterkeyhint="search" placeholder="Nom du fichier" aria-label="Chercher un document" autocomplete="off"></label><div id="doc-l"></div></div>`, "", "Documents"); p.classList.add("racine"); p.f = { q: "", n: 60 }; p.ch = ""; p.docs = 1;
  p.redessine = () => {
    const q = sans(p.f.q).split(/\s+/).filter(Boolean), z = $("#doc-l", p), V = DOCS.filter(d => cheminD(d) != null), fixes = [...FICHIERS.fixes(), ...S.dn]; let ch = p.ch;
    while (ch && !dansTri(ch) && !V.some(d => dosD(d) === ch || dosD(d).startsWith(ch + "/")) && !fixes.some(x => x === ch || x.startsWith(ch + "/"))) ch = ch.split("/").slice(0, -1).join("/"); p.ch = ch; // le dossier n'existe plus : on remonte
    const nt = attendD().length, trie = nt && dansTri(ch) && !q.length; // sur la page d'accueil des documents, la case « À trier » suffit
    $("#doc-h", p).innerHTML = `<h1 class="titre large">Documents</h1>${trie ? `<button type="button" class="gros" data-a="docTri">${nt > 1 ? `Trier les ${nt}` : "Trier le document"}</button>` : ""}`; peindreEtatD();
    if (!GH.pret) return void (z.innerHTML = `<div class="rien"><b class="large">Rien à montrer ici</b><p>Tes documents sont dans ton dépôt privé. Relie-le dans les réglages pour les voir.</p><button type="button" class="gros" data-a="ancienne" data-k="reglages">Ouvrir les réglages</button></div>`);
    if (!V.length && FICHIERS.etat !== "ok") return void (z.innerHTML = FICHIERS.etat === "coupe" ? `<div class="rien"><b class="large">Liste indisponible</b><p>${esc(FICHIERS.erreur || "Pas de connexion")}. Elle se relira toute seule.</p><button type="button" class="gros vide" data-a="docRelire">Réessayer</button></div>` : `<p class="muet" role="status">Lecture de tes documents…</p>`);
    if (q.length) { const A = chercheD(p.f.q); z.innerHTML = A.length ? `<p class="muet">${pl(A.length, "document")}</p>${A.slice(0, p.f.n).map(d => ligneD(d, 1)).join("")}${A.length > p.f.n ? '<button type="button" class="gros vide autre" data-a="docPlus">Afficher la suite</button>' : ""}` : `<p class="muet">Aucun document pour « ${esc(p.f.q)} ».</p>`; return marquer(); }
    const plat1 = dansTri(ch), T = V.filter(d => !ch || dosD(d) === ch || dosD(d).startsWith(ch + "/")), N = ch ? ch.split("/").length : 0, S1 = new Map(), sous = x => { const s = x.split("/")[N]; return s && (!ch || x.startsWith(ch + "/")) ? s : ""; };
    if (!plat1) { [...S.dn, ...(ch ? FICHIERS.fixes() : FICHIERS.fixes().filter(x => x.startsWith("cours/")))].forEach(x => { const s = sous(x); if (s) S1.set(s, 0); }); T.forEach(d => { const s = sous(dosD(d)); if (s) S1.set(s, (S1.get(s) || 0) + 1); }); }
    const sch = s => ch ? `${ch}/${s}` : s, nm = s => nomsD(sch(s)).at(-1), D = [...S1].sort((a, b) => (sch(b[0]) === TRI) - (sch(a[0]) === TRI) || nm(a[0]).localeCompare(nm(b[0]), "fr", { numeric: true })), Fi = T.filter(d => plat1 || dosD(d) === ch).sort((a, b) => a.b != null && b.b != null ? (fichD(a) < fichD(b) ? 1 : -1) : fichD(a).localeCompare(fichD(b), "fr", { numeric: true }));
    const Q = ch.split("/"), fil = ch ? `<nav class="fila" aria-label="Dossier">${[["", "Documents"], ...Q.map((_, i) => [Q.slice(0, i + 1).join("/"), nomsD(ch)[i]])].map(([k, n], i, A) => i < A.length - 1 ? `<button type="button" data-a="docV" data-k="${esc(k)}">${esc(n)}</button>${P("droite")}` : `<b>${esc(n)}</b>`).join("")}${libreD(ch) ? `<button type="button" class="ic" data-a="docMenu" data-k="${esc(ch)}" aria-label="Changer ce dossier">${P("points")}</button>` : ""}</nav>` : "";
    const nd = `<button type="button" class="gros vide" data-a="docDos">${P("dossier")}Nouveau dossier</button>`;
    z.innerHTML = ch ? `${fil}${plat1 ? `<div class="duo2">${btAjout(1, "Ajouter un document")}</div>` : /^briefs/.test(ch) ? "" : `<div class="duo2">${interne(ch) ? "" : btAjout(0, "Ajouter")}${ch === "cours" || ch === "projets" ? "" : nd}</div>`}${D.map(([s, k]) => `<button type="button" class="l" data-a="docV" data-k="${esc(sch(s))}">${P("dossier")}<span><b>${esc(nm(s))}</b><small>${k ? pl(k, "document") : "Vide"}</small></span>${chev}</button>`).join("")}${Fi.map(d => ligneD(d)).join("")}${D.length || Fi.length ? "" : `<p class="muet">${plat1 ? "Tout est rangé." : S.dn.includes(ch) ? "Ce dossier est vide. Il sera créé pour de bon avec son premier document." : "Ce dossier est vide."}</p>`}`
      : `<div class="dos">${D.map(([s, k]) => `<button type="button" class="${s === TRI ? "att1" : ""}" data-a="docV" data-k="${esc(s)}"><span>${P(s === TRI ? "envoi" : COUL_D[s] || "dossier")}<b>${esc(nm(s))}</b></span><span class="g"><b class="large">${k}</b>${s === TRI ? "à ranger" : k > 1 ? "documents" : "document"}</span></button>`).join("")}</div>${V.length ? "" : `<p class="muet">Aucun document pour l’instant.</p>`}<div class="d-bas">${btAjout(0, "Ajouter un document")}${nd}</div>`; marquer();
  };
  p.redessine(); FICHIERS.suivre(); FICHIERS.rafraichir();
};

/* ---------- où ranger : les mots du nom, comparés aux dossiers et à ce qui s'y trouve déjà ---------- */
const BANALS = new Set("de du des la le les un une et en au aux pour avec sur dans par the of and for to in on my mon ma mes doc docs document documents fichier file files scan image img photo capture copie copy final finale def version new nouveau page pages projet project dossier notes note cours course".split(" "));
const motsD = s => sans(s).split(/[^a-z0-9]+/).filter(x => x.length > 1 && !/^v?\d+$/.test(x) && !BANALS.has(x)), proche = (a, b) => a === b || (a.length > 4 && b.length > 4 && a.slice(0, 5) === b.slice(0, 5));
const proposeD = (d, n = 4, recents = []) => { // rend [[dossier, note]…], le plus probable d'abord ; une note de 1 ou plus : le nom parle
  const M = [...new Set(motsD(nomD(d)))], T = new Map(destinations().filter(x => !dansTri(x)).map(x => [x, { c: 0, w: new Map() }]));
  for (const x of DOCS) { const g = x !== d && x.b == null && T.get(dosD(x)); if (!g) continue; g.c++; for (const m of new Set(motsD(nomD(x)))) g.w.set(m, (g.w.get(m) || 0) + 1); }
  const partout = new Map(M.map(m => [m, [...T.values()].filter(g => g.w.has(m)).length]));
  return [...T].map(([x, g]) => {
    const N = nomsD(x), fin = motsD(N.at(-1) + " " + x.split("/").at(-1)), haut1 = motsD(N.slice(0, -1).join(" ")); let s = 0;
    for (const m of M) { if (fin.some(y => proche(m, y))) s += 5; else if (haut1.some(y => proche(m, y))) s += 2; if (g.w.has(m)) s += Math.min(3, 1 + 2 * g.w.get(m) / g.c) / partout.get(m); }
    if (s >= 1) s += .1; const r = recents.indexOf(x); if (r >= 0) s += .6 - r * .1; s += Math.min(.3, g.c / 100); if (/^networking\/(checklists|calls)/.test(x) && s < 5) s -= 2; return [x, s];
  }).sort((a, b) => b[1] - a[1] || nomsD(a[0]).join(" ").localeCompare(nomsD(b[0]).join(" "), "fr")).slice(0, n);
};

/* ---------- la fiche d'un document ---------- */
const partage = () => doigt && !!navigator.canShare?.({ files: [new File([""], "a.pdf", { type: "application/pdf" })] });
const ficheDoc = id => {
  const d = DK.get(id); if (!d || cheminD(d) == null) return; const k = esc(id), lu = !!MIMES[d.e], sort = partage() ? "Partager" : "Télécharger", tr = dansTri(dosD(d));
  feuille(`${fTete(nomD(d))}<div class="f-corps"><div class="fi-t">${tuileD(d)}<div><p>${esc(fichD(d))}</p><p class="muet">${esc([ouD(d), detailD(d)].join(", "))}</p></div></div>
  ${lu ? `<button type="button" class="gros" data-a="docLire" data-k="${k}">Ouvrir</button>` : `<button type="button" class="gros" data-a="docSort" data-k="${k}">${sort === "Partager" ? "Ouvrir dans une autre app" : "Télécharger"}</button>`}
  ${tr ? `<p class="etiq">Ranger dans</p>${proposeD(d).map(([x]) => `<button type="button" class="l" data-a="docR" data-k="${k}" data-d="${esc(x)}">${P("dossier")}<span><b>${esc(nomsD(x).at(-1))}</b>${x.includes("/") ? `<small>${esc(nomsD(x).slice(0, -1).join(", "))}</small>` : ""}</span></button>`).join("")}` : ""}
  <label class="reg"><span>Dossier</span><b>${esc(nomsD(dosD(d)).at(-1))}</b>${P("bas")}<select data-c="docO" data-k="${k}" aria-label="Changer de dossier">${optsD(dosD(d))}<option value="*">Nouveau dossier…</option></select></label>
  <div class="trio d-act"><button type="button" data-a="docNom" data-k="${k}">${P("crayon")}Renommer</button>${lu ? `<button type="button" data-a="docSort" data-k="${k}">${P("envoi")}${sort}</button>` : ""}<button type="button" class="sup" data-a="docSup" data-k="${k}">${P("croix")}Supprimer</button></div></div>`, { nom: nomD(d) }); REFAIRE = () => ficheDoc(id);
};
const bougerD = (L, t) => { const av = photo(); for (const [id, c] of L) c === id ? delete S.dm[id] : S.dm[id] = c; garder(); fermer(); redessine(); dire(t, av); };
const versD = (d, ch) => ch === dosD(d) && cheminD(d).split("/").length > 2 ? cheminD(d) : FICHIERS.libre(`documents/${ch}/${fichD(d)}`); // le chemin d'un document rangé là
const rangerD = (id, ch) => { const d = DK.get(id); if (d) bougerD([[id, versD(d, ch)]], `Rangé dans ${nomsD(ch).at(-1)}`); };
const erreurF = m => { const z = $("#d-err"); if (z) { z.textContent = m; z.hidden = !m; } };
const champD = (id, n, v = "", plus = "") => `<label class="ligne-c"><span>${n}</span><input id="${id}" type="text" maxlength="120" autocomplete="off" autocorrect="off" value="${esc(v).replace(/\u00a0/g, " ")}" ${plus}></label>`;
const valider = (id, f) => { const i = $("#" + id); i.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); f(); } }); i.focus({ preventScroll: true }); i.select(); };
const propre = s => nomSur(s).replace(/^[.\s]+/, "").replace(/\s+/g, " ").slice(0, 120).trim(); // un nom que le dépôt accepte
const renommerD = id => {
  const d = DK.get(id), n = fichD(d), x = n.match(/\.[a-z0-9]{1,5}$/i)?.[0] || ""; empiler();
  feuille(`${fTete("Renommer")}<div class="f-corps">${champD("d-nom", "Nom", n.slice(0, n.length - x.length))}<p class="alerte" id="d-err" hidden></p><button type="button" class="gros" data-a="docNomOk" data-k="${esc(id)}" style="margin-top:16px">Renommer</button></div>`, { nom: "Renommer" }); valider("d-nom", () => ACT.docNomOk({ dataset: { k: id } }));
};
/* Une demande avant de supprimer, la même dans la fiche et dans le tri */
let OUI = null;
const demander = (t, p, oui, f) => { empiler(); feuille(`${fTete(t)}<div class="f-corps">${p}<div class="duo"><button type="button" data-a="${FP.length ? "fRetour" : "fermer"}">Garder</button><button type="button" class="sup" data-a="docOui">${oui}</button></div></div>`, { nom: t }); OUI = f; };
const supprimerD = (id, f) => { const d = DK.get(id); demander("Supprimer ce document ?", `<div class="fi-t">${tuileD(d)}<div><p>${esc(nomD(d))}</p><p class="muet">${esc(detailD(d))}</p></div></div><p style="line-height:1.45">Il disparaît du Hub, sur tous tes appareils. Tu pourras annuler juste après.</p>`, "Supprimer", f); };

/* ---------- dossiers : en choisir un, en créer, les renommer ---------- */
let CHX = null; // ce qu'on fait du dossier choisi
const choisirD = (t, f, { sauf = () => false, creer = true } = {}) => {
  empiler(); const L = destinations().filter(x => !sauf(x));
  feuille(`${fTete(t)}<div class="f-corps d-choix"><label class="cher">${P("loupe")}<input id="d-q" type="text" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="search" placeholder="Nom du dossier" aria-label="Chercher un dossier"></label><div id="d-l"></div></div>`, { nom: t, haute: true }); CHX = f;
  const voir = () => { const m = sans($("#d-q").value).split(/\s+/).filter(Boolean), A = L.filter(x => m.every(y => sans(nomsD(x).join(" ")).includes(y))); $("#d-l").innerHTML = `${creer ? `<button type="button" class="l" data-a="docDos" data-v="1">${P("plus")}<span><b>Nouveau dossier</b></span></button>` : ""}${A.map(x => `<button type="button" class="l" data-a="docChx" data-d="${esc(x)}">${P(x === TRI ? "envoi" : "dossier")}<span><b>${esc(nomsD(x).at(-1))}</b>${x.includes("/") ? `<small>${esc(nomsD(x).slice(0, -1).join(", "))}</small>` : ""}</span></button>`).join("")}${A.length ? "" : '<p class="muet">Aucun dossier avec ce nom.</p>'}`; };
  $("#d-q").addEventListener("input", voir); voir(); if (pc) $("#d-q").focus({ preventScroll: true });
};
const creerD = (dans, f) => { // f : range aussitôt quelque chose dedans ; sinon le dossier attend son premier document
  const P1 = ["", ...destinations().filter(x => !dansTri(x) && !/^networking\/(checklists|calls)/.test(x))]; if (!P1.includes(dans)) dans = ""; empiler();
  feuille(`${fTete("Nouveau dossier")}<div class="f-corps">${champD("d-nom", "Nom")}<label class="reg" style="margin-top:8px"><span>Dans</span><b id="d-dans">${esc(dans ? nomsD(dans).join(" / ") : "Documents")}</b>${P("bas")}<select id="d-sel" data-c="docDans" aria-label="Dans quel dossier">${opts(P1.map(x => [esc(x), x ? esc(nomsD(x).join(" / ")) : "Documents"]), esc(dans))}</select></label><p class="alerte" id="d-err" hidden></p><button type="button" class="gros" data-a="docDosOk" style="margin-top:16px">Créer</button></div>`, { nom: "Nouveau dossier" }); CHX = f || null; valider("d-nom", () => ACT.docDosOk());
};
const libreD = ch => ch && !dansTri(ch) && !/^(briefs|cours|projets|networking)$/.test(ch) && !/^(cours|projets)\/[^/]+$/.test(ch) && !/^(briefs|networking\/(calls|checklists))(\/|$)/.test(ch); // les autres dossiers sont tenus par l'app
const dejaLa = ch => destinations().concat(["briefs", "cours", "projets", "networking"]).some(x => sans(x) === sans(ch) || sans(nomsD(x).join("/")) === sans(ch));
const deplacerDos = (ch, vers, t) => {
  const av = photo(); for (const d of DOCS) { const x = dosD(d); if (x === ch || x?.startsWith(ch + "/")) S.dm[d.id] = `documents/${vers}${cheminD(d).slice(10 + ch.length)}`; if (S.dm[d.id] === d.id) delete S.dm[d.id]; }
  S.dn = S.dn.map(x => x === ch || x.startsWith(ch + "/") ? vers + x.slice(ch.length) : x); garder(); fermer(); const p = PAGES.at(-1); if (p?.docs) p.ch = vers; redessine(); dire(t, av);
};
const menuDos = ch => {
  const n = DOCS.filter(d => dosD(d) === ch || dosD(d)?.startsWith(ch + "/")).length;
  feuille(`${fTete(nomsD(ch).at(-1))}<div class="f-corps"><p class="muet">${n ? pl(n, "document") : "Dossier vide"}</p><button type="button" class="l" data-a="docDosNom" data-k="${esc(ch)}">${P("crayon")}<b>Renommer</b></button><button type="button" class="l" data-a="docDosVers" data-k="${esc(ch)}">${P("dossier")}<b>Déplacer dans un autre dossier</b></button>${n ? "" : `<button type="button" class="l" data-a="docDosSup" data-k="${esc(ch)}">${P("croix")}<b>Retirer ce dossier</b></button>`}</div>`, { nom: nomsD(ch).at(-1) }); REFAIRE = () => menuDos(ch);
};

/* ---------- ouvrir, partager, télécharger ---------- */
const coupure = e => e?.message === "Pas de connexion" ? "Pas de connexion. Ce document s’ouvrira quand le réseau reviendra." : `Ce document ne s’ouvre pas. ${e?.message || ""}`;
const rateD = (p, id, e) => { const z = p && $(".rien", p); if (z) z.innerHTML = `<b class="large">Ouverture impossible</b><p>${esc(coupure(e))}</p><button type="button" class="gros vide" data-a="docReprend" data-k="${esc(id)}">Réessayer</button>`; };
const lireDoc = id => {
  const d = DK.get(id); if (!d || cheminD(d) == null) return; if (d.b != null && BRIEFS.some(b => String(b.id) === String(d.b))) return ACT.brief({ dataset: { k: d.b } });
  const t = MIMES[d.e], nom = nomD(d); if (!t) return sortirDoc(id);
  const o = FICHIERS.octets(id); if (t !== "application/pdf") return lireAutre(d, t, o);
  o.catch(e => pdfLib().catch(() => {}).then(() => setTimeout(() => { const p = PAGES.at(-1); if (p?.getAttribute("aria-label") === nom) rateD(p, id, e); }, 60))); ouvrirPdf({ name: nom + ".pdf" }, o);
};
const lireAutre = async (d, t, o) => { // une image dans le lecteur de pages ; un texte dans une page simple
  fermer(); const nom = nomD(d), dOu = nomRetour(), p = pousser(dOu, `<div class="defile"><div class="rien" style="padding-inline:0"><b class="large">Ouverture…</b><p>${esc(nom)}</p></div></div>`, "", nom); p.redessine = () => {};
  try {
    const b = await o; if (!PAGES.includes(p)) return;
    if (!t.startsWith("image/")) { let s = new TextDecoder().decode(b); if (s.includes("\ufffd")) s = new TextDecoder("windows-1252").decode(b); $(".defile", p).innerHTML = `<h1 class="titre large">${esc(nom)}</h1><pre class="d-texte" style="font-size:${S.taille}px"></pre>`; $("pre", p).textContent = s; return; }
    const u = URL.createObjectURL(new Blob([b], { type: t })), im = new Image(); im.src = u; await im.decode(); if (!PAGES.includes(p)) return URL.revokeObjectURL(u);
    const L = im.naturalWidth || 800, H = im.naturalHeight || 600, img = c => `<img class="${c}" src="${u}" alt="">`; p.source = null; retour();
    lecteur({ nom, n: 1, L, H, corps: 10, hautDe: () => H, corpsDe: () => 10, cols: async () => [], vign: () => img("cv"), poser: async z => { im.style.cssText = `display:block;width:${L}px;height:${H}px`; im.alt = nom; im.draggable = false; z.replaceChildren(im); }, fin: () => URL.revokeObjectURL(u) }, dOu);
  } catch (e) { if (PAGES.includes(p)) rateD(p, d.id, e?.message === "Pas de connexion" ? e : { message: "Le fichier est peut-être abîmé." }); }
};
const TYPES_O = { docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", doc: "application/msword", xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", xls: "application/vnd.ms-excel", pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation", ppt: "application/vnd.ms-powerpoint" };
const sortirDoc = async (id, b) => { // partagé vers une autre app au téléphone, téléchargé sur ordinateur
  const d = DK.get(id); if (!d) return; if (b) b.disabled = true; dire("Préparation…"); let o; try { o = await FICHIERS.octets(id); } catch (e) { return dire(coupure(e)); } finally { if (b) b.disabled = false; }
  const f = new File([o], fichD(d), { type: MIMES[d.e] || TYPES_O[d.e] || "application/octet-stream" });
  if (partage() && navigator.canShare({ files: [f] })) try { oublier(); await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === "AbortError") return; if (e.name === "NotAllowedError") return dire("C’est prêt. Appuie encore une fois."); }
  const a = document.createElement("a"); a.href = URL.createObjectURL(f); a.download = f.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); dire("Document téléchargé");
};

/* ---------- ce que font les boutons ---------- */
Object.assign(ACT, {
  docV: b => { const p = PAGES.at(-1); p.ch = b.dataset.k; p.f.q = ""; $("[data-f]", p).value = ""; $("#p-doc", p).scrollTop = 0; p.redessine(); },
  doc: b => { const d = DK.get(b.dataset.k); if (!d) return; if (d.b != null) { fermer(); lireDoc(d.id); } else { empiler(); ficheDoc(d.id); } },
  docR: b => rangerD(b.dataset.k, b.dataset.d), docLire: b => lireDoc(b.dataset.k), docSort: b => sortirDoc(b.dataset.k, b),
  docReprend: b => { const k = b.dataset.k; PAGES.at(-1).source = null; retour(); lireDoc(k); },
  docNom: b => renommerD(b.dataset.k),
  docNomOk: b => { const d = DK.get(b.dataset.k), n = fichD(d), x = n.match(/\.[a-z0-9]{1,5}$/i)?.[0] || "", v = propre($("#d-nom").value); if (!v) return erreurF("Il manque le nom."); const c = cheminD(d).split("/").slice(0, -1).concat(v + x).join("/"); if (c === cheminD(d)) return fermer(); if (DOCS.some(o => o !== d && cheminD(o)?.toLowerCase() === c.toLowerCase())) return erreurF("Un document porte déjà ce nom ici."); bougerD([[d.id, c]], "Document renommé"); },
  docSup: b => supprimerD(b.dataset.k, () => bougerD([[b.dataset.k, null]], "Document supprimé")), docOui: () => { const f = OUI; OUI = null; f?.(); },
  docDos: b => { const p = PAGES.at(-1), f = b.dataset.v ? CHX : null; creerD(p?.docs ? p.ch : "", f); }, docChx: b => { const f = CHX; CHX = null; f?.(b.dataset.d); },
  docDosOk: () => { const v = propre($("#d-nom").value), dans = $("#d-sel").value, ch = dans ? `${dans}/${v}` : v, f = CHX; if (!v) return erreurF("Il manque le nom."); if (dejaLa(ch)) return erreurF("Ce dossier existe déjà."); CHX = null; if (f) return f(ch); const av = photo(); S.dn.push(ch); garder(); fermer(); const p = PAGES.at(-1); if (p?.docs) p.ch = ch; redessine(); dire("Dossier créé", av); },
  docMenu: b => menuDos(b.dataset.k),
  docDosNom: b => { const ch = b.dataset.k; empiler(); feuille(`${fTete("Renommer le dossier")}<div class="f-corps">${champD("d-nom", "Nom", ch.split("/").at(-1))}<p class="alerte" id="d-err" hidden></p><button type="button" class="gros" data-a="docDosNomOk" data-k="${esc(ch)}" style="margin-top:16px">Renommer</button></div>`, { nom: "Renommer le dossier" }); valider("d-nom", () => ACT.docDosNomOk({ dataset: { k: ch } })); },
  docDosNomOk: b => { const ch = b.dataset.k, v = propre($("#d-nom").value), n = ch.split("/").slice(0, -1).concat(v).join("/"); if (!v) return erreurF("Il manque le nom."); if (n === ch) return fermer(); if (sans(n) !== sans(ch) && dejaLa(n)) return erreurF("Ce dossier existe déjà."); deplacerDos(ch, n, "Dossier renommé"); },
  docDosVers: b => { const ch = b.dataset.k, s = ch.split("/").at(-1), ici = ch.split("/").slice(0, -1).join("/"); choisirD("Déplacer dans", x => { const n = `${x}/${s}`; dejaLa(n) ? dire("Un dossier porte déjà ce nom là-bas.") : deplacerDos(ch, n, `Dossier déplacé dans ${nomsD(x).at(-1)}`); }, { creer: false, sauf: x => dansTri(x) || x === ici || x === ch || x.startsWith(ch + "/") || /^networking\/(calls|checklists)/.test(x) }); },
  docDosSup: b => { const av = photo(), ch = b.dataset.k; S.dn = S.dn.filter(x => x !== ch && !x.startsWith(ch + "/")); garder(); fermer(); redessine(); dire("Dossier retiré", av); },
  docPlus: () => { const p = PAGES.at(-1); p.f.n += 100; p.redessine(); }, docTri: () => { fermer(); pileD(); },
  docRelire: () => { FICHIERS.erreur = ""; if (!FICHIERS.base.length) FICHIERS.etat = "attente"; PAGES.at(-1)?.redessine?.(); FICHIERS.reveil(); }, docVu: () => { FICHIERS.depot = null; peindreEtatD(); }, docEncore: () => { const x = FICHIERS.depot; if (x?.fichiers) { FICHIERS.depot = null; FICHIERS.deposer(x.fichiers, x.dossier, x.repris); } }
});
Object.assign(CH, {
  docO: i => { const k = i.dataset.k; if (i.value !== "*") return rangerD(k, i.value); i.value = dosD(DK.get(k)); creerD("", ch => rangerD(k, ch)); },
  docDans: i => { $("#d-dans").textContent = i.selectedOptions[0].textContent; },
  docP: i => { const L = [...i.files], p = PAGES.at(-1), ch = p?.docs && p.ch && !interne(p.ch) ? p.ch : TRI; i.value = ""; if (L.length) { oublier(); FICHIERS.deposer(L, "documents/" + ch); peindreEtatD(); } }
});

/* ---------- le lien avec le dépôt : la liste arrive, un envoi se termine ou échoue ---------- */
let nTri = compte0();
function compte0() { return attendD().length; }
const suiteD = o => {
  if (o.liste) poserDocs(FICHIERS.docs()); if (o.liste || o.rangement) { S.dm = { ...FICHIERS.dm }; S.dn = [...FICHIERS.vides]; DEPART_S.dm = JSON.stringify(S.dm); DEPART_S.dn = JSON.stringify(S.dn); NOMS_D.clear(); }
  if (o.liste || o.rangement) { const p = PAGES.at(-1), n = compte0(); if (p?.docs) p.redessine(); if (n !== nTri) { nTri = n; if (!PAGES.length && ong === "tout") RENDU.tout(); barre(); } }
  if (o.coupe && PAGES.at(-1)?.docs) PAGES.at(-1).redessine();
  peindreEtatD(); PAGES.find(p => p.tri)?.suite(o);
  if (o.echec) { const t = o.k.length > 1 ? `${o.k.length} documents sont revenus à leur place` : "Le document est revenu à sa place"; dire(t); FICHIERS.depot = { echec: `${t}. ${o.echec}.` }; peindreEtatD(); } // la raison reste affichée en haut de Documents
  if (o.perdus?.length) dire(o.perdus.length > 1 ? `${o.perdus.length} documents n’existent plus : ils ont été supprimés ailleurs.` : "Ce document n’existe plus : il a été supprimé ailleurs.");
  if (o.gardes?.length) dire(o.gardes.length > 1 ? `${o.gardes.length} documents ont changé sur un autre appareil : ils n’ont pas été supprimés.` : "Ce document a changé sur un autre appareil : il n’a pas été supprimé.");
  if (o.ailleurs?.length) dire(o.ailleurs.length > 1 ? `${o.ailleurs.length} documents étaient déjà rangés par un autre appareil : ils restent là-bas.` : `Déjà rangé par un autre appareil, dans ${nomsD(o.ailleurs[0].split("/").slice(1, -1).join("/") || TRI).at(-1)}`);
  if (o.depose?.ok.length) { const n = o.depose.ok.length; dire(`${pl(n, "document ajouté", "documents ajoutés")}${o.depose.dossier === "documents/" + TRI ? ", à ranger" : ""}`, JSON.stringify({ ...S, dm: { ...S.dm, ...Object.fromEntries(o.depose.ok.map(c => [c, null])) } })); }
};
FICHIERS.ecran = suiteD; FICHIERS.tenu = () => F.classList.contains("la") || (!!dire.avant && $("#toast").classList.contains("la")) || PAGES.some(p => p.tri); // la liste ne change pas sous un tri, une fiche ouverte ou un « Annuler »
FICHIERS.calme = 2500; setInterval(() => { FICHIERS.suivre(); if (FICHIERS.depot?.en) peindreEtatD(); }, 1500); setTimeout(() => FICHIERS.suivre(), 200);
