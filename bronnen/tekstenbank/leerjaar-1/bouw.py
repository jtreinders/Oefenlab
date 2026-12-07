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
    verdeling = {'betoog':8, 'uitdrukking':30, 'spreekwoord':30, 'formeel':8, 'informeel':8}
    eis(Counter(r['type'] for r in items) == verdeling == taal['recordaantallen'],
        'Onjuiste verdeling bij Taal herkennen')
    verdieping = taal['verdieping']
    eis(Counter(r['type'] for r in verdieping) == {'betoog':8, 'formeel':8},
        'Bronvoorbeelden voor verdieping zijn niet behouden')
    eis(len({r['id'] for r in items + verdieping}) == len(items + verdieping), 'Dubbele Taal-herkennen-ID')
    paren = {}
    lemma = set()
    for r in items:
        eis(r['docentreview_nodig'] is True and r['redactiestatus'] == 'inhoud_gecontroleerd',
            f"Redactie en docentreview apart vermelden: {r['id']}")
        eis(r['referentieniveau_inschatting'] in ('1F', '1F–2F', '2F'), f"Te hoog instapniveau: {r['id']}")
        if r['type'] == 'betoog':
            eis(r['woorden'] >= 50 and len(r['tekst'].split('\n\n')) >= 2
                and 2 <= len(set(r['argumenten'])) <= 3,
                f"Betoog mist opbouw of argumenten: {r['id']}")
            eis(all(x in r['tekst'] for x in [r['standpunt'], r['feit'], *r['argumenten']])
                and r['feit'] not in [r['standpunt'], *r['argumenten']]
                and r['standpunt'] not in r['argumenten'], f"Feit, standpunt of argument niet vindbaar: {r['id']}")
        if r['type'] in ('formeel', 'informeel'):
            paren.setdefault(r['paar_id'], []).append(r)
        if r['type'] in ('uitdrukking','spreekwoord'):
            sleutel = r['lemma'].casefold().rstrip('.')
            eis(sleutel not in lemma and r['doelfrase_in_tekst'].casefold() in r['tekst'].casefold(),
                f"Dubbele of onvindbare formulering: {r['id']}")
            lemma.add(sleutel)
    eis(len(paren) == 8 and all(sorted(r['type'] for r in paar) == ['formeel','informeel']
        and len({r['situatie'] for r in paar}) == 1
        and len({r['tekst'] for r in paar}) == 2 for paar in paren.values()),
        'Elk registerpaar heeft twee versies van dezelfde situatie nodig')
    for r in items + verdieping:
        url = r['bron'].get('url') or ''
        eis(not re.search(r'/toespraak-|/spreektekst-', url), f"Toespraak in de leerjaarselectie: {r['id']}")
        eis(all(r['opdracht'].get(k) for k in ('vraag', 'modelantwoord', 'feedback')),
            f"Onvolledig item: {r['id']}")
        eigen_context = r['rechten']['status'] in {'oorspronkelijke-redactionele-oefentekst',
                                                   'traditionele-formulering-eigen-context'}
        eis((r['rechten'].get('bewijs_url') or '').startswith('https://') or
            eigen_context and r['uitgeschreven_brontekst'] is False, f"Ontbrekend rechtenbewijs: {r['id']}")
        if r['publicatievorm'] == 'authentieke-brief-link-only':
            eis(r['tekst'] is None and url.startswith('https://'), f"Brief alleen via bron tonen: {r['id']}")
    authentiek = [r for r in main if r.get('leesselectie') in ('korte-1f', 'op-weg-1f')
                  and r.get('herkomst') == 'authentiek']
    eis(len(authentiek) == 22 and all(r.get('licentie_bewijs_url') for r in authentiek),
        'Verwacht 22 authentieke, aantoonbaar herbruikbare alternatieven')
    return {'schema_versie': 1, 'leerjaar': 1, 'leestekst_ids': [r['id'] for r in lees],
            'authentieke_leestekst_ids': [r['id'] for r in authentiek],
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
