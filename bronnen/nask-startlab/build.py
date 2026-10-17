#!/usr/bin/env python3
"""Controleer leerdoelen en bouw/vergelijk uitsluitend de eigen appbestanden."""
import argparse
from pathlib import Path
import shutil
import subprocess

ROOT = Path(__file__).resolve().parent
DEST = ROOT.parents[1] / 'site/natuurkunde/nask-startlab'
parser = argparse.ArgumentParser()
parser.add_argument('--check', action='store_true', help='Vergelijk bron en site zonder bestanden te wijzigen')
args = parser.parse_args()
subprocess.run(['node', str(ROOT / 'tests/dekking.mjs')], check=True)
files = {p.relative_to(ROOT / 'src'): p for p in (ROOT / 'src').rglob('*') if p.is_file()}
if args.check:
    actual = {p.relative_to(DEST): p for p in DEST.rglob('*') if p.is_file()}
    if files.keys() != actual.keys() or any(files[k].read_bytes() != actual[k].read_bytes() for k in files.keys() & actual.keys()):
        raise SystemExit('Site en bron verschillen. Bouw de app opnieuw en controleer eventuele oude uitvoerbestanden.')
    print('PASS: alle sitebestanden zijn identiek aan de bron; geen ontbrekende of extra bestanden.')
else:
    for relative, source in sorted(files.items()):
        target = DEST / relative
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(source, target)
    print(f'Gebouwd: {DEST}')
