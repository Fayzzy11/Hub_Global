/* ---------- calendrier ---------- */
const jourN = i => plus(DEBUT, i), rang = d => borne(ecart(DEBUT, d), 0, NJ - 1), lundiDe = d => plus(d, -((J(d).getDay() + 6) % 7));
const C = { d: AUJ, vue: "jour", m: 1, deplie: {}, peint: new Set() };
const MO = []; for (let d = DEBUT.slice(0, 8) + "01"; d <= FIN_CAL; d = plus(d, 32).slice(0, 8) + "01") MO.push({ d, a: lundiDe(d), n: J(d).getMonth() }); // les mois que touche la fenêtre
const anDe = d => d.slice(0, 4) === AUJ.slice(0, 4) ? "" : " " + d.slice(0, 4); // l’année ne se dit que si ce n’est pas celle en cours
const dansCal = d => d >= DEBUT && d <= FIN_CAL;
const charge = d => { const L = occ(d), s = L.reduce((x, e) => x + (e.h1 == null ? 30 : e.h2 - e.h1), 0); return L.length ? `<u class="${L.some(fort) ? "fort" : ""}" style="width:${borne(Math.round(s / 480 * 30), 7, 30)}px"></u>` : "<u></u>"; };
const boutonJ = (d, hors) => { const L = occ(d); return `<button type="button" ${dansCal(d) ? "" : "disabled"} class="j ${d === AUJ ? "auj" : ""} ${hors ? "hors" : ""}" data-a="jour" data-d="${d}" aria-pressed="${d === C.d}" aria-label="${long(d)}, ${L.length ? pl(L.length, "événement") : caches([d]) ? "rien d’affiché" : "rien"}">${hors === undefined ? "LMMJVSD"[(J(d).getDay() + 6) % 7] : ""}<b>${J(d).getDate()}</b>${hors === undefined ? charge(d) : points(d)}</button>`; };
const lie = (d, L) => { // un seul événement est mis en avant : celui en cours, sinon le prochain du jour
  if (d !== AUJ) return null; const m = mn(), R = L.filter(e => e.h1 != null && e.h2 > m); return (R.find(e => e.h1 <= m) || R[0])?.id;
};
const sousTitre = (e, d, L) => {
  const g = L.find(x => x !== e && x.h1 != null && x.h1 <= e.h1 && x.h2 > e.h1 && L.indexOf(x) < L.indexOf(e)), s = [];
  if (g) s.push(`<span class="urgent">En même temps que ${esc(g.t)}</span>`);
  if (lieu(e)) s.push(esc(lieu(e)));
  return s.length ? `<small>${s.join("<br>")}</small>` : "";
};
const ligneEv = (e, d, L, la) => {
  const du = e.h2 - e.h1, H = borne(Math.round(du * .74), 58, 136), m = mn(), a = d === AUJ && e.h1 <= m && e.h2 > m;
  return `<li class="ev ${la ? "la" : ""} ${d < AUJ || (d === AUJ && e.h2 <= m) ? "passe" : ""}" style="${coul(e.c)}"><button type="button" data-a="ev" data-id="${esc(e.id)}" data-d="${d}" style="min-height:${H}px"><time>${hm(e.h1)}<small>${hm(e.h2)}</small></time><i></i><span class="x"><b>${esc(e.t)}</b>${sousTitre(e, d, L)}</span>${P("droite").replace('class="p"', 'class="p fl"')}</button>${a ? `<u class="mnt" style="top:${(m - e.h1) / du * 100}%"><b>${hm(m)}</b></u>` : ""}</li>`;
};
const coche = (e, d) => e.lie ? "" : `<label class="case"><input type="checkbox" switch data-a="faite" data-id="${esc(e.id)}|${d}" ${S.faits.includes(e.id + "|" + d) ? "checked" : ""} aria-label="${esc(e.t)}, fait"><i>${P("ok")}</i></label>`;
const ligneTJ = (e, d) => `<div class="l ${S.faits.includes(e.id + "|" + d) ? "fait" : ""}">${coche(e, d)}<button type="button" data-a="ev" data-id="${esc(e.id)}" data-d="${d}" style="flex:1"><b>${esc(e.t)}</b><small>${d === AUJ ? "Aujourd’hui" : maj1(long(d))}${e.h1 == null ? ", sans heure" : " à " + hm(e.h1)}</small></button></div>`;
const blocTJ = (e, d) => `<div class="btj ${S.faits.includes(e.id + "|" + d) ? "fini" : ""}" style="${coul(e.c)}">${coche(e, d)}<button type="button" data-a="ev" data-id="${esc(e.id)}" data-d="${d}"><b>${esc(e.t)}</b></button></div>`;
const filJour = (d, accueil) => {
  const T = occ(d), L = T.filter(e => e.h1 != null), m = d === AUJ ? mn() : -1, la = lie(d, L), passes = L.filter(e => e.h2 <= m);
  const plie = d === AUJ && passes.length > 1 && !C.deplie[d]; let h = "", fin = null, mis = d !== AUJ;
  const trait = () => { mis = true; return `<li class="mnt seul"><b>${hm(m)}</b></li>`; };
  if (plie) h += `<li><button type="button" class="replie" data-a="deplier" data-d="${d}">${pl(passes.length, "terminé")}${P("bas")}</button></li>`;
  for (const e of L) {
    if (plie && e.h2 <= m) { fin = Math.max(fin ?? 0, e.h2); continue; }
    if (fin != null && e.h1 - fin >= 45) {
      const a = d === AUJ && m > fin && m < e.h1 ? Math.min(Math.ceil(m / 15) * 15, e.h1) : fin;
      if (!mis && m < e.h1 && m >= fin) h += trait();
      if (d >= AUJ) for (const [x, y] of libres(d, a, e.h1)) h += `<li class="vide"><button type="button" data-a="creneau" data-d="${d}" data-m="${x}" aria-label="Libre ${duree(y - x)}, ajouter à ${hm(x)}"><span>${hm(x)}</span><i></i><span>Libre ${duree(y - x)}</span>${P("plus")}</button></li>`;
    } else if (!mis && m < e.h1) h += trait();
    h += ligneEv(e, d, L, e.id === la); if (e.h1 <= m && e.h2 > m) mis = true;
    fin = Math.max(fin ?? 0, e.h2);
  }
  if (!mis && L.length && !accueil) h += trait();
  return h ? `<ol class="fil">${h}</ol>` : "";
};
/* ---------- les blocs : une colonne par jour, la même planche pour le jour et la semaine ---------- */
const ICO = { Cours: "cours", Entretien: "offres", Networking: "reseau", Perso: "perso", CFA: "briefs", Salle: "salle", Pause: "perso", WoW: "etoile", "App Hub": "reglages", "Échéance": "drapeau", Examen: "etoile", "Événement": "cal" };
const bref = (e, lig = 9) => { let t = e.t.split(/\s*[,:(]/)[0].trim() || e.t; t = t.replace(/^(?:cours(?: de| d’)?|point)\s+/i, "") || t; if (lig < 3) t = t.replace(/ (?:avec|de|du|des|d’|le|la|les|en)(?= )/g, ""); return maj1(t); }; // la couleur dit déjà « cours »
const cesure = s => s.replace(/\p{L}{6,}/gu, m => m.replace(/(?<=\p{L}{2}[aeiouyéèê])(?=[bcdfgjklmpqstvwz][aeiouyéèêlr]\p{L})|(?<=\p{L}[aeiouyéèê][bcdfgklmnprstvz])(?=[bcdfgjmpqstvwz][aeiouyéèê]\p{L})/giu, "\u00AD")); // un mot long se coupe entre deux syllabes
const voies = L => { // les chevauchements : décalés si l'on voit encore le titre du premier, côte à côte sinon
  const Q = L.map(e => ({ e, h1: e.h1, h2: Math.min(e.h2, 1440) })); let gr = [], fin = -1, col = [];
  const pose = () => gr.forEach(q => { q.n = Math.max(...gr.map(x => x.k)) + 1; q.serre = gr.some(x => gr.some(y => x !== y && Math.abs(x.h1 - y.h1) < 30)); q.vu = Math.min(q.h2, ...gr.filter(x => x.k > q.k && x.h1 > q.h1).map(x => x.h1)) - q.h1; });
  for (const q of Q) { if (q.h1 >= fin) { pose(); gr = []; col = []; } let k = col.findIndex(f => f <= q.h1); if (k < 0) k = col.length; col[k] = q.h2; q.k = k; gr.push(q); fin = Math.max(fin, q.h2); } pose(); Q.forEach(q => { q.lib = Math.min(1440, ...Q.filter(x => x.h1 >= q.h2).map(x => x.h1)) - q.h1; }); return Q;
};
const bloc = (q, d, A, B, H, jour, mini) => {
  if (q.h1 < A) q = { ...q, h1: A }; const e = q.e, suit = jour && lie(d, occ(d).filter(x => x.h1 != null)) === e.id, bientot = suit && e.h1 > mn() ? dans(d, e.h1) : "", h = (q.h2 - q.h1) * H - 2, cote = q.n > 1 && !q.large && (jour || q.serre || q.bande), g = q.n < 2 || q.large ? 0 : q.bande ? .81 : cote ? q.k / q.n : q.k * .16, l = q.n < 2 ? 1 : q.large ? .8 : q.bande ? .19 : cote ? 1 / q.n : 1 - g, fini = d < AUJ || (d === AUJ && q.h2 <= mn()) || S.faits.includes(e.id + "|" + d), v = (cote || q.n < 2 || q.large ? h : q.vu * H - 2), temps = pc && v > 42, tps = q.tel && !cote && v > 64, lig = Math.max(1, Math.floor((v - (pc ? (temps ? 25 : 7) : tps ? 20 : 4)) / (pc ? 16 : 15)));
  const ht = Math.max(h, Math.min(jour ? 28 : 18, Math.max(11, (q.lib ?? 99) * H - 2))), bas = (jour || pc) && ht < 26;
  const quand = `${hm(q.e.h1)} – ${hm(q.e.h2)}`, ou = lieu(e) ? esc(lieu(e)) : "";
  const x = jour && mini ? `<span class="x"><b>${esc(q.n > 1 || h < 40 ? bref(e) : e.t)}</b>${q.n > 1 && bref(e).length > 10 ? "" : `<time>${hm(e.h1)}</time>`}</span>${bientot && h > 50 ? `<em>${bientot.toLowerCase()}</em>` : ""}` : jour ? `<span class="x ${h < 52 ? "court" : ""}"><b style="-webkit-line-clamp:${Math.max(1, Math.floor((h - 10 - (ou && q.n < 2 && h >= 74 ? 40 : 21)) / 20))}">${esc(!pc && (q.n > 1 || h < 52) ? bref(e, q.n > 1 ? 2 : 9) : e.t)}</b><small>${h < 52 && q.n > 1 && !pc ? (q.n > 2 ? "" : hm(e.h1)) : quand}${ou && q.n < 2 && h >= 52 ? (h < 74 ? ", " : "<br>") + ou : ""}</small></span>${q.n < 2 && h >= 30 ? P(ICO[e.c] || "cal") : ""}${bientot && h > 74 ? `<em>${bientot.toLowerCase()}</em>` : ""}`
    : q.bande || (q.tel && ht < 14) ? "" : q.suite ? `<span class="x"><small>${hm(q.e.h1)}</small></span>` : `<span class="x">${tps ? `<small>${hm(q.e.h1)}</small>` : ""}<b style="-webkit-line-clamp:${Math.min(lig, 5)}${lig < 3 ? ";hyphens:manual;-webkit-hyphens:manual" : ""}">${cesure(esc(pc && lig > 1 ? e.t : bref(e, lig)))}</b>${temps ? `<small>${hm(q.e.h1)}<i class="au"> – ${hm(q.e.h2)}${v > 78 && ou ? "<br>" + ou : ""}</i></small>` : ""}</span>`;
  return `<button type="button" class="b ${q.bande ? "bande" : cote && !jour && !pc ? "mince" : ""} ${fini ? "fini" : ""} ${suit ? "suit" : ""} ${temps && lig < 2 ? "juste" : ""} ${bas ? "bas" : ""}" data-a="ev" data-id="${esc(e.id)}" data-d="${d}" style="${coul(e.c)};top:${(q.h1 - A) / (B - A) * 100}%;height:${ht}px;${bas ? `--l:${ht.toFixed(1)}px;` : ""}left:calc(${g * 100}% + 1px);width:calc(${l * 100}% - 3px);z-index:${q.k + 1}" aria-label="${esc(e.t)}, ${long(d)}, de ${hm(e.h1)} à ${hm(e.h2)}${ou ? ", " + ou : ""}">${x}${pc ? '<i class="etire"></i>' : ""}</button>`;
};
const echelle = jour => { const h = $(jour ? "#jours" : "#semaines").clientHeight || 560; return jour ? borne((h - 30) / 720, 1, 1.3) : borne((h - 110) / 780, .74, 1.2); }; // de 8 h à 21 h sans trop faire défiler
const planche = (D, jour, o = {}) => { // o : version réduite de l'accueil, à partir d'une heure donnée
  const X = D.map(d => ({ d, T: occ(d).filter(e => !o.de || pc || d !== AUJ || e.h1 == null || e.h2 > mn()) })), hs = X.flatMap(x => x.T.filter(e => e.h1 != null)), m = mn();
  let A = o.de ?? Math.min(480, ...hs.map(e => Math.floor(e.h1 / 60) * 60)), B = Math.max(o.de != null ? A + 120 : 1260, ...hs.map(e => Math.min(1440, Math.ceil(e.h2 / 60) * 60)));
  if (o.tel) { A = Math.min(1440, ...hs.map(e => Math.floor(e.h1 / 60) * 60)); B = Math.max(0, ...hs.map(e => Math.min(1440, Math.ceil(e.h2 / 60) * 60))); if (!hs.length) { A = 480; B = 960; } while (B - A < 540) { if (B < 1200) B += 60; else A -= 60; } }
  const H = o.tel ? borne((($("#semaines").clientHeight || 640) * .68 - 60) / (B - A), .56, 1) : o.H || echelle(jour); // sur téléphone, seulement les heures utiles, toutes à l’écran
  const cols = `--cols:${jour ? 62 : pc ? 52 : 30}px ${X.map(x => !jour && !pc && [0, 6].includes(J(x.d).getDay()) && !x.T.length ? ".52fr" : "1fr").join(" ")}`;
  let h = `<div class="pl ${jour ? "un" : "sept"} ${o.H ? "mini" : ""}" style="${cols}">`;
  if (!jour) {
    h += `<div class="pl-t"><div class="pl-j"><span></span>${X.map(({ d }) => `<button type="button" class="${d === AUJ ? "auj" : ""} ${d === o.sel ? "sel" : ""}" data-a="${o.sel ? "selJ" : "versJour"}" data-d="${d}" aria-label="${long(d)}, voir le jour"><span>${JOURS[J(d).getDay()].slice(0, 3)}${pc ? `<i class="fj">${JOURS[J(d).getDay()].slice(3)}</i>` : ""}</span><b>${J(d).getDate()}</b></button>`).join("")}</div>`;
    if (X.some(x => FERIE[x.d] || x.T.some(e => e.h1 == null))) h += `<div class="pl-e"><span></span>${X.map(({ d, T }) => `<div>${FERIE[d] ? `<span class="fe">${FERIE[d]}</span>` : ""}${T.filter(e => e.h1 == null).map(e => `<button type="button" class="tj ${S.faits.includes(e.id + "|" + d) ? "fini" : ""}" style="${coul(e.c)}" data-a="ev" data-id="${esc(e.id)}" data-d="${d}" aria-label="${esc(e.t)}, ${long(d)}, sans heure"><span>${esc(e.t)}</span></button>`).join("")}</div>`).join("")}</div>`;
    h += "</div>";
  }
  if (o.tete) return h + "</div>";
  h += `<div class="pl-c" data-de="${A}" data-fin="${B}" style="height:${(B - A) * H}px;--pas:${60 * H}px"><div class="hs">`;
  for (let x = A; x < B; x += 60) h += `<span style="top:${(x - A) * H}px">${(o.H && jour && x % 120) || (jour && D[0] === AUJ && Math.abs(x - m) < 26) ? "" : x / 60 + " h"}</span>`;
  if (o.vide) h = h.replace('<div class="hs">', o.vide + '<div class="hs">');
  h += `</div>${X.map(({ d, T }) => `<div class="col ${d === AUJ ? "auj" : ""} ${d === o.sel ? "sel" : ""}" data-d="${d}"><button type="button" class="z" data-a="vide" data-d="${d}" aria-label="${long(d)}, ajouter à une heure libre"></button>${voies(T.filter(e => e.h1 != null)).map((q, i, Q) => { if (o.tel) { q.tel = 1; q.suite = Q.some(x => x !== q && x.e.t === q.e.t && x.e.c === q.e.c && q.h1 >= x.h2 && q.h1 - x.h2 <= 45); const U = Q.filter(x => x !== q && x.h1 < q.h2 && q.h1 < x.h2), du = x => x.h2 - x.h1, petit = (x, y) => du(x) <= 30 && (du(x) < du(y) || (du(x) === du(y) && x.k > y.k)); if (q.n === 2 && U.length) { if (U.every(x => petit(q, x))) q.bande = 1; else if (U.every(x => petit(x, q))) q.large = 1; } } return bloc(q, d, A, B, H, jour, o.H); }).join("")}${d === AUJ && m >= A && m < B ? `<u class="ici" style="top:${(m - A) / (B - A) * 100}%">${jour ? `<b>${hm(m)}</b>` : ""}</u>` : ""}</div>`).join("")}</div></div>`;
  return h;
};
const prochain = d => { for (let x = plus(d, 1); x <= FIN_CAL; x = plus(x, 1)) { const L = aFaire(x); if (L.length) return [x, L[0]]; } };
const peindre = (i, force) => {
  if (i < 0 || i >= NJ || (!force && C.peint.has(i))) return; const el = $("#jours").children[i]; if (!el) return; C.peint.add(i);
  const d = jourN(i), T = occ(d), L = T.filter(e => e.h1 != null), tj = T.filter(e => e.h1 == null), b = BRIEFS.find(b => b.d === d), y = el.scrollTop;
  let h = `<h2 class="h2">${maj1(long(d))}</h2>`;
  const brief = b ? `<button type="button" class="l" data-a="brief" data-k="${esc(b.id)}">${P("briefs")}<span><b lang="en">${esc(b.t)}</b><small>Ton brief${b.m ? `, ${b.m} min` : ""}</small></span>${P("droite").replace('"p"', '"p chev"')}</button>` : "";
  if (!T.length) {
    const p = prochain(d);
    h += `<div class="rien"><b class="large">${FERIE[d] || (caches([d]) ? "Rien d’affiché" : "Rien ce jour-là")}</b><p>${p ? `Ensuite : ${esc(p[1].t)}, ${long(p[0])}${p[1].h1 != null ? " à " + hm(p[1].h1) : ""}.` : caches(Array.from({ length: Math.max(0, ecart(d, FIN_CAL)) }, (_, k) => plus(d, k + 1))) ? "Ensuite, seulement des événements cachés." : "Rien ensuite non plus."}</p>${bCaches([d])}${d >= AUJ ? `<button type="button" class="gros vide" data-a="creneau" data-d="${d}" data-m="600">${P("plus")}Ajouter ce jour-là</button>` : ""}</div>`;
  } else {
    const enBas = C.vue === "mois" && !pc, ca = caches([d]) ? `<div class="cach">${bCaches([d])}</div>` : ""; if (!enBas) h += ca; // sous le mois, les rendez-vous d’abord
    if (S.jour === "fil" || !L.length) h += L.length ? `<p class="resume">${maj1(phraseJour(d))}</p>` : `<p class="resume">Aucune heure prise</p>`;
    if (tj.length) h += `<div class="tj-j">${tj.map(e => blocTJ(e, d)).join("")}</div>`;
    if (L.length) h += C.vue === "mois" && !pc ? `<div class="sj-p">${lignesJour(d, L)}</div>` : S.jour === "grille" ? planche([d], 1) : filJour(d);
    if (enBas) h += ca;
    if (S.jour === "fil" && i < NJ - 1) { const n = plus(d, 1), N = occ(n).filter(e => e.h1 != null); h += `<div class="fin-j"><button type="button" class="l" data-a="jour" data-d="${n}"><span><b>${n === plus(AUJ, 1) ? "Demain" : maj1(long(n))}</b><small>${N.length ? `${pl(N.length, "rendez-vous", "rendez-vous")}, dès ${hm(N[0].h1)}` : esc(occ(n)[0]?.t || (caches([n]) ? "Rien d’affiché" : "Rien de prévu"))}</small></span>${P("droite").replace('"p"', '"p chev"')}</button></div>`; }
  }
  if (brief) h += `<div style="padding:0 20px">${brief}</div>`;
  el.innerHTML = h; if (S.jour === "grille" && L.length && !el.dataset.vu && el.clientHeight) { el.dataset.vu = 1; const c = $(".pl-c", el), a = c ? +c.dataset.de : 0; if (c) el.scrollTop = Math.max(0, ((d === AUJ ? mn() - 50 : L[0].h1 - 50) - a) / (c.dataset.fin - a) * c.offsetHeight); } else el.scrollTop = y;
};
const semVide = l => { // une semaine vide dit où regarder
  let a = null, b = null; for (let i = 1; i < 70 && !(a && b); i++) { const x = plus(l, -i), y = plus(l, 6 + i); if (!a && x >= DEBUT && occ(x).length) a = x; if (!b && aFaire(y).length) b = [y, aFaire(y)[0]]; }
  return `<div class="s-vide"><b>${caches(Array.from({ length: 7 }, (_, i) => plus(l, i))) ? "Rien d’affiché" : "Rien cette semaine"}</b>${bCaches(Array.from({ length: 7 }, (_, i) => plus(l, i)))}${b ? `<button type="button" data-a="versJ" data-d="${b[0]}">Ensuite : ${esc(b[1].t)}, ${court(b[0])}${P("droite")}</button>` : ""}${a ? `<button type="button" data-a="versJ" data-d="${a}">Avant : semaine du ${jm(plus(a, -((J(a).getDay() + 6) % 7)))}${P("droite")}</button>` : ""}</div>`;
};
const semaine = k => {
  if (!pc && S.sem !== "liste") return semTel(k);
  if (S.sem !== "liste") { const l = plus(DEBUT, k * 7); const J7 = Array.from({ length: 7 }, (_, i) => plus(l, i)); return (caches(J7) && J7.some(d => occ(d).length) ? `<div class="cach">${bCaches(J7)}</div>` : "") + planche(J7, 0, { vide: J7.some(d => occ(d).length) ? "" : semVide(l) }) + (plus(l, 6) >= AUJ ? `<div class="pied"><button type="button" class="gros vide" data-a="dispos" data-d="${l}">Proposer mes créneaux libres</button></div>` : ""); }
  const lun = plus(DEBUT, k * 7), A = 480, B = 1260, p = x => borne((x - A) / (B - A), 0, 1) * 100; let h = `<div class="ech">${[8, 12, 16, 20].map(x => `<span style="left:${p(x * 60)}%">${x} h</span>`).join("")}</div>`;
  for (let i = 0; i < 7; i++) {
    const d = plus(lun, i), T = occ(d), L = T.filter(e => e.h1 != null);
    h += `<div class="sj ${d === AUJ ? "auj" : ""}"><button type="button" class="d" data-a="versJour" data-d="${d}" aria-label="${long(d)}">${JOURS[J(d).getDay()].slice(0, 3)}.<b class="large">${J(d).getDate()}</b></button><div>`;
    if (T.length) h += `<div class="fr" aria-hidden="true">${L.map(e => `<i style="${coul(e.c)};left:${p(e.h1)}%;width:${Math.max(p(e.h2) - p(e.h1), 1.5)}%"></i>`).join("")}${d === AUJ ? `<u style="left:${p(mn())}%"></u>` : ""}</div>` + T.slice(0, T.length > 4 ? 3 : 4).map(e => `<button type="button" class="sm-l ${e.h1 == null || e.c === "Examen" ? "f" : ""}" data-a="ev" data-id="${esc(e.id)}" data-d="${d}"><time>${e.h1 == null ? "Jour" : hm(e.h1)}</time><span>${esc(e.t)}</span></button>`).join("") + (T.length > 4 ? `<button type="button" class="sm-l" data-a="versJour" data-d="${d}"><time></time><span class="urgent" style="color:var(--bleu)!important">et ${T.length - 3} autres</span></button>` : "") + bCaches([d]);
    else h += `<p>${[FERIE[d], bCaches([d])].filter(Boolean).join(" ") || "Libre"}</p>`;
    h += "</div></div>";
  }
  return h + (plus(lun, 6) >= AUJ ? `<div class="pied"><button type="button" class="gros" data-a="dispos" data-d="${lun}">Proposer mes créneaux libres</button></div>` : "");
};
const titreCal = () => {
  const i = rang(C.d), s = Math.floor(i / 7); // seuls le jour et la semaine affichés répondent (doigt et VoiceOver)
  [["#jours", i], ["#bande", s], ["#semaines", s]].forEach(([q, n]) => [...$(q).children].forEach((x, k) => { if (x.inert !== (k !== n)) x.inert = k !== n; }));
  const d = C.d; let t = anDe(d) && !pc ? maj1(court(d)) + anDe(d) : maj1(long(d)) + anDe(d);
  if (C.vue === "mois") { const o = MO[C.m]; const nl = cases(o) / 7, lj = borne(Math.floor((($("#v-cal").clientHeight || 700) - 289) / nl), 36, 56); $("#mois").style.setProperty("--lj", lj + "px"); $("#mois").style.setProperty("--hm", nl * lj + 30 + "px"); /* sur un petit écran, le jour touché reste visible */ t = `${maj1(MOIS[o.n])} ${o.d.slice(0, 4)}`; }
  if (C.vue === "semaine") { const a = lundiDe(d), b = plus(a, 6); t = (J(a).getMonth() === J(b).getMonth() ? `${num(a)} – ${num(b)} ${(anDe(b) && !pc ? MC : MOIS)[J(b).getMonth()]}` : `${num(a)} ${MC[J(a).getMonth()]}${anDe(a) === anDe(b) ? "" : anDe(a)} – ${num(b)} ${MC[J(b).getMonth()]}`) + anDe(b); }
  $("#cal-t").textContent = t; $("#b-mois").setAttribute("aria-label", t + (C.vue === "mois" ? ", fermer le mois" : ", ouvrir le mois"));
  $("#cal-auj").hidden = C.vue === "mois" ? d === AUJ && C.m === moisDe(AUJ) : C.vue === "semaine" ? Math.floor(rang(d) / 7) === Math.floor(rang(AUJ) / 7) : d === AUJ;
};
const choisir = d => { // le jour affiché change : on ne touche qu'aux pastilles et aux voisins
  C.d = d; $$('#bande [aria-pressed=true],#mois [aria-pressed=true]').forEach(b => b.setAttribute("aria-pressed", "false"));
  $$(`#bande [data-d="${d}"],#mois [data-d="${d}"]`).forEach(b => b.setAttribute("aria-pressed", "true"));
  const i = rang(d); [i, i - 1, i + 1, i - 2, i + 2].forEach(k => peindre(k)); peindreHaut(); titreCal();
};
const largeurP = el => el.scrollWidth / el.childElementCount || el.clientWidth; // la largeur exacte d’une case : un demi-pixel d’erreur, répété 500 fois, changerait de jour
const placer = (el, i, doux) => { const l = largeurP(el), x = i * l; if (Math.abs(el.scrollLeft - x) > 1) { el.pose = Date.now(); el.scrollTo({ left: x, behavior: doux && Math.abs(el.scrollLeft - x) < l * 1.5 ? "smooth" : "auto" }); } };
const caler = doux => { if (ong !== "cal") return; const i = rang(C.d); if (C.vue === "semaine") placer($("#semaines"), Math.floor(i / 7), doux); else placer($("#jours"), i, doux); placer($("#bande"), Math.floor(i / 7), doux); placer($("#mois"), C.m, doux); };
const moisDe = d => { const k = MO.findIndex(o => o.d.slice(0, 7) === d.slice(0, 7)); return k < 0 ? (d < DEBUT ? 0 : MO.length - 1) : k; };
const jourMois = k => MO[k].d.slice(0, 7) === AUJ.slice(0, 7) ? AUJ : MO[k].d < DEBUT ? DEBUT : MO[k].d; // le jour montré quand on arrive sur un mois
const allerJour = (d, doux) => { d = jourN(rang(d)); C.m = moisDe(d); choisir(d); caler(doux); peindreSem(); };
const vueCal = v => {
  if ((C.vue === "mois") !== (v === "mois")) { C.peint.clear(); $$("#jours > div").forEach(x => delete x.dataset.vu); }
  C.vue = v; $("#v-cal").className = "vue " + (v === "jour" ? "" : v); $("#semaines").hidden = v !== "semaine"; $("#jours").hidden = v === "semaine" || (pc && v === "mois"); $("#gmois").hidden = !pc || v !== "mois"; if (v === "mois") { C.m = moisDe(C.d); peindreHaut(); }
  $$("#cal-seg button").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === v)); peindreSem(); titreCal(); caler(); $("#mois").inert = v !== "mois"; $("#bande").inert = v !== "jour"; const n = rang(C.d); [n, n - 1, n + 1].forEach(i => peindre(i));
};
const cases = o => J(plus(o.a, 35)).getMonth() === o.n ? 42 : 35; // certains mois débordent sur six semaines
const grandMois = () => { // sur ordinateur, le mois a la place de montrer les blocs
  const o = MO[C.m]; let h = `<div class="gm"><div class="gm-t">${[1, 2, 3, 4, 5, 6, 0].map(i => `<span>${JOURS[i]}</span>`).join("")}</div><div class="gm-c">`;
  for (let i = 0; i < cases(o); i++) { const d = plus(o.a, i), T = occ(d), n = T.length > 4 ? 3 : 4; if (!dansCal(d)) { h += `<div class="gj hors"><span class="n">${J(d).getDate()}</span></div>`; continue; } h += `<div class="gj ${d === AUJ ? "auj" : ""} ${J(d).getMonth() !== o.n ? "hors" : ""}"><button type="button" class="z" data-a="jourPlus" data-d="${d}" aria-label="Ajouter ${long(d)}"></button><button type="button" class="n" data-a="versJour" data-d="${d}" aria-label="${long(d)}, voir le jour">${J(d).getDate()}</button>${FERIE[d] ? `<span class="fe">${FERIE[d]}</span>` : ""}${T.slice(0, n).map(e => `<button type="button" class="ch ${d < AUJ || S.faits.includes(e.id + "|" + d) ? "fini" : ""}" style="${coul(e.c)}" data-a="ev" data-id="${esc(e.id)}" data-d="${d}">${e.h1 != null ? `<time>${hm(e.h1)}</time>` : ""}<span>${esc(bref(e))}</span></button>`).join("")}${T.length > n ? `<button type="button" class="pl-de" data-a="versJour" data-d="${d}">et ${T.length - n} autres</button>` : ""}</div>`; }
  const K = Array.from({ length: cases(o) }, (_, i) => plus(o.a, i)).filter(d => J(d).getMonth() === o.n); $("#gmois").innerHTML = (caches(K) ? `<div class="cach">${bCaches(K)}</div>` : "") + h + "</div></div>";
};
const peindreSem = () => { if (C.vue === "mois" && pc) return grandMois(); if (C.vue !== "semaine") return; const k = Math.floor(rang(C.d) / 7); [k, k - 1, k + 1].forEach(i => { const el = $("#semaines").children[i]; if (el) { const y = el.scrollTop; el.innerHTML = semaine(i); el.scrollTop = y; const t = $(".ici", el); if (t && !el.dataset.vu && el.clientHeight) { el.dataset.vu = 1; const dy = t.getBoundingClientRect().top - el.getBoundingClientRect().top; if (dy > el.clientHeight - 60) el.scrollTop += dy - el.clientHeight * .45; } } }); };
/* les pastilles du haut : seules la semaine et le mois affichés, et leurs voisins, sont dessinés */
const HAUT = { sem: new Set(), mois: new Set() };
const peindreBande = k => { const el = $("#bande").children[k]; if (!el || HAUT.sem.has(k)) return; HAUT.sem.add(k); el.innerHTML = Array.from({ length: 7 }, (_, i) => boutonJ(plus(DEBUT, k * 7 + i))).join(""); };
const peindreMois = k => { const el = $("#mois").children[k]; if (!el || pc || HAUT.mois.has(k)) return; HAUT.mois.add(k); el.innerHTML = "LMMJVSD".split("").map(x => `<span>${x}</span>`).join("") + Array.from({ length: cases(MO[k]) }, (_, i) => { const d = plus(MO[k].a, i); return boutonJ(d, J(d).getMonth() !== MO[k].n); }).join(""); };
const peindreHaut = tout => { if (tout) { HAUT.sem.clear(); HAUT.mois.clear(); } const s = Math.floor(rang(C.d) / 7); [s, s - 1, s + 1].forEach(peindreBande); [C.m, C.m - 1, C.m + 1].forEach(peindreMois); };
const batirCal = () => {
  $("#v-cal").innerHTML = `<header class="cal-tete"><div class="rang"><span class="pas"><button type="button" class="ic" data-a="calPas" data-k="-1" aria-label="Avant">${P("gauche")}</button><button type="button" class="ic" data-a="calPas" data-k="1" aria-label="Après">${P("droite")}</button></span><button type="button" class="t large" data-a="calMois" id="b-mois"><span id="cal-t"></span>${P("bas")}</button><button type="button" class="ic" data-a="chercher" data-k="cal" aria-label="Chercher">${P("loupe")}</button><button type="button" class="ic" data-a="calPlus" aria-label="Autres actions">${P("points")}</button></div>
  <div id="bande" class="pager">${'<div class="sem"></div>'.repeat(SEMAINES)}</div><div id="mois" class="pager">${'<div class="mg"></div>'.repeat(MO.length)}</div></header>
  <div class="corps"><div id="jours" class="pager">${'<div class="jour defile"></div>'.repeat(NJ)}</div><div id="semaines" class="pager" hidden>${'<div class="jour defile"></div>'.repeat(SEMAINES)}</div><div id="gmois" class="defile" hidden></div>
  </div><div class="capsule"><button type="button" class="auj" id="cal-auj" data-a="auj">Aujourd’hui</button><div class="seg" id="cal-seg">${[["jour", "Jour"], ["semaine", "Semaine"], ["mois", "Mois"]].map(([k, n]) => `<button type="button" data-a="calVue" data-v="${k}" aria-pressed="false">${n}</button>`).join("")}</div></div>`;
  C.m = moisDe(C.d); peindreHaut();
  const suivre = (id, f) => { const el = $(id); let t; const fin = () => { if (Date.now() - (el.pose || 0) < 450) return void (t = setTimeout(fin, 120)); if (!el.clientWidth || el.hidden || ong !== "cal") return; f(Math.round(el.scrollLeft / largeurP(el))); }; souris(el); el.addEventListener("scroll", () => { if (ong === "cal" && el.clientWidth) { const i = Math.round(el.scrollLeft / largeurP(el)); if (id === "#bande" || id === "#mois") [i, i - 1, i + 1].forEach(id === "#bande" ? peindreBande : peindreMois); else if (id === "#jours") [i, i - 1, i + 1].forEach(k => peindre(k)); else if (id === "#semaines") [i, i - 1, i + 1].forEach(k => { const x = el.children[k]; if (x && !x.firstChild) x.innerHTML = semaine(k); }); } clearTimeout(t); t = setTimeout(fin, 70); }, { passive: true }); };
  suivre("#jours", i => { const d = jourN(i); if (d !== C.d && C.vue !== "semaine") { choisir(d); placer($("#bande"), Math.floor(i / 7), 1); if (C.vue === "mois") { C.m = moisDe(d); peindreHaut(); placer($("#mois"), C.m, 1); titreCal(); } } });
  suivre("#bande", k => { const i = rang(C.d); if (C.vue === "jour" && Math.floor(i / 7) !== k && Date.now() - ($("#bande").pose || 0) > 500) allerJour(jourN(k * 7 + i % 7), 0); });
  suivre("#mois", k => { if (C.vue === "mois" && k !== C.m && Date.now() - ($("#mois").pose || 0) > 500) { C.m = k; const d = jourMois(k); choisir(d); placer($("#jours"), rang(d)); } });
  suivre("#semaines", k => { const i = rang(C.d); if (C.vue === "semaine" && Math.floor(i / 7) !== k) { C.d = jourN(k * 7 + i % 7); choisir(C.d); C.m = moisDe(C.d); peindreSem(); titreCal(); } });
};
RENDU.cal = () => { peindreHaut(1); C.peint.clear(); const i = rang(C.d); [i, i - 1, i + 1, i - 2, i + 2].forEach(k => peindre(k, 1)); peindreSem(); titreCal(); };
Object.assign(ACT, {
  jour: b => allerJour(b.dataset.d, 1),
  versJour: b => { if (ong !== "cal") aller("cal"); C.d = b.dataset.d; vueCal("jour"); allerJour(C.d); },
  auj: () => { allerJour(AUJ, 1); if (C.vue === "semaine") peindreSem(); },
  calPas: b => { const s = +b.dataset.k; if (C.vue === "mois") { const m = borne(C.m + s, 0, MO.length - 1); if (m !== C.m) { C.m = m; choisir(jourMois(m)); caler(1); if (pc) grandMois(); } } else allerJour(plus(C.d, C.vue === "semaine" ? 7 * s : s), 1); },
  jourPlus: b => ajouter({ d: b.dataset.d }),
  calMois: () => vueCal(C.vue === "mois" ? S.vue || "semaine" : "mois"),
  calVue: b => { const v = b.dataset.v; if (v !== "mois") { S.vue = v; garder(); } vueCal(v); },
  deplier: b => { C.deplie[b.dataset.d] = 1; RENDU[ong](); },
  creneau: b => ajouter({ d: b.dataset.d, h1: +b.dataset.m, h2: +b.dataset.f || null }),
  vide: (b, e) => { // premier toucher : un bloc provisoire ; deuxième : on ajoute
    if (b.closest(".mini")) { const c = b.parentElement, z = c.parentElement, r = c.getBoundingClientRect(); ajouter({ d: b.dataset.d, h1: e.detail ? Math.floor((+z.dataset.de + (e.clientY - r.top) / r.height * (z.dataset.fin - z.dataset.de)) / 30) * 30 : 600 }); return; } // au clavier, le clic n'a pas de position
    if (pc && !doigt && e.pointerType !== "touch") { if (!e.detail) ajouter({ d: b.dataset.d, h1: 600 }); return; } // à la souris, c'est 6-gestes.js
    const pr = e.detail && $$(".b[data-id]", b.parentElement).map(x => { const q = x.getBoundingClientRect(); return { x, h: q.height, d: Math.max(q.top - e.clientY, e.clientY - q.bottom), l: e.clientX > q.left - 6 && e.clientX < q.right + 6 }; }).filter(q => q.h < 34 && q.l && q.d < 12).sort((x, y) => x.d - y.d)[0]; if (pr) { touche = pr.x; return ACT.ev(pr.x); } // à côté d’un petit bloc, c’est lui qu’on vise
    const c = b.parentElement, z = c.parentElement, A = +z.dataset.de, B = +z.dataset.fin, r = c.getBoundingClientRect(), m = e.detail ? borne(Math.floor((A + (e.clientY - r.top) / r.height * (B - A)) / 30) * 30, A, B - 30) : 600; fantome(c, m, m + 60);
  }
});

