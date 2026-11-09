"""Verwerk Tatoeba (Nederlands): filteren, twee spaCy-modellen laten ontleden, alleen houden waar ze het eens zijn."""
import csv, json, re, sys, os, collections
sys.path.insert(0, os.path.dirname(__file__))
from bouw import maak_record, spacy_tokens, GEVOELIG_RE, POLITIEK_RE, ONDERWERPEN
import spacy

EXTRA_GEVOELIG = re.compile(r"\b(seks|neuk|kut|lul|hoer|fuck|shit|verdomme|godverdomme|klote|tering|kanker|pik|borsten|"
                            r"naakt|kus|kust|kuste|zoen|zoende|bier|wijn|whisky|wodka|dronken|zuip|vermoord|doodmaken|"
                            r"vermoorden|zelfmoord|slaan|sloeg|geslagen|haat|haten|scheiden|gescheiden|zwanger|"
                            r"bed met|vriendje|vriendinnetje|trouwen|getrouwd|verliefd|liefde|sexy|lelijk|dik|dikke|"
                            r"stom|stomme|idioot|dom|dwaas|gek|schiet|neerschiet|gevecht|vecht|vocht|dief|stelen|stal|"
                            r"gestolen|politie|rechter|gevangen|wapen|mes|bloed|pijn|ziek|zieke|ziekenhuis|dokter|arts|"
                            r"medicijn|pil|pillen|roken|rookt|rookte|sigaret|geld lenen|schuld)\w*", re.I)
OK_TEKEN = re.compile(r"^[A-ZÀ-Ý][A-Za-zÀ-ÿ ,'’\-]*[.?!]$")
WIE = {}  # id -> (gebruiker, datum)
for r in csv.reader(open("/home/claude/tat/nld_sentences_detailed.tsv", encoding="utf-8"), delimiter="\t",
                    quoting=csv.QUOTE_NONE):
    if len(r) >= 6:
        WIE[r[0]] = (r[3] if r[3] != "\\N" else "", r[5])
CC0 = {r.split("\t")[0] for r in open("/home/claude/tat/nld_sentences_CC0.tsv", encoding="utf-8")}

bestaand = {r["zin"].lower() for r in json.load(open("/home/claude/werk/tussen.json"))["bron"]}
bestaand |= {r["zin"].lower() for r in json.load(open("/home/claude/werk/tussen.json"))["ud"]}

kand, afg, gezien = [], collections.Counter(), set()
for r in csv.reader(open("/home/claude/tat/nld_sentences.tsv", encoding="utf-8"), delimiter="\t",
                    quoting=csv.QUOTE_NONE):
    if len(r) < 3:
        continue
    sid, zin = r[0], r[2].strip()
    n = len(re.findall(r"[A-Za-zÀ-ÿ'’\-]+", zin))
    if not 3 <= n <= 14:
        afg["lengte"] += 1; continue
    if not OK_TEKEN.match(zin) or "  " in zin or zin.count(",") > 2 or "’" in zin:
        afg["tekens"] += 1; continue
    if GEVOELIG_RE.search(zin) or EXTRA_GEVOELIG.search(zin):
        afg["gevoelig"] += 1; continue
    k = zin.lower()
    if k in gezien or k in bestaand:
        afg["dubbel"] += 1; continue
    gezien.add(k)
    kand.append((sid, zin))
print("na tekstfilter", len(kand), dict(afg))

md, lg = spacy.load("nl_core_news_md"), spacy.load("nl_core_news_lg")


def prep(z):
    return z[:-1].rstrip() + " " + z[-1]


SLEUTELS = ("onderwerp", "persoonsvorm", "werkwoordelijk_gezegde", "naamwoordelijk_deel", "lijdend_voorwerp",
            "meewerkend_voorwerp")
