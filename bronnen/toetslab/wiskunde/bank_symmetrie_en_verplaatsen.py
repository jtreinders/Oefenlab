"""Oefentoets bij Symmetrie en verplaatsen. Velden en werkwijze: zie bronnen/wiskundelab/README.md."""
from banken import mc, gt, jo
from varianten import nl, nz

P = lambda x, y: f'({nl(x)}, {nl(y)})'
def hv(dx, dy):
    return f'{abs(dx)} naar {"rechts" if dx > 0 else "links"} en {abs(dy)} {"omhoog" if dy > 0 else "omlaag"}'
def hussel(R, goed, fout):
    """Zet het goede antwoord op een willekeurige plek; geeft (opties, index)."""
    o = [goed]
    for f in fout:
        if f not in o: o.append(f)
    o = o[:4]; R.shuffle(o)
    return o, o.index(goed)
def punt(R, m=6):
    while True:
        x, y = nz(R, -m, m), nz(R, -m, m)
        if abs(x) != abs(y): return x, y

def sv_as(R):
    x, y = punt(R); om = R.choice(['x-as', 'y-as']); goed = P(x, -y) if om == 'x-as' else P(-x, y)
    o, a = hussel(R, goed, [P(-x, y) if om == 'x-as' else P(x, -y), P(-x, -y), P(y, x)])
    return mc('spiegel', f'Je spiegelt A{P(x, y)} in de {om}. Wat is A′?', o, a,
              f'De {om} {"ligt plat" if om == "x-as" else "staat rechtop"}. Dan verandert de {"y" if om == "x-as" else "x"} van teken: A′{goed}.', 'T1')
def sv_lijn(R):
    as_, k = R.choice(['x', 'y']), nz(R, -3, 3); d = R.choice([-5, -4, -3, -2, 2, 3, 4, 5]); ander = nz(R, -5, 5); p = k + d
    A = P(p, ander) if as_ == 'x' else P(ander, p)
    return gt('spiegel', f'Je spiegelt A{A} in de lijn {as_} = {nl(k)}. Wat is de {as_}-coördinaat van A′?', k - d,
              f'A ligt {abs(d)} hokjes van de lijn. A′ ligt aan de andere kant ook {abs(d)} hokjes van de lijn: {as_} = {nl(k - d)}.', tol=.005, rtti='T2',
              fouten=[[-p, f'Je hebt in de as gespiegeld en niet in de lijn {as_} = {nl(k)}.'], [k, 'Dat is de spiegelas zelf.']])
def sv_schuin(R):
    x, y = punt(R)
    o, a = hussel(R, P(y, x), [P(-x, y), P(x, -y), P(-y, -x)])
    return mc('spiegel', f'De spiegelas is de lijn y = x. Die loopt schuin door de hokjes. Je spiegelt A{P(x, y)}. Wat is A′?', o, a, f'Steek de as loodrecht over. Bij de lijn y = x wisselen x en y van plaats: A′{P(y, x)}.', 'I')

FIG = [('een vierkant', 4, 4), ('een rechthoek die geen vierkant is', 2, 2), ('een gelijkzijdige driehoek', 3, 3), ('een regelmatige vijfhoek', 5, 5), ('een regelmatige zeshoek', 6, 6), ('een regelmatige achthoek', 8, 8),
       ('een ruit die geen vierkant is', 2, 2), ('een vlieger die geen ruit is', 1, 1), ('een parallellogram dat geen ruit of rechthoek is', 0, 2)]
def sv_aantal(R):
    n, k, _ = R.choice(FIG); f = []
    if 'rechthoek die' in n: f = [[4, 'De diagonalen van een rechthoek zijn geen symmetrieassen.']]
    if n == 'een vierkant': f = [[2, 'Vergeet de twee diagonalen niet.']]
    if 'parallellogram' in n: f = [[2, 'Vouw langs een diagonaal: de helften passen niet op elkaar.']]
    if 'ruit die' in n: f = [[4, 'Alleen de diagonalen zijn symmetrieassen.']]
    return gt('as', f'Hoeveel symmetrieassen heeft {n}?', k, {0: 'Er is geen vouwlijn waarbij de helften op elkaar passen.', 1: 'Er is maar één vouwlijn: door de twee punten tussen de gelijke zijden.'}.get(k, f'Je kunt de figuur op {k} manieren dubbelvouwen.'), tol=.005, rtti='R', fouten=f or None)
