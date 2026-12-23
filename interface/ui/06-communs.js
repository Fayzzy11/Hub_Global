/* ---------- petits outils des écrans ---------- */
const chev = P("droite").replace('"p"', '"p chev"');
const tri = x => `<svg class="tri" viewBox="0 0 10 10" aria-hidden="true"><path d="${x >= 0 ? "M5 .5 9.7 9H.3z" : "M5 9.5.3 1h9.4z"}"/></svg>`;
const pct = x => { const r = Math.round(Math.abs(x) * 100) / 100; return `${!r ? "" : x > 0 ? "+" : "−"}${prixf(r)} %`; };
const pbT = q => { const n = Math.round(Math.abs(q)); return `${n ? q > 0 ? "+" : "−" : ""}${n} pb`; };
const varT = (v, per) => v.v[per] == null ? "n.d." : v.pb ? pbT(v.pb[per]) : pct(v.v[per]); // un taux se compte en points de base ; un historique trop court ne donne pas de variation
const cls = x => x == null ? "" : x >= 0 ? "plus-v" : "moins-v";
const ilya = d => { const n = ecart(d, AUJ); return n <= 0 ? "aujourd’hui" : n === 1 ? "hier" : n < 14 ? `il y a ${n} jours` : n < 60 ? `il y a ${Math.round(n / 7)} semaines` : `il y a ${Math.round(n / 30)} mois`; };
const jm = d => `${num(d)} ${MC[J(d).getMonth()]}${d.slice(0, 4) !== AUJ.slice(0, 4) && Math.abs(ecart(d, AUJ)) > 90 ? " " + d.slice(0, 4) : ""}`; // loin d’aujourd’hui, l’année se dit
const lienOk = u => /^https:\/\//.test(u || "") ? u : "";
const fTete = (t, plus = "") => `<div class="f-tete"><h2 class="h2">${esc(t)}</h2>${plus}<button type="button" class="ic" data-a="fermer" aria-label="Fermer">${P("croix")}</button></div>`;
const parK = (L, k = "k") => new Map(L.map(x => [String(x[k]), x]));
const VK = parK(VAL), OK_ = parK(OFFRES, "id"), CK = new Map([...CONTACTS, ...RELATIONS].map(c => [c.id, c]));
const vieux = v => v.dt < DERNIER ? `au ${jm(v.dt)}` : ""; // un cours qui n'est pas du dernier jour le dit
const depuis = (v, per = "1 jour") => per === "1 jour" && v.de ? `depuis ${JOURS[J(v.de).getDay()]} ${num(v.de)}` : ""; // une clôture manque : on dit d’où part la variation
const jourDe = d => { const n = ecart(d, AUJ); return n <= 0 ? "" : n === 1 ? "hier" : n < 7 ? JOURS[J(d).getDay()] : jm(d); };
const oublier = () => { dire.avant = null; $("#toast").classList.remove("la"); }; // on n'annule que la dernière chose faite
const quandM = s => !/^\d{4}-\d\d-\d\d/.test(s) ? esc(s) : `${ecart(s.slice(0, 10), AUJ) === 0 ? "Aujourd’hui" : ecart(s.slice(0, 10), AUJ) === 1 ? "Hier" : maj1(court(s.slice(0, 10)))}${s.length > 10 ? ", " + esc(s.slice(11)) : ""}`;
