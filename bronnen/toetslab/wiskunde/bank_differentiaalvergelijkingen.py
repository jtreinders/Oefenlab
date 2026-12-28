"""Oefentoets bij Differentiaalvergelijkingen (vwo bovenbouw en hbo/wo)."""
import math
from fractions import Fraction
from banken import mc, gt
from varianten import nl, ca, sg

def h(n): return f'({nl(n)})' if n < 0 else nl(n)
def k_(n): return '' if n == 1 else '−' if n == -1 else nl(n)
def e(n, v='x'): return f'e^({k_(n)}{v})'
def kies(R, ld, q, goed, fout, uitleg, rtti='T1'):
    o = [goed] + [f for f in dict.fromkeys(fout) if f != goed]; R.shuffle(o); return mc(ld, q, o, o.index(goed), uitleg, rtti)
def fl(a, *l): return [[w, t] for w, t in l if abs(w - a) > 0.02] or None
def is_(x, d=2): return f'= {nl(x)}' if abs(x*10**d - round(x*10**d)) < 1e-9 else ca(x, d)

def contr(R):
    k, A = R.choice([2, 3, 4, -1, -2]), R.randint(2, 9)
    return kies(R, 'controle', f'Van welke differentiaalvergelijking is y = {A}{e(k)} een oplossing?', f'y′ = {k_(k)}y', [f'y′ = {A}y', f'y′ = {k_(k)}x', f'y′ = y{sg(k)}'], f'y′ = {nl(A*k)}{e(k)} = {nl(k)} · {A}{e(k)} = {k_(k)}y.')
def contr2(R):
    k, b, A = R.choice([2, 3, 4]), R.randint(1, 6), R.randint(2, 5)
    return kies(R, 'controle', f'Welke functie is een oplossing van y′ = {k}(y − {b})?', f'y = {A}{e(k)} + {b}', [f'y = {A}{e(k)}', f'y = {A}{e(k)} − {b}', f'y = {A}{e(-k)} + {b}'], f'y′ = {A*k}{e(k)} en y − {b} = {A}{e(k)}. Keer {k} is dat gelijk.', 'T2')
def opst(R):
    p, c = R.choice([5, 10, 20, 25]), R.randint(2, 9)*10; d = nl(p/100)
    q, L, goed, fout = R.choice([
        (f'Een meer verliest per dag {p}% van de vervuiling V. Elke dag komt er {c} kg bij.', 'V', f'V′ = {c} − {d}V', [f'V′ = {d}V − {c}', f'V′ = {c} − {d}', f'V′ = {c}V − {d}']),
        (f'Een groep herten H groeit per jaar met {p}%. Elk jaar worden er {c} verplaatst naar een ander gebied.', 'H', f'H′ = {d}H − {c}', [f'H′ = {d}H + {c}', f'H′ = {d}(H − {c})', f'H′ = {c} − {d}H']),
        (f'Een glas water van 5 °C staat in een kamer van 21 °C. Per minuut stijgt de temperatuur T met {p}% van het verschil met de kamer.', 'T', f'T′ = {d}(21 − T)', [f'T′ = {d}(T − 21)', f'T′ = {d}T', f'T′ = {d}(T − 5)'])])
    return kies(R, 'opstellen', f'{q} Welke vergelijking hoort hierbij?', goed, fout, 'De verandering is wat erbij komt min wat eraf gaat.', 'T2')
def opst_e(R):
    p, E = R.choice([5, 10, 20, 25]), R.choice([200, 400, 600, 800]); c = p*E//100
    return gt('opstellen', f'In een tank komt elk uur {c} liter bij. Per uur loopt {p}% van de inhoud weg. Bij hoeveel liter blijft de inhoud gelijk?', E, f'y′ = {c} − {nl(p/100)}y = 0 geeft y = {c} : {nl(p/100)} = {E} liter.', tol=0.5, rtti='T2', fouten=fl(E, (c*p/100, f'Deel door {nl(p/100)}.')))
