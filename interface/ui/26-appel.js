/* ---------- avant un appel : tout ce qu'il faut savoir sur quelqu'un, à relire en deux minutes ---------- */
/* Quels contacts un évènement cite-t-il ? Son nom complet dans le titre ou les notes, ou son nom de famille s'il est seul à le
   porter dans ton réseau. Un nom de famille compte avec sa majuscule, et jamais derrière le prénom de quelqu'un d'autre. */
const DEVANT = /^(m|mr|mme|mrs|ms|dr|pr|call|appel|appeler|visio|cafe|coffee|dejeuner|lunch|diner|verre|entretien|interview|rdv|rendez-vous|point|echange|meeting|avec|with|et|and|chez|phone|zoom|teams|meet)$/;
const sansA = s => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, ""), motsN = s => ` ${sans(s).replace(/[^\p{L}\p{N}]+/gu, " ").trim()} `;
let NOMS_C = null; const CITES = new Map();
function nomsC() {
  if (NOMS_C?.v === VERSION_C) return NOMS_C; CITES.clear(); const F = new Map(); for (const c of TOUSC) { const f = motsN(c.fa); if (f.trim().length > 2) F.set(f, [...(F.get(f) || []), c]); }
  return NOMS_C = { v: VERSION_C, plein: TOUSC.map(c => [motsN(nomC(c.n)), c]).filter(x => x[0].trim().includes(" ")), seuls: [...F].filter(x => x[1].length === 1).map(([f, [c]]) => [f, c]) };
}
function contactsEv(e, d) {
  const N = nomsC(), brut = `${e.t}\n${noteDe(e, d) || ""}`, k = e.id + "|" + e.c + "|" + brut; if (CITES.has(k)) return CITES.get(k);
  const s = motsN(brut), t = sansA(brut), L = N.plein.filter(x => s.includes(x[0])).map(x => x[1]);
  for (const [f, c] of N.seuls) {
    if (!s.includes(f) || L.includes(c)) continue; const nom = sansA(c.fa);
    for (const m of t.matchAll(RegExp(`${AV}(?:${echapper(nom)}|${echapper(nom.toUpperCase())})${AP}`, "gu"))) {
      const av = t.slice(0, m.index), mot = av.match(/([\p{L}'’-]+)[ .]*$/u)?.[1] || "", seul = /(^|[\n.!?:;,(/–-])\s*$/.test(av); // au début d'une phrase, la majuscule ne prouve rien
      if (seul ? ["Networking", "Entretien"].includes(e.c) || /[,:(/–-]\s*$/.test(av) : !/^\p{Lu}/u.test(mot) || DEVANT.test(mot.toLowerCase()) || sans(mot) === sans(c.pr).split(/\s/)[0] || (mot.length === 1 && sans(mot) === sans(c.pr)[0])) { L.push(c); break; }
    }
  }
  const ou = c => s.indexOf(motsN(c.fa)); L.sort((a, b) => ou(a) - ou(b)); CITES.set(k, L); return L; // dans l'ordre où ils sont cités
}
const rappelR = e => !!e.rc || String(e.id).startsWith("relance-") || /^relancer?\b/i.test(e.t); // un rappel de relance n'est pas un rendez-vous
const finiE = (e, d) => d < AUJ || (d === AUJ && e.h2 != null && e.h2 <= mn());
/* le prochain rendez-vous avec quelqu'un, dans les deux mois : [évènement, jour] */
function prochainRdv(c) { for (let i = 0; i < 60; i++) { const d = plus(AUJ, i), e = occ(d, 1).find(e => !rappelR(e) && !finiE(e, d) && contactsEv(e, d).includes(c)); if (e) return [e, d]; } return null; }
function quandR([e, d]) { const n = ecart(AUJ, d); return `${n === 0 ? "Aujourd’hui" : n === 1 ? "Demain" : maj1(court(d))}${e.h1 != null ? `, ${hm(e.h1)}` : ""}`; }
/* dans la feuille d'un évènement (05-calendrier.js) : les personnes qu'il cite */
function appelEv(e, d) {
  if (rappelR(e)) return ""; const L = contactsEv(e, d); return !L.length ? "" : `<div class="ap-ev">${L.slice(0, 4).map(c => finiE(e, d) ? ligneC(c) : `<button type="button" class="l lc" data-a="appel" data-k="${esc(c.id)}" data-e="${esc(e.id)}" data-d="${d}">${tuile(c)}<span><b>Préparer l’appel</b><small>${esc([nomC(c.n), c.e].filter(Boolean).join(", "))}</small></span>${chev}</button>`).join("")}</div>`;
}
/* sur l'Accueil (07-accueil.js) : le rendez-vous des deux prochaines heures, ou le prochain de la journée. L : ceux d'aujourd'hui, m : l'heure */
function appelAccueil(L, m) {
  const R = L.filter(e => e.h2 > m && !rappelR(e)), e = R.find((e, i) => (!i || e.h1 - m <= 120) && contactsEv(e, AUJ).length); if (!e) return ""; const c = contactsEv(e, AUJ)[0];
  return `<button type="button" class="gros clair ap-acc" data-a="appel" data-k="${esc(c.id)}" data-e="${esc(e.id)}" data-d="${AUJ}">Préparer l’appel, ${esc(nomC(c.n))}</button>`;
}
/* la page */
const visioOk = e => e && ouLien(e) ? lienOk(urlSure(e.l)) : "";
function corpsAppel(c, rdv) {
  const X = c.x, s = stC(c), li = s === "LinkedIn", E = echanges(c), der = derE(c), no = [c.no, c.an].filter(Boolean).join("\n"), suite = li ? "" : suiteC(c), v = c.sk && VAL.find(v => v.sk === c.sk), autour = lignesChez(c.sk, c), art = dansBriefs(c.e, 4), e = rdv?.[0], d = rdv?.[1], ou1 = [c.v, X.lg === "EN" ? "en anglais" : X.lg === "FR" ? "en français" : "", X.rg === "Tu" ? "on se tutoie" : X.rg === "Vous" ? "on se vouvoie" : ""].filter(Boolean).join(", "), reg = (n, t) => t ? `<div class="reg haut"><span>${n}</span><b>${t}</b></div>` : "";
  const tot = e && (d === AUJ && e.h1 != null && e.h1 <= mn() && e.h2 > mn() ? "En ce moment" : (e.h1 != null && dans(d, e.h1)) || ""), bloc = (k, t, h) => h ? `<section class="r-s ap-${k}"><h2 class="h2">${t}</h2>${h}</section>` : "";
  const ou = `${reg("Statut", li || s === "À contacter" ? "" : esc(s))}${reg("Échange", der ? `${maj1(ilya(der))}, le ${jm(der)}` : "")}${reg("Ensuite", suite)}${E.length ? `<ol class="filc">${E.slice(0, 4).map(([d, t, y]) => `<li><time>${jm(d)}</time><span>${y ? `<small>${esc(y)}</small>` : ""}${esc(t)}</span></li>`).join("")}</ol>` : ""}${no ? `<p class="etiq">Tes notes</p><p class="notes">${esc(no)}</p>` : ""}`;
  const parcours = `${(X.pa || []).length ? listeP(X.pa) : ""}${reg("École", esc((X.ec || []).join(", ")))}${reg("Titres", esc((X.ce || []).join(", ")))}`;
  return `<header class="bleu ap-h">${e ? `<button type="button" class="ap-q" data-a="ev" data-id="${esc(e.id)}" data-d="${d}"><b class="large">${tot || quandR(rdv)}</b><span>${esc([tot ? quandR(rdv) : "", lieu(e)].filter(Boolean).join(", ") || e.t)}</span></button>` : ""}<h1 class="large">${esc(nomC(c.n))}</h1><p>${esc([c.p, c.e].filter(Boolean).join(", ") || "Poste non renseigné")}</p>${ou1 ? `<p class="ap-l">${esc(maj1(ou1))}</p>` : ""}</header>
  <div class="ap-g"><div>${bloc("ou", "Où vous en êtes", ou)}${bloc("pa", "Son parcours", parcours)}</div><div><section class="r-s ap-qu"><div class="tete2"><h2 class="h2" id="ap-qt">Tes questions</h2><small class="muet" id="ap-et" role="status"></small></div><textarea class="boite" id="ap-n" rows="4" placeholder="Ce que tu veux lui demander" aria-labelledby="ap-qt">${brutV(S.resPrep[c.id] || "")}</textarea></section>${bloc("so", esc(maisonC(c) || c.e || "Sa société"), `${v ? ligneVal(v, "1 jour", "En Bourse") : ""}${art}${autour}`)}</div></div>`;
}
function piedAppel(c, rdv) {
  const e = rdv?.[0], s = stC(c), vi = visioOk(e), tel = lienTel(c.x.tel), li = lienOk(c.k), B = [], passe = !e || (rdv[1] === AUJ && (e.h1 == null || e.h1 <= mn())); // « Call fait » attend que l'heure du rendez-vous soit venue
  if (vi) B.push(`<a class="gros" href="${esc(vi)}" target="_blank" rel="noopener noreferrer">${ICO_R.visio}Rejoindre</a>`); if (tel) B.push(`<a class="gros ${B.length ? "vide" : ""}" href="${esc(tel)}">${ICO_R.tel}Appeler</a>`);
  if (passe && !["Call fait", "Remercié"].includes(s)) B.push(`<button type="button" class="gros ${e && !B.length ? "" : "vide"}" data-a="appelFait">Call fait</button>`); if (li && B.length < 2) B.push(`<a class="gros vide" href="${esc(li)}" data-a="lienH" target="_blank" rel="noopener noreferrer">LinkedIn</a>`);
  return B.join("");
}
const pageAppel = (id, idE, dE) => {
  if (!CK.has(id)) return; const p = pousser(nomRetour(), `<div class="defile ap-c"></div><div class="ap-b"></div>`, "", "Préparer l’appel"); p.classList.add("plein", "appel"); let tn = 0, ts = 0;
  const etatN = () => { const z = $("#ap-et", p), s = PONT.synchro(); clearTimeout(ts); if (!z) return; z.textContent = s.t; if (s.k === "envoi") ts = setTimeout(etatN, 900); };
  const noter = () => { clearTimeout(tn); const z = $("#ap-n", p), t = z?.value ?? ""; if (!z || t === (S.resPrep[ID()] || "")) return; oublier(); if (t.trim()) S.resPrep[ID()] = t; else delete S.resPrep[ID()]; garder(); etatN(); };
  const ID = () => { if (!CK.has(id)) id = [...NEUFS_C.values()].find(c => c.de === id && CK.has(c.id))?.id || NEUFS_C.get(id)?.de || id; return id; }; // suivre une relation LinkedIn lui donne un nouvel identifiant, annuler le lui retire
  p.redessine = () => {
    noter(); const c = CK.get(ID()); if (!c) return void setTimeout(() => PAGES.at(-1) === p && retour()); const e = idE && ev(idE), rdv = e && occ(dE, 1).includes(e) ? [e, dE] : prochainRdv(c), z = $(".ap-c", p), y = z.scrollTop;
    z.innerHTML = corpsAppel(c, rdv); $(".ap-b", p).innerHTML = piedAppel(c, rdv); const n = $("#ap-n", p); haut(n); n.addEventListener("input", () => { haut(n); clearTimeout(tn); tn = setTimeout(noter, 900); }); n.addEventListener("blur", noter); z.scrollTop = y; marquer();
  };
  p.parti = () => { noter(); clearTimeout(ts); }; p.qui = ID; p.redessine();
};
Object.assign(ACT, {
  appel: b => { const { k, e, d } = b.dataset; if (PAGES.at(-1)?.qui?.() === k) return fermer(); fermer(); pageAppel(k, e, d); },
  appelFait: () => { const av = photo(), id = suivre(PAGES.at(-1).qui()); changerStatut(id, "Call fait"); redessine(); C.peint.clear(); ACT.noteC({ dataset: { k: id } }); dire("Statut : Call fait", av); }
});
