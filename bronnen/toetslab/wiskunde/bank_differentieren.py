"""Bank bij het lab Differentiëren. Elke familie is een generator; zie extra_banken.py."""
import math
from banken import mc, gt, jo
from varianten import nl, nd, ca, r, sg

SUP = str.maketrans('0123456789−', '⁰¹²³⁴⁵⁶⁷⁸⁹⁻')
def sup(n): return '' if n == 1 else nl(n).translate(SUP)
def P(*t):
    """Veelterm uit (coëfficiënt, exponent): P((3, 2), (-4, 1)) is 3x² − 4x."""
    s = ''
    for k, n in t:
        if k: s += sg(k, f'x{sup(n)}' if n else '', not s)
    return s or '0'
def W(x, *t): return sum(k * x**n for k, n in t)
def D(*t): return [(k * n, n - 1) for k, n in t if n]
def hj(x): return f'({nl(x)})' if x < 0 else nl(x)
def dmc(R, ld, q, goed, fout, uitleg, rtti='T1'):
    opts = [goed] + [f for i, f in enumerate(fout) if f != goed and f not in fout[:i]]; R.shuffle(opts)
    return mc(ld, q, opts, opts.index(goed), uitleg, rtti)
def net(f):
    """Trekt opnieuw zolang er een coëfficiënt op 1 eindigt (11x, 21x²): de tekstcontrole ziet dat als 1x."""
    def g(R):
        while True:
            v = f(R)
            if not any('1x' in t for t in [v['q'], v['uitleg']] + (v.get('opts') or [])): return v
    g.__name__ = f.__name__; return g

# ---- gemiddelde helling en helling in een punt
@net
def di_gem(R):
    while True:
        t = [(R.choice([1, 2, -1, 3]), 2), (R.randint(-4, 4), 1), (R.randint(1, 6), 0)]; p = R.randint(-2, 2); q = p + R.randint(2, 4); a, b = W(p, *t), W(q, *t)
        if a != b: break
    return gt('gem', f'f(x) = {P(*t)}. Bereken de gemiddelde helling op [{nl(p)}, {nl(q)}].', (b-a)/(q-p), f'f({nl(p)}) = {nl(a)} en f({nl(q)}) = {nl(b)}. ({nl(b)} − {hj(a)}) : ({nl(q)} − {hj(p)}) = {nl((b-a)/(q-p))}.', tol=.02,
              fouten=[[b-a, 'Dat is alleen Δy. Deel nog door Δx.'], [-(b-a)/(q-p), 'Let op het teken: trek bij y en bij x in dezelfde volgorde af.']])
def di_snelheid(R):
    a = R.choice([.5, 1.5, 2, 2.5, 3]); p, q = R.choice([(0, 4), (1, 3), (2, 4), (2, 6), (1, 5)]); v = a*(p+q)
    return gt('gem', f'Een fietser trekt op. De afstand is s(t) = {nl(a)}t², met s in meter en t in seconde. Bereken de gemiddelde snelheid tussen t = {p} en t = {q}.', v, f'({nl(a*q*q)} − {nl(a*p*p)}) : ({q} − {p}) = {nl(v)} m/s.', tol=.02, eenheid='m/s', rtti='T2',
              fouten=[[a*q*q-a*p*p, 'Dat is de afstand. Deel nog door de tijd.'], [2*a*q, 'Dat is de snelheid op het laatste moment. Je zoekt het gemiddelde.']])
def di_limiet(R):
    p = R.randint(2, 6); a = R.choice([1, 2, 3])
    g = f'{nl(2*a*p)} + {"" if a == 1 else a}h'
    return gt('gem', f'Voor f geldt: de gemiddelde helling op [{p}; {p} + h] is {g}. Wat is f′({p})?', 2*a*p, f'Laat h naar 0 gaan. Dan blijft {nl(2*a*p)} over.', tol=.005, rtti='R', fouten=[[2*a*p+a, 'Je hebt h = 1 ingevuld. Laat h naar 0 gaan.']])

