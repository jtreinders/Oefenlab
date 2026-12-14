#!/usr/bin/env python3
"""Controle plaatjes bij meerkeuzevragen (#993), voor alle vakken in site/examentrainer/data.

1. Geen weesfragmenten: geen plaatje van een meerkeuzevraag past precies in (of als afgesneden stuk tegen de
   rand van) een ander plaatje van dezelfde vraag (zelfde zoekmethode als bronnen/examentrainer/plaatjes.py).
2. Letters in een tabel: staat er een rij met alleen **A** | **B** | …, dan staat in dezelfde tabel een rij met
   per letter precies één plaatje, of de letters staan al in een strook (minder losse plaatjes dan letters).
3. De met de hand nagelopen vragen uit #993 hebben precies het verwachte aantal plaatjes (één strook met de
   letters, of één plaatje per letter in een tabel), en elk plaatje bestaat.

Gebruik: python3 tests/examentrainer/plaatjes.py [datamap]     (ca. 2 minuten; foutcode 1 bij fouten)
Nodig: Pillow, numpy en opencv-python (cv2).
"""
import json, os, re, sys

HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HIER, '..', '..', 'bronnen', 'examentrainer'))
from PIL import Image  # noqa: E402
import plaatjes_match as M  # noqa: E402

IMG = re.compile(r'\{img:([^}]+)\}')
LETTERRIJ = re.compile(r'^\s*\*\*[A-H]\*\*\s*$')

# Na #993: aantal plaatjes in de vraagtekst (een tabel of context bij de vraag telt mee).
VERWACHT = {
    'NA1-KB-2021-1-16': 1, 'NA1-KB-2019-1-04': 1, 'NA1-KB-2017-2-21': 2, 'NA1-KB-2017-2-22': 2,
    'NA1-KB-2016-1-21': 2, 'NA1-KB-2016-2-36': 1, 'NA1-KB-2015-2-12': 1, 'NA1-KB-2015-2-20': 1,
    'NA1-KB-2014-1-35': 1, 'NA1-KB-2014-2-04': 2, 'NA1-KB-2014-2-18': 1, 'NA1-KB-2013-1-01': 1,
    'NA1-KB-2013-1-11': 1, 'NA1-KB-2013-2-16': 1, 'NA1-KB-2013-2-27': 3, 'NA1-KB-2010-1-06': 1,
    'NA1-KB-2010-2-27': 2, 'NA1-KB-2009-1-40': 1, 'NA1-KB-2008-1-01': 1, 'NA1-KB-2008-1-28': 1,
    'NA1-KB-2007-1-23': 1,
    # letters ontbraken in het plaatje: vier plaatjes in een tabel met A–D (+ eventueel een plaatje bij de vraag)
    'NA1-KB-2013-1-29': 5, 'NA1-KB-2011-1-17': 4, 'NA1-KB-2004-1-42': 5,
}


def tabellen(tekst):
    """Opeenvolgende regels met | vormen één tabel (zoals parseBlocks in kern.js)."""
    uit, huidig = [], []
    for r in tekst.split('\n'):
        if '|' in r:
            huidig.append([c.strip() for c in r.split('|')])
        else:
            if huidig:
                uit.append(huidig)
            huidig = []
    if huidig:
        uit.append(huidig)
    return uit


def main(map_):
    idx = json.load(open(os.path.join(map_, 'index.json'), encoding='utf-8'))
    fouten, n_mk, gezien = [], 0, set()
    for vak in idx['vakken']:
        bank = json.load(open(os.path.join(map_, vak['bestand']), encoding='utf-8'))
        for q in bank['vragen']:
            if q['vorm'] != 'meerkeuze':
                continue
            namen = list(dict.fromkeys(IMG.findall(q['tekst'])))
            if not namen:
                continue
            n_mk += 1
            gezien.add(q['id'])
            waar = f"{vak['id']} {q['id']}"
            paden = {n: os.path.join(map_, 'afbeeldingen', q['ex'], n) for n in namen}
            ontbreekt = [n for n, p in paden.items() if not os.path.exists(p)]
            if ontbreekt:
                fouten.append(f'{waar}: plaatje ontbreekt: {ontbreekt}')
                continue
            # 3. verwacht aantal
            if q['id'] in VERWACHT and len(namen) != VERWACHT[q['id']]:
                fouten.append(f"{waar}: {len(namen)} plaatjes, verwacht {VERWACHT[q['id']]}")
            # 2. letters in een tabel: per letter één plaatje
            for t in tabellen(q['tekst']):
                for rij in t:
                    if len(rij) >= 2 and all(LETTERRIJ.match(c) for c in rij):
                        beeldrijen = [r for r in t if any(IMG.search(c) for c in r)]
                        los = sum(len(IMG.findall(r)) for r in q['tekst'].split('\n') if '|' not in r)
                        if not beeldrijen and los >= len(rij):
                            # de letters staan los van evenveel losse plaatjes: welk plaatje is welke letter?
                            fouten.append(f'{waar}: rij met letters los van {los} plaatjes (zet ze in één tabel)')
                        for r in beeldrijen:
                            if len(r) != len(rij) or any(len(IMG.findall(c)) != 1 for c in r):
                                fouten.append(f'{waar}: niet per letter precies één plaatje ({r})')
            # 1. weesfragmenten
            bijl = [n for n in namen if not re.search(r'u\.[a-z]+$', n)]
            if len(bijl) < 2:
                continue
            grijs = {n: M.grijs(Image.open(paden[n])) for n in bijl}
            for s in bijl:
                for f in bijl:
                    if s != f:
                        p = M.past(grijs[s], grijs[f])
                        if p:
                            fouten.append(f'{waar}: {f} past in {s} ({p[3]}, dx {p[1]}, dy {p[2]}): dubbel of afgesneden')
    mist = sorted(set(VERWACHT) - gezien)
    if mist:
        fouten.append(f'vragen uit #993 niet gevonden als meerkeuzevraag met plaatjes: {mist}')
    print(f'{n_mk} meerkeuzevragen met plaatjes gecontroleerd')
    for f in fouten:
        print('FOUT', f)
    print('ALLES GESLAAGD' if not fouten else f'{len(fouten)} fouten')
    return 1 if fouten else 0


if __name__ == '__main__':
    standaard = os.path.join(HIER, '..', '..', 'site', 'examentrainer', 'data')
    sys.exit(main(sys.argv[1] if len(sys.argv) > 1 else standaard))
