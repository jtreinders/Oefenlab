import csv, json, os, shutil, collections, sys
sys.path.insert(0, os.path.dirname(__file__))
from bouw import toon, NAMEN, ONDERWERPEN

UIT = "/home/claude/uit/grammaticalab-zinnencorpus"
shutil.rmtree(UIT, ignore_errors=True)
os.makedirs(UIT + "/werkbestanden")
d = json.load(open("/home/claude/werk/tussen.json"))
tat = json.load(open("/home/claude/werk/tatoeba.json"))["tatoeba"]


def tat_aanbevolen(r):
    return ("og" in r["geschikt_voor"] and r["woordfrequentie_min"] >= 3.0 and not any(
        x in a for a in r["aandachtspunten"] for x in ("politiek", "oneens", "twijfel")))


for r in tat:
    r["set"] = "tatoeba-aanbevolen" if tat_aanbevolen(r) else "tatoeba-overig"


for r in d["ud"]:
    if "· eans" in r["herkomst"]:
        r["bron"] = "e-ANS-voorbeeldzin (Algemene Nederlandse Spraakkunst), opgenomen in de Alpino Treebank, UD v2"


def aanbevolen(r):
    if r["bron"].startswith("e-ANS"):
        return "og" in r["geschikt_voor"] and r["woordfrequentie_min"] >= 2.0 and r["aantal_woorden"] <= 14
    return (r["woordfrequentie_min"] >= 3.0 and r["aantal_woorden"] <= 13 and "og" in r["geschikt_voor"]
            and not any("politiek" in a for a in r["aandachtspunten"]))


for r in d["bron"]:
    r["set"] = "bron"
for r in d["ud"]:
    r["set"] = "open-aanbevolen" if aanbevolen(r) else "open-overig"

# volgorde: bron, dan aanbevolen op niveau en lengte, dan overig
alle = d["bron"] + sorted([r for r in d["ud"] if r["set"] == "open-aanbevolen"],
                          key=lambda r: (not r["bron"].startswith("e-ANS"), r["niveau_indicatie"], r["aantal_woorden"], r["zin"])) + \
       sorted([r for r in d["ud"] if r["set"] == "open-overig"],
              key=lambda r: (r["niveau_indicatie"], r["aantal_woorden"], r["zin"]))
alle += sorted(tat, key=lambda r: (r["set"] != "tatoeba-aanbevolen", r["niveau_indicatie"], r["aantal_woorden"], r["zin"]))
ids = collections.Counter(r["id"] for r in alle)
assert max(ids.values()) == 1, "dubbele id"


def gezegde(r):
    a = r["analyse_hoofdzin"]
    if r["kenmerken"].get("gezegde") == "naamwoordelijk":
        return f"NG: {toon(r, 'werkwoordelijk_deel')} + {toon(r, 'naamwoordelijk_deel')}"
    return toon(r, "werkwoordelijk_gezegde")


KOP = ["id", "set", "bron", "herkomst", "context_in_bron", "niveau", "aantal_woorden", "zin", "onderwerp",
       "persoonsvorm", "gezegde", "lijdend_voorwerp", "meewerkend_voorwerp", "zelfstandige_naamwoorden",
       "bijvoeglijke_naamwoorden", "voornaamwoorden", "geschikt_voor", "aandachtspunten", "annotatie",
       "licentie", "beoordeling", "opmerking_docent"]


def rij(r):
    w = lambda s: ", ".join(t["tekst"] + (f" ({t['subtype']})" if s == "vn" and t.get("subtype") else "")
                            for t in r["tokens"] if t["woordsoort"] == s) or "—"
    return {
        "id": r["id"], "set": r["set"], "bron": r["bron"], "herkomst": r["herkomst"],
        "context_in_bron": r.get("context_in_bron", ""), "niveau": r["niveau_indicatie"],
        "aantal_woorden": r["aantal_woorden"], "zin": r["zin"], "onderwerp": toon(r, "onderwerp"),
        "persoonsvorm": toon(r, "persoonsvorm"), "gezegde": gezegde(r),
        "lijdend_voorwerp": toon(r, "lijdend_voorwerp"), "meewerkend_voorwerp": toon(r, "meewerkend_voorwerp"),
        "zelfstandige_naamwoorden": w("zn"), "bijvoeglijke_naamwoorden": w("bn"), "voornaamwoorden": w("vn"),
        "geschikt_voor": ", ".join(r["geschikt_voor"]), "aandachtspunten": "; ".join(r["aandachtspunten"]),
        "annotatie": r["annotatie"], "licentie": r["licentie"], "beoordeling": "", "opmerking_docent": "",
    }


