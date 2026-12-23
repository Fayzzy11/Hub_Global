/* ---------- réseau : tes actions du jour ---------- */
const faite = a => !!S.act[a.k];
const quandA = a => a.ei < AUJ ? `<span class="urgent">En retard de ${pl(ecart(a.ei, AUJ), "jour")}</span>` : a.ei === AUJ ? "Aujourd’hui" : maj1(court(a.ei));
const quandF = a => faite(a) ? "Fait" : quandA(a);
const ligneAct = a => `<div class="l act ${faite(a) ? "fait" : ""}"><label class="case"><input type="checkbox" switch data-a="actFaite" data-k="${esc(a.k)}" ${faite(a) ? "checked" : ""} aria-label="${esc(a.t)}, fait"><i>${P("ok")}</i></label><button type="button" data-a="action" data-k="${esc(a.k)}"><b>${esc(a.t)}</b><small>${quandF(a)}${a.m.length && !faite(a) ? `, ${pl(a.m.length, "message prêt", "messages prêts")}` : ""}</small></button></div>`;
const contactDe = t => { const n = sans(t.split(" · ")[0]).trim(); return CONTACTS.find(c => sans(c.n) === n) || CONTACTS.find(c => sans(c.n).includes(n) && n.length > 5); };
const AQUI = new Map(); const quiA = a => { if (!AQUI.has(a.k)) AQUI.set(a.k, new Set(a.q.map(contactDe))); return AQUI.get(a.k); };
const suiviFait = c => (S.stc[c.id] && STATUTS.indexOf(S.stc[c.id]) > STATUTS.indexOf(c.s)) || ACTIONS.some(a => faite(a) && quiA(a).has(c)); // coché, ou statut avancé : ce que le suivi demandait est fait
const messageDe = c => { if (suiviFait(c)) return ""; for (const a of ACTIONS) for (const m of a.m) if (contactDe(m[0]) === c) return m[1]; return ""; };

/* ---------- offres ---------- */
const stO = o => S.of[o.id] ?? o.st ?? "";
const NEUVES = OFFRES.filter(o => o.d === JOUR_BOT);
const neuve = o => o.d === JOUR_BOT && !stO(o);
const societe = o => o.s || "Société non précisée";
const amis = o => { const n = chezS(o.sk).length; return n ? `<em>${pl(n, "contact")}</em>` : ""; };
const marqueO = o => { const s = stO(o); return s === "candidate" ? '<i class="tag">Candidaté</i>' : s === "garde" ? '<i class="tag">Gardée</i>' : neuve(o) ? '<i class="neuf" role="img" aria-label="Nouvelle"></i>' : ""; };

