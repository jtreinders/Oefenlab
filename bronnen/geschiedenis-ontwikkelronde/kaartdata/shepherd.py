"""Leg de gebieden van Grenzen door de tijd over een scan uit Shepherd, Historical Atlas.

Doel: controleren of onze eigen intekening klopt met een publiek-domeinatlas. De scans komen niet in de
repository; ze staan in een eigen map buiten de repo.

    python3 shepherd.py haal  --scans /pad/naar/scans            # downloadt de platen (Perry-Castañeda Library)
    python3 shepherd.py over  --scans /pad/naar/scans --uit /pad  # maakt per peiljaar een vergelijkingsbeeld
    python3 shepherd.py over  --scans … --uit … --jaar 1648       # alleen één peiljaar

Werkwijze (georeferentie):
- Per plaat staan hieronder ijkpunten: een plaats met haar pixel op de scan en haar echte lengte en breedte.
  De pixel is met de hand afgelezen op de volle scan (het stadsteken, niet de naam).
- Het script past een tweedegraads functie (lengte, breedte) → (x, y) toe met de kleinste kwadraten.
  Shepherd gebruikt kegelprojecties; binnen een uitsnede als de Lage Landen is een tweedegraads functie ruim genoeg.
- Het script meldt per ijkpunt de afwijking. Is de gemiddelde afwijking groter dan MAX_RMS pixels, dan stopt het:
  dan is een ijkpunt verkeerd afgelezen.
- Het vergelijkingsbeeld is de scan (uitsnede) met daarover de randen van onze gebieden en de ijkpunten.

Nodig: Python 3 met numpy en Pillow, en Node (om `grenzen.mjs` te lezen).
"""
import argparse
import json
import subprocess
import sys
import urllib.request
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[3]
BRON = 'https://maps.lib.utexas.edu/maps/historical/shepherd/'
MAX_RMS = 5.0  # pixels op de volle scan

# Per peiljaar: bestand op de site van de Perry-Castañeda Library, uitsnede (x0, y0, x1, y1) voor het
# vergelijkingsbeeld en ijkpunten (naam, x, y, lengte, breedte). Coördinaten van plaatsen: afgerond op 0,01°.
PLATEN = {
    1000: {
        'bestand': 'europe_byzantine_empires.jpg',
        'titel': 'Europe and the Byzantine Empire about 1000 (p. 58-59)',
        'uitsnede': (420, 380, 1260, 1250),
        'ijkpunten': [
            ('Parijs', 687, 788, 2.35, 48.86),
            ('Orléans', 660, 837, 1.91, 47.90),
            ('Tours', 607, 861, 0.69, 47.39),
            ('Laon', 737, 755, 3.62, 49.56),
            ('Reims', 756, 778, 4.03, 49.26),
            ('Metz', 834, 796, 6.18, 49.12),
            ('Keulen', 870, 686, 6.96, 50.94),
            ('Bazel', 875, 889, 7.59, 47.56),
            ('Ulm', 976, 844, 9.99, 48.40),
            ('Augsburg', 1014, 855, 10.90, 48.37),
            ('Maagdenburg', 1047, 628, 11.63, 52.13),
            ('Praag', 1139, 762, 14.42, 50.08),
            ('Venetië', 1058, 1028, 12.34, 45.44),
            ('Bordeaux', 528, 993, -0.58, 44.84),
            ('Barcelona', 605, 1211, 2.17, 41.39),
            ('Oxford', 591, 595, -1.26, 51.75),
            ('York', 623, 472, -1.08, 53.96),
            ('Durham', 622, 421, -1.57, 54.78),
        ],
    },
    1579: {
        'bestand': 'netherlands_1559-1608.jpg',
        'titel': 'The Netherlands 1559-1609 (p. 117)',
        'uitsnede': (40, 500, 1260, 1700),
        'max_rms': 7.0,  # schaal 1 : 3 000 000; 7 px is ongeveer 2 km
        'ijkpunten': [
            ('Den Haag', 612, 795, 4.31, 52.08),
            ('Leiden', 660, 767, 4.49, 52.16),
            ('Enkhuizen', 827, 568, 5.29, 52.70),
            ('Zwolle', 1015, 632, 6.09, 52.51),
            ('Deventer', 1029, 714, 6.16, 52.25),
            ('Breda', 722, 964, 4.78, 51.59),
            ('Brugge', 371, 1108, 3.22, 51.21),
            ('Antwerpen', 634, 1105, 4.40, 51.22),
            ('Rijsel', 320, 1320, 3.06, 50.63),
            ('Luxemburg', 1045, 1693, 6.13, 49.61),
            ('Metz', 1067, 1861, 6.18, 49.12),
            ('Reims', 547, 1822, 4.03, 49.26),
        ],
    },
    1648: {
        'bestand': 'central_europe_1648.jpg',
        'titel': 'Central Europe about 1648 (p. 122-123)',
        'uitsnede': (0, 300, 1100, 1100),
        'ijkpunten': [
            ('Leiden', 385, 585, 4.49, 52.16),
            ('Bremen', 859, 455, 8.80, 53.08),
            ('Hamburg', 989, 379, 9.99, 53.55),
            ('Aken', 542, 839, 6.08, 50.78),
            ('Brussel', 350, 811, 4.35, 50.85),
            ('Antwerpen', 363, 751, 4.40, 51.22),
            ('Luik', 483, 865, 5.57, 50.63),
            ('Frankfurt', 825, 981, 8.68, 50.11),
            ('Norwich', 53, 463, 1.30, 52.63),
            ('Amiens', 101, 959, 2.30, 49.89),
            ('Münster', 721, 648, 7.63, 51.96),
        ],
    },
}