/* ---------- la semaine sur téléphone : les blocs tiennent à l'écran, le jour choisi se lit dessous ---------- */
const groupes = L => { const G = []; for (const e of L) { const g = G.at(-1); if (g && e.h1 != null && g.h2 != null && g.e.t === e.t && g.e.c === e.c && e.h1 - g.h2 <= 45) { g.h2 = Math.max(g.h2, e.h2); g.n++; } else G.push({ e, h1: e.h1, h2: e.h2, n: 1 }); } return G; }; // deux séances du même cours qui se suivent : une seule ligne
const lignesJour = (d, L = occ(d)) => groupes(L).map(({ e, h1, h2, n }) => { const fini = d < AUJ || (d === AUJ && h2 != null && h2 <= mn()) || S.faits.includes(e.id + "|" + d), s = [n > 1 ? pl(n, "séance") : "", lieu(e) ? esc(lieu(e)) : ""].filter(Boolean).join(", "); return `<button type="button" class="jl ${fini ? "passe" : ""}" style="${coul(e.c)}" data-a="${n > 1 ? "versJour" : "ev"}" data-id="${esc(e.id)}" data-d="${d}"><time>${h1 == null ? "Jour" : `${hm(h1)}<small>${hm(h2)}</small>`}</time><i></i><span><b>${esc(e.t)}</b>${s ? `<small>${s}</small>` : ""}</span></button>`; }).join("");
const legende = L => { // une couleur, un seul carré, même si deux catégories la partagent
  const M = new Map(); L.forEach(e => { const k = (CATS[e.c] || "autre").replace("examen", "echeance"); M.set(k, [...new Set([...(M.get(k) || []), e.c])]); }); const dit = (c, i) => i && /^\p{Lu}\p{Ll}+$/u.test(c) ? c.toLowerCase() : c;
  return M.size ? `<div class="lgd" aria-label="Couleurs">${[...M.values()].map(C => `<span style="${coul(C[0])}"><i></i>${esc(C.map(dit).join(", "))}</span>`).join("")}</div>` : "";
};
/* une catégorie masquée ne doit pas faire croire à une journée vide */
const caches = D => D.reduce((n, d) => n + occ(d, 1).length - occ(d).length, 0);
const bCaches = D => { const n = caches(D); return n ? `<button type="button" class="lien" data-a="calPlus">${pl(n, "événement caché", "événements cachés")}, afficher</button>` : ""; };
const suiteDe = (l, n = 5) => { const R = []; for (let i = 0; i < 70 && R.length < n; i++) { const d = plus(l, i); for (const g of groupes(aFaire(d))) if (g.e.c !== "Pause" && R.length < n && !R.some(r => r[1].e.t === g.e.t)) R.push([d, g]); } return R; };
const semTel = k => {
  const l = plus(DEBUT, k * 7), J7 = Array.from({ length: 7 }, (_, i) => plus(l, i)), L = J7.flatMap(d => occ(d)), sel = plus(l, rang(C.d) % 7), fin = plus(l, 6);
  if (!L.length) { const R = suiteDe(plus(l, 7)); let a = null; for (let i = 1; i < 60 && !a; i++) { const x = plus(l, -i); if (x < DEBUT) break; if (occ(x).length) a = x; } return `${planche(J7, 0, { tete: 1, sel })}<div class="s-rien"><b class="large">${caches(J7) ? "Rien d’affiché" : "Rien cette semaine"}</b>${bCaches(J7)}${a ? `<button type="button" class="lien" data-a="versJ" data-d="${a}">Revoir la semaine du ${jm(plus(a, -((J(a).getDay() + 6) % 7)))}${P("droite")}</button>` : ""}</div>${R.length ? `<section class="sj-p"><h2 class="h2">Ensuite</h2>${R.map(([d, g]) => `<button type="button" class="l lj" data-a="versJ" data-d="${d}">${carreJ(g.e, d).replace(/<b class="large">.*$/, `<b class="large">${num(d).replace(/\D/g, "")}</b></span>`)}<span><b>${esc(g.e.t)}</b><small>${maj1(court(d))}${g.h1 != null ? `, ${hm(g.h1)}` : ""}</small></span>${chev}</button>`).join("")}</section>` : ""}`; }
  const T = lignesJour(sel);
  return `${planche(J7, 0, { tel: 1, sel })}${legende(L)}<section class="sj-p"><div class="tete2"><h2 class="h2">${sel === AUJ ? "Aujourd’hui" : maj1(long(sel))}</h2><button type="button" class="lien" data-a="versJour" data-d="${sel}">Jour${P("droite")}</button></div>${T || `<p class="muet">${FERIE[sel] || (caches([sel]) ? "Rien d’affiché" : "Rien de prévu")}</p>`}${bCaches([sel])}</section>${fin >= AUJ ? `<div class="pied"><button type="button" class="gros vide" data-a="dispos" data-d="${l}">Proposer mes créneaux libres</button></div>` : ""}`;
};
const points = d => { const G = groupes(occ(d)).filter(g => g.e.c !== "Pause"); const K = G.map(g => g.e.c); return `<span class="pts">${(K.length > 4 ? [...new Set(K)] : K).slice(0, 4).map(c => `<i style="${coul(c)}"></i>`).join("")}</span>`; };
Object.assign(ACT, { selJ: b => { const d = b.dataset.d; if (d === C.d) return ACT.versJour(b); choisir(d); peindreSem(); } });

