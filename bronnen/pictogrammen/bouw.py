#!/usr/bin/env python3
"""Zet de officiële GHS- en ISO 7010-pictogrammen uit svg/ in de onderdelen die ze gebruiken.

Bron: Wikimedia Commons, publiek domein (zie LEESMIJ.md). De tekeningen zelf blijven ongewijzigd.
Het referentielab Stoffen (bronnen/stoffenlab/) doet hier bewust niet mee: dat vraagt apart akkoord van JT.

Gebruik:  python3 bronnen/pictogrammen/bouw.py [--check]
Daarna:   python3 bronnen/toetslab/build.py
"""
import base64, json, re, sys
from pathlib import Path
HIER = Path(__file__).resolve().parent
ROOT = HIER.parents[1]
# naam in de code -> bestand (en GHS-nummer)
GHS = {
    'corrosief': 'acid',         # GHS05
    'explosief': 'explos',       # GHS01
    'gassen': 'bottle',          # GHS04
    'gezondheid': 'silhouette',  # GHS08
    'giftig': 'skull',           # GHS06
    'milieu': 'pollu',           # GHS09
    'ontvlambaar': 'flamme',     # GHS02
    'oxiderend': 'rondflam',     # GHS03
    'schadelijk': 'exclam',      # GHS07
}

def uri(naam):
    svg = (HIER / 'svg' / f'GHS-pictogram-{GHS[naam]}.svg').read_bytes()
    return 'data:image/svg+xml;base64,' + base64.b64encode(svg).decode()

def tabel(namen):
    return json.dumps({n: uri(n) for n in namen}, ensure_ascii=False)

def vervang(pad, patroon, nieuw):
    """Vervangt precies één plek in een bestand dat verder met de hand wordt beheerd."""
    tekst, n = re.subn(patroon, lambda m: m[1] + nieuw + m[2], (ROOT / pad).read_text(encoding='utf-8'), flags=re.S)
    if n != 1:
        sys.exit(f'{pad}: {n} plekken gevonden, 1 verwacht')
    return tekst

def nooduitgang():
    """ISO 7010 E002 als los stuk svg (tekenvlak 105,83333 x 105,83333), zonder id's."""
    s = (HIER / 'svg/ISO_7010_E002.svg').read_text(encoding='utf-8')
    binnen = re.search(r'<svg\b[^>]*>(.*)</svg>', s, re.S)[1]
    binnen = re.sub(r'<defs\b[^>]*/>', '', binnen)
    binnen = re.sub(r'\s+id="[^"]*"', '', binnen)
    return re.sub(r'\s+', ' ', binnen).replace('> <', '><').strip()

def maak():
    onderzoek = 'export const GHS=' + tabel(['ontvlambaar', 'giftig', 'schadelijk']) + ';\n'
    return {
        'bronnen/toetslab/src/banken/_beelden.js':
            vervang('bronnen/toetslab/src/banken/_beelden.js', r'(const GHS=)\{.*?\}(;)', tabel(GHS)),
        'site/presentatielab/dias/stoffen-en-mengsels.dias.js':
            vervang('site/presentatielab/dias/stoffen-en-mengsels.dias.js', r'(var GHS = )\{.*?\}(;)',
                    tabel(['ontvlambaar', 'explosief', 'corrosief', 'giftig', 'schadelijk', 'milieu'])),
        'site/scheikunde/zuren-basen/index.html':
            vervang('site/scheikunde/zuren-basen/index.html', r'(<img class="ghs" src=")[^"]*(")', uri('corrosief')),
        # gearchiveerd lab; de oude adressen blijven bestaan
        'site/natuurkunde/stoffenonderzoekslab/ghs.js': onderzoek,
        'site/natuurkunde/stoffenonderzoekslab/ghs.mjs': onderzoek,
        'site/natuurkunde/veilig-werken/borden.js':
            '/* borden.js – GEMAAKT door bronnen/pictogrammen/bouw.py; niet met de hand wijzigen.\n'
            '   ISO 7010 E002 (nooduitgang) van Wikimedia Commons, publiek domein. Tekenvlak 105,83333 x 105,83333. */\n'
            'export const NOODUITGANG=' + json.dumps(nooduitgang()) + ';\n',
    }

fout = []
for pad, tekst in maak().items():
    doel = ROOT / pad
    if doel.is_file() and doel.read_text(encoding='utf-8') == tekst:
        continue
    if '--check' in sys.argv:
        fout.append(pad)
    else:
        doel.write_text(tekst, encoding='utf-8')
        print('geschreven:', pad)
if fout:
    sys.exit('Wijkt af van de bron: ' + ', '.join(fout))
print('Pictogrammen komen overeen met de bron.')
