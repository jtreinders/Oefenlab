"""Bewaakt het Rekenhuis-stijlregister.

  python3 bronnen/rekenhuis/stijlen/controleer.py              controleren (exit 1 bij fout)
  python3 bronnen/rekenhuis/stijlen/controleer.py --vastleggen nieuwe bestanden toevoegen aan hashes.json

Regels:
- Elk pad in register.json bestaat.
- Een bestand dat in hashes.json staat, heeft nog precies dezelfde SHA-256.
  Zo kan een nieuwe beeldgeneratie een oud concept nooit stil vervangen:
  sla een nieuwe versie op onder een nieuwe naam en voeg die toe.
- --vastleggen voegt alleen ontbrekende hashes toe; bestaande worden nooit overschreven.
"""
import hashlib, json, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
HERE = Path(__file__).resolve().parent
reg = json.loads((HERE / 'register.json').read_text())
hp = HERE / 'hashes.json'
hashes = json.loads(hp.read_text()) if hp.exists() else {}


def paden():
    g = reg['gemeenschappelijk']
    out = [g['kwaliteitsreferentie'], g['stijlconcepten'], g['palet']]
    for s in reg['stijlen']:
        out += s['concepten'] + s['bronobjecten']
    return sorted(set(out))


def sha(p):
    return hashlib.sha256((ROOT / p).read_bytes()).hexdigest()


fouten, nieuw = [], []
for p in paden():
    if not (ROOT / p).is_file():
        fouten.append(f'ontbreekt: {p}'); continue
    h = sha(p)
    if p in hashes and hashes[p] != h:
        fouten.append(f'GEWIJZIGD (vastgelegde referentie mag niet veranderen): {p}')
    elif p not in hashes:
        nieuw.append(p)
ids = [s['id'] for s in reg['stijlen']]
if len(ids) != len(set(ids)): fouten.append('dubbele stijl-ID in register')

if '--vastleggen' in sys.argv and not fouten:
    for p in nieuw: hashes[p] = sha(p)
    hp.write_text(json.dumps(dict(sorted(hashes.items())), indent=1) + '\n')
    print(f'{len(nieuw)} nieuwe referenties vastgelegd.'); nieuw = []
for f in fouten: print('✗', f)
for p in nieuw: print('! nog niet vastgelegd:', p)
print(f'{len(paden())} referenties, {len(reg["stijlen"])} stijlen.', 'In orde.' if not fouten and not nieuw else '')
sys.exit(1 if fouten or nieuw else 0)
