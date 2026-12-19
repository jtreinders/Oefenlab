"""Specificatie van de Scheidingsfabriek-onderdelen (coördinaten in pixels van de goedgekeurde platen)."""
P1 = 'Scheidingsfabriek-arcadestijl.webp'
P2 = 'Scheidingsfabriek-destilleren-centrifugeren-magneet.webp'
P3 = 'Scheidingsfabriek-kool-extraheren-scheitrechter-chromatografie.webp'

# vat: binnenkant van glas wordt doorzichtig en apart masker; vlak: alleen masker (bv. bovenkant van een schaal)
ALLES = 256  # 'wand' zo hoog dat alleen de omlijning of 'binnen' de vulling begrenst

STATIONS = {
    'filter': {'plaat': P1, 'delen': [
        {'naam': 'filter', 'rect': (60, 435, 450, 880), 'tol': 58,
         'wis': [('rect', 300, 640, 350, 678), ('rect', 395, 640, 450, 730)],
         'vaten': [{'naam': 'kolf', 'zaad': (330, 830), 'wand': 238},
                   {'naam': 'papier', 'zaad': [(330, 470), (330, 500)], 'gat': False, 'donker': 0, 'wand': ALLES,
                    'binnen': [[(226, 456), (438, 456), (336, 626), (324, 626)]], 'behoud_grijs': [('rect', 220, 522, 450, 560)]}]}],
        'punten': {'tip': (328, 636), 'kolfmond': (330, 690)}},
    'indamp': {'plaat': P1, 'delen': [
        {'naam': 'indamp', 'rect': (615, 505, 1030, 885), 'tol': 58,
         'wis': [('rect', 798, 666, 854, 719)], 'kristallen': ('ellips', 832, 562, 150, 30),
         'vaten': [{'naam': 'schaal', 'zaad': (832, 562), 'gat': False, 'donker': 0, 'wand': ALLES,
                    'binnen': [('ellips', 832, 562, 148, 28)]}]}],
        'punten': {'vlam': (826, 720), 'damp': (832, 545)}},
    'bezink': {'plaat': P1, 'delen': [
        {'naam': 'bezink-groot', 'rect': (1115, 515, 1385, 870), 'tol': 58,
         'vaten': [{'naam': 'groot', 'zaad': [(1250, 700), (1250, 830), (1250, 600)], 'wand': 190, 'sluit': 8}]},
        {'naam': 'bezink-klein', 'rect': (1385, 630, 1620, 870), 'tol': 58,
         'vaten': [{'naam': 'klein', 'zaad': [(1500, 800), (1500, 720)], 'wand': 190, 'sluit': 8}]}],
        'punten': {'tuit': (1372, 540), 'kleinmond': (1500, 650)}},
    'destil': {'plaat': P2, 'delen': [
        {'naam': 'destil', 'rect': (25, 295, 555, 865), 'tol': 58,
         'vaten': [{'naam': 'kolf', 'zaad': (140, 650), 'wand': 238},
                   {'naam': 'ontvanger', 'zaad': (480, 825), 'wand': 238}]}],
        'punten': {'koeleruit': (468, 640), 'plaat': (150, 705), 'lampje': (95, 777)}},
    'centri': {'plaat': P2, 'delen': [
        {'naam': 'centri', 'rect': (575, 560, 1090, 865), 'tol': 58,
         'vaten': [{'naam': 'buis', 'zaad': [(1015, 670), (1015, 720), (1015, 780)], 'wand': 238, 'binnen': [('rect', 1001, 660, 1030, 804)]}]},
        {'naam': 'centri-deksel', 'rect': (575, 300, 945, 585), 'tol': 58,
         'houd': [('rect', 575, 300, 945, 572)]}],
        'punten': {'opening': (766, 652, 158, 66), 'lampje': (680, 780)}},
    'magneet': {'plaat': P2, 'delen': [
        {'naam': 'magneet', 'rect': (1215, 305, 1570, 660), 'tol': 58},
        {'naam': 'magneet-bak', 'rect': (1135, 711, 1640, 862), 'tol': 58,
         'vaten': [{'naam': 'bak', 'zaad': (1385, 790), 'donker': 0, 'wand': ALLES,
                    'binnen': [[(1158, 713), (1615, 713), (1608, 838), (1165, 838)]]}]}],
        'punten': {'pool1': (1275, 655), 'pool2': (1505, 655), 'rand': (1146, 704, 1628, 704)}},
    'kool': {'plaat': P3, 'delen': [
        {'naam': 'kool', 'rect': (350, 70, 495, 458), 'tol': 58, 'wis': [('rect', 405, 350, 440, 382)],
         'vaten': [{'naam': 'kolom', 'zaad': [(420, 170), (420, 130)], 'wand': 238, 'binnen': [('rect', 372, 118, 470, 192)]},
                   {'naam': 'beker', 'zaad': (420, 438), 'wand': 238}]}],
        'punten': {'tip': (421, 352)}},
    'extract': {'plaat': P3, 'delen': [
        {'naam': 'extract', 'rect': (1085, 125, 1385, 458), 'tol': 58,
         'vaten': [{'naam': 'beker', 'zaad': (1150, 400), 'wand': 238}]},
        {'naam': 'extract-ei', 'rect': (1180, 125, 1302, 360), 'tol': 0,
         'houd': [('ellips', 1240, 304, 55, 50), [(1230, 262), (1254, 262), (1300, 138), (1282, 130)]]}],
        'punten': {'ei': (1240, 304), 'damp': (1240, 160)}},
    'trechter': {'plaat': P3, 'delen': [
        {'naam': 'trechter', 'rect': (250, 540, 505, 925), 'tol': 58,
         'vaten': [{'naam': 'trechter', 'zaad': [(430, 630), (430, 665), (437, 710), (437, 735)], 'donker': 0, 'wand': ALLES,
                    'binnen': [('ellips', 437, 645, 62, 44), [(380, 682), (494, 682), (446, 748), (428, 748)]],
                    'behoud_grijs': [('rect', 360, 670, 520, 704)]},
                   {'naam': 'beker', 'zaad': (435, 885), 'wand': 238}]}],
        'punten': {'tip': (437, 812)}},
    'chroma': {'plaat': P3, 'delen': [
        {'naam': 'chroma', 'rect': (1110, 550, 1385, 920), 'tol': 58,
         'vaten': [{'naam': 'pot', 'zaad': (1150, 800), 'wand': 238}]}],
        'punten': {'papier': (1218, 640, 1272, 868)}},
}
