"""Toetsbank Optimaliseren met voorwaarden: families zoals in extra_banken.py. De hoofdbank neemt BANK op in EXTRA.
Los controleren: python3 bronnen/toetslab/wiskunde/bank_optimaliseren_voorwaarden.py"""
import math
from banken import mc, gt, jo
from varianten import nl

def term(k, v): return ('' if abs(k) == 1 else nl(abs(k))) + v
def lin(a, b): return ('−' if a < 0 else '') + term(a, 'x') + (' − ' if b < 0 else ' + ') + term(b, 'y')
def hk(n): return f'({nl(n)})' if n < 0 else nl(n)
def veel(*k):
    s = ''
    for i, c in enumerate(k):
        g = len(k) - 1 - i
        if not c: continue
        t = term(c, ['', 'x', 'x²', 'x³'][g]) if g else nl(abs(c))
        s += (f' {"−" if c < 0 else "+"} {t}' if s else ('−' if c < 0 else '') + t)
    return s
def fout(a, lijst):
    """Meldingen zonder het goede antwoord en zonder dubbele waarden."""
    uit, gezien = [], {a}
    for w, t in lijst:
        if w is not None and w not in gezien: gezien.add(w); uit.append([w, t])
    return uit or None
def zoek(R, maak, goed):
    while True:
        v = maak(R)
        if goed(*v): return v
def twee(R, lo, hi): return zoek(R, lambda R: (R.randint(lo, hi), R.randint(lo, hi)), lambda a, b: a != b)

# ---------------- voorwaarden ----------------
def vw_hoog(R):
    a, b = twee(R, 2, 9); c = (a + b) * R.randint(3, 6)
    return mc('voorwaarden', f'Een trui kost {a} bollen wol, een sjaal {b}. Je hebt {c} bollen en breit x truien en y sjaals. Welke voorwaarde hoort erbij?', [f'{lin(a, b)} ≤ {c}', f'{lin(a, b)} ≥ {c}', f'{lin(b, a)} ≤ {c}'], 0, f'x truien kosten {term(a, "x")} bollen, y sjaals {term(b, "y")}. Samen hoogstens {c}.', 'T1')
def vw_laag(R):
    a, b = twee(R, 3, 9); c = (a + b) * R.randint(3, 6)
    return mc('voorwaarden', f'Een kaart levert {a} euro op, een poster {b} euro. Een klas verkoopt x kaarten en y posters en wil minstens {c} euro ophalen. Welke voorwaarde hoort erbij?', [f'{lin(a, b)} ≥ {c}', f'{lin(a, b)} ≤ {c}', f'x + y ≥ {c}'], 0, f'Minstens betekent ≥. De opbrengst is {lin(a, b)}.', 'T1')
def vw_keer(R):
    k = R.randint(2, 6); a, b = R.choice([('katten', 'honden'), ('jongens', 'meisjes'), ('appels', 'peren')])
    return mc('voorwaarden', f'Er zijn x {a} en y {b}. Er zijn minstens {k} keer zoveel {b} als {a}. Welke voorwaarde klopt?', [f'y ≥ {k}x', f'x ≥ {k}y', f'y ≥ x + {k}'], 0, f'Bij x = 1 is y minstens {k}. Dus y ≥ {k}x.', 'R')
def vw_nul(R):
    a, b = twee(R, 2, 7); c = a * b * R.randint(1, 3)
    return jo('voorwaarden', f'Een bakker maakt x taarten en y cakes. Er geldt {lin(a, b)} ≤ {c}. Juist of onjuist?', [['x ≥ 0 en y ≥ 0 horen ook bij de voorwaarden.', True], ['x = 0 is verboden.', False], [f'x = {c // a}, y = 0 mag.', True]], f'Aantallen zijn niet negatief, maar 0 mag. {a} · {c // a} = {c} is precies de grens, en die hoort erbij.')