/* ---------- la feuille d'un événement : tout se change sur place ---------- */
let V = null; // { id, d, p } : l'événement ouvert, sa date et la portée des changements
const jourAn = d => `${num(d)} ${MOIS[J(d).getMonth()]}${anDe(d)}`, passee = (e, d) => d < AUJ || (d === AUJ && e.h2 != null && e.h2 <= mn());
const REPS = [[0, "Une seule fois"], [1, "Chaque semaine"], ["m", "Chaque mois"], ["a", "Chaque année"]], repDe = v => v === "0" ? 0 : v === "1" ? 1 : v;
const texteRep = (rep, d) => rep === 1 ? `Chaque ${JOURS[J(d).getDay()]}` : rep === "m" ? `Chaque mois, le ${num(d)}` : rep === "a" ? `Chaque année, le ${num(d)} ${MOIS[J(d).getMonth()]}` : "Ne se répète pas";
const rapDe = e => e.h1 == null && e.r < 1440 ? null : e.r ?? null; // sans heure, seul un rappel la veille ou avant a un sens
const nomRap = r => RAP.find(x => x[0] === r)?.[1] || (r % 10080 === 0 ? pl(r / 10080, "semaine") : r % 1440 === 0 ? pl(r / 1440, "jour") : r % 60 === 0 ? `${r / 60} h` : `${r} min`) + " avant";
const optsRap = e => { const r = rapDe(e), L = RAP.filter(x => e.h1 != null || x[0] === "" || x[0] >= 1440); return opts(r != null && !L.some(x => x[0] === r) ? [...L, [r, nomRap(r)]] : L, r); }; // un rappel choisi ailleurs reste proposé
const optsCat = c => opts([...new Set([...Object.keys(CATS), c])].map(k => [esc(k), esc(k)]), esc(c));
const lienPlan = a => /iPhone|iPad|Macintosh/.test(navigator.userAgent) ? `<a class="gros" href="maps://?q=${encodeURIComponent(a)}">Y aller</a>` : '<button type="button" class="gros" data-a="copieLieu">Copier l’adresse</button>'; // l'adresse passe à l'app Plans, sans site entre les deux
/* un examen de la base de cours : il se lit ici, il se change là-bas */
const ouvrirLie = (e, d) => {
  const j = ecart(AUJ, d); feuille(`<div class="f-tete"><span class="ty">${esc(e.c)}</span><span class="quand">${j > 1 ? `J-${j}` : j === 1 ? "Demain" : j === 0 ? "Aujourd’hui" : "Passé"}</span><button type="button" class="ic" data-a="fermer" aria-label="Fermer">${P("croix")}</button></div><h2 class="grand large">${esc(e.t)}</h2>
  <div class="f-corps"><div class="hh"><span class="gh large lu">${e.h1 == null ? "Sans heure" : hm(e.h1)}</span><span class="jj">${maj1(court(d))}</span></div>${e.n ? `<p>${esc(e.n)}</p>` : ""}
  ${j > 1 ? '<button type="button" class="gros" style="margin-top:14px" data-a="reviser">Caler mes révisions</button>' : ""}<p class="muet">La date vient de ta base de cours.</p><button type="button" class="gros vide" data-a="coursLie">Ouvrir mes cours</button></div>`, { nom: e.t, teinte: e.c });
};
const RAP = [["", "Aucun"], [0, "À l’heure"], [10, "10 min avant"], [30, "30 min avant"], [60, "1 h avant"], [1440, "La veille"]];
const opts = (L, v) => L.map(([k, n]) => `<option value="${k}" ${String(k) === String(v ?? "") ? "selected" : ""}>${n}</option>`).join("");
const dans = (d, h1) => { const m = Math.ceil((J(d).setHours(0, h1, 0, 0) - Date.now()) / 6e4); /* par les dates : juste aussi la nuit du changement d’heure */ return m <= 0 ? null : m < 90 ? `Dans ${m} min` : m < 720 ? `Dans ${duree(m)}` : null; };
const ouvrirEv = () => {
  const e = ev(V.id); if (!e) return fermer(); if (e.lie) return ouvrirLie(e, V.d); const y = F.classList.contains("la") && $("#ev-n") ? $(".f-corps", F).scrollTop : 0, d = V.d, j = ecart(AUJ, d), cl = e.id + "|" + d, fait = S.faits.includes(cl);
  const quand = e.h1 != null && d === AUJ && e.h1 <= mn() && e.h2 > mn() ? "En ce moment" : e.h1 != null && dans(d, e.h1) || (j > 1 ? `J-${j}` : j === 1 ? "Demain" : j === 0 ? "Aujourd’hui" : "Passé");
  const L0 = e.rep && e.fin ? seances(e) : null, L = L0 && L0.length <= 30 ? L0 : null, heure = (k, v) => `<label class="gh large">${v == null ? "Heure" : hm(v)}<input type="time" id="ev-${k}" data-c="evH" data-k="${k}" value="${v == null ? "" : hm(v)}" aria-label="${k === "h1" ? "Début" : "Fin"}"></label>`;
  const bt = (a, n) => `<button type="button" class="gros" data-a="${a}">${n}</button>`, action = ouLien(e) && urlSure(e.l) ? `<a class="gros" href="${esc(urlSure(e.l))}" target="_blank" rel="noopener noreferrer">Rejoindre la visio</a>` : e.c === "Examen" && j > 1 ? bt("reviser", "Caler mes révisions") : e.c === "Échéance" ? bt("evFait", fait ? "Remettre à faire" : "C’est fait") : ouAdresse(e) ? lienPlan(e.l) : "";
  const r = rapDe(e), inutile = r == null || (!e.rep && j * 1440 + (e.h1 ?? 0) - r <= mn()), alerte = inutile || e.ag === 1 ? "" : `<p class="alerte ${e.ag === 3 ? "calme" : ""}">${e.ag === 2 ? "L’agenda de l’iPhone a l’ancienne version." : e.ag === 3 ? "Sonne s’il est dans l’agenda de l’iPhone." : "Ne sonnera pas encore."}<button type="button" data-a="agenda">${e.ag === 2 ? "La renvoyer" : e.ag === 3 ? "L’envoyer" : "L’envoyer à l’agenda"}</button></p>`, compte1 = e.b?.[d], racont = compte1 != null || (["Entretien", "Networking"].includes(e.c) && passee(e, d));
  const X = e.h1 == null ? [] : occ(d, 1).filter(x => x !== e && x.h1 != null), heurte = X.filter(x => x.h1 < e.h2 && x.h2 > e.h1), a0 = Math.min(480, ...X.map(x => x.h1), e.h1 ?? 480), b0 = Math.max(1260, Math.min(1440, ...[Math.max(...X.map(x => x.h2), e.h2 ?? 0)])), pr = x => (borne(x, a0, b0) - a0) / (b0 - a0) * 100;
  const bande = e.h1 == null ? "" : `<div class="bande-j" aria-hidden="true">${X.map(x => `<i style="left:${pr(x.h1)}%;width:${pr(x.h2) - pr(x.h1)}%"></i>`).join("")}<i class="lui" style="${coul(e.c)};left:${pr(e.h1)}%;width:${pr(e.h2) - pr(e.h1)}%"></i>${[8, 12, 16, 20].map(h => `<span style="left:${pr(h * 60)}%">${h} h</span>`).join("")}</div>${heurte.map(x => `<p class="alerte" style="padding:0 0 6px">En même temps : ${esc(bref(x))}, ${hm(x.h1)}</p>`).join("")}`;
  feuille(`<div class="f-tete"><label class="ty">${esc(e.c)}${P("bas")}<select id="ev-c" data-c="evC" aria-label="Type">${optsCat(e.c)}</select></label><span class="quand">${quand}</span><button type="button" class="ic" data-a="fermer" aria-label="Fermer">${P("croix")}</button></div><textarea class="grand large" id="ev-t" data-c="evT" data-k="t" rows="1" aria-label="Titre" enterkeyhint="done" autocomplete="off">${esc(e.t)}</textarea>
  <div class="f-corps">
  <div class="hh">${heure("h1", e.h1)}${e.h1 != null ? `<span>–</span>${heure("h2", e.h2)}` : ""}<label class="jj">${maj1(court(d))}<input type="date" id="ev-d" data-c="evD" value="${d}" min="${DEBUT}" max="${FIN_CAL}" aria-label="Date"></label></div>${e.au ? `<p class="muet au-j" style="padding:0 0 6px">Du ${num(e.d)}${J(e.d).getMonth() !== J(e.au).getMonth() ? " " + MOIS[J(e.d).getMonth()] : ""} au <label><b>${num(e.au)} ${MOIS[J(e.au).getMonth()]}</b><input type="date" id="ev-a" data-c="evA" value="${e.au}" min="${e.d}" max="${FIN_CAL}" aria-label="Dernier jour"></label></p>` : ""}${bande}
  ${L ? `<div class="carres" role="img" aria-label="${texteRep(e.rep, e.d)}, ${L.includes(d) ? `séance ${L.indexOf(d) + 1} sur ${L.length}` : pl(L.length, "séance")}">${carres(L, d, null, e.h2 ?? 1440)}</div>` : ""}${e.rep ? `<div class="choix" role="group" aria-label="Changer">${[["une", "Cette séance"], ["suite", "Les suivantes"], ["tout", "Toutes"]].map(([k, n]) => `<button type="button" data-a="evPortee" data-k="${k}" aria-pressed="${V.p === k}">${n}</button>`).join("")}</div>` : ""}
  ${action}${typeof appelEv === "function" ? appelEv(e, d) : ""}${racont ? `${compte1 ? '<p class="etiq">Comment ça s’est passé</p>' : ""}<label class="reg">${P("ok")}<textarea class="txt" id="ev-b" data-c="evB" rows="1" placeholder="Comment ça s’est passé ?" aria-label="Comment ça s’est passé">${esc(compte1 || "")}</textarea></label>` : ""}
  <div class="quatre">${(e.h1 != null ? [["30", "+30 min"], ["60", "+1 h"]] : []).concat([["d1", d <= AUJ ? "Demain" : "+1 jour"], ["d7", "+1 sem."]]).map(([k, n]) => `<button type="button" class="pa" data-a="evBouge" data-k="${k}">${n}</button>`).join("")}</div>
  <label class="reg">${P("lieu")}<input class="txt" id="ev-l" data-c="evT" data-k="l" value="${esc(e.l)}" placeholder="Ajouter un lieu ou un lien" aria-label="Lieu" autocomplete="off"></label>
  <label class="reg">${P(r == null || (!inutile && e.ag !== 1 && e.ag !== 3) ? "muette" : "cloche")}<b>${r == null ? "Pas de rappel" : nomRap(r)}</b>${P("bas")}<select id="ev-r" data-c="evR" aria-label="Rappel">${optsRap(e)}</select></label>${alerte}
  ${e.au ? "" : `<label class="reg">${P("actu")}<b>${texteRep(e.rep, e.d)}</b>${P("bas")}<select id="ev-p" data-c="evP" aria-label="Répétition">${opts(REPS, e.rep)}</select></label>`}${e.rep ? `<label class="reg en-retrait"><b>${e.fin ? `Jusqu’au ${jourAn(e.fin)}` : "Sans date de fin"}</b>${P("bas")}<input type="date" id="ev-j" data-c="evJ" value="${e.fin || ""}" min="${e.d}" aria-label="Dernier jour"></label>` : ""}
  <label class="reg">${P("crayon")}<textarea class="txt" id="ev-n" data-c="evT" data-k="n" rows="1" placeholder="Ajouter une note" aria-label="Notes">${esc(noteDe(e, d))}</textarea></label>
  <div class="duo"><button type="button" data-a="evDouble">Dupliquer</button><button type="button" class="sup" data-a="evSup">Supprimer</button></div></div>`, { nom: e.t, teinte: e.c }); haut($("#ev-n")); haut($("#ev-t")); if ($("#ev-b")) haut($("#ev-b")); $(".f-corps", F).scrollTop = y; marquer();
};
const carres = (L, d, x, h2 = 1440) => L.map(k => `<i class="${k === d ? "la" : k < AUJ || (k === AUJ && h2 <= mn()) ? "fait" : ""}"></i>`).join("") + (x ? '<i class="ex"></i>' : "");
const haut = t => { t.style.height = "auto"; t.style.height = t.scrollHeight + "px"; };
const horsCal = () => `Le calendrier va du ${num(DEBUT)} ${MOIS[J(DEBUT).getMonth()]} ${DEBUT.slice(0, 4)} au ${num(FIN_CAL)} ${MOIS[J(FIN_CAL).getMonth()]} ${FIN_CAL.slice(0, 4)}.`;
/* Un changement, sur une séance, les suivantes ou toute la série */
const porte = (a, n, ok, k) => { // les coches et les comptes rendus suivent les séances déplacées (de « a » vers « n », de k jours)
  S.faits = S.faits.map(x => { const [i, d] = x.split("|"); return i === a.id && ok(d) ? `${n.id}|${plus(d, k)}` : x; }); if (!a.b) return;
  const va = {}, reste = {}; for (const [d, t] of Object.entries(a.b)) if (ok(d)) va[plus(d, k)] = t; else reste[d] = t; if (a === n) a.b = { ...reste, ...va }; else { a.b = reste; if (Object.keys(va).length) n.b = va; }
};
const changer = (ch, texte, muet) => {
  const av = photo(), e = ev(V.id), d0 = V.d, nd = ch.d ?? V.d, k = ecart(V.d, nd); if (!dansCal(nd)) { if (F.classList.contains("la")) ouvrirEv(); else maj(); return dire(horsCal()); }
  if (e.rep && V.p === "une" && Object.keys(ch).join() === "n") { (e.nd ||= {})[V.d] = ch.n; return maj(); }
  const vieux = { ...e }, cale = o => o && Object.fromEntries(Object.entries(o).filter(([x]) => !("n" in ch && x === V.d)).map(([x, n]) => [plus(x, k), n])), suivent = (L, n) => L.forEach(x => { if (n) x.s = n.id; for (const q of ["t", "c", "l", "r", "n"]) if (q in ch && x[q] === vieux[q]) x[q] = ch[q]; if (x.h1 === vieux.h1 && x.h2 === vieux.h2) { x.h1 = ch.h1 ?? x.h1; x.h2 = ch.h2 ?? x.h2; } });
  if (e.au && k) { e.d = plus(e.d, k); e.au = plus(e.au, k); ch = { ...ch }; delete ch.d; }
  const envoye = e.ag === 1, agenda = k || ["h1", "h2", "r", "rep", "fin"].some(q => q in ch);
  if (!e.rep) { if (V.avt) V.avt.ch = { ...V.avt.ch, ...ch }; /* « Toutes », choisi ensuite, reprend aussi ce champ */ Object.assign(e, ch); if (k) porte(e, e, () => true, k); }
  else if (V.p === "une") { (e.sauf ||= []).push(V.d); const n = { ...e, n: noteDe(e, V.d), nd: undefined, b: undefined, ...ch, id: nouvelId("e"), s: e.id, de: e.id, ag: 0, d: nd, rep: 0, fin: null, sauf: [] }; porte(e, n, d => d === d0, k); if (envoye) e.ag = 2; S.ev.push(n); V = { id: n.id, d: nd, p: "une", avt: muet && { av, id: e.id, d: V.d, ch } }; }
  else if (V.p === "suite") { const n = { ...e, nd: cale(e.nd), b: undefined, fin: e.fin && plus(e.fin, k), ...ch, id: nouvelId("e"), s: e.s || e.id, de: e.id, ag: 0, d: nd, sauf: (e.sauf || []).filter(x => x >= V.d).map(x => plus(x, k)) }; porte(e, n, d => d >= d0, k); if (envoye) e.ag = 2; e.fin = plus(V.d, -1); if (e.fin < e.d) S.ev.splice(S.ev.indexOf(e), 1); suivent(lies(e, V.d), n); S.ev.push(n); V = { id: n.id, d: nd, p: "suite" }; }
  else { suivent(lies(e)); if (k) porte(e, e, () => true, k); Object.assign(e, { fin: e.fin && plus(e.fin, k) }, ch, { nd: cale(e.nd), d: plus(e.d, k), sauf: (e.sauf || []).map(x => plus(x, k)) }); }
  V.d = nd; const x = ev(V.id); if (x.rc && S.rl?.[x.rc]) S.rl[x.rc] = nd; if (x.ag === 1 && agenda) x.ag = 2;
  maj(); if (muet && dire.avant && $("#toast").classList.contains("la")) dire(texte, av); if (muet) return void setTimeout(() => { if (V && F.classList.contains("la") && $("#ev-n") && !racine.activeElement?.matches?.("input,textarea,select")) ouvrirEv(); }, 400); // un champ quitté : on ne redessine pas sous le doigt
  if (F.classList.contains("la")) ouvrirEv(); dire(texte, av);
};
const maj = () => { garder(); RENDU[ong](); if (ong !== "cal") { C.peint.clear(); } PAGES.at(-1)?.redessine?.(); };
Object.assign(ACT, {
  ev: b => { $$(".fantome").forEach(x => x.remove()); V = { id: b.dataset.id, d: b.dataset.d, p: "une" }; if (F.classList.contains("la")) $(".f-corps", F).scrollTop = 0; ouvrirEv(); },
  evPortee: b => { const q = V.avt; if (q && b.dataset.k !== "une") { S = JSON.parse(q.av); V = { id: q.id, d: q.d, p: b.dataset.k }; changer(q.ch, "Enregistré", 1); } V.p = b.dataset.k; $$("[data-a=evPortee]", F).forEach(x => x.setAttribute("aria-pressed", x === b)); },
  evBouge: b => {
    const e = ev(V.id), k = b.dataset.k;
    if (k[0] === "d") { const d = k === "d1" ? (V.d < AUJ ? plus(AUJ, 1) : plus(V.d, 1)) : plus(V.d, 7); changer({ d }, `Déplacé au ${long(d)}`); }
    else { let h1 = e.h1 + +k, h2 = e.h2 + +k; if (h1 < 1440) changer({ h1, h2 }, `Décalé à ${hm(h1)}`); else { h1 -= 1440; h2 -= 1440; const d = plus(V.d, 1); changer({ d, h1, h2 }, `Décalé au ${long(d)} à ${hm(h1)}`); } }
  },
  evDouble: () => { const av = photo(), e = ev(V.id); let d = plus(V.d, 7); if (occ(d, 1).includes(e) || !dansCal(d)) d = plus(V.d, 1); if (!dansCal(d)) d = V.d; if (e.au) d = plus(e.d, ecart(V.d, d)); const n = { ...e, n: noteDe(e, V.d), nd: undefined, b: undefined, s: undefined, rc: undefined, de: e.id, id: nouvelId("e"), d, rep: 0, fin: null, sauf: [], ag: 0, au: e.au ? plus(d, ecart(e.d, e.au)) : undefined }; S.ev.push(n); V = { id: n.id, d, p: "une" }; maj(); ouvrirEv(); dire(`Copié au ${long(d)}`, av); },
  evSup: () => {
    const av = photo(), e = ev(V.id); let t = "Supprimé"; if (e.rc) delete S.rl?.[e.rc]; /* le rappel et la relance de Réseau vont ensemble */
    if (e.ag === 1) e.ag = 2; if (e.rep && V.p === "une") { (e.sauf ||= []).push(V.d); t = "Séance supprimée"; if (e.fin && !seances(e).length) S.ev = S.ev.filter(x => x !== e); } else if (e.rep && V.p === "suite" && V.d > e.d) { S.ev = S.ev.filter(x => !lies(e, V.d).includes(x)); e.fin = plus(V.d, -1); t = "Séances suivantes supprimées"; } else S.ev = S.ev.filter(x => x !== e && !(e.rep && lies(e).includes(x)));
    fermer(); maj(); dire(t, av);
  },
  evFait: () => { const c = V.id + "|" + V.d, i = S.faits.indexOf(c); i < 0 ? S.faits.push(c) : S.faits.splice(i, 1); fermer(); maj(); dire(i < 0 ? "C’est fait" : "Remis à faire"); },
  copieLieu: () => copier(ev(V.id).l, "Adresse copiée"), coursLie: () => { fermer(); pageAncienne("cours"); },
  agenda: async () => { const e = ev(V.id); if (await versTel([e], `${nomSur(e.t).slice(0, 40)}.ics`) && F.classList.contains("la") && V.id === e.id) ouvrirEv(); },
  annuler: () => { const av = dire.avant; if (!av) return; const re = F.classList.contains("la") && REFAIRE, y = $(".f-corps", F)?.scrollTop || 0; if (!re) fermer(); { const V = {}; for (const k of ["ecran", "vue", "sem", "jour", "per", "pv", "mo", "ms", "zs", "ti", "carte", "pays", "taille", "fo", "jns", "lus", "re", "pa", "pm", "mm", "th", "b4", "rg"]) if (k in S) V[k] = S[k]; S = { ...JSON.parse(av), ...V }; } dire.avant = null; $("#toast").classList.remove("la"); maj(); barre(); if (re) refaire(re, y); }
});
const finirLe = (d, texte) => { const av = photo(), e = ev(V.id); e.fin = d; if (e.ag === 1) e.ag = 2; if (d && V.d > d) V.d = seances(e).at(-1) || e.d; maj(); ouvrirEv(); dire(texte, av); };
/* vers l'agenda de l'appareil : c'est lui qui sonne, une app fermée ne le peut pas */
const versTel = async (L, nom, plus1 = []) => {
  const q = await PONT_CAL.envoyer([...L.map(e => PONT_CAL.trouver(e.id)).filter(Boolean), ...plus1], nom); if (!q) return false; const I = new Set(L.map(e => e.id));
  S.ev.forEach(e => { if (I.has(e.id)) e.ag = 1; }); maj(); dire(q === "partage" ? "Envoyé à l’agenda" : "Fichier d’agenda créé. Ouvre-le pour l’ajouter."); return true;
};
/* un texte en cours est enregistré avant qu'un bouton ne redessine la fiche, et quand l'app passe à l'arrière-plan */
const poserTexte = (Q = /^ev[TB]$/) => { const i = racine.activeElement; if (i && F.contains(i) && Q.test(i.dataset?.c)) CH[i.dataset.c](i); };
racine.addEventListener("click", e => { if (e.target.closest?.("#feuille [data-a]")) poserTexte(); }, true);
addEventListener("visibilitychange", () => { if (document.hidden) poserTexte(/^(ev[TB]|actN|offN)$/); }); // la note d'une action ou d'une offre aussi
racine.addEventListener("input", e => { if (e.target.id === "ev-b") haut(e.target); });
racine.addEventListener("focusout", e => { // une heure effacée : l'événement n'a plus d'heure
  const i = e.target; if (i.dataset?.c !== "evH" || i.dataset.k !== "h1" || !i.dataset.change || i.value || i.validity?.badInput) return; delete i.dataset.change; const x = ev(V.id); if (x?.h1 != null) changer({ h1: null, h2: null }, "Sans heure");
});
const lireH = v => { const m = /^(\d\d):(\d\d)/.exec(v || ""); return m ? m[1] * 60 + +m[2] : null; };
Object.assign(CH, {
  evD: i => { if (i.value && i.value !== V.d) changer({ d: i.value }, `Déplacé au ${long(i.value)}`); },
  evH: i => { const e = ev(V.id); let v = lireH(i.value); if (v == null) return; if (i.dataset.k === "h2" && v < e.h1 && finDemain(e.h1, v)) v += 1440; if (i.dataset.k === "h1") { if (v !== e.h1) changer({ h1: v, h2: v + ((e.h2 ?? 60) - (e.h1 ?? 0)) }, `Décalé à ${hm(v)}`); } else if (v > e.h1) { if (v !== e.h2) changer({ h2: v }, `Fin à ${hm(v)}`); } else { ouvrirEv(); dire(`La fin doit venir après ${hm(e.h1)}.`); } },
  evT: i => { const e = ev(V.id), q = i.dataset.k, w = q === "t" ? i.value.replace(/\s+/g, " ").trim() : i.value; if (q === "t" && !w) return ouvrirEv(); if (((q === "n" ? noteDe(e, V.d) : e[q]) || "") !== w) changer({ [q]: w }, "Enregistré", 1); },
  evR: i => changer({ r: i.value === "" ? null : +i.value }, "Rappel changé"),
  evB: i => { const e = ev(V.id), w = i.value.trim(); if ((e.b?.[V.d] || "") !== w) { (e.b ||= {})[V.d] = w; maj(); } },
  evP: i => { // changer la répétition vaut à partir de la séance ouverte ; ce qui est passé reste
    const e = ev(V.id), v = repDe(i.value); if (v === e.rep) return;
    if (e.rep && !v && V.d > e.d) return finirLe(V.d, "Dernière séance : " + long(V.d));
    if (e.rep) V.p = V.d > e.d ? "suite" : "tout"; changer(v ? { rep: v, ...(e.rep ? {} : { fin: null }) } : { rep: 0, fin: null }, v ? texteRep(v, V.d) : "Une seule fois");
  },
  evJ: i => { const e = ev(V.id), v = i.value || null; if (v === e.fin) return; if (v && v < e.d) { ouvrirEv(); return dire(`La fin doit venir après le ${jourAn(e.d)}.`); } finirLe(v, v ? `Jusqu’au ${jourAn(v)}` : "Sans date de fin"); },
  evA: i => { // le dernier jour d'un événement qui en dure plusieurs
    const e = ev(V.id), v = i.value; if (!v || v === e.au) return ouvrirEv(); if (v < e.d || !dansCal(v)) { ouvrirEv(); return dire(v < e.d ? `La fin doit venir après le ${jourAn(e.d)}.` : horsCal()); }
    const av = photo(); e.au = v > e.d ? v : undefined; if (e.ag === 1) e.ag = 2; if (V.d > v) V.d = v; maj(); ouvrirEv(); dire(e.au ? `Jusqu’au ${jourAn(v)}` : `Seulement le ${jourAn(v)}`, av);
  },
  evC: i => changer({ c: i.value }, `Type : ${i.value}`)
});

