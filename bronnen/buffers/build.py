"""Bouw de statische Buffers-app met .js-modules voor de Plesk MIME-instelling.
.mjs blijft aanwezig voor bestaande links; Node-tests gebruiken de bronbestanden.
"""
from pathlib import Path
import re
import sys
source = Path(__file__).resolve().parent
target = source.parents[1] / 'site/scheikunde/buffers'
outputs = {}
for p in source.glob('*.mjs'):
    if p.name.endswith('.test.mjs'):
        continue
    outputs[p.name] = p.read_bytes()
    outputs[p.stem + '.js'] = re.sub(r'([\'\"]\./[^\'\"]+)\.mjs([\'\"])', r'\1.js\2', p.read_text()).encode()
for p in source.glob('*.html'):
    outputs[p.name] = p.read_text().replace('./app.mjs', './app.js').encode()
if '--check' in sys.argv:
    assert {p.name for p in target.iterdir()} == set(outputs), 'Onverwachte sitebestanden'
    for name, data in outputs.items():
        assert (target / name).read_bytes() == data, f'Verouderde distributie: {name}'
    print('Bron en distributie zijn gelijk; .js-imports behouden.')
else:
    target.mkdir(parents=True, exist_ok=True)
    for name, data in outputs.items():
        (target / name).write_bytes(data)
    print(f'{len(outputs)} applicatiebestanden gebouwd.')
