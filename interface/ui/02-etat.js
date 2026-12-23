/* ---------- données (préparées par pont/) ---------- */
const AUJ = iso(new Date()), DEBUT = plus(AUJ, -((J(AUJ).getDay() + 6) % 7) - 7 * 26), SEMAINES = 80, NJ = SEMAINES * 7, MAJ = R0.maj, JOUR_BOT = MAJ.offres.slice(0, 10);
const CLE_C = { Cours: "cours", Entretien: "entretien", Networking: "reseau", Perso: "perso", "Échéance": "echeance", Examen: "examen", CFA: "cfa", Salle: "salle", Pause: "pause", WoW: "wow", "Événement": "autre" };
const CATS = Object.fromEntries(R0.cats.map(c => [c, CLE_C[c] || R0.catCoul?.[c] || "autre"])); // une catégorie ajoutée garde la couleur choisie (#rrggbb)
const encreSur = h => { const [r, v, b] = [1, 3, 5].map(i => { const x = parseInt(h.slice(i, i + 2), 16) / 255; return x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; }), l = .2126 * r + .7152 * v + .0722 * b; return 1.05 / (l + .05) >= (l + .05) / .0573 ? "#fff" : "#10142B"; }; // blanc ou bleu nuit, le plus lisible des deux
const coul = c => { const k = CATS[c] || "autre"; return k[0] === "#" ? `--c:${k};--ct:${encreSur(k)}` : `--c:var(--c-${k});--ct:var(--t-${k})`; };
const fort = e => ["Examen", "Échéance", "Entretien"].includes(e.c);
const FIN_CAL = plus(DEBUT, NJ - 1), FERIE = {}; // jours fériés en France : les fixes, et ceux qui suivent Pâques
for (let a = +DEBUT.slice(0, 4); a <= +FIN_CAL.slice(0, 4); a++) {
  const b = a % 19, c = Math.floor(a / 100), d = a % 100, h = (19 * b + c - (c >> 2) - Math.floor((8 * c + 13) / 25) + 15) % 30, l = (32 + 2 * (c % 4) + 2 * (d >> 2) - h - d % 4) % 7, m = Math.floor((b + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114; // calcul grégorien
  const P = `${a}-${pad(Math.floor(n / 31))}-${pad(n % 31 + 1)}`; for (const [k, t] of [[1, "Lundi de Pâques"], [39, "Ascension"], [50, "Lundi de Pentecôte"]]) FERIE[plus(P, k)] = t;
  for (const [j, t] of [["01-01", "Jour de l’an"], ["05-01", "Fête du Travail"], ["05-08", "Victoire 1945"], ["07-14", "Fête nationale"], ["08-15", "Assomption"], ["11-01", "Toussaint"], ["11-11", "Armistice"], ["12-25", "Noël"]]) FERIE[`${a}-${j}`] ??= t;
}
const nouvelId = p => PONT.id(p);
const E0 = R0.ev, VAL = R0.val, PERIODES = ["1 jour", "1 semaine", "1 mois", "1 an"], COURBES = R0.courbes, CARTES = R0.cartes, BRIEFS = R0.briefs, ACTIONS = R0.actions, NOUV = R0.nouv;
const motsR = s => sans(s).replace(/['’‘`.]/g, "").replace(/[-/]/g, " "); // « d’affaires », « J.P. Morgan » : la ponctuation ne compte pas
const personne = ([id, n, e, p, v, s, di, rl, pa, no, k, , , sk, x]) => ({ id, n, e, p, v, s, di, rl, pa, no, k, sk, x: x || {}, z: motsR([n, e, p, v].join(" ")) }), CONTACTS = R0.contacts.map(personne), RELATIONS = R0.linkedin.map(personne);
const OFFRES = R0.offres.map(o => ({ ...o, z: motsR([o.t, o.s, o.v, o.c, o.f].join(" ")) }));
const COURS = R0.cours.map(t => ({ t }));

/* ---------- état ---------- */
const neuf = () => ({ ev: JSON.parse(JSON.stringify(E0)), masq: [], jour: "grille", sem: "blocs", ouvre: "accueil", faits: [], fav: ["^FCHI", "^GSPC", "FR10Y-FR", "EURUSD=X", "BZ=F", "GC=F"], per: 0, pv: 2, taille: 18, bilan: [], act: {}, of: {}, fo: { t: "imp", v: "voir", c: "", m: "", l: "", q: "" }, jns: {}, lus: {}, mo: "resume", ms: { actions: "indices", taux: "courbe", matieres: "energie" }, zs: "Europe", ti: "CAC 40", carte: "cac40", pays: "FR", stc: {}, rl: {}, re: "jour", dm: {}, pa: "synthese", pm: 0, mm: 0, th: "auto", b4: "marche", rg: { am: 1, di: 1, v: 15, l: "fr" } });
/* S : ce que montre l’écran. garder() le confie au pont, qui compare avec l’état d’avant et enregistre ce qui a changé. */
let S = { ...neuf(), ...PONT.prefs(), ...(reprise?.S || {}), ...PONT.etat() };
const DEPART_S = PONT.depart(S), garder = () => PONT.garder(S, DEPART_S);
let t0 = Date.now();
const mn = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); };
