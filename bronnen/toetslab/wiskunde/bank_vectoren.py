"""Oefentoets bij Vectoren en coördinaten. Elke familie is een generator; varianten.py maakt de versies."""
import math
from banken import mc, gt, jo
from varianten import nl, nd, ca, r

S = lambda g: math.sin(math.radians(g))
C = lambda g: math.cos(math.radians(g))
def a1(x): return r(x, 1)
def nz(R, a, b):
    while True:
        x = R.randint(a, b)
        if x: return x
def k(v): return f'({nl(v[0])}, {nl(v[1])})'
def h(x): return f'({nl(x)})' if x < 0 else nl(x)
def term(c, l, eerst=False):
    if c == 0: return ''
    t = ('−' if c < 0 else '') if eerst else (' − ' if c < 0 else ' + ')
    return t + ('' if abs(c) == 1 and l else nl(abs(c))) + l
def lijn(p, q, c): return f'{term(p, "x", True)}{term(q, "y")} = {nl(c)}'
def kw(l, c): return f'{l}²' if c == 0 else f'({l} {"−" if c > 0 else "+"} {abs(c)})²'
def cirk(M, q): return f'{kw("x", M[0])} + {kw("y", M[1])} = {q}'
def wort(q):
    w = math.isqrt(q)
    return f'√{q} = {w}' if w*w == q else f'√{q} {ca(math.sqrt(q), 1)}'

def vc_ab(R):
    A = [nz(R, -5, 5), nz(R, -5, 5)]; v = [nz(R, -7, 7), nz(R, -6, 6)]; B = [A[0]+v[0], A[1]+v[1]]; i = R.randrange(2)
    return gt('kental', f'A = {k(A)} en B = {k(B)}. Wat is het {["eerste", "tweede"][i]} kental van vector AB?', v[i], f'AB = B − A. Het {["eerste", "tweede"][i]} kental is {nl(B[i])} − {h(A[i])} = {nl(v[i])}.',
              fouten=[[-v[i], 'Dit hoort bij BA. Neem eindpunt min beginpunt.']])
def vc_eindpunt(R):
    A = [R.randint(-4, 5), R.randint(-4, 5)]; v = [nz(R, -6, 6), nz(R, -6, 6)]
    while abs(v[0]) == abs(v[1]): v[1] = nz(R, -6, 6)
    goed = [A[0]+v[0], A[1]+v[1]]
    return mc('kental', f'Vector {k(v)} begint in {k(A)}. Waar eindigt hij?', [k(goed), k([A[0]-v[0], A[1]-v[1]]), k([A[0]+v[1], A[1]+v[0]])], 0, f'Tel de kentallen op bij het beginpunt: {k(goed)}.', 'R')
def vc_som(R):
    a = [nz(R, -5, 6), nz(R, -5, 5)]; b = [nz(R, -5, 6), nz(R, -5, 5)]; p, q = R.choice([(2, 1), (3, 1), (1, -2), (2, -1), (3, -2), (1, -1)]); i = R.randrange(2); x = p*a[i] + q*b[i]
    naam = f'{"" if p == 1 else p}a {"−" if q < 0 else "+"} {"" if abs(q) == 1 else abs(q)}b'
    return gt('kental', f'a = {k(a)} en b = {k(b)}. Wat is het {["eerste", "tweede"][i]} kental van {naam}?', x, f'{p} · {h(a[i])} {"−" if q < 0 else "+"} {abs(q)} · {h(b[i])} = {nl(x)}.', rtti='T2',
              fouten=[[p*a[i] - q*b[i], 'Let op de plus of min tussen de vectoren.']] if b[i] else [])

def vc_lengte(R):
    v = [nz(R, -9, 9), nz(R, -9, 9)]; q = v[0]**2 + v[1]**2
    return gt('lengte', f'Bereken de lengte van vector {k(v)} op één decimaal.', a1(math.sqrt(q)), f'√({v[0]**2} + {v[1]**2}) = {wort(q)}.', tol=.061, fouten=[[q, 'Neem nog de wortel.'], [abs(v[0])+abs(v[1]), 'Tel de kwadraten op, niet de kentallen.']])
