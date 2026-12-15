#!/usr/bin/env python3
"""Bouw de centrale, statische oefendata voor Lezen en Taal herkennen."""
from collections import Counter
import argparse
import hashlib
import json
from pathlib import Path
import re

from hoofd_bijzaken import laad_hoofdzaken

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

def markeringen(tekst, fragmenten, id_):
    """Eén letterlijk voorkomen per fragment, ook bij mogelijke overlap."""
    intervallen = []
    for fragment in fragmenten:
        eis(isinstance(fragment, str) and fragment.strip() == fragment and fragment,
            f"Lege markering: {id_}")
        begin = tekst.find(fragment)
        eis(begin >= 0 and tekst.find(fragment, begin + 1) == -1,
            f"Markering staat hier niet precies één keer: {id_} {fragment!r}")
        intervallen.append((begin, begin + len(fragment)))
    intervallen.sort()
    eis(all(vorige[1] <= volgende[0] for vorige, volgende in zip(intervallen, intervallen[1:])),
        f"Overlappende markeringen: {id_}")
    return intervallen


def aanvullend_taalmateriaal(taal):
    aanvulling = json.loads((HERE / 'taal-herkennen-aanvulling.json').read_text(encoding='utf-8'))
    extra = aanvulling['items']
    eis(Counter(r['type'] for r in extra) == dict.fromkeys(('betoog','formeel','informeel'), 12),
        'Verwacht twaalf extra betogen en twaalf extra registerparen')
    afleiders = aanvulling['afleiders']
    lemma_ids = {r['id'] for r in taal['items'] if 'lemma' in r}
    eis(set(afleiders) == lemma_ids, 'Verwacht afleiders voor alle bestaande lemma’s')
    for r in taal['items']:
        if r['id'] not in afleiders:
            continue
        opties = afleiders[r['id']]
        normaliseer = lambda t: re.sub(r'[.!?]+$', '', t.strip()).casefold()
        eis(len(opties) == 3 and {o['soort'] for o in opties} == {'letterlijk', 'anders'}
            and all(o['tekst'].strip() for o in opties)
            and len({normaliseer(o['tekst']) for o in opties}) == 3
            and all(normaliseer(o['tekst']) != normaliseer(r['opdracht']['modelantwoord']) for o in opties),
            f"Afleiders ontbreken of zijn dubbel: {r['id']}")
        r['afleiders'] = opties
        markeringen(r['tekst'], [r['doelfrase_in_tekst']], r['id'])
    eis(len(lemma_ids) == 60, 'Verwacht zestig vaste formuleringen')
    letterlijke_zinnen, feitzinnen = aanvulling['letterlijke_zinnen'], aanvulling['feit_of_mening']
    eis(len(letterlijke_zinnen) == len({r['lemma_id'] for r in letterlijke_zinnen}) == 20,
        'Verwacht twintig letterlijke zinnen, ieder met een ander lemma')
    for r in letterlijke_zinnen:
        eis(r['lemma_id'] in lemma_ids and r['antwoord'] == 'letterlijk', f"Onbekend lemma: {r['id']}")
        markeringen(r['tekst'], [r['doelfrase_in_tekst']], r['id'])
    eis(Counter(r['antwoord'] for r in feitzinnen) == {'feit':20,'mening':20},
        'Verwacht twintig controleerbare beweringen en twintig meningen')
    eis(sum(r['waar'] is False for r in feitzinnen) >= 4, 'Onware controleerbare beweringen ontbreken')
    for r in feitzinnen:
        eis((type(r['waar']) is bool and (r.get('controlebron', {}).get('url', '').startswith('https://')
                                         or bool(r.get('controle', '').strip()))
             if r['antwoord'] == 'feit' else r['waar'] is None)
            and r['uitleg'].strip(), f"Onvolledig feit of mening: {r['id']}")
        if r['antwoord'] == 'mening':
            eis(isinstance(r.get('signaalwoord'), str) and
                len(re.findall(r'(?<!\w)' + re.escape(r['signaalwoord']) + r'(?!\w)', r['tekst'])) == 1,
                f"Signaalwoord ontbreekt of staat niet precies één keer in de zin: {r['id']}")
        else:
            eis(r.get('signaalwoord') is None, f"Feit met signaalwoord: {r['id']}")
    eis(sum(r['tekst'].startswith('Ik ') for r in feitzinnen if r['antwoord'] == 'feit') >= 5,
        'Verwacht minstens vijf feiten die met ik beginnen')
    soorten = {'aanhef', 'aanspreekvorm', 'afsluiting', 'woordkeuze', 'zinsbouw', 'leesteken'}
    for r in taal['items']:
        if r['type'] in ('formeel', 'informeel'):
            m = r.get('markeringen')
            eis(isinstance(m, dict) and set(m) <= soorten, f"Registermarkering ontbreekt: {r['id']}")
            fragmenten = [f for v in m.values() for f in ([v] if isinstance(v, str) else v)]
            eis(len(fragmenten) >= 3, f"Minder dan drie registermarkeringen: {r['id']}")
            markeringen(r['tekst'], fragmenten, r['id'])
    nieuw = extra + letterlijke_zinnen + feitzinnen
    alle = taal['items'] + taal['verdieping'] + nieuw
    eis(len({r['id'] for r in alle}) == len(alle), 'Dubbele Taal-herkennen-ID')
    eis(len({r['tekst'] for r in nieuw}) == len(nieuw), 'Dubbele nieuwe oefentekst')
    for r in nieuw:
        eis(r['docentreview_nodig'] is True and r['herkomst'] in {'gegenereerd','authentiek','bewerkt','vertaald'},
            f"Ontbrekende herkomst of reviewstatus: {r['id']}")
        if r['herkomst'] != 'gegenereerd':
            eis(all(r['bron'].get(k) for k in ('auteur', 'url')) and
                all(r['rechten'].get(k) for k in ('bewijs_url', 'licentie')),
                f"Bronetiket ontbreekt: {r['id']}")
    midden_achter = 0
    drie = 0
    for r in extra:
        if r['type'] == 'betoog':
            fragmenten = [r['standpunt'], r['feit'], r['mening_geen_argument'], *r['argumenten'], *r.get('toelichting', [])]
            markeringen(r['tekst'], fragmenten, r['id'])
            midden_achter += r['tekst'].index(r['standpunt']) > r['tekst'].index(r['argumenten'][0])
            drie += len(r['argumenten']) == 3
        else:
            eis(set(r['markeringen']) == {'aanhef','aanspreekvorm','afsluiting','woordkeuze'},
                f"Onvolledige registermarkering: {r['id']}")
            markeringen(r['tekst'], r['markeringen'].values(), r['id'])
    eis(midden_achter >= 4 and 0 < drie < len(extra) // 3,
        'Varieer de positie van het standpunt en het aantal argumenten')
    taal['items'] += extra
    taal['recordaantallen'] = dict(Counter(r['type'] for r in taal['items']))
    taal['letterlijke_zinnen'] = letterlijke_zinnen
    taal['feit_of_mening'] = feitzinnen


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
    aanvullend_taalmateriaal(taal)
    items = taal['items']
    verdeling = {'betoog':20, 'uitdrukking':30, 'spreekwoord':30, 'formeel':20, 'informeel':20}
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
            if 'mening_geen_argument' not in r:
                markeringen(r['tekst'], [r['standpunt'], r['feit'], *r['argumenten'], *r.get('toelichting', [])], r['id'])
        if r['type'] in ('formeel', 'informeel'):
            paren.setdefault(r['paar_id'], []).append(r)
        if r['type'] in ('uitdrukking','spreekwoord'):
            sleutel = r['lemma'].casefold().rstrip('.')
            eis(sleutel not in lemma and r['doelfrase_in_tekst'].casefold() in r['tekst'].casefold(),
                f"Dubbele of onvindbare formulering: {r['id']}")
            lemma.add(sleutel)
    eis(len(paren) == 20 and all(sorted(r['type'] for r in paar) == ['formeel','informeel']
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
    hoofdzaken = laad_hoofdzaken(HERE / 'hoofd-bijzaken.json', eis=eis, markeringen=markeringen)
    return {'schema_versie': 1, 'leerjaar': 1, 'leestekst_ids': [r['id'] for r in lees],
            'authentieke_leestekst_ids': [r['id'] for r in authentiek],
            'woordraden': w, 'tekstdoel': t, 'taal_herkennen': taal,
            'hoofd_bijzaken': hoofdzaken}

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check',action='store_true')
    args = parser.parse_args()
    data = json.dumps(build(),ensure_ascii=False,separators=(',',':'))+'\n'
    f = PUBLIC / 'leerjaar-1.json'
    if args.check: eis(f.is_file() and f.read_text(encoding='utf-8') == data, 'Oefenexport loopt achter')
    else: f.write_text(data,encoding='utf-8')
    print('Leerjaar 1: 30 leesteksten, 40 woordraden, 40 tekstdoelkaarten en materiaal voor Taal herkennen.')
    print('Hoofd- en bijzaken: 16 teksten, 60 tekstverbanden en 20 signaalwoord-invulfragmenten.')
