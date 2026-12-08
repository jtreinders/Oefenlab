#!/usr/bin/env python3
"""Genereer de statische leerlingselectie; werkt offline met alleen Python."""
import argparse
from collections import Counter
import hashlib
import json
from pathlib import Path
import re
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[2]
BRON = Path(__file__).with_name('teksten.jsonl')
APP = ROOT / 'site/nederlands/tekstenbank'
DOEL = {'informeren', 'overtuigen', 'instrueren', 'amuseren', 'activeren', 'beschouwen'}
LICENTIES = {'CC0-1.0', 'CC-BY-SA-4.0', 'CC-BY-SA-3.0', 'CC-BY-3.0', 'CC-BY-4.0', 'PDM-1.0'}
SITEVELDEN = ('id', 'titel', 'tekst', 'primair_tekstdoel', 'secundair_tekstdoel',
              'licentie', 'licentie_url', 'licentie_bewijs_url', 'bron', 'bron_url',
              'versie_url', 'bewerkers_url', 'auteursvermelding', 'afbeelding', 'woorden',
              'lengteklasse', 'auteur', 'publicatiejaar', 'onderwijsstatus', 'bewerkingen',
              'doel_motivering', 'herkomst', 'variant_van', 'tijdvak', 'tekstsoort',
              'tekstvorm', 'onderwerp', 'tekstlocatie', 'referentieniveau_inschatting', 'leesselectie', 'woordsteun', 'tussenkopjes',
              'oorspronkelijke_titel', 'brontaal', 'oorspronkelijke_taal', 'auteur_overleden', 'sterfjaar_bron',
              'brondatering', 'rechten_basis', 'bron_rechten_url')


def eisen(ok, msg):
    if not ok:
        raise ValueError(msg)


def https(url):
    return isinstance(url, str) and urlparse(url).scheme == 'https' and bool(urlparse(url).hostname)


def hashtekst(tekst):
    return hashlib.sha256(tekst.encode('utf-8')).hexdigest()


