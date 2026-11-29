#!/usr/bin/env python3
"""Maakt de beeldbestanden voor de hartdoorsnede bij Hart en bloedsomloop.

Bron:   bronnen/bloedsomlooplab/hart-v3/referentie.png  (AI-beeld, door JT gekozen als uitgangspunt)
Maakt:  site/biologie/bloedsomloop/hart-v3.jpg          het hart zonder ingebakken labels en zonder kleppen, op een lichte achtergrond
        site/biologie/bloedsomloop/hart-v3-kleppen.png  de halvemaanvormige kleppen als losse plaatjes (met doorzichtige rand)
        site/biologie/bloedsomloop/bloedsomloop-hart-data.js   maten, plek van de klepslippen en het samentrek-raster

Gebruik (vanaf de repositoryroot; nodig: numpy, opencv-python-headless):
    python3 bronnen/bloedsomlooplab/maak-hart.py
Alle coördinaten hieronder zijn pixels in referentie.png (1159 x 1358).
"""
import json, os, sys
import cv2
import numpy as np

HIER = os.path.dirname(os.path.abspath(__file__))
UIT = os.path.normpath(os.path.join(HIER, '..', '..', 'site', 'biologie', 'bloedsomloop'))
PROEF = sys.argv[sys.argv.index('--proef') + 1] if '--proef' in sys.argv else None   # map voor tussenbeelden (controle)

im = cv2.imread(os.path.join(HIER, 'hart-v3', 'referentie.png'))
H, W = im.shape[:2]

def poly(mask, pts, val=255):
    cv2.fillPoly(mask, [np.array(pts, np.int32)], val)

# ---------- 1. labels weg ----------
# aanwijslijnen en bolletjes van de ingebakken labels
LIJNEN = [
    [(240, 62), (272, 62)], [(240, 62), (240, 244)],
    [(617, 250), (900, 250)], [(661, 364), (900, 364)],
    [(884, 490), (948, 498), (896, 544)],
    [(160, 626), (282, 626)], [(738, 630), (952, 630)],
    [(720, 741), (822, 752), (932, 752)], [(164, 803), (325, 803)],
    [(751, 918), (947, 917)], [(176, 957), (434, 957)],
    [(648, 1059), (712, 1122), (745, 1133), (912, 1133)],
    [(195, 1167), (263, 1167)],
]
BOLLEN = [(617, 250), (661, 364), (282, 626), (738, 630), (720, 741), (325, 803), (751, 918), (434, 957), (648, 1059), (263, 1167)]
lab = np.zeros((H, W), np.uint8)
for l in LIJNEN:
    cv2.polylines(lab, [np.array(l, np.int32)], False, 255, 17)
for b in BOLLEN:
    cv2.circle(lab, b, 16, 255, -1)

# het hart zelf: alles wat niet zwart is en aan het hart vastzit (de tekst hangt los in het zwart)
grijs = im.max(axis=2)
lab_ruim = cv2.dilate(lab, np.ones((7, 7), np.uint8))   # ook de zachte rand van de lijnen
niet_zwart = ((grijs > 22) & (lab_ruim == 0)).astype(np.uint8)
n, comp, stats, _ = cv2.connectedComponentsWithStats(niet_zwart, 8)
groot = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))
hart = (comp == groot).astype(np.uint8) * 255
# sluit de sleuven van de aanwijslijnen: de liggende lijnen van boven naar onder, de ene staande lijn (linksboven) van links naar rechts
dicht = cv2.morphologyEx(hart, cv2.MORPH_CLOSE, np.ones((33, 1), np.uint8))
dwars = cv2.morphologyEx(hart, cv2.MORPH_CLOSE, np.ones((1, 33), np.uint8)); dwars[:, 300:] = 0; dwars[260:, :] = 0
hart = cv2.bitwise_or(dicht, dwars)
# gaten in het hart (de zwarte kern van de bolletjes) horen er ook bij
buiten = hart.copy(); cv2.floodFill(buiten, np.zeros((H + 2, W + 2), np.uint8), (0, 0), 128)
hart[buiten != 128] = 255
hart_ruim = cv2.dilate(hart, np.ones((3, 3), np.uint8))

