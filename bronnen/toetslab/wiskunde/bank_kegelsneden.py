"""Oefentoets bij Kegelsneden. Elke familie is een generator; varianten.py maakt de versies."""
import math
from banken import mc, gt, jo
from varianten import nl, nd, ca, r

def nz(R, a, b):
    while True:
        x = R.randint(a, b)
        if x: return x
def h(x): return f'({nl(x)})' if x < 0 else nl(x)
def k(v): return f'({nl(v[0])}, {nl(v[1])})'
def term(c, l, eerst=False):
    if c == 0: return ''
    t = ('−' if c < 0 else '') if eerst else (' − ' if c < 0 else ' + ')
    return t + ('' if abs(c) == 1 and l else nl(abs(c))) + l
def kw(l, c): return f'{l}²' if c == 0 else f'({l} {"−" if c > 0 else "+"} {abs(c)})²'
def dl(t, n): return t if n == 1 else f'{t}/{n}'
def ell(A, B, M=(0, 0)): return f'{dl(kw("x", M[0]), A)} + {dl(kw("y", M[1]), B)} = 1'
def hyp(A, B, st=False): return f'{dl("y²", A)} − {dl("x²", B)} = 1' if st else f'{dl("x²", A)} − {dl("y²", B)} = 1'
def par(q, om=False): return f'x² = {term(q, "y", True)}' if om else f'y² = {term(q, "x", True)}'
def fout(goed, *paren):
    uit, gezien = [], {round(goed, 3)}
    for w, t in paren:
        if round(w, 3) not in gezien: uit.append([w, t]); gezien.add(round(w, 3))
    return uit
def twee(R, a, b):
    x = R.sample(range(a, b+1), 2); return x[0], x[1]
def wort(q):
    w = math.isqrt(q); return f'√{q} = {w}' if w*w == q else f'√{q} {ca(math.sqrt(q), 1)}'

SOORT = ['een cirkel', 'een ellips', 'een parabool', 'een hyperbool']
def ks_soort(R):
    i = R.randrange(4); a, b = twee(R, 2, 9); c = a*b*R.randint(1, 4); y = R.random() < .5
    t = [f'{a}x² + {a}y² = {a*b*b}', f'{a}x² + {b}y² = {c}', f'{term(a, "x²" if y else "y²", True)} − {b}{"y" if y else "x"} = 0', f'{a}x² − {b}y² = {c}' if y else f'{a}y² − {b}x² = {c}'][i]
    return mc('herken', f'Welke kromme hoort bij {t}?', SOORT, i, ['x² en y² hebben hetzelfde getal en hetzelfde teken.', 'x² en y² hebben hetzelfde teken, maar een ander getal.', 'Er is maar één kwadraat.', 'x² en y² hebben een verschillend teken.'][i])
def ks_e_soort(R):
    e = R.choice([0, .2, .35, .5, .75, .9, 1, 1.2, 1.5, 2, 3.5]); i = 0 if e == 0 else 1 if e < 1 else 2 if e == 1 else 3
    return mc('herken', f'Een kegelsnede heeft excentriciteit {nl(e)}. Welke kromme is het?', SOORT, i, 'e = 0: cirkel. Tussen 0 en 1: ellips. e = 1: parabool. Groter dan 1: hyperbool.', 'R')
def ks_vlak(R):
    i = R.randrange(4); g = [90, R.choice([55, 60, 65, 70, 75, 80]), 45, R.choice([10, 15, 20, 25, 30, 35])][i]
    return mc('herken', f'Een kegel heeft een rechte zijkant die 45° maakt met de as. Een vlak maakt een hoek van {g}° met de as en gaat niet door de top. Welke kromme is de snede?', SOORT, i, ['Het vlak staat loodrecht op de as.', 'Het vlak is minder schuin dan de zijkant van de kegel.', 'Het vlak is even schuin als de zijkant van de kegel.', 'Het vlak is schuiner dan de zijkant en snijdt ook de andere helft.'][i], 'T2')

def ks_p(R):
    p = nz(R, -9, 9); om = R.random() < .5; F = (0, p) if om else (p, 0)
    return mc('par', f'Wat is het brandpunt van de parabool {par(4*p, om)}?', [k(F), k((F[1], F[0])), k((4*F[0], 4*F[1])), k((-F[0], -F[1]))], 0, f'4p = {nl(4*p)}, dus p = {nl(p)}. Het brandpunt ligt op de {"y" if om else "x"}-as.')
def ks_richt(R):
    p = nz(R, -9, 9); om = R.random() < .5; a, b = ('y', 'x') if om else ('x', 'y')
    return mc('par', f'Wat is de richtlijn van de parabool {par(4*p, om)}?', [f'{a} = {nl(-p)}', f'{a} = {nl(p)}', f'{b} = {nl(-p)}', f'{a} = {nl(-4*p)}'], 0, f'p = {nl(p)}. De richtlijn ligt aan de andere kant van de top: {a} = {nl(-p)}.')
