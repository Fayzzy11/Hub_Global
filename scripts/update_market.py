#!/usr/bin/env python3
"""Robot de mise à jour du marché.

Lit config/tickers.json, config/taux.json, config/actions.json et config/indices.json, puis écrit :
- data/market.json : chaque valeur suivie avec environ un an de clôtures, les courbes des taux
  (Trésor américain et zone euro AAA de la BCE), le bloc « fixed_income » (taux souverains par pays et
  courbe de chaque pays, aujourd'hui et il y a un mois) et le bloc « actions » (univers de valeurs
  individuelles : CAC 40, Euro Stoxx 50, grandes valeurs américaines) ;
- data/heatmap.json : la variation du jour des valeurs des cartes de marché.

Sources :
- Yahoo Finance (yfinance) : actions, indices, devises, matières premières, crypto. Différé d'environ
  15 minutes, sans garantie. Chaque valeur est demandée séparément, et son dernier point est le dernier
  cours affiché par Yahoo, daté sur sa place de cotation.
- CNBC (quote.cnbc.com, ts-api.cnbc.com) : taux souverains de chaque pays de config/taux.json, toutes
  maturités, avec environ deux ans de clôtures. Source non officielle, différée, sans garantie. Si un taux
  ne répond pas, la source officielle du pays prend le relais quand il y en a une (Trésor américain,
  Bundesbank, Banque d'Angleterre, ministère des Finances du Japon, Banque du Canada).
- Trésor américain (home.treasury.gov) : courbe officielle des taux, publiée chaque jour ouvré vers 22 h (Paris).
- Banque centrale européenne (data-api.ecb.europa.eu) : courbe des emprunts d'État AAA de la zone euro,
  €STR et taux directeurs, publiés chaque jour ouvré pour la veille.
- FRED (Fed de Saint-Louis), Banque d'Angleterre, Banque du Japon, Banque du Canada : taux directeurs,
  spreads de crédit (indices ICE BofA), points morts d'inflation et taux réels, selon config/tickers.json.

Si une valeur ne répond pas, ses symboles de secours sont essayés, puis l'ancienne donnée est gardée et
signalée. Si rien ne répond, les fichiers ne sont pas touchés.
"""
import csv
import datetime as dt
import io
import json
import math
import os
import pathlib
import sys
import time
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from zoneinfo import ZoneInfo

RACINE = pathlib.Path(__file__).resolve().parent.parent
PARIS = ZoneInfo("Europe/Paris")
# Adresse de l'app dans le message Discord : variable de dépôt ADRESSE_APP (Settings > Secrets and variables >
# Actions > Variables). Aucune adresse n'est écrite dans le code : sans la variable, le message n'a pas de lien.
ADRESSE_APP = (os.environ.get("ADRESSE_APP") or "").strip()
RESUME_DEFAUT = ["^FCHI", "^STOXX50E", "^GSPC", "^NDX", "^N225", "EURUSD=X", "^TNX", "GC=F", "BZ=F", "BTC-USD"]
OUVRIERS = 4  # valeurs demandées en parallèle à Yahoo

# Maturités affichées sur les courbes (libellé, durée en années)
MAT_TRESOR = [("1 Mo", "1M", 1 / 12), ("2 Mo", "2M", 2 / 12), ("3 Mo", "3M", .25), ("6 Mo", "6M", .5), ("1 Yr", "1A", 1), ("2 Yr", "2A", 2),
              ("3 Yr", "3A", 3), ("5 Yr", "5A", 5), ("7 Yr", "7A", 7), ("10 Yr", "10A", 10), ("20 Yr", "20A", 20), ("30 Yr", "30A", 30)]
MAT_BCE = [("SR_3M", "3M", .25), ("SR_6M", "6M", .5), ("SR_1Y", "1A", 1), ("SR_2Y", "2A", 2), ("SR_3Y", "3A", 3), ("SR_5Y", "5A", 5),
           ("SR_7Y", "7A", 7), ("SR_10Y", "10A", 10), ("SR_15Y", "15A", 15), ("SR_20Y", "20A", 20), ("SR_30Y", "30A", 30)]
CLE_BCE = "YC/B.U2.EUR.4F.G_N_A.SV_C_YM."