def schrijf_csv(naam, recs):
    with open(f"{UIT}/{naam}", "w", encoding="utf-8-sig", newline="") as f:
        c = csv.DictWriter(f, KOP, delimiter=";")
        c.writeheader()
        for r in recs:
            c.writerow(rij(r))


schrijf_csv("1-zinnen-uit-bron.csv", [r for r in alle if r["set"] == "bron"])
schrijf_csv("2-zinnen-open-aanbevolen.csv", [r for r in alle if r["set"] == "open-aanbevolen"])
schrijf_csv("3-zinnen-open-overig.csv", [r for r in alle if r["set"] == "open-overig"])
schrijf_csv("4-zinnen-tatoeba-aanbevolen.csv", [r for r in alle if r["set"] == "tatoeba-aanbevolen"])
schrijf_csv("5-meewerkend-voorwerp-alle-bronnen.csv", [r for r in alle if "mv" in r["geschikt_voor"]
                                                       and r["analyse_hoofdzin"]["meewerkend_voorwerp"]])

uitleg_velden = {
    "id": "zc- + eerste 10 tekens van sha1(zin); stabiel zolang de zin gelijk blijft",
    "set": "bron | open-aanbevolen | open-overig | tatoeba-aanbevolen | tatoeba-overig",
    "tatoeba": "alleen bij Tatoeba: zin-id, bijdrager en datum (voor de naamsvermelding)",
    "tokens[].i": "token-id binnen de zin (1, 2, 3 ...); de analyse verwijst naar deze id's",
    "tokens[].woordsoort": "zn, lw, bn, vn, ww, bw, vz, vw, tw, tsw, lt (leesteken); 'bn?' = bijvoeglijk naamwoord bijwoordelijk gebruikt (twijfel)",
    "analyse_hoofdzin": "zinsdelen van de hoofdzin als lijsten token-id's; null = niet bepaald, [] = afwezig",
    "geschikt_voor": "onderwerpen van het onderdeel Grammatica: alles waarvoor de annotatie zeker genoeg lijkt: " + ", ".join(
        f"{k} = {v}" for k, v in NAMEN.items()),
    "aandachtspunten": "redenen om de zin extra te controleren",
    "beoordeling": "null; door docent in te vullen (goed / aanpassen / afwijzen)",
}
import gzip
kop = {"versie": "zinnencorpus-2 (9-11-2026)", "vrijgegeven": False, "velden": uitleg_velden}
json.dump(kop | {"records": [r for r in alle if not r["set"].startswith("tatoeba")]},
          open(f"{UIT}/zinnen.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
with gzip.open(f"{UIT}/zinnen-tatoeba.json.gz", "wt", encoding="utf-8", compresslevel=9) as f:
    json.dump(kop | {"records": [r for r in alle if r["set"].startswith("tatoeba")]}, f, ensure_ascii=False,
              separators=(",", ":"))

for f in ("bronzinnen.tsv", "handmatig.txt", "ontleed.py", "bouw.py", "tatoeba.py", "exporteer.py"):
    shutil.copy(f"/home/claude/werk/{f}", f"{UIT}/werkbestanden/{f}")

# statistiek voor de LEESMIJ
st = {}
for s in ("bron", "open-aanbevolen", "open-overig", "tatoeba-aanbevolen", "tatoeba-overig"):
    rs = [r for r in alle if r["set"] == s]
    st[s] = {"n": len(rs), "niveau": dict(sorted(collections.Counter(r["niveau_indicatie"] for r in rs).items())),
             "onderwerp": {o: sum(o in r["geschikt_voor"] for r in rs) for o in ONDERWERPEN},
             "met_lv": sum(bool(r["analyse_hoofdzin"]["lijdend_voorwerp"]) for r in rs),
             "met_mv": sum(bool(r["analyse_hoofdzin"]["meewerkend_voorwerp"]) for r in rs),
             "eans": sum(r["bron"].startswith("e-ANS") for r in rs)}
json.dump({"stat": st, "afgewezen": d["afgewezen"]}, open("/home/claude/werk/stat.json", "w"), indent=1)
print(json.dumps(st, indent=1), d["afgewezen"])
