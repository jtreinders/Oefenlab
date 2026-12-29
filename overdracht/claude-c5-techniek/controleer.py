#!/usr/bin/env python3
"""Maakt dekkingsmatrix.md uit dekkingsmatrix.csv en controleert de dekkingsaudit C5.

    python3 overdracht/claude-c5-techniek/controleer.py          schrijft de tabel opnieuw
    python3 overdracht/claude-c5-techniek/controleer.py --check  controleert alleen
"""
import csv
import re
import sys
from collections import Counter
from pathlib import Path

HIER = Path(__file__).resolve().parent
STATUSSEN = ['Volledig gerealiseerd', 'Gedeeltelijk gerealiseerd', 'In ontwikkeling', 'Niet gestart']
NIVEAUS = ['vmbo', 'havo/vwo', 'mbo', 'hbo']
REGISTERS = ['ideeenregister-techniek.md', 'ideeenregister-techniek-curriculum-mbo-hbo.md']


def tabel(kop, rijen):
    lijn = '|---|' + '---:|' * (len(kop) - 1)
    return ['| ' + ' | '.join(kop) + ' |', lijn] + ['| ' + ' | '.join(map(str, r)) + ' |' for r in rijen]


def telling(rijen, sleutel='status'):
    teller = Counter(r[sleutel] for r in rijen)
    return [teller[s] for s in STATUSSEN] + [len(rijen)]


def overzicht(rijen):
    kort = ['Volledig', 'Gedeeltelijk', 'In ontwikkeling', 'Niet gestart', 'Totaal']
    uit = ['## Totaaltelling', '']
    een, twee = ([r for r in rijen if r['bron'] == b] for b in ('register 1', 'register 2'))
    uit += tabel(['Groep'] + kort, [
        ['T-001 t/m T-161'] + telling(een), ['T-162 t/m T-276'] + telling(twee),
        ['**Alles, met open PR’s**'] + telling(rijen),
        ['Alles, alleen wat op main staat'] + telling(rijen, 'status_op_main')])
    uit += ['', '## Per domein', '']
    domeinen = list(dict.fromkeys(r['domein'] for r in rijen))
    uit += tabel(['Domein'] + kort, [[d] + telling([r for r in rijen if r['domein'] == d]) for d in domeinen])
    uit += ['', '## Per onderwijsniveau', '',
            'Een onderwerp kan bij meer niveaus horen. Deze rijen tellen dus niet op tot 276.', '']
    uit += tabel(['Niveau'] + kort, [[n] + telling([r for r in rijen if n in r['onderwijsniveau'].split(', ')])
                                     for n in NIVEAUS])
    return uit


def maak_tabel(rijen):
    uit = ['# Dekkingsmatrix techniek · C5', '',
           'Gemaakt uit [dekkingsmatrix.csv](dekkingsmatrix.csv) met `controleer.py`. Pas het csv-bestand aan, niet deze tabel. '
           'Uitleg over de statussen en de grenzen staat in de [README](README.md).', '']
    uit += overzicht(rijen)
    for domein in dict.fromkeys(r['domein'] for r in rijen):
        uit += ['', f'## {domein}', '',
                '| ID en onderwerp | Status | Vindplaats en leerlingroute | Niveau | Interactief | Componenten en werking '
                '| Animatie | Oefenen | Borging | Tekortkoming | Overlap |', '|' + '---|' * 11]
        for r in (x for x in rijen if x['domein'] == domein):
            status = r['status']
            if r['status'] != r['status_op_main']:
                status += f"; op main: {r['status_op_main'].lower()}"
            route = r['vindplaats'] + '. ' + r['leerlingroute'] if r['vindplaats'] else r['leerlingroute']
            cellen = [f"**{r['id']}** {r['onderwerp']}", status, route, r['onderwijsniveau'], r['interactief'] or '–',
                      r['componentwerking'], r['animatie'] or '–', r['oefeningen'] or '–', r['vakinhoudelijke_borging'],
                      r['tekortkoming'], r['overlap'] or '–']
            uit.append('| ' + ' | '.join(c.replace('|', '/') for c in cellen) + ' |')
    return '\n'.join(uit) + '\n'


def controleer(rijen):
    fouten = []
    ids = [r['id'] for r in rijen]
    if ids != [f'T-{n:03d}' for n in range(1, 277)]:
        fouten.append('De IDs zijn niet precies T-001 t/m T-276 op volgorde.')
    register = [m for naam in REGISTERS for m in
                re.findall(r'^\| (T-\d{3}) \|', (HIER.parent / naam).read_text(encoding='utf-8'), re.M)]
    if sorted(register) != ids:
        fouten.append('De IDs wijken af van de twee ideeënregisters.')
    for r in rijen:
        if r['status'] not in STATUSSEN or r['status_op_main'] not in STATUSSEN:
            fouten.append(f"{r['id']}: onbekende status")
        if set(r['onderwijsniveau'].split(', ')) - set(NIVEAUS):
            fouten.append(f"{r['id']}: onbekend niveau")
        if r['status_op_main'] in STATUSSEN[:2] and not (
                r['vindplaats'] and r['interactief'] and r['animatie'] and r['oefeningen']):
            fouten.append(f"{r['id']}: beschrijving is niet compleet")
        if r['status_op_main'] == 'Niet gestart' and r['vindplaats']:
            fouten.append(f"{r['id']}: niet gestart, maar er staat een vindplaats")
        if r['overlap'] and set(r['overlap'].split(', ')) - set(ids):
            fouten.append(f"{r['id']}: onbekende overlap")
    for bestand in HIER.glob('*.md'):
        for doel in re.findall(r'\]\(([^)#?\s]+)[^)]*\)', bestand.read_text(encoding='utf-8')):
            if not doel.startswith('http') and not (HIER / doel).exists():
                fouten.append(f'{bestand.name}: link naar {doel} bestaat niet')
    return fouten


def main():
    with open(HIER / 'dekkingsmatrix.csv', encoding='utf-8', newline='') as f:
        rijen = list(csv.DictReader(f))
    doel, tekst = HIER / 'dekkingsmatrix.md', maak_tabel(rijen)
    fouten = []
    if '--check' in sys.argv:
        if not doel.exists() or doel.read_text(encoding='utf-8') != tekst:
            fouten.append('dekkingsmatrix.md is niet bijgewerkt; draai controleer.py zonder --check.')
    else:
        doel.write_text(tekst, encoding='utf-8')
    fouten += controleer(rijen)
    print('\n'.join(fouten) or f'In orde: {len(rijen)} onderwerpen, ' + ', '.join(
        f'{s.lower()} {n}' for s, n in zip(STATUSSEN, telling(rijen))))
    return bool(fouten)


if __name__ == '__main__':
    sys.exit(main())