def ks_pf(R):
    p, x = R.randint(1, 7), R.randint(1, 12)
    return gt('par', f'Punt P ligt op de parabool y² = {4*p}x en heeft x = {x}. Hoe ver ligt P van het brandpunt?', x+p, f'P ligt even ver van het brandpunt als van de richtlijn x = −{p}: {x} + {p} = {x+p}.', rtti='T2', fouten=fout(x+p, (x+4*p, 'p is een vierde deel van het getal voor x.'), (abs(x-p), 'De richtlijn ligt aan de andere kant van de y-as: tel op.')))

def ks_as(R):
    a, b = twee(R, 2, 12); i = R.randrange(2)
    return gt('ell', f'Hoe {["breed", "hoog"][i]} is de hele ellips {ell(a*a, b*b)}?', 2*[a, b][i], f'De halve {["breedte", "hoogte"][i]} is √{[a, b][i]**2} = {[a, b][i]}. De hele is {2*[a, b][i]}.', fouten=fout(2*[a, b][i], ([a, b][i], 'Dit is de helft.'), ([a, b][i]**2, 'Neem de wortel en verdubbel.')))
def ks_c(R):
    a, b = twee(R, 1, 10); A, B = a*a, b*b; q = abs(A-B); c = math.sqrt(q)
    return gt('ell', f'Bereken c, de afstand van het middelpunt tot een brandpunt, bij {ell(A, B)}. Rond af op één decimaal.', r(c, 1), f'c² = {max(A, B)} − {min(A, B)} = {q}, dus c = {wort(q)}.', tol=.061, rtti='T2', fouten=fout(r(c, 1), (r(math.sqrt(A+B), 1), 'Trek bij een ellips af.'), (q, 'Neem nog de wortel.')))
def ks_som(R):
    a = R.randint(4, 12); b = R.randint(3, a-1); d = r(a + R.choice([-1, -.5, .5, 1]), 1)
    if abs(d-a) >= math.sqrt(a*a-b*b): d = a
    return gt('ell', f'Punt P ligt op de ellips {ell(a*a, b*b)}. De afstand tot het ene brandpunt is {nl(d)}. Hoe groot is de afstand tot het andere brandpunt?', r(2*a-d, 1), f'De som is de hele lange as: {2*a}. Dus {2*a} − {nl(d)} = {nl(r(2*a-d, 1))}.', rtti='T2', fouten=fout(2*a-d, (a*a-d, 'Neem de wortel van het grootste getal en verdubbel die.')))

def ks_top(R):
    a, b = twee(R, 1, 9); st = R.random() < .5; T = (0, a) if st else (a, 0)
    return mc('hyp', f'Welk punt is een top van de hyperbool {hyp(a*a, b*b, st)}?', [k(T), k((T[1], T[0])), k((b, 0) if st else (0, b)), k((a*a*(not st), a*a*st)) if a > 1 else k((a+b, a+b))], 0, f'De plus staat bij {"y²" if st else "x²"}. Neem de wortel van {a*a}.')
def ks_asym(R):
    a, b = twee(R, 1, 9); st = R.random() < .5; w = a/b if st else b/a
    return gt('hyp', f'De asymptoten van {hyp(a*a, b*b, st)} hebben een positieve en een negatieve helling. Hoe groot is de positieve? Rond af op twee decimalen.', r(w, 2), f'De halve hoogte van de rechthoek is {a if st else b} en de halve breedte is {b if st else a}: {a if st else b} : {b if st else a} {ca(w, 2)}.', tol=.011, rtti='T2', fouten=fout(r(w, 2), (r(1/w, 2), 'Deel de hoogte door de breedte.'), (r(w*w, 2), 'Neem eerst de wortels.')))
def ks_hc(R):
    a, b = R.randint(1, 9), R.randint(1, 9); q = a*a+b*b; c = math.sqrt(q)
    return gt('hyp', f'Bereken c, de afstand van het middelpunt tot een brandpunt, bij {hyp(a*a, b*b, R.random() < .5)}. Rond af op één decimaal.', r(c, 1), f'c² = {a*a} + {b*b} = {q}, dus c = {wort(q)}.', tol=.061, rtti='T2', fouten=fout(r(c, 1), (q, 'Neem nog de wortel.'), (r(math.sqrt(abs(a*a-b*b)), 1), 'Tel bij een hyperbool op.')))

