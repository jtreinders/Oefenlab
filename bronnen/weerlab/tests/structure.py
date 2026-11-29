"""Controleert bron en publicatiekopie: gelijk na bouwen, niets van buiten, verplichte onderdelen aanwezig."""
from pathlib import Path
import re, struct, shutil, subprocess
ROOT = Path(__file__).resolve().parents[3]
SRC, SITE = ROOT / 'bronnen/weerlab', ROOT / 'site/aardrijkskunde/weerlab'
fouten = []
for map_ in ['', 'kern', 'beeld', 'didactiek']:
    for p in (SRC / map_).glob('*'):
        if p.suffix not in ('.html', '.css', '.mjs'):
            continue
        doel = SITE / map_ / (p.stem + '.js' if p.suffix == '.mjs' else p.name)
        if not doel.exists():
            fouten.append(f'ontbreekt in site/: {doel.relative_to(ROOT)}')
        elif doel.read_text(encoding='utf-8') != p.read_text(encoding='utf-8').replace('.mjs', '.js'):
            fouten.append(f'niet opnieuw gebouwd: {doel.relative_to(ROOT)} (draai build.py)')
for p in SITE.rglob('*'):
    if p.is_file() and p.suffix in ('.html', '.css', '.js'):
        t = p.read_text(encoding='utf-8')
        if re.search(r'(src|href)\s*=\s*["\']?(https?:)?//', t) or re.search(r'import\s*\(?\s*["\']https?:', t):
            fouten.append(f'verwijzing naar buiten in {p.relative_to(ROOT)}')
        if 'localStorage' in t and 'try' not in t:
            fouten.append(f'localStorage zonder try in {p.relative_to(ROOT)}')
html = (SITE / 'index.html').read_text(encoding='utf-8')
for nodig in ['<html lang="nl">', 'data-vak="aardrijkskunde"', '../../gedeeld/oefenlab.css', '<meta name="description"',
              '<script src="../../terug.js" defer></script>\n</body>', 'start.js']:
    if nodig not in html:
        fouten.append(f'index.html mist: {nodig!r}')
od = (ROOT / 'site/onderdelen.js').read_text(encoding='utf-8')
if 'aardrijkskunde/weerlab/index.html' not in od or '"weer"' not in od:
    fouten.append('onderdelen.js mist het blok of het onderwerp "weer"')
img = ROOT / 'site/img/weerlab.jpg'
if not img.exists():
    fouten.append('kaartplaatje site/img/weerlab.jpg ontbreekt')
else:
    data = img.read_bytes(); i = 2; maat = None
    while i < len(data):
        if data[i] != 0xFF: break
        m, lengte = data[i + 1], struct.unpack('>H', data[i + 2:i + 4])[0]
        if m in (0xC0, 0xC2):
            maat = struct.unpack('>HH', data[i + 5:i + 9])[::-1]; break
        i += 2 + lengte
    if maat != (480, 240):
        fouten.append(f'kaartplaatje is {maat}, moet 480 × 240 zijn')
node = shutil.which('node')
if node:
    for p in SRC.rglob('*.mjs'):
        r = subprocess.run([node, '--check', str(p)], capture_output=True, text=True)
        if r.returncode:
            fouten.append(f'syntaxfout in {p.relative_to(ROOT)}: ' + (r.stderr.strip().splitlines() or ['?'])[-1])
if fouten:
    raise SystemExit('Structuurcontrole mislukt:\n- ' + '\n- '.join(fouten))

for p in (SRC / 'beeld/assets').glob('*.webp'):
    assert p.read_bytes() == (SITE / 'beeld/assets' / p.name).read_bytes(), p.name

print('Structuurcontrole Weer en klimaat: in orde')