kaal = im.copy(); kaal[hart_ruim == 0] = 0      # eerst alles buiten het hart zwart, zodat het wit van de lijnen niet mee-invult
binnen = cv2.erode(hart, np.ones((5, 5), np.uint8))
schoon = cv2.inpaint(kaal, cv2.bitwise_and(lab_ruim, hart_ruim), 7, cv2.INPAINT_TELEA)
# de rand van het hart onder een lijn: zacht laten aflopen naar zwart in plaats van een hoekig hapje
af = cv2.GaussianBlur(hart, (0, 0), 2.5).astype(np.float32) / 255
onder = (lab_ruim > 0)
schoon[onder] = (schoon[onder] * np.clip(af[onder] * 2 - 0.6, 0, 1)[:, None]).astype(np.uint8)
schoon[hart_ruim == 0] = 0

# ---------- 2. kleppen ----------
# klepslippen: naam -> veelhoek, scharnier (waar de slip vastzit) en punt (vrije rand)
SLIPPEN = {
    'tl': {'p': [(238, 804), (262, 779), (300, 767), (345, 759), (374, 748), (381, 800), (388, 850), (370, 837), (340, 824), (300, 817), (265, 814)], 'schar': (243, 802), 'punt': (384, 846)},
    'ts': {'p': [(372, 750), (381, 744), (392, 715), (397, 688), (406, 698), (408, 750), (402, 790), (394, 830), (388, 850), (381, 800)], 'schar': (400, 702), 'punt': (388, 848)},
    'ml': {'p': [(600, 686), (625, 698), (660, 710), (703, 714), (704, 792), (690, 774), (660, 747), (625, 717)], 'schar': (606, 690), 'punt': (702, 788)},
    'mr': {'p': [(703, 714), (740, 703), (768, 688), (780, 678), (772, 715), (746, 752), (719, 777), (704, 792)], 'schar': (774, 688), 'punt': (706, 788)},
    # halvemaanvormige kleppen: linker- en rechterhelft van de drie zakjes
    'pl': {'p': [(430, 556), (448, 541), (478, 536), (478, 608), (462, 615), (444, 602), (432, 580)], 'schar': (432, 566), 'punt': (478, 580)},
    'pr': {'p': [(478, 536), (508, 540), (524, 556), (522, 600), (506, 618), (478, 608)], 'schar': (523, 570), 'punt': (478, 580)},
    'al': {'p': [(530, 676), (543, 663), (571, 659), (571, 706), (552, 718), (536, 708)], 'schar': (532, 688), 'punt': (571, 690)},
    'ar': {'p': [(571, 659), (598, 666), (611, 684), (602, 706), (582, 714), (571, 706)], 'schar': (610, 690), 'punt': (571, 690)},
}
# gebieden waar peesdraden lopen (alleen de lichte draden daarin worden weggehaald)
PEES = [[(250, 808), (395, 836), (412, 905), (372, 915)], [(640, 735), (760, 742), (735, 858), (668, 858)]]

klep = np.zeros((H, W), np.uint8)
for s in SLIPPEN.values():
    poly(klep, s['p'])
klep = cv2.dilate(klep, np.ones((7, 7), np.uint8))
pees_gebied = np.zeros((H, W), np.uint8)
for p in PEES:
    poly(pees_gebied, p)