/* ---------- ajouter : une phrase suffit ---------- */
let N = null;
const EXEMPLES = [["Call Camille demain 18h15", "Call Camille demain 18h15"], ["Anglais tous les jeudis 17h-18h", "Anglais tous les jeudis 17h-18h"], ["Dîner samedi 7h", "Dîner samedi 7h"], ["Un message de recruteur collé en entier", "Bonjour, merci pour votre candidature. Je vous propose un entretien le jeudi " + (d => `${num(d)} ${MOIS[J(d).getMonth()]}`)(plus(lundiDe(AUJ), 17)) + " à 14h30, pendant 45 min. Voici le lien : https://visio.example/rh-stage. Bonne journée."]];
const TYPES = [["ev", "Événement"], ["note", "Note"], ["contact", "Contact"], ["pdf", "PDF"]];
/* Ce qui est écrit dans « Ajouter » n'est jamais perdu : fermée sans enregistrer, la feuille le retrouve à la réouverture */
const ecritN = n => n && !n.ok && [EXEMPLES.some(x => x[1] === n.txt) ? "" : n.txt, n.note, n.nom].some(t => t.trim());
const retenir = () => { PONT_CAL.brouillon = ecritN(N) ? JSON.parse(JSON.stringify({ ...N, o: null })) : null; };
const quitter = () => { retenir(); if (PONT_CAL.brouillon) dire("Ta saisie t’attend dans « Ajouter »"); };
const repriseN = () => N.repris ? '<p class="alerte calme">Ta saisie de tout à l’heure<button type="button" data-a="ajVide">Effacer</button></p>' : "";
const ajouter = (o = {}) => {
  const ouverte = F.classList.contains("la") && F.getAttribute("aria-label") === "Ajouter", B = ouverte ? N : PONT_CAL.brouillon, txt = B?.txt.trim() || "", c0 = B?.f?.c;
  N = { k: o.d ? "ev" : B?.k || "ev", note: B?.note || "", nom: B?.nom || "", ou: B?.ou, rel: B?.rel ?? 14, txt, repris: ouverte ? 0 : !!B, base: o.d || (txt && B.base) || (ong === "cal" ? C.d : AUJ), h: o.h1 ?? null, f: txt && !o.d ? { ...B.f } : { ...(txt && o.d ? { d: o.d } : {}), ...(txt && o.h1 != null ? { h1: o.h1 } : {}), ...(txt && c0 ? { c: c0 } : {}), ...(o.h2 ? { du: o.h2 - o.h1 } : {}) } };
  if (txt && !o.d) N.h = B.h; dessineAjout(); const z = $("#phrase") || $("#note-t") || $("#contact-t"); if (z) { z.focus({ preventScroll: true }); z.setSelectionRange?.(z.value.length, z.value.length); }
};
const compris = () => {
  const o = lire(N.txt, N.base); if (o.h1 == null && N.h != null) { o.h1 = N.h; o.h2 = N.h + (o.du || 60); }
  const f = N.f; for (const k of ["d", "c", "r", "rep", "fin"]) if (k in f) o[k] = f[k]; if ("rep" in f) o.js = null; if ("h1" in f) { const du = o.h2 != null ? o.h2 - o.h1 : 60; o.h1 = f.h1; o.h2 = f.h1 == null ? null : f.h1 + du; o.doute = null; } if ("du" in f && o.h1 != null) o.h2 = o.h1 + f.du;
  o.c0 = o.c; o.c = o.c || ("Événement" in CATS ? "Événement" : Object.keys(CATS)[0] || "Autre"); if (!("r" in f)) o.r = o.h1 == null ? null : 30; return o;
};
const RELS = [[14, "Dans 2 semaines"], [7, "Dans 1 semaine"], [30, "Dans 1 mois"], ["", "Pas de relance"]], ouNote = () => COURS.some(c => c.t === N.ou) || N.ou === "Sans cours" ? N.ou : COURS[0]?.t || "Sans cours";
const dessineAjout = () => {
  const types = `<div class="choix" role="group" aria-label="Type d’ajout">${TYPES.map(([k, n]) => `<button type="button" data-a="ajType" data-k="${k}" aria-pressed="${N.k === k}">${n}</button>`).join("")}</div>`;
  const tete = `<div class="f-tete" style="padding-left:14px">${types}<button type="button" class="ic" data-a="fermer" aria-label="Fermer">${P("croix")}</button></div>`;
  const corps = {
    ev: `<textarea class="phrase" id="phrase" data-i="phrase" rows="1" placeholder="Déjeuner jeudi 12h30" aria-label="Décris l’événement en une phrase" enterkeyhint="done" autocomplete="off">${esc(N.txt)}</textarea><div id="lecture"></div><button type="button" class="gros colle" id="aj-ok" data-a="ajOk" hidden></button>`,
    note: `${repriseN()}<textarea class="boite" id="note-t" data-i="petit" rows="5" placeholder="Ta note" aria-label="Ta note">${esc(N.note)}</textarea><div class="pastilles"><label class="pa compris"><span id="note-ou">${esc(ouNote())}</span><select data-c="noteOu" aria-label="Ranger dans">${opts(COURS.map(c => [esc(c.t), esc(c.t)]).concat([["Sans cours", "Sans cours"]]), esc(ouNote()))}</select></label></div><button type="button" class="gros" id="petit-ok" data-a="petitOk" ${N.note.trim() ? "" : "disabled"}>Ranger la note</button>`,
    contact: `${repriseN()}<input class="champ" id="contact-t" data-i="petit" value="${esc(N.nom)}" placeholder="Prénom et nom" aria-label="Prénom et nom" autocomplete="off"><label class="reg"><span>Relancer</span><b id="rel-t">${RELS.find(r => String(r[0]) === String(N.rel))[1]}</b>${P("bas")}<select data-c="relance" aria-label="Relancer">${opts(RELS, N.rel)}</select></label><button type="button" class="gros" id="petit-ok" data-a="petitOk" style="margin-top:14px" ${N.nom.trim() ? "" : "disabled"}>Ajouter le contact</button>`,
    pdf: `${BRIEFS[0] ? `<button type="button" class="l" data-a="brief" data-k="${esc(BRIEFS[0].id)}"><span class="vign">${couverture(BRIEFS[0].id)}</span><span><b lang="en">${esc(BRIEFS[0].t)}</b><small>Ton brief du ${jm(BRIEFS[0].d)}</small></span>${P("droite").replace('"p"', '"p chev"')}</button>` : ""}<label class="gros" style="position:relative;margin-top:14px">Choisir un de tes PDF<input type="file" accept="application/pdf,.pdf" data-c="pdf" style="position:absolute;inset:0;opacity:0;width:100%"></label><p class="muet">Il s’ouvre ici sans quitter ton appareil.</p>`
  }[N.k];
  feuille(`${tete}<div class="f-corps">${corps}</div>`, { nom: "Ajouter", haute: doigt && !pc, ferme: quitter }); if (N.k === "ev") relire();
};
const apercu = o => { // sur ordinateur, le bloc se pose dans le calendrier pendant qu'on écrit
  if (!pc || ong !== "cal") return; $$(".gj.vise").forEach(x => x.classList.remove("vise"));
  if (C.vue === "mois") { $(`#gmois .z[data-d="${o.d}"]`)?.parentElement.classList.add("vise"); return; }
  if (o.d !== C.d && Math.floor(rang(o.d) / 7) !== Math.floor(rang(C.d) / 7) || (C.vue === "jour" && o.d !== C.d)) allerJour(o.d);
  const c = o.h1 == null ? null : $(`${C.vue === "jour" ? "#jours" : "#semaines"} > div:not([inert]) .col[data-d="${o.d}"]`); const f = fantome(c, o.h1, Math.min(o.h2, 1440)); if (f && o.t) $("b", f).textContent = o.t;
};
const relire = () => {
  const z = $("#lecture"); if (!z) return; haut($("#phrase")); retenir();
  const k = $("#aj-ok"); k.hidden = !N.txt.trim(); // le bouton ne se redessine jamais : l'iPhone corrige un mot au moment même où on le touche
  if (!N.txt.trim()) {
    z.innerHTML = `${N.h != null ? `<div class="pastilles"><span class="pa compris">${maj1(court(N.base))}</span><span class="pa compris">${hm(N.h)}${N.f.du ? " – " + hm(N.h + N.f.du) : ""}</span></div>` : ""}<p class="etiq">Essaie avec un exemple</p><div class="exs">${EXEMPLES.map(([n], i) => `<button type="button" class="l" data-a="exemple" data-i="${i}"><span><b>${esc(n)}</b></span></button>`).join("")}</div>`; return;
  }
  const o = N.o = compris(), L = o.h1 == null ? [] : occ(o.d, 1).filter(e => e.h1 != null && e.h1 < o.h2 && e.h2 > o.h1), du = o.h1 != null ? o.h2 - o.h1 : null;
  const pa = (t, ok, ctl, st = "") => `<label class="pa ${ok ? "compris" : ""}" ${st}>${t}${ctl}</label>`;
  const D = [15, 30, 45, 60, 90, 120, 180, 240]; if (du && !D.includes(du)) D.push(du);
  const jour = o.rep === "m" || o.rep === "a" ? texteRep(o.rep, o.d).toLowerCase() : o.rep ? `chaque ${(o.js && !("d" in N.f) ? [...o.js].sort((a, b) => (J(a).getDay() + 6) % 7 - (J(b).getDay() + 6) % 7) : [o.d]).map(d => JOURS[J(d).getDay()]).join(", ").replace(/, ([^,]+)$/, " et $1")}` : ecart(AUJ, o.d) === 0 ? "aujourd’hui" : ecart(AUJ, o.d) === 1 ? "demain" : ecart(AUJ, o.d) > 1 && ecart(AUJ, o.d) < 7 ? JOURS[J(o.d).getDay()] : `le ${num(o.d)} ${MOIS[J(o.d).getMonth()]}${ecart(AUJ, o.d) > 300 ? anDe(o.d) : ""}`;
  z.innerHTML = `${repriseN()}${o.t && (N.txt.length > 60 || o.t !== N.txt.trim()) ? `<p style="line-height:1.3"><span style="color:var(--doux)">Titre : </span><b>${esc(o.t)}</b></p>` : ""}<div class="pastilles rangee">
  ${pa(maj1(court(o.d)), o.dit || "d" in N.f || N.h != null, `<input type="date" id="aj-d" data-c="ajD" value="${o.d}" min="${DEBUT}" max="${FIN_CAL}" aria-label="Date">`)}
  ${pa(o.h1 == null ? "Sans heure" : hm(o.h1), o.h1 != null, `<input type="time" id="aj-h" data-c="ajH" value="${o.h1 == null ? "" : hm(o.h1)}" aria-label="Heure">`)}
  ${du ? pa(duree(du), 1, `<select id="aj-du" data-c="ajDu" aria-label="Durée">${opts(D.sort((a, b) => a - b).map(x => [x, duree(x)]), du)}</select>`) : ""}
  ${o.rep ? pa(REPS.find(r => r[0] === o.rep)[1], 1, `<select id="aj-p" data-c="ajP" aria-label="Répétition">${opts(REPS, o.rep)}</select>`) + pa(o.fin ? `Jusqu’au ${num(o.fin)} ${MC[J(o.fin).getMonth()]}${anDe(o.fin)}` : "Sans date de fin", !!o.fin, `<input type="date" id="aj-j" data-c="ajJ" value="${o.fin || ""}" min="${o.d}" aria-label="Dernier jour">`) : ""}${o.au && !o.rep && !("d" in N.f) ? `<span class="pa compris">Jusqu’au ${num(o.au)} ${MC[J(o.au).getMonth()]}</span>` : ""}
  ${pa(`<i></i>${esc(o.c)}`, o.c0, `<select id="aj-c" data-c="ajC" aria-label="Type">${optsCat(o.c)}</select>`, `style="${coul(o.c)}"`)}
  ${o.l ? `<span class="pa compris">${esc(/^http/.test(o.l) ? "Lien de visio" : o.l)}</span>` : ""}</div>
  ${o.faux && !("d" in N.f) ? `<p class="alerte">Cette date n’existe pas. Choisis le jour au-dessus.</p>` : !dansCal(o.d) ? `<p class="alerte">${horsCal()}</p>` : o.doute ? `<p class="alerte">${hm(o.h1)}, c’est tôt.<button type="button" data-a="soir">Plutôt ${hm(o.doute)}</button></p>` : !o.rep && (o.d < AUJ || (o.d === AUJ && o.h1 != null && o.h1 < mn())) ? `<p class="alerte">C’est déjà passé.</p>` : L.length ? `<p class="alerte une-l"><span>Déjà prévu à ${hm(L[0].h1)} : ${esc(L[0].t)}</span></p>` : ""}`;
  if (dansCal(o.d)) apercu(o);
  const faux = o.faux && !("d" in N.f); k.disabled = !o.t || faux || !dansCal(o.d); k.textContent = o.t && faux ? "Choisis d’abord le jour" : o.t ? `Ajouter ${jour}${o.h1 != null ? " à " + hm(o.h1) : ", sans heure"}` : "Écris ce que c’est";
};
Object.assign(ACT, {
  plus: () => ajouter(),
  ajType: b => { N.txt = $("#phrase")?.value ?? N.txt; N.k = b.dataset.k; dessineAjout(); }, ajVide: () => { Object.assign(N, { txt: "", note: "", nom: "", f: {}, h: null, repris: 0 }); retenir(); dessineAjout(); ($("#phrase") || $("#note-t") || $("#contact-t"))?.focus({ preventScroll: true }); },
  exemple: b => { N.f = {}; N.txt = EXEMPLES[b.dataset.i][1]; $("#phrase").value = N.txt; relire(); },
  soir: () => { N.f.h1 = N.o.doute; relire(); },
  ajOk: () => {
    const o = N.o; if (!o?.t || (o.faux && !("d" in N.f)) || !dansCal(o.d)) return; const av = photo(), L0 = o.js && !("d" in N.f) ? o.js : [o.d], L1 = o.fin ? L0.filter(d => d <= o.fin) : L0, L = L1.length ? L1 : [L0[0]]; let n; for (const d of L) S.ev.push(n = { id: nouvelId("e"), t: o.t, d, h1: o.h1, h2: o.h2, c: o.c, l: o.l, n: o.n || "", r: o.r, rep: o.rep, fin: o.rep && o.fin ? (o.fin < d ? d : o.fin) : null, au: "d" in N.f || o.rep ? undefined : o.au, sauf: [] });
    n = S.ev.at(-L.length); N.ok = 1; fermer(); if (S.masq.includes(n.c)) S.masq = S.masq.filter(x => x !== n.c); if (ong === "cal") { C.m = moisDe(n.d); C.d = jourN(rang(n.d)); } maj(); if (ong === "cal") caler(); dire(`${n.t}, ${court(n.d)}${n.h1 != null ? " à " + hm(n.h1) : ""}`, av);
  },
  petitOk: async b => {
    const av = photo(), contact = N.k === "contact", t = (contact ? N.nom : N.note.trim().split("\n")[0].slice(0, 60)).replace(/\s+/g, " ").trim(); if (!t) return;
    if (contact) {
      if (CONTACTS.some(c => sans(c.n) === sans(t))) return dire(`${t} est déjà dans ton réseau`);
      let d = N.rel === "" ? "" : plus(AUJ, +N.rel); while (d && ([0, 6].includes(J(d).getDay()) || FERIE[d])) d = plus(d, 1);
      S.aj.push({ k: "contact", id: nouvelId("c"), t, d }); N.ok = 1; garder(); fermer(); return dire(d ? `${t}, à relancer ${court(d)}` : `${t} est dans ton réseau`, av);
    }
    const c = ouNote(); if (c !== "Sans cours") { S.aj.push({ k: "note", id: nouvelId("n"), c, t, n: N.note.trim() }); N.ok = 1; garder(); fermer(); return dire(`Note rangée dans ${c}`, av); }
    if (PONT.synchro().k === "demo") return dire("Exemple : rien n’est enregistré");
    b.disabled = true; try { await PONT_CAL.noteFichier(N.note.trim(), t); N.ok = 1; fermer(); dire("Note rangée dans Documents, dossier notes"); } catch { b.disabled = false; dire("Pas de connexion. Ta note reste ici, réessaie plus tard."); }
  }
});
Object.assign(CH, {
  ajD: i => { if (i.value) { N.f.d = i.value; relire(); } }, ajH: i => { N.f.h1 = lireH(i.value); relire(); }, ajDu: i => { N.f.du = +i.value; relire(); }, ajC: i => { N.f.c = i.value; relire(); },
  ajP: i => { N.f.rep = repDe(i.value); if (!N.f.rep) N.f.fin = null; relire(); }, ajJ: i => { N.f.fin = i.value && i.value >= N.o.d ? i.value : null; relire(); },
  noteOu: i => { N.ou = i.value; $("#note-ou").textContent = i.value; }, relance: i => { N.rel = i.value; $("#rel-t").textContent = i.selectedOptions[0].textContent; }, pdf: i => { const f = i.files?.[0]; if (f) { ouvrirPdf(f); i.value = ""; } }
});

