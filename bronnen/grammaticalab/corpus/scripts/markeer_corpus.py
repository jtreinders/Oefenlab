"""Markeer zinnen in het zinnencorpus die extra aandacht van een docent nodig hebben.

Gebruik (vanuit de root van de repository):
    python3 bronnen/grammaticalab/corpus/scripts/markeer_corpus.py
Schrijft bronnen/grammaticalab/corpus/markeringen.csv. Leest de data, wijzigt die niet en
zet geen enkele `beoordeling`: een markering is een signaal, geen oordeel.

Redenen: dubbel (zelfde zin als een eerdere zin), lesmethode (zelfde zin als een zin uit het aangeleverde
lesmateriaal), inhoud (woordenlijst voor ongeschikte of beladen inhoud uit bouw/kandidaten.py),
dubbelwoord (twee gelijke woorden na elkaar, soms terecht: "had had"), vorm (geen hoofdletter of eindteken, dubbele spatie).
"""
import csv, gzip, json, re, sys
from pathlib import Path

CORPUS = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(CORPUS.parent / "bouw"))
from kandidaten import WEG  # noqa: E402

csv.field_size_limit(10**8)
norm = lambda z: re.sub(r"\W+", " ", z.lower()).strip()
bron = {norm(r["zin"]) for r in csv.DictReader(open(CORPUS / "1-zinnen-uit-bron.csv", encoding="utf-8-sig"), delimiter=";")}


def records():
    for naam in ("treebanks.jsonl", "tatoeba.jsonl.gz"):
        pad = CORPUS / "data" / naam
        with (gzip.open if naam.endswith(".gz") else open)(pad, "rt", encoding="utf-8") as f:
            for regel in f:
                yield json.loads(regel)


gezien, uit = {}, []
for r in records():
    z, k, redenen = r["zin"], norm(r["zin"]), []
    if k in gezien:
        redenen.append("dubbel van " + gezien[k])
    else:
        gezien[k] = r["id"]
    if k in bron:
        redenen.append("lesmethode")
    if WEG.search(z):
        redenen.append("inhoud")
    if re.search(r"\b(\w+) \1\b", z, re.I):
        redenen.append("dubbelwoord")
    if not (z[:1].isupper() or z[:1].isdigit()) or not re.search(r"[.!?…\"”']$", z) or "  " in z or re.search(r" [,.;:!?]", z):
        redenen.append("vorm")
    if redenen:
        uit.append((r["id"], r["set"], z, "; ".join(redenen)))

with open(CORPUS / "markeringen.csv", "w", encoding="utf-8-sig", newline="") as f:
    w = csv.writer(f, delimiter=";")
    w.writerow(["id", "set", "zin", "markering"])
    w.writerows(uit)
print(f"{len(uit)} gemarkeerde zinnen van {len(gezien)} unieke zinnen -> markeringen.csv")
