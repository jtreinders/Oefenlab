"""Maakt de vragenbanken voor de rekenlabs "Rekenen, …" (Zo leer je dit).

Draai:  python3 bronnen/toetslab/rekenen/maak.py
Schrijft bronnen/toetslab/src/banken/rekenen-getallen.vragen.js en rekenen-toepassen.vragen.js.
Bouw daarna het Toetslab: python3 bronnen/toetslab/build.py

Elke familie heeft drie versies met eigen getallen. Eigen vragen; niets uit een methode.
"""
import json, pathlib

UIT = pathlib.Path(__file__).resolve().parent.parent / 'src' / 'banken'


def nl(x, d=None):
    """Getal met komma; d = vast aantal decimalen."""
    if d is not None:
        s = f'{x:.{d}f}'
    else:
        s = f'{x:.6f}'.rstrip('0').rstrip('.') if isinstance(x, float) else str(x)
    if '.' in s:
        heel, dec = s.split('.')
    else:
        heel, dec = s, ''
    neg = heel.startswith('-')
    heel = heel.lstrip('-')
    if len(heel) > 4:
        groepen = []
        while heel:
            groepen.insert(0, heel[-3:]); heel = heel[:-3]
        heel = ' '.join(groepen)
    return ('−' if neg else '') + heel + (',' + dec if dec else '')


def getal(q, a, uitleg, tol=0, eenheid=None, fouten=None, rtti='T1'):
    v = {'type': 'getal', 'q': q, 'a': a, 'tol': tol, 'uitleg': uitleg, 'rtti': rtti}
    if eenheid: v['eenheid'] = eenheid
    if fouten: v['fouten'] = [[f, m] for f, m in fouten if abs(f - a) > 1e-9]
    return v


def mc(q, opts, uitleg, rtti='R'):
    """opts[0] is goed; de motor hussselt de volgorde."""
    return {'type': 'mc', 'q': q, 'opts': opts, 'a': 0, 'uitleg': uitleg, 'rtti': rtti}


def jo(q, rij, uitleg, rtti='T1'):
    return {'type': 'jo', 'q': q, 'rij': rij, 'uitleg': uitleg, 'rtti': rtti, 'p': 2}


