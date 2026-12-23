/* ---------- agenda ---------- */
const tombe = (e, d) => e.d === d || (d > e.d && ((e.au && d <= e.au) || (!!e.rep && (!e.fin || d <= e.fin) && (e.rep === "m" ? d.slice(8) === e.d.slice(8) : e.rep === "a" ? d.slice(5) === e.d.slice(5) : ecart(e.d, d) % 7 === 0)))); // rep : 1 chaque semaine, "m" chaque mois, "a" chaque année ; sans fin, elle continue
const occ = (d, tout) => S.ev.filter(e => (tout || !S.masq.includes(e.c)) && tombe(e, d) && !(e.sauf || []).includes(d))
  .sort((a, b) => (a.h1 ?? -1) - (b.h1 ?? -1) || (a.h2 ?? 0) - (b.h2 ?? 0));
const aFaire = d => occ(d).filter(e => !S.faits.includes(e.id + "|" + d));
const noteDe = (e, d) => e.nd?.[d] ?? e.n, lies = (e, des = "") => S.ev.filter(x => x.s === e.id && !x.rep && x.d >= des);
const famille = id => { const I = new Set([id]); for (let n = 0; n !== I.size;) { n = I.size; S.ev.forEach(e => I.has(e.s) && I.add(e.id)); } return S.ev.filter(e => I.has(e.id)); };
const ev = id => S.ev.find(e => e.id === id);
const seances = e => { const L = []; for (let d = e.d; d <= (e.fin || FIN_CAL); d = plus(d, e.rep === 1 ? 7 : 1)) if (tombe(e, d) && !(e.sauf || []).includes(d)) L.push(d); return L; };
const ouLien = e => /^https?:/.test(e.l || ""), ouAdresse = e => /^\d+\s.*\b(rue|avenue|av|boulevard|bd|place|quai)\b/i.test(e.l || "");
const lieu = e => ouLien(e) ? "Visio" : (e.l || "").replace(/^[A-ZÀ-Ý][\wÀ-ÿ-]* Room\s+/, "Salle ");
const libres = (d, a = 540, b = 1140, min = 45) => { // trous de la journée, entre a et b
  if (d === AUJ) a = Math.max(a, Math.ceil(mn() / 30) * 30);
  const L = []; let c = a;
  for (const e of occ(d, 1)) { if (e.h1 == null) continue; if (e.h1 - c >= min) L.push([c, Math.min(e.h1, b)]); c = Math.max(c, e.h2); if (c >= b) break; }
  if (b - c >= min) L.push([c, b]);
  return L.filter(([x, y]) => y - x >= min);
};
const phraseJour = d => {
  const L = occ(d).filter(e => e.h1 != null); if (!L.length) return "";
  const auj = d === AUJ, reste = auj ? L.filter(e => e.h2 > mn()) : L, fin = Math.max(...L.map(e => e.h2));
  if (auj && !reste.length) { const n = occ(d).filter(e => e.h1 == null && e.c === "Échéance" && !S.faits.includes(e.id + "|" + d)).length; return n ? `Plus de rendez-vous, encore ${pl(n, "échéance")}.` : caches([d]) ? "Plus rien d’affiché." : "Journée finie."; }
  if (d < AUJ) return pl(L.length, "rendez-vous", "rendez-vous");
  const h0 = L[0].h1, avant = h0 >= 720 && (!auj || h0 > mn());
  return `${pl(reste.length, "rendez-vous", "rendez-vous")}${auj && reste.length < L.length ? (reste.length > 1 ? " restants" : " restant") : ""}${caches([d]) ? "" : avant ? `, libre jusqu’à ${hm(h0)}` : fin < 1440 ? `, libre dès ${hm(fin)}` : ""}`;
};

