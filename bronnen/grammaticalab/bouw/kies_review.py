"""Stap 2: kies per niveau een gespreide set zinnen om met de hand (door Claude) na te kijken.
Schrijft review/<niveau>-<nr>.txt met één regel per zin. Gebruik: python3 kies_review.py"""
import gzip, json, random
from collections import Counter
from pathlib import Path
HIER = Path(__file__).resolve().parent
K = json.load(gzip.open(HIER / 'kandidaten.json.gz', 'rt', encoding='utf-8'))
TOPICS = ('pv', 'wg', 'og', 'lv', 'mv', 'zn', 'lw', 'bn', 'vn')
DOEL = {'1F': 420, '2F': 450, '3F': 420}

def w(r, ids): return ' '.join(r['tokens'][i - 1][0] for i in ids) or '∅'
def ws(r, p): return ','.join(t[0] for t in r['tokens'] if t[1] == p) or '∅'
def regel(n, r):
    o = r['onderwerpen']; x = []
    if 'og' in o: x.append('O=' + w(r, r['o']))
    if 'wg' in o: x.append('WG=' + w(r, r['wg']))
    elif 'pv' in o: x.append('PV=' + w(r, r['pv']))
    if 'lv' in o: x.append('LV=' + w(r, r['lv']))
    if 'mv' in o: x.append('MV=' + w(r, r['mv']))
    for p in ('zn', 'lw', 'bn', 'vn'):
        if p in o: x.append(p + '=' + ws(r, p))
    return f"{n}\t{r['zin']} | " + ' | '.join(x)

def kies(niveau):
    rng = random.Random(20261109)
    pool = [r for r in K if r['niveau'] == niveau]
    # Voorkeur: alledaagse woorden, veel onderwerpen per zin, en een eerlijke mix van bronnen.
    rng.shuffle(pool)
    pool.sort(key=lambda r: (-(r['freq'] or 0) // 0.5, -len(r['onderwerpen'])))
    gekozen, tom, werkw = [], 0, Counter()
    behoefte = Counter()
    def score(r):
        s = sum(1 for t in r['onderwerpen'] if behoefte[t] < 70)
        if 'mv' in r['onderwerpen'] and r['mv']: s += 3
        if 'bn' in r['onderwerpen']: s += 1
        if 'lv' in r['onderwerpen'] and r['lv']: s += 1
        return s
    kandidaten = pool[:6000]
    while len(gekozen) < DOEL[niveau] and kandidaten:
        kandidaten.sort(key=score, reverse=True)
        r = kandidaten.pop(0)
        hoofd = w(r, r['wg']).lower()
        if 'Tom' in r['zin'] or 'Maria' in r['zin'] or 'Mary' in r['zin']:
            if tom >= DOEL[niveau] * 0.12: continue
            tom += 1
        if werkw[hoofd] >= 4: continue
        werkw[hoofd] += 1
        gekozen.append(r)
        for t in r['onderwerpen']: behoefte[t] += 1
    return gekozen, behoefte

if __name__ == '__main__':
    uit = HIER / 'review'; uit.mkdir(exist_ok=True)
    alles = {}
    for niveau in DOEL:
        g, b = kies(niveau)
        print(niveau, len(g), dict(b), 'mv aanwezig:', sum(1 for r in g if r['mv'] and 'mv' in r['onderwerpen']), 'lv aanwezig:', sum(1 for r in g if r['lv'] and 'lv' in r['onderwerpen']))
        for i in range(0, len(g), 75):
            blok = g[i:i + 75]
            (uit / f'{niveau}-{i // 75 + 1:02d}.txt').write_text('\n'.join(regel(f'{niveau}.{i + j + 1}', r) for j, r in enumerate(blok)) + '\n', encoding='utf-8')
            for j, r in enumerate(blok): alles[f'{niveau}.{i + j + 1}'] = r['id']
    (uit / 'index.json').write_text(json.dumps(alles, indent=0), encoding='utf-8')