uit = []
teksten = [prep(z) for _, z in kand]
for (sid, zin), d1, d2 in zip(kand, md.pipe(teksten, batch_size=512), lg.pipe(teksten, batch_size=512)):
    t1, t2 = spacy_tokens(d1), spacy_tokens(d2)
    if [t["form"] for t in t1] != [t["form"] for t in t2]:
        afg["tokenisatie"] += 1; continue
    wie, datum = WIE.get(sid, ("", ""))
    lic = "CC0 1.0" if sid in CC0 else "CC BY 2.0 FR"
    try:
        a = maak_record(t2, zin, "Tatoeba", f"tatoeba.org/sentences/show/{sid} · {wie or 'onbekend'}", lic,
                        "automatisch (spaCy nl_core_news_lg), alleen zinsdelen waar ook nl_core_news_md hetzelfde vindt")
        b = maak_record(t1, zin, "Tatoeba", "", lic, "")
    except Exception:
        afg["analyse"] += 1; continue
    A, B = a["analyse_hoofdzin"], b["analyse_hoofdzin"]
    if A["onderwerp"] is None or A["persoonsvorm"] is None:
        afg["geen onderwerp/pv"] += 1; continue
    oneens = [s for s in SLEUTELS if A[s] != B[s]]
    gz = set(a["geschikt_voor"]) & set(b["geschikt_voor"])
    if oneens:
        a["aandachtspunten"].append("modellen oneens over: " + ", ".join(oneens))
        if "persoonsvorm" in oneens:
            gz.discard("pv")
        if set(oneens) & {"onderwerp", "werkwoordelijk_gezegde", "persoonsvorm"}:
            gz -= {"wg", "og", "lv", "mv"}
        if "lijdend_voorwerp" in oneens:
            gz -= {"lv", "mv"}
        if "meewerkend_voorwerp" in oneens:
            gz.discard("mv")
    # woordsoorten: categorie alleen houden als beide modellen alle woorden van die soort gelijk benoemen
    ws_oneens = {x["woordsoort"] for x, y in zip(a["tokens"], b["tokens"]) if x["woordsoort"] != y["woordsoort"]} | \
                {y["woordsoort"] for x, y in zip(a["tokens"], b["tokens"]) if x["woordsoort"] != y["woordsoort"]}
    for s in ("zn", "lw", "bn", "vn"):
        if s in ws_oneens:
            gz.discard(s)
    if any(x.get("subtype") != y.get("subtype") for x, y in zip(a["tokens"], b["tokens"]) if x["woordsoort"] == "vn"):
        gz.discard("vn")
    if ws_oneens:
        a["aandachtspunten"].append("woordsoort twijfel: " + ", ".join(sorted(ws_oneens)))
    a["geschikt_voor"] = [o for o in ONDERWERPEN if o in gz]
    if POLITIEK_RE.search(zin):
        a["aandachtspunten"].append("thema politiek, religie of nieuws")
    # extra controles voor automatische ontleding
    vorm = {x["i"]: x["tekst"].lower() for x in a["tokens"]}
    ow = [vorm[i] for i in (A["onderwerp"] or [])]
    PERS = {"ik": {"me", "mij", "mezelf", "mijzelf"}, "wij": {"ons", "onszelf"}, "we": {"ons", "onszelf"},
            "jij": {"je", "jezelf"}, "je": {"je", "jezelf"}, "jullie": {"je", "jezelf"}, "u": {"u", "uzelf", "zich"}}
    refl = PERS.get(ow[0], {"zich", "zichzelf"}) if len(ow) == 1 else {"zich", "zichzelf"}
    lvw = [vorm[i] for i in A["lijdend_voorwerp"]]
    mvw = [vorm[i] for i in A["meewerkend_voorwerp"]]
    if len(lvw) == 1 and lvw[0] in refl:
        a["aandachtspunten"].append("lijdend voorwerp is wederkerend voornaamwoord: hoort mogelijk bij het gezegde")
        gz -= {"wg", "og", "lv", "mv"}
    if mvw:
        if not lvw or (len(mvw) == 1 and mvw[0] in refl):
            a["aandachtspunten"].append("meewerkend voorwerp onzeker (geen lijdend voorwerp of wederkerend)")
            gz -= {"lv", "mv"}
    if len(mvw) == 1 and mvw[0] in ("je", "jullie", "haar", "hun", "u", "uw") and A["lijdend_voorwerp"] and \
            A["lijdend_voorwerp"][0] == A["meewerkend_voorwerp"][0] + 1 and \
            next(x for x in a["tokens"] if x["i"] == A["lijdend_voorwerp"][0])["woordsoort"] == "zn":
        a["aandachtspunten"].append("meewerkend voorwerp is mogelijk bezittelijk voornaamwoord")
        gz -= {"lv", "mv"}
    if any(w in ("voor", "aan") for w in lvw[1:]):
        a["aandachtspunten"].append("lijdend voorwerp bevat aan/voor: mogelijk apart zinsdeel")
        gz -= {"lv", "mv"}
    a["geschikt_voor"] = [o for o in ONDERWERPEN if o in gz]
    a["tatoeba"] = {"id": int(sid), "bijdrager": wie, "toegevoegd": datum}
    if not a["geschikt_voor"]:
        afg["nergens geschikt"] += 1; continue
    uit.append(a)

print("over", len(uit), dict(afg))
json.dump({"tatoeba": uit, "afgewezen": dict(afg)}, open("/home/claude/werk/tatoeba.json", "w"), ensure_ascii=False)
