"""Maakt de proefbatch: 100 zinnen uit het volledige corpus, gespreid over onderwerpen, niveaus, bronnen en risico.

Gebruik (vanuit de root van de repository):
    python3 bronnen/grammaticalab/kwaliteit/proefbatch.py

Deterministisch: dezelfde invoer geeft dezelfde batch. Schrijft naar kwaliteit/proefbatch/
(proefbatch-001.jsonl en .csv). Deze map wordt NIET door bouw_bank.py gelezen en NIET naar de site gekopieerd.
Alle beoordelingen zijn leeg (er is nog niets beoordeeld).
Zinnen die al in de live oefenbank staan of in de lesmethode-csv, komen niet in de batch.
"""
import csv, hashlib, json, pathlib, random, sys

HIER = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HIER))
import corpus_analyse as ca

UIT = HIER / 'proefbatch'
AANTAL = 100
RISICO = [('geen_signaal', 40), ('handmatig', 25), ('vermoed', 25), ('hard', 10)]
BRON = [('tatoeba-aanbevolen', 40), ('tatoeba-overig', 20), ('open-aanbevolen', 25), ('open-overig', 15)]
TOP = ca.ONDERWERPEN
LV = ca.NIVEAUS
SLEUTEL = 'proefbatch-001'


def volgorde(zin_id):
    return hashlib.sha1(f'{SLEUTEL}:{zin_id}'.encode()).hexdigest()


def main():
    resultaat, uit = ca.analyseer()
    bank, lesmethode = ca.zinnen_uit_bank(), ca.zinnen_uit_lesmethode()
    pool = {}
    for r, codes, e in uit:
        k = ca.norm(r['zin'])
        if k in bank or k in lesmethode:
            continue
        for o in r['geschikt_voor']:
            pool.setdefault((e, r['set'], r['niveau_indicatie'], o), []).append((volgorde(r['id']), r, codes))
    for v in pool.values():
        v.sort(key=lambda x: x[0])

    rng = random.Random(1)
    risico = [n for n, c in RISICO for _ in range(c)]
    bron = [n for n, c in BRON for _ in range(c)]
    rng.shuffle(risico)
    rng.shuffle(bron)
    gebruikt, gekozen = set(), []
    for i in range(AANTAL):
        onderwerp, niveau = TOP[i % 9], LV[(i + i // 9) % 3]
        keuze = None
        # versoepel stapsgewijs: eerst alles vast, dan niveau los, dan onderwerp los, dan bron los
        for opties in ([(risico[i], bron[i], niveau, onderwerp)],
                       [(risico[i], bron[i], n, onderwerp) for n in LV],
                       [(risico[i], bron[i], n, o) for n in LV for o in TOP],
                       [(risico[i], b, n, onderwerp) for b, _ in BRON for n in LV]):
            for sl in opties:
                for _, r, codes in pool.get(sl, []):
                    if r['id'] not in gebruikt:
                        keuze = (r, codes, sl)
                        break
                if keuze:
                    break
            if keuze:
                break
        if not keuze:
            sys.exit(f'geen zin gevonden voor plek {i}')
        r, codes, sl = keuze
        gebruikt.add(r['id'])
        gekozen.append((r, codes, sl[0], onderwerp))

    gekozen.sort(key=lambda x: (x[0]['niveau_indicatie'], x[3], x[0]['id']))
    UIT.mkdir(exist_ok=True)
    regels = []
    for r, codes, risicoklasse, onderwerp in gekozen:
        regels.append({
            'id': r['id'], 'zin': r['zin'], 'set': r['set'], 'bron': r['bron'], 'herkomst': r['herkomst'], 'licentie': r['licentie'],
            'niveau_indicatie': r['niveau_indicatie'], 'geschikt_voor_volgens_corpus': r['geschikt_voor'],
            'gekozen_voor_onderwerp': onderwerp, 'risicoklasse': risicoklasse, 'signalen': codes,
            'annotatie': {'tokens': [[t['tekst'], t['woordsoort'], t.get('subtype', '')] for t in r['tokens']],
                          'analyse_hoofdzin': r['analyse_hoofdzin'], 'bron_van_annotatie': r['annotatie']},
            'in_live_oefenbank': False,
            'beoordelingen': [],
        })
    with open(UIT / 'proefbatch-001.jsonl', 'w', encoding='utf-8') as f:
        for r in regels:
            f.write(json.dumps(r, ensure_ascii=False, sort_keys=True) + '\n')
    with open(UIT / 'proefbatch-001.csv', 'w', encoding='utf-8-sig', newline='') as f:
        w = csv.writer(f, delimiter=';')
        w.writerow(['id', 'zin', 'set', 'licentie', 'niveau_indicatie', 'gekozen_voor_onderwerp', 'risicoklasse', 'signalen',
                    'inhoud', 'ontleding', 'onderwerp', 'niveau', 'herkomst_licentie', 'vrijgave'])
        for r in regels:
            w.writerow([r['id'], r['zin'], r['set'], r['licentie'], r['niveau_indicatie'], r['gekozen_voor_onderwerp'],
                        r['risicoklasse'], ' '.join(r['signalen']), *['niet_beoordeeld'] * 5, 'niet_vrijgegeven'])
    print(f'{len(regels)} zinnen naar {UIT}')


if __name__ == '__main__':
    main()
