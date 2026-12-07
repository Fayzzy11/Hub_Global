#!/usr/bin/env python3
"""Tests hors ligne des parties fixed income et equity de scripts/update_market.py (aucune requête réseau : les réponses des
sources sont simulées). Lancer : python3 scripts/test_fixed_income.py"""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import update_market as um  # noqa: E402

LONG = 100000  # profondeur en jours : les dates de test (2026) restent dans la fenêtre


def simuler(reponses):
    """Remplace les téléchargements : la première clé contenue dans l'adresse donne la réponse (None : pas de réponse)."""
    def faux(url):
        for cle, texte in reponses.items():
            if cle in url:
                return texte
        return None
    um.telecharger = faux


# ---------- lecture des nombres et des jours ----------
assert um.taux_lu("4.2245%") == 4.2245 and um.taux_lu("3,10") == 3.1 and um.taux_lu(" 2.5 ") == 2.5
assert um.taux_lu(".") is None and um.taux_lu("") is None and um.taux_lu(None) is None and um.taux_lu("99") is None
# 2026-12-05 et 2026-12-06 : samedi et dimanche ; un doublon garde la dernière valeur
assert um.ouvres([("2026-12-07", 3.0), ("2026-12-05", 9.0), ("2026-12-04", 2.0), ("2026-12-06", 9.0), ("2026-12-04", 2.5), ("x", 1.0)]) == [("2026-12-04", 2.5), ("2026-12-07", 3.0)]
H = [("2026-12-03", 3.0), ("2026-12-04", 3.1)]
assert um.avec_cotation(H, ("2026-12-07", 3.2)) == H + [("2026-12-07", 3.2)], "cotation plus récente : ajoutée"
assert um.avec_cotation(H, ("2026-12-04", 3.15)) == [("2026-12-03", 3.0), ("2026-12-04", 3.15)], "même jour : la cotation fait foi"
assert um.avec_cotation(H, ("2026-12-02", 2.0)) == H, "cotation plus ancienne : ignorée"
assert um.avec_cotation(H, ("2026-12-05", 9.0)) == H, "cotation du samedi : ignorée"
print("lecture des taux et des jours : 9 tests OK")

# ---------- sources officielles ----------
simuler({"fredgraph": "observation_date,DFEDTARU\n2026-12-04,4.00\n2026-12-05,4.00\n2026-12-07,.\n"})
assert um.officiels("fred", ["DFEDTARU"], LONG) == {"DFEDTARU": [("2026-12-04", 4.0)]}
simuler({"bundesbank": "﻿DATAFLOW;BBK_SEIS_MATURITY;TIME_PERIOD;OBS_VALUE\nX;R10XX;2026-12-03;3.35\nX;R10XX;2026-12-04;3,31\nX;R02XX;2026-12-04;3.07\n"})
assert um.officiels("bundesbank", ["R02XX", "R10XX"], LONG) == {"R10XX": [("2026-12-03", 3.35), ("2026-12-04", 3.31)], "R02XX": [("2026-12-04", 3.07)]}
simuler({"bankofengland": "DATE,IUDBEDR,IUDMNPY\n03 Dec 2026,4,5.2402\n04 Dec 2026,4,\nligne abîmée\n"})
assert um.officiels("boe", ["IUDBEDR", "IUDMNPY"], LONG) == {"IUDBEDR": [("2026-12-03", 4.0), ("2026-12-04", 4.0)], "IUDMNPY": [("2026-12-03", 5.2402)]}
simuler({"bankofcanada": json.dumps({"observations": [{"d": "2026-12-03", "V39079": {"v": "2.50"}}, {"d": "2026-12-04", "V39079": {"v": "2.50"}}]})})
assert um.officiels("boc", ["V39079"], LONG) == {"V39079": [("2026-12-03", 2.5), ("2026-12-04", 2.5)]}
simuler({"boj.or.jp": "STATUS,200\nSERIES_CODE,NAME,UNIT,FREQ,CAT,LAST_UPDATE,SURVEY_DATES,VALUES\nSTRDCLUCON,Call Rate,%,DAILY,Call,20261207,20261203,1.227\nSTRDCLUCON,Call Rate,%,DAILY,Call,20261207,20261204,\n"})
assert um.officiels("boj", ["FM01/STRDCLUCON"], LONG) == {"FM01/STRDCLUCON": [("2026-12-03", 1.227)]}
simuler({"jgbcme_all": "Interest Rate,,(Unit : %)\nDate,1Y,2Y,10Y\n2026/11/30,1.685,1.804,2.71\n",
         "jgbcme.csv": "Interest Rate (December 2026),,\nDate,1Y,2Y,10Y\n2026/12/1,1.678,1.81,2.724\n,,,\n\"commentaire\",,,\n"})