def vc_richting(R):
    v = [nz(R, -8, 8), nz(R, -8, 8)]; s = math.degrees(math.atan2(abs(v[1]), abs(v[0]))); x = math.degrees(math.atan2(v[1], v[0])) % 360
    hoe = ('links' if v[0] < 0 else 'rechts') + (' omlaag' if v[1] < 0 else ' omhoog')
    return gt('lengte', f'Bereken de richtingshoek van vector {k(v)}. Tel vanaf de positieve x-as, tegen de klok in, van 0° tot 360°. Rond af op één decimaal.', a1(x), f'De scherpe hoek met de x-as is tan⁻¹({abs(v[1])} : {abs(v[0])}) {ca(s, 1)}°. De pijl wijst naar {hoe}. De richtingshoek is dus {nd(x, 1)}°.',
              tol=.061, eenheid='°', rtti='T2', fouten=[[a1(s), f'Dit is de scherpe hoek. De pijl wijst naar {hoe}.']] if x > 90 else [[a1(90-s), 'Deel het tweede kental door het eerste.']])
def vc_kwadrant(R):
    v = [nz(R, -8, 8), nz(R, -8, 8)]; i = 0 if v[0] > 0 and v[1] > 0 else 1 if v[0] < 0 and v[1] > 0 else 2 if v[0] < 0 else 3
    return mc('lengte', f'Tussen welke waarden ligt de richtingshoek van vector {k(v)}?', ['0° en 90°', '90° en 180°', '180° en 270°', '270° en 360°'], i, f'De pijl gaat naar {"rechts" if v[0] > 0 else "links"} en {"omhoog" if v[1] > 0 else "omlaag"}.', 'R')

def vc_ontbind(R):
    F, al = R.choice([20, 40, 50, 60, 80, 120]), R.choice([15, 20, 25, 35, 40, 50, 55, 65, 70]); hor = R.random() < .5; x = F*(C(al) if hor else S(al))
    return gt('ontbind', f'Een kracht van {F} N maakt een hoek van {al}° met de grond. Hoe groot is het {"horizontale" if hor else "verticale"} deel? Rond af op één decimaal.', a1(x), f'{F} · {"cos" if hor else "sin"} {al}° {ca(x, 1)} N.',
              tol=.061, eenheid='N', fouten=[[a1(F*(S(al) if hor else C(al))), 'Horizontaal ligt aan de hoek: cosinus. Verticaal ligt ertegenover: sinus.']])
def vc_samen(R):
    a, b = R.randint(3, 12), R.randint(3, 12); x = math.hypot(a, b)
    return gt('ontbind', f'Een boot vaart met {a} km/u recht naar de overkant. De stroom duwt opzij met {b} km/u. Hoe snel gaat de boot echt? Rond af op één decimaal.', a1(x), f'√({a}² + {b}²) {ca(x, 1)} km/u.' if a*a+b*b != round(x)**2 else f'√({a}² + {b}²) = {round(x)} km/u.',
              tol=.061, eenheid='km/u', fouten=[[a+b, 'De snelheden staan loodrecht op elkaar. Gebruik Pythagoras.'], [a*a+b*b, 'Neem nog de wortel.']])
def vc_steiler(R):
    n = R.choice(['Een kind trekt een slee', 'Iemand trekt een kar', 'Een sleepboot trekt een ponton']); F = R.choice([40, 60, 80, 100])
    return jo('ontbind', f'{n} met een kracht van {F} N. Het touw hangt schuin omhoog. Juist of onjuist?', [['Hangt het touw steiler, dan wordt het horizontale deel kleiner.', True], [f'Het horizontale en het verticale deel zijn samen opgeteld altijd {F} N.', False], [f'Het horizontale deel is nooit groter dan {F} N.', True]],
              'De delen staan loodrecht op elkaar. Voor hun grootte geldt Pythagoras, niet gewoon optellen.')

def vc_inp(R):
    a = [nz(R, -7, 7), nz(R, -7, 7)]; b = [nz(R, -7, 7), nz(R, -7, 7)]; p, q = a[0]*b[0], a[1]*b[1]
    return gt('inp', f'a = {k(a)} en b = {k(b)}. Bereken het inproduct a · b.', p+q, f'{h(a[0])} · {h(b[0])} + {h(a[1])} · {h(b[1])} = {nl(p)} + {h(q)} = {nl(p+q)}.', fouten=[[p-q, 'Tel de twee producten op.']])