def lire(chemin, defaut):
    try:
        return json.loads((RACINE / chemin).read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return defaut


def ecrire(chemin, objet):
    """Écriture atomique : le fichier n'est remplacé que s'il est complet."""
    cible = RACINE / chemin
    cible.parent.mkdir(parents=True, exist_ok=True)
    tmp = cible.with_suffix(".tmp")
    tmp.write_text(json.dumps(objet, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    os.replace(tmp, cible)


def arrondi(x):
    return round(x, 4 if abs(x) < 20 else 2)


# ---------------------------------------------------------------- Yahoo

def serie(symbole, jours):
    """Renvoie ([(date ISO, clôture), ...], heure ISO du dernier cours), ou None si Yahoo ne répond pas.
    « jours » : profondeur demandée en jours calendaires (une date de début passe partout, alors que
    certaines valeurs refusent les périodes toutes faites comme « 6mo »)."""
    import yfinance as yf

    debut = (dt.date.today() - dt.timedelta(days=jours)).isoformat()
    for essai in (1, 2, 3):
        try:
            valeur = yf.Ticker(symbole)
            histo = valeur.history(start=debut, interval="1d", auto_adjust=False)
            if histo is None or len(histo) < 2:  # certains contrats (gaz TTF…) répondent mieux à une période toute faite
                histo = valeur.history(period="1y" if jours > 30 else "1mo", interval="1d", auto_adjust=False)
            meta = valeur.history_metadata or {}
            break
        except Exception as e:  # réseau, quota, cache occupé : on réessaie, puis on abandonne cette valeur
            print(f"{symbole} : essai {essai} en échec ({e})", file=sys.stderr)
            time.sleep(2 * essai)
    else:
        return None
    points = []
    if histo is not None and not histo.empty and "Close" in histo:
        points = [(d.date().isoformat(), float(v)) for d, v in histo["Close"].dropna().items() if math.isfinite(float(v))]
    # Dernier cours affiché par Yahoo : il fait foi pour le dernier point (l'historique seul a parfois une séance de retard)
    prix, quand = meta.get("regularMarketPrice"), meta.get("regularMarketTime")
    heure = None
    try:
        if isinstance(quand, (int, float)):
            quand = dt.datetime.fromtimestamp(quand, ZoneInfo(meta.get("exchangeTimezoneName") or "UTC"))
        if quand is not None and prix is not None and math.isfinite(float(prix)) and float(prix) > 0:
            jour, heure = quand.date().isoformat(), quand.isoformat(timespec="minutes")
            if points and jour < points[-1][0]:  # dernier cours affiché plus ancien que l'historique : l'historique fait foi
                heure = None
            else:
                points = [p for p in points if p[0] < jour] + [(jour, float(prix))]
    except (TypeError, ValueError, KeyError) as e:
        print(f"{symbole} : dernier cours illisible ({e}), historique seul utilisé", file=sys.stderr)
    if len(points) < 2:
        print(f"{symbole} : réponse vide ou trop courte ({len(points)} point)", file=sys.stderr)
        return None
    return points, heure


def lire_valeur(symbole, secours, jours):
    """Essaie le symbole, puis ses symboles de secours. Renvoie (points, heure, symbole qui a répondu) ou None."""
    for s in [symbole, *secours]:
        r = serie(s, jours)
        if r:
            return r[0], r[1], s
    return None


# ---------------------------------------------------------------- Trésor américain et BCE

def telecharger(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (hub-robot)", "Accept": "text/csv,*/*"})
    for essai in (1, 2, 3):
        try:
            return urllib.request.urlopen(req, timeout=45).read().decode("utf-8", "replace")
        except Exception as e:
            print(f"{url[:90]} : essai {essai} en échec ({e})", file=sys.stderr)
            time.sleep(3 * essai)
    return None


def tresor():
    """Courbe officielle du Trésor américain : {colonne: [(date ISO, taux), ...]} sur l'année en cours et la précédente."""
    an, lignes = dt.date.today().year, []
    for a in (an - 1, an):
        t = telecharger(f"https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rates.csv/{a}/all"
                        f"?type=daily_treasury_yield_curve&field_tdr_date_value={a}&page&_format=csv")
        if t:
            lignes += list(csv.DictReader(io.StringIO(t)))
    series = {}
    for l in lignes:
        try:
            m, j, a = l["Date"].split("/")
            d = f"{a}-{m}-{j}"
        except (KeyError, ValueError):
            continue
        for k, v in l.items():
            if k != "Date" and v not in (None, "", "N/A"):
                try:
                    series.setdefault(k, []).append((d, float(v)))
                except ValueError:
                    pass
    return {k: sorted(set(v)) for k, v in series.items()}


def bce(cles, jours):
    """Séries de la BCE : {clé « JEU/SÉRIE » : [(date ISO, valeur), ...]}. Une requête par jeu de données."""
    debut = (dt.date.today() - dt.timedelta(days=jours)).isoformat()
    par_jeu, sortie = {}, {}
    for c in cles:
        jeu, s = c.split("/", 1)
        par_jeu.setdefault(jeu, set()).add(s)
    for jeu, S in par_jeu.items():
        # Les séries d'un même jeu ne diffèrent que par leur dernier élément : on les regroupe avec « + »
        racines = {}
        for s in S:
            tete, _, fin = s.rpartition(".")
            racines.setdefault(tete, []).append(fin)
        for tete, fins in racines.items():
            t = telecharger(f"https://data-api.ecb.europa.eu/service/data/{jeu}/{tete}.{'+'.join(sorted(fins))}?startPeriod={debut}&format=csvdata")
            if not t:
                continue
            for l in csv.DictReader(io.StringIO(t)):
                try:
                    k = l["KEY"].split(".", 1)[1]
                    sortie.setdefault(f"{jeu}/{k}", []).append((l["TIME_PERIOD"], float(l["OBS_VALUE"])))
                except (KeyError, ValueError, IndexError):
                    pass
    return {k: sorted(v) for k, v in sortie.items()}


def courbe(nom, source, maturites, series):
    """Courbe du dernier jour connu et celle d'il y a environ un mois."""
    dates = sorted({d for m in maturites for d, _ in series.get(m[0], [])})
    if not dates:
        return None
    der = dates[-1]
    cible = (dt.date.fromisoformat(der) - dt.timedelta(days=30)).isoformat()
    avant = max([d for d in dates if d <= cible], default=None)

    def points(jour):
        P = []
        for cle, lib, ans in maturites:
            v = dict(series.get(cle, [])).get(jour)
            if v is not None:
                P.append({"m": lib, "a": round(ans, 4), "v": round(v, 3)})
        return P
    return {"nom": nom, "source": source, "date": der, "points": points(der), "date_mois": avant, "points_mois": points(avant) if avant else []}


# ---------------------------------------------------------------- Autres sources officielles (taux directeurs, crédit, inflation, secours)

NOMS_SOURCES = {"tresor": "Trésor américain", "bce": "BCE", "fred": "FRED (Fed de Saint-Louis)", "boe": "Banque d'Angleterre",
                "boc": "Banque du Canada", "boj": "Banque du Japon", "bundesbank": "Bundesbank", "mof": "ministère des Finances du Japon"}
MOIS_EN = {m: i for i, m in enumerate(["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], 1)}
MOF = "https://www.mof.go.jp/english/policy/jgbs/reference/interest_rate/"


def taux_lu(v):
    """Taux lu dans une source (« 4.2245% », « 3,10 », « . ») : nombre fini et plausible (entre −5 et 40), sinon None."""
    try:
        x = float(str(v).replace("%", "").replace(",", ".").strip())
    except (TypeError, ValueError):
        return None
    return x if math.isfinite(x) and -5 < x < 40 else None


def ouvres(pts):
    """Jours ouvrés seulement (certaines sources publient aussi le samedi et le dimanche), un point par jour, dans l'ordre."""
    garde = {}
    for d, v in pts:
        try:
            if v is not None and dt.date.fromisoformat(d).weekday() < 5:
                garde[d] = v
        except (TypeError, ValueError):
            pass
    return sorted(garde.items())


def officiels(source, codes, jours):
    """Séries d'une source officielle : {code: [(date ISO, taux), ...]} depuis « jours » jours.
    fred : identifiant FRED ; boe : code de la base de la Banque d'Angleterre ; boc : série Valet de la Banque du
    Canada ; boj : « base/code » de la Banque du Japon ; bundesbank : maturité de la courbe des Bund (R10XX…) ;
    mof : colonne du fichier du ministère des Finances du Japon (10Y…)."""
    debut = dt.date.today() - dt.timedelta(days=jours)
    sortie = {}

    def ajouter(code, jour, valeur):
        sortie.setdefault(code, []).append((jour, taux_lu(valeur)))
    try:
        if source == "fred":  # une requête par série : FRED renvoie un zip quand on en demande plusieurs
            for c in codes:
                for l in list(csv.reader(io.StringIO(telecharger(f"https://fred.stlouisfed.org/graph/fredgraph.csv?id={urllib.parse.quote(c)}&cosd={debut}") or "")))[1:]:
                    if len(l) >= 2:
                        ajouter(c, l[0], l[1])
        elif source == "bundesbank":
            t = telecharger("https://api.statistiken.bundesbank.de/rest/data/BBSIS/D.I.ZST.ZI.EUR.S1311.B.A604."
                            f"{'+'.join(codes)}.R.A.A._Z._Z.A?startPeriod={debut}&format=sdmx_csv")
            for l in csv.DictReader(io.StringIO((t or "").lstrip("﻿")), delimiter=";"):
                ajouter(l.get("BBK_SEIS_MATURITY"), l.get("TIME_PERIOD"), l.get("OBS_VALUE"))
        elif source == "boe":
            depuis = f"{debut.day:02d}/{list(MOIS_EN)[debut.month - 1]}/{debut.year}"
            t = telecharger("https://www.bankofengland.co.uk/boeapps/database/_iadb-fromshowcolumns.asp?csv.x=yes"
                            f"&Datefrom={depuis}&Dateto=now&SeriesCodes={','.join(codes)}&CSVF=TN&UsingCodes=Y&VPD=Y&VFD=N")
            for l in csv.DictReader(io.StringIO(t or "")):
                try:
                    j, m, a = (l.get("DATE") or "").split(" ")
                    jour = dt.date(int(a), MOIS_EN[m], int(j)).isoformat()
                except (ValueError, KeyError):
                    continue
                for c in codes:
                    ajouter(c, jour, l.get(c))
        elif source == "boc":
            t = telecharger(f"https://www.bankofcanada.ca/valet/observations/{','.join(codes)}/json?start_date={debut}")
            for o in json.loads(t)["observations"] if t else []:
                for c in codes:
                    ajouter(c, o.get("d"), (o.get(c) or {}).get("v"))
        elif source == "boj":
            for c in codes:
                base, code = c.split("/", 1)
                t = telecharger(f"https://www.stat-search.boj.or.jp/api/v1/getDataCode?format=csv&lang=en&db={base}&code={code}&startDate={debut:%Y%m}")
                for l in csv.reader(io.StringIO(t or "")):
                    if len(l) >= 8 and l[0] == code and len(l[6]) == 8 and l[6].isdigit():
                        ajouter(c, f"{l[6][:4]}-{l[6][4:6]}-{l[6][6:]}", l[7])
        elif source == "mof":  # historique (jusqu'au mois dernier), puis le mois en cours
            for url in (MOF + "historical/jgbcme_all.csv", MOF + "jgbcme.csv"):
                lignes = list(csv.reader(io.StringIO(telecharger(url) or "")))
                entete = next((l for l in lignes if l and l[0].strip() == "Date"), None)
                if not entete:
                    continue
                col = {c: entete.index(c) for c in codes if c in entete}
                for l in lignes:
                    try:
                        a, m, j = (int(x) for x in l[0].split("/"))
                        jour = dt.date(a, m, j)
                    except (ValueError, IndexError):
                        continue
                    if jour >= debut:
                        for c, i in col.items():
                            ajouter(c, jour.isoformat(), l[i] if i < len(l) else None)
    except Exception as e:  # une source illisible ne doit pas arrêter le passage : ses valeurs gardent leur dernière donnée
        print(f"{NOMS_SOURCES.get(source, source)} : réponse illisible ({type(e).__name__} : {e})", file=sys.stderr)
    return {c: ouvres([p for p in v if p[0] and p[0] >= debut.isoformat()]) for c, v in sortie.items() if c}


# ---------------------------------------------------------------- Fixed income : taux souverains par pays (CNBC)

# Maturités : code de l'app → (code CNBC, durée en années, libellé)
MATURITES = {"1M": ("1M", 1 / 12, "1 mois"), "3M": ("3M", .25, "3 mois"), "6M": ("6M", .5, "6 mois"), "1A": ("1Y", 1, "1 an"),
             "2A": ("2Y", 2, "2 ans"), "3A": ("3Y", 3, "3 ans"), "5A": ("5Y", 5, "5 ans"), "7A": ("7Y", 7, "7 ans"),
             "10A": ("10Y", 10, "10 ans"), "20A": ("20Y", 20, "20 ans"), "30A": ("30Y", 30, "30 ans")}
CNBC_COTES = "https://quote.cnbc.com/quote-html-webservice/restQuote/symbolType/symbol?requestMethod=itv&noform=1&partnerId=2&fund=1&exthrs=1&output=json&events=1&symbols="
CNBC_HISTO = "https://ts-api.cnbc.com/harmony/app/charts/1Y.json?symbol="
BUDGET_CNBC = 300  # secondes au plus pour les historiques : au-delà, les taux restants passent au secours


def cnbc_cotations(symboles):
    """Dernières cotations de CNBC : {symbole: (date ISO, taux)}, par paquets de 40. Une maturité que CNBC ne cote
    pas pour un pays est simplement absente."""
    sortie = {}
    for i in range(0, len(symboles), 40):
        t = telecharger(CNBC_COTES + urllib.parse.quote("|".join(symboles[i:i + 40]), safe=""))
        try:
            cotes = json.loads(t)["FormattedQuoteResult"]["FormattedQuote"] if t else []
        except (ValueError, KeyError, TypeError):
            print("CNBC : cotations illisibles", file=sys.stderr)
            cotes = []
        for c in cotes if isinstance(cotes, list) else [cotes]:
            v, jour = taux_lu(c.get("last")), str(c.get("last_time") or "")[:10]
            if v is not None and c.get("symbol") and ouvres([(jour, v)]):
                sortie[c["symbol"]] = (jour, v)
    return sortie


def cnbc_historique(symbole):
    """Clôtures quotidiennes de CNBC (environ deux ans) : [(date ISO, taux), ...], ou [] si rien n'arrive."""
    for essai in (1, 2, 3):
        t = telecharger(CNBC_HISTO + urllib.parse.quote(symbole, safe=""))
        if t is None:  # le réseau ne répond pas (telecharger a déjà réessayé) : inutile d'insister
            return []
        try:
            barres = json.loads(t)["barData"]["priceBars"]
            break
        except (ValueError, KeyError, TypeError):  # réponse coupée en route : on la redemande
            print(f"{symbole} : historique CNBC illisible (essai {essai})", file=sys.stderr)
            time.sleep(2 * essai)
    else:
        return []
    pts = []
    for b in barres or []:
        j = str(b.get("tradeTime") or "")[:8]
        if len(j) == 8 and j.isdigit():
            pts.append((f"{j[:4]}-{j[4:6]}-{j[6:]}", taux_lu(b.get("close"))))
    return ouvres(pts)


def avec_cotation(pts, cote):
    """Historique complété par la dernière cotation, qui fait foi pour son jour (comme le dernier cours de Yahoo)."""
    if cote and ouvres([cote]) and (not pts or cote[0] >= pts[-1][0]):
        return [p for p in pts if p[0] < cote[0]] + [cote]
    return pts


def courbe_recente(nom, par_maturite, source="CNBC"):
    """Courbe d'un pays : dernier taux de chaque maturité (s'il date de moins de 5 jours) et taux d'il y a un mois."""
    vivants = {m: pts for m, pts in par_maturite.items() if pts and m in MATURITES}
    if not vivants:
        return None
    der = max(pts[-1][0] for pts in vivants.values())
    jour = dt.date.fromisoformat(der)
    recent, cible, plancher = ((jour - dt.timedelta(days=n)).isoformat() for n in (5, 30, 37))
    ordre = sorted(vivants, key=lambda m: MATURITES[m][1])

    def point(m, v):
        return {"m": m, "a": round(MATURITES[m][1], 4), "v": round(v, 3)}
    points = [point(m, vivants[m][-1][1]) for m in ordre if vivants[m][-1][0] >= recent]
    if len(points) < 2:
        return None
    mois = {m: max((p for p in vivants[m] if plancher <= p[0] <= cible), default=None) for m in ordre}
    points_mois = [point(m, mois[m][1]) for m in ordre if mois[m]]
    return {"nom": nom, "source": source, "date": der, "points": points,
            "date_mois": max((p[0] for p in mois.values() if p), default=None) if len(points_mois) >= 2 else None,
            "points_mois": points_mois if len(points_mois) >= 2 else []}


def fixed_income(cfg, T, jours, ancien, limite, precedent):
    """Taux souverains de config/taux.json. Renvoie (lignes pour le tableau des valeurs, bloc « fixed_income »,
    symboles sans réponse). Un taux que CNBC ne donne pas passe à la source officielle du pays, sinon garde sa
    dernière valeur connue (signalée)."""
    pays = [p for p in cfg.get("pays", []) if p.get("code") and p.get("nom") and "{m}" in str(p.get("cnbc", ""))]
    if not pays:
        return [], None, []
    tableau = [m for m in cfg.get("maturites_tableau", ["2A", "5A", "10A", "30A"]) if m in MATURITES]
    sur_courbe = [m for m in cfg.get("maturites_courbe", list(MATURITES)) if m in MATURITES]

    def du_tableau(p):
        return [m for m in p.get("maturites", tableau) if m in MATURITES]
    sym = {(p["code"], m): p["cnbc"].replace("{m}", MATURITES[m][0]) for p in pays for m in dict.fromkeys(sur_courbe + du_tableau(p))}
    cotes = cnbc_cotations(list(sym.values()))
    fin = time.time() + BUDGET_CNBC
    a_lire = [s for s in sym.values() if s in cotes]
    with ThreadPoolExecutor(OUVRIERS) as pool:
        histo = dict(zip(a_lire, pool.map(lambda s: cnbc_historique(s) if time.time() < fin else [], a_lire)))
    S = {s: avec_cotation(histo.get(s, []), cotes.get(s)) for s in sym.values()}
    print(f"CNBC : {len(cotes)} taux cotés sur {len(sym)} demandés, {sum(len(v) >= 2 for v in S.values())} avec historique")

    # Secours officiels, seulement pour les taux du tableau que CNBC n'a pas donnés
    besoins = {}
    for p in pays:
        o = p.get("officiel") or {}
        for m in du_tableau(p):
            code = (o.get("maturites") or {}).get(m)
            if len(S[sym[(p["code"], m)]]) < 2 and o.get("source") and code:
                besoins.setdefault(o["source"], set()).add(code)
    secours = {src: ({c: ouvres(T.get(c, [])) for c in codes} if src == "tresor" else officiels(src, sorted(codes), jours))
               for src, codes in besoins.items()}

    lignes, rates = [], []
    for p in pays:
        o = p.get("officiel") or {}
        for m in du_tableau(p):
            s = sym[(p["code"], m)]
            base = {"symbole": s, "nom": f"{p['nom']} · taux à {MATURITES[m][2]}", "court": f"{p['nom']} · {MATURITES[m][2]}",
                    "devise": "%", "groupe": "Taux et obligations",
                    "sous_groupe": "Emprunts d'État · G7" if p.get("zone") == "G7" else "Emprunts d'État · autres pays",
                    "pays": p["code"], "maturite": m}
            r = (S[s], None, s) if len(S[s]) >= 2 else None
            if not r:
                pts = secours.get(o.get("source"), {}).get((o.get("maturites") or {}).get(m), [])
                r = (pts, None, f"{NOMS_SOURCES.get(o.get('source'), o.get('source'))} (secours)") if len(pts) >= 2 else None
            if not r:
                rates.append(s)
            lignes.append(construire_ligne(base, r, ancien, limite))

    anciennes = (precedent.get("fixed_income") or {}).get("courbes") or {}
    courbes = {}
    for p in pays:
        c = courbe_recente(p["nom"], {m: S[sym[(p["code"], m)]] for m in sur_courbe})
        if c:
            courbes[p["code"]] = c
        elif p["code"] in anciennes:
            courbes[p["code"]] = {**anciennes[p["code"]], "ancienne": True}
    bloc = {"source": "CNBC (cotations différées, non garanties)",
            "secours": "Trésor américain, Bundesbank, Banque d'Angleterre, ministère des Finances du Japon, Banque du Canada",
            "maturites": tableau, "pays": [{k: p[k] for k in ("code", "nom", "zone", "euro") if k in p} for p in pays], "courbes": courbes}
    return lignes, bloc, rates


# ---------------------------------------------------------------- Equity : valeurs individuelles (Yahoo)

PLACES_EURO = ("PA", "DE", "AS", "MI", "MC", "BR", "HE", "IR", "LS", "VI")


def devise_action(symbole):
    """Devise d'une action d'après sa place de cotation (suffixe Yahoo) : sans suffixe, une valeur américaine."""
    if "." not in symbole:
        return "USD"
    return "EUR" if symbole.rsplit(".", 1)[1] in PLACES_EURO else ""


def equity(cfg, jours, ancien, limite):
    """Valeurs individuelles de config/actions.json, avec environ un an de clôtures. Renvoie (lignes pour le tableau
    des valeurs, bloc « actions », symboles sans réponse, {symbole: points} réutilisés pour les cartes de marché).
    Une valeur présente dans plusieurs univers n'est lue qu'une fois."""
    univers = [u for u in cfg.get("univers", []) if u.get("id") and u.get("nom") and u.get("valeurs")]
    if not univers:
        return [], None, [], {}
    fiches = {}
    for u in univers:
        for v in u["valeurs"]:
            if v.get("symbole"):
                f = fiches.setdefault(v["symbole"], {"nom": v.get("nom") or v["symbole"], "secteur": v.get("secteur") or "", "sg": u["nom"], "univers": []})
                f["univers"].append(u["id"])
    symboles = list(fiches)
    with ThreadPoolExecutor(OUVRIERS) as pool:
        reponses = dict(zip(symboles, pool.map(lambda s: lire_valeur(s, [], jours), symboles)))
    lignes, rates, points = [], [], {}
    for s in symboles:
        f, r = fiches[s], reponses[s]
        base = {"symbole": s, "nom": f["nom"], "devise": devise_action(s), "groupe": "Actions", "sous_groupe": f["sg"],
                "secteur": f["secteur"], "univers": f["univers"]}
        if r:
            points[s] = r[0]
        else:
            rates.append(s)
        lignes.append(construire_ligne({k: v for k, v in base.items() if v}, r, ancien, limite))
    bloc = {"source": "Yahoo Finance (différé d'environ 15 minutes, non garanti)",
            "univers": [{**{k: u[k] for k in ("id", "nom", "indice", "carte", "complet") if u.get(k)},
                         "valeurs": [{"symbole": v["symbole"], "secteur": v.get("secteur") or ""} for v in u["valeurs"] if v.get("symbole")]} for u in univers]}
    return lignes, bloc, rates, points


# ---------------------------------------------------------------- Message Discord

def nombre(x):
    """Nombre à la française : 8 361,36."""
    return f"{x:,.{4 if abs(x) < 20 else 2}f}".replace(",", " ").replace(".", ",")


def creneau(iso):
    """Tranche de la journée (heure de Paris) : au plus un message Discord par tranche."""
    try:
        d = dt.datetime.fromisoformat(iso).astimezone(PARIS)
    except (TypeError, ValueError):
        return None
    return d.date().isoformat(), (0 if d.hour < 11 else 1 if d.hour < 15 else 2 if d.hour < 19 else 3)


def preparer_message(avant, maintenant, lignes, choix, rates):
    """Prépare le message Discord dans le fichier indiqué par MESSAGE_DISCORD (le workflow l'envoie après l'enregistrement).
    Un message par tranche de la journée : matin, midi, après-midi, soir."""
    cible = os.environ.get("MESSAGE_DISCORD")
    if not cible or (creneau(avant) == creneau(maintenant) and not os.environ.get("FORCER_MESSAGE")):
        return
    par = {l["symbole"]: l for l in lignes}

    def trait(l):
        if l["devise"] == "%":  # un taux : variation en points de base
            ecart = (l["cours"] - l["cloture_precedente"]) * 100
            return f"{l['nom']} **{l['cours']:.2f} %** ({'+' if ecart >= 0 else '−'}{abs(ecart):.0f} pb)".replace(".", ",")
        v = l["variation_pct"]
        return f"{l['nom']} **{nombre(l['cours'])}** ({'+' if v >= 0 else '−'}{f'{abs(v):.2f}'.replace('.', ',')} %)"

    cites = [trait(par[s]) for s in choix if s in par and par[s].get("cours") is not None and par[s].get("variation_pct") is not None and not par[s].get("erreur")]
    quand = dt.datetime.fromisoformat(maintenant)
    texte = f"**Marché mis à jour** · {quand:%d/%m} à {quand:%H:%M}\n" + "\n".join("• " + c for c in cites)
    if rates:
        texte += f"\nSans réponse : {', '.join(rates)}"
    if ADRESSE_APP:
        texte += f"\n<{ADRESSE_APP}>"
    pathlib.Path(cible).write_text(json.dumps({"username": "Hub · Marché", "content": texte[:1900]}, ensure_ascii=False), encoding="utf-8")
    print("Message Discord préparé.")


# ---------------------------------------------------------------- Programme

def compacter(pts):
    """Historique compact : une date de départ, puis l'écart en jours et la clôture de chaque séance."""
    d0 = dt.date.fromisoformat(pts[0][0])
    return {"d0": pts[0][0], "j": [(dt.date.fromisoformat(d) - d0).days for d, _ in pts], "c": [arrondi(c) for _, c in pts]}


def construire_ligne(base, r, ancien, limite):
    """Ligne de data/market.json pour une valeur. r : (points, heure du dernier cours, source) ou None si rien n'a
    répondu ; dans ce cas, la dernière donnée connue est gardée et signalée."""
    s = base["symbole"]
    if r:
        pts, heure, source = r
        recents = [p for p in pts if p[0] >= limite]
        pts = recents if len(recents) >= 2 else pts[-2:]
        dernier, avant = pts[-1][1], pts[-2][1]
        ligne = {**base, "cours": arrondi(dernier), "variation_pct": round((dernier / avant - 1) * 100, 2) if avant else None,
                 "cloture_precedente": arrondi(avant), "date_cours": pts[-1][0], "heure_cours": heure, "h": compacter(pts)}
        if source not in (s, None):
            ligne["source"] = source  # symbole de secours, ou source officielle
        return ligne
    if s in ancien:  # on garde la dernière donnée connue, en le signalant
        return {**ancien[s], **base, "erreur": "non rafraîchi"}
    return {**base, "cours": None, "variation_pct": None, "erreur": "indisponible"}


def passage_de_nuit(quand=None, manuel=None):
    """Garde-fou : GitHub lance parfois les passages programmés avec plusieurs heures de retard (jusqu'à 4 h du
    matin). Un passage programmé qui tombe la nuit (avant 7 h ou à partir de 23 h, heure de Paris) ne fait rien.
    Un lancement à la main ou par l'app (FORCER_MESSAGE=1) passe toujours."""
    quand = quand or dt.datetime.now(PARIS)
    manuel = bool(os.environ.get("FORCER_MESSAGE")) if manuel is None else manuel
    h = quand.astimezone(PARIS).hour
    return not manuel and (h < 7 or h >= 23)


def main():
    if passage_de_nuit():
        print("Passage programmé tombé la nuit (retard de GitHub) : rien à faire.")
        return 0
    debut_passage = time.time()
    cfg = lire("config/tickers.json", {})
    suivis = [t for t in cfg.get("tickers", []) if t.get("symbole")]
    indices = lire("config/indices.json", {}).get("indices", [])
    garde = int(cfg.get("historique_jours", 375))  # jours calendaires d'historique gardés (375 : un an et un peu plus)
    profondeur = garde + 5
    limite = (dt.date.today() - dt.timedelta(days=garde)).isoformat()
    maintenant = dt.datetime.now(PARIS).isoformat(timespec="minutes")

    # ---------- sources officielles des taux ----------
    T = tresor()  # sert aussi à la courbe des taux américains
    cles_bce = sorted({t["serie"] for t in suivis if t.get("source") == "bce"} | {CLE_BCE + m[0] for m in MAT_BCE})
    B = bce(cles_bce, profondeur)
    besoins = {}  # autres sources officielles des valeurs suivies (taux directeurs, crédit, inflation)
    for t in suivis:
        if t.get("source") in ("fred", "boe", "boc", "boj") and t.get("serie"):
            besoins.setdefault(t["source"], set()).add(t["serie"])
    O = {src: officiels(src, sorted(codes), profondeur) for src, codes in besoins.items()}
    print(f"Trésor : {len(T)} maturités ; BCE : {len(B)} séries ; autres sources : " + (", ".join(f"{NOMS_SOURCES[s]} {len(v)}" for s, v in O.items()) or "aucune"))

    # ---------- tableau : data/market.json ----------
    precedent = lire("data/market.json", {})
    ancien = {} if precedent.get("exemple") else {t["symbole"]: t for t in precedent.get("tickers", [])}  # les exemples fictifs ne sont jamais gardés

    def obtenir(t):
        src = t.get("source")
        if src == "tresor":
            pts = T.get(t.get("colonne", ""), [])
            return (pts, None, "Trésor américain") if len(pts) >= 2 else None
        if src == "bce":
            pts = ouvres(B.get(t.get("serie", ""), []))
            return (pts, None, "BCE") if len(pts) >= 2 else None
        if src in O:
            pts = O[src].get(t.get("serie", ""), [])
            return (pts, None, NOMS_SOURCES[src]) if len(pts) >= 2 else None
        if src:
            return None
        return lire_valeur(t["symbole"], t.get("secours", []), profondeur)

    with ThreadPoolExecutor(OUVRIERS) as pool:
        reponses = list(pool.map(obtenir, suivis))
    lignes, rates = [], []
    for t, r in zip(suivis, reponses):
        base = {k: t[k] for k in ("symbole", "nom", "devise", "groupe", "sous_groupe", "court", "pays", "maturite") if t.get(k)}
        if not r:
            rates.append(t["symbole"])
        lignes.append(construire_ligne(base, r, ancien, limite))
    if suivis and len(rates) == len(suivis):
        print("Aucune valeur n'a répondu : data/market.json est laissé tel quel.", file=sys.stderr)
        return 1
    # ---------- fixed income : taux souverains par pays ----------
    try:
        lignes_fi, fi, rates_fi = fixed_income(lire("config/taux.json", {}), T, profondeur, ancien, limite, precedent)
    except Exception as e:  # une erreur ici ne doit pas empêcher la mise à jour du reste du marché
        print(f"::warning::Fixed income non rafraîchi ({type(e).__name__} : {e}) : dernières données gardées")
        lignes_fi = [{**t, "erreur": "non rafraîchi"} for t in precedent.get("tickers", []) if t.get("pays") and t.get("maturite")]
        fi, rates_fi = precedent.get("fixed_income"), []
    if rates_fi:
        print(f"::warning::Taux souverains sans réponse : {', '.join(rates_fi)}")
    if fi is None and precedent.get("fixed_income"):
        fi = precedent["fixed_income"]  # configuration vide ou illisible : on garde le dernier bloc connu
    # ---------- equity : valeurs individuelles ----------
    try:
        lignes_eq, eq, rates_eq, points_eq = equity(lire("config/actions.json", {}), profondeur, ancien, limite)
    except Exception as e:  # une erreur ici ne doit pas empêcher la mise à jour du reste du marché
        print(f"::warning::Equity non rafraîchi ({type(e).__name__} : {e}) : dernières données gardées")
        lignes_eq = [{**t, "erreur": "non rafraîchi"} for t in precedent.get("tickers", []) if t.get("groupe") == "Actions"]
        eq, rates_eq, points_eq = precedent.get("actions"), [], {}
    if rates_eq:
        print(f"::warning::Actions sans réponse : {', '.join(rates_eq)}")
    if eq is None and precedent.get("actions"):
        eq = precedent["actions"]
    courbes = {}
    cu = courbe("États-Unis · emprunts du Trésor", "Trésor américain", MAT_TRESOR, T)
    ce = courbe("Zone euro · emprunts d'État notés AAA", "BCE", [(CLE_BCE + c, l, a) for c, l, a in MAT_BCE], B)
    if cu:
        courbes["us"] = cu
    if ce:
        courbes["eur"] = ce
    if not courbes and precedent.get("courbes"):
        courbes = precedent["courbes"]  # garde les dernières courbes connues
    marche = {"derniere_maj": maintenant, "format": 2,
              "source": "Yahoo Finance (différé d'environ 15 minutes, non garanti), CNBC (taux souverains, différés, non garantis), "
                        "Trésor américain, BCE, FRED, Banque d'Angleterre, Banque du Japon, Banque du Canada",
              "tickers": lignes + lignes_fi + lignes_eq, "courbes": courbes}
    if fi:
        marche["fixed_income"] = fi
    if eq:
        marche["actions"] = eq
    ecrire("data/market.json", marche)
    print(f"market.json : {len(suivis) - len(rates)} valeurs à jour sur {len(suivis)}" + (f" ; sans réponse : {', '.join(rates)}" if rates else "")
          + f" ; taux souverains : {len(lignes_fi) - len(rates_fi)} sur {len(lignes_fi)} ; actions : {len(lignes_eq) - len(rates_eq)} sur {len(lignes_eq)}")
    if rates:
        print(f"::warning::Valeurs sans réponse : {', '.join(rates)}")
    preparer_message(precedent.get("derniere_maj"), maintenant, lignes, cfg.get("notification") or RESUME_DEFAUT, rates)

    # ---------- cartes : data/heatmap.json ----------
    symboles = sorted({v["symbole"] for i in indices for v in i.get("valeurs", [])})
    a_lire = [s for s in symboles if s not in points_eq]  # les valeurs de la partie Equity viennent d'être lues
    with ThreadPoolExecutor(OUVRIERS) as pool:
        jour = {s: r[0] for s, r in zip(a_lire, pool.map(lambda s: serie(s, 12), a_lire)) if r}
    jour.update({s: points_eq[s] for s in symboles if s in points_eq})
    if symboles and not jour:
        print("Aucun constituant n'a répondu : data/heatmap.json est laissé tel quel.", file=sys.stderr)
        return 0
    manquants = [s for s in symboles if s not in jour]
    if manquants:
        print(f"::warning::Constituants sans réponse : {', '.join(manquants)}")
    cartes = []
    for i in indices:
        valeurs = []
        for v in i.get("valeurs", []):
            pts = jour.get(v["symbole"])
            valeurs.append({**v, "variation_pct": round((pts[-1][1] / pts[-2][1] - 1) * 100, 2) if pts and pts[-2][1] else None})
        cartes.append({"id": i["id"], "nom": i["nom"], "note": i.get("note", ""), "valeurs": valeurs})
    ecrire("data/heatmap.json", {"derniere_maj": maintenant, "source": "Yahoo Finance (différé, non garanti) ; poids indicatifs", "indices": cartes})
    print(f"heatmap.json : {len(jour)} constituants à jour sur {len(symboles)} ; passage en {time.time() - debut_passage:.0f} s")
    return 0


if __name__ == "__main__":
    sys.exit(main())
