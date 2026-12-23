/* iPhone et iPad seulement : image de lancement. iOS ignore les couleurs du manifest et montre un écran noir au
   démarrage de l'app installée, sauf si la page fournit une image à la taille exacte de l'écran. Elle est dessinée
   ici (fond du thème et icône), au lieu d'un fichier par modèle d'iPhone. iOS la retient au moment de l'ajout à
   l'écran d'accueil. Aucune donnée : ni nom, ni contenu. */
(() => {
  if (!("standalone" in navigator)) return; // propre à Safari sur iPhone et iPad
  let theme = "clair"; try { theme = (JSON.parse(localStorage.getItem("hub.reglages") || "{}") || {}).theme || theme; } catch {}
  const nuit = theme === "nuit" || (theme === "auto" && matchMedia("(prefers-color-scheme: dark)").matches);
  const petit = Math.min(screen.width, screen.height), grand = Math.max(screen.width, screen.height), d = devicePixelRatio || 1;
  const icone = new Image();
  icone.onload = () => {
    for (const [l, h, sens] of [[petit, grand, "portrait"], [grand, petit, "landscape"]]) {
      const c = document.createElement("canvas"); c.width = l * d; c.height = h * d;
      const x = c.getContext("2d"), t = 112 * d;
      x.fillStyle = nuit ? "#0B0E1F" : "#1D3BE0"; x.fillRect(0, 0, c.width, c.height);
      x.drawImage(icone, (c.width - t) / 2, (c.height - t) / 2, t, t);
      const k = document.createElement("link"); k.rel = "apple-touch-startup-image";
      k.media = `screen and (orientation: ${sens})`; k.href = c.toDataURL("image/png"); document.head.append(k);
    }
  };
  icone.src = "assets/icone-512.png";
})();
