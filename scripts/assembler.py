#!/usr/bin/env python3
"""Assemble l'interface : interface/style/*.css, interface/pont/*.js et interface/ui/*.js  →  interface.js

Le navigateur ne charge que interface.js (pas d'outil à installer). Après toute modification dans interface/ :
    python3 scripts/assembler.py
Les fichiers sont pris dans l'ordre de leur nom. pont/ : le lien avec les données et les enregistrements de app.js
(portée globale). ui/ : les écrans, enfermés dans creerInterface() pour ne rien partager avec app.js par accident."""
import json, sys
from pathlib import Path
RACINE = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else Path(__file__).resolve().parents[1]
lire = lambda d, e: "\n".join(f"/* ===== {f.name} ===== */\n{f.read_text(encoding='utf-8').strip()}\n" if e == "js" else f.read_text(encoding="utf-8").strip() + "\n" for f in sorted((RACINE / "interface" / d).glob("*." + e)))
S = "/* Fichier fabriqué par scripts/assembler.py à partir de interface/ : ne pas le modifier directement. */\n"
S += "const STYLE_INTERFACE = " + json.dumps(lire("style", "css"), ensure_ascii=False) + ";\n" + lire("pont", "js")
S += "\nfunction creerInterface(racine, HOTE, R0, reprise) {\n" + lire("ui", "js") + "\n}\n"
(RACINE / "interface.js").write_text(S, encoding="utf-8"); print("interface.js :", len(S), "caractères")