def hell(R):
    a, b = R.randint(-4, 4), R.randint(-4, 4)
    if a == b: b += 1
    t, m, u = R.choice([('x − 2y', a-2*b, f'{nl(a)} − 2 · {h(b)}'), ('xy + 1', a*b+1, f'{h(a)} · {h(b)} + 1'), ('x² − y', a*a-b, f'{h(a)}² − {h(b)}'), ('3x + y', 3*a+b, f'3 · {h(a)} + {h(b)}')])
    return gt('veld', f'Bereken de helling van het richtingsveld van y′ = {t} in het punt ({nl(a)}; {nl(b)}).', m, f'{u} = {nl(m)}.', tol=0.005)
def veld_mc(R):
    c = R.randint(1, 5); t, g = R.choice([(f'y′ = x − {c}', f'op de lijn x = {c}'), (f'y′ = y − {c}', f'op de lijn y = {c}'), (f'y′ = y − x − {c}', f'op de lijn y = x + {c}')])
    return kies(R, 'veld', f'Waar liggen de streepjes van het richtingsveld van {t} plat?', g, [f'op de lijn x = {c}', f'op de lijn y = {c}', f'op de lijn y = x + {c}'], 'Plat betekent helling 0. Los y′ = 0 op.')
def even(R):
    a, b = R.choice([2, 4, 5]), R.randint(2, 12); c = a*b
    return gt('evenwicht', f'Bij welke y is er evenwicht als y′ = {c} − {a}y?', b, f'{c} − {a}y = 0 geeft y = {c} : {a} = {b}.', tol=0.005)
def even_mc(R):
    b = R.randint(2, 9); st = R.random() < .5; t = f'y′ = {b} − y' if st else f'y′ = y − {b}'
    return kies(R, 'evenwicht', f'Wat weet je van het evenwicht y = {b} bij {t}?', 'Het is stabiel: oplossingen gaan ernaartoe.' if st else 'Het is instabiel: oplossingen lopen ervan weg.', ['Het is stabiel: oplossingen gaan ernaartoe.', 'Het is instabiel: oplossingen lopen ervan weg.', f'y = {b} is geen evenwicht.'], f'Vul y = {b+1} in: y′ = {"−1" if st else "1"}. De oplossing {"zakt terug" if st else "loopt verder weg"}.')
def groei(R):
    k, A, t = R.choice([.1, .2, .3, .4, -.1, -.2, -.3]), R.choice([5, 10, 20, 40]), R.randint(2, 6); W = A*math.exp(k*t)
    return gt('groei', f'Er geldt y′ = {nl(k)}y en y(0) = {A}. Bereken y({t}). Rond af op twee decimalen.', round(W, 2), f'y = {A}{e(k, "t")}, dus y({t}) = {A} · e^({nl(round(k*t, 2))}) {is_(W)}.', tol=0.011, fouten=fl(W, (round(A+k*A*t, 2), 'De helling verandert steeds. Gebruik een e-macht.')))
def dubbel(R):
    k = R.choice([.05, .1, .2, .25, .4]); W = math.log(2)/k
    return gt('groei', f'Er geldt y′ = {nl(k)}y. Na hoeveel tijd is y verdubbeld? Rond af op twee decimalen.', round(W, 2), f'e^({nl(k)}t) = 2 geeft t = ln 2 : {nl(k)} {is_(W)}.', tol=0.011, rtti='T2', fouten=fl(W, (round(1/k, 2), 'Neem ln 2 in plaats van 1.'), (round(2/k, 2), 'Neem de ln van 2.')))
def grens(R):
    k, M, t = R.choice([.1, .2, .3, .5]), R.choice([10, 20, 30]), R.randint(2, 6); A = M + R.choice([-10, 20, 40, 60]); W = M + (A-M)*math.exp(-k*t)
    return gt('groei', f'Er geldt y′ = {nl(k)}({M} − y) en y(0) = {A}. Bereken y({t}). Rond af op twee decimalen.', round(W, 2), f'y = {M}{sg(A-M)} · {e(-k, "t")}, dus y({t}) {is_(W)}.', tol=0.011, rtti='T2', fouten=fl(W, (round((A-M)*math.exp(-k*t), 2), f'Tel {M} er nog bij op.'), (round(A*math.exp(-k*t), 2), f'Gebruik het verschil met {M}.')))