KLEUREN = [(214, 40, 40), (20, 90, 200), (0, 140, 70), (150, 60, 170), (220, 120, 0), (0, 150, 160)]


def kenmerken(lon, lat, midden):
    l, b = np.asarray(lon) - midden[0], np.asarray(lat) - midden[1]
    return np.stack([np.ones_like(l), l, b, l * l, l * b, b * b], -1)


def pas_toe(ijkpunten):
    """Geeft een functie (lon, lat) → (x, y) en de afwijkingen per ijkpunt (in pixels)."""
    punten = np.array([p[1:] for p in ijkpunten], float)
    midden = punten[:, 2:].mean(0)
    f = kenmerken(punten[:, 2], punten[:, 3], midden)
    coef, *_ = np.linalg.lstsq(f, punten[:, :2], rcond=None)
    rest = punten[:, :2] - f @ coef
    return (lambda lon, lat: kenmerken(lon, lat, midden) @ coef), rest


def gebieden():
    code = ("import('./site/geschiedenis/tijdreislab/grenzen.mjs')"
            ".then(m=>process.stdout.write(JSON.stringify(m.gebieden)))")
    uit = subprocess.run(['node', '--input-type=module', '-e', code], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(uit.stdout)


def lettertype(grootte):
    """Een lettertype met ë en ö. DejaVu staat op de meeste Linux-systemen; anders het ingebouwde lettertype."""
    for pad in ('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', '/Library/Fonts/Arial Unicode.ttf', 'C:/Windows/Fonts/arial.ttf'):
        if Path(pad).exists():
            return ImageFont.truetype(pad, grootte)
    return ImageFont.load_default(size=grootte)


def haal(scans):
    scans.mkdir(parents=True, exist_ok=True)
    for jaar, plaat in PLATEN.items():
        doel = scans / plaat['bestand']
        if doel.exists():
            print(f'{jaar}: {doel.name} staat er al')
            continue
        with urllib.request.urlopen(BRON + plaat['bestand'], timeout=120) as antwoord:
            doel.write_bytes(antwoord.read())
        print(f'{jaar}: {doel.name} gedownload')


def vergelijk(scans, uit, jaren):
    uit.mkdir(parents=True, exist_ok=True)
    alle = gebieden()
    fout = False
    for jaar in jaren:
        plaat = PLATEN[jaar]
        naar_pixel, rest = pas_toe(plaat['ijkpunten'])
        afstand = np.hypot(*rest.T)
        rms = float(np.sqrt((afstand ** 2).mean()))
        print(f'{jaar}: {len(afstand)} ijkpunten, gemiddelde afwijking {rms:.1f} px')
        for (naam, *_), a in zip(plaat['ijkpunten'], afstand):
            print(f'    {naam:<12} {a:5.1f} px' + ('  ← controleer' if a > 2 * plaat.get('max_rms', MAX_RMS) else ''))
        grens = plaat.get('max_rms', MAX_RMS)
        if rms > grens:
            print(f'{jaar}: afwijking te groot (> {grens} px); lees de ijkpunten opnieuw af.', file=sys.stderr)
            fout = True
            continue
        x0, y0, x1, y1 = plaat['uitsnede']
        beeld = Image.open(scans / plaat['bestand']).convert('RGB').crop((x0, y0, x1, y1))
        beeld = Image.blend(beeld, Image.new('RGB', beeld.size, 'white'), 0.25)
        teken = ImageDraw.Draw(beeld)
        legenda = []
        for i, (naam, ring, *_) in enumerate(alle[str(jaar)]):
            kleur = KLEUREN[i % len(KLEUREN)]
            ring = np.array(ring, float)
            xy = naar_pixel(ring[:, 0], ring[:, 1]) - (x0, y0)
            teken.line([tuple(p) for p in xy] + [tuple(xy[0])], fill=kleur, width=3)
            legenda.append((naam, kleur))
        for naam, x, y, lon, lat in plaat['ijkpunten']:
            px, py = naar_pixel(lon, lat) - (x0, y0)
            teken.ellipse((px - 6, py - 6, px + 6, py + 6), outline=(0, 0, 0), width=2)
            teken.line((x - x0 - 8, y - y0, x - x0 + 8, y - y0), fill=(0, 0, 0), width=2)
            teken.line((x - x0, y - y0 - 8, x - x0, y - y0 + 8), fill=(0, 0, 0), width=2)
        letter = lettertype(20)
        hoogte = 28 * (len(legenda) + 2) + 10
        teken.rectangle((8, beeld.height - hoogte, 560, beeld.height - 8), fill='white', outline='black')
        regels = [(f'Shepherd: {plaat["titel"]}', (0, 0, 0)), (f'Lijnen: Oefenlab {jaar}. + = ijkpunt, o = berekend', (0, 0, 0))]
        for k, (tekst, kleur) in enumerate(regels + legenda):
            teken.text((18, beeld.height - hoogte + 8 + 28 * k), tekst, fill=kleur, font=letter)
        doel = uit / f'vergelijk-{jaar}.jpg'
        beeld.save(doel, quality=82)
        print(f'{jaar}: {doel}')
    return 1 if fout else 0


def main():
    a = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    a.add_argument('opdracht', choices=['haal', 'over'])
    a.add_argument('--scans', type=Path, required=True)
    a.add_argument('--uit', type=Path)
    a.add_argument('--jaar', type=int, action='append')
    args = a.parse_args()
    if args.opdracht == 'haal':
        haal(args.scans)
        return 0
    if not args.uit:
        a.error('--uit is nodig bij "over"')
    return vergelijk(args.scans, args.uit, args.jaar or list(PLATEN))


if __name__ == '__main__':
    sys.exit(main())