assert um.officiels("mof", ["2Y", "10Y"], LONG) == {"2Y": [("2026-11-30", 1.804), ("2026-12-01", 1.81)], "10Y": [("2026-11-30", 2.71), ("2026-12-01", 2.724)]}
simuler({"fredgraph": "<html>erreur</html>"})
assert um.officiels("fred", ["DFEDTARU"], LONG) == {}, "réponse illisible : rien, sans plantage"
print("sources officielles : 7 tests OK")

# ---------- CNBC : cotations et historiques ----------
cotes = {"FormattedQuoteResult": {"FormattedQuote": [
    {"symbol": "FR10Y-FR", "code": 0, "last": "4.4895%", "last_time": "2026-12-07T10:12:18.000+0100"},
    {"symbol": "FR2Y-FR", "code": 0, "last": "3.40%", "last_time": "2026-12-07T10:12:18.000+0100"},
    {"symbol": "DE10Y-DE", "code": 0, "last": "3.227%", "last_time": "2026-12-07T10:28:13.000+0100"},
    {"symbol": "CH5Y-CH", "code": 1, "last": None, "last_time": None}]}}
def barres(*pts):
    return json.dumps({"barData": {"priceBars": [{"close": str(v), "tradeTime": d.replace("-", "") + "000000"} for d, v in pts]}})
simuler({"quote.cnbc.com": json.dumps(cotes),
         "symbol=FR10Y-FR": barres(("2026-11-06", 4.30), ("2026-12-04", 4.47), ("2026-12-05", 4.48)),
         "symbol=FR2Y-FR": barres(("2026-11-06", 3.30), ("2026-12-04", 3.41)),
         "symbol=DE10Y-DE": "{\"barData\": {\"priceBa",  # réponse coupée : DE passe au secours officiel
         "bundesbank": "DATAFLOW;BBK_SEIS_MATURITY;TIME_PERIOD;OBS_VALUE\nX;R10XX;2026-12-03;3.35\nX;R10XX;2026-12-04;3.31\n"})
um.time.sleep = lambda s: None  # pas d'attente entre les essais pendant les tests
assert um.cnbc_cotations(["FR10Y-FR", "CH5Y-CH"]) == {"FR10Y-FR": ("2026-12-07", 4.4895), "FR2Y-FR": ("2026-12-07", 3.4), "DE10Y-DE": ("2026-12-07", 3.227)}
assert um.cnbc_historique("FR10Y-FR") == [("2026-11-06", 4.3), ("2026-12-04", 4.47)], "le samedi est écarté"
assert um.cnbc_historique("DE10Y-DE") == []
print("CNBC : 3 tests OK")

# ---------- fixed income de bout en bout ----------
cfg = {"maturites_tableau": ["2A", "10A"], "maturites_courbe": ["2A", "10A"], "pays": [
    {"code": "FR", "nom": "France", "zone": "G7", "euro": True, "cnbc": "FR{m}-FR"},
    {"code": "DE", "nom": "Allemagne", "zone": "G7", "euro": True, "cnbc": "DE{m}-DE", "maturites": ["10A"], "officiel": {"source": "bundesbank", "maturites": {"10A": "R10XX"}}},
    {"code": "CH", "nom": "Suisse", "zone": "autres", "cnbc": "CH{m}-CH", "maturites": ["10A"]},
    {"code": "XX", "nom": "sans symbole"}]}
ancien = {"CH10Y-CH": {"symbole": "CH10Y-CH", "cours": 0.58, "h": {"d0": "2026-12-03", "j": [0, 1], "c": [0.57, 0.58]}}}
precedent = {"fixed_income": {"courbes": {"CH": {"nom": "Suisse", "date": "2026-12-03", "points": [{"m": "2A", "a": 2, "v": 0.3}, {"m": "10A", "a": 10, "v": 0.58}]}}}}
lignes, bloc, rates = um.fixed_income(cfg, {}, LONG, ancien, "2025-01-01", precedent)
par = {l["symbole"]: l for l in lignes}
assert list(par) == ["FR2Y-FR", "FR10Y-FR", "DE10Y-DE", "CH10Y-CH"], list(par)
fr = par["FR10Y-FR"]
assert fr["cours"] == 4.4895 and fr["date_cours"] == "2026-12-07" and fr["cloture_precedente"] == 4.47 and "source" not in fr and "erreur" not in fr
assert fr["nom"] == "France · taux à 10 ans" and fr["court"] == "France · 10 ans" and fr["pays"] == "FR" and fr["maturite"] == "10A"
assert fr["sous_groupe"] == "Emprunts d'État · G7" and fr["devise"] == "%"
de = par["DE10Y-DE"]
assert de["source"] == "Bundesbank (secours)" and de["cours"] == 3.31 and de["date_cours"] == "2026-12-04", de
ch = par["CH10Y-CH"]
assert ch["erreur"] == "non rafraîchi" and ch["cours"] == 0.58 and ch["sous_groupe"] == "Emprunts d'État · autres pays"
assert rates == ["CH10Y-CH"], rates
assert [p["code"] for p in bloc["pays"]] == ["FR", "DE", "CH"] and bloc["maturites"] == ["2A", "10A"]
c = bloc["courbes"]["FR"]
assert c["date"] == "2026-12-07" and [p["m"] for p in c["points"]] == ["2A", "10A"] and c["points"][1]["v"] == round(4.4895, 3), c  # courbe arrondie à 3 décimales
assert c["date_mois"] == "2026-11-06" and [p["v"] for p in c["points_mois"]] == [3.3, 4.3], c
assert "DE" not in bloc["courbes"], "une seule maturité : pas de courbe"
assert bloc["courbes"]["CH"].get("ancienne") is True, "CNBC muet : la dernière courbe connue est gardée et signalée"
assert um.fixed_income({}, {}, LONG, {}, "2025-01-01", {}) == ([], None, [])
print("fixed income de bout en bout : 13 tests OK")

