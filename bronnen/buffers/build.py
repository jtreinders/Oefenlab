"""Bouw statische HTML, modelmodules en Plesk-compatibele JS-modules."""
from pathlib import Path
import sys
import re

source = Path(__file__).resolve().parent
target = source.parents[1] / 'site/scheikunde/buffers'
files = [*source.glob('*.html'), *source.glob('*.css'), *[p for p in source.glob('*.mjs') if not p.name.endswith('.test.mjs')]]
expected = {}
# In de bron verwijzen modules naar ../../site/gedeeld/ (zo werken de tests vanuit bronnen/);
# op de site is dat ../../gedeeld/.
SITEPAD = lambda t: t.replace('../../site/gedeeld/', '../../gedeeld/')
for p in files:
    tekst = SITEPAD(p.read_text())
    expected[p.name] = tekst.encode()
    if p.suffix == '.mjs':
        expected[p.with_suffix('.js').name] = re.sub(r"(['\"])([^'\"\n]+)\.mjs\1", lambda m: m[1]+m[2]+'.js'+m[1], tekst).encode()
if '--check' in sys.argv:
    actual = {p.name for p in target.iterdir()}
    assert actual == set(expected), f'Onverwachte/ontbrekende runtimebestanden: {actual ^ set(expected)}'
    for name, data in expected.items():
        assert data == (target / name).read_bytes(), f'Verouderde distributie: {name}'
    print(f'Bron en distributie zijn gelijk; {len(expected)} HTML/MJS/JS-bestanden gecontroleerd.')
else:
    target.mkdir(parents=True, exist_ok=True)
    for p in target.glob('*.test.mjs'):
        p.unlink()
    for name, data in expected.items():
        (target / name).write_bytes(data)
    print(f'{len(expected)} applicatiebestanden geschreven.')