racine.addEventListener("input", e => { const k = { "note-t": "note", "contact-t": "nom" }[e.target.id]; if (!k || !N) return; N[k] = e.target.value; retenir(); }); // la note écrite sur la fiche d'un contact n'en fait pas partie

/* ---------- mes créneaux libres ---------- */
let Z = null;
const dessineDispos = () => {
  const J5 = []; for (let i = 0; i < 7; i++) { const d = plus(Z.lun, i), w = J(d).getDay(); if ((d > AUJ || (d === AUJ && mn() <= 1080)) && w && w < 6 && !FERIE[d]) J5.push([d, libres(d)]); }
  const M = { fr: J5, en: J5 }, pris = []; J5.forEach(([d, L]) => L.forEach(([a, b]) => { if (Z.s.has(d + a)) pris.push([d, a, b]); }));
  const h = m => m % 60 ? `${Math.floor(m / 60)}h${pad(m % 60)}` : `${m / 60}h`, he = m => `${(Math.floor(m / 60) + 11) % 12 + 1}${m % 60 ? ":" + pad(m % 60) : ""} ${m < 720 ? "am" : "pm"}`;
  const joint = (A, ou) => A.length < 2 ? A.join("") : A.slice(0, -1).join(", ") + ou + A.at(-1), par = [...new Set(pris.map(p => p[0]))];
  const EN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], EM = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  Z.m = !pris.length ? "" : Z.l === "fr" ? `Bonjour,\nje suis disponible ${joint(par.map(d => `${long(d)} ${joint(pris.filter(p => p[0] === d).map(p => `de ${h(p[1])} à ${h(p[2])}`), " ou ")}`), ", ou ")}. Dites-moi ce qui vous arrange.` : `Hello,\nI am available on ${joint(par.map(d => `${EN[J(d).getDay()]} ${EM[J(d).getMonth()]} ${J(d).getDate()}, ${joint(pris.filter(p => p[0] === d).map(p => `${he(p[1])} to ${he(p[2])}`), " or ")}`), ", or ")}. Please let me know what suits you best.`;
  const y = $(".f-corps", F)?.scrollTop || 0;
  feuille(`<div class="f-tete"><h2 class="h2">Mes créneaux libres</h2><button type="button" class="ic" data-a="fermer" aria-label="Fermer">${P("croix")}</button></div><div class="f-corps"><p class="muet" style="padding:0">Touche ceux que tu veux proposer, entre 9 h et 19 h.</p>
  ${J5.map(([d, L]) => `<p class="etiq">${maj1(long(d))}</p><div class="pastilles" style="margin:4px 0">${L.length ? L.map(([a, b]) => `<button type="button" class="pa" data-a="dispo" data-k="${d + a}" aria-pressed="${Z.s.has(d + a)}">${hm(a)} – ${hm(b)}</button>`).join("") : '<span class="muet">Complet</span>'}</div>`).join("") || '<p class="muet">Cette semaine est passée.</p>'}
  ${Z.m ? `<div class="choix" role="group" aria-label="Langue"><button type="button" data-a="dispoL" data-k="fr" aria-pressed="${Z.l === "fr"}">Français</button><button type="button" data-a="dispoL" data-k="en" aria-pressed="${Z.l === "en"}">Anglais</button></div><div class="msg">${esc(Z.m)}</div>` : ""}
  <button type="button" class="gros" data-a="dispoOk" style="margin-top:14px" ${Z.m ? "" : "disabled"}>${Z.m ? "Copier le message" : "Choisis au moins un créneau"}</button></div>`, { nom: "Mes créneaux libres" });
  $(".f-corps", F).scrollTop = y;
};
Object.assign(ACT, {
  dispos: b => { let l = b.dataset.d || plus(C.d, -((J(C.d).getDay() + 6) % 7)); if (plus(l, 4) < AUJ) l = plus(AUJ, -((J(AUJ).getDay() + 6) % 7)); Z = { lun: l, s: new Set(), l: "fr" }; dessineDispos(); },
  dispo: b => { const k = b.dataset.k; Z.s.has(k) ? Z.s.delete(k) : Z.s.add(k); dessineDispos(); },
  dispoL: b => { Z.l = b.dataset.k; dessineDispos(); }, dispoOk: () => copier(Z.m, "Message copié, prêt à coller")
});

