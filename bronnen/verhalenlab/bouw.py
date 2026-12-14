#!/usr/bin/env python3
"""Bouwt het lab 'Verhalen lezen' uit fragmenten.py.

Schrijft site/nederlands/verhalen-lezen/data.js.
Met --check wordt alleen gecontroleerd of data.js actueel is.

Controles: unieke id's en titels, 3 tot 8 zinnen per fragment, het goede antwoord staat in de opties,
opties zijn uniek, aangewezen zinnen bestaan, elke vraag heeft uitleg, en elk onderdeel heeft vragen
bij minstens 10 verschillende fragmenten (een ronde is 10 vragen).
"""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from fragmenten import FRAGMENTEN

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
UIT = os.path.join(ROOT, 'site', 'nederlands', 'verhalen-lezen', 'data.js')
STAPPEN = ('soort', 'verteller', 'tijd')
IK = re.compile(r'\b(ik|mij|me|mijn)\b', re.I)


def buiten_dialoog(z):
    return re.sub(r'‘[^’]*’', ' ', z)


def maak():
    fout, uit, ids, titels = [], [], set(), set()
    per_stap = {s: set() for s in STAPPEN}
    for f in FRAGMENTEN:
        naam = f['id']
        if naam in ids: fout.append(f'{naam}: dubbel id')
        if f['titel'] in titels: fout.append(f'{naam}: dubbele titel')
        ids.add(naam); titels.add(f['titel'])
        ruw = f['zinnen']
        zinnen = [z[1:].strip() if z.startswith('¶') else z.strip() for z in ruw]
        alinea = [i for i, z in enumerate(ruw) if z.startswith('¶')]
        if not 3 <= len(zinnen) <= 8: fout.append(f'{naam}: {len(zinnen)} zinnen (moet 3 tot 8 zijn)')
        if any(not z for z in zinnen): fout.append(f'{naam}: lege zin')
        if '"' in ''.join(zinnen): fout.append(f'{naam}: gebruik ‘ en ’ voor dialoog, geen rechte dubbele aanhalingstekens')
        if not f.get('vragen'): fout.append(f'{naam}: geen vragen')
        for i, v in enumerate(f['vragen']):
            w = f'{naam} vraag {i + 1}'
            if v['stap'] not in STAPPEN: fout.append(f'{w}: onbekende stap {v["stap"]}'); continue
            per_stap[v['stap']].add(naam)
            if not v.get('vraag'): fout.append(f'{w}: vraagtekst ontbreekt')
            if not v.get('uitleg'): fout.append(f'{w}: uitleg ontbreekt')
            for r in v.get('markeer', []):
                if not 0 <= r < len(zinnen): fout.append(f'{w}: gemarkeerde zin {r} bestaat niet')
            if 'opties' in v:
                if v['goed'] not in v['opties']: fout.append(f'{w}: het goede antwoord staat niet in de opties')
                if len(set(v['opties'])) != len(v['opties']): fout.append(f'{w}: opties zijn niet uniek')
                if len(v['opties']) < 2: fout.append(f'{w}: minstens twee opties nodig')
            else:
                g = v['goed']
                if not isinstance(g, list) or not g: fout.append(f'{w}: klikvraag heeft goed = lijst met zinnen'); continue
                if len(set(g)) != len(g): fout.append(f'{w}: dubbele zin in goed')
                for r in g:
                    if not 0 <= r < len(zinnen): fout.append(f'{w}: zin {r} bestaat niet')
                if v.get('controle') == 'ik':
                    echt = [n for n, z in enumerate(zinnen) if IK.search(buiten_dialoog(z))]
                    if sorted(g) != echt: fout.append(f'{w}: zinnen met ik buiten de dialoog zijn {echt}, niet {sorted(g)}')
        uit.append({'id': naam, 'titel': f['titel'], 'zinnen': zinnen, 'alinea': alinea,
                    'woorden': [list(x) for x in f.get('woorden', [])],
                    'vragen': [{k: x for k, x in v.items() if k != 'controle'} for v in f['vragen']]})
    for s, fr in per_stap.items():
        if len(fr) < 10: fout.append(f'onderdeel {s}: vragen bij maar {len(fr)} fragmenten (minstens 10 nodig)')
    tekst = ('// Gemaakt door bronnen/verhalenlab/bouw.py uit fragmenten.py. Niet met de hand bewerken.\n'
             '// Alle fragmenten zijn geschreven voor Oefenlab; ze komen niet uit bestaande boeken.\n'
             'export default ' + json.dumps(uit, ensure_ascii=False, indent=1) + ';\n')
    return fout, tekst, uit, per_stap


def main():
    fout, tekst, uit, per_stap = maak()
    if fout:
        print('\n'.join('FOUT ' + x for x in fout)); sys.exit(1)
    n = {s: sum(1 for f in uit for v in f['vragen'] if v['stap'] == s) for s in STAPPEN}
    if '--check' in sys.argv:
        oud = open(UIT, encoding='utf-8').read() if os.path.exists(UIT) else ''
        if oud != tekst: print('Verhalenlab niet actueel: draai python3 bronnen/verhalenlab/bouw.py'); sys.exit(1)
        print(f'Verhalenlab actueel: {len(uit)} fragmenten, vragen per onderdeel {n}.'); return
    os.makedirs(os.path.dirname(UIT), exist_ok=True)
    open(UIT, 'w', encoding='utf-8').write(tekst)
    print(f'Verhalenlab gebouwd: {len(uit)} fragmenten, vragen per onderdeel {n}, '
          f'fragmenten per onderdeel { {s: len(x) for s, x in per_stap.items()} }.')


if __name__ == '__main__':
    main()