# ---- hellinggrafiek
def di_helgraf(R):
    s, fout = R.choice([('stijgt', 'onder'), ('daalt', 'boven')]); goed = 'boven' if s == 'stijgt' else 'onder'
    a = R.randint(-3, 3); b = a + R.randint(2, 4)
    return dmc(R, 'grafiek', f'De grafiek van f {s} tussen x = {nl(a)} en x = {nl(b)}. Wat weet je daar van de hellinggrafiek?', f'Die ligt {goed} de x-as.', [f'Die ligt {fout} de x-as.', f'Die {s} ook.', 'Die valt samen met de x-as.'],
               f'Als f {s}, is de helling {"positief" if s == "stijgt" else "negatief"}. De hellinggrafiek ligt daar {goed} de x-as.', 'R')
def di_heltop(R):
    p = R.randint(-5, 6); w = R.choice(['maximum', 'minimum'])
    a, b = ('+', '−') if w == 'maximum' else ('−', '+')
    return dmc(R, 'grafiek', f'De grafiek van f heeft een {w} bij x = {nl(p)}. Er is daar een horizontale raaklijn. Wat doet de hellinggrafiek bij x = {nl(p)}?', f'Die gaat door de x-as, van {a} naar {b}.', [f'Die gaat door de x-as, van {b} naar {a}.', f'Die heeft daar ook een {w}.', 'Die heeft daar een verticale asymptoot.'],
               f'Bij een {w} is de helling 0. Links ervan {"stijgt" if a == "+" else "daalt"} f en rechts ervan {"daalt" if a == "+" else "stijgt"} f.', 'R')

# ---- machtsregel
@net
def di_macht(R):
    n = R.choice([3, 4, 5]); t = [(R.choice([2, 3, 4, -2]), n), (R.choice([-5, -4, -3, 2, 3, 4]), 2), (R.randint(2, 9), 0)]; a, b, c = t[0][0], t[1][0], t[2][0]
    return dmc(R, 'macht', f'Wat is de afgeleide van f(x) = {P(*t)}?', 'f′(x) = ' + P(*D(*t)), ['f′(x) = ' + P(*D(*t), (c, 0)), 'f′(x) = ' + P((a*n, n), (b*2, 2)), 'f′(x) = ' + P((a, n-1), (b, 1))], f'Zet de exponent ervoor en maak hem 1 lager. De {c} valt weg: f′(x) = {P(*D(*t))}.')
@net
def di_machtw(R):
    t = [(R.choice([1, 2, -1]), 3), (R.choice([-4, -3, -2, 2, 3]), 2), (R.randint(1, 7), 1)]; p = R.choice([-2, -1, 2, 3]); d = D(*t); w = W(p, *d)
    return gt('macht', f'f(x) = {P(*t)}. Bereken f′({nl(p)}).', w, f'f′(x) = {P(*d)}, dus f′({nl(p)}) = {nl(w)}.', tol=.005, fouten=[[W(p, *t), f'Dat is f({nl(p)}). Vul in de afgeleide in.']])
def di_wortel(R):
    k, p = R.choice([(2, 4), (4, 4), (6, 9), (8, 4), (12, 9), (10, 25), (6, 4), (3, 9), (8, 16)]); w = k/(2*math.sqrt(p))
    return gt('macht', f'f(x) = {k}√x. Bereken f′({p}). Rond zo nodig af op twee decimalen.', w, f'De afgeleide van √x is 1/(2√x). f′({p}) = {k} : (2 · {nl(math.sqrt(p))}) {ca(w, 2)}.', tol=.006, rtti='T2', fouten=[[k*math.sqrt(p), f'Dat is f({p}). Bepaal eerst de afgeleide.'], [k/math.sqrt(p), 'Je vergat de factor ½.']])
