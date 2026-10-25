"""Kopieer alleen de statische applicatie; geen tests of bouwcode naar site/."""
from pathlib import Path
import shutil
import sys

source = Path(__file__).resolve().parent
target = source.parents[1] / 'site/scheikunde/buffers'
files = [source / 'index.html', *[p for p in source.glob('*.mjs') if not p.name.endswith('.test.mjs')]]
if '--check' in sys.argv:
    assert {p.name for p in target.iterdir()} == {p.name for p in files}, 'Onverwachte sitebestanden'
    for p in files:
        assert p.read_bytes() == (target / p.name).read_bytes(), f'Verouderde distributie: {p.name}'
    print('Bron en distributie zijn gelijk.')
else:
    target.mkdir(parents=True, exist_ok=True)
    for p in target.glob('*.test.mjs'):
        p.unlink()
    for p in files:
        shutil.copyfile(p, target / p.name)
    print(f'{len(files)} applicatiebestanden gekopieerd.')
