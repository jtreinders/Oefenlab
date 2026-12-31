"""Maakt site/biologie/silhouet-data.js uit de PhyloPic-silhouetten in keuze.csv.

Gebruik: pip install potracer pillow; python3 bronnen/biologie-silhouetten/bouw.py <map met uuid.png>
De png-bestanden staan op https://images.phylopic.org/images/<uuid>/raster/. Alle gekozen beelden zijn CC0 of publiek domein.
"""
import csv, json, sys
from pathlib import Path
from PIL import Image
import potrace

HIER = Path(__file__).resolve().parent
UIT = HIER.parents[1] / 'site/biologie/silhouet-data.js'
MAAT = 280  # langste zijde, in eenheden van het pad


def pad(bestand):
    im = Image.open(bestand).convert('RGBA')
    vlak = Image.new('RGBA', im.size, 'white'); vlak.alpha_composite(im)
    im = vlak.convert('L'); doos = im.point(lambda v: 255 if v < 128 else 0).getbbox(); im = im.crop(doos)
    s = MAAT / max(im.size); im = im.resize((max(1, round(im.width * s)), max(1, round(im.height * s))), Image.LANCZOS)
    r = Image.new('L', (im.width + 4, im.height + 4), 255); r.paste(im, (2, 2))
    d, n = [], lambda p: f'{round(p.x - 2)} {round(p.y - 2)}'
    for k in potrace.Bitmap(r, blacklevel=.5).trace(turdsize=10, alphamax=1.1, opttolerance=.8):
        d.append('M' + n(k.start_point))
        for q in k.segments:
            d.append(f'L{n(q.c)}L{n(q.end_point)}' if q.is_corner else f'C{n(q.c1)} {n(q.c2)} {n(q.end_point)}')
        d.append('Z')
    return ''.join(d), im.width, im.height


def main():
    regels = list(csv.DictReader(open(HIER / 'keuze.csv', encoding='utf-8'))); uit = {}
    for r in regels:
        d, w, h = pad(Path(sys.argv[1]) / f"{r['uuid']}.png")
        uit[r['naam']] = {'d': d, 'w': w, 'h': h}
    bron = {r['naam']: [r['soort'], r['maker'], r['licentie'], r['uuid']] for r in regels}
    UIT.write_text('/* Diersilhouetten van PhyloPic (CC0 of publiek domein). Gemaakt met bronnen/biologie-silhouetten/bouw.py; niet met de hand wijzigen. */\n'
                   'export const SIL = {\n' + ',\n'.join(f'  {k}: {json.dumps(v)}' for k, v in uit.items()) + '\n};\n'
                   '/** naam: [soort bij PhyloPic, maker, licentie, id] */\nexport const SILBRON = {\n' + ',\n'.join(f'  {k}: {json.dumps(v, ensure_ascii=False)}' for k, v in bron.items()) + '\n};\n', encoding='utf-8')
    print(len(uit), UIT.stat().st_size)


if __name__ == '__main__':
    main()