def ks_stelell(R):
    a = R.randint(3, 10); c = R.randint(1, a-1); B = a*a-c*c; st = R.random() < .5
    O = [ell(B, a*a), ell(a*a, B)] if st else [ell(a*a, B), ell(B, a*a)]
    return mc('stel', f'Een ellips heeft middelpunt O, top {k((0, a) if st else (a, 0))} op de lange as en brandpunt {k((0, c) if st else (c, 0))}. Wat is de vergelijking?', O + [ell(a*a+c*c, a*a) if st else ell(a*a, a*a+c*c), hyp(a*a, B, st)], 0, f'b² = {a*a} − {c*c} = {B}. Zet {a*a} onder {"y²" if st else "x²"}.', 'T2')
def ks_e(R):
    H = R.random() < .4
    while True:
        a, b = R.randint(2, 10), R.randint(1, 10)
        if H or b < a: break
    q = a*a+b*b if H else a*a-b*b; e = math.sqrt(q)/a
    return gt('stel', f'Bereken de excentriciteit van {hyp(a*a, b*b) if H else ell(a*a, b*b)}. Rond af op twee decimalen.', r(e, 2), f'c² = {a*a} {"+" if H else "−"} {b*b} = {q}. Dus e = √{q} : {a} {ca(e, 2)}.', tol=.011, rtti='T2', fouten=fout(r(e, 2), (r(1/e, 2), 'Deel c door a, niet andersom.')))
def ks_baan(R):
    a, e = R.choice([2, 3, 4, 5, 8, 10, 15, 18, 20, 30, 40]), R.choice([.1, .2, .3, .4, .5, .6, .7, .8, .9]); v = R.random() < .5; w = r(a*(1+e if v else 1-e), 1)
    return gt('stel', f'Een hemellichaam draait in een ellips om de zon. De zon staat in een brandpunt. De halve lange as is {a} AE en de excentriciteit is {nl(e)}. Hoe {"groot is de grootste" if v else "klein is de kleinste"} afstand tot de zon, in AE?', w, f'c = {a} · {nl(e)} = {nl(r(a*e, 1))}. De afstand is {a} {"+" if v else "−"} {nl(r(a*e, 1))} = {nl(w)} AE.', tol=.051, rtti='T2', fouten=fout(w, (r(a*(1-e if v else 1+e), 1), f'Dit is de {"kleinste" if v else "grootste"} afstand.'), (r(a*e, 1), 'Dit is c. Reken nog verder.')))

def ks_mid(R):
    M = (nz(R, -9, 9), nz(R, -9, 9)); a, b = twee(R, 2, 9)
    while abs(M[0]) == abs(M[1]): M = (M[0], nz(R, -9, 9))
    return mc('schuif', f'Wat is het middelpunt van {ell(a*a, b*b, M)}?', [k(M), k((-M[0], -M[1])), k((M[1], M[0])), k((a, b))], 0, 'Kijk waar de haakjes nul worden.')
def ks_stop(R):
    M = (nz(R, -6, 6), nz(R, -6, 6)); a, b = twee(R, 2, 8); i = R.randrange(2); x = M[i] + [a, b][i]
    return gt('schuif', f'Wat is de grootste waarde van {"xy"[i]} op de ellips {ell(a*a, b*b, M)}?', x, f'Het middelpunt heeft {"xy"[i]} = {nl(M[i])}. Tel √{[a, b][i]**2} = {[a, b][i]} erbij op.', rtti='T2', fouten=fout(x, (M[i] + [a, b][i]**2, 'Neem nog de wortel.'), (-M[i] + [a, b][i], 'Let op het teken van het middelpunt.')))
def ks_split(R):
    n, m, p = nz(R, -5, 5), nz(R, -4, 4), R.choice([1, 2, 3]); q = 4*p; c = n*n + q*m; i = R.randrange(2)
    x = (m, n)[i]
    return gt('schuif', f'Een parabool heeft vergelijking y²{term(-2*n, "y")}{term(-q, "x")}{term(c, "")} = 0. Wat is de {"xy"[i]}-coördinaat van de top?', x, f'Splits het kwadraat af: {kw("y", n)} = {q}(x {"−" if m > 0 else "+"} {abs(m)}). De top is {k((m, n))}.', rtti='T2', fouten=fout(x, (-x, 'Let op het teken: kijk waar de haakjes nul worden.')))

def ks_t(R):
    a, b = twee(R, 2, 9); g = R.choice([20, 25, 35, 40, 50, 55, 70, 110, 130, 160, 200, 250, 290, 320]); i = R.randrange(2); f = (math.cos, math.sin)[i](math.radians(g)); w = [a, b][i]*f
    return gt('param', f'x = {a} cos t en y = {b} sin t. Bereken {"xy"[i]} bij t = {g}°. Rond af op één decimaal.', r(w, 1), f'{"xy"[i]} = {[a, b][i]} · {("cos", "sin")[i]} {g}° {ca(w, 1)}.', tol=.061, fouten=fout(r(w, 1), (r([a, b][i]*(math.sin, math.cos)[i](math.radians(g)), 1), 'Bij x hoort de cosinus, bij y de sinus.')))
