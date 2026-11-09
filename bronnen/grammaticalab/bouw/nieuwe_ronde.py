"""Kies een nieuwe set zinnen om na te kijken en voeg ze toe aan review/index.json.
Gebruik: python3 nieuwe_ronde.py <naam> <niveau> <onderwerp> <aantal> [met]
'met' = alleen zinnen waarin het voorwerp (lv/mv) aanwezig is."""
import gzip, json, sys
from pathlib import Path
from kies_review import regel
HIER = Path(__file__).resolve().parent
naam, niveau, onderwerp, aantal = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4])
met = 'met' in sys.argv[5:]
divers = 'divers' in sys.argv[5:]
K = json.load(gzip.open(HIER / 'kandidaten.json.gz', 'rt', encoding='utf-8'))
idx = json.load(open(HIER / 'review' / 'index.json'))
gezien = set(idx.values())
pool = [r for r in K if r['niveau'] == niveau and onderwerp in r['onderwerpen'] and r['id'] not in gezien
        and (not met or r[onderwerp if onderwerp in ('lv', 'mv') else 'lv'])]
pool.sort(key=lambda r: (r['set'] != 'tatoeba-aanbevolen', -(r['freq'] or 0), r['id']))
uit, skelet, n = [], set(), 0
from collections import Counter
per_ww = Counter()
for r in pool:
    w = lambda ids: ' '.join(r['tokens'][i - 1][0] for i in ids).lower()
    sk = (w(r['wg']), w(r['lv'])[-12:], r['zin'][:6])
    if sk in skelet or ('Tom' in r['zin'] and n % 6): continue
    hoofd = r['tokens'][r['wg'][-1] - 1][0].lower() if r['wg'] else ''
    if divers and (per_ww[hoofd] >= 2 or sum(t[1] != 'lt' for t in r['tokens']) < 8): continue
    per_ww[hoofd] += 1
    skelet.add(sk); n += 1
    key = f'{naam}.{n}'; idx[key] = r['id']; uit.append(regel(key, r))
    if n >= aantal: break
(HIER / 'review' / f'{naam}.txt').write_text('\n'.join(uit) + '\n', encoding='utf-8')
json.dump(idx, open(HIER / 'review' / 'index.json', 'w'), indent=0)
print(len(uit), 'zinnen in', naam)
