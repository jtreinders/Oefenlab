# -*- coding: utf-8 -*-
"""Vragenbank bij het lab Goniometrische functies. Exacte antwoorden met π zijn meerkeuze: een getalveld neemt geen π aan."""
import math
from fractions import Fraction as Fr
from banken import mc, gt, jo
from varianten import nl, r

PI = math.pi
def gf_mc(R, ld, q, goed, fout, uitleg, rtti='T1'):
    opts = [goed] + fout; R.shuffle(opts)
    return mc(ld, q, opts, opts.index(goed), uitleg, rtti)
def pit(x):
    """Een breuk keer π als tekst: Fr(2,3) -> 2π/3."""
    x = Fr(x); t, n = abs(x.numerator), x.denominator
    if t == 0: return '0'
    return ('−' if x < 0 else '') + ('' if t == 1 else str(t)) + 'π' + ('' if n == 1 else f'/{n}')
def ster(k, w): return w if k == 1 else f'{nl(k)} {w}'
def formule(a, b, c, d, fn='sin'):
    bin_ = f'{"" if c == 1 else nl(c)}x' if d == 0 else (f'x − {pit(d)}' if c == 1 else f'{nl(c)}(x − {pit(d)})')
    return f'y = {nl(a)} + {ster(b, fn)}({bin_})'

SIN = {30: '½', 45: '½√2', 60: '½√3'}
def exact(fn, g):
    s = math.sin(math.radians(g)) if fn == 'sin' else math.cos(math.radians(g))
    t = {50: '½', 71: '½√2', 87: '½√3'}[round(abs(s) * 100)]
    return ('−' if s < 0 else '') + t
def is_(exact_, w): return '=' if abs(exact_ - w) < 1e-9 else '≈'
def om(t): return t[1:] if t.startswith('−') else '−' + t

# --- radialen
def gf_rad(R):
    g = R.choice([20, 40, 50, 70, 75, 100, 105, 120, 135, 140, 150, 210, 225, 240, 300, 315, 330]); p = Fr(g, 180)
    return gf_mc(R, 'rad', f'Hoeveel radialen is {g}°?', pit(p), [pit(2 * p), pit(p / 2), pit(Fr(180, g))],
                 f'180° is π radialen. {g} : 180 = {p.numerator}/{p.denominator}, dus {g}° = {pit(p)}.', 'T1')
def gf_graden(R):
    p = Fr(R.choice([1, 2, 3, 4, 5, 7, 11]), R.choice([5, 6, 9, 10, 12]))
    if p.denominator == 1: return None
    g = int(p * 180)
    return gt('rad', f'Hoeveel graden is {pit(p)} radialen?', g, f'π radialen is 180°. Dus {pit(p)} = {p.numerator} × 180 : {p.denominator} = {g}°.', tol=0.5, eenheid='°', rtti='T1',
              fouten=[[2 * g, 'π radialen is een halve cirkel: 180°, niet 360°.']])
def gf_boog(R):
    s = R.choice([3, 4, 5, 6, 8, 10, 12]); h = R.choice([0.5, 1.2, 1.5, 2.5, 0.8, 1.4])
    return gt('rad', f'Een cirkel heeft een straal van {s} cm. Hoe lang is de boog bij een hoek van {nl(h)} radialen?', r(s * h, 2),
              f'Booglengte = hoek × straal = {nl(h)} × {s} = {nl(r(s * h, 2))} cm.', tol=0.05, eenheid='cm', rtti='T2',
              fouten=[[w, m] for w, m in [(r(s * h * PI, 2), 'De hoek is al in radialen. Je hoeft niet met π te vermenigvuldigen.'), (r(s / h, 2), 'Vermenigvuldig de straal met de hoek.')] if abs(w - s * h) > 0.2])

# --- eenheidscirkel
def gf_kwadrant(R):
    p, s, c = R.choice([(Fr(3, 4), '+', '−'), (Fr(5, 6), '+', '−'), (Fr(2, 3), '+', '−'), (Fr(5, 4), '−', '−'), (Fr(7, 6), '−', '−'), (Fr(4, 3), '−', '−'), (Fr(7, 4), '−', '+'), (Fr(11, 6), '−', '+'), (Fr(5, 3), '−', '+')])
    w = {'+': 'positief', '−': 'negatief'}; t = lambda a, b: f'sinus {w[a]}, cosinus {w[b]}'
    return gf_mc(R, 'cirkel', f'Een punt ligt op de eenheidscirkel bij een hoek van {pit(p)}. Welke tekens hebben de sinus en de cosinus?', t(s, c),
                 [t(a, b) for a in '+−' for b in '+−' if (a, b) != (s, c)],
                 f'{pit(p)} is {int(p * 180)}°. Het punt ligt {"boven" if s == "+" else "onder"} de x-as en {"rechts" if c == "+" else "links"} van de y-as. De sinus is de y-coördinaat, de cosinus de x-coördinaat.', 'T1')
