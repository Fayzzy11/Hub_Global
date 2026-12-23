/* ---------- outils ---------- */
const $ = (s, r = racine) => r.querySelector(s), $$ = (s, r = racine) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]).replace(/ (?=[?!:;»%])/g, "\u00a0").replace(/« /g, "«\u00a0");
const pad = n => String(n).padStart(2, "0"), borne = (x, a, b) => Math.max(a, Math.min(b, x));
const J = i => { const [a, m, j] = i.split("-").map(Number); return new Date(a, m - 1, j, 12); };
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const plus = (i, n) => { const d = J(i); d.setDate(d.getDate() + n); return iso(d); };
const ecart = (a, b) => Math.round((J(b) - J(a)) / 864e5);
const JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const maj1 = s => s[0].toUpperCase() + s.slice(1);
const num = i => { const n = J(i).getDate(); return n === 1 ? "1er" : String(n); };
const long = i => `${JOURS[J(i).getDay()]} ${num(i)} ${MOIS[J(i).getMonth()]}`;
const MC = ["janv.", "févr.", "mars", "avril", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const court = i => `${JOURS[J(i).getDay()].slice(0, 3)}. ${num(i)} ${MC[J(i).getMonth()]}`;
const hm = m => `${pad(Math.floor(m / 60) % 24)}:${pad(m % 60)}`;
const duree = m => m < 60 ? `${m}\u00a0min` : `${Math.floor(m / 60)}\u00a0h${m % 60 ? "\u00a0" + pad(m % 60) : ""}`;
const sans = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const pl = (n, s, p = s + "s") => `${n} ${n > 1 ? p : s}`;
const prixf = (x, d = 2) => x.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d }).replace(/\u202f/g, "\u00a0");
const P = n => `<svg class="p" viewBox="0 0 24 24" aria-hidden="true">${{
  sites: '<rect x="3" y="4.500" width="18" height="15" rx="2.500"/><path d="M3 9.500h18M6.200 7h.01M8.800 7h.01"/>', code: '<path d="M8.500 7.500 4 12l4.500 4.500M15.500 7.500 20 12l-4.500 4.500"/>',
  actu: '<path d="M20 11a8 8 0 0 0-14.6-3.5L4 9.500M4 5v4.500h4.500M4 13a8 8 0 0 0 14.6 3.500L20 14.500M20 19v-4.500h-4.5"/>', robot: '<rect x="4.5" y="8.5" width="15" height="11" rx="3"/><path d="M12 8.500V5M9 13v1.500M15 13v1.500M2.5 13v3M21.5 13v3"/><circle cx="12" cy="3.8" r="1.2"/>',
  cadenas: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.5"/>', visage: '<path d="M4 8.500V6.500A2.5 2.5 0 0 1 6.5 4h2M15.5 4h2A2.5 2.5 0 0 1 20 6.500v2M20 15.500v2a2.5 2.5 0 0 1-2.5 2.500h-2M8.5 20h-2A2.5 2.5 0 0 1 4 17.500v-2M9 9v1.500M15 9v1.500M12 9v4h-1M9 15.500c1.8 1.4 4.2 1.4 6 0"/>',
  copie: '<rect x="8.5" y="8.5" width="11.5" height="11.5" rx="2.5"/><path d="M15.5 5.500V5A1.5 1.5 0 0 0 14 3.500H5A1.5 1.5 0 0 0 3.5 5v9A1.5 1.5 0 0 0 5 15.500h.5"/>', contact: '<rect x="4" y="3.5" width="16" height="17" rx="2.5"/><circle cx="12" cy="10" r="2.6"/><path d="M7.5 17c.5-2 2.3-3.2 4.5-3.200s4 1.2 4.5 3.2"/>', envoi: '<path d="M12 15.500V4M7.5 8 12 3.5 16.5 8M4.5 14v4.500a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V14"/>',
  oeil: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>', oeilx: '<path d="M4 4l16 16M9.5 5.800A9.5 9.5 0 0 1 12 5.500c6 0 9.5 6.5 9.5 6.500a17 17 0 0 1-3 3.800M6 7.500A17 17 0 0 0 2.5 12S6 18.5 12 18.500a9.5 9.5 0 0 0 4-.9"/>',
  accueil: '<path d="M3.5 11 12 4l8.5 7"/><path d="M5.5 9.5V20h4.5v-5.5h4V20h4.5V9.5"/>',
  cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  marche: '<path d="M3.5 20h17"/><path d="m4.5 15.5 4.5-4.5 3.5 3 7-7.5"/><path d="M15 6.5h4.5V11"/>',
  tout: '<path d="M4 6.5h16M4 12h16M4 17.5h16"/>', plus: '<path d="M12 5v14M5 12h14"/>',
  bas: '<path d="m6 9 6 6 6-6"/>', droite: '<path d="m9 6 6 6-6 6"/>', gauche: '<path d="m15 6-6 6 6 6"/>',
  loupe: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/>', points: '<circle cx="5.5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="18.5" cy="12" r="1.2"/>',
  ok: '<path d="m5 12.5 4.5 4.5L19 7.5"/>', croix: '<path d="M6 6l12 12M18 6 6 18"/>',
  cours: '<path d="M2.5 9 12 4.5 21.5 9 12 13.5z"/><path d="M6.5 11v5c3.2 2.4 7.8 2.4 11 0v-5"/>',
  reseau: '<circle cx="9" cy="8.5" r="3.2"/><path d="M3 20c0-3.4 2.7-5.8 6-5.8s6 2.4 6 5.8"/><circle cx="17.2" cy="9.5" r="2.4"/><path d="M16.5 14.4c2.8.1 4.5 2.1 4.5 4.8"/>',
  offres: '<rect x="3.5" y="7.5" width="17" height="12.5" rx="2.2"/><path d="M9 7.5V5.8A1.8 1.8 0 0 1 10.8 4h2.4A1.8 1.8 0 0 1 15 5.8v1.7M3.5 12.5h17"/>',
  patrimoine: '<path d="M4.5 7.5h14a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2H17"/><path d="M20.5 11h-4a2.75 2.75 0 0 0 0 5.5h4"/>',
  briefs: '<path d="M4.5 4.5h4v15h-4zM10.5 4.5h4v15h-4z"/><path d="m16.2 5.6 3.4-.9 3.1 14.1-3.4.9z"/>',
  dossier: '<path d="M3.5 6.5h6.5l2 2h8.5v10.5h-17z"/>', reglages: '<path d="M4 6.5h9M17 6.5h3M4 12h3M11 12h9M4 17.5h11M19 17.5h1"/><circle cx="15" cy="6.5" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="17.5" r="2"/>',
  salle: '<path d="M3 9.5v5M6 7v10M18 7v10M21 9.5v5M6 12h12"/>', perso: '<path d="M5 9h11v6.5a3.5 3.5 0 0 1-3.5 3.5h-4A3.5 3.5 0 0 1 5 15.5z"/><path d="M16 10.5h1.5a2.5 2.5 0 0 1 0 5H16M8 3.5v2M11.5 3.5v2"/>', drapeau: '<path d="M5.5 21V4M5.5 5h12.5l-2.5 4 2.5 4H5.5"/>',
  lieu: '<path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>', crayon: '<path d="M4 20l1-4.5L16.5 4l3.5 3.5L8.5 19z"/>', muette: '<path d="M6 16v-5a6 6 0 0 1 9.5-4.9M18 11v5l2 2H8M10 20.5a2 2 0 0 0 4 0M4 4l16 16"/>', pages: '<rect x="3.5" y="3.5" width="7" height="7" rx="1"/><rect x="13.5" y="3.5" width="7" height="7" rx="1"/><rect x="3.5" y="13.5" width="7" height="7" rx="1"/><rect x="13.5" y="13.5" width="7" height="7" rx="1"/>',
  cloche: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>', etoile: '<path d="m12 4 2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z"/>'
}[n]}</svg>`;
