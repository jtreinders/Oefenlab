"""Valideert beoordelingsbestanden en de proefbatch.

Gebruik (vanuit de root van de repository):
    python3 bronnen/grammaticalab/kwaliteit/valideer_beoordelingen.py [bestand.jsonl ...]

Zonder argumenten wordt kwaliteit/proefbatch/proefbatch-001.jsonl gecontroleerd. Controles:
- elke beoordelingsregel is geldig (aspect, waarde, actor, datum);
- alleen een docent kan 'docent_goedgekeurd' zetten; AI/script krijgt nooit dat label;
- ids zijn uniek, de proefbatch heeft 100 zinnen en bevat geen zin uit de live bank of de lesmethode-csv;
- bouw_bank.py leest de proefbatch niet.
Eindigt met code 1 bij een fout.
"""
import json, pathlib, sys

HIER = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HIER))
import beoordelingen as b
import corpus_analyse as ca


def valideer(pad, proef=False):
    fouten, ids = [], set()
    regels = [json.loads(x) for x in open(pad, encoding='utf-8') if x.strip()]
    bank = ca.zinnen_uit_bank() if proef else set()
    lesmethode = ca.zinnen_uit_lesmethode() if proef else set()
    for r in regels:
        if r['id'] in ids:
            fouten.append(f"{r['id']}: dubbel id")
        ids.add(r['id'])
        for n, x in enumerate(r.get('beoordelingen', [])):
            for f in b.fouten_in_regel(x):
                fouten.append(f"{r['id']} beoordeling {n}: {f}")
        if proef:
            k = ca.norm(r['zin'])
            if k in bank:
                fouten.append(f"{r['id']}: staat al in de live oefenbank")
            if k in lesmethode:
                fouten.append(f"{r['id']}: staat in de lesmethode-csv")
            if r.get('in_live_oefenbank') is not False:
                fouten.append(f"{r['id']}: in_live_oefenbank moet false zijn")
    if proef:
        if len(regels) != 100:
            fouten.append(f'proefbatch heeft {len(regels)} zinnen, niet 100')
        if 'proefbatch' in (HIER.parent / 'bouw' / 'bouw_bank.py').read_text(encoding='utf-8'):
            fouten.append('bouw_bank.py verwijst naar de proefbatch')
    return fouten, len(regels)


def main():
    paden = sys.argv[1:] or [str(HIER / 'proefbatch' / 'proefbatch-001.jsonl')]
    totaal = []
    for p in paden:
        fouten, n = valideer(p, proef=pathlib.Path(p).name.startswith('proefbatch'))
        print(f'{p}: {n} zinnen, {len(fouten)} fouten')
        totaal += fouten
    for f in totaal:
        print('FOUT', f)
    sys.exit(1 if totaal else 0)


if __name__ == '__main__':
    main()