def gf_coord(R):
    a, b, c = R.choice([(3, 4, 5), (4, 3, 5), (5, 12, 13), (12, 5, 13), (8, 15, 17), (7, 24, 25)])
    s, k = r(a / c, 3), r(b / c, 3); links = R.random() < .5
    if links: k = -k
    return gt('cirkel', f'Een punt op de eenheidscirkel ligt boven de x-as en {"links" if links else "rechts"} van de y-as. De cosinus van de hoek is {"−" if links else ""}{b}/{c}. Bereken de sinus. Rond af op twee decimalen.', r(a / c, 2),
              f'sin² + cos² = 1. Dus sin² = 1 − {b * b}/{c * c} = {a * a}/{c * c}. Het punt ligt boven de x-as, dus de sinus is {a}/{c} {is_(a / c, r(a / c, 2))} {nl(r(a / c, 2))}.', tol=0.011, rtti='T2',
              fouten=[[-r(a / c, 2), 'Boven de x-as is de sinus positief.']] + ([[r(1 - b / c, 2), 'Trek niet de cosinus van 1 af. Gebruik sin² + cos² = 1.']] if abs(1 - b / c - a / c) > .03 else []))

# --- exacte waarden
def gf_exact(R):
    fn = R.choice(['sin', 'cos']); g = R.choice([120, 135, 150, 210, 225, 240, 300, 315, 330]); p = Fr(g, 180); t = exact(fn, g)
    sch = min(g % 180, 180 - g % 180); ander = exact('cos' if fn == 'sin' else 'sin', g)
    anders = [om(t)] + ([ander, om(ander)] if sch != 45 else ['½' if t[0] != '−' else '−½', '−½√3' if t[0] == '−' else '½√3'])
    return gf_mc(R, 'exact', f'Wat is de exacte waarde van {fn}({pit(p)})?', t, anders,
                 f'{pit(p)} is {g}°. De straal maakt een hoek van {sch}° met de x-as. Het punt ligt {"boven" if g < 180 else "onder"} de x-as en {"rechts" if g > 270 else "links"} van de y-as. Dus {fn}({pit(p)}) = {t}.', 'T1')
def gf_zelfde(R):
    p = R.choice([Fr(1, 5), Fr(1, 7), Fr(2, 5), Fr(1, 8), Fr(3, 8), Fr(2, 7), Fr(1, 9)]); fn = R.choice(['sin', 'cos'])
    goed, f1 = (1 - p, 2 - p) if fn == 'sin' else (2 - p, 1 - p)
    return gf_mc(R, 'exact', f'Welke hoek heeft dezelfde {"sinus" if fn == "sin" else "cosinus"} als {pit(p)}?', pit(goed), [pit(f1), pit(1 + p), pit(p + Fr(1, 2))],
                 'Twee punten met dezelfde sinus liggen even hoog. ' + f'Spiegel in de y-as: π − {pit(p)} = {pit(goed)}.' if fn == 'sin' else f'Twee punten met dezelfde cosinus liggen recht onder elkaar. Spiegel in de x-as: 2π − {pit(p)} = {pit(goed)}.', 'T2')

# --- kenmerken
def gf_kenmerk(R):
    a, b, c = R.randint(1, 6), R.randint(2, 5), R.choice([2, 3, 4]); d = R.choice([Fr(1, 6), Fr(1, 4), Fr(1, 3)])
    if a == b: return None
    f = formule(a, b, c, d); t = lambda x, y, z: f'evenwichtsstand {x}, amplitude {y}, periode {z}'
    P = Fr(2, c)
    return gf_mc(R, 'kenmerk', f'Gegeven is {f}. Welke kenmerken heeft de grafiek?', t(a, b, pit(P)), [t(b, a, pit(P)), t(a, b, pit(Fr(c))), t(a, 2 * b, pit(P))],
                 f'Het losse getal {a} is de evenwichtsstand. Het getal {b} voor de sinus is de amplitude. De periode is 2π : {c} = {pit(P)}.', 'T1')