def di_breuk(R):
    k = R.choice([2, 3, 4, 5, 6]); n = R.choice([1, 2, 3]); x = lambda m: 'x' + sup(m)
    return dmc(R, 'macht', f'Wat is de afgeleide van f(x) = {k}/{x(n)}?', f'f′(x) = −{k*n}/{x(n+1)}', [f'f′(x) = {k*n}/{x(n+1)}', f'f′(x) = −{k*n}/{x(n)}', f'f′(x) = −{k}/{x(n+1)}' if n > 1 else f'f′(x) = −{k*2}/x²'], f'{k}/{x(n)} = {k}x{nl(-n).translate(SUP)}. De exponent komt ervoor en wordt {nl(-n-1)}: f′(x) = −{k*n}/{x(n+1)}.', 'T2')

# ---- product en quotiënt
def di_product(R):
    while True:
        a, b, c, d = R.randint(2, 5), R.randint(2, 6), R.randint(3, 6), R.randint(2, 7)
        if a != c and b != d and b*d != b*c + a*d: break   # anders heeft een afleider dezelfde uitkomst
    return dmc(R, 'product', f'De functies u en v hebben bij x = {R.randint(1, 5)} deze waarden: u = {a}, u′ = {b}, v = {c} en v′ = {d}. Hoe bereken je de helling van u · v?', f'{b} · {c} + {a} · {d}', [f'{b} · {d}', f'{b} · {c} − {a} · {d}', f'{a} · {b} + {c} · {d}'], f'Productregel: u′ · v + u · v′ = {b} · {c} + {a} · {d} = {b*c+a*d}.')
def di_prodw(R):
    n, k, p = R.choice([2, 3]), R.choice([2, 3, 4, 5]), R.choice([1, 2, 3]); w = n*p**(n-1)*(p+k) + p**n
    return gt('product', f'f(x) = x{sup(n)} · (x + {k}). Bereken f′({p}).', w, f'f′(x) = {n}x{sup(n-1)} · (x + {k}) + x{sup(n)} · 1. Invullen geeft {n*p**(n-1)} · {p+k} + {p**n} = {w}.'.replace(' · 1.', '.'), tol=.005, rtti='T2', fouten=[[n*p**(n-1), 'Je hebt de afgeleiden vermenigvuldigd. Gebruik u′ · v + u · v′.']])
def di_quot(R):
    a, p = R.choice([2, 3, 4, 5]), R.choice([0, 1, 2, 3]); b = R.choice([1, 2, 3]); w = a*b/(p+b)**2
    return gt('product', f'f(x) = {a}x / (x + {b}). Bereken f′({p}). Rond zo nodig af op twee decimalen.', w, f'f′(x) = ({a} · (x + {b}) − {a}x) / (x + {b})² = {a*b}/(x + {b})². f′({p}) = {a*b} : {(p+b)**2} {ca(w, 2)}.', tol=.006, rtti='T2',
              fouten=[[a, 'Je hebt de afgeleiden gedeeld. Gebruik de quotiëntregel.'], [a*b/(p+b), 'De noemer moet in het kwadraat.'], [-w, 'Je hebt de teller omgedraaid. Begin met t′ · n.']])

# ---- kettingregel
def di_ketting(R):
    a, b, n = R.choice([2, 3, 4, 5]), R.choice([-3, -2, 1, 2, 4]), R.choice([3, 4, 5]); u = f'({a}x{sg(b)})'
    return dmc(R, 'ketting', f'Wat is de afgeleide van f(x) = {u}{sup(n)}?', f'f′(x) = {a*n}{u}{sup(n-1)}', [f'f′(x) = {n}{u}{sup(n-1)}', f'f′(x) = {n} · {a}{sup(n-1)}', f'f′(x) = {a*n}{u}{sup(n)}'], f'Buitenste: {n}{u}{sup(n-1)}. Keer de binnenste afgeleide {a}: f′(x) = {a*n}{u}{sup(n-1)}.')
