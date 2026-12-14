"""Bouwt de reliëfbeelden (schaduw in de bergen) voor Grenzen door de tijd.

Gebruik:  python3 relief.py --bron <pad naar SR_LR.tif> [--check]
Zie README.md voor het ophalen van de bron (Natural Earth, Shaded Relief Basic 1:10m, publiek domein).

Schrijft per detailniveau van de ondergrond één WebP-beeld in site/geschiedenis/:
  relief-lage-landen.webp   uitsnede Lage Landen (zelfde bereik als land-lage-landen.js)
  relief-europa.webp        uitsnede Europa (zelfde bereik als land-europa.js)
  relief-wereld.webp        hele wereld (zelfde bereik als land.js)

De kaart in de app is een gewone lengte-breedteprojectie (lineair in lengte en breedte, zie kaart.js).
De bron heeft dezelfde projectie (WGS84, graden). Een uitsnede is dus alleen knippen en verkleinen.

Alleen de schaduwkant telt: vlak land en zee worden wit (de app tekent het beeld met 'multiply',
wit verandert dan niets). Schaduw wordt een warm grijsbruin dat past bij de kustlijn van de ondergrond.
"""
import argparse
import io
import math
import sys
from pathlib import Path

import numpy as np
from PIL import Image

from bouw import EUROPA, LAGE_LANDEN

HIER = Path(__file__).resolve().parent
ROOT = HIER.parents[2]
SITE = ROOT / 'site' / 'geschiedenis'

# Bron: Natural Earth SR_LR, 16200 × 8100 pixels, 1/45 graad per pixel, linkerbovenhoek −180°, 90°.
PIXEL = 1 / 45
VLAK = 206          # grijswaarde van vlak land en zee in SR_LR
KNIK = 8            # kleine verschillen (duinen, ruis in vlak land) laten we weg
DONKERST = 90       # grijswaarde die de volle schaduw krijgt
STERKTE = 0.55      # hoeveel de diepste schaduw de ondergrond donkerder maakt (0–1)
TINT = (120, 104, 84)  # kleur van de schaduw, warm grijsbruin
KWALITEIT = 80

UITSNEDEN = [
    # bestand, bereik [west, zuid, oost, noord], breedte in pixels
    ('relief-lage-landen.webp', LAGE_LANDEN, 1140),
    ('relief-europa.webp', EUROPA, 2040),
    ('relief-wereld.webp', (-180, -90, 180, 90), 2160),
]


def schaduw(grijs):
    """Grijswaarden van de bron (0–255) -> dekking van de schaduw (0–1)."""
    d = np.clip((VLAK - KNIK - grijs) / (VLAK - KNIK - DONKERST), 0, 1)
    return STERKTE * d ** 0.85


def beeld(bron, bereik, breedte):
    """Eerst de schaduw op de volle resolutie van de bron, dan pas verkleinen.
    Anders middelen schaduw- en lichtkant elkaar weg en verdwijnen de bergen."""
    west, zuid, oost, noord = bereik
    hoogte = round(breedte * (noord - zuid) / (oost - west))
    vak = ((west + 180) / PIXEL, (90 - noord) / PIXEL, (oost + 180) / PIXEL, (90 - zuid) / PIXEL)
    rand = [math.floor(vak[0]), math.floor(vak[1]), math.ceil(vak[2]), math.ceil(vak[3])]
    stuk = np.asarray(bron.crop(rand), dtype=np.float32)
    dekking = Image.fromarray(schaduw(stuk), 'F')
    binnen = (vak[0] - rand[0], vak[1] - rand[1], vak[2] - rand[0], vak[3] - rand[1])
    a = np.asarray(dekking.resize((breedte, hoogte), Image.LANCZOS, box=binnen), dtype=np.float32)
    a = np.clip(a, 0, 1)[..., None]
    rgb = 255 - a * (255 - np.array(TINT, dtype=np.float32))
    return Image.fromarray(np.round(rgb).astype(np.uint8), 'RGB')


def webp(im):
    uit = io.BytesIO()
    im.save(uit, 'WEBP', quality=KWALITEIT, method=6)
    return uit.getvalue()


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--bron', required=True, help='pad naar SR_LR.tif (Natural Earth)')
    parser.add_argument('--check', action='store_true',
                        help='vergelijk met de bestanden in site/ (beeldinhoud, niet de bytes)')
    args = parser.parse_args()
    Image.MAX_IMAGE_PIXELS = None
    bron = Image.open(args.bron)
    if bron.size != (16200, 8100) or bron.mode != 'L':
        sys.exit(f'Onverwachte bron: {bron.size} {bron.mode}; verwacht SR_LR.tif (16200 × 8100, grijs)')
    bron = bron.convert('F')
    fout = False
    for naam, bereik, breedte in UITSNEDEN:
        pad = SITE / naam
        im = beeld(bron, bereik, breedte)
        if args.check:
            if not pad.exists():
                print(f'Ontbreekt: {pad.relative_to(ROOT)}')
                fout = True
                continue
            oud = Image.open(pad).convert('RGB')
            verschil = None if oud.size != im.size else np.abs(
                np.asarray(oud, dtype=np.int16) - np.asarray(im, dtype=np.int16)).mean()
            # WebP is verliesgevend: een gemiddeld verschil onder 1 grijswaarde telt als gelijk.
            if verschil is None or verschil > 1:
                print(f'Verouderd: {pad.relative_to(ROOT)}')
                fout = True
        else:
            data = webp(im)
            pad.write_bytes(data)
            print(f'{pad.relative_to(ROOT)}: {im.width} × {im.height}, {len(data) / 1024:.0f} KB')
    sys.exit(1 if fout else 0)


if __name__ == '__main__':
    main()