def gf_max(R):
    a, b, c = R.randint(-4, 8), R.randint(2, 6), R.choice([1, 2, 3, 0.5]); fn = R.choice(['sin', 'cos']); hoog = R.random() < .5
    if a == 0: return None
    w = a + b if hoog else a - b
    arg = 'x' if c == 1 else f'{nl(c)}x'
    return gt('kenmerk', f'Wat is de {"grootste" if hoog else "kleinste"} waarde van y = {nl(a)} + {b} {fn}({arg})?', w,
              f'De {"sinus" if fn == "sin" else "cosinus"} ligt tussen −1 en 1. De {"grootste" if hoog else "kleinste"} waarde is dus {nl(a)} {"+" if hoog else "−"} {b} = {nl(w)}.', tol=0.005, rtti='T1',
              fouten=[[b if hoog else -b, 'Vergeet de evenwichtsstand niet.']] + ([[a - b if hoog else a + b, 'Dat is de andere uiterste waarde.']] if a != (2 * b if hoog else -2 * b) else []))
def gf_tijd(R):
    P = R.choice([4, 5, 8, 10, 12, 20, 24]); c = r(2 * PI / P, 2)
    return gt('kenmerk', f'De hoogte van een boei is h = 3 + 0,5 sin(2π/{P} · t). Hierin is t de tijd in seconden. Hoeveel seconden duurt één hele beweging op en neer?', P,
              f'De periode is 2π : (2π/{P}) = {P} seconden.', tol=0.05, eenheid='s', rtti='T2',
              fouten=[[c, 'Dat is het getal voor t. De periode is 2π gedeeld door dat getal.'], [P / 2, 'Dat is alleen op of alleen neer: een halve periode.']])

# --- formule opstellen
def gf_opstel_ab(R):
    a, b = R.randint(-3, 9), R.randint(2, 7); vraag = R.choice(['a', 'b'])
    return gt('opstel', f'Een sinusgrafiek heeft een hoogste waarde van {nl(a + b)} en een laagste waarde van {nl(a - b)}. De formule is y = a + b sin(c(x − d)) met b positief. Hoe groot is {vraag}?', a if vraag == 'a' else b,
              f'De evenwichtsstand a ligt midden tussen {nl(a + b)} en {nl(a - b)}: {nl(a)}. De amplitude b is de helft van het verschil: {2 * b} : 2 = {b}.', tol=0.005, rtti='T1',
              fouten=[[w, m] for w, m in ([(b, 'Dat is de amplitude. Je zoekt het midden.')] if vraag == 'a' else [(2 * b, 'Dat is het hele verschil. De amplitude is de helft.'), (a, 'Dat is de evenwichtsstand.')]) if abs(w - (a if vraag == 'a' else b)) > .1])
def gf_opstel_formule(R):
    a, b, c = R.randint(1, 5), R.randint(2, 4), R.choice([2, 3, 4]); d = R.choice([Fr(1, 12), Fr(1, 6), Fr(1, 4)])
    P = Fr(2, c); top, dal = d + P / 4, d + P * 3 / 4
    return gf_mc(R, 'opstel', f'Een sinusgrafiek heeft een top in ({pit(top)}, {a + b}). Het eerstvolgende dal is ({pit(dal)}, {nl(a - b)}). Welke formule past?', formule(a, b, c, d),
                 [formule(a, b, c, top), formule(a, 2 * b, c, d), formule(a, b, 2 * c, d)],
                 f'Het midden is {a} en de amplitude is {b}. Van top naar dal is een halve periode: {pit(P / 2)}. De periode is {pit(P)}, dus c = {c}. Het beginpunt ligt een kwart periode voor de top: {pit(top)} − {pit(P / 4)} = {pit(d)}.', 'T2')

# --- vergelijkingen
def gf_verg(R):
    fn = R.choice(['sin', 'cos']); g = R.choice([30, 45, 60]); neg = R.random() < .5
    if fn == 'sin': w = SIN[g]; S = [180 + g, 360 - g] if neg else [g, 180 - g]; F = [[g, 180 - g], [S[0], 540 - S[0] - 180 if neg else 360 - g], [180 + g, 360 - g]]
    else: w = SIN[90 - g]; S = [180 - g, 180 + g] if neg else [g, 360 - g]; F = [[g, 360 - g], [180 - g, 360 - g] if neg else [g, 180 - g], [180 - g, 180 + g]]
    if fn == 'sin' and neg: F[1] = [180 - g, 180 + g]
    if fn == 'cos' and neg: F[1] = [180 + g, 360 - g]
    t = lambda q: f'x = {pit(Fr(q[0], 180))} of x = {pit(Fr(q[1], 180))}'
    k = 2 if w == '½' else 1
    opts = [t(q) for q in F if q != S]; opts.append(t([S[0], S[0] + 180] if S[0] < 180 else [S[0] - 180, S[0]])); opts = list(dict.fromkeys(o for o in opts if o != t(S)))
    if len(opts) < 3: return None
    return gf_mc(R, 'verg', f'Los exact op: {fn} x = {"−" if neg else ""}{w}, met 0 ≤ x ≤ 2π.', t(S), opts[:3],
                 f'Zoek de punten met {"y" if fn == "sin" else "x"}-coördinaat {"−" if neg else ""}{w} op de eenheidscirkel. Dat zijn er twee: {t(S)}.', 'T2')
