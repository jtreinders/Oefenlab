#!/usr/bin/env python3
"""Maakt site/techniek/gereedschap/borden.js uit de ISO 7010-borden in deze map.

Bron: Wikimedia Commons, bestanden "ISO 7010 Mxxx.svg", daar gemarkeerd als publiek domein
(zie LEESMIJ.md). Het verbodsbord "geen handschoenen" (P028) is hier opgebouwd uit het
pictogram van M009, zwart op wit, met de rode rand en schuine balk van een verbodsbord.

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
    # P028: pictogram van M009 (alles behalve de blauwe cirkel), zwart, iets kleiner, met verbodsrand
    m9 = binnen('M009')
    picto = re.sub(r'<path [^>]*fill="#005387"/>', '', m9, count=1).replace('fill="#fff"', 'fill="#000"')
    uit['geenhandschoen'] = ('<circle cx="132.5" cy="132.5" r="132.5" fill="#fff"/>'
        f'<g transform="translate(132.5 132.5) scale(.78) translate(-132.5 -132.5)">{picto}</g>'
        '<circle cx="132.5" cy="132.5" r="117" fill="none" stroke="#b71f2e" stroke-width="27"/>'
        '<path d="M49.8 49.8L215.2 215.2" stroke="#b71f2e" stroke-width="27"/>')
    kop = ('/* borden.js – GEMAAKT door bronnen/gereedschap/borden/bouw.py; niet met de hand wijzigen.\n'
           '   ISO 7010-borden van Wikimedia Commons (publiek domein). Tekenvlak 265 x 265. */\n')
    return kop + 'export const BORDSVG=' + json.dumps(uit, ensure_ascii=False, indent=1) + ';\n'

tekst = maak()
if '--check' in sys.argv:
    sys.exit(0 if DOEL.read_text(encoding='utf-8') == tekst else 1)
DOEL.write_text(tekst, encoding='utf-8')
print('geschreven:', DOEL)
