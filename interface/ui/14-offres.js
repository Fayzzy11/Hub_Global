/* ---------- offres : la couleur dit le métier, l'ordre dit l'importance ---------- */
const FN = { "Gestion / PM": ["pm", "Gestion", 0], Analyste: ["an", "Analyse", 1], Risk: ["ri", "Risk", 2], "Middle office": ["mo", "Middle", 3] }, AUTF = ["x", "Autre", 9], fnO = o => FN[o.f] || AUTF;
const coulO = o => `--f:var(--f-${fnO(o)[0]})`;
const NIV = { 3: "Pour toi", 2: "Autres stages", 1: "Gestion et analyse, autres contrats", 0: "Le reste" };
const AN_O = new RegExp(`\\b${REGLES.annee()}\\b`), cleO = o => [3 - o.r, AN_O.test(o.t) ? 0 : 1, fnO(o)[2], o.rv]; // rv : Paris, puis Genève, puis le reste
const parImp = A => [...A].map(o => [cleO(o), o]).sort(([a, x], [b, y]) => { for (let i = 0; i < 4; i++) if (a[i] !== b[i]) return a[i] - b[i]; return y.h.localeCompare(x.h); }).map(x => x[1]);
const triO = A => S.fo.t === "date" ? [...A].sort((a, b) => a.d < b.d ? 1 : a.d > b.d ? -1 : b.r - a.r) : parImp(A);
OFFRES.forEach(o => { if (o.lo && o.lo !== o.v) o.z += " " + motsR(o.lo); }); // « La Défense » trouve une offre rangée à Paris
/* Le dernier passage du robot : quand, combien de nouvelles, ou pourquoi on ne le sait pas */
const colle = h => h.replace(/ (?=[?!:;»])/g, "\u00a0").replace(/« /g, "«\u00a0"); // comme esc(), pour un texte déjà en HTML : la ponctuation reste avec son mot
const attendO = R0.robot.etat === "lecture"; // l'app s'ouvre, la liste n'est pas encore là
const quandBot = () => { const n = ecart(JOUR_BOT, AUJ); return n <= 0 ? +MAJ.offres.slice(11, 13) < 13 ? "ce matin" : "aujourd’hui" : n === 1 ? "hier" : `le ${jm(JOUR_BOT)}`; };
const titreNeuves = () => `Offres ${{ "ce matin": "de ce matin", "aujourd’hui": "du jour", hier: "d’hier" }[quandBot()] || `du ${jm(JOUR_BOT)}`}`;
const motOffres = () => attendO ? "lecture…" : R0.robot.lu ? "triées" : R0.robot.etat === "demo" ? "aucune" : "non lues"; // quand il n'y a rien à trier
const passageBot = () => {
  const r = R0.robot, n = ecart(JOUR_BOT, AUJ), nb = r.n ?? NEUVES.length, q = !r.passe ? "Heure du dernier passage inconnue" : `Robot passé ${n <= 0 ? "" : n === 1 ? "hier " : `le ${jm(JOUR_BOT)} `}à ${MAJ.offres.slice(11)}${nb ? `, ${pl(nb, "nouvelle")}` : ""}`;
  return attendO ? "Lecture de la liste du robot…" : r.lu ? q : r.etat === "demo" ? "" : "Liste du robot non lue";
};
const souciO = () => { // la liste n'a pas pu être lue : pourquoi, et quoi faire
  const r = R0.robot, li = !r.lu && OFFRES.some(o => o.li && !o.fini) ? " En attendant, voici celles de tes alertes LinkedIn." : "", b = (a, n) => `<div class="rob-b"><button type="button" class="lien" data-a="${a}" data-k="bot">${n}${P("droite")}</button></div>`;
  const [t, m, plus] = { demo: ["C’est un exemple", "Ici, tu verras les offres que ton robot trouve chaque jour.", ""], aucun: ["Aucun robot n’est relié", "Indique le dépôt de ton robot de veille dans ton profil, dans les Réglages.", ""],
    jeton: ["Il manque le jeton du robot", "Il permet de lire la liste des offres.", b("robAide", "Comment faire")], acces: ["Accès refusé à la liste", `Le jeton « Hub robot » doit pouvoir lire ${esc(r.depot)}.`, b("robAide", "Comment faire")],
    panne: [r.lu ? "Liste pas relue" : r.hors ? "Pas de connexion" : "Liste illisible", `${r.lu ? "Tu vois celle de tout à l’heure. " : ""}${r.hors ? "Touche Actualiser quand tu as du réseau." : "GitHub répond mal : réessaie dans quelques minutes."}`, ""] }[r.etat] || [];
  return t ? `<div class="rob fini${r.etat === "demo" ? "" : " souci"}"><b>${t}</b><p>${colle(m + li)}</p>${plus}</div>` : "";
};
const etoile = `<i class="eto" role="img" aria-label="Pour toi">${P("etoile")}</i>`;
const ligneO = o => `<button type="button" class="l lo r${o.r}" style="${coulO(o)}" data-a="offre" data-k="${esc(o.id)}"><span class="lo-t"><b>${esc(o.t)}</b><small>${o.r === 3 ? etoile : ""}${esc([societe(o), o.c, o.v].filter(Boolean).join(", "))}${amis(o) && `, ${amis(o)}`}</small></span>${marqueO(o)}</button>`;
const rangeeO = o => `<button type="button" class="l tb to r${o.r}" style="${coulO(o)}" data-a="offre" data-k="${esc(o.id)}"><b>${o.r === 3 ? etoile : ""}${esc(o.t)}</b><span>${esc(societe(o))}</span><span class="fn">${esc(fnO(o)[1])}</span><span>${esc(o.c)}</span><span>${esc(o.v)}</span><span>${amis(o)}</span><span>${marqueO(o) || (o.d ? esc(ilya(o.d).replace("il y a ", "")) : "")}</span></button>`;
const VUES_O = [["voir", "À voir"], ["suivi", "Suivies"], ["ecarte", "Écartées"]];
const VILLES = [...OFFRES.reduce((M, o) => o.v ? M.set(o.v, (M.get(o.v) || 0) + 1) : M, new Map())].sort((a, b) => b[1] - a[1]).slice(0, 14).map(x => x[0]);
const filtreO = f => { const m = motsR(f.q || "").split(/\s+/).filter(Boolean); return OFFRES.filter(o => { const s = stO(o); return (f.v === "voir" ? s !== "ecarte" && !o.fini : f.v === "suivi" ? s === "garde" || s === "candidate" : s === "ecarte") && (!f.c || o.c === f.c) && (!f.m || (f.m === "*" ? !FN[o.f] : o.f === f.m)) && (!f.l || (f.l === "*" ? o.v && !VILLES.includes(o.v) : o.v === f.l)) && m.every(x => o.z.includes(x)); }); };
const groupeO = o => { if (S.fo.t !== "date") return NIV[o.r]; const n = ecart(o.d, AUJ); return n <= 0 ? maj1(o.d === JOUR_BOT ? quandBot() : "aujourd’hui") : n === 1 ? "Hier" : n < 7 ? "7 derniers jours" : n < 14 ? "14 derniers jours" : "Plus tôt"; };
const pageOffres = () => {
  const p = pousser(nomRetour(), `<div class="defile" id="p-off"><div id="off-h"></div><label class="cher">${P("loupe")}<input data-f="offres" type="text" autocorrect="off" spellcheck="false" enterkeyhint="search" placeholder="Poste, société, ville" aria-label="Chercher une offre" autocomplete="off" value="${esc(S.fo.q)}"></label><div id="off-f"></div><div id="off-l"></div></div>`, "", "Offres"); p.classList.add("racine"); p.n = 40;
  p.redessine = () => {
    const f = S.fo, no = NEUVES.filter(o => !stO(o)), A = triO(filtreO(f)), V = VUES_O.map(([k, n]) => [k, n, attendO && k === "voir" ? "" : filtreO({ ...f, v: k }).length]), fz = $("#off-f .rangee", p), x = fz?.scrollLeft || 0;
    const pil = (id, nom, k, L, tous) => `<label class="pa ${f[k] ? "compris" : ""}">${esc(L.find(q => q[0] === f[k])?.[1] || L.find(q => q[0] === f[k])?.[0] || nom)}${P("bas")}<select data-c="${id}" aria-label="${nom}">${opts([...(tous ? [["", tous]] : []), ...L.map(([v, n]) => [esc(v), esc(n || v)])], esc(f[k]))}</select></label>`;
    $("#off-h", p).innerHTML = `<div class="tete2"><h1 class="titre large">Offres</h1>${btActu("offres")}</div><p class="muet">${passageBot()}</p>${souciO()}<div data-rob="offres">${bandeRob("offres")}</div><div class="duo2">${no.length ? `<button type="button" class="gros" data-a="trierNeuves">Trier ${no.length > 1 ? `les ${no.length}` : "la nouvelle"}</button>` : ""}<button type="button" class="gros vide" data-a="robotO" ${robEn("offres") ? "disabled" : ""}>${P("robot")}Lancer le robot</button></div>`;
    const sansM = filtreO({ ...f, m: "" });
    $("#off-f", p).innerHTML = `<div class="choix" role="group" aria-label="Vue">${V.map(([k, n, x]) => `<button type="button" data-a="foV" data-k="${k}" aria-pressed="${f.v === k}">${n} ${x}</button>`).join("")}</div><div class="cles" role="group" aria-label="Métier">${[...Object.entries(FN), ["*", AUTF]].map(([k, [c, n]]) => `<button type="button" style="--f:var(--f-${c})" data-a="foM" data-k="${esc(k)}" aria-pressed="${f.m === k}"><b>${n}</b>${attendO && f.v === "voir" ? "…" : sansM.filter(o => k === "*" ? !FN[o.f] : o.f === k).length}</button>`).join("")}</div><div class="pastilles rangee">${pil("foT", "Tri", "t", [["imp", "Par importance"], ["date", "Par date"]])}${pil("foC", "Contrat", "c", [...new Set(OFFRES.map(o => o.c).filter(Boolean))].map(v => [v]), "Tous les contrats")}${pil("foL", "Ville", "l", [...VILLES.map(v => [v]), ["*", "Autres villes"]], "Toutes les villes")}</div>`; $("#off-f .rangee", p).scrollLeft = x;
    const li = pc ? rangeeO : ligneO; let g = null; const nG = {}; A.forEach(o => { const k = groupeO(o); nG[k] = (nG[k] || 0) + 1; });
    $("#off-l", p).innerHTML = attendO && f.v === "voir" ? '<p class="muet">Les offres arrivent…</p>' : (A.length ? A.slice(0, p.n).map(o => { const k = groupeO(o), t = k !== g ? `<h2 class="tg">${k === NIV[3] ? P("etoile") : ""}${k} <span>${nG[k]}</span></h2>` : ""; g = k; return t + li(o); }).join("") : `<p class="muet">${f.q || f.c || f.m || f.l ? "Aucune offre avec ces filtres." : "Rien ici pour l’instant."}</p>${f.q || f.c || f.m || f.l ? '<button type="button" class="gros vide" data-a="foZero">Tout remettre</button>' : ""}`) + (A.length > p.n ? `<button type="button" class="gros vide" data-a="offPlus" style="margin-top:12px">Afficher la suite</button>` : ""); marquer(); p.etat = { ...S.fo };
  };
  p.rendre = () => { S.fo = { ...p.etat }; garder(); };
  p.redessine();
};
const connais = A => { // « tu connais » seulement ceux qui t’ont répondu
  const nb = f => A.filter(c => f(stC(c))).length, v = nb(s => ["Répondu", "Call fait", "Remercié"].includes(s)), r = nb(s => s === "À contacter"), l = nb(s => s === "LinkedIn"), n = A.length - v - r - l;
  const P1 = [[v, v > 1 ? `Tu connais ${v} personnes` : "Tu connais une personne", ""], [n, pl(n, "personne déjà contactée", "personnes déjà contactées"), `${n} déjà contactée${n > 1 ? "s" : ""}`], [l, `${pl(l, "relation")} LinkedIn`, `${l} sur LinkedIn`], [r, `${pl(r, "personne")} à contacter`, `${r} à contacter`]].filter(x => x[0]);
  return P1.length ? [`${P1[0][1]} chez eux`, ...P1.slice(1).map(x => x[2])].join(", ") : "";
};
const chezO = o => chezS(o.sk).sort((a, b) => (stC(a) === "À contacter") - (stC(b) === "À contacter") || derE(b).localeCompare(derE(a))); // d'abord ceux à qui tu as déjà écrit
const marquesO = o => `<div class="mqs" style="${coulO(o)}">${o.r === 3 ? `<span class="ptoi">${P("etoile")}Pour toi</span>` : ""}${o.f ? `<span class="met">${esc(o.f)}</span>` : ""}${[o.c, o.v].filter(Boolean).map(x => `<span>${esc(x)}</span>`).join("")}</div>`;
const ouvrirOffre = id => {
  const o = OK_.get(id); if (!o) return; const s = stO(o), A = chezO(o), no = S.on[o.id] || "";
  feuille(`${fTete(societe(o), `<button type="button" class="ic" data-a="offCopie" data-k="${esc(o.id)}" aria-label="Copier l’offre">${P("copie")}</button>`)}<div class="f-corps"><p class="large" style="font-size:25px;line-height:1.12;margin:2px 0 10px">${esc(o.t)}</p>${marquesO(o)}
  <p class="muet">Trouvée ${o.d ? ilya(o.d) : ""}${o.b ? ` sur ${esc(o.b)}` : ""}${o.li && o.b !== "LinkedIn" ? " et LinkedIn" : ""}${o.fini === 1 ? o.b === "LinkedIn" ? ". Elle n’est plus dans tes alertes" : ". L’annonce n’est plus en ligne" : ""}.</p>${o.u ? `<a class="gros" href="${esc(o.u)}" target="_blank" rel="noopener noreferrer">Voir l’annonce</a>` : ""}
  <div class="choix" role="group" aria-label="Suivi">${[["garde", "Garder"], ["candidate", "Candidaté"], ["ecarte", "Écarter"]].map(([k, n]) => `<button type="button" data-a="offSt" data-k="${k}" data-id="${esc(o.id)}" aria-pressed="${s === k}">${n}</button>`).join("")}</div>
  <label class="reg">${P("crayon")}<textarea class="txt" id="off-n" data-c="offN" data-id="${esc(o.id)}" rows="1" placeholder="Ajouter une note" aria-label="Ta note">${brutV(no)}</textarea></label>
  ${A.length ? `<p class="etiq">${connais(A)}</p>${A.slice(0, 6).map(ligneC).join("")}${A.length > 6 ? toutChez(A[0]) : ""}` : ""}${dansBriefs(o.s)}</div>`, { nom: o.t }); haut($("#off-n")); REFAIRE = () => ouvrirOffre(id);
};
/* une offre à la fois, la plus importante d'abord : on écarte à gauche, on garde à droite */
const pile = () => {
  const A = parImp(NEUVES.filter(o => !stO(o))), p = pousser(nomRetour(), `${pc ? `<h1 class="titre large">${titreNeuves()}</h1>` : ""}<div class="pile"></div>${pc ? '<aside class="file"></aside>' : ""}<span class="sens g">Écarter</span><span class="sens d">Garder</span>`, '<button type="button" class="lien rev" data-a="trieRev" hidden>Annuler</button>', "Tri des offres"); p.A = A; p.ordre = []; const T = p.T = {};
  p.redessine = () => {
    const i = A.findIndex((_, n) => !(n in T)), n = Object.keys(T).length, z = $(".pile", p), oui = Object.values(T).filter(Boolean).length, file = $(".file", p); $(".rev", p).hidden = !p.ordre.length; const sg = $(".sens.g", p), sd = $(".sens.d", p); sg.style.opacity = sd.style.opacity = 0;
    if (file) { file.innerHTML = A.map((x, j) => `<div class="l lo r${x.r} ${j === i ? "la" : ""}" style="${coulO(x)}"><span class="ro">${j in T ? P(T[j] ? "ok" : "croix") : ""}</span><span class="lo-t"><b>${esc(x.t)}</b><small>${x.r === 3 ? etoile : ""}${esc(societe(x))}</small></span></div>`).join(""); const l = $(".la", file); if (l) file.scrollTop = l.offsetTop - file.offsetTop - 70; }
    if (i < 0) { z.innerHTML = `<div class="prog"><i style="width:100%"></i></div><div class="rien" style="padding-inline:0"><b class="large">C’est trié</b><p>${pl(oui, "offre gardée", "offres gardées")} sur ${A.length}.</p><button type="button" class="gros" data-a="finTri" data-v="${oui ? "suivi" : "voir"}">${oui ? "Voir les offres gardées" : "Voir la liste"}</button></div>`; return; }
    const o = A[i], C1 = chezO(o);
    z.innerHTML = `<div class="prog" role="img" aria-label="${n} sur ${A.length}"><i style="width:${n / A.length * 100}%"></i></div><div class="une carteo" style="${coulO(o)}" data-k="offres" data-i="${i}"><p class="muet" style="padding:0;margin:0 0 8px">${i + 1} sur ${A.length}</p>${marquesO(o)}<h2 class="large">${esc(o.t)}</h2><p style="font-weight:600;font-size:18px">${esc(societe(o))}</p>${C1.length ? `<p>${connais(C1)} : <b>${esc(nomC(C1[0].n))}</b>${C1.length > 1 ? "…" : ""}</p>` : ""}${o.u ? `<a class="lien" style="padding:0" href="${esc(o.u)}" target="_blank" rel="noopener noreferrer">Voir l’annonce${P("droite")}</a>` : ""}</div><div class="duo" style="margin-top:0"><button type="button" data-a="trie" data-k="offres" data-i="${i}" data-v="0">Écarter</button><button type="button" data-a="trie" data-k="offres" data-i="${i}" data-v="1" style="background:var(--bleu);color:var(--sur-bleu)">Garder</button></div>`;
    const u = $(".une", z); let s = null;
    u.addEventListener("pointerdown", e => { if (!e.target.closest("a")) s = { x: e.clientX, y: e.clientY }; });
    u.addEventListener("pointermove", e => { if (!s) return; const dx = e.clientX - s.x, dy = e.clientY - s.y; if (!s.ok) { if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) return void (s = null); if (Math.abs(dx) < 10) return; s.ok = 1; u.setPointerCapture(e.pointerId); u.classList.add("tire"); } s.dx = dx; u.style.transform = `translateX(${dx}px) rotate(${dx / 40}deg)`; sd.style.opacity = borne(dx / 100, 0, 1); sg.style.opacity = borne(-dx / 100, 0, 1); });
    const f = e => { if (s?.ok) { u.classList.remove("tire"); if (e.type === "pointerup" && Math.abs(s.dx) > 100) trier("offres", i, s.dx > 0 ? 1 : 0); else { u.style.transform = ""; sg.style.opacity = sd.style.opacity = 0; } } s = null; };
    u.addEventListener("pointerup", f); u.addEventListener("pointercancel", f);
  };
  p.redessine();
};
const trier = (k, i, v) => {
  const pg = PAGES.at(-1), u = $(".une", pg); if (!u || u.dataset.parti || !pg.A) return; u.dataset.parti = 1;
  u.style.transform = `translateX(${v ? 115 : -115}%) rotate(${v ? 8 : -8}deg)`; u.style.opacity = 0;
  setTimeout(() => { oublier(); pg.T[i] = v; pg.ordre.push(i); S.of[pg.A[i].id] = v ? "garde" : "ecarte"; garder(); pg.redessine(); barre(); }, 200);
};
Object.assign(ACT, { foM: b => { S.fo.m = S.fo.m === b.dataset.k ? "" : b.dataset.k; ACT.foV({ dataset: { k: S.fo.v } }); },
  offCopie: b => { const o = OK_.get(b.dataset.k); if (o) copier([[o.t, o.s, o.v].filter(Boolean).join(", "), o.u].filter(Boolean).join("\n"), "Offre copiée, prête à coller"); } });
let tNote; const noteO = i => { const id = i.dataset.id, t = i.value.trim(); clearTimeout(tNote); if ((S.on[id] || "") === t) return; S.on[id] = t; garder(); };
Object.assign(CH, { foT: i => { S.fo.t = i.value; ACT.foV({ dataset: { k: S.fo.v } }); }, offN: noteO });
racine.addEventListener("input", e => { const i = e.target; if (i.id !== "off-n") return; haut(i); oublier(); clearTimeout(tNote); tNote = setTimeout(() => noteO(i), 900); }); // la note s'enregistre pendant que tu l'écris
