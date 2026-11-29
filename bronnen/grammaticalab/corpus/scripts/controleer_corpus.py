"""Controleer het zinnencorpus van het onderdeel Grammatica: alles zonder alles tegelijk in het geheugen te laden.

Gebruik (vanuit de root van de repository):
    python3 bronnen/grammaticalab/corpus/scripts/controleer_corpus.py

Controleert per record: verplichte velden, geldige set en licentie, unieke id's, token-id's die bestaan,
geldige onderwerpcodes. Controleert ook of elke csv-regel bij een record in de JSONL hoort.
Geeft aantallen per set. Eindigt met code 1 bij een fout.
"""
import collections, csv, gzip, json, os, sys

MAP = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "data")
VELDEN = {"id", "set", "bron", "herkomst", "licentie", "zin", "aantal_woorden", "niveau_indicatie", "tokens",
          "analyse_hoofdzin", "geschikt_voor", "aandachtspunten", "annotatie", "beoordeling"}
SETS = {"open-aanbevolen", "open-overig", "tatoeba-aanbevolen", "tatoeba-overig"}
LICENTIES = {"CC BY-SA 4.0", "CC BY 2.0 FR", "CC0 1.0"}
ONDERWERPEN = {"wg", "zn", "lw", "bn", "vn", "og", "pv", "lv", "mv"}
ZINSDELEN = ("onderwerp", "persoonsvorm", "werkwoordelijk_gezegde", "werkwoordelijk_deel", "naamwoordelijk_deel",
             "lijdend_voorwerp", "meewerkend_voorwerp")


def records(pad):
    open_ = gzip.open if pad.endswith(".gz") else open
    with open_(pad, "rt", encoding="utf-8") as f:
        for n, regel in enumerate(f, 1):
            yield n, json.loads(regel)


fouten, ids, tel = [], {}, collections.Counter()
for naam in ("treebanks.jsonl", "tatoeba.jsonl.gz"):
    for n, r in records(os.path.join(MAP, naam)):
        plek = f"{naam}:{n}"
        mist = VELDEN - r.keys()
        if mist:
            fouten.append(f"{plek}: velden ontbreken {sorted(mist)}"); continue
        if r["set"] not in SETS:
            fouten.append(f"{plek}: onbekende set {r['set']}")
        if r["licentie"] not in LICENTIES:
            fouten.append(f"{plek}: onbekende licentie {r['licentie']}")
        if r["id"] in ids:
            fouten.append(f"{plek}: dubbele id {r['id']} (ook {ids[r['id']]})")
        ids[r["id"]] = plek
        tok = {t["i"] for t in r["tokens"]}
        for z in ZINSDELEN:
            w = r["analyse_hoofdzin"].get(z)
            if w and not set(w) <= tok:
                fouten.append(f"{plek}: {z} verwijst naar onbekende token-id's")
        if not set(r["geschikt_voor"]) <= ONDERWERPEN:
            fouten.append(f"{plek}: onbekend onderwerp in geschikt_voor")
        if r["beoordeling"] not in (None, "goed", "aanpassen", "afwijzen"):
            fouten.append(f"{plek}: ongeldige beoordeling {r['beoordeling']}")
        tel[r["set"]] += 1
        if len(fouten) > 50:
            break

for naam in sorted(os.listdir(MAP)):
    if naam.endswith(".csv"):
        with open(os.path.join(MAP, naam), encoding="utf-8-sig") as f:
            for n, rij in enumerate(csv.DictReader(f, delimiter=";"), 2):
                if rij["id"] not in ids:
                    fouten.append(f"{naam}:{n}: id {rij['id']} staat niet in de JSONL")
                if rij.get("beoordeling") not in ("", "goed", "aanpassen", "afwijzen"):
                    fouten.append(f"{naam}:{n}: ongeldige beoordeling {rij['beoordeling']}")

for s, n in sorted(tel.items()):
    print(f"{s}: {n}")
print(f"totaal: {sum(tel.values())} zinnen")
if fouten:
    print(f"{len(fouten)} fout(en):")
    print("\n".join(fouten[:50]))
    sys.exit(1)
print("Alles in orde.")
