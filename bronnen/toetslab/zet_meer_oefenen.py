#!/usr/bin/env python3
"""Zet de kaart Meer oefenen (LABSTIJL.md §5a) op een of meer labpagina's: één scriptregel boven terug.js.
Gebruik: python3 bronnen/toetslab/zet_meer_oefenen.py site/natuurkunde/druk.html [meer pagina's]
Kiest data-na=".layout" als de pagina dat blok heeft. Slaat pagina's over die de kaart al hebben.
Wordt een pagina gebouwd uit bronnen/, geef dan ook het bronbestand mee."""
import re, sys
from pathlib import Path

TERUG = re.compile(r'^([ \t]*)<script src="((?:\.\./)+)terug\.js"', re.M)

def zet(pad):
    t = pad.read_text(encoding='utf-8')
    if re.search(r'<script src="[^"]*meer-oefenen\.js"', t): return 'had de kaart al'
    m = list(TERUG.finditer(t))
    if len(m) != 1: return f'OVERGESLAGEN: {len(m)} keer terug.js aan het begin van een regel'
    na = ' data-na=".layout"' if re.search(r'class="(?:[^"]*\s)?layout[\s"]', t) else ''
    m = m[0]
    pad.write_bytes((t[:m.start()] + f'{m[1]}<script src="{m[2]}gedeeld/meer-oefenen.js"{na} defer></script>\n' + t[m.start():]).encode('utf-8'))
    return 'geplaatst' + na

if __name__ == '__main__':
    for p in sys.argv[1:]: print(p, zet(Path(p)))
