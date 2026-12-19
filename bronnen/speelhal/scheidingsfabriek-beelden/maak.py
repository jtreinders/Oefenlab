"""Maakt de losse onderdelen en maskers voor Scheidingsfabriek uit de goedgekeurde platen.
Gebruik: python3 maak.py <platenmap> <uitvoermap> [--voorbeeld <map>]"""
import json, sys, os
import numpy as np, cv2
from PIL import Image
sys.path.insert(0, os.path.dirname(__file__))
from knip import laad, knip
from stations import STATIONS

SCHAAL = 0.35


def poets(pl, gebieden):
    """Stukjes die het spel zelf tekent (ijzervijlsel op de rand) wegpoetsen: donkere pixels in de gebieden."""
    img = pl.astype(np.uint8).copy()
    m = np.zeros(img.shape[:2], np.uint8)
    lum = img[:, :, 0] * 0.3 + img[:, :, 1] * 0.59 + img[:, :, 2] * 0.11
    for (a, b, c, d), grens in gebieden:
        sub = lum[b:d, a:c] < grens
        m[b:d, a:c][sub] = 255
    m = cv2.dilate(m, np.ones((3, 3), np.uint8))
    return cv2.inpaint(img, m, 9, cv2.INPAINT_TELEA).astype(np.int16)


def kristallen_weg(pl, ell):
    """Witte kristallen in de schaal wegpoetsen (het spel tekent zelf wat er in de schaal ligt)."""
    _, cx, cy, rx, ry = ell
    img = pl.astype(np.uint8).copy()
    m = np.zeros(img.shape[:2], np.uint8)
    cv2.ellipse(m, (cx, cy), (rx, ry), 0, 0, 360, 255, -1)
    lum = img[:, :, 0] * 0.3 + img[:, :, 1] * 0.59 + img[:, :, 2] * 0.11
    m = ((m > 0) & (lum > 222)).astype(np.uint8) * 255
    m = cv2.dilate(m, np.ones((5, 5), np.uint8))
    return cv2.inpaint(img, m, 7, cv2.INPAINT_TELEA).astype(np.int16)


def main(platen, uit, voorbeeld=None):
    os.makedirs(uit, exist_ok=True)
    manifest = {}
    cache = {}
    for sid, st in STATIONS.items():
        if st['plaat'] not in cache:
            cache[st['plaat']] = laad(os.path.join(platen, st['plaat']))
        pl = cache[st['plaat']]
        delen, maskers = [], []
        xs, ys = [], []
        for d in st['delen']:
            bron = kristallen_weg(pl, d['kristallen']) if d.get('kristallen') else pl
            if d.get('poets'):
                bron = poets(bron, d['poets'])
            for schaal in ([1] if voorbeeld else []) + [SCHAAL]:
                im, mk, info = knip(bron, d['rect'], d.get('tol', 34), d.get('wis', ()), d.get('houd'), d.get('vaten', ()), schaal=schaal)
                if schaal == 1:
                    groot = Image.new('RGBA', im.size, (28, 32, 64, 255)); groot.alpha_composite(im)
                    for i, (n, m) in enumerate(mk.items()):
                        kl = [(255, 0, 255), (255, 230, 0), (0, 255, 255)][i % 3]
                        groot.paste(Image.new('RGBA', im.size, kl + (255,)), (0, 0), m.point(lambda v: 110 if v > 127 else 0))
                    groot.save(os.path.join(voorbeeld, d['naam'] + '.png'))
                    continue
            im.save(os.path.join(uit, d['naam'] + '.webp'), 'WEBP', lossless=True, quality=100, method=6)
            x0, y0, x1, y1 = d['rect']
            xs += [x0, x1]; ys += [y0, y1]
            delen.append({'b': d['naam'], 'x': x0, 'y': y0, 'w': x1 - x0, 'h': y1 - y0})
            for n, m in mk.items():
                arr = np.asarray(m) > 127
                if not arr.any():
                    raise SystemExit(f'leeg masker {sid}/{n}')
                yy, xx = np.nonzero(arr)
                bestand = f"{d['naam']}-{n}" if n != d['naam'] else f"{d['naam']}-vat"
                wit = np.full(arr.shape, 255, np.uint8)
                Image.fromarray(np.dstack([wit, (arr * 255).astype(np.uint8)]), 'LA').save(os.path.join(uit, bestand + '.webp'), 'WEBP', lossless=True, quality=100, method=6)
                # grenzen van het vat in plaatpixels (voor vulhoogtes)
                manifest.setdefault(sid, {}).setdefault('vaten', {})[n] = {
                    'b': bestand, 'x': x0, 'y': y0, 'w': x1 - x0, 'h': y1 - y0,
                    'top': round(y0 + yy.min() / SCHAAL), 'bodem': round(y0 + (yy.max() + 1) / SCHAAL),
                    'links': round(x0 + xx.min() / SCHAAL), 'rechts': round(x0 + (xx.max() + 1) / SCHAAL)}
        manifest.setdefault(sid, {})
        manifest[sid].update({'vak': [min(xs), min(ys), max(xs) - min(xs), max(ys) - min(ys)], 'delen': delen, 'punten': st['punten']})
    with open(os.path.join(uit, 'beelden.js'), 'w') as f:
        f.write('/* Scheidingsfabriek — losse onderdelen uit de goedgekeurde ontwerpplaten (gemaakt met bronnen/speelhal/scheidingsfabriek-beelden/maak.py).\n'
                '   Alle maten in pixels van de plaat; het spel schaalt een station in zijn eigen vak. Ontbreekt een beeld, dan tekent het spel zelf. */\n')
        f.write('window.SF_BEELDEN = ' + json.dumps(manifest, separators=(',', ':')) + ';\n')
    print('klaar:', len(manifest), 'stations')


if __name__ == '__main__':
    a = sys.argv
    main(a[1], a[2], a[a.index('--voorbeeld') + 1] if '--voorbeeld' in a else None)
