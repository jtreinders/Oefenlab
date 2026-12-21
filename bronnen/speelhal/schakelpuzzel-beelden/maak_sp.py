"""Maakt de losse onderdelen voor Schakelpuzzel uit het goedgekeurde ontwerpbeeld.
Gebruik: python3 maak_sp.py <plaat.webp> <uitvoermap> [--voorbeeld <map>]"""
import json, sys, os
import numpy as np, cv2
from PIL import Image, ImageEnhance
sys.path.insert(0, os.path.dirname(__file__))
from knip import laad, knip

SCHAAL = 0.5
# alle maten in pixels van de plaat
DELEN = {
    'vloer':     {'rect': (918, 253, 1078, 403), 'tol': 0},
    'batterij':  {'rect': (722, 136, 948, 230), 'tol': 0,
                  'houd': [('rect', 734, 141, 936, 225), ('rect', 722, 160, 736, 207), ('rect', 934, 160, 944, 207)]},
    'lamp':      {'rect': (1108, 284, 1208, 456),
                  'tol': 0, 'houd': [('ellips', 1157, 336, 45, 49), ('rect', 1135, 376, 1181, 449)],
                  'wis': [('rect', 1146, 284, 1170, 293)],
                  'vaten': [{'naam': 'bol', 'zaad': (1157, 335), 'gat': False, 'donker': 0, 'wand': 256,
                             'binnen': [('ellips', 1157, 333, 40, 46)]}]},
    'blok':      {'rect': (716, 598, 792, 686), 'tol': 0, 'houd': [('rect', 721, 601, 787, 683)]},
    'monteur':   {'rect': (770, 709, 895, 898), 'tol': 46, 'vul': 4,
                  'houd': [('ellips', 832, 750, 48, 44), [(780, 760), (884, 760), (890, 860), (868, 898), (796, 898), (774, 860)]],
                  'wis': [('rect', 770, 849, 792, 864), ('rect', 874, 849, 895, 864)]},
}
# rolluik: in de plaat schuin in de zijmuur; recht getrokken tot een voorkant
ROLLUIK = {'hoeken': [(1511, 214), (1647, 279), (1647, 697), (1511, 602)], 'maat': (150, 240)}
ANKERS = {
    'batterij': {'plus': 'E'},                          # in de plaat zit de pluskant rechts
    'lamp': {'fitting': (1157, 420), 'aansluiting': 26},  # midden van de fitting; aansluitingen links en rechts (halve breedte)
    'monteur': {'voeten': (832, 880)},
}


def main(plaat, uit, voorbeeld=None):
    os.makedirs(uit, exist_ok=True)
    pl = laad(plaat)
    man = {}
    for naam, d in DELEN.items():
        im, mk, info = knip(pl, d['rect'], d.get('tol', 34), d.get('wis', ()), d.get('houd'), d.get('vaten', ()), schaal=SCHAAL, vul=d.get('vul', 0))
        im.save(os.path.join(uit, naam + '.webp'), 'WEBP', lossless=True, quality=100, method=6)
        x0, y0, x1, y1 = d['rect']
        man[naam] = {'x': x0, 'y': y0, 'w': x1 - x0, 'h': y1 - y0}
        for n, m in mk.items():
            arr = np.asarray(m) > 127
            Image.fromarray(np.dstack([np.full(arr.shape, 255, np.uint8), (arr * 255).astype(np.uint8)]), 'LA').save(
                os.path.join(uit, f'{naam}-{n}.webp'), 'WEBP', lossless=True, quality=100, method=6)
            man[naam]['masker'] = f'{naam}-{n}'
        if voorbeeld:
            groot = Image.new('RGBA', im.size, (40, 160, 60, 255)); groot.alpha_composite(im); groot.resize((im.width * 3, im.height * 3), Image.NEAREST).save(os.path.join(voorbeeld, 'sp-' + naam + '.png'))
    # muur: dezelfde tegel, donkerder, met een lichte bovenrand (een nieuwe laag in dezelfde stijl)
    vloer = Image.open(os.path.join(uit, 'vloer.webp')).convert('RGB')
    muur = ImageEnhance.Brightness(vloer).enhance(0.55)
    a = np.asarray(muur).copy(); h, w = a.shape[:2]; b = max(2, round(h * 0.06))
    a[:b] = np.clip(a[:b].astype(int) + 70, 0, 255); a[-b:] = (a[-b:] * 0.35).astype(np.uint8)
    a[:, :b] = np.clip(a[:, :b].astype(int) + 35, 0, 255); a[:, -b:] = (a[:, -b:] * 0.5).astype(np.uint8)
    Image.fromarray(a).save(os.path.join(uit, 'muur.webp'), 'WEBP', lossless=True, quality=100, method=6)
    man['muur'] = dict(man['vloer'])
    # rolluik recht trekken
    rgb = np.asarray(Image.open(plaat).convert('RGB'))
    bw, bh = ROLLUIK['maat']
    M = cv2.getPerspectiveTransform(np.float32(ROLLUIK['hoeken']), np.float32([(0, 0), (bw, 0), (bw, bh), (0, bh)]))
    rol = cv2.warpPerspective(rgb, M, (bw, bh), flags=cv2.INTER_AREA)
    rol = rol[8:bh - 34, 6:bw - 6]   # zonder de schuine kader- en drempelresten
    Image.fromarray(rol).resize((round(rol.shape[1] * 0.6), round(rol.shape[0] * 0.6)), Image.LANCZOS).save(os.path.join(uit, 'rolluik.webp'), 'WEBP', lossless=True, quality=100, method=6)
    man['rolluik'] = {'w': rol.shape[1], 'h': rol.shape[0]}
    for k, v in ANKERS.items():
        man[k].update(v)
    with open(os.path.join(uit, 'beelden.js'), 'w') as f:
        f.write('/* Schakelpuzzel — losse onderdelen uit het goedgekeurde ontwerpbeeld (gemaakt met bronnen/speelhal/schakelpuzzel-beelden/maak_sp.py).\n'
                '   Maten en ankers in pixels van de plaat; het spel schaalt alles naar de tegelgrootte van de kamer.\n'
                '   Draden, stroom, lamp aan/uit, schakelaarstand, deur open/dicht en alle tekst tekent het spel zelf. */\n')
        f.write('window.SP_BEELDEN = ' + json.dumps(man, separators=(',', ':')) + ';\n')
    print('klaar', list(man))


if __name__ == '__main__':
    a = sys.argv
    main(a[1], a[2], a[a.index('--voorbeeld') + 1] if '--voorbeeld' in a else None)
