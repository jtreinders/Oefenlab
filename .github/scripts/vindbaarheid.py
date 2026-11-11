#!/usr/bin/env python3
"""Vindbaarheid na publicatie: lastmod in de sitemap en IndexNow voor Bing.

  vindbaarheid.py lastmod             zet per sitemap-URL de datum van de laatste commit
  vindbaarheid.py sleutel             maakt verificatiebestand uit INDEXNOW_KEY
  vindbaarheid.py indexnow BESTAND    meldt sitemap-URL's waarvan bestanden zijn vervangen

Alleen indexnow doet netwerkverzoeken; sleutel en lastmod wijzigen lokale sitebestanden.
"""
import json
import os
import re
import subprocess
import sys
import xml.etree.ElementTree as ET
from pathlib import Path
from urllib.request import Request, urlopen

SITE = Path('site')
ORIGIN = 'https://jtreinders.nl/'
NS = 'http://www.sitemaps.org/schemas/sitemap/0.9'
HOMEPAGE = ('index.html', 'onderdelen.js', 'homepage.js', 'homepage.css', 'homepage-niveaus.js')
INDEXNOW = 'https://api.indexnow.org/indexnow'


def bereik(url):
    """Bestanden en mappen (eindigend op '/') onder site/ die bij deze pagina horen."""
    if not url.startswith(ORIGIN):
        raise ValueError(f'URL buiten de site: {url}')
    rel = url[len(ORIGIN):].split('#')[0].split('?')[0]
    if rel == '' or rel.endswith('/'):
        rel += 'index.html'
    if rel == 'index.html':
        return list(HOMEPAGE)
    if rel.endswith('/index.html'):
        return [rel[:-len('index.html')]]  # App met eigen map: elk bestand telt.
    return [rel]


def hoort_bij(rel, scope):
    return any(rel == s or (s.endswith('/') and rel.startswith(s)) for s in scope)


def sitemap_urls(pad=SITE / 'sitemap.xml'):
    return [n.text.strip() for n in ET.parse(pad).iter(f'{{{NS}}}loc')]


def laatste_commit(scope, cwd='.'):
    # Git behandelt de grenscommit van een shallow clone alsof alle bestanden
    # daar nieuw zijn. Dat is geen betrouwbare wijzigingsdatum.
    shallow = subprocess.check_output(['git', 'rev-parse', '--is-shallow-repository'],
                                      cwd=cwd, text=True).strip()
    if shallow == 'true':
        return None
    paden = [str(SITE / s) for s in scope]
    uit = subprocess.run(['git', 'log', '-1', '--format=%cI', 'HEAD', '--', *paden],
                         cwd=cwd, capture_output=True, text=True, check=True).stdout.strip()
    return uit or None


def zet_lastmod(pad=SITE / 'sitemap.xml', cwd='.'):
    ET.register_namespace('', NS)
    boom = ET.parse(pad)
    zonder = 0
    for url in boom.getroot().findall(f'{{{NS}}}url'):
        for oud in url.findall(f'{{{NS}}}lastmod'):
            url.remove(oud)
        datum = laatste_commit(bereik(url.find(f'{{{NS}}}loc').text.strip()), cwd)
        if datum:
            el = ET.SubElement(url, f'{{{NS}}}lastmod')
            el.text = datum
        else:
            zonder += 1  # Geen geschiedenis (bijv. ondiepe checkout): liever geen datum dan een foute.
    ET.indent(boom, space='  ')
    boom.write(pad, encoding='utf-8', xml_declaration=True)
    with open(pad, 'a', encoding='utf-8') as f:
        f.write('\n')
    print(f'lastmod gezet; zonder datum: {zonder}')


def sleutel():
    key = os.environ.get('INDEXNOW_KEY', '').strip()
    if key and not re.fullmatch(r'[A-Za-z0-9-]{8,128}', key):
        raise ValueError('Ongeldige INDEXNOW_KEY; gebruik 8–128 letters, cijfers of koppeltekens.')
    return key


def maak_sleutelbestand():
    key = sleutel()
    if not key:
        print('IndexNow overgeslagen: INDEXNOW_KEY ontbreekt.')
        return
    (SITE / f'{key}.txt').write_text(key, encoding='utf-8')
    print('IndexNow-verificatiebestand klaargezet voor SFTP.')


def te_melden(gewijzigd, urls):
    return [u for u in urls if any(hoort_bij(rel, bereik(u)) for rel in gewijzigd)][:10000]


def indexnow(gewijzigd_bestand):
    key = sleutel()
    if not key:
        print('IndexNow overgeslagen: INDEXNOW_KEY ontbreekt.')
        return
    gewijzigd = [r for r in Path(gewijzigd_bestand).read_text().splitlines() if r]
    urls = te_melden(gewijzigd, sitemap_urls())
    if not urls:
        print('IndexNow: geen gewijzigde pagina’s uit de sitemap; niets gemeld.')
        return
    # Controleer de daadwerkelijk gepubliceerde sleutel vóór de POST. Een oude
    # hostingversie of niet-bereikbaar verificatiebestand mag geen melding sturen.
    key_url = f'{ORIGIN}{key}.txt'
    with urlopen(key_url, timeout=20) as r:
        if r.status != 200 or r.read(129).decode('utf-8').strip() != key:
            raise ValueError('Online IndexNow-verificatiebestand klopt niet.')
    body = json.dumps({'host': 'jtreinders.nl', 'key': key, 'keyLocation': f'{ORIGIN}{key}.txt',
                       'urlList': urls}).encode()
    req = Request(INDEXNOW, data=body, method='POST',
                  headers={'Content-Type': 'application/json; charset=utf-8'})
    with urlopen(req, timeout=20) as r:
        if r.status not in (200, 202):
            raise ValueError('IndexNow heeft de melding niet geaccepteerd.')
        print(f'IndexNow: {len(urls)} pagina’s gemeld, HTTP {r.status}.')


if __name__ == '__main__':
    if sys.argv[1:2] == ['lastmod']:
        zet_lastmod()
    elif sys.argv[1:2] == ['sleutel']:
        maak_sleutelbestand()
    elif sys.argv[1:2] == ['indexnow'] and len(sys.argv) == 3:
        try:
            indexnow(sys.argv[2])
        except Exception as fout:
            # Ook buiten Actions non-blocking. Geen URL/key of externe foutbody loggen.
            print(f'::warning::IndexNow niet voltooid ({type(fout).__name__}); publicatie blijft geslaagd.')
    else:
        raise SystemExit(__doc__)