def eul1(R):
    a, b, s = R.randint(0, 2), R.randint(1, 4), R.choice([.1, .2, .5]); t, m = R.choice([('x + 2y', a+2*b), ('3x − y', 3*a-b), ('y + 1', b+1), ('xy + 2', a*b+2)]); W = b + s*m
    return gt('euler', f'Er geldt y′ = {t} en y({a}) = {b}. Benader y({nl(round(a+s, 1))}) met één stap van Euler.', round(W, 3), f'De helling is {nl(m)}. Dus {b} + {nl(s)} · {h(m)} = {nl(round(W, 3))}.', tol=0.0011, fouten=fl(W, (b+m, f'Vermenigvuldig de helling met de stap {nl(s)}.')))
def eul2(R):
    b, s, k = R.choice([1, 2, 10]), R.choice([.1, .5]), R.choice([1, 2]); W = b*(1+k*s)**2; y1 = b*(1+k*s)
    return gt('euler', f'Er geldt y′ = {k_(k)}y en y(0) = {b}. Benader y({nl(2*s)}) met twee stappen van Euler.', round(W, 3), f'Na stap 1: {nl(round(y1, 3))}. De helling is dan {nl(round(k*y1, 3))}. Na stap 2: {nl(round(W, 3))}.', tol=0.0011, rtti='T2', fouten=fl(W, (round(b+2*s*k*b, 3), 'Bereken na de eerste stap de helling opnieuw.'), (round(b*math.exp(2*k*s), 3), 'Dat is de echte oplossing, niet de benadering.')))
def sch(R):
    k, n = R.randint(2, 6), R.choice(['y', 'y²', '1/y']); g = {'y': '1/y dy', 'y²': '1/y² dy', '1/y': 'y dy'}[n]
    return kies(R, 'scheiden', f'Scheid de variabelen in dy/dx = {k}x · {n}.', f'{g} = {k}x dx', [f'{o} = {k}x dx' for o in ('1/y dy', '1/y² dy', 'y dy', 'y² dy') if o != g][:3], 'Breng alles met y naar de kant van dy en alles met x naar de kant van dx.')
def sch_w(R):
    A, k = R.randint(1, 5), R.choice([3, 5, 8, 12]); x = R.choice([1, 2]); W = math.sqrt(A*A + k*x*x)
    return gt('scheiden', f'Los op: y′ = {k}x/y met y(0) = {A}. Bereken y({x}). Rond af op twee decimalen.', round(W, 2), f'½y² = {nl(k/2)}x² + {nl(A*A/2)}, dus y({x}) = √({A*A + k*x*x}) {is_(W)}.', tol=0.011, rtti='T2', fouten=fl(W, (A*A+k*x*x, 'Neem nog de wortel.'), (round(A + math.sqrt(k)*x, 2), 'Zet C meteen bij het integreren.')))
def sch_k(R):
    k = R.choice([1, 2, 3, 4])
    return kies(R, 'scheiden', 'Welke vergelijking kun je niet oplossen door de variabelen te scheiden?', f'y′ = {k_(k)}x + y', [f'y′ = {k_(k)}xy', f'y′ = {k_(k)}x/y', f'y′ = {k_(k)}y²'], 'Bij plus staan x en y niet los van elkaar.', 'I')