def gf_tweede(R):
    fn = R.choice(['sin', 'cos']); a = R.choice([0.3, 0.4, 0.5, 0.6, 0.7, 0.9, 1.1, 1.2]); b = r((PI if fn == 'sin' else 2 * PI) - a, 2)
    return gt('verg', f'De vergelijking {fn} x = p heeft tussen 0 en 2π een oplossing x ≈ {nl(a)}. Bereken de andere oplossing. Rond af op twee decimalen.', b,
              (f'Bij de sinus is de andere oplossing π − x = π − {nl(a)} ≈ {nl(b)}.' if fn == 'sin' else f'Bij de cosinus is de andere oplossing 2π − x = 2π − {nl(a)} ≈ {nl(b)}.'), tol=0.015, rtti='T2',
              fouten=[[r((2 * PI if fn == 'sin' else PI) - a, 2), 'Bij de sinus gebruik je π − x, bij de cosinus 2π − x.'], [r(PI + a, 2), 'Dat punt ligt recht tegenover het eerste punt.'], [180 - a if fn == 'sin' else 360 - a, 'Reken in radialen, niet in graden.']])

# --- periode (vwo)
def gf_alle(R):
    c = R.choice([2, 3]); g = R.choice([30, 45, 60]); w = SIN[g]; p, q = Fr(g, 180), Fr(180 - g, 180); P = Fr(2, c)
    t = lambda a, b, s: f'x = {pit(a)} + k · {pit(s)} of x = {pit(b)} + k · {pit(s)}'
    return gf_mc(R, 'periode', f'Wat zijn alle oplossingen van sin({c}x) = {w}? De k is een geheel getal.', t(p / c, q / c, P), [t(p / c, q / c, Fr(2)), t(p, q, P), t(p / c, -p / c, P)],
                 f'{c}x = {pit(p)} + k · 2π of {c}x = {pit(q)} + k · 2π. Deel alles door {c}, ook de 2π.', 'T2')
def gf_aantal(R):
    c = R.choice([2, 3, 4, 5]); fn = R.choice(['sin', 'cos']); w = R.choice(['0,3', '0,6', '−0,4', '−0,7'])
    return gt('periode', f'Hoeveel oplossingen heeft {fn}({c}x) = {w} tussen 0 en 2π?', 2 * c, f'De periode is 2π : {c}. Er passen dus {c} golven tussen 0 en 2π. Elke golf geeft twee oplossingen: {c} × 2 = {2 * c}.', tol=0.005, rtti='T2',
              fouten=[[c, 'Elke golf snijdt de lijn twee keer.']] + ([[2, 'Er passen meer golven tussen 0 en 2π.']] if c != 2 else []))

# --- somformules (vwo)
def gf_som(R):
    fn = R.choice(['sin', 'cos']); plus = R.random() < .5; h = R.choice([Fr(1, 5), Fr(1, 7), Fr(1, 8), Fr(1, 9)]); H = pit(h)
    s, m = ('+', '−') if plus else ('−', '+')
    if fn == 'sin': goed, fout = f'sin x cos {H} {s} cos x sin {H}', [f'sin x cos {H} {m} cos x sin {H}', f'cos x cos {H} {m} sin x sin {H}', f'sin x {s} sin {H}']
    else: goed, fout = f'cos x cos {H} {m} sin x sin {H}', [f'cos x cos {H} {s} sin x sin {H}', f'sin x cos {H} {s} cos x sin {H}', f'cos x {s} cos {H}']
    return gf_mc(R, 'som', f'Welke uitdrukking is gelijk aan {fn}(x {s} {H})?', goed, fout,
                 ('Bij de sinus krijg je gemengde producten en het teken blijft gelijk.' if fn == 'sin' else 'Bij de cosinus krijg je cos · cos en sin · sin en het teken draait om.') + f' Dus {goed}.', 'T1')