/* ---------- accueil ---------- */
const carreJ = (e, d) => { const n = ecart(AUJ, d); return `<span class="cj" style="${coul(e.c)}">${n ? `<b class="large">${n}</b>j` : "auj."}</span>`; };
const suivants = n => { const L = []; for (let i = 0; i < 69 && L.length < n; i++) { const d = plus(AUJ, i); for (const e of aFaire(d)) if (!L.some(x => x[0].t === e.t) && e.c !== "Pause" && (i || e.h1 == null || e.h2 > mn()) && L.length < n) L.push([e, d]); } return L; };
const aVenir = (n = 4) => { const X = suivants(n); return X.length ? `<section class="bloc s-venir"><h2>À venir</h2>${X.map(([e, d]) => `<div class="l lj">${carreJ(e, d)}<button type="button" data-a="ev" data-id="${esc(e.id)}" data-d="${d}"><b>${esc(e.t)}</b><small>${maj1(court(d))}${e.h1 != null ? ", " + hm(e.h1) : ""}</small></button></div>`).join("")}</section>` : ""; };
const petitMarche = () => blocsM();
const exempleA = () => exemple() ? `<button type="button" class="l invite" data-a="connecter"><span><b>Connecter mon dépôt</b><small>Tu regardes un exemple, rien n’est enregistré</small></span>${chev}</button>` : "";
const rienA = () => { // une échéance sans heure, ou un événement caché, ne doit pas passer pour « rien »
  const D = [AUJ, plus(AUJ, 1)], L = D.flatMap(d => aFaire(d).filter(e => d > AUJ || e.h1 == null || e.h2 > mn()).map(e => `${d === AUJ ? "Aujourd’hui" : "Demain"} : ${esc(e.t)}.`)), n = bCaches(D);
  return `<section class="bloc rien-a"><h2>${L.length ? "Aucune heure prise" : n ? "Rien d’affiché" : "Rien de prévu"}</h2>${L.length || !n ? `<p class="muet">${L.join("<br>") || "Ni aujourd’hui, ni demain."}</p>` : ""}${n ? `<p>${n}</p>` : ""}<button type="button" class="gros vide" data-a="plus">${P("plus")}Ajouter</button></section>`;
};
const petitReseau = (sauf = 0) => { const A = ACTIONS.filter(a => !faite(a)).slice(sauf); return A.length ? `<section class="bloc s-res"><div class="tete2"><h2>${sauf ? "Ensuite" : R0.jourR && R0.jourR < AUJ ? `Réseau du ${jm(R0.jourR)}` : "Ton réseau aujourd’hui"}</h2><button type="button" class="lien" data-a="page" data-k="reseau">Réseau${P("droite")}</button></div>${A.map(ligneAct).join("")}</section>` : ""; };
const petitOffres = n => { const A = parImp(NEUVES.filter(o => !stO(o))).slice(0, n); return A.length ? `<section class="bloc s-off"><div class="tete2"><h2>${titreNeuves()}</h2><button type="button" class="lien" data-a="page" data-k="offres">Tout voir${P("droite")}</button></div>${A.map(ligneO).join("")}</section>` : ""; };
const bandeBrief = () => { const b = BRIEFS[0]; if (!b) return ""; const g = S.jns[b.id]; return `<button type="button" class="suite une-du" data-a="brief" data-k="${esc(b.id)}"><span class="vign">${couverture(b.id)}</span><span><span lang="en">${esc(b.t)}</span><small>${g?.p ? `Reprendre page ${g.p + 1}${b.d === AUJ ? "" : `, brief du ${jm(b.d)}`}` : `Ton brief du ${jm(b.d)}${b.m ? `, ${b.m} min` : ""}`}</small></span>${P("droite")}</button>`; };
RENDU.accueil = () => {
  const el = $("#v-accueil"), m = mn(), L = occ(AUJ, 1).filter(e => e.h1 != null && e.c !== "Pause"), reste = L.filter(e => e.h2 > m), cur = reste[0], tot = cur && cur.h1 - m <= 60 ? cur : null, dm = plus(AUJ, 1), D = occ(dm, 1).filter(e => e.h1 != null);
  const a = ACTIONS.find(a => !faite(a)), no = NEUVES.filter(o => !stO(o)).length, na = ACTIONS.filter(a => !faite(a)).length, px = [VK.get(S.fav[0]), ...VAL].find(v => v?.v["1 jour"] != null) || { k: "", n: "", v: { "1 jour": 0 }, dt: AUJ }, x = px.v["1 jour"];
  let h = `<header class="bleu"><div class="haut"><span>${maj1(long(AUJ))}</span></div>`;
  if (tot) h += `<h1 class="large">${esc(tot.t)}</h1><p class="gros-h large">${tot.h1 > m ? `Dans ${tot.h1 - m} min` : `Jusqu’à ${hm(tot.h2)}`}</p>`;
  else if (a) h += `<h1 class="large">${esc(a.t)}</h1>`;
  else if (cur) h += `<h1 class="large">${esc(cur.t)}</h1><p class="gros-h large">${dans(AUJ, cur.h1) || "Aujourd’hui"}, ${hm(cur.h1)}</p>`;
  else h += `<h1 class="large">${no ? `${pl(no, "offre")} à trier` : "Tout est à jour"}</h1>`;
  h += `<div class="chif"><button type="button" data-a="page" data-k="reseau"><small>Réseau</small><b>${na ? `${na} à faire` : "à jour"}</b></button><button type="button" data-a="page" data-k="offres"><small>Offres</small><b>${no ? pl(no, "nouvelle") : motOffres()}</b></button><button type="button" data-a="val" data-k="${esc(px.k)}" class="${x < 0 ? "bas" : ""}"><small>${esc(px.n)}${jourDe(px.dt) ? `, ${jourDe(px.dt)}` : ""}</small><b>${tri(x)}${px.pb ? varT(px, "1 jour") : (x > 0 ? "+" : "−") + prixf(Math.abs(x), 1) + " %"}</b></button></div>`;
  h += tot ? `<button type="button" class="gros" data-a="ev" data-id="${esc(tot.id)}" data-d="${AUJ}">${esc(lieu(tot) || "Voir le détail")}</button>` : a ? `<button type="button" class="gros" data-a="action" data-k="${esc(a.k)}">${a.m.length ? "Voir le message prêt" : "Voir quoi faire"}</button>` : no ? `<button type="button" class="gros" data-a="trierNeuves">Trier</button>` : `<button type="button" class="gros" data-a="versSem">Voir ma semaine</button>`;
  if (typeof appelAccueil === "function") h += appelAccueil(L, m); // la fiche à relire avant un appel (26-appel.js)
  h += bandeBrief() + "</header>";
  const B = [AUJ, plus(AUJ, -1)].flatMap(d => occ(d, 1).filter(e => ["Entretien", "Networking"].includes(e.c) && e.h1 != null && passee(e, d) && e.b?.[d] == null)); // aujourd’hui et hier : le soir, on n’a pas toujours le temps
  const bilan = B.length ? `<button type="button" class="l" style="background:var(--peche);width:100%;margin:14px 0 0;padding:10px 20px" data-a="bilan" data-id="${esc(B[0].id)}"><span><b>Comment ça s’est passé ?</b><small style="color:var(--encre2)">${esc(B[0].t)}</small></span>${chev}</button>` : "";
  const agenda = reste.length || D.length, saute = !tot && a ? 1 : 0;
  if (pc) h += agenda ? `<section class="s-jours">${planche([AUJ, dm], 0, { H: Math.max(.72, (innerHeight - 110) / 780), de: Math.min(480, ...[AUJ, dm].flatMap(d => occ(d)).filter(e => e.h1 != null).map(e => Math.floor(e.h1 / 60) * 60)) /* un rendez-vous de 7 h 30 ne se dessine pas à 8 h */ })}${caches([AUJ, dm]) ? `<div class="cach">${bCaches([AUJ, dm])}</div>` : ""}</section><div class="s-cote">${exempleA()}${bilan}${petitReseau(saute)}${petitOffres(4)}${aVenir()}${petitMarche()}</div>` : `<div class="s-jours">${exempleA()}${bilan}${petitReseau(saute) + petitOffres(6) || rienA()}</div><div class="s-cote">${aVenir()}${petitMarche()}</div>`;
  else {
    const jourP = reste.length ? AUJ : D.length ? dm : null, de = jourP === AUJ ? Math.floor(Math.min(m, reste[0].h1) / 60) * 60 : D[0] && Math.floor(D[0].h1 / 60) * 60;
    h += exempleA() + bilan + (jourP ? `<section class="s-jour"><div class="tete2" style="padding:22px 20px 0"><h2>${jourP === AUJ ? "Ta journée" : "Demain"}</h2><button type="button" class="lien" data-a="versSem">Semaine${P("droite")}</button></div>${planche([jourP], 1, { H: .66, de })}${caches([jourP]) ? `<div class="cach">${bCaches([jourP])}</div>` : ""}</section>` : "") + (petitReseau(saute) + petitOffres(3) + aVenir() || (jourP ? "" : rienA())) + petitMarche();
  }
  el.innerHTML = h; if (!px.k) $(".chif [data-a=val]", el).remove(); teinte(); marquer(); peindreEtat(); // sans aucun cours, pas de case vide
};