def log1(R):
    M = R.choice([60, 80, 300, 500, 900]); k = R.choice([.1, .3, .6]); v = R.random() < .5
    return gt('logistisch', f'Er geldt y′ = {nl(k)}y(1 − y/{M}). ' + ('Naar welke waarde gaat y als y(0) = 5?' if v else 'Bij welke y groeit y het snelst?'), M if v else M//2, f'De nulpunten van y′ zijn 0 en {M}. ' + (f'y gaat naar {M}.' if v else f'De snelste groei zit daar midden tussen: {M//2}.'), tol=0.005, fouten=[[M//2, 'Daar groeit y het snelst.']] if v else [[M, 'Daar is de groei 0.']])
def log2(R):
    M, d = R.choice([100, 200, 600, 1000]), R.choice([2, 5, 10]); A = M//d; a = d-1
    return gt('logistisch', f'Een oplossing is y = {M}/(1 + a · e^(−0,4t)) met y(0) = {A}. Bereken a.', a, f'1 + a = {M} : {A} = {d}, dus a = {a}.', tol=0.005, rtti='T2', fouten=fl(a, (d, 'Trek 1 er nog af.')))
def log3(R):
    k, M, d, t = R.choice([.5, 1]), R.choice([200, 500, 1000]), R.choice([5, 10, 20]), R.randint(3, 6); W = M/(1+(d-1)*math.exp(-k*t))
    return gt('logistisch', f'Er geldt y = {M}/(1 + {d-1} · {e(-k, "t")}). Bereken y({t}). Rond af op een geheel getal.', round(W), f'{M} : (1 + {d-1} · e^({nl(-k*t)})) {is_(W, 0)}.', tol=0.6)
def fac(R):
    n = R.randint(2, 6); p, g, w = R.choice([(f'{n}', e(n), [e(-n), f'{n}x']), (f'{n}/x', f'x^{n}', [e(n), f'1/x^{n}']), ('2x', 'e^(x²)', ['e^(2x)', 'x²'])])
    return kies(R, 'lineair', f'Welke integrerende factor hoort bij y′ + {p}{" · " if "/" in p else ""}y = 6?', g, w + ['e^y'], 'De factor is e tot de macht een primitieve van wat er voor y staat.')
def lin(R):
    p, c, A = R.choice([2, 3, 4]), R.randint(1, 5), R.randint(6, 9); W = c + (A-c)*math.exp(-p*.5)
    return gt('lineair', f'Los op: y′ + {p}y = {p*c} met y(0) = {A}. Bereken y(0,5). Rond af op twee decimalen.', round(W, 2), f'y = {c} + {k_(A-c)}{e(-p)}, dus y(0,5) {is_(W)}.', tol=0.011, rtti='T2', fouten=fl(W, (round(p*c + (A-p*c)*math.exp(-p*.5), 2), f'Deel {p*c} nog door {p}.'), (round((A-c)*math.exp(-p*.5), 2), f'Tel {c} er nog bij op.')))
def meng(R):
    V, r, c = R.choice([40, 50, 80, 200]), R.choice([2, 4, 8]), R.randint(2, 9)
    return kies(R, 'lineair', f'In een vat van {V} liter stroomt per minuut {r} liter met {c} gram zout per liter. Er stroomt evenveel goed gemengd water uit. Welke vergelijking geldt voor het zout Z in gram?', f'Z′ = {r*c} − {nl(r/V)}Z', [f'Z′ = {c} − {nl(r/V)}Z', f'Z′ = {r*c} − {r}Z', f'Z′ = {r*c}Z − {nl(r/V)}'], f'Erbij: {r} · {c} = {r*c}. Eraf: {r}/{V} van het zout, dus {nl(r/V)}Z.', 'T2')
def tw(R):
    s = R.choice(['a', 'b', 'c']); p, q = R.choice([(1, 2), (1, 3), (2, 3), (1, 4)]); n = R.randint(1, 3)
    b, c = {'a': (p+q, p*q), 'b': (2*n, n*n), 'c': (2*n, n*n + p*p*4)}[s]
    g = {'a': f'A{e(-p)} + B{e(-q)}', 'b': f'(A + Bx){e(-n)}', 'c': f'{e(-n)}(A cos {2*p}x + B sin {2*p}x)'}
    f = {'a': [f'A{e(p)} + B{e(q)}', f'(A + Bx){e(-p)}', f'A cos {k_(p)}x + B sin {k_(q)}x'], 'b': [f'A{e(-n)}', f'(A + Bx){e(n)}', f'A cos {k_(n)}x + B sin {k_(n)}x'], 'c': [f'{e(n)}(A cos {2*p}x + B sin {2*p}x)', f'(A + Bx){e(-n)}', f'A{e(-n)} + B{e(-2*p)}']}
    return kies(R, 'tweede', f'Wat is de algemene oplossing van y″ + {k_(b)}y′ + {k_(c)}y = 0?', 'y = ' + g[s], ['y = ' + w for w in f[s]], {'a': f'λ = −{p} of λ = −{q}.', 'b': f'λ = −{n}, dubbel.', 'c': f'λ = −{n} ± {2*p}i.'}[s])
def tw_t(R):
    c = R.choice([4, 9, 16, 25]); w = int(c**.5); goed = 2*w
    return gt('tweede', f'Bij y″ + by′ + {c}y = 0 is b positief. Vanaf welke b trilt de oplossing niet meer?', goed, f'D = b² − {4*c}. Die is 0 bij b = {goed}.', tol=0.005, rtti='I', fouten=fl(goed, (w, 'Reken met D = b² − 4c.'), (4*c, 'Neem nog de wortel.')))
def tw_v(R):
    s = R.choice(['groter', 'kleiner', 'gelijk']); b = R.choice([2, 4, 6]); c = {'groter': b*b/4 - 1 if b > 2 else .5, 'kleiner': b*b/4 + R.randint(1, 5), 'gelijk': b*b/4}[s]
    return kies(R, 'tweede', f'Trilt een oplossing van y″ + {b}y′ + {k_(c)}y = 0?', 'ja, want D = b² − 4c is negatief' if s == 'kleiner' else 'nee, want D = b² − 4c is niet negatief', ['ja, want D = b² − 4c is negatief', 'nee, want D = b² − 4c is niet negatief', 'dat hangt af van de beginwaarden'], f'D = {b}² − 4 · {nl(c)} = {nl(b*b-4*c)}.')

BANK = dict(
    bid='differentiaalvergelijkingen', titel='Differentiaalvergelijkingen', pad='../wiskunde/differentiaalvergelijkingen.html', naam='Differentiaalvergelijkingen', oefen='?tab=oefen',
    jaren=[5, 6], niveaus=['vwo'], doelgroep='vwo bovenbouw en hbo/wo',
    oms='Richtingsveld, evenwicht, groei en de methode van Euler. Voor hbo/wo ook scheiden van variabelen, lineaire vergelijkingen en tweede orde.',
    lds=[('controle', 'Je kunt controleren of een functie een oplossing is.'),
         ('opstellen', 'Je kunt een differentiaalvergelijking opstellen bij een situatie.'),
         ('veld', 'Je kunt een richtingsveld lezen en een helling berekenen.'),
         ('evenwicht', 'Je kunt een evenwicht vinden en zeggen of het stabiel is.'),
         ('groei', 'Je kunt rekenen met exponentiële groei en met groei naar een grens.'),
         ('euler', 'Je kunt een oplossing benaderen met de methode van Euler.'),
         ('scheiden', 'Hbo/wo: je kunt een vergelijking oplossen door variabelen te scheiden.'),
         ('logistisch', 'Hbo/wo: je kunt rekenen met logistische groei.'),
         ('lineair', 'Hbo/wo: je kunt een lineaire vergelijking oplossen met een integrerende factor.'),
         ('tweede', 'Hbo/wo: je kunt de vorm van de oplossing van een vergelijking van de tweede orde vinden.')],
    fams=[contr, contr2, opst, opst_e, hell, veld_mc, even, even_mc, groei, dubbel, grens, eul1, eul2, sch, sch_w, sch_k, log1, log2, log3, fac, lin, meng, tw, tw_t, tw_v])
