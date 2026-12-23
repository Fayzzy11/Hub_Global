/* ---------- briefs : la liste (data/morning-brief.json), les PDF (documents/briefs/, et pdf/ pour les anciens), leur texte
   complet (data/briefs-texte.json, lu seulement quand on cherche) et leur index (data/briefs-articles.json) ----------
   L'index est fabriqué par l'app (ui/26-index-briefs.js) : { version, briefs: { "<chemin du pdf>": {
     s: empreinte du PDF, np: pages, m: minutes de lecture, nt: longueur du texte, couv: première page en image,
     art: [[page, rubrique, titre, début, place dans le texte], …] } } } ; { e: 1 } si le PDF ne se lit pas.
   Où tu en es dans chaque brief va dans le champ « lecture » de data/marche-perso.json : un petit fichier que seule l'app
   écrit, sur une action de ta part. La liste des briefs peut être écrite d'ailleurs, et l'index se réécrit souvent. */
const BRIEFS_APP = {
  frais: {}, textes: {}, // index et textes fabriqués, pas encore enregistrés
  en: false, pause: 0, // la préparation tourne ; pas avant cette heure
  perimes: new Set(), rates: new Set(), // PDF remplacés ; PDF qui n'ont pas pu être lus pendant cette session
  tampons: new Map(), // les derniers PDF ouverts et leur empreinte : les rouvrir est immédiat, même sans réseau, tant que l'app reste ouverte
  mots: new Set(), motsDe: null, // les mots de tes briefs (voir apprendre), et le fichier d'où ils viennent
  index: f => BRIEFS_APP.frais[f] || D["briefs-articles"]?.briefs?.[f] || null,
  liste() { // deux appareils qui ajoutent le brief du jour en même temps en inscrivent deux pour un seul PDF : un seul se montre
    const vus = new Set(); return tab(D["morning-brief"]?.briefs).filter(b => { if (!b || !/^\d{4}-\d\d-\d\d/.test(b.date || "")) return false; const f = b.fichier_pdf && cheminPdf(b); if (f && vus.has(f)) return false; vus.add(f); return true; });
  },
  async pdf(f, garder, frais) { // frais : relu au dépôt, quoi qu'il arrive
    const g = BRIEFS_APP.tampons.get(f), s = BRIEFS_APP.index(f)?.s; let t = !frais && g && (!s || g.s === s || BRIEFS_APP.perimes.has(f)) ? g.t : null; // une autre empreinte dans l'index : un autre appareil a remplacé ce PDF
    if (!t) try { t = await (await GH.api(GH.u(f) + GH.ref(), { brut: true })).arrayBuffer(); if (garder) { BRIEFS_APP.tampons.set(f, { t, s: await BRIEFS_APP.empreinte(t) }); if (BRIEFS_APP.tampons.size > 3) BRIEFS_APP.tampons.delete(BRIEFS_APP.tampons.keys().next().value); } }
    catch (e) { if (frais || !g || e.status !== 0) throw e; t = g.t; } // sans réseau, mieux vaut l'ancien que rien
    return t.slice(0); // une copie : pdf.js garde pour lui ce qu'on lui donne
  },
  empreinte: async t => [...new Uint8Array(await crypto.subtle.digest("SHA-1", t))].slice(0, 5).map(x => x.toString(16).padStart(2, "0")).join(""),
  titre(b, x) { // un vrai titre ; sinon celui que donne le résumé, sinon le premier article, sinon la date. Et le résumé, sans ce titre
    const vrai = b.titre && !/^(morning )?brief\b/i.test(b.titre) ? b.titre : "", res = String(b.resume || "").split(/\n+/).filter(l => l.trim() && !/^brief d'exemple/i.test(l)).join(" "), r1 = res.replace(/\s+/g, " ").trim(), g = tab(x?.art).map(a => String(a[2] || "")).find(t => t.length > 19 && t.length < 111 && r1.startsWith(t + " ") && !/[.!?:,;–—-]$/.test(t)), d = b.date.slice(0, 10);
    const q = g ? { t: g, r: r1.slice(g.length).trim() } : REGLES.brief({ resume: res, titre: "" }, ""); // le titre seul sur sa ligne est aussi celui d'un article
    return vrai ? { t: vrai, r: res } : q.t ? { t: q.t, r: q.r } : { t: x?.art?.[0]?.[2] || `Brief du ${new Date(d + "T12:00:00").toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })}`, r: "" };
  },
  fiche(b) { const f = b.fichier_pdf ? cheminPdf(b) : "", x = f && BRIEFS_APP.index(f); return { id: String(b.id || f || b.date), d: b.date.slice(0, 10), f, ...BRIEFS_APP.titre(b, x), x: b.texte_indexe || "", k: tab(b.tickers), m: PONT_GEN.nombre(x?.m) || null, np: PONT_GEN.nombre(x?.np) || 0 }; }
};
const LECTURE = { // où tu en es : envoyé quand tu refermes le brief, quand tu quittes l'app, sinon après 30 s sans rien toucher
  neuf: {}, t: 0,
  lire: () => ({ ...(estObjet(D["marche-perso"]?.lecture) ? D["marche-perso"].lecture : {}), ...LECTURE.neuf }),
  noter(id, v) { LECTURE.neuf[id] = v; clearTimeout(LECTURE.t); LECTURE.t = setTimeout(LECTURE.envoyer, 3e4); },
  envoyer() {
    clearTimeout(LECTURE.t); const d = D["marche-perso"]; if (!GH.pret || !d || !Object.keys(LECTURE.neuf).length) return;
    const avant = JSON.stringify(d.lecture || {}), ids = new Set(BRIEFS_APP.liste().map(b => BRIEFS_APP.fiche(b).id)), L = Object.entries(LECTURE.lire()).filter(([id, v]) => v && (ids.has(id) || !ids.size)); LECTURE.neuf = {};
    d.lecture = Object.fromEntries(L); if (JSON.stringify(d.lecture) !== avant) sauver("marche-perso");
  }
};
document.addEventListener("visibilitychange", () => { if (document.hidden) LECTURE.envoyer(); });
PONT.ajouter({
  donnees: () => ({ briefs: BRIEFS_APP.liste().filter(b => b.fichier_pdf || b.resume || b.texte_indexe).map(BRIEFS_APP.fiche).sort((a, b) => b.d.localeCompare(a.d)), cours: tab(D.courses?.cours).map(c => c.nom) }),
  etat: () => { const L = JSON.parse(JSON.stringify(LECTURE.lire())); for (const v of Object.values(L)) if (estObjet(v)) for (const k of ["p", "c", "n", "y"]) if (v[k] != null && !Number.isFinite(v[k])) delete v[k]; return { jns: L, lus: Object.fromEntries(Object.keys(L).map(k => [k, 1])) }; },
  ecrire: { jns(avant, apres) { for (const id of Object.keys(apres)) if (!pareil(avant[id], apres[id])) { const { r, y, ...g } = apres[id]; LECTURE.noter(id, { ...g, ...(y != null ? { y: +y.toFixed(3) } : {}), ...(r ? { r: [r[0], +r[1].toFixed(2)] } : {}) }); } } }
});