b, g, r = [schoon[:, :, i].astype(int) for i in range(3)]
licht = ((np.minimum(np.minimum(b, g), r) > 105) & (r > 150)).astype(np.uint8) * 255   # crèmekleurige draden
pees = cv2.dilate(cv2.bitwise_and(licht, pees_gebied), np.ones((7, 7), np.uint8))
weg = cv2.bitwise_or(klep, pees)
# ook de lichte rand vlak om de kleppen heen weghalen; anders loopt die lichte kleur bij het invullen het gat in
weg = cv2.bitwise_or(weg, cv2.bitwise_and(licht, cv2.dilate(klep, np.ones((25, 25), np.uint8))))
weg = cv2.dilate(weg, np.ones((3, 3), np.uint8))
# de spiertjes onderin de kamers (waar de peesdraden aan vastzitten) gaan ook weg: JT wil eenvoudige kleppen zonder peesdraden
SPIERTJES = [
    [(376, 896), (392, 884), (412, 896), (452, 930), (492, 985), (514, 1035), (492, 1050), (450, 1042), (414, 1012), (392, 970), (378, 930)],
    [(690, 850), (704, 840), (718, 850), (746, 900), (768, 962), (778, 1050), (744, 1066), (700, 1064), (650, 1062), (628, 1040), (634, 975), (660, 905)],
]
spier = np.zeros((H, W), np.uint8)
for p in SPIERTJES:
    poly(spier, p)
spier = cv2.dilate(spier, np.ones((9, 9), np.uint8))
weg = cv2.bitwise_or(weg, spier)
# lichte randjes van de spiertjes binnen de holte van de kamer ook meenemen (niet de hartwand zelf)
KAMERHOLTE = [
    [(262, 830), (330, 800), (395, 760), (408, 640), (432, 602), (520, 602), (522, 800), (552, 900), (596, 1000), (596, 1078), (540, 1078), (440, 1044), (352, 984), (296, 916), (266, 862)],
    [(600, 730), (700, 730), (772, 712), (800, 770), (826, 850), (834, 950), (814, 1046), (786, 1100), (752, 1104), (704, 1056), (652, 1070), (622, 1040), (598, 900), (566, 800), (560, 750)],
]
holte = np.zeros((H, W), np.uint8)
for p in KAMERHOLTE:
    poly(holte, p)
rand = cv2.bitwise_and(cv2.bitwise_and(licht, cv2.dilate(spier, np.ones((41, 41), np.uint8))), holte)
weg = cv2.bitwise_or(weg, cv2.dilate(rand, np.ones((5, 5), np.uint8)))
basis = cv2.inpaint(schoon, weg, 9, cv2.INPAINT_TELEA)
# de spiertjes: rij voor rij invullen met de kleur links en rechts ervan (de holte), niet met de lichte bodem eronder
spier_ruim = cv2.bitwise_and(cv2.dilate(spier, np.ones((15, 15), np.uint8)), cv2.bitwise_or(weg, spier))
vlak = cv2.blur(schoon, (9, 9))
laatste = {}
for yy in range(H):
    rij = np.where(spier_ruim[yy] > 0)[0]
    if not len(rij):
        continue
    stukken = np.split(rij, np.where(np.diff(rij) > 1)[0] + 1)
    for st in stukken:
        xa, xb = max(0, st[0] - 10), min(W - 1, st[-1] + 10)
        ca, cb = vlak[yy, xa].astype(float), vlak[yy, xb].astype(float)
        la, lb = ca.min() > 70, cb.min() > 70          # is dit uiteinde lichte hartwand in plaats van holte?
        sleutel = int(st[0] > 550)                      # 0 = rechterkamer, 1 = linkerkamer
        if la and lb:
            if sleutel not in laatste: continue
            ca = cb = laatste[sleutel] * 0.985          # beide kanten wand: neem de kleur van de rij erboven, iets donkerder
        elif la: ca = cb
        elif lb: cb = ca
        laatste[sleutel] = (ca + cb) / 2
        t = ((st - xa) / max(1, xb - xa))[:, None]
        basis[yy, st] = (ca * (1 - t) + cb * t).astype(np.uint8)