def vc_teken(R):
    i = R.randrange(3)
    while True:
        a = [nz(R, -6, 6), nz(R, -6, 6)]; b = [nz(R, -6, 6), nz(R, -6, 6)] if i != 1 else [-a[1]*R.choice([1, -1, 2]), 0]
        if i == 1: m = R.choice([1, -1, 2]); b = [-a[1]*m, a[0]*m]
        p = a[0]*b[0] + a[1]*b[1]
        if (i == 0 and p > 0 or i == 1 and p == 0 or i == 2 and p < 0) and a[0]*b[1] != a[1]*b[0]: break
    return mc('inp', f'Wat voor hoek maken a = {k(a)} en b = {k(b)}?', ['een scherpe hoek', 'een rechte hoek', 'een stompe hoek'], i, f'a · b = {nl(p)}. {["Positief: scherp.", "Nul: recht.", "Negatief: stomp."][i]}')
def vc_k(R):
    p, q, m = nz(R, -5, 5), nz(R, 1, 5), nz(R, -3, 3); x = -q*m*p
    return gt('inp', f'De vectoren ({nl(q)}, {nl(p*q)}) en (k, {nl(q*m)}) staan loodrecht op elkaar. Bereken k.', x, f'Het inproduct is 0: {q}k + {h(p*q)} · {h(q*m)} = 0. Dus k = {nl(x)}.', rtti='T2', fouten=[[-x, 'Let op het minteken.']])
def vc_hoek(R):
    while True:
        a = [nz(R, -6, 6), nz(R, -6, 6)]; b = [nz(R, -6, 6), nz(R, -6, 6)]; p = a[0]*b[0]+a[1]*b[1]; A, B = a[0]**2+a[1]**2, b[0]**2+b[1]**2; c = p/math.sqrt(A*B)
        if .05 < abs(c) < .97: break
    x = math.degrees(math.acos(c))
    return gt('inp', f'Bereken de hoek tussen a = {k(a)} en b = {k(b)} op één decimaal.', a1(x), f'cos(hoek) = {nl(p)} : (√{A} · √{B}) {ca(c, 3)}. De hoek {ca(x, 1)}°.', tol=.061, eenheid='°', rtti='T2', fouten=[[a1(180-x), 'Let op het teken van het inproduct.']])

def vc_normaal(R):
    while True:
        a, b = nz(R, -6, 6), nz(R, 1, 6)
        if abs(a) != b: break
    return mc('lijn', f'Een lijn heeft richtingsvector {k([a, b])}. Welke vector staat loodrecht op de lijn?', [k([b, a]), k([b, -a]), k([-a, -b])], 1, f'Verwissel de kentallen en verander één teken. Controle: {h(a)} · {h(b)} + {h(b)} · {h(-a)} = 0.')
def vc_t(R):
    A = [R.randint(-5, 5), R.randint(-5, 5)]; v = [nz(R, -4, 4), nz(R, -4, 4)]; t = R.choice([-3, -2, 2, 3, 4]); i = R.randrange(2); x = A[i]+t*v[i]
    return gt('lijn', f'Een lijn heeft vectorvoorstelling (x, y) = {k(A)} + t · {k(v)}. Bereken {"xy"[i]} bij t = {nl(t)}.', x, f'{"xy"[i]} = {nl(A[i])} + {h(t)} · {h(v[i])} = {nl(x)}.')
def vc_c(R):
    A = [nz(R, -5, 5), nz(R, -5, 5)]; p, q = R.randint(1, 5), nz(R, -5, 5); c = p*A[0]+q*A[1]
    return gt('lijn', f'De lijn {lijn(p, q, 0).replace("= 0", "= c")} gaat door {k(A)}. Bereken c.', c, f'Vul het punt in: {p} · {h(A[0])} + {h(q)} · {h(A[1])} = {nl(c)}.')