# ---------------- gebied ----------------
def ge_kant(R):
    a, b, c, p, q = zoek(R, lambda R: (R.randint(1, 5), R.randint(1, 5), R.randint(8, 25), R.randint(1, 6), R.randint(1, 6)), lambda a, b, c, p, q: abs(a * p + b * q - c) > 1 and a != b)
    w = a * p + b * q
    return mc('gebied', f'Ligt het punt ({p}, {q}) in het gebied {lin(a, b)} ≤ {c}?', ['ja', 'nee'], 0 if w <= c else 1, f'Invullen geeft {w}. {w} is {"kleiner" if w < c else "groter"} dan {c}.', 'T1')
def snijding(R):
    return zoek(R, lambda R: (R.randint(1, 5), R.randint(1, 5), R.randint(1, 5), R.randint(1, 5), R.randint(1, 8), R.randint(1, 8)), lambda a, b, d, e, x, y: a * e != b * d and x != y and math.gcd(a, b) == 1 and math.gcd(d, e) == 1)
def ge_hoek(R):
    a, b, d, e, x, y = snijding(R)
    return gt('gebied', f'Een hoekpunt is het snijpunt van {lin(a, b)} = {a*x+b*y} en {lin(d, e)} = {d*x+e*y}. Bereken de x-coördinaat.', x, f'Het snijpunt is ({x}, {y}). Controle: {a} · {x} + {b} · {y} = {a*x+b*y} en {d} · {x} + {e} · {y} = {d*x+e*y}.', tol=0.001, fouten=fout(x, [(y, 'Dat is de y-coördinaat.')]))
def ge_as(R):
    p, q = twee(R, 2, 12); m = math.gcd(p, q); a, b, c = q // m, p // m, p * q // m
    return gt('gebied', f'De grens is {lin(a, b)} = {c}. Waar snijdt hij de y-as? Geef de y-coördinaat.', q, f'Neem x = 0: {term(b, "y")} = {c}, dus y = {q}.', tol=0.001, fouten=fout(q, [(p, 'Dat is het snijpunt met de x-as.'), (c, f'Deel nog door {b}.')]))
def ge_leeg(R):
    s = R.randint(3, 8); t = s + R.randint(1, 5)
    return mc('gebied', f'De voorwaarden zijn x + y ≤ {s}, x + y ≥ {t}, x ≥ 0 en y ≥ 0. Hoe ziet het gebied eruit?', ['Het is leeg.', 'Het is een driehoek.', 'Het loopt naar rechtsboven door.'], 0, f'Een som kan niet tegelijk hoogstens {s} en minstens {t} zijn.', 'I')

