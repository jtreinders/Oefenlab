"""Maakt site/natuurkunde/schaal-universum/data/sterren.json uit de HYG-sterrencatalogus.

Gebruik:  python3 bronnen/schaal-universum/maak-sterren.py pad/naar/hygdata_v41.csv
Bron:     HYG-Database v4.1, https://github.com/astronexus/HYG-Database (CC BY-SA 4.0).
Het uitvoerbestand is een bewerking en valt daarom ook onder CC BY-SA 4.0.

Selectie: alle sterren tot 50 lichtjaar, plus heldere sterren met een naam (magnitude < 2,6) tot 5000 lichtjaar.
Snelheden (vx, vy, vz) in lichtjaar per jaar, langs dezelfde assen; 0 als de snelheid niet bekend is.
Coördinaten: lichtjaar, scène-assen (x = RA 0h, y = noordpool van de hemel, z = −(RA 6h)), dus het vlak y = 0 is het hemelequatorvlak.
"""
import csv, json, sys, os
PC = 3.26156
NAMEN = {'Sol': 'Zon', 'Rigil Kentaurus': 'Alfa Centauri A', 'Toliman': 'Alfa Centauri B', "Barnard's Star": 'Ster van Barnard',
         'Polaris': 'Poolster', 'Betelgeuse': 'Betelgeuze', "Kapteyn's Star": 'Ster van Kapteyn', "Luyten's Star": 'Ster van Luyten',
         "Teegarden's Star": 'Ster van Teegarden', "Van Maanen's Star": 'Ster van Van Maanen'}
def getal(v, d=None):
    try: return float(v)
    except ValueError: return d
rijen = []
for r in csv.DictReader(open(sys.argv[1], encoding='utf-8')):
    dist = getal(r['dist'])
    if dist is None or dist >= 100000: continue
    lj = dist * PC
    naam = NAMEN.get(r['proper'], r['proper'])
    mag = getal(r['mag'], 99)
    dichtbij = lj <= 50
    ver = bool(r['proper']) and mag < 2.6 and lj <= 5000
    if not (dichtbij or ver): continue
    if not naam and lj <= 20 and r['gl']: naam = r['gl'].replace('Gl ', 'Gliese ').replace('GJ ', 'Gliese ')
    naam = {'Gliese 71': 'Tau Ceti', 'Gliese 820A': '61 Cygni A', 'Gliese 820B': '61 Cygni B', 'Ran': 'Epsilon Eridani (Ran)',
            'Gliese 280B': 'Procyon B', 'Gliese 244B': 'Sirius B'}.get(naam, naam)
    x, y, z = (getal(r[k], 0) * PC for k in ('x', 'y', 'z'))
    vx, vy, vz = (getal(r['v' + k], 0) * PC for k in ('x', 'y', 'z'))   # lichtjaar per jaar
    rijen.append([round(x, 3), round(z, 3), round(-y, 3), round(mag, 2), round(getal(r['absmag'], 99), 2),
                  round(getal(r['ci'], 0.65), 3), float('%.3g' % getal(r['lum'], 0)), (r['spect'] or '').strip()[:8], naam,
                  round(vx, 7), round(vz, 7), round(-vy, 7)])
rijen.sort(key=lambda s: s[0]**2 + s[1]**2 + s[2]**2)
uit = os.path.join(os.path.dirname(__file__), '..', '..', 'site', 'natuurkunde', 'schaal-universum', 'data', 'sterren.json')
json.dump({'bron': 'HYG-Database v4.1 (astronexus), CC BY-SA 4.0; bewerkt voor Oefenlab',
           'velden': ['x', 'y', 'z', 'mag', 'absmag', 'ci', 'lum', 'spect', 'naam', 'vx', 'vy', 'vz'], 'sterren': rijen},
          open(uit, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(rijen), 'sterren,', sum(1 for s in rijen if s[8]), 'met naam,', os.path.getsize(uit), 'bytes')

# ---------------------------------------------------------------------------
# Tweede bestand: oogsterren.json voor de 3D-Melkweg ("Alleen met het blote oog").
# Alle sterren met magnitude <= 6,0 (zichtbaar zonder telescoop bij een donkere hemel), behalve de zon.
# Coördinaten: galactisch, in 1000 lichtjaar vanaf de zon, met de scène-assen van melkweg3d.js:
# x = richting centrum (l = 0), y = noordpool van de Melkweg (b = +90°), z = −(l = 90°).
# Omrekening equatoriaal (J2000) -> galactisch met de standaardmatrix (Hipparcos, ESA 1997).
R = [[-0.0548755604, -0.8734370902, -0.4838350155],
     [0.4941094279, -0.4448296300, 0.7469822445],
     [-0.8676661490, -0.1980763734, 0.4559837762]]
oog = []
for r in csv.DictReader(open(sys.argv[1], encoding='utf-8')):
    dist, mag = getal(r['dist']), getal(r['mag'], 99)
    if dist is None or dist <= 0 or dist >= 100000 or mag > 6.0 or r['proper'] == 'Sol': continue
    e = [getal(r[k], 0) * PC / 1000 for k in ('x', 'y', 'z')]
    gx, gy, gz = (sum(R[i][j] * e[j] for j in range(3)) for i in range(3))
    oog.append([round(gx, 3), round(gz, 3), round(-gy, 3), round(mag, 1), round(getal(r['ci'], 0.65), 2)])
oog.sort(key=lambda s: s[3])
uit2 = os.path.join(os.path.dirname(uit), 'oogsterren.json')
json.dump({'bron': 'HYG-Database v4.1 (astronexus), CC BY-SA 4.0; bewerkt voor Oefenlab',
           'velden': ['x', 'y', 'z', 'mag', 'ci'], 'eenheid': '1000 lichtjaar vanaf de zon, galactische assen', 'sterren': oog},
          open(uit2, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(oog), 'sterren met het blote oog,', os.path.getsize(uit2), 'bytes')