def bouw():
    bron = [json.loads(r) for r in BRON.read_text(encoding='utf-8').splitlines() if r.strip()]
    ids = {x['id']: x for x in bron}
    eisen(len(ids) == len(bron), 'Dubbele tekst-ID')
    eisen(len({x['tekst_sha256'] for x in bron}) == len(bron), 'Dubbele tekst')
    site = []
    for r in bron:
        id_ = r['id']
        eisen(re.fullmatch(r'NL-[0-9a-f]{14}', id_), f'{id_}: ongeldige tekst-ID')
        eisen(r['primair_tekstdoel'] in DOEL, f'{id_}: onbekend doel')
        eisen(r['secundair_tekstdoel'] is None or r['secundair_tekstdoel'] in DOEL - {r['primair_tekstdoel']},
              f'{id_}: ongeldig tweede tekstdoel')
        eisen(r['tekst'].strip() and r['tekst_sha256'] == hashtekst(r['tekst']), f'{id_}: tekstcontrolesom')
        woorden = re.findall(r"[^\W_]+(?:[’'\-][^\W_]+)*", r['tekst'], re.UNICODE)
        eisen(2 <= len(woorden) == r['woorden'] <= 1200, f'{id_}: woordtelling')
        eisen(r['licentie'] in LICENTIES and r['rechten_gecontroleerd'] is True and
              all(https(r[k]) for k in ('bron_url', 'licentie_url', 'licentie_bewijs_url')),
              f'{id_}: rechten of bronvermelding ontbreekt')
        if r['licentie'] in {'CC-BY-SA-4.0','CC-BY-SA-3.0'}:
            eisen(r['attributie_verplicht'] and r['auteursvermelding'] and
                  https(r['versie_url']) and 'oldid=' in r['versie_url'] and https(r['bewerkers_url']),
                  f'{id_}: onvolledige CC BY-SA-attributie')
            versie_nr = r['licentie'].rsplit('-',1)[-1]
            eisen(r['licentie_url'] == f'https://creativecommons.org/licenses/by-sa/{versie_nr}/',
                  f'{id_}: onjuiste BY-SA-licentieversie')
        if r['licentie'] in {'CC-BY-3.0', 'CC-BY-4.0'}:
            versie_nr = r['licentie'].rsplit('-',1)[-1]
            eisen(r['attributie_verplicht'] and r['auteursvermelding'] and
                  f'CC BY {versie_nr}' in r['auteursvermelding'] and
                  r['licentie_url'] == f'https://creativecommons.org/licenses/by/{versie_nr}/',
                  f'{id_}: onvolledige CC BY-attributie')
        if r['afbeelding']:
            eisen(re.fullmatch(r'beelden/[a-z0-9-]+\.webp', r['afbeelding']) and
                  (APP / r['afbeelding']).is_file() and r['licentie'] == 'PDM-1.0',
                  f'{id_}: beeld ontbreekt of heeft ongeldige toestemming')
        if r.get('leesselectie') == 'klassieke-kinderboeken':
            eisen(r['herkomst'] == 'vertaald' and r['tijdvak'] == 'historisch' and r['primair_tekstdoel'] == 'amuseren'
                  and r['licentie'] == 'PDM-1.0' and r['fragment'] and r['publiceren_op_site']
                  and r.get('oorspronkelijke_titel') and r.get('brontaal') in {'en','de','fr','it','es','sv','da','no','ru','cs','pl','ar','zh','ja'}
                  and r.get('oorspronkelijke_taal') and r.get('tekstlocatie') and r.get('bewerkingen')
                  and ((type(r.get('auteur_overleden')) is int and r['auteur_overleden'] <= 1955
                        and https(r.get('sterfjaar_bron')))
                       or (r.get('rechten_basis') == 'historische-anonieme-uitgave'
                           and not r.get('auteur_overleden') and https(r.get('bron_rechten_url'))))
                  and type(r.get('publicatiejaar')) is int
                  and r['publicatiejaar'] <= 1955
                  and r['referentieniveau_inschatting'] in ('1F','1F–2F','2F'),
                  f'{id_}: klassieke vertaling mist niveau, bron, sterfjaar of hergebruikbewijs')
        elif r['tijdvak'] == 'historisch' and r['primair_tekstdoel'] == 'amuseren':
            eisen(bool(r['variant_van']) == r['publiceren_op_site'], f'{id_}: oude fictie alleen als taalbewerking')
        if r.get('leesselectie') == 'op-weg-1f':
            eisen(r['referentieniveau_inschatting'] is None and r.get('woordsteun'),
                  f'{id_}: op weg naar 1F is een leesroute, geen niveau')
        if r.get('leesselectie') == 'leerjaar-1-informatief':
            kopjes = r.get('tussenkopjes')
            eisen(isinstance(kopjes, list) and len(kopjes) == len(r['tekst'].split('\n\n'))
                  and all(k is None or isinstance(k, str) and k.strip() for k in kopjes)
                  and sum(bool(k) for k in kopjes) >= 2,
                  f'{id_}: tussenkopjes ontbreken of sluiten niet aan op de alinea’s')
        if r.get('leesselectie') == 'vertaald-uit-engels':
            eisen(r['herkomst'] == 'vertaald' and r.get('brontaal') == 'en'
                  and r.get('oorspronkelijke_taal') and r.get('oorspronkelijke_titel')
                  and r.get('bewerkingen') and r['attributie_verplicht'] and r['auteursvermelding']
                  and r['referentieniveau_inschatting'] in ('1F', '1F–2F', '2F'),
                  f'{id_}: vertaalherkomst of lesniveau ontbreekt')
        if not r['publiceren_op_site']:
            continue
        x = {k: r[k] for k in SITEVELDEN if r.get(k) is not None}
        if r['variant_van']:
            origineel = ids.get(r['variant_van'])
            t = r['origineel_tekst']
            eisen(origineel and r['herkomst'] == 'bewerkt' and origineel['herkomst'] == 'authentiek'
                  and origineel['licentie'] == 'PDM-1.0' and t and t != r['tekst']
                  and origineel['tekst'].startswith(t) and origineel['bron_url'] == r['bron_url'],
                  f'{id_}: bewerking niet herleidbaar naar origineel')
            x['origineel'] = {'titel': origineel['titel'], 'tekst': t,
                              'bron_url': origineel['bron_url'], 'licentie': origineel['licentie']}
        site.append(x)
    eisen({x['primair_tekstdoel'] for x in site} == DOEL, 'Niet alle tekstdoelen staan online')
    return {'schema_versie': 1, 'teksten': site,
            'statistiek': {'op_site': len(site), 'per_doel': dict(Counter(x['primair_tekstdoel'] for x in site)),
                           'moderniseringen': sum(bool(x.get('variant_van')) for x in site)}}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='controleer de gegenereerde sitebestanden')
    args = parser.parse_args()
    uitvoer = bouw()
    txt = json.dumps(uitvoer, ensure_ascii=False, separators=(',', ':')) + '\n'
    pad = APP / 'data/tekstenbank.json'
    if args.check:
        eisen(pad.is_file() and pad.read_text(encoding='utf-8') == txt,
              'Site-export loopt achter; draai python3 bronnen/tekstenbank/bouw.py')
    else:
        pad.parent.mkdir(parents=True, exist_ok=True)
        pad.write_text(txt, encoding='utf-8')
    print(f"Tekstenbank: {uitvoer['statistiek']['op_site']} webteksten; "
          f"{uitvoer['statistiek']['moderniseringen']} taalbewerkingen.")


if __name__ == '__main__':
    main()
