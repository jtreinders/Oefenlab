"""Bouwt de publicatiekopie in site/aardrijkskunde/weerlab/.
Kopieert html, css en de modules; .mjs wordt .js (Plesk geeft .mjs het verkeerde type).
Tests en documentatie gaan niet mee. Geen npm, geen bundel: wat hier staat, komt zo online."""
from pathlib import Path
import shutil

SRC = Path(__file__).resolve().parent
DST = SRC.parents[1] / 'site/aardrijkskunde/weerlab'
MAPPEN = ['', 'kern', 'beeld', 'didactiek']

if DST.exists():
    shutil.rmtree(DST)
for map_ in MAPPEN:
    for p in sorted((SRC / map_).glob('*')):
        if p.suffix not in ('.html', '.css', '.mjs'):
            continue
        doel = DST / map_ / (p.stem + '.js' if p.suffix == '.mjs' else p.name)
        doel.parent.mkdir(parents=True, exist_ok=True)
        doel.write_text(p.read_text(encoding='utf-8').replace('.mjs', '.js'), encoding='utf-8')
print('Weerlab gebouwd:', DST)

shutil.copytree(SRC / 'beeld/assets', DST / 'beeld/assets')