def vc_opgesteld(R):
    A = [nz(R, -4, 4), nz(R, -4, 4)]; v = R.choice([[1, 2], [2, 1], [3, 1], [1, 3], [2, 3], [3, 2]]); p, q = v[1], -v[0]; c = p*A[0]+q*A[1]; c2 = v[0]*A[0]+v[1]*A[1]; c3 = c + R.choice([1, 2, -1])
    return mc('lijn', f'Een lijn gaat door {k(A)} en heeft richtingsvector {k(v)}. Welke vergelijking hoort erbij?', [lijn(v[0], v[1], c2), lijn(p, q, c3), lijn(p, q, c)], 2, f'Een normaalvector is {k([p, q])}. Vul het punt in: c = {nl(c)}.', 'T2')

def vc_afstand(R):
    A = [R.randint(-6, 6), R.randint(-6, 6)]; v = [nz(R, -8, 8), nz(R, -8, 8)]; B = [A[0]+v[0], A[1]+v[1]]; q = v[0]**2+v[1]**2
    return gt('afstand', f'Bereken de afstand tussen A{k(A)} en B{k(B)} op één decimaal.', a1(math.sqrt(q)), f'AB = {k(v)}. De lengte is {wort(q)}.', tol=.061, fouten=[[q, 'Neem nog de wortel.']])
def vc_midden(R):
    A = [R.randint(-7, 7), R.randint(-7, 7)]; B = [A[0]+nz(R, -8, 8), A[1]+nz(R, -8, 8)]; i = R.randrange(2); x = (A[i]+B[i])/2
    return gt('afstand', f'M is het midden van A{k(A)} en B{k(B)}. Wat is de {"xy"[i]}-coördinaat van M?', x, f'({nl(A[i])} + {h(B[i])}) : 2 = {nl(x)}.', fouten=[[(B[i]-A[i])/2, 'Tel de coördinaten op en deel door 2.']] if A[i] else [])
def vc_puntlijn(R):
    p, q = R.choice([(3, 4), (4, 3), (4, -3), (3, -4), (6, 8), (5, 12)]); L = round(math.hypot(p, q)); d = R.randint(1, 5); P = [R.randint(-4, 5), R.randint(-4, 5)]; s = R.choice([1, -1]); c = p*P[0]+q*P[1]-s*d*L
    return gt('afstand', f'Bereken de afstand van P{k(P)} tot de lijn {lijn(p, q, c)}.', d, f'Vul P in: {nl(p*P[0]+q*P[1])} − {h(c)} = {nl(s*d*L)}. Deel {d*L} door √({p*p} + {q*q}) = {L}. De afstand is {d}.', rtti='T2', fouten=[[d*L, f'Deel nog door {L}, de lengte van de normaalvector.']])

def vc_cmid(R):
    M = [nz(R, -7, 7), nz(R, -7, 7)]
    while abs(M[0]) == abs(M[1]): M[1] = nz(R, -7, 7)
    rr = R.randint(2, 9)
    return mc('cirkel', f'Wat zijn het middelpunt en de straal van de cirkel {cirk(M, rr*rr)}?', [f'M{k(M)} en r = {rr}', f'M{k([-M[0], -M[1]])} en r = {rr}', f'M{k(M)} en r = {rr*rr}'], 0, f'Er staat x min de x van M. Rechts staat r² = {rr*rr}, dus r = {rr}.')
def vc_afsplits(R):
    M = [nz(R, -6, 6), nz(R, -6, 6)]; rr = R.randint(2, 7); c = M[0]**2+M[1]**2-rr*rr
    return gt('cirkel', f'Bereken de straal van de cirkel x² + y²{term(-2*M[0], "x")}{term(-2*M[1], "y")}{term(c, "")} = 0.', rr, f'{kw("x", M[0])} + {kw("y", M[1])} = {M[0]**2} + {M[1]**2} − {h(c)} = {rr*rr}. Dus r = {rr}.', rtti='T2', fouten=[[rr*rr, 'Dit is r². Neem nog de wortel.']])