def sv_as_jo(R):
    alle = [('De diagonaal van een vierkant is een symmetrieas.', True), ('De diagonaal van een rechthoek van 3 bij 5 is een symmetrieas.', False), ('Een cirkel heeft oneindig veel symmetrieassen.', True), ('Elke driehoek heeft een symmetrieas.', False),
            ('Een gelijkbenige driehoek heeft minstens één symmetrieas.', True), ('Een symmetrieas verdeelt een figuur in twee gelijke helften.', True), ('Een lijn die een figuur in twee gelijke helften verdeelt, is altijd een symmetrieas.', False), ('De hoofdletter N heeft een symmetrieas.', False), ('De hoofdletter H heeft twee symmetrieassen.', True)]
    while True:
        r = R.sample(alle, 3)
        if len({w for _, w in r}) == 2: break
    return jo('as', 'Juist of onjuist?', [list(x) for x in r], 'Vouw in gedachten langs de lijn. De twee helften moeten precies op elkaar komen. Gelijke helften zijn niet genoeg.', 'T2')

def sv_schuif(R):
    x, y = punt(R); dx, dy = nz(R, -7, 7), nz(R, -7, 7); goed = P(x + dx, y + dy)
    o, a = hussel(R, goed, [P(x - dx, y - dy), P(x + dy, y + dx), P(x + dx, y - dy)])
    if len(o) < 4: return sv_schuif(R)
    return mc('schuif', f'Je verschuift A{P(x, y)} {hv(dx, dy)}. Wat is A′?', o, a, f'x: {nl(x)} wordt {nl(x + dx)}. y: {nl(y)} wordt {nl(y + dy)}. Dus A′{goed}.', 'T1')
def sv_schuif_ander(R):
    a, b = punt(R), punt(R); dx, dy = nz(R, -6, 6), nz(R, -6, 6)
    if a == b: return sv_schuif_ander(R)
    c = R.choice([0, 1]); d = (dx, dy)[c]
    return gt('schuif', f'Een driehoek wordt verschoven. A{P(*a)} komt op A′{P(a[0] + dx, a[1] + dy)}. Een ander hoekpunt is B{P(*b)}. Wat is de {"xy"[c]}-coördinaat van B′?', b[c] + d,
              f'A gaat {hv(dx, dy)}. B maakt dezelfde stappen: B′{P(b[0] + dx, b[1] + dy)}.', tol=.005, rtti='T2', fouten=[[b[c] - d, 'Je bent de verkeerde kant op gegaan.']])

def sv_draai(R):
    x, y = punt(R); g = R.choice([90, 270, 180]); f = {90: (-y, x), 270: (y, -x), 180: (-x, -y)}; goed = P(*f[g])
    o, a = hussel(R, goed, [P(*f[270 if g == 90 else 90]), P(*f[180]) if g != 180 else P(-x, y), P(y, x)])
    n = {90: 'een kwartslag linksom (90° tegen de klok in)', 270: 'een kwartslag rechtsom (90° met de klok mee)', 180: 'een halve slag (180°)'}[g]
    return mc('draai', f'Je draait A{P(x, y)} {n} om het punt (0, 0). Wat is A′?', o, a, f'Van (0, 0) naar A: {hv(x, y)}. Draai die weg {n.split(" (")[0]}: A′{goed}.', 'T2')
def sv_afstand(R):
    d = R.randint(3, 12); g = R.choice([50, 70, 110, 135, 200])
    return gt('draai', f'Punt A ligt {d} cm van het draaipunt M. Je draait A over {g}° om M. Hoeveel centimeter ligt A′ van M?', d, f'Bij draaien blijft de afstand tot het draaipunt gelijk: {d} cm.', tol=.005, eenheid='cm', rtti='R', fouten=[[round(d*g/360, 2), 'De hoek verandert de afstand tot M niet.']])

