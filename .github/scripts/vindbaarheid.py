#!/usr/bin/env python3
"""Vindbaarheid na publicatie: lastmod in de sitemap en IndexNow voor Bing.

  vindbaarheid.py lastmod             zet per sitemap-URL de datum van de laatste commit
  vindbaarheid.py indexnow BESTAND    meldt sitemap-URL's waarvan bestanden zijn vervangen

Beide werken alleen op site/; er wordt niets naar de hosting geschreven.
"""
import json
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
    kandidaten = [p for p in SITE.glob('*.txt') if re.fullmatch(r'[0-9a-f]{32}', p.stem)]
    if len(kandidaten) != 1 or kandidaten[0].read_text().strip() != kandidaten[0].stem:
        raise SystemExit('IndexNow-sleutelbestand ontbreekt of klopt niet.')
    return kandidaten[0].stem


def te_melden(gewijzigd, urls):
    return [u for u in urls if any(hoort_bij(rel, bereik(u)) for rel in gewijzigd)][:10000]


def indexnow(gewijzigd_bestand):
    gewijzigd = [r for r in Path(gewijzigd_bestand).read_text().splitlines() if r]
    urls = te_melden(gewijzigd, sitemap_urls())
    if not urls:
        print('IndexNow: geen gewijzigde pagina’s uit de sitemap; niets gemeld.')
        return
    key = sleutel()
    body = json.dumps({'host': 'jtreinders.nl', 'key': key, 'keyLocation': f'{ORIGIN}{key}.txt',
                       'urlList': urls}).encode()
    req = Request(INDEXNOW, data=body, method='POST',
                  headers={'Content-Type': 'application/json; charset=utf-8'})
    with urlopen(req, timeout=20) as r:
        print(f'IndexNow: {len(urls)} pagina’s gemeld, HTTP {r.status}.')


if __name__ == '__main__':
    if sys.argv[1:2] == ['lastmod']:
        zet_lastmod()
    elif sys.argv[1:2] == ['indexnow'] and len(sys.argv) == 3:
        indexnow(sys.argv[2])
    else:
        raise SystemExit(__doc__)