glad = cv2.GaussianBlur(basis, (0, 0), sigmaX=7, sigmaY=16)
ms = cv2.GaussianBlur(spier_ruim, (0, 0), 6).astype(np.float32)[:, :, None] / 255
basis = (basis * (1 - ms) + glad * ms).astype(np.uint8)
# lichte strepen erover, zodat het ingevulde stuk dezelfde 'vezels' heeft als de rest van de holte
rng = np.random.default_rng(7)
ruis = cv2.GaussianBlur(rng.normal(0, 1, (H, W)).astype(np.float32), (0, 0), sigmaX=2.2, sigmaY=22)
ruis = ruis / (ruis.std() + 1e-6)
mw = cv2.GaussianBlur(cv2.bitwise_and(weg, holte), (0, 0), 5).astype(np.float32)[:, :, None] / 255
basis = np.clip(basis.astype(np.float32) * (1 + 0.13 * ruis[:, :, None] * mw), 0, 255).astype(np.uint8)
# de ingevulde plekken een beetje verzachten, zodat er geen strepen van het invullen overblijven
zacht = cv2.GaussianBlur(basis, (0, 0), 3)
m = cv2.GaussianBlur(weg, (0, 0), 2).astype(float)[:, :, None] / 255
basis = (basis * (1 - m) + zacht * m).astype(np.uint8)

# ---------- 3. lichte achtergrond en uitsnede ----------
# het zwart rond het hart wordt de lichte achtergrond van het lab (#fbfcfe); de rand loopt zacht over
ACHTER = np.array([254, 252, 251], np.float32)   # b, g, r
dek = cv2.GaussianBlur(cv2.erode(hart, np.ones((3, 3), np.uint8)), (0, 0), 1.3).astype(np.float32)[:, :, None] / 255
# ook de zwarte openingen tússen de bloedvaten (ingesloten stukjes achtergrond) worden licht
donker = (schoon.max(axis=2) < 20).astype(np.uint8)
n2, comp2, stats2, _ = cv2.connectedComponentsWithStats(donker, 8)
gat = np.zeros((H, W), np.uint8)
for k in range(1, n2):
    if stats2[k, cv2.CC_STAT_AREA] > 120:
        gat[comp2 == k] = 255
gat = cv2.dilate(gat, np.ones((3, 3), np.uint8))
dek = dek * (1 - cv2.GaussianBlur(gat, (0, 0), 1.3).astype(np.float32)[:, :, None] / 255)
basis = (basis.astype(np.float32) * dek + ACHTER * (1 - dek)).astype(np.uint8)
ys, xs = np.where(hart_ruim > 0)
X0, Y0, X1, Y1 = max(0, xs.min() - 6), max(0, ys.min() - 6), min(W, xs.max() + 7), min(H, ys.max() + 7)
cv2.imwrite(os.path.join(UIT, 'hart-v3.jpg'), basis[Y0:Y1, X0:X1], [cv2.IMWRITE_JPEG_QUALITY, 86])

# ---------- 4. klepslippen als losse plaatjes ----------
vakken, x, y, rij = {}, 2, 2, 0
bladen = []
for naam, s in SLIPPEN.items():
    if naam[0] not in 'pa':
        continue   # de hartkleppen tekent de browser zelf (twee eenvoudige slippen); alleen de halvemaanvormige kleppen worden plaatjes
    mk = np.zeros((H, W), np.uint8); poly(mk, s['p'])
    mk = cv2.GaussianBlur(mk, (0, 0), 1.6)
    px = np.array(s['p']); bx0, by0, bx1, by1 = px[:, 0].min() - 4, px[:, 1].min() - 4, px[:, 0].max() + 5, px[:, 1].max() + 5
    stuk = np.dstack([schoon[by0:by1, bx0:bx1], mk[by0:by1, bx0:bx1]])
    bladen.append((naam, stuk, bx0, by0))
breed = sum(b[1].shape[1] + 4 for b in bladen) + 4
hoog = max(b[1].shape[0] for b in bladen) + 4
atlas = np.zeros((hoog, breed, 4), np.uint8)
for naam, stuk, bx0, by0 in bladen:
    h, w = stuk.shape[:2]
    atlas[2:2 + h, x:x + w] = stuk
    s = SLIPPEN[naam]
    vakken[naam] = {'sx': int(x), 'sy': 2, 'w': int(w), 'h': int(h), 'x': int(bx0), 'y': int(by0), 'schar': list(s['schar']), 'punt': list(s['punt'])}
    x += w + 4
