/* ---------- déplacer, étirer, créer : le doigt appuie un instant, la souris tire tout de suite ---------- */
const fantome = (c, h1, h2) => {
  $$(".fantome").forEach(x => x.remove()); if (!c) return null;
  const z = c.parentElement, A = +z.dataset.de, B = +z.dataset.fin, f = document.createElement("button"); f.type = "button"; f.className = "b fantome"; f.dataset.a = "creneau"; f.dataset.d = c.dataset.d;
  f.regle = (a, b) => { f.dataset.m = a; f.dataset.f = b; f.style.top = (a - A) / (B - A) * 100 + "%"; f.style.height = (b - a) / (B - A) * 100 + "%"; f.innerHTML = `<b>${c.offsetWidth > 120 ? hm(a) + (b - a !== 60 ? " – " + hm(b) : "") : c.offsetWidth > 62 ? hm(a) + (b - a > 60 ? "<br>" + hm(b) : "") : "+"}</b>`; f.setAttribute("aria-label", `Ajouter ${long(c.dataset.d)} à ${hm(a)}`); };
  f.regle(h1, h2); c.append(f); return f;
};
{
  const PAS = 15, cal = $("#v-cal"), cran = m => Math.round(m / PAS) * PAS; let g = null;
  const minute = (z, y) => { const r = z.getBoundingClientRect(), A = +z.dataset.de, B = +z.dataset.fin; return A + (y - r.top) / r.height * (B - A); };
  const colonne = (z, x, defaut) => $$(".col", z).find(c => { const r = c.getBoundingClientRect(); return x >= r.left && x < r.right; }) || defaut;
  const lacher = () => { clearTimeout(g?.att); clearInterval(g?.def); const q = g; g = null; q?.el?.classList.remove("tire"); $("#v-cal").classList.remove("prise"); return q; };
  const prendre = () => {
    g.ok = 1; cal.classList.add("prise"); if (g.quoi === "cree") { const a = Math.floor(g.m0 / PAS) * PAS; g.a = a; g.el = fantome(g.col, a, a + 30); return; }
    g.el.classList.add("tire"); g.dm = g.m0 - g.e.h1; try { navigator.vibrate?.(8); } catch {}
    g.def = setInterval(() => { const s = g?.z.closest(".defile"); if (!s || g.y == null) return; const r = s.getBoundingClientRect(), v = g.y > r.bottom - 44 ? 7 : g.y < r.top + 90 ? -7 : 0; if (v) { s.scrollTop += v; suivre(g.x, g.y); } }, 24);
  };
  const suivre = (x, y) => {
    const z = g.z, A = +z.dataset.de, B = +z.dataset.fin, m = minute(z, y); g.x = x; g.y = y;
    if (g.quoi === "cree") { const b = cran(m); g.h1 = Math.min(g.a, b); g.h2 = Math.max(g.a + PAS, b); g.el.regle(g.h1, g.h2); return; }
    const du = g.e.h2 - g.e.h1, c = colonne(z, x, g.vise || g.col);
    if (g.quoi === "etire") { g.h1 = g.e.h1; g.h2 = borne(cran(m), g.e.h1 + PAS, B); g.el.style.height = `calc(${(g.h2 - g.h1) / (B - A) * 100}% - 2px)`; }
    else {
      g.vise = c; g.h1 = borne(g.e.h1 + cran(m - g.m0), A, Math.max(A, B - Math.min(du, 60))); g.h2 = g.h1 + du; const k = g.col.offsetWidth / g.col.getBoundingClientRect().width || 1;
      g.el.style.top = (g.h1 - A) / (B - A) * 100 + "%"; g.el.style.left = "1px"; g.el.style.width = c.offsetWidth - 3 + "px"; g.el.style.transform = `translateX(${(c.getBoundingClientRect().left - g.col.getBoundingClientRect().left) * k}px)`;
    }
    let t = $(".dit", g.el); if (!t) { t = document.createElement("span"); t.className = "dit"; g.el.append(t); } t.textContent = g.quoi === "etire" ? `${hm(g.h1)} – ${hm(g.h2)}` : hm(g.h1);
  };
  cal.addEventListener("pointerdown", e => {
    if (e.button || g) return; let t = e.target; const act = racine.activeElement; if (F.contains(act) && act.matches("input,textarea")) { act.blur(); t = racine.elementFromPoint(e.clientX, e.clientY) || t; } const b = t.closest(".pl-c .b[data-id]"), z = t.closest(".pl-c .z"), sour = e.pointerType === "mouse"; if (!b && !(z && pc && sour)) return;
    const pl = (b || z).closest(".pl-c"); g = { quoi: b ? (t.closest(".etire") ? "etire" : "bouge") : "cree", el: b, col: (b || z).parentElement, z: pl, x0: e.clientX, y0: e.clientY, id: e.pointerId, sour, neuf: t !== e.target };
    if (b) { g.e = ev(b.dataset.id); g.d = b.dataset.d; if (!g.e || g.e.lie) return void (g = null); } g.m0 = minute(pl, e.clientY); if (b && !sour) g.att = setTimeout(prendre, 340);
  });
  addEventListener("pointermove", e => {
    if (!g || e.pointerId !== g.id) return;
    if (!g.ok) { const l = Math.hypot(e.clientX - g.x0, e.clientY - g.y0); if (!g.sour) { if (l > 9) lacher(); return; } if (l < 5) return; prendre(); }
    suivre(e.clientX, e.clientY);
  });
  addEventListener("pointerup", e => {
    if (!g || e.pointerId !== g.id) return; const q = lacher();
    if (q.quoi === "cree") { figer(); const a = q.ok ? q.h1 ?? q.a : Math.floor(q.m0 / 30) * 30, b = q.ok ? q.h2 ?? q.a + 30 : a + 60; if (!q.ok) fantome(q.col, a, b); ajouter({ d: q.col.dataset.d, h1: a, h2: b }); return; }
    if (!q.ok) { if (q.neuf) ACT.ev(q.el); return; } figer(); const nd = q.vise?.dataset.d || q.d;
    if (q.h1 == null || (nd === q.d && q.h1 === q.e.h1 && q.h2 === q.e.h2)) return void maj();
    V = { id: q.e.id, d: q.d, p: "une" }; changer({ ...(nd !== q.d ? { d: nd } : {}), h1: q.h1, h2: q.h2 }, q.quoi === "etire" ? `Fin à ${hm(q.h2)}` : nd !== q.d ? `Déplacé ${JOURS[J(nd).getDay()]} à ${hm(q.h1)}` : `Déplacé à ${hm(q.h1)}`);
  });
  addEventListener("keydown", e => { if (e.key !== "Escape" || !g?.ok) return; e.stopImmediatePropagation(); figer(); lacher(); $$(".fantome").forEach(x => x.remove()); maj(); }, true);
  addEventListener("pointercancel", () => { if (g) { const q = lacher(); if (q.ok) { $$(".fantome").forEach(x => x.remove()); maj(); } } });
  cal.addEventListener("touchmove", e => { if (g?.ok) e.preventDefault(); }, { passive: false }); // une fois le bloc pris, la page ne défile plus sous le doigt
  cal.addEventListener("contextmenu", e => { if (e.target.closest(".pl-c")) e.preventDefault(); });
}