def di_kettingw(R):
    a, b, p = R.choice([(4, 1, 2), (2, 1, 4), (3, 4, 4), (6, 4, 2), (2, 3, 3), (5, 6, 2), (8, 1, 1), (4, 5, 5)]); s = math.sqrt(a*p+b); w = a/(2*s)
    return gt('ketting', f'f(x) = √({a}x + {b}). Bereken f′({p}). Rond zo nodig af op twee decimalen.', w, f'f′(x) = {a} / (2√({a}x + {b})). Invullen geeft {a} : (2 · {nl(s)}) {ca(w, 2)}.', tol=.006, rtti='T2', fouten=[[1/(2*s), f'Je vergat de binnenste afgeleide {a}.'], [s, 'Dat is de functiewaarde. Vul in de afgeleide in.']])

# ---- sin, cos, e, ln
def di_bijz(R):
    k = R.choice([2, 3, 4, 5]); K = f'{k} · '
    f, g, fout = R.choice([('sin x', 'cos x', ['−cos x', 'sin x', '−sin x']), ('cos x', '−sin x', ['sin x', 'cos x', '−cos x']), ('eˣ', 'eˣ', ['x · eˣ⁻¹', 'e', 'ln x']), ('ln x', '1/x', ['ln x', 'eˣ', '−1/x²'])])
    z = lambda s: '−' + K + s[1:] if s[0] == '−' else K + s
    return dmc(R, 'bijz', f'Wat is de afgeleide van f(x) = {K}{f}?' + (' De hoek staat in radialen.' if f[0] in 'sc' else ''), 'f′(x) = ' + z(g), ['f′(x) = ' + z(s) for s in fout], f'De afgeleide van {f} is {g}. De factor {k} blijft staan.', 'R')
def di_ebij(R):
    k, m = R.choice([2, 3, 4, 5]), R.choice([2, 3, 4, 5, 6])
    return gt('bijz', f'f(x) = {m}e^({k}x). Bereken f′(0).', k*m, f'f′(x) = {m} · {k} · e^({k}x). En e⁰ = 1, dus f′(0) = {k*m}.', tol=.005, rtti='T2', fouten=[[m, f'Je vergat de binnenste afgeleide {k}.'], [0, 'e⁰ is 1, niet 0.']])
def di_lnbij(R):
    k, p = R.choice([2, 3, 5, 6]), R.choice([2, 4, 5])
    return gt('bijz', f'f(x) = {k} ln x. Bereken f′({p}).', k/p, f'f′(x) = {k}/x, dus f′({p}) = {k} : {p} = {nl(k/p)}.', tol=.005, fouten=[[r(k*math.log(p), 2), f'Dat is f({p}). Bepaal eerst de afgeleide.'], [k*p, 'De afgeleide van ln x is 1/x, niet x.']])

# ---- raaklijn
def _raak(R):
    while True:
        a, b, c, p = R.choice([1, 2, -1]), R.randint(-5, 5), R.randint(1, 6), R.choice([-2, -1, 1, 2, 3]); m = 2*a*p + b; y = a*p*p + b*p + c; q = y - m*p
        if m and q and q != y and abs(m) != 1: return a, b, c, p, m, y, q
@net
def di_raakb(R):
    a, b, c, p, m, y, q = _raak(R); t = P((a, 2), (b, 1), (c, 0))
    return gt('raaklijn', f'De raaklijn aan f(x) = {t} in het punt met x = {nl(p)} heeft de formule y = {nl(m)}x + b. Bereken b.', q, f'f({nl(p)}) = {nl(y)}. Dus {nl(y)} = {nl(m)} · {hj(p)} + b. Dat geeft b = {nl(q)}.', tol=.005, rtti='T2', fouten=[[y, 'Dat is de y van het raakpunt. Vul het punt nog in bij y = ax + b.'], [y+m*p, 'Trek a · x af in plaats van op te tellen.']])
