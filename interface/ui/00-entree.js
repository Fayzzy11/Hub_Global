/* ---------- la page ---------- */
/* racine : l'arbre isolé où vit l'interface ; HOTE : l'élément qui le porte ; R0 : les données (voir pont/) ; reprise : où l'on en était. */
const FIN = new AbortController(); // à la fin de cette interface (données relues), tout ce qu'elle écoute s'arrête
const addEventListener = (t, f, o) => window.addEventListener(t, f, { ...(typeof o === "object" ? o : { capture: !!o }), signal: FIN.signal });
const removeEventListener = (t, f, o) => window.removeEventListener(t, f, o);
const setInterval = (f, ms) => { const i = window.setInterval(f, ms); FIN.signal.addEventListener("abort", () => window.clearInterval(i)); return i; };
const cible = e => e.composedPath?.()[0] || e.target; // vu de la fenêtre, un événement ne dit que « HOTE » : voici le vrai élément
racine.innerHTML = `<style>${STYLE_INTERFACE}</style><div id="scene"><div id="tel">
  <div class="etat clair" id="etat"></div>
  <div id="vues"><main id="v-accueil" class="vue defile"></main><main id="v-cal" class="vue" hidden></main><main id="v-marche" class="vue defile" hidden></main><main id="v-tout" class="vue defile" hidden></main></div>
  <nav class="barre" id="barre" aria-label="Navigation"></nav><div id="pages"></div><div id="voile" data-a="fermer"></div>
  <div id="feuille" role="dialog" aria-modal="true" aria-label="Détail" tabindex="-1"></div><div id="toast" role="status"></div>
</div></div>`;