/* ---------- comprendre une phrase ---------- */
const finDemain = (h1, h2) => h2 <= 360 || (h1 >= 1080 && h2 <= 720); // une fin plus tôt que le début : le lendemain, pour une soirée ou un train de nuit
const lire = (txt, base) => {
  let r = txt.replace(/\u00a0/g, " ");
  const o = { d: null, h1: null, h2: null, c: null, l: "", rep: 0, doute: null };
  const prend = (re, f) => { const m = r.match(re); if (m) { const q = f(m); if (q !== false) r = r.slice(0, m.index) + " " + r.slice(m.index + m[0].length); } return !!m; };
  prend(/https?:\/\/\S+/i, m => { o.l = m[0].replace(/[.,;)]+$/, ""); });
  const NJS = "lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche", D = "(?:^|[\\s,(])", F = "(?=$|[\\s,.;:!?)])";
  r = r.replace(/(^|[\s,(])(lun|mar|mer|jeu|ven|sam|dim)(\.?)(?=\s+(?:(?:matin|midi|soir|apr[eè]s-midi)(?:$|[\s,.])|(?:(?:à|a|vers|d[èe]s|de|entre)\s+)?\d{1,2}(?:er)?\s*(?:$|[h:/,]|\d{1,2}\s*[h:]|janv|f[ée]v|mars|avr|mai|juin|juil|ao[uû]t|sept|oct|nov|d[ée]c)))/gi, (m, a, j, p, i, t) => (i && !p && j !== j.toLowerCase()) || /\b(?:en|la)$/i.test(t.slice(0, i)) ? m : a + JOURS.find(x => x.startsWith(j.toLowerCase())));
  const suivant = n => { const k = (JOURS.indexOf(n.toLowerCase()) - J(AUJ).getDay() + 7) % 7; return plus(AUJ, k || 7); };
  prend(new RegExp(D + "(?:tous les|chaque|les(?=\\s+(?:" + NJS + ")s(?:\\s*$|\\s*,|\\s+(?:et|de|à|d[èe]s|vers|matin|soir|\\d))))\\s+((?:" + NJS + ")s?(?:(?:\\s*,\\s*|\\s+et\\s+)(?:(?:les|chaque)\\s+)?(?:" + NJS + ")s?)*)" + F, "i"), m => { o.rep = 1; o.js = m[1].toLowerCase().match(new RegExp(NJS, "g")).map(suivant).sort(); o.d = o.js[0]; });
  prend(new RegExp(D + "(?:chaque semaine|toutes les semaines)" + F, "i"), () => { o.rep = 1; });
  prend(new RegExp(D + "(?:tous les\\s+(\\d{1,2})(?:er)?\\s+du mois|le\\s+(\\d{1,2})(?:er)?\\s+de chaque mois)" + F, "i"), m => { for (let i = 0; i < 62; i++) if (J(plus(AUJ, i)).getDate() === +(m[1] || m[2])) { o.d = plus(AUJ, i); return void (o.rep = "m"); } return false; });
  prend(new RegExp(D + "(?:chaque mois|tous les mois)" + F, "i"), () => { o.rep = "m"; }); prend(new RegExp(D + "(?:chaque ann[ée]e|tous les ans)" + F, "i"), () => { o.rep = "a"; });
  const H = "(\\d{1,2})\\s*(?:heures?|h|:(?=[0-5]\\d))\\s*([0-5]\\d)?", h = (a, b) => +a < 24 ? a * 60 + +(b || 0) : +a === 24 && !+b ? 1440 : null;
  r = r.replace(/(^|[\s,(])(?:(?:de|entre)\s+(\d{1,2})\s*(?:à|a|et|-|–)\s*|(\d{1,2})\s*[-–]\s*)(?=\d{1,2}\s*(?:h|:))/i, (m, a, b, c, i, t) => +(b || c) < 24 && !/(?:salle|amphi|bureau|quai|voie)\s*$/i.test(t.slice(0, i + a.length)) ? `${a}${b || c}h-` : m);
  const plage = prend(new RegExp(D + "(?:de\\s+|entre\\s+)?" + H + "\\s*(?:-|–|à|a|et|jusqu['’]à)\\s*" + H + F, "i"), m => { o.h1 = h(m[1], m[2]); o.h2 = h(m[3], m[4]); if (o.h1 > 1439) o.h1 = 0; });
  const moisN = "janvier|janv?\\.?|f[ée]vrier|f[ée]vr?\\.?|mars|avril|avr\\.?|mai|juin|juillet|juil\\.?|ao[uû]t|septembre|sept?\\.?|octobre|oct\\.?|novembre|nov\\.?|d[ée]cembre|d[ée]c\\.?", noM = x => MOIS.findIndex(y => sans(y).startsWith(sans(x).replace(".", ""))) + 1;
  const date = (j, m, a) => { for (const n of a ? [+a] : [-1, 0, 1].map(k => +AUJ.slice(0, 4) + k)) { const d = `${n}-${pad(m)}-${pad(j)}`; if (J(d).getDate() === +j && (a || d >= plus(AUJ, -60))) return d; } return null; }; // sans année : la plus proche, sans remonter à plus de deux mois
  const JN = "(?:(?:" + NJS + ")\\s+)?", periode = (a, b) => { if (!a || !b || a >= b) return false; o.d = a; o.au = b; };
  const debut = (j, m, b) => { for (let i = 0; b && i < (m ? 12 : 2); i++) { const x = J(b.slice(0, 8) + "01"); x.setMonth(x.getMonth() - i); const d = iso(x).slice(0, 8) + pad(j); if ((!m || x.getMonth() + 1 === m) && J(d).getDate() === +j && d < b) return d; } return null; }; // le début d'une période, d'après sa fin : « du 28 au 3 janvier » part de décembre
  prend(new RegExp(D + "du\\s+" + JN + "(\\d{1,2})(?:er)?(?:\\s+(" + moisN + "))?\\s+au\\s+" + JN + "(\\d{1,2})(?:er)?\\s+(" + moisN + ")(?:\\s+(20\\d\\d))?" + F, "i"), m => { const b = date(m[3], noM(m[4]), m[5]); return periode(debut(m[1], m[2] && noM(m[2]), b), b); });
  if (!o.au) prend(new RegExp(D + "du\\s+" + JN + "(\\d{1,2})(?:/(\\d{1,2})(?:/(?:20)?(\\d\\d))?)?\\s+au\\s+" + JN + "(\\d{1,2})/(\\d{1,2})(?:/(?:20)?(\\d\\d))?" + F, "i"), m => { const jma = (j, n, a) => +n >= 1 && +n <= 12 && date(j, n, a && "20" + a), b = jma(m[4], m[5], m[6]); return periode(m[3] ? jma(m[1], m[2], m[3]) : debut(m[1], +m[2], b), b); });
  if (!o.au) prend(new RegExp(D + "du\\s+" + JN + "(\\d{1,2})(?:er)?(?:\\s+(" + moisN + "))?\\s+au\\s+" + JN + "(\\d{1,2})(?:er)?(?=$|[\\s,.;!?)])(?!\\s*(?:h|:\\d|/|(?:" + moisN + ")" + F + "))", "i"), m => { const le = (j, d) => { for (let i = 0; i < 62; i++) if (J(plus(d, i)).getDate() === +j) return plus(d, i); return null; }, a = m[2] ? date(m[1], noM(m[2])) : le(m[1], AUJ); return periode(a, a && le(m[3], a)); });
  if (!o.au) { // un message collé peut citer plusieurs dates : on garde la première qui est encore à venir
    const dates = () => [...r.matchAll(new RegExp(D + "(?:le\\s+)?(?:(?:" + NJS + ")\\s+)?(\\d{1,2})/(\\d{1,2})(?:/(?:20)?(\\d\\d))?" + F, "gi"))].map(m => [m, +m[2] >= 1 && +m[2] <= 12 && date(m[1], m[2], m[3] && "20" + m[3])]).concat([...r.matchAll(new RegExp(D + "(?:le\\s+|du\\s+)?(?:(?:" + NJS + ")\\s+)?(\\d{1,2})(?:er)?\\s+(" + moisN + ")(?:\\s+(20\\d\\d))?" + F, "gi"))].map(m => [m, date(m[1], noM(m[2]), m[3])])).filter(x => x[1]).sort((a, b) => a[0].index - b[0].index); let X = dates(); const u = o.rep && X.find(x => /jusqu['’]au\s*$/i.test(r.slice(0, x[0].index)));
    if (u) { o.fin = u[1] < AUJ && !/\d{4}|\/\d+\//.test(u[0][0]) ? u[1].slice(0, 4) - -1 + u[1].slice(4) : u[1]; r = r.slice(0, u[0].index).replace(/\s*jusqu['’]au\s*$/i, " ") + r.slice(u[0].index + u[0][0].length); X = dates(); }
    const Y = X.filter(x => !o.rep || !/\bsauf\s*$/i.test(r.slice(0, x[0].index))), k = Y.find(x => x[1] >= AUJ && x[1] <= FIN_CAL) || Y[0];
    if (k) { o.d = k[1]; if (o.js) { o.js = o.js.map(d => plus(k[1], (ecart(k[1], d) % 7 + 7) % 7)).sort(); o.d = o.js[0]; } o.des = 1; r = r.slice(0, k[0].index) + " " + r.slice(k[0].index + k[0][0].length); }
  }
  if (!o.d) prend(new RegExp(D + "(?:le\\s+)?(" + NJS + ")\\s+(\\d{1,2})(?:er)?(?=$|[\\s,.;:!?)])(?!\\s*(?:h|:\\d|/|min|mn|pers|places?|km|euros?|€|(?:" + moisN + ")" + F + "))", "i"), m => { for (let i = 0; i < 70; i++) { const d = plus(AUJ, i); if (J(d).getDate() === +m[2] && JOURS[J(d).getDay()] === m[1].toLowerCase()) return void (o.d = d); } return false; });
  if (!o.d) prend(new RegExp(D + "(avant[- ]hier|hier)(\\s+(?:matin|midi(?:\\s+et\\s+demie?)?|soir|apr[eè]s-midi))?" + F, "i"), m => { o.d = plus(AUJ, /^avant/i.test(m[1]) ? -2 : -1); o.mom = m[2]; });
  if (!o.d) prend(new RegExp(D + "(?:apr[eè]s[- ]demain)" + F, "i"), () => { o.d = plus(AUJ, 2); });
  if (!o.d) prend(new RegExp(D + "(?:demain)(\\s+(?:matin|midi(?:\\s+et\\s+demie?)?|soir|apr[eè]s-midi))?" + F, "i"), m => { o.d = plus(AUJ, 1); o.mom = m[1]; });
  if (!o.d) prend(new RegExp(D + "(?:aujourd['’]hui|ce soir|cet apr[eè]s-midi|ce midi)" + F, "i"), m => { o.d = AUJ; o.mom = m[0]; });
  if (!o.d) prend(new RegExp(D + "dans\\s+(\\d{1,2})\\s+(jours?|semaines?)" + F, "i"), m => { o.d = plus(AUJ, m[1] * (m[2][0] === "s" ? 7 : 1)); });
  if (!o.d) prend(new RegExp(D + "(?:ce\\s+|le\\s+)?(" + NJS + ")(\\s+prochain)?(\\s+(?:matin|midi(?:\\s+et\\s+demie?)?|soir|apr[eè]s-midi))?" + F, "i"), m => { o.d = suivant(m[1]); o.mom = m[3]; o.sem = 1; });
  prend(new RegExp(D + "(?:pendant\\s+|dur[ée]e\\s+)?(\\d{1,3})\\s*(?:min|mn|minutes?)" + F, "i"), m => { o.du = +m[1]; });
  prend(new RegExp(D + "(?:pendant|dur[ée]e)\\s+(\\d{1,2})\\s*h(?:eures?)?\\s*(\\d\\d)?" + F, "i"), m => { o.du = m[1] * 60 + +(m[2] || 0); });
  prend(new RegExp(D + "(?:du matin|du soir|de l['’]apr[eè]s-midi)" + F, "i"), m => { o.moment = m[0]; });
  if (!plage) {
    const hs = [...r.matchAll(new RegExp(D + "(à\\s+|a\\s+|vers\\s+|d[èe]s\\s+)?" + H + F, "gi"))], q = hs[0]; // « révision 2h demain à 14h » : la première est une durée
    if (!o.du && hs.length > 1 && !q[1] && +q[2] < 6) { o.du = q[2] * 60 + +(q[3] || 0); r = r.slice(0, q.index) + " " + r.slice(q.index + q[0].length); }
    if (!o.du && (r.match(new RegExp(H, "gi")) || []).length > 1) prend(new RegExp(D + "(?:de|d['’])\\s*([1-5])\\s*h(?:eures?)?\\s*(\\d\\d)?" + F, "i"), m => { o.du = m[1] * 60 + +(m[2] || 0); });
    prend(new RegExp(D + "(?:à\\s+|a\\s+|vers\\s+|d[èe]s\\s+)?" + H + F, "i"), m => { const x = h(m[1], m[2]); if (x == null || x > 1439) return false; o.h1 = x; });
    if (o.h1 == null) prend(new RegExp(D + "(?:à\\s+|a\\s+)?midi(\\s+et\\s+demie?)?" + F, "i"), m => { o.h1 = m[1] ? 750 : 720; });
    if (o.h1 != null && !o.du) prend(new RegExp(D + H + F, "i"), m => { const x = m[1] * 60 + +(m[2] || 0); if (x < 360) o.du = x; else if (x > o.h1) o.h2 = x; else return false; });
  }
  if (o.h1 != null && o.h1 < 720 && /soir|apr/i.test((o.moment || "") + (o.mom || ""))) { if (o.h2 != null && o.h2 <= 720 && o.h2 > o.h1) o.h2 += 720; o.h1 += 720; }
  if (o.h2 != null && o.h2 <= o.h1) o.h2 = finDemain(o.h1, o.h2) ? o.h2 + 1440 : null;
  if (o.h1 == null && o.mom && /soir/i.test(o.mom)) o.h1 = 1200;
  if (o.h1 == null && /matin/i.test(o.mom || "")) o.h1 = 540;
  if (o.h1 == null && /apr/i.test(o.mom || "")) o.h1 = 840;
  if (!o.d) prend(new RegExp(D + "le\\s+(\\d{1,2})(?:er)?" + F, "i"), m => { for (let i = 1; i < 32; i++) if (J(plus(AUJ, i)).getDate() === +m[1]) return void (o.d = plus(AUJ, i)); return false; });
  if (o.h1 == null && o.mom && /midi/i.test(o.mom) && !/apr/i.test(o.mom)) o.h1 = 750;
  const s = sans(txt); if (o.h1 != null && (o.h1 < 480 || (o.h1 < 720 && /\b(diner|soiree|apero)/.test(s))) && !/matin/.test(s)) o.doute = o.h1 + 720;
  if (o.js && !o.des && o.h1 > mn()) { o.js = o.js.map(d => d === plus(AUJ, 7) ? AUJ : d).sort(); o.d = o.js[0]; } // « tous les mardis à 17 h », dit un mardi matin : dès ce soir
  const mots = [["Examen", /\b(examen|partiel)/], ["Entretien", /\bentretien/], ["Échéance", /\b(rendre|rendu|deadline|echeance|remettre)/], ["Networking", /\b(call|cafe|networking|coffee|afterwork|appel)\b/], ["Salle", /\b(salle de sport|sport|muscu)/], ["CFA", /\bcfa\b/], ["Cours", /\b(cours|td|seminaire|revis|amphi)/], ["Perso", /\b(dejeuner|diner|medecin|dentiste|train|anniversaire|famille|coiffeur)/]];
  o.c = (mots.find(m => m[1].test(s) && m[0] in CATS) || [])[0] || null; // seulement parmi tes catégories
  if (o.l) r = r.replace(/\b(?:lien|visio|teams|zoom)\s*:?\s*$/i, " ");
  else prend(/\s(?:@\s*|chez\s+|(?:à|au)\s+(?:la\s+|l['’])?(?=\p{Lu}))([^,.;]+)\s*$/u, m => { const a = m[0].trim(); o.l = maj1(a.replace(/^(@\s*|à\s+(la\s+|l['’])?|au\s+)/, "")); });
  let t = r.replace(/\s+/g, " ").replace(/\s+à partir(?:\s+d[eu])?(?=$|\s|,)/i, "").replace(/\s+([,.;])/g, "$1").replace(/^[\s,;:.\-–]+|[\s,;:\-–]+$/g, "").replace(/\s+(le|à|de|du|pour|vers|et|ou|arrivée|jusqu['’]au|,)$/i, "").replace(/[\s,]+$/, "").trim();
  if (txt.length > 90 || /\n/.test(txt)) { o.n = txt.trim(); const l = t.split(".")[0]; t = o.c === "Networking" ? "Appel" : o.c || (l.length > 60 ? l.slice(0, 60).replace(/\s+\S*$/, "").replace(/\s+(?:le|la|les|à|au|aux|de|du|des|pour|vers|et)$/i, "") : l); } // un message collé : on garde le motif, pas la politesse
  o.t = t ? maj1(t) : ""; o.faux = (!o.d || !!o.sem) && (RegExp(D + "\\d{1,2}(?:er)?\\s+(?:" + moisN + ")" + F, "i").test(r) || /(?:^|\s)\d{1,2}\/(?:0?[1-9]|1[0-2])(?=\s|$)/.test(r)); o.dit = !!o.d; o.d = o.d || base;
  if (o.h1 != null) o.h2 = o.h2 ?? Math.min(o.h1 + (o.du || ({ Entretien: 45, Networking: 30, Cours: 120, Examen: 180 })[o.c] || 60), 1800);
  return o;
};

const doigt = matchMedia("(pointer:coarse)").matches;
let fige = 0, touche = null; // un double appui ne doit pas agir sur ce qui vient de s'ouvrir ; on retient aussi le bouton touché, pour y revenir
const figer = () => { fige = performance.now() + 350; };
const revenir = b => setTimeout(() => { if (F.classList.contains("la")) return; if (pc && PAGES.at(-1)?.prendre) return PAGES.at(-1).prendre(); if (!b) return; const c = b.isConnected ? b : $(["a", "id", "d", "k"].filter(x => b.dataset?.[x] != null).map(x => `[data-${x}="${CSS.escape(b.dataset[x])}"]`).join("") || "#rien", $("#tel")); c?.focus?.({ preventScroll: true }); }, 0);
