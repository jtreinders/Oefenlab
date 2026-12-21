#!/usr/bin/env python3
"""Maakt site/techniek/gereedschap/borden.js uit de ISO 7010-borden in deze map.

Bron: Wikimedia Commons, bestanden "ISO 7010 Mxxx.svg", daar gemarkeerd als publiek domein
(zie LEESMIJ.md). Het verbodsbord "geen handschoenen" is ISO 7010 P028.

Gebruik:  python3 bronnen/gereedschap/borden/bouw.py [--check]
"""
import re, sys, json
from pathlib import Path
HIER = Path(__file__).resolve().parent
DOEL = HIER.parents[2] / 'site/techniek/gereedschap/borden.js'
BORDEN = {'bril': 'M004', 'gehoor': 'M003', 'stof': 'M016', 'handschoen': 'M009', 'schoenen': 'M008'}

def binnen(code):
    s = (HIER / f'ISO_7010_{code}.svg').read_text(encoding='utf-8')
    m = re.match(r'<svg[^>]*?(?: fill-rule="(\w+)")?[^>]*>(.*)</svg>\s*$', s, re.S)
    regel, body = m.group(1), m.group(2)
    return f'<g fill-rule="{regel}">{body}</g>' if regel else body

def maak():
    uit = {k: binnen(c) for k, c in BORDEN.items()}
    # P028 "geen handschoenen": het echte bord; het clipPath krijgt een eigen id
    p28 = binnen('P028').replace('id="A"', 'id="iso-p028-a"').replace('url(#A)', 'url(#iso-p028-a)')
    assert 'id="A"' not in p28 and 'url(#A)' not in p28
    uit['geenhandschoen'] = p28
    kop = ('/* borden.js – GEMAAKT door bronnen/gereedschap/borden/bouw.py; niet met de hand wijzigen.\n'
           '   ISO 7010-borden van Wikimedia Commons (publiek domein). Tekenvlak 265 x 265. */\n')
    return kop + 'export const BORDSVG=' + json.dumps(uit, ensure_ascii=False, indent=1) + ';\n'

tekst = maak()
if '--check' in sys.argv:
    sys.exit(0 if DOEL.read_text(encoding='utf-8') == tekst else 1)
DOEL.write_text(tekst, encoding='utf-8')
print('geschreven:', DOEL)
