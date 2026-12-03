#!/usr/bin/env python3
"""Bouwt site/scheikunde/metalen/beelden.js uit de SVG-tekeningen in bronnen/metalen/svg/.
Gebruik: python3 bronnen/metalen/bouw.py          (schrijft het bestand)
         python3 bronnen/metalen/bouw.py --check  (vergelijkt alleen, schrijft niets)
De tekeningen staan in een JS-module zodat het lab ook zonder fetch werkt."""
import json, pathlib, re, sys
root = pathlib.Path(__file__).resolve().parent
doel = root.parent.parent / 'site' / 'scheikunde' / 'metalen' / 'beelden.js'
NAMEN = {'corrosie': 'metalen-corrosie.svg', 'hoogoven': 'metalen-hoogoven.svg', 'elektrolyse': 'metalen-elektrolyse.svg', 'legeringen': 'metalen-legeringen.svg'}

def svg(naam):
    t = (root / 'svg' / naam).read_text(encoding='utf-8').strip()
    t = re.sub(r'<\?xml[^>]*\?>\s*', '', t)
    t = re.sub(r'>\s+<', '><', t)
    for verboden in ('<image', '<script', '<foreignObject', '<text', 'href="http'):
        if verboden in t: sys.exit(f'{naam}: bevat {verboden}')
    return t

uit = ('// Gegenereerd door bronnen/metalen/bouw.py uit bronnen/metalen/svg/. Niet met de hand aanpassen.\n'
       '// Tekeningen: ontworpen met ChatGPT naar de opdracht van JT (december 2026).\n'
       'export const SVG = ' + json.dumps({k: svg(v) for k, v in NAMEN.items()}, ensure_ascii=False, indent=1) + ';\n')
if '--check' in sys.argv:
    if not doel.exists() or doel.read_text(encoding='utf-8') != uit: sys.exit('beelden.js is niet actueel: draai python3 bronnen/metalen/bouw.py')
    print('Metalen: beelden.js is actueel.')
else:
    doel.write_text(uit, encoding='utf-8'); print('geschreven:', doel)
