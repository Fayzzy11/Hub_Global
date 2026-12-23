/* ---------- règles d'affichage validées sur la maquette : offres, réseau, briefs ---------- */
const REGLES = {
  /* --- offres --- */
  decode(t) { t = String(t ?? ""); if (!t.includes("&")) return t; const z = document.createElement("textarea"); z.innerHTML = t; return z.value; }, // « &amp; » : un textarea n'exécute et ne charge rien
  titre(t) { // le titre sans « H/F », sans référence, avec des virgules à la place des barres
    return REGLES.decode(t).replace(/\s*[(\[]\s*r[ée]f(?![\p{L}\d_]).*$/iu, "").replace(/\s*[(\[]?\b(?:H\/F(?:\/[XND])?|F\/H(?:\/[XND])?|M\/F(?:\/[XD])?|F\/M(?:\/[XD])?|M\/W\/D|W\/M)\b[)\]]?/g, "").replace(/\s*\|\s*/g, ", ").trim()
      .replace(/\s*[-–]\s*$|^\s*[-–]\s*|,\s*$/g, "").replace(/\s{2,}/g, " ").replace(/^[ \-–,]+|[ \-–,]+$/g, "");
  },
  ville(l) {
    l = String(l || ""); if (/paris|la d[ée]fense|neuilly-sur-s|courbevoie|puteaux|boulogne-b|levallois|colombes|nanterre|issy-les|montrouge|clichy|saint-ouen|malakoff|[îi]le-de-france/i.test(l)) return "Paris";
    return /londres|london/i.test(l) ? "Londres" : /gen[eè]v/i.test(l) ? "Genève" : l.split(/[,(]/)[0].trim();
  },
  soc: s => sansAccents(s).replace(/[^a-z0-9 ]/g, " ").split(/\s+/).find(w => w.length > 2 && !["banque", "groupe", "group", "the", "les", "asset", "fonds"].includes(w)) || "",
  cle: t => sansAccents(REGLES.decode(t).replace(/\s*[(\[]\s*r[ée]f(?![\p{L}\d_]).*$/iu, "")).replace(/[^a-z0-9]+/g, " ").replace(/\b(f h|h f|m f|f m|w m|m w)\b/g, " ").replace(/\s+/g, " ").trim(),
  annonce: u => /linkedin\.com\/(?:comm\/)?jobs\/view\/(?:[^/?#]*-)?(\d+)/.exec(u || "")?.[1] || "",
  contrat: t => /\b(alternance|alternant|apprenti)/i.test(t) ? "Alternance" : /\b(stages?|stagiaires?|stagiair\(e\)|interns?|internships?|off[- ]?cycle|summer analysts?|summer associates?|seasonal)(?![\p{L}\d_])|^\s*(20\d\d\s+)?placement\b/iu.test(t) ? "Stage" : /\bcdi\b/i.test(t) ? "CDI" : "",
  fonction: t => /g[ée]rant|portfolio|gestion (de portefeuille|d'actifs|privée)|asset manag|\bpm\b/i.test(t) ? "Gestion / PM" : /risk|risque/i.test(t) ? "Risk" : /middle.?office/i.test(t) ? "Middle office" : /analys|research|recherche/i.test(t) ? "Analyste" : "",
  /* Le robot et les alertes LinkedIn dans une seule liste, sans doublon, sans perdre une offre suivie */
  offres(jobs, linkedin, suivi, contacts) {
    const M = new Map(), T = new Map(), parjob = {}; // T : par société et intitulé, pour reconnaître une annonce LinkedIn
    for (const o of jobs) {
      const x = { id: String(o.id), t: REGLES.titre(o.title) || "Offre sans titre", lo: o.location || "", h: String(o.found_at || ""), s: /pertinente|^\?$/i.test(o.company || "") ? "" : o.company || "", v: REGLES.ville(o.city), c: o.contract || "", f: o.function || "", u: o.url || "", d: String(o.found_at || "").slice(0, 10), b: o.source || "", a: o.posted || "", li: 0 };
      const k = `${REGLES.soc(o.company)}|${REGLES.cle(o.title)}`; M.set(x.id, x); T.set(k, x); T.set(`${k}|${x.v}`, x); const j = REGLES.annonce(o.url); if (j) parjob[j] = x;
    }
    for (const o of linkedin) {
      if (!o.titre) continue; const k = `${REGLES.soc(o.entreprise)}|${REGLES.cle(o.titre)}`, z = parjob[REGLES.annonce(o.lien)] || T.get(`${k}|${REGLES.ville(o.lieu)}`) || T.get(k); if (z) { z.li = 1; if (("li:" + o.id) in suivi && !(z.id in suivi)) z.id = "li:" + o.id; continue; } // suivie depuis LinkedIn, puis trouvée par le robot : ton suivi reste dessus
      const x = { id: "li:" + o.id, t: REGLES.titre(o.titre) || "Offre sans titre", lo: o.lieu || "", h: String(o.date || o.vu_le || ""), s: o.entreprise || "", v: REGLES.ville(o.lieu), c: REGLES.contrat(o.titre), f: REGLES.fonction(o.titre), u: o.lien || "", d: String(o.date || o.vu_le || "").slice(0, 10), b: "LinkedIn", a: "", li: 1 }; M.set(x.id, x); T.set(k, x);
    }
    const G = new Map(), note = x => [x.id in suivi, !!x.c, !!x.f, x.b !== "LinkedIn"], mieux = (a, b) => { const p = note(a), q = note(b); for (let i = 0; i < 4; i++) if (p[i] !== q[i]) return p[i]; return false; };
    for (const o of M.values()) { // la même annonce trouvée deux fois : une seule ligne, la plus complète
      const q = maison(o.s) || REGLES.soc(o.s); let k = q ? `${q}|${REGLES.cle(o.t)}|${o.v}` : o.id, z = G.get(k); if (z && z.c && o.c && z.c !== o.c) z = G.get(k += "|" + o.c); // un stage et un CDI de même intitulé sont deux offres
      if (!z) { G.set(k, o); continue; }
      if (z.id in suivi && o.id in suivi) { G.set(o.id, o); continue; }
      const [a, b] = mieux(o, z) ? [o, z] : [z, o]; Object.assign(a, { c: a.c || b.c, f: a.f || b.f, u: a.u || b.u, li: a.li || b.li, d: a.d < b.d ? a.d : b.d }); G.set(k, a);
    }
    const L = [...G.values()], parId = new Map(L.map(o => [o.id, o]));
    for (const [i, s] of Object.entries(suivi)) { // une offre suivie reste, même retirée du site
      let z = parId.get(i); if (!z) { const o = s.offre; if (!o) continue; z = { id: i, t: REGLES.titre(o.title) || "Offre sans titre", lo: "", h: String(o.found_at || s.maj || ""), s: o.company || "", v: REGLES.ville(o.city), c: o.contract || "", f: o.function || "", u: o.url || "", d: String(o.found_at || s.maj || "").slice(0, 10), b: o.source || "", a: "", li: 0, fini: 1 }; L.push(z); }
      z.st = s.statut;
    }
    const parS = new Map(); for (const c of contacts) { const k = maison(c.entreprise); if (k && c.statut !== "Clos") parS.set(k, [...(parS.get(k) || []), c.id]); }
    for (const o of L) { const r = REGLES.rang(o); o.rg = r; o.r = 3 - r[0]; o.sk = maison(o.s); o.co = (o.sk && parS.get(o.sk)) || []; }
    L.sort((a, b) => { for (let i = 0; i < 4; i++) if (a.rg[i] !== b.rg[i]) return a.rg[i] - b.rg[i]; return b.d.localeCompare(a.d); }); L.forEach(o => { delete o.rg; }); return L;
  },
  /* Importance : gestion ou analyse, en stage (3) ; un autre stage (2) ; gestion ou analyse sous un autre contrat (1) ; le reste (0) */
  annee: () => String(new Date().getFullYear() + (new Date().getMonth() > 7 ? 1 : 0)), // les stages cherchés : ceux de l'année prochaine dès septembre
  rang(o) {
    const coeur = o.f === "Gestion / PM" || o.f === "Analyste", p = o.c === "Stage" ? (coeur ? 3 : 2) : coeur ? 1 : 0, suivante = REGLES.annee();
    return [3 - p, new RegExp(`\\b${suivante}\\b`).test(o.t) ? 0 : 1, { "Gestion / PM": 0, Analyste: 1, Risk: 2, "Middle office": 3 }[o.f] ?? 9, o.v === "Paris" ? 0 : o.v === "Genève" ? 1 : 2];
  },
  /* --- réseau --- */
  messages(t) { // plusieurs messages dans une même action : « Nom · Société : » puis le texte
    return String(t || "").trim().split(/\n\s*\n(?=[^\n]+ · [^\n]+ :\n)/).map(x => { const q = /^([^\n]+?) :\n([\s\S]*)/.exec(x); return q ? [q[1], q[2].trim()] : x ? ["", x] : null; }).filter(Boolean);
  },
  villeSure: v => { v = String(v || ""); return /confirmer|vérifier/.test(v) && !/^[\p{L}\d_]+ \(|\?/u.test(v) ? "" : v.replace(/\s*\(.*?\)|\s*\?.*/g, "").trim(); },
  echanges: c => tab(c.evenements).slice().sort((a, b) => String(b.date || "").localeCompare(String(a.date || ""))).map(e => [String(e.date || "").slice(0, 10), e.type || "", String(e.resume || e.extrait || "").trim().slice(0, 260)]).slice(0, 12),
  plus(c, fil) { // ce que la fiche montre en plus : parcours, écoles, échanges
    const rg = c.registre || "", l = c.langue || "", L = v => Array.isArray(v) ? v : v ? [v] : [];
    const d = { ec: L(c.ecole).slice(0, 3), ce: L(c.certifications).slice(0, 4), pa: L(c.parcours).slice(0, 8), ch: tab(c.chronologie).filter(e => e.fait).map(e => [e.date, e.titre, 1]).slice(0, 14), rg: rg.startsWith("Tu") && !rg.includes("Vous") ? "Tu" : rg === "Vous" ? "Vous" : "", lg: l.startsWith("EN") ? "EN" : l.startsWith("FR") ? "FR" : "", pm: c.premier_msg || "", li: fil || [] };
    return Object.fromEntries(Object.entries(d).filter(([, v]) => v.length));
  },
  nomSimple: s => sansAccents(s).replace(/\b(cfa|caia|frm|phd|mba)\b/g, " ").replace(/[^a-z ]+/g, " ").replace(/\s+/g, " ").trim(),
  releve(s, j) { // « le 22/12 à 08 h 00 » devient une vraie date
    j = /^\d{4}-\d\d-\d\d/.exec(j || "")?.[0] || "";
    if (/T.*(Z|[+-]\d\d:\d\d)$/.test(s || "")) { const d = new Date(s); return `${isoJour(d)}T${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`; }
    const q = /(\d\d)\/(\d\d) à (\d\d) ?h ?(\d\d)/.exec(s || ""); return q && j ? `${j.slice(0, 4)}-${q[2]}-${q[1]}T${q[3]}:${q[4]}` : j;
  },
  /* --- briefs --- */
  brief(b, texte) { // un vrai titre (celui de « The big picture », sinon la première phrase du résumé), la suite, la durée de lecture
    const r = String(b.resume || "").replace(/\s+/g, " ").trim(), tx = texte || "", q = /^(.{12,150}?[.!?])(?:\s|$)/.exec(r); let ti = q?.[1] || "", g = "";
    const p = /P ?I ?C ?T ?U ?R ?E\s*\n+([^\n]{20,110})\n([A-Z][^\n]+)/.exec(tx.slice(0, 2500)), t = p?.[1].trim() || ""; if (t && !/[.!?:,;–—-]$/.test(t) && t.length < .8 * p[2].length && r.startsWith(t)) g = t;
    if (!q && r) { const s = r.slice(0, 118), c0 = [...s.matchAll(/,(?= while | but | as | and )|[;:](?=\s)|\s[–—-](?=\s)/g)].find(x => x.index >= (x[0] === "," ? 34 : 56))?.index || Math.max(0, ...[...s.matchAll(/[,;:](?=\s)|\s[–—-](?=\s)/g)].map(x => x.index).filter(i => i >= 34)); ti = c0 ? r.slice(0, c0) : r.length <= 105 ? r : r.slice(0, 105).replace(/ [^ ]*$/, "") + "…"; }
    return { t: (g || ti || b.titre || "").replace(/\.+$/, ""), r: g ? r.slice(g.length).trim() : q ? r.slice(q[0].length).trim() : r, m: REGLES.minutes(tx) };
  },
  minutes(tx) { const q = /(?<!\d)(\d(?:\s?\d)?)\s*[-–]?\s*M\s*I\s*N\s*R\s*E\s*A\s*D/i.exec(String(tx || "").slice(0, 900)); return q ? +q[1].replace(/\s/g, "") : null; } // « 9 MIN READ », imprimé sur la première page
};