def sv_hoek(R):
    n, naam = R.choice([(3, 'een ventilator met 3 gelijke bladen'), (4, 'een molen met 4 gelijke wieken'), (5, 'een bloem met 5 gelijke blaadjes'), (6, 'een sneeuwvlok met 6 gelijke armen'), (8, 'een wiel met 8 gelijke spaken'), (9, 'een ventilator met 9 gelijke bladen'), (10, 'een wiel met 10 gelijke spaken'), (12, 'een tandwiel met 12 gelijke tanden')])
    return gt('draaisym', f'Wat is de kleinste draaihoek waarbij {naam} weer op zichzelf past?', 360/n, f'360° : {n} = {nl(360/n)}°.', tol=.005, eenheid='°', fouten=[[180/n, 'Een hele draai is 360°, niet 180°.'], [360, 'Dat is een hele draai. Het kan met een kleinere hoek.']])
def sv_orde(R):
    n = R.choice([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20])
    return gt('draaisym', f'De kleinste draaihoek van een figuur is {nl(360/n)}°. Hoe vaak past de figuur op zichzelf in één hele draai?', n, f'360 : {nl(360/n)} = {n}.', tol=.005, rtti='T2', fouten=[[n - 1, 'Tel de laatste stand ook mee.'], [180/(360/n), 'Een hele draai is 360°.']])

def sv_punt_mc(R):
    wel = [n for n, _, o in FIG if o % 2 == 0]; niet = [n for n, _, o in FIG if o % 2] + ['een regelmatige vijfpuntige ster']
    if R.random() < .5:
        g, f = R.choice(wel), R.sample(niet, 2); q = 'Welke figuur is puntsymmetrisch?'
    else:
        g, f = R.choice(niet), R.sample(wel, 2); q = 'Welke figuur is niet puntsymmetrisch?'
    o, a = hussel(R, g, f)
    return mc('punt', q, o, a, f'Een puntsymmetrische figuur past na een halve draai (180°) op zichzelf. Dat geldt {"wel" if "niet" not in q else "niet"} voor {g}.', 'T1')
def sv_punt_mid(R):
    m = R.randint(-3, 3), R.randint(-3, 3); d = nz(R, -5, 5), nz(R, -5, 5); a = m[0] - d[0], m[1] - d[1]; b = m[0] + d[0], m[1] + d[1]; c = R.choice([0, 1]); f = []
    if m != (0, 0): f = [[-a[c], f'Je hebt gespiegeld in (0, 0) en niet in M.']]
    return gt('punt', f'Je spiegelt A{P(*a)} in het punt M{P(*m)}. Wat is de {"xy"[c]}-coördinaat van A′?', b[c], f'Van A naar M: {hv(*d)}. Doe dat vanaf M nog een keer: A′{P(*b)}.', tol=.005, rtti='T2', fouten=f + [[m[c], 'Dat is M. Ga nog even ver door.']])

def sv_welke(R):
    k = R.choice([
        ('De letters A, B, C lopen linksom. Bij het beeld lopen A′, B′, C′ rechtsom.', 0, 'Alleen bij spiegelen draait de looprichting om.'),
        ('Alle zijden van het beeld wijzen nog precies dezelfde kant op, en A, B, C lopen nog dezelfde kant om.', 1, 'Bij verschuiven verandert alleen de plek.'),
        ('A, B, C en A′, B′, C′ lopen allebei linksom. De zijden wijzen een andere kant op.', 2, 'De looprichting is gelijk, maar de stand is anders. Dat is draaien.'),
        ('Eén hele lijn van punten blijft op zijn plek liggen. De andere punten steken die lijn over.', 0, 'De punten op de spiegelas blijven liggen.'),
        ('Precies één punt blijft op zijn plek liggen.', 2, 'Bij draaien blijft alleen het draaipunt liggen.')])
    return mc('welke', f'Een figuur wordt één keer verplaatst. {k[0]} Welke verplaatsing is het?', ['spiegelen in een lijn', 'verschuiven', 'draaien'], k[1], k[2], 'T2')
def sv_twee(R):
    x, y = punt(R); s = R.choice(['v', 'h', 'd', 's']); dx, dy = nz(R, -5, 5), nz(R, -5, 5)
    b = {'v': (-x, y), 'h': (x, -y), 'd': (-x, -y), 's': (x + dx, y + dy)}[s]
    if s == 's': return sv_twee(R)
    o = ['spiegelen in de y-as', 'spiegelen in de x-as', 'een halve draai om (0, 0)']; i = 'vhd'.index(s)
    return mc('welke', f'A{P(x, y)} komt op A′{P(*b)}. Welke verplaatsing kan dat zijn?', o, i, {'v': 'Alleen de x verandert van teken: spiegelen in de y-as.', 'h': 'Alleen de y verandert van teken: spiegelen in de x-as.', 'd': 'De x en de y veranderen allebei van teken: een halve draai om (0, 0).'}[s], 'T1')

