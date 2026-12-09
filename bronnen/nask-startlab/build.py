#!/usr/bin/env python3
"""Controleer leerdoelen en bouw/vergelijk uitsluitend de eigen appbestanden."""
import argparse
from pathlib import Path
import shutil
import subprocess
import sys as _sys_over; from pathlib import Path as _P_over  # blok 'Over dit onderdeel' (tools/over_onderdeel.py)
_sys_over.path[:0] = [str(p / 'tools') for p in [_P_over(__file__).resolve().parents[2], *[_P_over.cwd(), *_P_over.cwd().parents]] if (p / 'tools/over_onderdeel.py').is_file()][:1]
from over_onderdeel import voeg_toe as over_onderdeel

ROOT = Path(__file__).resolve().parent
DEST = ROOT.parents[1] / 'site/natuurkunde/nask-startlab'
parser = argparse.ArgumentParser()
parser.add_argument('--check', action='store_true', help='Vergelijk bron en site zonder bestanden te wijzigen')
args = parser.parse_args()
subprocess.run(['node', str(ROOT / 'tests/dekking.mjs')], check=True)
files = {p.relative_to(ROOT / 'src'): p for p in (ROOT / 'src').rglob('*') if p.is_file()}


def inhoud(relative, source):
    data = source.read_bytes()
    if source.suffix == '.html':
        data = over_onderdeel(f'natuurkunde/nask-startlab/{relative.as_posix()}', data.decode('utf-8')).encode('utf-8')
    if relative.as_posix() in ('js/view2d.js', 'js/view3d.js'):
        data = data.replace(b'../../../../site/gedeeld/teclu-', b'../../../gedeeld/teclu-')
    return data
if args.check:
    actual = {p.relative_to(DEST): p for p in DEST.rglob('*') if p.is_file()}
    if files.keys() != actual.keys() or any(inhoud(k, files[k]) != actual[k].read_bytes() for k in files.keys() & actual.keys()):
        raise SystemExit('Site en bron verschillen. Bouw de app opnieuw en controleer eventuele oude uitvoerbestanden.')
    print('PASS: alle sitebestanden zijn identiek aan de bron; geen ontbrekende of extra bestanden.')
else:
    for relative, source in sorted(files.items()):
        target = DEST / relative
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(inhoud(relative, source))
    print(f'Gebouwd: {DEST}')