# ---------------------------------------------------------------- Getallen
def getallen():
    F = {}  # ld -> lijst van families (elk een lijst met 3 versies)

    F['hele'] = [
        [mc(f'Welk getal is het grootst?', [g[0], g[1], g[2], g[3]],
            f'Vergelijk eerst het aantal cijfers, dan cijfer voor cijfer van links. {g[0]} is het grootst.')
         for g in [('40 210', '40 120', '4 921', '39 999'), ('12 503', '12 350', '9 999', '12 305'), ('207 001', '200 710', '27 100', '199 999')]],
        [getal(f'Rond {nl(n)} af op {w}.', r, f'Kijk naar het cijfer rechts van de {w}. Is dat 5 of meer, dan rond je naar boven af. {nl(n)} wordt {nl(r)}.',
               fouten=[(n - n % s, 'Kijk naar het volgende cijfer: is het 5 of meer, dan rond je naar boven af.')])
         for n, w, s, r in [(4387, 'honderdtallen', 100, 4400), (25649, 'duizendtallen', 1000, 26000), (7952, 'tientallen', 10, 7950)]],
        [getal(f'Wat is de waarde van het cijfer {c} in {nl(n)}?', v, f'De {c} staat op de plaats van de {plek}. Dat is {nl(v)}.', rtti='R')
         for c, n, v, plek in [(7, 47215, 7000, 'duizendtallen'), (3, 63418, 3000, 'duizendtallen'), (8, 2856, 800, 'honderdtallen')]],
    ]

    F['optaf'] = [
        [getal(f'Bereken {nl(a)} + {nl(b)}.', a + b, f'Tel eerst de honderdtallen, dan de tientallen en de eenheden op. {nl(a)} + {nl(b)} = {nl(a + b)}.',
               fouten=[(a + b - 10, 'Vergeet het onthouden niet: 10 eenheden is 1 tiental erbij.'), (a + b - 100, 'Vergeet het onthouden bij de tientallen niet.')])
         for a, b in [(468, 357), (279, 546), (687, 245)]],
        [getal(f'Bereken {nl(a)} − {nl(b)}.', a - b, f'Reken via een rond getal of onder elkaar met lenen. {nl(a)} − {nl(b)} = {nl(a - b)}.',
               fouten=[(int(''.join(str(abs(int(x) - int(y))) for x, y in zip(str(a), str(b).rjust(len(str(a)), '0')))), 'Je trok steeds het kleinste cijfer van het grootste af. Leen bij de buurkolom.')])
         for a, b in [(702, 358), (530, 276), (814, 467)]],
        [getal(f'In de bus zitten {a} mensen. Bij de halte stappen er {u} uit en {i} in. Hoeveel mensen zitten er nu in de bus?', a - u + i,
               f'{a} − {u} + {i} = {a - u + i}.', fouten=[(a + u - i, 'Wie uitstapt gaat eraf, wie instapt komt erbij.')], rtti='T2')
         for a, u, i in [(38, 17, 9), (52, 26, 14), (45, 19, 23)]],
    ]

    F['tafels'] = [
        [getal(f'Bereken {a} × {b}.', a * b, f'{a} × {b} = {a * b}. Weet je hem niet? Gebruik een tafel die je wel kent, bijvoorbeeld {a} × {b - 1} + {a}.', rtti='R')
         for a, b in [(7, 8), (6, 9), (8, 7)]],
        [getal(f'Bereken {a} × {b}.', a * b, f'Splits: {a} × {b // 10 * 10} = {a * (b // 10 * 10)} en {a} × {b % 10} = {a * (b % 10)}. Samen {a * b}.',
               fouten=[(a * (b // 10 * 10) + b % 10, f'Vermenigvuldig ook de {b % 10} met {a}.')])
         for a, b in [(6, 34), (7, 26), (4, 58)]],
        [getal(f'Een doos bevat {r} rijen van {k} eieren. Je koopt {d} dozen. Hoeveel eieren zijn dat?', r * k * d,
               f'Eén doos: {r} × {k} = {r * k}. {d} dozen: {d} × {r * k} = {r * k * d}.', rtti='T2')
         for r, k, d in [(2, 6, 7), (3, 4, 8), (2, 5, 9)]],
    ]

    F['delen'] = [
        [getal(f'Bereken {a} : {b}.', a // b, f'{b} × {a // b} = {a}. Dus {a} : {b} = {a // b}.', rtti='R')
         for a, b in [(56, 7), (72, 8), (54, 9)]],
        [getal(f'Je verdeelt {a} knikkers eerlijk over {b} kinderen. Hoeveel knikkers blijven er over?', a % b,
               f'{b} × {a // b} = {a - a % b}. Er blijven {a} − {a - a % b} = {a % b} over.', fouten=[(a // b, 'Dat is hoeveel ieder krijgt. De vraag is wat er overblijft.')])
         for a, b in [(47, 6), (59, 8), (38, 5)]],
        [getal(f'Er gaan {p} mensen op schoolreis. In een busje passen {z} mensen. Hoeveel busjes zijn nodig?', -(-p // z),
               f'{p} : {z} = {p // z} rest {p % z}. Voor de rest is nog een busje nodig: {-(-p // z)} busjes.',
               fouten=[(p // z, 'Er blijven mensen over. Die moeten ook mee.')], rtti='T2')
         for p, z in [(53, 8), (70, 9), (46, 6)]],
    ]

    F['volgorde'] = [
        [getal(f'Bereken {a} + {b} × {c}.', a + b * c, f'Eerst keer: {b} × {c} = {b * c}. Dan plus: {a} + {b * c} = {a + b * c}.',
               fouten=[((a + b) * c, 'Eerst keer en delen, daarna plus en min.')])
         for a, b, c in [(4, 3, 5), (6, 2, 7), (9, 4, 3)]],
        [getal(f'Bereken ({a} + {b}) × {c}.', (a + b) * c, f'Eerst de haakjes: {a} + {b} = {a + b}. Dan {a + b} × {c} = {(a + b) * c}.',
               fouten=[(a + b * c, 'Reken eerst uit wat tussen de haakjes staat.')])
         for a, b, c in [(4, 3, 5), (6, 2, 7), (8, 5, 3)]],
        [getal(f'Bereken {a} − {b} : {c} + {d}.', a - b // c + d, f'Eerst delen: {b} : {c} = {b // c}. Dan van links naar rechts: {a} − {b // c} + {d} = {a - b // c + d}.',
               fouten=[(a - b // c - d, 'Plus en min reken je van links naar rechts.')], rtti='T2')
         for a, b, c, d in [(20, 12, 4, 5), (30, 18, 6, 7), (25, 16, 2, 4)]],
    ]

    F['delers'] = [
        [jo(f'Is {n} deelbaar door het getal?', [[str(k), n % k == 0] for k in (2, 3, 5, 9)],
            f'Deelbaar door 2: laatste cijfer even. Door 3 of 9: som van de cijfers deelbaar door 3 of 9. Door 5: eindigt op 0 of 5.')
         for n in (135, 234, 410)],
        [getal(f'Wat is de grootste gemeenschappelijke deler (ggd) van {a} en {b}?', g, f'Delers van {a} en {b} die ze samen hebben: de grootste is {g}.', rtti='T1')
         for a, b, g in [(18, 24, 6), (20, 30, 10), (16, 28, 4)]],
        [getal(f'De ene bus rijdt elke {a} minuten, de andere elke {b} minuten. Ze vertrekken nu samen. Na hoeveel minuten vertrekken ze weer samen?', k,
               f'Zoek het kleinste gemeenschappelijke veelvoud (kgv) van {a} en {b}: {k}.', fouten=[(a * b, 'Dat is een gemeenschappelijk veelvoud, maar niet het kleinste.')], rtti='T2')
         for a, b, k in [(6, 8, 24), (10, 15, 30), (4, 6, 12)]],
    ]

    F['breuk'] = [
        [mc(f'Welke breuk is gelijk aan {t}/{n}?', [f'{t // g}/{n // g}', f'{t - 1}/{n - 1}', f'{n // g}/{t // g}', f'{t}/{n * 2}'],
            f'Deel teller en noemer door {g}: {t}/{n} = {t // g}/{n // g}.')
         for t, n, g in [(6, 8, 2), (9, 12, 3), (10, 15, 5)]],
        [mc('Welke breuk is het grootst?', opts, uitleg, rtti='T1')
         for opts, uitleg in [(['3/4', '2/3', '5/8', '1/2'], 'Maak gelijknamig met noemer 24: 18/24, 16/24, 15/24 en 12/24. 3/4 is het grootst.'),
                              (['4/5', '3/4', '7/10', '2/3'], 'Als kommagetal: 0,8; 0,75; 0,7 en ongeveer 0,67. 4/5 is het grootst.'),
                              (['5/6', '3/4', '2/3', '7/12'], 'Met noemer 12: 10/12, 9/12, 8/12 en 7/12. 5/6 is het grootst.')]],
        [mc(f'Een pizza is in {n} gelijke stukken gesneden. Je eet {t} stukken. Welk deel van de pizza is nog over?', [f'{n - t}/{n}', f'{t}/{n}', f'{n - t}/{t}', f'{n}/{n - t}'],
            f'Er zijn {n - t} van de {n} stukken over: {n - t}/{n}.', rtti='T1')
         for n, t in [(8, 3), (6, 2), (10, 7)]],
    ]

    F['breukreken'] = [
        [getal(f'Bereken {a}/{n} + {b}/{n}. Schrijf je antwoord als breuk, bijvoorbeeld 3/8.', (a + b) / n,
               f'Gelijke noemers: tel de tellers op. De noemer blijft {n}. {a}/{n} + {b}/{n} = {a + b}/{n}.', tol=0.001,
               fouten=[((a + b) / (2 * n), 'De noemer blijft gelijk. Tel alleen de tellers op.')], rtti='R')
         for a, b, n in [(2, 3, 7), (1, 4, 9), (3, 2, 11)]],
        [mc(f'Bereken {a} − {b}.', opts, f'Maak eerst gelijknamig: {u}.', rtti='T1')
         for a, b, opts, u in [('3/4', '1/3', ['5/12', '2/1', '2/12', '1/4'], '9/12 − 4/12 = 5/12'),
                               ('5/6', '1/4', ['7/12', '4/2', '4/12', '1/2'], '10/12 − 3/12 = 7/12'),
                               ('2/3', '1/5', ['7/15', '1/2', '1/15', '3/8'], '10/15 − 3/15 = 7/15')]],
        [mc(f'Bereken {a} × {b}.', opts, f'Teller keer teller, noemer keer noemer: {u}.', rtti='T1')
         for a, b, opts, u in [('2/3', '3/5', ['2/5', '5/8', '10/9', '6/8'], '6/15 = 2/5'),
                               ('3/4', '2/7', ['3/14', '5/11', '21/8', '6/11'], '6/28 = 3/14'),
                               ('5/6', '3/10', ['1/4', '8/16', '50/18', '15/16'], '15/60 = 1/4')]],
    ]

    F['komma'] = [
        [mc('Welk kommagetal is het grootst?', opts, uitleg)
         for opts, uitleg in [(['0,8', '0,75', '0,709', '0,08'], 'Vul aan tot evenveel decimalen: 0,800; 0,750; 0,709 en 0,080.'),
                              (['2,45', '2,405', '2,4', '2,054'], 'Vul aan: 2,450; 2,405; 2,400 en 2,054.'),
                              (['1,3', '1,29', '1,209', '1,03'], 'Vul aan: 1,300; 1,290; 1,209 en 1,030.')]],
        [getal(f'Rond {nl(x)} af op {d} decimaal.' if d == 1 else f'Rond {nl(x)} af op {d} decimalen.', r, f'Kijk naar het cijfer na de {d}e decimaal. {nl(x)} wordt {nl(r, d)}.', tol=1e-9,
               fouten=[(round(x - 0.5 * 10 ** -d, d), 'Is het volgende cijfer 5 of meer, dan rond je naar boven af.')])
         for x, d, r in [(3.476, 1, 3.5), (12.6349, 2, 12.63), (0.0851, 2, 0.09)]],
        [getal(f'Schrijf {b} als kommagetal.', v, f'{u}', tol=1e-9, rtti='T1')
         for b, v, u in [('3/4', 0.75, '3/4 = 75/100 = 0,75.'), ('2/5', 0.4, '2/5 = 4/10 = 0,4.'), ('7/20', 0.35, '7/20 = 35/100 = 0,35.')]],
    ]

    F['kommareken'] = [
        [getal(f'Bereken {nl(a)} + {nl(b)}.', round(a + b, 3), f'Zet de komma\'s onder elkaar. {nl(a)} + {nl(b)} = {nl(round(a + b, 3))}.', tol=1e-9, rtti='R')
         for a, b in [(3.75, 2.5), (12.4, 0.86), (6.08, 3.9)]],
        [getal(f'Bereken {nl(a)} × {b}.', round(a * b, 3), f'Reken zonder komma en zet hem terug: {nl(a)} × {b} = {nl(round(a * b, 3))}.', tol=1e-9,
               fouten=[(round(a * b * 10, 3), 'Controleer met een schatting waar de komma hoort.')])
         for a, b in [(2.4, 6), (0.35, 8), (1.25, 4)]],
        [getal(f'Je koopt {n} schriften van € {nl(p, 2)}. Je betaalt met € {nl(m)}. Hoeveel krijg je terug?', round(m - n * p, 2),
               f'{n} × {nl(p, 2)} = {nl(n * p, 2)}. {nl(m)} − {nl(n * p, 2)} = {nl(m - n * p, 2)}.', tol=0.004, eenheid='euro', rtti='T2')
         for n, p, m in [(3, 1.85, 10), (4, 2.15, 20), (5, 0.95, 10)]],
    ]

    F['negatief'] = [
        [getal(f'Bereken {nl(a)} + {nl(b)}.', a + b, f'Op de getallenlijn: begin bij {nl(a)} en ga {abs(b)} naar {"rechts" if b > 0 else "links"}. Je komt uit op {nl(a + b)}.', rtti='R')
         for a, b in [(-7, 4), (-3, -5), (6, -9)]],
        [getal(f'Bereken {nl(a)} − {nl(b)}.', a - b, f'Min een negatief getal is plus: {nl(a)} − {nl(b)} = {nl(a)} + {abs(b)} = {nl(a - b)}.',
               fouten=[(a + b, 'Min een negatief getal wordt plus.')])
         for a, b in [(4, -3), (-2, -6), (-5, -1)]],
        [getal(f'Om 6 uur is het {nl(a)} °C. Om 14 uur is het {nl(b)} °C. Hoeveel graden is het warmer geworden?', b - a,
               f'Van {nl(a)} naar 0 is {abs(a)}, van 0 naar {b} is {b}. Samen {b - a} graden.', eenheid='°C',
               fouten=[(b + a, 'Tel de stukjes onder en boven nul op.')], rtti='T2')
         for a, b in [(-4, 7), (-6, 3), (-2, 9)]],
    ]

    F['machten'] = [
        [getal(f'Bereken {g}{s}.', g ** e, f'{g}{s} = {" × ".join([str(g)] * e)} = {g ** e}.', fouten=[(g * e, f'{g}{s} is niet {g} × {e}.')], rtti='R')
         for g, e, s in [(4, 3, '³'), (6, 2, '²'), (2, 5, '⁵')]],
        [getal(f'Bereken √{n}.', int(n ** .5), f'{int(n ** .5)} × {int(n ** .5)} = {n}. Dus √{n} = {int(n ** .5)}.', rtti='R')
         for n in (81, 144, 196)],
        [getal(f'Bereken {a} + {b}{s} × {c}.', a + b ** 2 * c, f'Eerst de macht: {b}{s} = {b * b}. Dan keer: {b * b} × {c} = {b * b * c}. Dan plus: {a + b * b * c}.',
               fouten=[((a + b) ** 2 * c, 'Eerst de macht, dan keer, dan plus.')], rtti='T1')
         for a, b, c, s in [(3, 4, 2, '²'), (5, 3, 4, '²'), (2, 5, 3, '²')]],
    ]

    F['schatten'] = [
        [mc(f'Schat {q}. Welke uitkomst is het meest waarschijnlijk?', opts, u)
         for q, opts, u in [('49 × 21', ['ongeveer 1000', 'ongeveer 100', 'ongeveer 10 000', 'ongeveer 70'], '50 × 20 = 1000.'),
                            ('398 + 512', ['ongeveer 900', 'ongeveer 800', 'ongeveer 9000', 'ongeveer 90'], '400 + 500 = 900.'),
                            ('6 012 : 29', ['ongeveer 200', 'ongeveer 20', 'ongeveer 2000', 'ongeveer 600'], '6000 : 30 = 200.')]],
        [jo('Kan deze uitkomst van de rekenmachine kloppen? Schat eerst.', rij, u)
         for rij, u in [([['19 × 31 = 589', True], ['19 × 31 = 5 890', False]], '20 × 30 = 600, dus 589 kan kloppen en 5 890 niet.'),
                        ([['4,9 × 8,1 = 39,69', True], ['4,9 × 8,1 = 3,969', False]], '5 × 8 = 40, dus 39,69 kan kloppen.'),
                        ([['812 : 4 = 203', True], ['812 : 4 = 23', False]], '800 : 4 = 200, dus 203 kan kloppen.')]],
        [getal(f'Je hebt € {m}. Je wilt {n} dingen kopen van € {nl(p, 2)}. Rond elke prijs af op hele euro\'s naar boven. Hoeveel euro heb je dan ongeveer nodig?', n * int(p + 1),
               f'€ {nl(p, 2)} wordt € {int(p + 1)}. {n} × {int(p + 1)} = {n * int(p + 1)}. Zo weet je zeker dat je genoeg hebt.', eenheid='euro', rtti='T2')
         for m, n, p in [(20, 4, 3.79), (30, 6, 4.45), (25, 5, 2.85)]],
    ]

    LD = [('hele', 'Je kunt grote getallen lezen, vergelijken en afronden.', 'hele-getallen', 'Hele getallen'),
          ('optaf', 'Je kunt optellen en aftrekken, ook met onthouden en lenen.', 'optellen-aftrekken', 'Optellen en aftrekken'),
          ('tafels', 'Je kunt de tafels en grotere keersommen gebruiken.', 'tafels', 'Tafels'),
          ('delen', 'Je kunt delen, ook met een rest, en de rest in een situatie goed gebruiken.', 'delen', 'Delen'),
          ('volgorde', 'Je kunt rekenen in de goede volgorde: haakjes, machten, keer en delen, plus en min.', 'rekenregels', 'Rekenregels en volgorde'),
          ('delers', 'Je kunt delers en veelvouden vinden, ook de ggd en het kgv.', 'delers-veelvouden', 'Delers en veelvouden'),
          ('breuk', 'Je kunt breuken herkennen, vereenvoudigen en vergelijken.', 'breuken', 'Breuken'),
          ('breukreken', 'Je kunt breuken optellen, aftrekken en vermenigvuldigen.', 'rekenen-met-breuken', 'Rekenen met breuken'),
          ('komma', 'Je kunt kommagetallen vergelijken, afronden en breuken omzetten in kommagetallen.', 'kommagetallen', 'Kommagetallen'),
          ('kommareken', 'Je kunt rekenen met kommagetallen en geld.', 'rekenen-met-kommagetallen', 'Rekenen met kommagetallen'),
          ('negatief', 'Je kunt rekenen met negatieve getallen.', 'negatieve-getallen', 'Negatieve getallen'),
          ('machten', 'Je kunt machten en wortels uitrekenen.', 'machten-wortels', 'Machten en wortels'),
          ('schatten', 'Je kunt schatten en een uitkomst van de rekenmachine controleren.', 'schatten-rekenmachine', 'Schatten en rekenmachine')]
    return dict(id='rekenen-getallen', titel='Rekenen: getallen', omschrijving='Hele getallen, de vier bewerkingen, volgorde, delers, breuken, kommagetallen, negatieve getallen, machten en schatten.', prefix='rg'), LD, F


# ---------------------------------------------------------------- Toepassen
def toepassen():
    F = {}
    F['verhouding'] = [
        [getal(f'{a} pakken sap kosten € {nl(p, 2)}. Wat kosten {b} pakken?', round(p / a * b, 2), f'Verhoudingstabel: {a} → {b} is × {nl(b / a)}. € {nl(p, 2)} × {nl(b / a)} = € {nl(p / a * b, 2)}.', tol=0.004, eenheid='euro')
         for a, b, p in [(4, 12, 6.0), (3, 9, 4.5), (5, 15, 7.5)]],
        [mc(f'Welke verhouding is gelijk aan {a} : {b}?', [f'{a * k} : {b * k}', f'{a + k} : {b + k}', f'{b} : {a}', f'{a * k} : {b + k}'],
            f'Vermenigvuldig beide getallen met hetzelfde getal: {a} × {k} = {a * k} en {b} × {k} = {b * k}.', rtti='T1')
         for a, b, k in [(2, 3, 4), (3, 5, 3), (4, 7, 2)]],
        [getal(f'Limonade maak je met {s} {"deel" if s == 1 else "delen"} siroop op {w} delen water. Je wilt {t} mL limonade. Hoeveel mL siroop heb je nodig?', t * s // (s + w),
               f'Samen {s + w} delen. Eén deel is {t} : {s + w} = {t // (s + w)} mL. Siroop: {s} × {t // (s + w)} = {t * s // (s + w)} mL.', eenheid='mL',
               fouten=[(t * s // w, f'Deel door alle delen samen ({s + w}), niet alleen door het water.')], rtti='T2')
         for s, w, t in [(1, 4, 1500), (1, 5, 1200), (2, 7, 900)]],
    ]
    F['breukvan'] = [
        [getal(f'Bereken {t}/{n} van {g}.', g * t // n, f'Eén deel: {g} : {n} = {g // n}. {t} delen: {t} × {g // n} = {g * t // n}.', rtti='R')
         for t, n, g in [(3, 4, 60), (2, 5, 45), (5, 8, 96)]],
        [getal(f'{t}/{n} van de klas gaat op de fiets naar school. Dat zijn {d} leerlingen. Hoeveel leerlingen zitten er in de klas?', d * n // t,
               f'{t} delen zijn {d}, dus één deel is {d // t}. Het geheel is {n} × {d // t} = {d * n // t}.', fouten=[(d * t // n, 'Reken terug: hoeveel is één deel?')], rtti='T2')
         for t, n, d in [(3, 4, 21), (2, 3, 18), (3, 5, 15)]],
        [mc(f'Een touw van {g} m is ingekort tot {k} m. Welk deel van het oude touw is over?', [f'{k // h}/{g // h}', f'{g // h}/{k // h}', f'{(g - k) // h}/{g // h}', f'{k // h}/{(g - k) // h}'],
            f'Nieuw gedeeld door oud: {k}/{g} = {k // h}/{g // h}.', rtti='T1')
         for g, k, h in [(40, 24, 8), (30, 20, 10), (32, 24, 8)]],
    ]

    F['prijs'] = [
        [getal(f'Kaas kost € {nl(p, 2)} per kilo. Je koopt {g} gram. Wat betaal je?', round(p * g / 1000, 2), f'{g} gram = {nl(g / 1000)} kg. {nl(g / 1000)} × {nl(p, 2)} = € {nl(p * g / 1000, 2)}.',
               tol=0.004, eenheid='euro', fouten=[(round(p * g, 2), 'Reken eerst de grammen om naar kilo.')])
         for p, g in [(12.0, 250), (14.4, 500), (9.6, 750)]],
        [mc(f'Welke aanbieding is per {eenheid} het goedkoopst?', opts, u, rtti='T2')
         for eenheid, opts, u in [('stuk', ['6 stuks voor € 4,20', '4 stuks voor € 3,00', '1 stuk voor € 0,80', '10 stuks voor € 7,50'], 'Per stuk: € 0,70; € 0,75; € 0,80 en € 0,75.'),
                         ('stuk', ['3 halen, 2 betalen bij € 1,50', '2 voor € 2,40', '€ 1,30 per stuk', '5 voor € 6,00'], 'Per stuk: € 1,00; € 1,20; € 1,30 en € 1,20.'),
                         ('kilo', ['500 g voor € 2,00', '250 g voor € 1,20', '1 kg voor € 4,40', '750 g voor € 3,15'], 'Per kilo: € 4,00; € 4,80; € 4,40 en € 4,20.')]],
        [getal(f'Je fietst met {v} km per uur. Hoeveel km fiets je in {m} minuten?', v * m / 60, f'{m} minuten is {br} uur. {v} × {br} = {nl(v * m // 60)} km.',
               tol=1e-6, eenheid='km', fouten=[(v * m, 'Reken de minuten eerst om naar uren.')], rtti='T1')
         for v, m, br in [(18, 20, '1/3'), (15, 40, '2/3'), (12, 45, '3/4')]],
    ]
    F['geld'] = [
        [getal(f'Je koopt iets van € {nl(p, 2)} en betaalt met € {nl(m)}. Hoeveel krijg je terug?', round(m - p, 2), f'Tel aan vanaf € {nl(p, 2)} tot € {nl(m)}: € {nl(m - p, 2)}.', tol=0.004, eenheid='euro', rtti='R')
         for p, m in [(7.35, 10), (13.60, 20), (4.85, 50)]],
        [getal(f'Je hebt € {nl(b, 2)}. Je verdient € {nl(i, 2)} en geeft € {nl(u, 2)} uit. Hoeveel geld heb je nu?', round(b + i - u, 2),
               f'{nl(b, 2)} + {nl(i, 2)} − {nl(u, 2)} = € {nl(b + i - u, 2)}.', tol=0.004, eenheid='euro')
         for b, i, u in [(35.0, 18.5, 27.0), (12.4, 25.0, 19.95), (60.0, 15.0, 42.5)]],
        [jo(f'Je hebt € {nl(b, 2)} per week. Kun je dit betalen?', rij, u, rtti='T2')
         for b, rij, u in [(15.0, [['3 keer € 4,50', True], ['4 keer € 4,50', False]], '3 × 4,50 = 13,50 en 4 × 4,50 = 18,00.'),
                           (20.0, [['€ 12,95 + € 6,50', True], ['€ 12,95 + € 7,50', False]], '12,95 + 6,50 = 19,45 en 12,95 + 7,50 = 20,45.'),
                           (10.0, [['5 keer € 1,95', True], ['6 keer € 1,75', False]], '5 × 1,95 = 9,75 en 6 × 1,75 = 10,50.')]],
    ]
    F['plaats'] = [
        [mc(f'Punt P ligt {r} hokjes rechts van de oorsprong en {abs(o)} {"hokje" if abs(o) == 1 else "hokjes"} {"omhoog" if o > 0 else "omlaag"}. Wat zijn de coördinaten van P?',
            [f'({r}; {nl(o)})', f'({nl(o)}; {r})', f'({r}; {abs(o)})' if o < 0 else f'({nl(-r)}; {o})', f'({r}; 0)'],
            'Eerst x (naar rechts of links), dan y (omhoog of omlaag).')
         for r, o in [(4, 2), (3, -5), (6, 1)]],
        [mc(f'Je spiegelt het punt ({x}; {y}) in de y-as. Waar komt het terecht?', [f'({nl(-x)}; {y})', f'({x}; {nl(-y)})', f'({nl(-x)}; {nl(-y)})', f'({y}; {x})'],
            'Bij spiegelen in de y-as verandert alleen het teken van x.', rtti='T1')
         for x, y in [(3, 2), (5, 4), (2, 6)]],
        [mc(f'Je verschuift het punt ({x}; {y}) {a} naar rechts en {b} omlaag. Waar komt het terecht?', [f'({x + a}; {nl(y - b)})', f'({nl(x - a)}; {y + b})', f'({x + b}; {nl(y - a)})', f'({x + a}; {y + b})'],
            f'x: {x} + {a} = {x + a}. y: {y} − {b} = {y - b}.', rtti='T1')
         for x, y, a, b in [(1, 4, 3, 2), (2, 5, 4, 3), (0, 3, 5, 1)]],
    ]
    F['tabel'] = [
        [getal(f'In een tabel staat: x = 1, 2, 3, 4 en y = {", ".join(nl(s + d * k) for k in range(4))}. Wat is y bij x = 5?', s + 4 * d,
               f'y gaat steeds {"+" if d > 0 else "−"} {abs(d)}. Na {nl(s + 3 * d)} komt {nl(s + 4 * d)}.')
         for s, d in [(3, 4), (20, -3), (7, 6)]],
        [getal(f'Het zwembad telde {a} bezoekers op zaterdag en {b} op zondag. Hoeveel bezoekers waren er op zondag meer?', b - a, f'{b} − {a} = {b - a}.', rtti='R')
         for a, b in [(186, 243), (312, 405), (97, 152)]],
        [getal(f'Je turft de lievelingskleur van de klas: rood {r}, blauw {bl}, groen {g}. Hoeveel procent koos blauw?', round(bl / (r + bl + g) * 100, 1),
               f'Totaal {r + bl + g}. {bl} : {r + bl + g} × 100% = {nl(round(bl / (r + bl + g) * 100, 1))}%.', tol=0.05, eenheid='%', rtti='T2')
         for r, bl, g in [(8, 10, 7), (5, 12, 8), (9, 6, 5)]],
    ]
    F['patroon'] = [
        [getal(f'Welk getal komt na {", ".join(map(str, rij))}?', nxt, u)
         for rij, nxt, u in [([5, 9, 13, 17], 21, 'Steeds + 4: 17 + 4 = 21.'), ([3, 6, 12, 24], 48, 'Steeds × 2: 24 × 2 = 48.'), ([50, 44, 38, 32], 26, 'Steeds − 6: 32 − 6 = 26.')]],
        [getal(f'Start met {s}. Zolang de waarde kleiner is dan {g}, tel je er {d} bij. Wat is de uitkomst?', s + d * -(-(g - s) // d),
               f'Tel steeds {d} op tot de waarde {g} of meer is: {s + d * -(-(g - s) // d)}.', fouten=[(s + d * ((g - s) // d), 'Stop pas als de waarde niet meer kleiner is dan de grens.')], rtti='T1')
         for s, g, d in [(2, 15, 4), (5, 20, 3), (1, 12, 5)]],
        [getal(f'A–B is {ab} km, B–D is {bd} km, A–C is {ac} km en C–D is {cd} km. Hoeveel km is de kortste route van A naar D?', min(ab + bd, ac + cd),
               f'A–B–D: {ab + bd} km. A–C–D: {ac + cd} km. De kortste is {min(ab + bd, ac + cd)} km.', eenheid='km', rtti='T2')
         for ab, bd, ac, cd in [(5, 8, 7, 4), (3, 9, 6, 7), (6, 4, 2, 9)]],
    ]
    LD = [('verhouding', 'Je kunt rekenen met een verhoudingstabel en een mengverhouding.', 'verhoudingen', 'Verhoudingen'),
          ('breukvan', 'Je kunt een breuk van een hoeveelheid berekenen en terugrekenen naar het geheel.', 'breuk-van-hoeveelheid', 'Breuk van een hoeveelheid'),
          ('prijs', 'Je kunt rekenen met prijs per kilo, aanbiedingen en snelheid.', 'snelheid-prijs', 'Snelheid en prijs per maat'),
          ('geld', 'Je kunt wisselgeld berekenen en een budget bijhouden.', 'geld-budget', 'Geld en budget'),
          ('plaats', 'Je kunt punten in een assenstelsel aangeven, spiegelen en verschuiven.', 'plaats-symmetrie', 'Plaats, routes en symmetrie'),
          ('tabel', 'Je kunt tabellen aflezen, aanvullen en gegevens vergelijken.', 'tabellen', 'Tabellen'),
          ('patroon', 'Je kunt een patroon voortzetten, een stappenplan volgen en de kortste route vinden.', 'patronen', 'Patronen, algoritmen en netwerken')]
    return dict(id='rekenen-toepassen', titel='Rekenen: toepassen', omschrijving='Verhoudingen, breuk van een hoeveelheid, prijzen en snelheid, geld, plaats en symmetrie, tabellen en patronen.', prefix='rt'), LD, F


def schrijf(meta, LD, F):
    regels = []
    # Nagelopen codes per familie, zie wiskunde/soorten.json en voeg_vragen_toe.py.
    soorten = json.loads((pathlib.Path(__file__).resolve().parents[1] / 'wiskunde/soorten.json').read_text(encoding='utf-8'))
    codes = soorten.get(meta['id'], {})
    for ld, _, _, _ in LD:
        for f, fam in enumerate(F[ld], 1):
            assert len(fam) == 3, (ld, f)
            for v, q in enumerate(fam, 1):
                q = dict(q)
                q['ld'] = ld
                q['id'] = f"{meta['prefix']}-{ld}-{f}" + ('' if v == 1 else f'-{v}')
                q['familie'] = f"{meta['prefix']}-{ld}-{f}"
                q['rtti'] = codes.get(q['familie'], q['rtti'])
                regels.append('  ' + json.dumps(q, ensure_ascii=False))
    # Losse vragen (id bij1, bij2, ...) staan alleen in het bankbestand zelf. Neem ze over.
    doel = UIT / f"{meta['id']}.vragen.js"
    if doel.exists():
        regels += [r.rstrip(',') for r in doel.read_text(encoding='utf-8').split('\n') if r.startswith(" {id:'bij")]
    lds = ',\n'.join(f"  {{id:{json.dumps(i)},t:{json.dumps(t, ensure_ascii=False)},lab:['../rekenen/{lab}.html','Oefen dit in Rekenen, {titel}']}}" for i, t, lab, titel in LD)
    js = f"""/* Vragenbank: {meta['titel']} (bij de rekenlabs "Rekenen, …" en Zo leer je dit).
   Gemaakt met bronnen/toetslab/rekenen/maak.py; pas daar aan en draai het opnieuw.
   Elke familie heeft drie versies met andere getallen. Velden: zie banken/LEESMIJ.txt. */
TOETSLAB.add({{
 id:{json.dumps(meta['id'])},{' soorten:true,' if meta['id'] in soorten else ''} vak:'wiskunde', titel:{json.dumps(meta['titel'])}, jaren:[1,2], niveaus:['vmbo-bk','vmbo-gt','havo'],
 omschrijving:{json.dumps(meta['omschrijving'], ensure_ascii=False)},
 leerdoelen:[
{lds}
 ],
 vragen:[
{(',' + chr(10)).join(regels)}
 ]
}});
"""
    doel.write_text(js, encoding='utf-8')
    print(meta['id'], len(regels), 'vragen')


if __name__ == '__main__':
    for maak in (getallen, toepassen):
        schrijf(*maak())