/* ---------- caler des révisions avant un examen ---------- */
let R = null;
const dessineRev = () => {
  feuille(`<div class="f-tete"><h2 class="h2">Caler mes révisions</h2><button type="button" class="ic" data-a="fermer" aria-label="Fermer">${P("croix")}</button></div><div class="f-corps"><p class="muet" style="padding:0 0 8px">${esc(R.e.t)}, ${long(R.e.d)}. ${pl(R.L.length, "séance")} de 1\u00a0h\u00a030 dans tes trous libres.</p>
  ${R.L.map((x, i) => `<div class="l"><label class="case"><input type="checkbox" switch data-a="revOui" data-i="${i}" ${x.oui ? "checked" : ""} aria-label="${long(x.d)} à ${hm(x.h)}"><i>${P("ok")}</i></label><span><b>${maj1(long(x.d))}</b><small>${hm(x.h)} – ${hm(x.h + 90)}</small></span></div>`).join("")}
  <button type="button" class="gros" data-a="revOk" style="margin-top:14px" ${R.L.some(x => x.oui) ? "" : "disabled"}>${R.L.some(x => x.oui) ? `Ajouter ${pl(R.L.filter(x => x.oui).length, "séance")}` : "Choisis au moins une séance"}</button></div>`, { nom: "Caler mes révisions" });
};
Object.assign(ACT, {
  reviser: () => { const e = ev(V.id), n = ecart(AUJ, V.d), L = []; let dern = -9; const pas = Math.max(2, Math.floor(n / 6)); for (let i = Math.max(1, n - pas * 5); i < n && L.length < 5; i++) { const d = plus(AUJ, i), w = J(d).getDay(); if (i - dern < pas || w === 0 || FERIE[d] || FERIE[plus(d, 1)]) continue; const t = libres(d, 600, 1140, 90)[0]; if (t) { L.push({ d, h: Math.max(t[0], t[1] >= 930 && t[0] <= 840 ? 840 : t[0]), oui: 1 }); dern = i; } } R = { e: { ...e, d: V.d }, L }; dessineRev(); },
  revOui: b => { R.L[b.dataset.i].oui = b.checked; setTimeout(dessineRev, 160); },
  revOk: () => { const av = photo(), L = R.L.filter(x => x.oui); L.forEach(x => S.ev.push({ id: nouvelId("e"), t: "Révisions " + R.e.t.replace(/^Examen\s*:?\s*/, ""), d: x.d, h1: x.h, h2: x.h + 90, c: ["Révisions", "Cours"].find(c => c in CATS) || R.e.c, l: "", n: "", r: 30 })); fermer(); maj(); dire(`${pl(L.length, "séance ajoutée", "séances ajoutées")}`, av); }
});

