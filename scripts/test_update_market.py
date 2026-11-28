#!/usr/bin/env python3
"""Test du garde-fou de nuit de scripts/update_market.py. Lancer : python3 scripts/test_update_market.py"""
import datetime as dt
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from update_market import PARIS, passage_de_nuit  # noqa: E402


def a(h, m=0):
    return dt.datetime(2026, 11, 27, h, m, tzinfo=PARIS)


assert passage_de_nuit(a(1), manuel=False), "1 h : programmé, ne fait rien"
assert passage_de_nuit(a(6, 59), manuel=False)
assert passage_de_nuit(a(23, 5), manuel=False)
assert not passage_de_nuit(a(7, 41), manuel=False), "7 h 41 : passe"
assert not passage_de_nuit(a(22, 59), manuel=False)
assert not passage_de_nuit(a(3), manuel=True), "lancement manuel ou par l'app : passe toujours"
utc = dt.datetime(2026, 11, 27, 6, 41, tzinfo=dt.timezone.utc)  # 7 h 41 à Paris en hiver
assert not passage_de_nuit(utc, manuel=False)
print("garde-fou de nuit : 7 tests OK")

# Lien vers l'app dans le message Discord : seulement si la variable ADRESSE_APP est définie
import importlib, json, tempfile  # noqa: E402
import update_market  # noqa: E402

ligne = {"symbole": "^FCHI", "nom": "CAC 40", "cours": 8000.0, "devise": "EUR", "variation_pct": 0.5, "cloture_precedente": 7960.0}
for valeur, attendu in (("", None), ("https://exemple.invalid/#/marche", "<https://exemple.invalid/#/marche>")):
    os.environ["ADRESSE_APP"] = valeur
    importlib.reload(update_market)
    with tempfile.TemporaryDirectory() as tmp:
        os.environ["MESSAGE_DISCORD"] = os.path.join(tmp, "m.json")
        os.environ["FORCER_MESSAGE"] = "1"
        update_market.preparer_message("2026-11-27T08:00+01:00", "2026-11-27T13:00+01:00", [ligne], ["^FCHI"], [])
        texte = json.load(open(os.environ["MESSAGE_DISCORD"], encoding="utf-8"))["content"]
    assert "CAC 40" in texte
    assert (attendu in texte) if attendu else ("http" not in texte), texte
assert "github.io" not in open(update_market.__file__, encoding="utf-8").read(), "aucune adresse en dur"
print("lien Discord : 3 tests OK")
