#!/usr/bin/env python3
"""Bouw de centrale, statische oefendata voor Lezen en Taal herkennen."""
from collections import Counter
import argparse
import hashlib
import json
from pathlib import Path
import re

HERE = Path(__file__).resolve().parent
PROJECT = HERE.parents[2]
PUBLIC = PROJECT / 'site/nederlands/tekstenbank/data'
DOELEN = {'informeren', 'overtuigen', 'instrueren', 'amuseren', 'activeren'}

def eis(goed, fout):
    if not goed:
        raise ValueError(fout)

def laad_jsonl(naam):
    return [json.loads(l) for l in (HERE / naam).read_text(encoding='utf-8').splitlines() if l.strip()]

def hashcheck(r):
    eis(hashlib.sha256(r['tekst'].encode('utf-8')).hexdigest() == r['tekst_sha256'], f"Tekstcontrole {r['id']}")

def woordraadkaart(r):
    eis(r['leerjaar'] == 1 and r['tekst'].count(r['aanwijzing']) == 1,
        f"Onvindbare woordraadaanwijzing: {r['id']}")
    eis(re.search(r'(?<!\w)' + re.escape(r['doelwoord']) + r'(?!\w)', r['tekst'], re.IGNORECASE),
        f"Doelwoord ontbreekt: {r['id']}")
    eis(r['betekenis'].strip() and len(set(r['afleiders'])) == 3 and r['betekenis'] not in r['afleiders'],
        f"Antwoord of afleiders niet bruikbaar: {r['id']}")

def tekstdoelkaart(r):
    eis(r['leerjaar'] == 1 and r['antwoord'] == r['primair_tekstdoel'] and r['antwoord'] in DOELEN,
        f"Onbekend tekstdoel: {r['id']}")
    eis(set(r['opties']) == DOELEN and len(r['opties']) == len(DOELEN)
        and r['tekst'].count(r['aanwijzing']) == 1 and r['feedback'].strip(),
        f"Aanwijzing of feedback onvolledig: {r['id']}")

def build():
    w = laad_jsonl('woordraden.jsonl')
    t = laad_jsonl('tekstdoel.jsonl')
    eis(Counter(r['strategie'] for r in w) == dict.fromkeys(('synoniem','omschrijving','voorbeeld','tegenstelling'),10),
        'Woordraden vraagt precies tien kaarten per strategie')
    eis(Counter(r['antwoord'] for r in t) ==
        {'activeren':14,'amuseren':14,'informeren':4,'instrueren':4,'overtuigen':4},
        'Tekstdoelverdeling klopt niet')
    eis(len({r['id'] for r in w+t}) == 80, 'Dubbele oefening-ID')
    eis(len({r['tekst_sha256'] for r in w+t}) == 80, 'Dubbele oefentekst')
    for r in w: hashcheck(r); woordraadkaart(r)
    for r in t: hashcheck(r); tekstdoelkaart(r)
    main = json.loads((PUBLIC / 'tekstenbank.json').read_text(encoding='utf-8'))['teksten']
    lees = [r for r in main if r.get('leesselectie') == 'leerjaar-1-informatief']
    eis(len(lees) == 30, 'Verwacht 30 informerende teksten voor leerjaar 1')
    eis(all(r['primair_tekstdoel'] == 'informeren' and
            r['referentieniveau_inschatting'] in ('1F','1F–2F','2F') and 150 <= r['woorden'] <= 350
            and 4 <= len(r['tekst'].split('\n\n')) <= 6 for r in lees), 'Leestekst buiten het gevraagde profiel')
    taal = json.loads((HERE / 'taal-herkennen.json').read_text(encoding='utf-8'))
    items = taal['items']
    eis(Counter(r['type'] for r in items) == {'betoog':8,'uitdrukking':12,'spreekwoord':8,'formeel':8},
        'Onjuiste verdeling bij Taal herkennen')
    eis(len({r['id'] for r in items}) == 36, 'Dubbele Taal-herkennen-ID')
    for r in items:
        url = r['bron'].get('url') or ''
        eis(not re.search(r'/toespraak-|/spreektekst-', url), f"Toespraak in de leerjaarselectie: {r['id']}")
        eis(r['opdracht']['vraag'] and r['opdracht']['modelantwoord'] and r['opdracht']['feedback']
            and r['rechten']['bewijs_url'].startswith('https://'), f"Onvolledig item: {r['id']}")
        if r['publicatievorm'] == 'authentieke-brief-link-only':
            eis(r['tekst'] is None and url.startswith('https://'), f"Brief alleen via bron tonen: {r['id']}")
    return {'schema_versie': 1, 'leerjaar': 1, 'leestekst_ids': [r['id'] for r in lees],
            'woordraden': w, 'tekstdoel': t, 'taal_herkennen': taal}

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check',action='store_true')
    args = parser.parse_args()
    data = json.dumps(build(),ensure_ascii=False,separators=(',',':'))+'\n'
    f = PUBLIC / 'leerjaar-1.json'
    if args.check: eis(f.is_file() and f.read_text(encoding='utf-8') == data, 'Oefenexport loopt achter')
    else: f.write_text(data,encoding='utf-8')
    print('Leerjaar 1: 30 leesteksten, 40 woordraden, 40 tekstdoelkaarten en materiaal voor Taal herkennen.')