/* ---------- autres actions du calendrier, recherche ---------- */
const aSonner = () => S.ev.filter(e => !e.lie && (e.rep ? !e.fin || e.fin >= AUJ : (e.au || e.d) >= AUJ) && (e.ag === 2 || (rapDe(e) != null && e.ag !== 1)));
const menuCal = () => feuille(`<div class="f-tete"><h2 class="h2">Calendrier</h2><button type="button" class="ic" data-a="fermer" aria-label="Fermer">${P("croix")}</button></div><div class="f-corps">
  <button type="button" class="l" data-a="dispos">${P("cal")}<span><b>Proposer mes créneaux libres</b><small>Un message prêt à coller, en français ou en anglais</small></span></button>
  <button type="button" class="l" data-a="toutAgenda">${P("cloche")}<span><b>Faire sonner mes rendez-vous</b><small>${(n => n ? `${pl(n, "événement")} à envoyer à l’agenda de l’iPhone` : S.ev.some(e => !e.lie && e.d >= AUJ && rapDe(e) != null) ? "Tout est dans l’agenda de l’iPhone" : "Aucun rappel à venir")(aSonner().length)}</small></span></button>
  <button type="button" class="l" data-a="exportCal">${P("envoi")}<span><b>Envoyer tout le calendrier</b><small>Un fichier .ics, pour une autre app d’agenda</small></span></button>
  <button type="button" class="l" data-a="ancienCal">${P("crayon")}<span><b>Catégories et import</b><small>Créer une catégorie, importer un emploi du temps</small></span></button>
  <p class="etiq">Jour et semaine</p><div class="choix" style="margin-top:4px" role="group" aria-label="Affichage">${[["blocs", "En blocs"], ["liste", "En liste"]].map(([k, n]) => `<button type="button" data-a="affCal" data-k="${k}" aria-pressed="${S.sem === k}">${n}</button>`).join("")}</div>
  <p class="etiq">Afficher</p><div class="pastilles" style="margin-top:4px">${Object.keys(CATS).map(c => `<button type="button" class="pa" style="${coul(c)}" data-a="masquer" data-k="${esc(c)}" aria-pressed="${!S.masq.includes(c)}"><i></i>${esc(c)}</button>`).join("")}</div></div>`, { nom: "Calendrier" });