NH = {3: 'gelijkzijdige driehoek', 4: 'vierkant', 5: 'regelmatige vijfhoek', 6: 'regelmatige zeshoek', 8: 'regelmatige achthoek', 9: 'regelmatige negenhoek', 10: 'regelmatige tienhoek', 12: 'regelmatige twaalfhoek'}
def sv_tegelhoek(R):
    n = R.choice(list(NH)); s = (n - 2) * 180; h = s / n
    return gt('vlak', f'De hoeken van een {NH[n]} zijn samen {s}°. Hoe groot is één hoek?', h, f'{s}° : {n} = {nl(h)}°.', tol=.005, eenheid='°', rtti='T1', fouten=[[360/n, '360° : aantal geeft de hoek in het midden.']])
def sv_vlak(R):
    ok = R.random() < .5; w = [3, 4, 6]; f = [5, 8, 9, 10, 12]
    g, r = (R.choice(w), R.sample(f, 2)) if ok else (R.choice(f), R.sample(w, 2)); h = 180 - 360/g; k = int(360/h + 1e-9)
    o, a = hussel(R, NH[g], [NH[i] for i in r])
    return mc('vlak', f'Je legt een vloer met één soort tegel, met de hoekpunten tegen elkaar. Met welke tegel {"lukt dat zonder gaten" if ok else "houd je altijd gaten"}?', o, a,
              f'Een hoek van deze tegel is {nl(h)}°. {k} × {nl(h)}° = {nl(k*h)}°' + ('. Dat is precies rond.' if ok else f'. Dan blijft {nl(360 - k*h)}° over: een gat.'), 'T2')
def sv_patroon(R):
    v = R.sample(['driehoek', 'cirkel', 'vierkant', 'ster', 'zeshoek'], R.choice([2, 3, 4])); w = R.choice([3, 4, 5, 6, 8]); n = len(v)
    return gt('vlak', f'Op een rand staan steeds achter elkaar: {", ".join(v)}, en dan begint het opnieuw. Elk figuurtje neemt {w} cm in. Over hoeveel centimeter moet je het patroon minstens verschuiven tot het weer past?', n*w,
              f'Het stukje dat terugkomt, heeft {n} figuurtjes: {n} × {w} = {n*w} cm.', tol=.005, eenheid='cm', rtti='T1', fouten=[[w, f'Dan ligt een {v[0]} op een {v[1]}. Dat past niet.'], [2*n*w, 'Dat past ook, maar het kan met een kleinere verschuiving.']])

BANK = dict(
    bid='symmetrie-en-verplaatsen', titel='Symmetrie en verplaatsen', pad='../wiskunde/symmetrie-en-verplaatsen.html', naam='Symmetrie en verplaatsen', oefen='?tab=oefen',
    jaren=[1, 2], niveaus=['vmbo-bk', 'vmbo-gt', 'havo'], doelgroep='onderbouw vmbo, havo en vwo',
    oms='Spiegelen, verschuiven en draaien, symmetrieassen, draaisymmetrie, puntsymmetrie, patronen en vlakvullingen.',
    lds=[('spiegel', 'Je kunt een punt of figuur spiegelen in een lijn.'),
         ('as', 'Je kunt de symmetrieassen van een figuur vinden.'),
         ('schuif', 'Je kunt een figuur verschuiven.'),
         ('draai', 'Je kunt een figuur draaien om een punt.'),
         ('draaisym', 'Je kunt de kleinste draaihoek van een figuur berekenen.'),
         ('punt', 'Je weet wat puntsymmetrie is en je kunt spiegelen in een punt.'),
         ('welke', 'Je kunt herkennen welke verplaatsing is gebruikt.'),
         ('vlak', 'Je kunt schuifsymmetrie herkennen en onderzoeken of een tegel het vlak vult.')],
    fams=[sv_as, sv_lijn, sv_schuin, sv_aantal, sv_as_jo, sv_schuif, sv_schuif_ander, sv_draai, sv_afstand, sv_hoek, sv_orde, sv_punt_mc, sv_punt_mid, sv_welke, sv_twee, sv_tegelhoek, sv_vlak, sv_patroon])