# ---------- ligne d'une valeur ----------
base = {"symbole": "X", "nom": "X", "devise": "%"}
l = um.construire_ligne(base, ([("2024-01-02", 1.0), ("2026-12-04", 2.0)], None, "FRED (Fed de Saint-Louis)"), {}, "2026-01-01")
assert l["cours"] == 2.0 and l["cloture_precedente"] == 1.0 and l["source"] == "FRED (Fed de Saint-Louis)", "un seul point récent : on garde les deux derniers"
assert um.construire_ligne(base, None, {}, "2026-01-01")["erreur"] == "indisponible"
print("ligne d'une valeur : 2 tests OK")

# ---------- equity : valeurs individuelles ----------
assert um.devise_action("NVDA") == "USD" and um.devise_action("MC.PA") == "EUR" and um.devise_action("NDA-FI.HE") == "EUR" and um.devise_action("X.L") == ""
lus = []
def faux_lire_valeur(s, secours, jours):
    lus.append(s)
    if s == "KO.PA":
        return None
    return ([("2026-12-03", 10.0), ("2026-12-04", 11.0)], "2026-12-04T17:35+01:00", s)
um.lire_valeur = faux_lire_valeur
cfg_eq = {"univers": [
    {"id": "cac40", "nom": "CAC 40", "indice": "^FCHI", "carte": "cac40", "complet": True, "valeurs": [
        {"symbole": "MC.PA", "nom": "LVMH", "secteur": "Luxe"}, {"symbole": "KO.PA", "nom": "Absente", "secteur": "Autre"}]},
    {"id": "es50", "nom": "Euro Stoxx 50", "valeurs": [{"symbole": "MC.PA", "nom": "LVMH", "secteur": "Luxe"}, {"symbole": "SAP.DE", "nom": "SAP", "secteur": "Tech"}]},
    {"id": "vide", "nom": "Sans valeurs", "valeurs": []}]}
lignes, bloc, rates, points = um.equity(cfg_eq, LONG, {"KO.PA": {"symbole": "KO.PA", "cours": 5.0}}, "2025-01-01")
assert sorted(lus) == ["KO.PA", "MC.PA", "SAP.DE"], "une valeur de deux univers n'est lue qu'une fois"
par = {l["symbole"]: l for l in lignes}
mc = par["MC.PA"]
assert mc["univers"] == ["cac40", "es50"] and mc["sous_groupe"] == "CAC 40" and mc["groupe"] == "Actions" and mc["devise"] == "EUR" and mc["secteur"] == "Luxe"
assert mc["cours"] == 11.0 and mc["variation_pct"] == 10.0 and mc["heure_cours"] == "2026-12-04T17:35+01:00" and "source" not in mc
assert par["SAP.DE"]["sous_groupe"] == "Euro Stoxx 50" and par["KO.PA"]["erreur"] == "non rafraîchi" and par["KO.PA"]["cours"] == 5.0
assert rates == ["KO.PA"] and sorted(points) == ["MC.PA", "SAP.DE"]
assert [u["id"] for u in bloc["univers"]] == ["cac40", "es50"] and bloc["univers"][0]["indice"] == "^FCHI" and bloc["univers"][0]["complet"] is True
assert bloc["univers"][1]["valeurs"] == [{"symbole": "MC.PA", "secteur": "Luxe"}, {"symbole": "SAP.DE", "secteur": "Tech"}] and "indice" not in bloc["univers"][1]
assert um.equity({}, LONG, {}, "2025-01-01") == ([], None, [], {})
print("equity : 9 tests OK")