@net
def di_raak(R):
    a, b, c, p, m, y, q = _raak(R); L = lambda u, v: 'y = ' + P((u, 1), (v, 0))
    return dmc(R, 'raaklijn', f'Welke lijn raakt de grafiek van f(x) = {P((a, 2), (b, 1), (c, 0))} bij x = {nl(p)}?', L(m, q), [L(m, y), L(y, q) if y and y != m else L(-m, q), L(-m, y+m*p)], f'f′({nl(p)}) = {nl(m)} en f({nl(p)}) = {nl(y)}. Invullen geeft b = {nl(q)}: {L(m, q)}.', 'T2')

# ---- toppen en buigpunten
@net
def di_top(R):
    p = R.randint(-3, 2); q = p + R.choice([2, 4]); t = [(1, 3), (-3*(p+q)//2, 2), (3*p*q, 1), (R.randint(1, 5), 0)]
    w = R.choice(['maximum', 'minimum']); a, f = (p, q) if w == 'maximum' else (q, p)
    return gt('toppen', f'f(x) = {P(*t)}. Bij welke x heeft de grafiek een {w}?', a, f'f′(x) = {P(*D(*t))} is 0 bij x = {nl(p)} en x = {nl(q)}. f′ gaat bij x = {nl(a)} van {"+ naar −" if w == "maximum" else "− naar +"}: een {w}.', tol=.005, rtti='T2',
              fouten=[[f, f'Daar is ook f′ = 0, maar dat is het {"minimum" if w == "maximum" else "maximum"}. Kijk naar het teken van f′.'], [-a, 'Let op het teken bij het oplossen.']])
@net
def di_buig(R):
    p = R.choice([-3, -2, -1, 1, 2, 3, 4]); a = R.choice([1, 2, -1]); t = [(a, 3), (-3*a*p, 2), (R.randint(2, 6), 1)]
    return gt('toppen', f'f(x) = {P(*t)}. Bereken de x van het buigpunt.', p, f'f″(x) = {P((6*a, 1), (-6*a*p, 0))}. Die is 0 bij x = {nl(p)} en wisselt daar van teken.', tol=.005, rtti='T2', fouten=[[-p, 'Let op het teken bij het oplossen.']])
def di_topmc(R):
    p = R.randint(-4, 5)
    return dmc(R, 'toppen', f'Je weet: f′({nl(p)}) = 0. Wat kun je zeker zeggen?', f'De raaklijn bij x = {nl(p)} is horizontaal.', [f'De grafiek heeft een top bij x = {nl(p)}.', f'De grafiek snijdt de x-as bij x = {nl(p)}.', f'De grafiek heeft een buigpunt bij x = {nl(p)}.'], 'f′ = 0 betekent: helling 0. Een top is het pas als f′ daar van teken wisselt.', 'I')

# ---- optimaliseren
def di_hek(R):
    L = R.choice([40, 60, 80, 100, 120, 200]); x = L/4; A = L*L/8
    return gt('optimaal', f'Een boer zet een weiland af langs een rechte sloot. Aan de sloot komt geen hek. Er is {L} m hek voor drie zijden. Bereken de grootste oppervlakte in m².', A, f'A = x({L} − 2x), A′ = {L} − 4x = 0 geeft x = {nl(x)}. A = {nl(x)} · {nl(L-2*x)} = {nl(A)} m².', eenheid='m²', rtti='T2', fouten=[[x, 'Dat is de breedte. Reken nog de oppervlakte uit.'], [L*L/16, 'Er zijn maar drie zijden met hek, niet vier.']])
def di_doos(R):
    z = R.choice([6, 12, 18, 24, 30, 36])
    return gt('optimaal', f'Van een vierkant karton van {z} bij {z} cm knip je in elke hoek een vierkant van x bij x cm weg. Je vouwt er een open bakje van. De afgeleide van de inhoud is V′ = ({z} − 2x)({z} − 6x). Bij welke x is de inhoud het grootst?', z/6, f'V′ = 0 geeft x = {z//2} of x = {z//6}. Bij x = {z//2} is er geen bodem over. Dus x = {z//6} cm.', tol=.005, eenheid='cm', rtti='I', fouten=[[z/2, 'Dan is er geen bodem over: de inhoud is 0.']])

# ---- hoger niveau
def di_newton(R):
    k, x = R.choice([(2, 1), (3, 2), (5, 2), (6, 2), (7, 3), (10, 3), (11, 3), (8, 3), (14, 4), (20, 4)]); w = x - (x*x-k)/(2*x)
    return gt('verdiep', f'Je zoekt een nulpunt van f(x) = x² − {k} met de methode van Newton-Raphson. Je begint bij x₀ = {x}. Bereken x₁. Rond zo nodig af op twee decimalen.', w, f'x₁ = {x} − f({x}) : f′({x}) = {x} − {hj(x*x-k)} : {2*x} {ca(w, 2)}.', tol=.006, rtti='T2', fouten=[[x+(x*x-k)/(2*x), 'Trek f : f′ af in plaats van op te tellen.']])
def di_impl(R):
    p, q, z = R.choice([(3, 4, 25), (4, 3, 25), (6, 8, 100), (8, 6, 100), (-3, 4, 25), (4, -3, 25), (-6, 8, 100), (1, 2, 5), (2, 1, 5)]); w = -p/q
    return gt('verdiep', f'Een cirkel heeft de vergelijking x² + y² = {z}. Bereken de helling van de raaklijn in ({nl(p)}, {nl(q)}). Rond zo nodig af op twee decimalen.', w, f'2x + 2y · y′ = 0, dus y′ = −x / y. Invullen geeft {ca(w, 2)[2:]}.', tol=.006, rtti='T2', fouten=[[-w, 'Let op het minteken: y′ = −x / y.'], [-q/p, 'Teller en noemer zijn verwisseld.']])

BANK = dict(
    bid='differentieren', titel='Differentiëren', pad='../wiskunde/differentieren.html', naam='Differentiëren', oefen='?tab=oefen',
    jaren=[4, 5, 6], niveaus=['havo', 'vwo'], doelgroep='havo/vwo bovenbouw; de quotiëntregel, sin, cos, eˣ en ln x en buigpunten zijn vooral voor vwo, het laatste leerdoel is voor hoger onderwijs',
    oms='Gemiddelde helling, hellinggrafiek, rekenregels, raaklijn, toppen, optimaliseren en een stukje verdieping.',
    lds=[('gem', 'Je kunt de gemiddelde helling berekenen en uitleggen hoe je de helling in een punt vindt.'),
         ('grafiek', 'Je kunt de grafiek van een functie en de hellinggrafiek aan elkaar koppelen.'),
         ('macht', 'Je kunt machten, wortels en breuken differentiëren met de machtsregel.'),
         ('product', 'Je kunt de productregel en de quotiëntregel gebruiken.'),
         ('ketting', 'Je kunt de kettingregel gebruiken.'),
         ('bijz', 'Je kunt sin x, cos x, eˣ en ln x differentiëren (vwo).'),
         ('raaklijn', 'Je kunt de formule van een raaklijn opstellen.'),
         ('toppen', 'Je kunt toppen en buigpunten berekenen met de afgeleide.'),
         ('optimaal', 'Je kunt met de afgeleide de grootste of kleinste waarde vinden.'),
         ('verdiep', 'Je kunt Newton-Raphson en impliciet differentiëren gebruiken (hoger onderwijs).')],
    fams=[di_gem, di_snelheid, di_limiet, di_helgraf, di_heltop, di_macht, di_machtw, di_wortel, di_breuk, di_product, di_prodw, di_quot, di_ketting, di_kettingw, di_bijz, di_ebij, di_lnbij, di_raakb, di_raak, di_top, di_buig, di_topmc, di_hek, di_doos, di_newton, di_impl])
