"""Maakt data/lokalegroep.json en data/laniakea.json voor Schaal van het universum.

Gebruik:
  python3 bronnen/schaal-universum/maak-sterrenstelsels.py pad/naar/dwarf_all.csv pad/naar/2mrs_1175_done.fits
Nodig: astropy (alleen voor dit script, niet voor de site).

Bronnen:
- Lokale Groep: Local Volume Database (A. B. Pace 2024, github.com/apace7/local_volume_database), CC0.
  Aangevuld met de Melkweg, Andromeda (M31) en de Driehoeksnevel (M33).
- Laniakea: 2MASS Redshift Survey (Huchra e.a. 2012, ApJS 199, 26; tdc-www.cfa.harvard.edu/2mrs),
  kopie uit github.com/geaddison/2MRSxCMB. Afstand = snelheid / H0 (H0 = 70 km/s/Mpc): een benadering.

Assen:
- lokalegroep.json: 1000 lichtjaar; Melkweg-vlak = y 0; centrum Melkweg in de oorsprong; zon op (−26, 0, 0)
  (zelfde assen als melkweg3d.js: l = 0 richting +x, l = 90° richting −z, noord = +y).
- laniakea.json: miljoen lichtjaar; supergalactisch vlak = y 0 (x = SGX, y = SGZ, z = −SGY); Melkweg in de oorsprong.
"""
import csv, json, math, os, sys
from astropy.coordinates import SkyCoord
import astropy.units as u
from astropy.io import fits

UIT = os.path.join(os.path.dirname(__file__), '..', '..', 'site', 'natuurkunde', 'schaal-universum', 'data')
LY_PC = 3.26156
NL = {'LMC': 'Grote Magelhaense Wolk', 'SMC': 'Kleine Magelhaense Wolk', 'Sagittarius': 'Boogschutter-dwergstelsel', 'Fornax': 'Oven-dwergstelsel',
      'Sculptor': 'Beeldhouwer-dwergstelsel', 'M 32': 'M32', 'Leo I': 'Leo I'}

def galactisch(ra, dec, d_kly):
    c = SkyCoord(ra=ra * u.deg, dec=dec * u.deg, frame='icrs').galactic
    l, b = math.radians(c.l.deg), math.radians(c.b.deg)
    return [round(-26 + d_kly * math.cos(b) * math.cos(l), 2), round(d_kly * math.sin(b), 2), round(-d_kly * math.cos(b) * math.sin(l), 2)]

def lokale_groep(pad):
    uit = [['Melkweg', 0, 0, 0, 'groot', -20.9], ]
    for naam, ra, dec, d in [('Andromeda (M31)', 10.68471, 41.26875, 2540), ('Driehoeksnevel (M33)', 23.4621, 30.6602, 2730)]:
        uit.append([naam, *galactisch(ra, dec, d), 'groot', -21.5 if 'M31' in naam else -18.8])
    for r in csv.DictReader(open(pad, encoding='utf-8')):
        try: dm = float(r['distance_modulus'])
        except ValueError: continue
        if r['confirmed_galaxy'] != '1': continue
        d_kly = 10 ** (dm / 5 + 1) * LY_PC / 1000
        if d_kly > 5000: continue
        try: mv = round(float(r['apparent_magnitude_v']) - dm, 1)
        except ValueError: mv = -6.0
        host = {'mw': 'melkweg', 'lmc': 'melkweg', 'm_031': 'andromeda', 'm_033': 'andromeda'}.get(r['host'], 'los')
        uit.append([NL.get(r['name'], r['name']), *galactisch(float(r['ra']), float(r['dec']), d_kly), host, mv])
    json.dump({'bron': 'Local Volume Database (Pace 2024), CC0; Melkweg, M31 en M33 toegevoegd', 'eenheid': '1000 lichtjaar',
               'velden': ['naam', 'x', 'y', 'z', 'groep', 'Mv'], 'stelsels': uit},
              open(os.path.join(UIT, 'lokalegroep.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print('lokale groep:', len(uit), 'stelsels')

def laniakea(pad):
    t = fits.open(pad)[1].data
    v = t['V'].astype(float)
    kies = (v >= 500) & (v <= 16000)
    c = SkyCoord(ra=t['RA'][kies].astype(float) * u.deg, dec=t['DEC'][kies].astype(float) * u.deg, frame='icrs').supergalactic
    d = v[kies] / 70.0 * LY_PC                       # miljoen lichtjaar
    sgl, sgb = c.sgl.radian, c.sgb.radian
    import numpy as np
    x = d * np.cos(sgb) * np.cos(sgl); y = d * np.cos(sgb) * np.sin(sgl); z = d * np.sin(sgb)
    pts = np.round(np.stack([x, z, -y], axis=1)).astype(int).ravel().tolist()
    json.dump({'bron': '2MASS Redshift Survey (Huchra e.a. 2012); afstand = snelheid / 70 km/s/Mpc', 'eenheid': 'miljoen lichtjaar',
               'punten': pts}, open(os.path.join(UIT, 'laniakea.json'), 'w'), separators=(',', ':'))
    print('laniakea:', len(pts) // 3, 'sterrenstelsels')

if __name__ == '__main__':
    lokale_groep(sys.argv[1]); laniakea(sys.argv[2])