cv2.imwrite(os.path.join(UIT, 'hart-v3-kleppen.png'), atlas, [cv2.IMWRITE_PNG_COMPRESSION, 9])

# ---------- 5. samentrekken ----------
# De wand van een holte beweegt naar binnen, loodrecht op de rand; verder van de rand af steeds minder.
# Zo wordt de holte kleiner en de wand dikker. De verplaatsing staat op een grof raster; de browser rekent ertussen.
HOLTES = {
    'boezems': [
        [(235, 470), (300, 440), (345, 500), (385, 590), (398, 690), (385, 740), (340, 760), (280, 775), (245, 790), (215, 740), (205, 650), (210, 560)],
        [(575, 470), (640, 435), (720, 440), (775, 490), (800, 560), (805, 640), (770, 690), (700, 712), (625, 690), (585, 640), (565, 560)],
    ],
    'kamers': [
        [(250, 812), (330, 792), (395, 752), (402, 700), (408, 640), (432, 602), (520, 602), (525, 700), (522, 800), (552, 900), (600, 1000), (602, 1085), (540, 1085), (440, 1050), (350, 990), (290, 920), (255, 862)],
        [(615, 702), (700, 722), (775, 702), (800, 760), (830, 850), (840, 950), (820, 1050), (790, 1110), (750, 1115), (700, 1060), (650, 980), (600, 880), (560, 790), (545, 740), (575, 722)],
    ],
}
STAP, SIGMA = 36, 30
NX, NY = (X1 - X0) // STAP + 2, (Y1 - Y0) // STAP + 2
def veld(polys, sterkte):
    m = np.zeros((H + 200, W + 200), np.float32)
    for p in polys:
        mm = np.zeros((H + 200, W + 200), np.uint8); poly(mm, [(a + 100, b + 100) for a, b in p]); m = np.maximum(m, mm / 255.0)
    m = cv2.GaussianBlur(m.astype(np.float32), (0, 0), SIGMA)
    gx = cv2.Sobel(m, cv2.CV_32F, 1, 0, ksize=5, scale=1 / 48.0)
    gy = cv2.Sobel(m, cv2.CV_32F, 0, 1, ksize=5, scale=1 / 48.0)
    top = float(np.hypot(gx, gy).max())
    uit = []
    for j in range(NY):
        for i in range(NX):
            xx, yy = min(W + 199, X0 + i * STAP + 100), min(H + 199, Y0 + j * STAP + 100)
            uit += [round(float(gx[yy, xx]) / top * sterkte, 1), round(float(gy[yy, xx]) / top * sterkte, 1)]
    return uit

data = {
    'w': int(X1 - X0), 'h': int(Y1 - Y0), 'x0': int(X0), 'y0': int(Y0), 'stap': STAP, 'nx': int(NX), 'ny': int(NY),
    'boezems': veld(HOLTES['boezems'], 15), 'kamers': veld(HOLTES['kamers'], 24),
    'slippen': vakken,
}
kop = '/* Hart en bloedsomloop – gegevens bij de hartdoorsnede. Gemaakt door bronnen/bloedsomlooplab/maak-hart.py; niet met de hand wijzigen. */\n'
with open(os.path.join(UIT, 'bloedsomloop-hart-data.js'), 'w', encoding='utf-8') as f:
    f.write(kop + 'window.HART_DATA=' + json.dumps(data, separators=(',', ':')) + ';\n')

if PROEF:
    os.makedirs(PROEF, exist_ok=True)
    cv2.imwrite(os.path.join(PROEF, 'schoon.png'), schoon)
    cv2.imwrite(os.path.join(PROEF, 'basis.png'), basis)
    cv2.imwrite(os.path.join(PROEF, 'weg.png'), weg)
print('hart-v3.jpg %dx%d vanaf (%d,%d); raster %dx%d' % (X1 - X0, Y1 - Y0, X0, Y0, NX, NY))