def vc_raak(R):
    u = R.choice([[3, 4], [4, 3], [1, 2], [2, 1], [3, -2], [2, -3], [1, 3], [4, -1]]); M = [nz(R, -4, 4), nz(R, -4, 4)]; P = [M[0]+u[0], M[1]+u[1]]; c = u[0]*P[0]+u[1]*P[1]
    return gt('cirkel', f'Een cirkel heeft middelpunt M{k(M)} en gaat door P{k(P)}. De raaklijn in P is {lijn(u[0], u[1], 0).replace("= 0", "= c")}. Bereken c.', c, f'MP = {k(u)} is een normaalvector. Vul P in: {u[0]} · {h(P[0])} + {h(u[1])} · {h(P[1])} = {nl(c)}.', rtti='T2', fouten=[[u[0]*M[0]+u[1]*M[1], 'Vul P in, niet M. M ligt niet op de raaklijn.']])
def vc_ligging(R):
    r_, d = R.randint(2, 9), R.randint(1, 10); i = 0 if d > r_ else 1 if d == r_ else 2
    return mc('cirkel', f'Een cirkel heeft straal {r_}. De afstand van het middelpunt tot een lijn is {d}. Hoeveel punten hebben de lijn en de cirkel samen?', ['geen', 'één', 'twee'], i, f'De afstand is {["groter dan", "gelijk aan", "kleiner dan"][i]} de straal.', 'R')

def vc_poolx(R):
    q, f = R.randint(2, 12), R.choice([25, 40, 70, 110, 130, 160, 200, 230, 250, 280, 310, 340]); i = R.randrange(2); x = q*(C(f), S(f))[i]
    return gt('pool', f'Een punt heeft poolcoördinaten r = {q} en φ = {f}°. Bereken {"xy"[i]} op één decimaal.', a1(x), f'{"xy"[i]} = {q} · {("cos", "sin")[i]} {f}° {ca(x, 1)}.', tol=.061, fouten=[[a1(q*(S(f), C(f))[i]), 'Bij x hoort de cosinus, bij y de sinus.']])
def vc_poolr(R):
    v = [nz(R, -9, 9), nz(R, -9, 9)]; q = v[0]**2+v[1]**2
    return gt('pool', f'Een punt heeft coördinaten {k(v)}. Bereken de poolcoördinaat r op één decimaal.', a1(math.sqrt(q)), f'r = √({v[0]**2} + {v[1]**2}) = {wort(q)}.', tol=.061, fouten=[[q, 'Neem nog de wortel.']])
def vc_poolas(R):
    q = R.randint(2, 12); i = R.randrange(4); P = [[q, 0], [0, q], [-q, 0], [0, -q]][i]
    return mc('pool', f'Welke poolcoördinaten horen bij het punt {k(P)}?', [f'r = {q} en φ = {g}°' for g in (0, 90, 180, 270)], i, f'Het punt ligt op een as, op afstand {q} van O. De hoek is {90*i}°.', 'R')

BANK = dict(
    bid='vectoren', titel='Vectoren en coördinaten', pad='../wiskunde/vectoren.html', naam='Vectoren en coördinaten', oefen='?tab=oefen',
    jaren=[4, 5, 6], niveaus=['vwo'], doelgroep='vwo bovenbouw',
    oms='Rekenen met vectoren, het inproduct, lijnen, afstanden, cirkels en poolcoördinaten.',
    lds=[('kental', 'Je kunt vectoren aflezen, optellen en aftrekken.'), ('lengte', 'Je kunt de lengte en de richtingshoek van een vector berekenen.'), ('ontbind', 'Je kunt een vector ontbinden in twee loodrechte delen.'),
         ('inp', 'Je kunt het inproduct gebruiken voor een rechte of een andere hoek.'), ('lijn', 'Je kunt een lijn beschrijven met een richtingsvector of een normaalvector.'), ('afstand', 'Je kunt een afstand en een midden berekenen.'),
         ('cirkel', 'Je kunt werken met de vergelijking van een cirkel en een raaklijn.'), ('pool', 'Je kunt omrekenen tussen x en y en poolcoördinaten.')],
    fams=[vc_ab, vc_eindpunt, vc_som, vc_lengte, vc_richting, vc_kwadrant, vc_ontbind, vc_samen, vc_steiler, vc_inp, vc_teken, vc_k, vc_hoek, vc_normaal, vc_t, vc_c, vc_opgesteld, vc_afstand, vc_midden, vc_puntlijn, vc_cmid, vc_afsplits, vc_raak, vc_ligging, vc_poolx, vc_poolr, vc_poolas])