# ---------------- lineair programmeren ----------------
def lp(R, ge=False):
    def goed(a, b, d, e, s, t):
        if a * e <= b * d or math.gcd(a, b) > 1 or math.gcd(d, e) > 1: return False
        c, f = a * s + b * t, d * s + e * t
        return (f % d == 0 and c % b == 0) if ge else (c % a == 0 and f % e == 0)
    a, b, d, e, s, t = zoek(R, lambda R: tuple(R.randint(1, 4) for _ in range(4)) + (R.randint(1, 7), R.randint(1, 7)), goed)
    c, f = a * s + b * t, d * s + e * t
    A, C = ((0, c // b), (f // d, 0)) if ge else ((0, f // e), (c // a, 0))
    P = [A, (s, t), C]
    while True:
        z = twee(R, 1, 9); w = [z[0] * x + z[1] * y for x, y in P]
        if len(set(w)) == 3: return (a, b, c), (d, e, f), P, z, w
def lp_max(R):
    _, _, P, z, w = lp(R); m = max(w)
    return gt('lp', f'Een gebied heeft de hoekpunten (0, 0), {P[0]}, {P[1]} en {P[2]}. Wat is de grootste waarde van Z = {lin(*z)}?', m, f'Z in de hoekpunten: 0, {w[0]}, {w[1]} en {w[2]}. De grootste is {m}.', tol=0.001, fouten=fout(m, [(x, 'Dat is Z in een ander hoekpunt. Er is een grotere.') for x in w]))
def lp_min(R):
    k, l, P, z, w = lp(R, True); m = min(w)
    return gt('lp', f'Er geldt {lin(*k[:2])} ≥ {k[2]}, {lin(*l[:2])} ≥ {l[2]}, x ≥ 0 en y ≥ 0. De hoekpunten zijn {P[0]}, {P[1]} en {P[2]}. Wat is de kleinste waarde van Z = {lin(*z)}?', m, f'Z in de hoekpunten: {w[0]}, {w[1]} en {w[2]}. De kleinste is {m}.', tol=0.001, fouten=fout(m, [(0, '(0, 0) ligt niet in het gebied.')] + [(x, 'Dat is Z in een ander hoekpunt. Er is een kleinere.') for x in w]))
def lp_waar(R):
    k, l, P, z, w = lp(R); i = w.index(max(w))
    return mc('lp', f'Er geldt {lin(*k[:2])} ≤ {k[2]}, {lin(*l[:2])} ≤ {l[2]}, x ≥ 0 en y ≥ 0. In welk punt is Z = {lin(*z)} het grootst?', [str(p) for p in P], i, f'Z is daar {w[0]}, {w[1]} en {w[2]}. Het grootst in {P[i]}.', 'T2')
def lp_b(R):
    k, l, P, z, w = lp(R); s = z[0] * P[1][0] + z[1] * P[1][1]
    return gt('lp', f'Bereken Z = {lin(*z)} in het snijpunt van {lin(*k[:2])} = {k[2]} en {lin(*l[:2])} = {l[2]}.', s, f'Het snijpunt is {P[1]}. Z = {z[0]} · {P[1][0]} + {z[1]} · {P[1][1]} = {s}.', tol=0.001, rtti='T2', fouten=fout(s, [(z[0] * P[1][1] + z[1] * P[1][0], 'Je hebt x en y omgewisseld.')]))

# ---------------- isolijnen ----------------
def is_rc(R):
    b = R.choice([2, 4, 5]); a = zoek(R, lambda R: (R.randint(1, 9),), lambda a: a != b)[0]
    return gt('isolijn', f'Wat is de richtingscoëfficiënt van de isolijnen van Z = {lin(a, b)}? Schrijf een decimaal getal.', -a / b, f'y = {nl(-a / b)}x + Z : {b}.', tol=0.001, fouten=fout(-a / b, [(a / b, 'De lijn daalt. Er hoort een minteken bij.'), (-b / a, 'Deel het getal voor de x door het getal voor de y.')]))
def is_zijde(R):
    p, q = zoek(R, lambda R: (R.randint(1, 6), R.randint(2, 6)), lambda p, q: math.gcd(p, q) == 1); k = R.randint(2, 5)
    return gt('isolijn', f'Een zijde van het gebied ligt op {lin(p, q)} = {p*q*2}. Z = ax + {q*k}y is overal op die zijde even groot. Bereken a.', p * k, f'{q} · {k} = {q*k}, dus a = {p} · {k} = {p*k}. De isolijn is dan evenwijdig met de zijde.', tol=0.001, rtti='T2', fouten=fout(p * k, [(p, 'Dan is de lijn niet evenwijdig.'), (p + q * k - q, 'Vermenigvuldig allebei met hetzelfde getal.')]))
def is_geheel(R):
    a, b = twee(R, 3, 8); n = R.randint(2, 5); r = R.randint(1, a - 1)
    c = a * n + r
    return gt('isolijn', f'x is een geheel getal en {a}x ≤ {c}. Wat is de grootste waarde van Z = {b}x?', b * n, f'x is hoogstens {n}, want {a} · {n + 1} = {a*(n+1)} is te veel. Z = {b} · {n} = {b*n}.', tol=0.001, rtti='T2', fouten=fout(b * n, [(b * (n + 1), f'Dan is {a}x groter dan {c}.')]))
def is_soort(R):
    a, b = twee(R, 1, 5); c = R.randint(6, 20); d, e = twee(R, 1, 6)
    return mc('isolijn', f'Er geldt {lin(a, b)} ≥ {c}, x ≥ 0 en y ≥ 0. Wat weet je van de grootste waarde van Z = {lin(d, e)}?', ['Die is er niet: Z kan steeds groter worden.', 'Die ligt in een hoekpunt.', 'Die is 0, in (0, 0).'], 0, 'Het gebied loopt naar rechtsboven door. Je mag x en y zo groot maken als je wilt.', 'I')

# ---------------- klassieke ongelijkheden ----------------
def kl_som(R):
    z = R.randint(4, 25)
    return gt('ongelijk', f'Een rechthoek heeft een omtrek van {4*z} cm. Wat is de grootste oppervlakte in cm²?', z * z, f'Lengte en breedte zijn samen {2*z}. Het beste is een vierkant: {z} · {z} = {nl(z*z)}.', tol=0.001, fouten=fout(z * z, [(4 * z * z, 'Eén zijde is een kwart van de omtrek.'), (z * z - 1, 'Neem de zijden precies gelijk.')]))
def kl_product(R):
    z = R.randint(3, 15)
    return gt('ongelijk', f'x en y zijn positief en x · y = {z*z}. Wat is de kleinste waarde van x + y?', 2 * z, f'(x + y) : 2 ≥ √{z*z} = {z}, dus x + y ≥ {2*z}. Gelijk bij x = y = {z}.', tol=0.001, fouten=fout(2 * z, [(z, 'Dat is x. Tel y er nog bij op.'), (z * z + 1, f'1 en {z*z} geven juist een grote som.')]))
def kl_functie(R):
    a, x = R.randint(1, 5), R.randint(2, 7); b = a * x * x
    return gt('ongelijk', f'Voor x > 0: wat is de kleinste waarde van {term(a, "x")} + {b}/x?', 2 * a * x, f'Het product van de termen is {a*b}. De som is minstens 2√{a*b} = {2*a*x}, bij x = {x}.', tol=0.001, rtti='T2', fouten=fout(2 * a * x, [(x, 'Dat is de x-waarde. Vul hem nog in.'), (a * x, 'Dat is één term. Tel ze allebei op.')]))
def kl_cauchy(R):
    a, b, h = R.choice([(3, 4, 5), (6, 8, 10), (5, 12, 13), (8, 15, 17)]); r = R.randint(2, 7)
    return gt('ongelijk', f'x² + y² = {r*r}. Wat is de grootste waarde van {lin(a, b)}?', h * r, f'({lin(a, b)})² ≤ ({a*a} + {b*b}) · {r*r} = {h*h*r*r}. De wortel is {h*r}.', tol=0.001, rtti='T2', fouten=fout(h * r, [((a + b) * r, f'x en y kunnen niet allebei {r} zijn.'), (h * h * r * r, 'Neem nog de wortel.')]))
def kl_driehoek(R):
    a = R.randint(3, 9); b = a + R.randint(2, 7)
    return mc('ongelijk', f'Twee zijden van een driehoek zijn {a} en {b}. Welke lengte kan de derde zijde hebben?', [str(b), str(b - a), str(a + b)], 0, f'De derde zijde ligt tussen {b-a} en {a+b}. Bij {b-a} en {a+b} zelf ligt alles plat.', 'T1')

# ---------------- discriminant ----------------
def di_raak(R):
    h = R.choice([-3, -2, -1, 1, 2, 3]); m = R.choice([-4, -2, -1, 1, 2, 3]); b = m + 2 * h; c = R.randint(-3, 8); k = c - h * h
    return gt('discriminant', f'Voor welke k raakt de lijn y = {veel(m, 0)} + k de parabool y = {veel(1, b, c)}?', k, f'Gelijkstellen: {veel(1, 2*h, 0)} + ({nl(c)} − k) = 0. D = {4*h*h} − 4({nl(c)} − k) = 0 geeft k = {nl(k)}.', tol=0.001, rtti='T2', fouten=fout(k, [(c + h * h, 'Let op het teken bij het uitwerken van D.'), (c - 4 * h * h, 'Deel ook door 4.')]))
def di_param(R):
    q = R.randint(1, 9); a = R.choice([1, 1, 4])
    w = 2 * q * (2 if a == 4 else 1)
    return gt('discriminant', f'Voor welke positieve p heeft {term(a, "x²")} + px + {q*q} = 0 precies één oplossing?', w, f'D = p² − {4*a*q*q} = 0, dus p = {w}.', tol=0.001, fouten=fout(w, [(4 * a * q * q, 'Neem nog de wortel.'), (w / 2, 'Vergeet de 4 in 4ac niet.')]))
def di_altijd(R):
    q = R.randint(2, 9); w = 2 * q
    return mc('discriminant', f'Voor welke p is x² + px + {q*q} groter dan 0 voor elke x?', [f'−{w} < p < {w}', f'p < −{w} of p > {w}', f'−{w} ≤ p ≤ {w}'], 0, f'D < 0: p² < {4*q*q}. Bij p = {w} is de uitkomst een keer 0. Dat mag niet.', 'T2')
def di_bereik(R):
    c, h = R.randint(1, 3), R.randint(1, 5); a = 2 * c * h
    return gt('discriminant', f'Wat is de grootste waarde van y = {a}x / (x² + {c*c})?', h, f'yx² − {a}x + {"" if c == 1 else c*c}y = 0 heeft een oplossing als {a*a} − {4*c*c}y² ≥ 0. Dus y² ≤ {h*h} en y is hoogstens {h}.', tol=0.001, rtti='I', fouten=fout(h, [(h * h, 'Neem nog de wortel.'), (a, f'Bij x = 1 is de noemer groter dan 1.')]))

# ---------------- derdegraads ----------------
def dd_D(R):
    p, q = zoek(R, lambda R: (R.randint(-6, 4), R.randint(-5, 5)), lambda p, q: p and q); D = -4 * p**3 - 27 * q * q
    return gt('derde', f'Bereken D = −4p³ − 27q² voor {veel(1, 0, p, q)} = 0.', D, f'p = {nl(p)} en q = {nl(q)}. D = {nl(-4*p**3)} − {27*q*q} = {nl(D)}.', tol=0.001, fouten=fout(D, [(4 * p**3 - 27 * q * q, 'Let op het teken van −4p³.'), (-4 * p**3 + 27 * q * q, 'Trek 27q² af.'), (-4 * q**3 - 27 * p * p, 'Je hebt p en q omgewisseld.')]))
def dd_aantal(R):
    D, p, q = 0, 0, 0
    s = R.randint(0, 2)
    if s == 1: k = R.choice([1, 2, -1, -2]); p, q = -3 * k * k, 2 * k**3
    else: p, q = zoek(R, lambda R: (R.randint(-7, 4), R.randint(-6, 6)), lambda p, q: p and (-4 * p**3 - 27 * q * q > 0 if s == 0 else -4 * p**3 - 27 * q * q < 0))
    D = -4 * p**3 - 27 * q * q
    return mc('derde', f'Hoeveel verschillende reële oplossingen heeft {veel(1, 0, p, q)} = 0?', ['drie', 'twee', 'één'], s, f'D = {nl(D)}. ' + ['Groter dan 0: drie oplossingen.', 'Precies 0 en p is niet 0: er zijn er twee, waarvan één dubbel telt.', 'Kleiner dan 0: één oplossing.'][s], 'T2')
def dd_grens(R):
    k = R.randint(1, 5); p, q = -3 * k * k, 2 * k**3
    return gt('derde', f'Voor welke positieve q heeft x³ − {3*k*k}x + q = 0 precies twee verschillende oplossingen?', q, f'D = 0: 27q² = {nl(-4*p**3)}, dus q² = {nl(q*q)} en q = {q}.', tol=0.001, rtti='T2', fouten=fout(q, [(q * q, 'Neem nog de wortel.'), (k, 'Dat is de dubbele oplossing, niet q.')]))
def dd_derde(R):
    r, s = zoek(R, lambda R: (R.randint(-6, 6), R.randint(-6, 6)), lambda r, s: r and s and r < s and r + s)
    return gt('derde', f'Twee oplossingen van een vergelijking x³ + px + q = 0 zijn {nl(r)} en {nl(s)}. Wat is de derde?', -(r + s), f'Er is geen term met x², dus de drie oplossingen zijn samen 0. {nl(r)} + {hk(s)} + {hk(-(r+s))} = 0.', tol=0.001, fouten=fout(-(r + s), [(r + s, 'De som moet 0 worden. Wissel het teken.')]))
def dd_jo(R):
    a = R.randint(1, 9)
    return jo('derde', 'Juist of onjuist? Het gaat om x³ + px + q = 0 met reële p en q.', [['Er is altijd minstens één reële oplossing.', True], [f'Bij p = {a} zijn er drie reële oplossingen.', False], ['Bij D = 0 zijn er altijd precies twee verschillende oplossingen.', False]], f'De grafiek snijdt altijd de x-as. Bij p = {a} is D negatief: één oplossing. En x³ = 0 heeft D = 0, maar slechts één oplossing.')

BANK = dict(
    bid='optimaliseren-voorwaarden', titel='Optimaliseren met voorwaarden', pad='../wiskunde/optimaliseren-voorwaarden.html', naam='Optimaliseren met voorwaarden', oefen='?tab=oefen',
    jaren=[5, 6], niveaus=['vwo'], doelgroep='verdieping vwo en hoger onderwijs',
    oms='Voorwaarden opstellen, toegestaan gebied, lineair programmeren, isolijnen, klassieke ongelijkheden en de discriminant als hulpmiddel.',
    lds=[('voorwaarden', 'Je kunt bij een verhaal voorwaarden opstellen, ook x ≥ 0 en y ≥ 0.'),
         ('gebied', 'Je kunt het toegestane gebied tekenen en de hoekpunten berekenen.'),
         ('lp', 'Je kunt met de hoekpunten de grootste en de kleinste waarde van een lineaire formule vinden.'),
         ('isolijn', 'Je kunt met isolijnen zien welk punt het beste is, ook bij gehele getallen en bijzondere gebieden.'),
         ('ongelijk', 'Je kunt ongelijkheden gebruiken om een grootste of kleinste waarde te vinden (gemiddelden, Cauchy-Schwarz, driehoek).'),
         ('discriminant', 'Je kunt met de discriminant een parameter of een bereik bepalen.'),
         ('derde', 'Je kunt met D = −4p³ − 27q² bepalen hoeveel reële oplossingen x³ + px + q = 0 heeft.')],
    fams=[vw_hoog, vw_laag, vw_keer, vw_nul, ge_kant, ge_hoek, ge_as, ge_leeg, lp_max, lp_min, lp_waar, lp_b, is_rc, is_zijde, is_geheel, is_soort,
          kl_som, kl_product, kl_functie, kl_cauchy, kl_driehoek, di_raak, di_param, di_altijd, di_bereik, dd_D, dd_aantal, dd_grens, dd_derde, dd_jo])

if __name__ == '__main__':
    import random
    from varianten import controleer
    R = random.Random(1); ld = {i for i, _ in BANK['lds']}
    for f in BANK['fams']:
        vs = [controleer(f(R), f.__name__) for _ in range(400)]; ok = [v for v in vs if v]
        n = len({v['q'] + str(v.get('opts')) + str(v.get('rij')) for v in ok}); assert n >= 4 and len(ok) == 400, (f.__name__, n, len(ok))
        for v in ok:
            assert v['ld'] in ld
            for w, _ in v.get('fouten') or []: assert abs(w - v['a']) > .01
    print(f"{BANK['bid']}: {len(BANK['fams'])} families, elk 400 versies in orde.")