def ks_tweg(R):
    a, b = twee(R, 2, 9)
    return mc('param', f'x = {a} cos t en y = {b} sin t. Welke vergelijking hoort daarbij?', [ell(a*a, b*b), ell(b*b, a*a), ell(a, b), hyp(a*a, b*b)], 0, 'cos t = x : ' + str(a) + ' en sin t = y : ' + str(b) + '. De kwadraten zijn samen 1.')
def ks_tpar(R):
    p = R.randint(1, 9)
    return gt('param', f'x = {term(p, "t²", True)} en y = {2*p}t. Dan is y² = … · x. Welk getal hoort op de puntjes?', 4*p, f'y² = {4*p*p}t² en x = {term(p, "t²", True)}. Dus y² = {4*p}x.', rtti='T2', fouten=fout(4*p, (4*p*p, f'Dit is het getal voor t². Deel nog door {p}.'), (2*p, 'Neem het kwadraat van y.')))

def ks_raakp(R):
    while True:
        q, y = 2*R.randint(1, 8), nz(R, -12, 12)
        if y*y % q == 0 and y*y//q <= 30: break
    x = y*y//q; w = q/2/y
    return gt('lijn', f'Punt P{k((x, y))} ligt op de parabool y² = {q}x. Wat is de helling van de raaklijn in P? Rond af op twee decimalen.', r(w, 2), f'De raaklijn is {term(y, "y", True)} = {q//2}(x + {x}). De helling is {q//2} : {h(y)} {ca(w, 2)}.', tol=.011, rtti='T2', fouten=fout(r(w, 2), (r(2*w, 2), 'Neem de helft van het getal voor x.'), (r(-w, 2), 'Let op het teken.')))
def ks_raake(R):
    a, b = R.randint(1, 5), R.randint(1, 5)
    while a == b: b = R.randint(1, 5)
    s, t = R.choice([-1, 1]), R.choice([-1, 1]); x, y, A, B = s*a, t*b, 2*a*a, 2*b*b; w = -(x*B)/(y*A)
    return gt('lijn', f'Punt P{k((x, y))} ligt op de ellips {ell(A, B)}. Wat is de helling van de raaklijn in P? Rond af op twee decimalen.', r(w, 2), f'De raaklijn is {h(x)}x/{A} + {h(y)}y/{B} = 1. Maak y vrij: de helling is {ca(w, 2).replace("≈ ", "").replace("= ", "")}.', tol=.011, rtti='T2', fouten=fout(r(w, 2), (r(-w, 2), 'Let op het teken.'), (r(1/w, 2), 'Deel door het getal voor y.')))
def ks_aantal(R):
    s = R.randrange(3)
    while True:
        q = 4*R.randint(1, 5); c = -q//4 if s == 1 else R.randint(-12, 8); D = q*q + 4*q*c
        if (D > 0) - (D < 0) == s - 1 + (0 if s != 1 else 0): break
    return mc('lijn', f'Hoeveel punten hebben de parabool y² = {q}x en de lijn y = x{term(-c, "")} samen?', ['geen', 'één', 'twee'], s, f'Invullen geeft y²{term(-q, "y")}{term(-q*c, "")} = 0. De discriminant is {nl(D)}.', 'T2')

BANK = dict(
    bid='kegelsneden', titel='Kegelsneden', pad='../wiskunde/kegelsneden.html', naam='Kegelsneden', oefen='?tab=oefen',
    jaren=[4, 5, 6], niveaus=['vwo'], doelgroep='vwo bovenbouw en hoger onderwijs',
    oms='Parabool, ellips en hyperbool: brandpunten, asymptoten, excentriciteit, parametervoorstellingen en raaklijnen.',
    lds=[('herken', 'Je kunt een kegelsnede herkennen aan de vergelijking.'), ('par', 'Je kunt het brandpunt en de richtlijn van een parabool berekenen.'), ('ell', 'Je kunt de halve assen en de brandpunten van een ellips berekenen.'),
         ('hyp', 'Je kunt de toppen, asymptoten en brandpunten van een hyperbool berekenen.'), ('stel', 'Je kunt de vergelijking opstellen en de excentriciteit berekenen.'), ('schuif', 'Je kunt werken met een verschoven kegelsnede.'),
         ('param', 'Je kunt rekenen met een parametervoorstelling.'), ('lijn', 'Je kunt een raaklijn en snijpunten met een lijn berekenen.')],
    fams=[ks_soort, ks_e_soort, ks_vlak, ks_p, ks_richt, ks_pf, ks_as, ks_c, ks_som, ks_top, ks_asym, ks_hc, ks_stelell, ks_e, ks_baan, ks_mid, ks_stop, ks_split, ks_t, ks_tweg, ks_tpar, ks_raakp, ks_raake, ks_aantal])