let Q = "cal", RV = null;
const resultats = q => {
  const dq = dateQ(q), m = sans(dq ? dq.r : q).split(/\s+/).filter(Boolean); if (!m.length && !dq) return `<p class="muet">${Q === "cal" ? "Un titre, un lieu, une note." : "Un rendez-vous, une personne, un brief, une valeur, une offre."}</p>`;
  const ok = (...t) => { const s = sans(t.join(" ")); return m.every(x => mot(s, x)); }, bloc = (n, L) => L.length ? `<p class="etiq">${n}</p>${L.join("")}` : "";
  const brut = dq && /\d\/\d/.test(q) ? sans(q).split(/\s+/).filter(Boolean) : null; // « bloc 1/2 » peut être un titre, pas une date
  const A = []; for (let i = 0; i < NJ; i++) { const d = jourN(i), j = !dq || leJour(dq, d); if (!j && !brut) continue; occ(d, 1).forEach(e => (!e.au || e.d === d) && ((j && ok(e.t, e.l || "", lieu(e) || "", noteDe(e, d) || "", e.b?.[d] || "", e.c, long(d))) || (brut && brut.every(x => sans([e.t, e.l || "", noteDe(e, d) || ""].join(" ")).includes(x)))) && A.push([d, e])); }
  const lg = ([d, e]) => `<button type="button" class="l" data-a="trouve" data-id="${esc(e.id)}" data-d="${d}"><span><b>${esc(e.t)}</b><small>${maj1(long(d))}${e.h1 != null ? ", " + hm(e.h1) : ""}</small></span></button>`;
  const suite = (n, L, k) => { const tout = RV === q || L.length <= k || new Set(L.map(x => x[0])).size < 3; return bloc(L.length > k ? `${n}, ${L.length}` : n, [...(tout ? L : L.slice(0, k)).map(lg), ...(tout ? [] : [`<button type="button" class="lien plein" data-a="voirR">Voir les ${L.length}${P("droite")}</button>`])]); }; // rien n’est coupé en silence
  let h = suite("À venir", A.filter(x => x[0] >= AUJ), 8);
  if (Q === "tout") h += (() => { // cinq de chaque, et la liste entière d'un geste
    const part = (n, k, A, un, s = "s") => bloc(pl(A.length, n, n + s), [...A.slice(0, 5).map(un), ...(A.length > 5 ? [`<button type="button" class="lien plein" data-a="voirT" data-k="${k}" data-q="${esc(q)}">Voir les ${nbf(A.length)}${P("droite")}</button>`] : [])]), { A, c } = dq ? { A: [] } : trouveArt(q);
    return part("contact", "contacts", filtreC({ q, s: "", e: "", v: "" }), ligneC) + part("offre", "offres", parImp(filtreO({ v: "voir", q })), ligneO) + part("valeur", "marche", motsEntiers(q, chercheV(q)), v => ligneVal(v)) + part("article", "briefs", A, a => ligneArt(a, c, q)) + part("document", "documents", chercheD(q), d => ligneD(d, 1)) + part("site", "sites", chercheS(q), ligneS) + ecransR(q, bloc);
  })();
  h += suite("Passés", A.filter(x => x[0] < AUJ).sort((a, b) => a[0] < b[0] ? 1 : a[0] > b[0] ? -1 : 0), 5); return h || `<p class="muet">Rien pour « ${esc(q)} ».</p>`;
};
Object.assign(ACT, {
  voirR: b => { const la = b === racine.activeElement, a = b.previousElementSibling.dataset; RV = $("#rech").value; $("#trouves").innerHTML = resultats(RV); if (la) $$("#trouves [data-a=trouve]").find(x => x.dataset.id === a.id && x.dataset.d === a.d)?.nextElementSibling?.focus(); }, calPlus: menuCal, affCal: b => { S.sem = b.dataset.k; S.jour = S.sem === "liste" ? "fil" : "grille"; $$("#jours > div").forEach(x => delete x.dataset.vu); fermer(); maj(); },
  masquer: b => { oublier(); const k = b.dataset.k, i = S.masq.indexOf(k); i < 0 ? S.masq.push(k) : S.masq.splice(i, 1); b.setAttribute("aria-pressed", i >= 0); maj(); },
  toutAgenda: async () => { const L = aSonner(); if (!L.length) return dire("Rien à envoyer"); if (await versTel(L, "rappels-hub.ics") && $("[data-a=toutAgenda]", F)) menuCal(); },
  exportCal: async () => { const X = evenementsLies().filter(e => e.date >= AUJ); await versTel(S.ev.filter(e => !e.lie && (e.rep || (e.au || e.d) >= AUJ)), "calendrier-hub.ics", X); },
  ancienCal: () => { fermer(); const p = pageAncienne("calendrier"), f = p.parti; p.parti = () => { f(); NEUF.enAttente = true; }; }, // au retour, ce qui a changé là-bas se voit ici
  chercher: b => { Q = b.dataset.k || "tout"; feuille(`<div class="f-tete"><div class="cher" style="margin:0">${P("loupe")}<input id="rech" data-i="rech" type="text" autocorrect="off" spellcheck="false" enterkeyhint="search" placeholder="${Q === "cal" ? "Chercher un rendez-vous" : "Chercher partout"}" aria-label="Chercher" autocomplete="off"></div><button type="button" class="ok" data-a="fermer">Fermer</button></div><div class="f-corps" id="trouves">${resultats("")}</div>`, { haute: 1, nom: "Chercher" }); REFAIRE = () => { $("#trouves").innerHTML = resultats($("#rech").value); }; $("#rech").focus({ preventScroll: true }); },
  trouve: b => { const { id, d } = b.dataset; fermer(); while (PAGES.length) retour(); if (ong !== "cal") aller("cal"); else { place = "cal"; barre(); } if (C.vue === "semaine") vueCal("jour"); allerJour(d); V = { id, d, p: "une" }; setTimeout(ouvrirEv, 380); }
});