def gf_dubbel(R):
    s, k = R.choice([(0.6, 0.8), (0.8, 0.6), (0.28, 0.96), (0.96, 0.28)]); fn = R.choice(['sin', 'cos'])
    w = r(2 * s * k, 4) if fn == 'sin' else r(k * k - s * s, 4)
    f = [(2 * s, 'sin 2α is niet 2 sin α.'), (s * k, 'Je bent de 2 vergeten.')] if fn == 'sin' else [(2 * k, 'cos 2α is niet 2 cos α.'), (-w, 'Het is cos² − sin², niet andersom.'), (1, 'cos² + sin² is altijd 1. Je moet aftrekken.')]
    return gt('som', f'Voor een scherpe hoek α geldt sin α = {nl(s, 2)} en cos α = {nl(k, 2)}. Bereken {fn} 2α. Rond af op twee decimalen.', r(w, 2),
              (f'sin 2α = 2 sin α cos α = 2 × {nl(s, 2)} × {nl(k, 2)} {is_(2 * s * k, r(w, 2))} {nl(r(w, 2))}.' if fn == 'sin' else f'cos 2α = cos²α − sin²α = {nl(k * k, 4)} − {nl(s * s, 4)} {is_(k * k - s * s, r(w, 2))} {nl(r(w, 2))}.'), tol=0.011, rtti='T2',
              fouten=[[r(x, 2), m] for x, m in f if abs(x - w) > .05])

# --- trillingen (vwo)
def gf_ampl(R):
    p, q, A = R.choice([(3, 4, 5), (4, 3, 5), (6, 8, 10), (8, 6, 10), (5, 12, 13), (12, 5, 13), (8, 15, 17), (9, 12, 15)])
    return gt('tril', f'De trilling u = {p} sin t + {q} cos t is samen één trilling A sin(t + φ). Hoe groot is de amplitude A?', A, f'A = √({p}² + {q}²) = √{A * A} = {A}.', tol=0.005, rtti='T1',
              fouten=[[p + q, 'De toppen vallen niet samen. Je mag de amplitudes niet optellen.'], [A * A, 'Neem nog de wortel.']])
def gf_fase(R):
    p, q = R.choice([(1, 2), (2, 1), (3, 4), (4, 3), (2, 3), (3, 2), (5, 2), (2, 5)]); f = r(math.atan2(q, p), 2)
    return gt('tril', f'Schrijf u = {ster(p, 'sin t')} + {ster(q, 'cos t')} als A sin(t + φ), met A positief. Hoe groot is φ in radialen? Kies φ tussen 0 en ½π. Rond af op twee decimalen.', f,
              f'A cos φ = {p} en A sin φ = {q}. Dus tan φ = {q}/{p} en φ ≈ {nl(f)}.', tol=0.015, rtti='T2',
              fouten=[[r(math.atan2(p, q), 2), f'Andersom: tan φ = {q}/{p}.'], [r(math.degrees(math.atan2(q, p)), 2), 'Zet je rekenmachine op radialen.']])

BANK = dict(
    bid='goniometrische-functies', titel='Goniometrische functies', pad='../wiskunde/goniometrische-functies.html', naam='Goniometrische functies', oefen='?tab=oefen',
    jaren=[4, 5, 6], niveaus=['havo', 'vwo'], doelgroep='havo en vwo bovenbouw',
    oms='Radialen, eenheidscirkel, exacte waarden, sinusgrafieken, formules opstellen en vergelijkingen. Voor vwo ook somformules en trillingen optellen.',
    lds=[('rad', 'Je kunt graden en radialen omrekenen en een booglengte berekenen.'),
         ('cirkel', 'Je kunt sinus en cosinus aflezen als coördinaten op de eenheidscirkel.'),
         ('exact', 'Je kent de exacte waarden van sinus en cosinus en gebruikt de symmetrie van de cirkel.'),
         ('kenmerk', 'Je kunt evenwichtsstand, amplitude en periode uit een formule halen.'),
         ('opstel', 'Je kunt een formule opstellen bij een sinusgrafiek.'),
         ('verg', 'Je kunt vergelijkingen met sinus en cosinus oplossen op een interval.'),
         ('periode', 'Vwo: je kunt alle oplossingen met een periode geven.'),
         ('som', 'Vwo: je kunt de som- en verdubbelingsformules gebruiken.'),
         ('tril', 'Vwo: je kunt twee trillingen met dezelfde periode optellen.')],
    fams=[gf_rad, gf_graden, gf_boog, gf_kwadrant, gf_coord, gf_exact, gf_zelfde, gf_kenmerk, gf_max, gf_tijd, gf_opstel_ab, gf_opstel_formule, gf_verg, gf_tweede, gf_alle, gf_aantal, gf_som, gf_dubbel, gf_ampl, gf_fase])
