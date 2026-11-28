/* Langue : l'italien et le chinois ont leur dictionnaire à part, chargé ici avant l'app, seulement s'ils sont choisis. */
(() => { try { const l = (JSON.parse(localStorage.getItem("hub.reglages") || "{}") || {}).langue; if (l === "it" || l === "zh") document.write('<script src="i18n/' + l + '.js"><\/script>'); } catch {} })();
