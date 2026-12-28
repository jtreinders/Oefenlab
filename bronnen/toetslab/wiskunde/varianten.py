"""Extra versies (zelfde familie) voor de negen wiskundebanken (#752).
Elke generator krijgt een random.Random en geeft een vraag-dict terug.
De antwoorden worden hier uitgerekend en daarna gecontroleerd."""
import math, random, sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from banken import B, schrijf, mc, gt, jo

N_EXTRA = 4

def r(x, d=1):
    """Afronden zoals op school: een 5 gaat naar boven. De kleine marge vangt binaire resten op (57 / 400 = 14,25%)."""
    y = math.floor(abs(x) * 10**d + 0.5 + 1e-9) / 10**d
    return -y if x < 0 else y
def nl(x, d=None):
    """Getal in Nederlandse schrijfwijze: komma, echt minteken en spaties vanaf 10 000."""
    if d is not None: x = r(x, d)
    if abs(x - round(x)) < 1e-9 and (x == 0 or abs(x) > 0.5):
        k = int(round(x)); s = f'{k:,}'.replace(',', ' ') if abs(k) >= 10000 else str(k)
    else: s = ('%.*f' % (10 if abs(x) < 1e-3 else 6, x)).rstrip('0').rstrip('.')
    return s.replace('-', '−').replace('.', ',')
def nd(x, d):
    """Afgerond met precies d decimalen: 14 op één decimaal is 14,0."""
    return f'{r(x, d):.{d}f}'.replace('-', '−').replace('.', ',')
def ca(x, d):
    """'= 5' als het getal precies uitkomt, anders '≈ 4,98' met het gevraagde aantal decimalen."""
    return f'= {nl(x)}' if abs(x - r(x, d)) < 1e-9 else f'≈ {nd(x, d)}'
def eur(x):
    """Bedrag: hele euro's kaal, anders met centen."""
    return nl(x) if abs(x - round(x)) < 1e-9 else nd(x, 2)
def sg(k, txt='', eerste=False):
    """term met teken: sg(-3,'x') -> ' − 3x'; coëfficiënt 1 weglaten bij een letter."""
    if k == 0: return ''
    a = abs(k); kern = (txt if a == 1 and txt else nl(a) + txt)
    if eerste: return ('−' if k < 0 else '') + kern
    return (' − ' if k < 0 else ' + ') + kern
def poly(a, b, c, naam='f(x)'):
    s = sg(a, 'x²', True) + sg(b, 'x', a == 0) + sg(c, '', a == 0 and b == 0)
    return f'{naam} = {s or "0"}'
def hk(d): return 'x' if d == 0 else f'(x {"−" if d > 0 else "+"} {nl(abs(d))})'
def coef(a): return '' if a == 1 else '−' if a == -1 else nl(a)
def nz(rng, lo, hi, niet=(0,)):
    while True:
        k = rng.randint(lo, hi)
        if k not in niet: return k

G = {}
def gen(bank, nr):
    def d(f): G[(bank, nr)] = f; return f
    return d

# ---------------- parabolen ----------------
@gen('parabolen', 1)
def _(R):
    b, c, x = nz(R, -5, 5), R.randint(-6, 6), R.choice([-3, -2, 2, 3])
    y = x*x + b*x + c
    return gt('fw', f'{poly(1,b,c)}. Bereken f({nl(x)}).', y,
              f'({nl(x)})² {"−" if b*x<0 else "+"} {nl(abs(b*x))} {"−" if c<0 else "+"} {nl(abs(c))} = {nl(y)}.',
              fouten=[[-x*x+b*x+c, f'Let op: ({nl(x)})² = {nl(x*x)}.']] if -x*x+b*x+c != y else None)
@gen('parabolen', 2)
def _(R):
    a, c, x = R.choice([-3, -2, 2, 3]), R.randint(-8, 8), R.choice([2, 3, 4])
    y = a*x*x + c
    return gt('fw', f'{poly(a,0,c)}. Bereken f({nl(x)}).', y, f'{nl(a)} · {nl(x)}² {"−" if c<0 else "+"} {nl(abs(c))} = {nl(a)} · {nl(x*x)} {"−" if c<0 else "+"} {nl(abs(c))} = {nl(y)}.',
              fouten=[[(a*x)**2+c, 'Eerst kwadrateren, dan keer a.']])
@gen('parabolen', 3)
def _(R):
    a, b, c = R.choice([-3, -2, -0.5]), R.randint(-5, 5), R.randint(-5, 5)
    o = [poly(a, b, c, 'y'), poly(-a, R.randint(-5, 5), R.randint(-5, 5), 'y'), f'y = {coef(abs(a))}(x − {R.randint(1,4)})² + {R.randint(1,5)}']
    return mc('vorm', 'Welke parabool is een bergparabool?', o, 0, 'Bij een negatieve a is het een bergparabool.', 'R')
@gen('parabolen', 4)
def _(R):
    a, b, c = R.choice([2, -1, 3, -2]), R.randint(-7, 7), nz(R, -9, 9)
    return gt('vorm', f'In welk punt snijdt {poly(a,b,c,"y")} de y-as? Geef de y-coördinaat.', c, f'Bij x = 0 blijft c = {nl(c)} over.', rtti='R')
@gen('parabolen', 5)
def _(R):
    a, xt, c = R.choice([1, 2, 3, -1, -2]), nz(R, -4, 4), R.randint(-6, 6)
    b = -2*a*xt
    f = [[-xt, 'Je vergat het minteken: x = −b : 2a.']]
    if abs(a) != 1: f.append([2*xt, 'Deel door 2a, niet door a.'])
    return gt('top', f'Bereken de x-coördinaat van de top van {poly(a,b,c)}.', xt, f'x-top = −b : 2a = {nl(-b)} : {nl(2*a)} = {nl(xt)}.', fouten=f)
@gen('parabolen', 6)
def _(R):
    xt, c = nz(R, -4, 4), R.randint(-6, 6)
    b = -2*xt; y = xt*xt + b*xt + c
    return gt('top', f'Bereken de y-coördinaat van de top van {poly(1,b,c)}.', y,
              f'x-top = {nl(-b)} : 2 = {nl(xt)}; f({nl(xt)}) = {nl(xt*xt)} {"−" if b*xt<0 else "+"} {nl(abs(b*xt))} {"−" if c<0 else "+"} {nl(abs(c))} = {nl(y)}.')
@gen('parabolen', 7)
def _(R):
    while True:
        d, e = nz(R, -6, 6), nz(R, -6, 6)
        if d != e and (d+e) % 2 == 0: break
    a = R.choice([-3, -2, -1, 2, 3])
    return gt('nul', f'f(x) = {coef(a)}{hk(d)}{hk(e)}. Bereken de x-coördinaat van de top.', (d+e)//2,
              f'Midden tussen {nl(d)} en {nl(e)}: ({nl(d)} + {nl(e)}) : 2 = {nl((d+e)//2)}.')
@gen('parabolen', 8)
def _(R):
    d, e = nz(R, -6, 6), nz(R, -6, 6)
    while e == d or e == -d: e = nz(R, -6, 6)
    a = R.choice([-1, 2, -2, 3])
    o = [f'x = {nl(d)} en x = {nl(e)}', f'x = {nl(-d)} en x = {nl(-e)}', f'x = {nl(next(k for k in (a, -a, 7) if k not in (d, e)))}, x = {nl(d)} en x = {nl(e)}']
    return mc('nul', f'Wat zijn de nulpunten van f(x) = {coef(a)}{hk(d)}{hk(e)}?', o, 0,
              f'Elk haakje is 0: {hk(d)[1:-1]} = 0 geeft x = {nl(d)}, {hk(e)[1:-1]} = 0 geeft x = {nl(e)}.', 'R')
@gen('parabolen', 9)
def _(R):
    a, p, q = R.choice([-3, -2, 2, 3, -1]), nz(R, -5, 5), nz(R, -8, 8)
    o = [f'({nl(p)}, {nl(q)})', f'({nl(-p)}, {nl(q)})', f'({nl(-p)}, {nl(-q)})']
    return mc('topvorm', f'Wat is de top van y = {coef(a)}{hk(p)}² {"−" if q<0 else "+"} {nl(abs(q))}?', o, 0,
              f'Bij a(x − p)² + q is de top (p, q). {hk(p)} hoort bij p = {nl(p)}.', 'R')
@gen('parabolen', 10)
def _(R):
    a, p, q = R.choice([0.5, 2, 3, -2, -0.5]), nz(R, -5, 5), nz(R, -6, 6)
    return jo('topvorm', f'y = {coef(a)}{hk(p)}² {"−" if q<0 else "+"} {nl(abs(q))}. Juist of onjuist?',
              [[f'De parabool is smaller dan y = x².', abs(a) > 1], [f'De top is ({nl(p)}, {nl(q)}).', True], ['Het is een dalparabool.', a > 0]],
              f'a = {nl(a)}: {"smaller" if abs(a)>1 else "breder"} dan y = x², {"dal" if a>0 else "berg"}parabool, top ({nl(p)}, {nl(q)}).')
@gen('parabolen', 11)
def _(R):
    d, e = nz(R, -4, 4), nz(R, -4, 4)
    while e == d: e = nz(R, -4, 4)
    a = R.choice([-3, -2, -1, 1, 2, 3]); y0 = a*d*e
    return gt('opst', f'Een parabool heeft nulpunten {nl(d)} en {nl(e)} en gaat door (0, {nl(y0)}). Bereken a in y = a{hk(d)}{hk(e)}.', a,
              f'{nl(y0)} = a · {nl(-d)} · {nl(-e)} = {nl(d*e)}a, dus a = {nl(a)}.', rtti='T2')
@gen('parabolen', 12)
def _(R):
    p, q, k = nz(R, -4, 4), nz(R, -5, 5), R.choice([-2, -1, 1, 2, 3])
    a = R.choice([-3, -2, -1, 1, 2, 3]); x, y = p+k, q + a*k*k
    return gt('opst', f'Een parabool heeft top ({nl(p)}, {nl(q)}) en gaat door ({nl(x)}, {nl(y)}). Bereken a in y = a{hk(p)}² {"−" if q<0 else "+"} {nl(abs(q))}.', a,
              f'{nl(y)} = a · {nl(k*k)} {"−" if q<0 else "+"} {nl(abs(q))}, dus {nl(y-q)} = {nl(k*k)}a en a = {nl(a)}.', rtti='T2')

# ---------------- pythagoras ----------------
TRIPELS = [(3,4,5),(6,8,10),(5,12,13),(9,12,15),(8,15,17),(12,16,20),(7,24,25),(20,21,29)]
DRIEHOEKEN = [('A','B','C'),('P','Q','R'),('K','L','M'),('D','E','F')]
@gen('pythagoras', 1)
def _(R):
    X, Y, Z = R.choice(DRIEHOEKEN); recht = R.choice([X, Y, Z]); a, b = [p for p in (X, Y, Z) if p != recht]
    o = [a+recht, b+recht, a+b]
    return mc('schuin', f'In driehoek {X}{Y}{Z} is hoek {recht} recht. Welke zijde is de schuine zijde?', o, 2, 'De schuine zijde ligt tegenover de rechte hoek.', 'R')
@gen('pythagoras', 2)
def _(R):
    X, Y, Z = R.choice(DRIEHOEKEN); recht = R.choice([X, Y, Z]); a, b = [p for p in (X, Y, Z) if p != recht]
    z = lambda u, v: ''.join(sorted(u+v))
    o = [f'{z(a,recht)}² + {z(b,recht)}² = {z(a,b)}²', f'{z(a,recht)}² + {z(a,b)}² = {z(b,recht)}²', f'{z(b,recht)}² + {z(a,b)}² = {z(a,recht)}²']
    return mc('schuin', f'In driehoek {X}{Y}{Z} is hoek {recht} recht. Welke formule klopt?', o, 0, f'{z(a,b)} ligt tegenover hoek {recht}: dat is de schuine zijde.', 'R')
@gen('pythagoras', 3)
def _(R):
    a, b, c = R.choice(TRIPELS)
    if R.random() < .5: a, b = b, a
    return gt('c', f'Hoek C is recht, AC = {a} en BC = {b}. Bereken AB.', c, f'AB² = {a*a} + {b*b} = {c*c}, AB = {c}.',
              fouten=[[a+b, 'Je telde de zijden op. Tel de kwadraten op.'], [c*c, 'Neem nog de wortel.']])
@gen('pythagoras', 4)
def _(R):
    while True:
        a, b = R.randint(2, 11), R.randint(2, 11)
        c = math.sqrt(a*a+b*b)
        if abs(c-round(c)) > 0.05: break
    return gt('c', f'Hoek C is recht, AC = {a} en BC = {b}. Bereken AB op één decimaal.', r(c), f'AB = √({a*a} + {b*b}) = √{a*a+b*b} {ca(c, 1)}.')
@gen('pythagoras', 5)
def _(R):
    a, b, c = R.choice(TRIPELS)
    if R.random() < .5: a, b = b, a
    return gt('a', f'Hoek C is recht, AB = {c} en BC = {a}. Bereken AC.', b, f'AC² = {c*c} − {a*a} = {b*b}, AC = {b}.',
              fouten=[[r(math.sqrt(c*c+a*a)), 'Bij een rechthoekszijde trek je af.']])
@gen('pythagoras', 6)
def _(R):
    while True:
        c, a = R.randint(6, 15), R.randint(2, 12)
        if a < c and abs(math.sqrt(c*c-a*a) % 1) > 0.05: break
    v = math.sqrt(c*c-a*a)
    return gt('a', f'Hoek R is recht, PQ = {c} en QR = {a}. Bereken PR op één decimaal.', r(v), f'PR = √({c*c} − {a*a}) = √{c*c-a*a} {ca(v, 1)}.')
def _recht(R):
    if R.random() < .5:
        a, b, c = R.choice(TRIPELS); return a, b, c, True
    while True:
        a, b = R.randint(3, 12), R.randint(4, 15); c = round(math.sqrt(a*a+b*b)) + R.choice([-1, 1])
        if c > b and c*c != a*a+b*b: return a, b, c, False
@gen('pythagoras', 7)
def _(R):
    a, b, c, ok = _recht(R)
    return mc('recht', f'Een driehoek heeft zijden {a}, {b} en {c}. Is hij rechthoekig?', ['ja', 'nee'], 0 if ok else 1,
              f'{a}² + {b}² = {a*a+b*b} en {c}² = {c*c}. {"Gelijk, dus rechthoekig." if ok else "Niet gelijk."}', 'T1')
G[('pythagoras', 8)] = G[('pythagoras', 7)]
@gen('pythagoras', 9)
def _(R):
    L, d = R.choice([3, 4, 5, 6, 7]), R.choice([0.8, 1.2, 1.5, 1.6, 1.8, 2])
    h = math.sqrt(L*L-d*d)
    return gt('toep', f'Een ladder van {L} m staat tegen een muur. De voet staat {nl(d)} m van de muur. Hoe hoog komt de ladder? Rond af op één decimaal.', r(h),
              f'√({L*L} − {nl(d*d)}) = √{nl(L*L-d*d)} {ca(h, 1)}.', eenheid='m', rtti='T2')
@gen('pythagoras', 10)
def _(R):
    a, b, c = R.choice(TRIPELS[:5]); x1, y1 = R.randint(-3, 3), R.randint(-3, 3)
    sx, sy = R.choice([1, -1]), R.choice([1, -1])
    return gt('toep', f'Bereken de afstand tussen A({nl(x1)}, {nl(y1)}) en B({nl(x1+sx*a)}, {nl(y1+sy*b)}).', c,
              f'Horizontaal {a}, verticaal {b}: √({a*a} + {b*b}) = {c}.', rtti='T2')
@gen('pythagoras', 11)
def _(R):
    l, b, h = R.randint(3, 9), R.randint(2, 7), R.randint(2, 10)
    d = math.sqrt(l*l+b*b+h*h)
    return gt('ruimte', f'Balk ABCD.EFGH heeft AB = {l}, BC = {b} en BF = {h}. Bereken AG op één decimaal.', r(d),
              f'AC² = {l*l} + {b*b} = {l*l+b*b}; AG² = {l*l+b*b} + {h*h} = {l*l+b*b+h*h}; AG {ca(d, 1)}.', rtti='T2')

# ---------------- goniometrie ----------------
S, C, T = (lambda g: math.sin(math.radians(g))), (lambda g: math.cos(math.radians(g))), (lambda g: math.tan(math.radians(g)))
deg = math.degrees
@gen('goniometrie', 1)
def _(R):
    X, Y, Z = R.choice(DRIEHOEKEN); h = R.choice([X, Y]); andere = Y if h == X else X
    z = lambda u, v: ''.join(sorted(u+v))
    return mc('zijden', f'In driehoek {X}{Y}{Z} is hoek {Z} recht. Welke zijde is de aanliggende rechthoekszijde van hoek {h}?',
              [z(andere, Z), z(h, Z), z(X, Y)], 1, f'{z(h,Z)} zit vast aan hoek {h} en aan de rechte hoek.', 'R')
@gen('goniometrie', 2)
def _(R):
    f, t, w = R.choice([('cos', 'aanliggend / schuin', 'CAS'), ('tan', 'overstaand / aanliggend', 'TOA'), ('sin', 'overstaand / schuin', 'SOS')])
    o = ['overstaand / schuin', 'aanliggend / schuin', 'overstaand / aanliggend']
    return mc('zijden', f'Welke verhouding is {f} A?', o, o.index(t), f'{w}: {f} = {t.replace(" / ", " : ")}.', 'R')
@gen('goniometrie', 3)
def _(R):
    p = R.choice([2, 3, 4, 5, 6, 8, 12]); run = R.choice([200, 250, 400, 500, 800])
    return gt('helling', f'Een weg stijgt {nl(p*run/100)} m over {run} m horizontaal. Hoeveel procent is de helling?', p,
              f'{nl(p*run/100)} : {run} = {nl(p/100)} = {p}%.', eenheid='%')
@gen('goniometrie', 4)
def _(R):
    p = R.choice([5, 6, 10, 12, 15, 20]); g = deg(math.atan(p/100))
    return gt('helling', f'Een helling is {p}%. Bereken de hellingshoek op één decimaal.', r(g), f'tan⁻¹({nl(p/100)}) {ca(g, 1)}°.', eenheid='°',
              fouten=[[p, f'{p}% is geen hoek van {p}°. Gebruik tan⁻¹.']])
@gen('goniometrie', 5)
def _(R):
    a, b = R.choice([25, 30, 35, 40, 55, 62]), R.randint(4, 12); v = T(a)*b
    return gt('tan', f'Hoek C is recht, ∠A = {a}° en AC = {b}. Bereken BC op één decimaal.', r(v), f'BC = tan {a}° × {b} {ca(v, 1)}.',
              fouten=[[r(b/T(a)), 'De onbekende staat boven de streep: vermenigvuldig.']])
@gen('goniometrie', 6)
def _(R):
    a, b = R.choice([28, 36, 50, 58, 65]), R.randint(4, 12); v = b/T(a)
    return gt('tan', f'Hoek C is recht, ∠A = {a}° en BC = {b}. Bereken AC op één decimaal.', r(v), f'AC = {b} : tan {a}° {ca(v, 1)}.',
              fouten=[[r(b*T(a)), 'AC staat onder de streep: deel door tan A.']])
@gen('goniometrie', 7)
def _(R):
    a, c = R.choice([32, 38, 44, 52, 60]), R.randint(6, 15); v = S(a)*c
    return gt('sincos', f'Hoek C is recht, ∠A = {a}° en AB = {c}. Bereken BC op één decimaal.', r(v), f'BC = sin {a}° × {c} {ca(v, 1)}.',
              fouten=[[r(C(a)*c), 'Dat is AC (cosinus). BC is overstaand: sinus.']])
@gen('goniometrie', 8)
def _(R):
    a, b = R.choice([22, 34, 41, 48, 57]), R.randint(5, 12); v = b/C(a)
    return gt('sincos', f'Hoek C is recht, ∠A = {a}° en AC = {b}. Bereken AB op één decimaal.', r(v),
              f'cos {a}° = {b} / AB, dus AB = {b} : cos {a}° {ca(v, 1)}.', fouten=[[r(b*C(a)), 'AB staat onder de streep: deel door cos A.']])
@gen('goniometrie', 9)
def _(R):
    while True:
        o, s = R.randint(2, 9), R.randint(5, 14)
        if o < s: break
    g = deg(math.asin(o/s))
    return gt('hoek', f'Hoek C is recht, BC = {o} en AB = {s}. Bereken ∠A op één decimaal.', r(g), f'sin A = {o}/{s}, ∠A = sin⁻¹({o}/{s}) {ca(g, 1)}°.',
              eenheid='°', fouten=[[r(90-g), 'Dat is ∠B. Kijk vanuit hoek A.']])
@gen('goniometrie', 10)
def _(R):
    L, d = R.choice([3, 4, 5, 6]), R.choice([0.8, 1, 1.2, 1.5])
    g = deg(math.acos(d/L))
    return gt('hoek', f'Een ladder van {L} m staat {nl(d)} m van de muur. Bereken de hoek met de grond op één decimaal.', r(g),
              f'cos α = {nl(d)} / {L}, α = cos⁻¹({nl(d/L,3)}) {ca(g, 1)}°.', eenheid='°', rtti='T2')
@gen('goniometrie', 11)
def _(R):
    l, b, h = R.choice([(6,8,10),(9,12,15),(5,12,13),(8,15,17)])[0], None, None
    a, b2, c = R.choice([(6,8,10),(9,12,15),(5,12,13),(8,15,17),(3,4,5)])
    h = R.randint(3, 12); g = deg(math.atan(h/c))
    return gt('ruimte', f'Balk ABCD.EFGH: AB = {a}, BC = {b2}, CG = {h}. Bereken ∠GAC op één decimaal.', r(g),
              f'AC = {c}; tan ∠GAC = {h}/{c}; ∠GAC {ca(g, 1)}°.', eenheid='°', rtti='T2')

# ---------------- gelijkvormigheid ----------------
@gen('gelijkvormigheid', 1)
def _(R):
    k, a = R.choice([1.5, 2, 2.5, 3, 4, 0.5]), R.choice([2, 4, 6, 8])
    return gt('factor', f'Driehoek PQR is een vergroting van ABC. AB = {a} en PQ = {nl(a*k)}. Wat is de vergrotingsfactor?', k,
              f'{nl(a*k)} : {a} = {nl(k)}.', fouten=[[r(1/k, 3), 'Omgekeerd: nieuw gedeeld door oud.']] if k != 1 else None)
@gen('gelijkvormigheid', 2)
def _(R):
    k, a = R.choice([1.5, 2.5, 3, 0.5, 4]), R.choice([4, 6, 8, 10])
    return gt('factor', f'Driehoek PQR is een vergroting van driehoek ABC met factor {nl(k)}. BC = {a}. Hoe lang is QR?', k*a, f'{nl(k)} × {a} = {nl(k*a)}.')
@gen('gelijkvormigheid', 3)
def _(R):
    while True:
        a, b, c = R.randint(2, 9), R.randint(2, 12), R.randint(3, 15)
        if a != b and (b*c) % a == 0: break
    return gt('tabel', f'In een verhoudingstabel staat in de bovenste rij {a} en {b}. In de onderste rij staat {c} en x. Bereken x.', b*c//a, f'{a}x = {b} · {c} = {b*c}, x = {nl(b*c//a)}.')
@gen('gelijkvormigheid', 4)
def _(R):
    s = R.choice(['F', 'Z', 'O'])
    t = {'F': ('aan dezelfde kant van de snijlijn, op dezelfde plek bij elke evenwijdige lijn', 0, 'F-hoeken: dezelfde plek bij elke lijn.'),
         'Z': ('aan verschillende kanten van de snijlijn tussen de evenwijdige lijnen', 1, 'Z-hoeken: aan verschillende kanten, tussen de lijnen.'),
         'O': ('tegenover elkaar bij één snijpunt', 2, 'Overstaande hoeken liggen tegenover elkaar bij één snijpunt.')}[s]
    return mc('hoeken', f'Twee evenwijdige lijnen en een snijlijn. Hoeken die {t[0]} liggen, heten …', ['F-hoeken', 'Z-hoeken', 'overstaande hoeken'], t[1], t[2], 'R')
@gen('gelijkvormigheid', 5)
def _(R):
    a = R.choice([35, 48, 72, 104, 118, 140])
    return gt('hoeken', f'Bij twee evenwijdige lijnen is een hoek {a}°. Hoe groot is de hoek ernaast op dezelfde lijn?', 180-a, f'Samen 180°: 180 − {a} = {180-a}°.', eenheid='°')
@gen('gelijkvormigheid', 7)
def _(R):
    k, sa, ab = R.choice([1.5, 2, 2.5, 3]), R.choice([2, 4, 6]), R.choice([3, 4, 5, 6, 8])
    return gt('zand', f'AC en BD snijden elkaar in S en AB ∥ CD (een zandloper). SA = {sa}, SC = {nl(sa*k)} en AB = {ab}. Bereken CD.', k*ab, f'Factor {nl(k)}: CD = {nl(k*ab)}.')
@gen('gelijkvormigheid', 8)
def _(R):
    ad, k, de = R.choice([2, 3, 4, 5]), R.choice([2, 3, 4]), R.choice([3, 4, 5, 6])
    ab, bc = ad*k, de*k
    return gt('snavel', f'In driehoek ABC ligt D op AB en E op AC, met DE ∥ BC. AD = {ad}, AB = {ab}, BC = {bc}. Bereken DE.', de, f'Factor {ad}/{ab}: DE = {bc} : {k} = {de}.',
              fouten=[[bc*ad/(ab-ad), 'AD hoort bij AB, niet bij DB.']])
@gen('gelijkvormigheid', 9)
def _(R):
    while True:
        db, de, bc = R.randint(2, 8), R.randint(2, 7), R.randint(4, 12)
        if bc > de and (de*db) % (bc-de) == 0: break
    x = de*db//(bc-de)
    return gt('x', f'In driehoek ABC ligt D op AB en E op AC, met DE ∥ BC. AD = x, DB = {db}, DE = {de}, BC = {bc}. Bereken x.', x,
              f'x : (x + {db}) = {de} : {bc} → {bc}x = {de}x + {de*db} → {f"{bc-de}x = {de*db} → " if bc-de > 1 else ""}x = {x}.', rtti='T2')
@gen('gelijkvormigheid', 10)
def _(R):
    ab, ta, k = R.choice([8, 10, 12]), R.choice([5, 6, 8, 10]), R.choice([0.25, 0.4, 0.5, 0.75])
    return gt('ruimte', f'In piramide T.ABCD ligt P op TA en Q op TB, met PQ ∥ AB. AB = {ab}, TA = {ta} en TP = {nl(ta*k)}. Bereken PQ.', ab*k,
              f'Factor {nl(ta*k)}/{ta} = {nl(k)}: PQ = {nl(ab*k)}.', rtti='T2')

# ---------------- herleiden ----------------
def ops(R, goed, fout):
    return [goed] + fout
@gen('herleiden', 1)
def _(R):
    a, b = R.randint(2, 6), R.randint(2, 9); s = R.choice([1, -1])
    lin = lambda p, q: f'{coef(p)}x{sg(q)}'
    if s > 0: q, g, f1, f2 = f'{a}(x − {b})', lin(a, -a*b), lin(a, -b), lin(a, a*b)
    else: q, g, f1, f2 = f'−{a}(x − {b})', lin(-a, a*b), lin(-a, -a*b), lin(a, -a*b)
    return mc('haak', f'{q} = …', [g, f1, f2], 0, f'Vermenigvuldig beide termen met {nl(s*a)}.', 'T1')
@gen('herleiden', 2)
def _(R):
    p, q = nz(R, -6, 6), nz(R, -6, 6)
    while p + q == 0: q = nz(R, -6, 6)
    g = 'x²' + sg(p+q, 'x') + sg(p*q)
    return mc('twee', f'{hk(-p)}{hk(-q)} = …', [g, 'x²' + sg(p*q), 'x²' + sg(-(p+q), 'x') + sg(p*q)], 0,
              f'x² {sg(q,"x").strip()} {sg(p,"x").strip()} {sg(p*q).strip()}.', 'T1')
@gen('herleiden', 3)
def _(R):
    a = R.randint(2, 9); s = R.choice([1, -1])
    return mc('merk', f'{hk(-s*a)}² = …', ['x²' + sg(2*s*a, 'x') + sg(a*a), f'x² + {a*a}', 'x²' + sg(s*a, 'x') + sg(a*a)], 0,
              '(a ± b)² = a² ± 2ab + b².', 'T1')
@gen('herleiden', 4)
def _(R):
    a = R.randint(2, 12)
    return mc('merk', f'(x + {a})(x − {a}) = …', [f'x² − {a*a}', f'x² + {a*a}', f'x² − {2*a}x − {a*a}'], 0, '(a + b)(a − b) = a² − b².', 'T1')
@gen('herleiden', 5)
def _(R):
    a = R.randint(2, 9); s = R.choice([1, -1])
    return mc('breuk', f'(x² − {a*a}) / {hk(s*a)} = …', [hk(-s*a)[1:-1], hk(s*a)[1:-1], f'x − {a*a}'], 0,
              f'x² − {a*a} = (x + {a})(x − {a}).', 'T1')
@gen('herleiden', 6)
def _(R):
    b = R.choice([2, 4, 5, 8]); x = R.choice([1.5, 2.5, 3, 4.5, 6, 7])
    a = b*x
    return gt('gebr', f'Los op: {nl(a)} / x = {b}.', x, f'{b}x = {nl(a)}, x = {nl(x)}.')
@gen('herleiden', 7)
def _(R):
    c, b, x = R.randint(1, 6), R.choice([2, 3, 4, 5]), R.randint(-2, 6)
    while x + c == 0: x = R.randint(-2, 6)
    a = b*(x+c)
    return gt('gebr', f'Los op: {nl(a)} / (x + {c}) = {b}.', x, f'{b}(x + {c}) = {nl(a)}, x + {c} = {nl(x+c)}, x = {nl(x)}.')
@gen('herleiden', 8)
def _(R):
    k, m = R.choice([2, 3, 4, 5, 6]), R.choice([2, 3, 5, 6, 7])
    return mc('wortel', f'√{k*k*m} = …', [f'{k}√{m}', f'{m}√{k}', f'{k*k}√{m}'], 0, f'{k*k*m} = {k*k} · {m}, √{k*k} = {k}.', 'T1')
@gen('herleiden', 9)
def _(R):
    m, n = R.choice([2, 3, 5]), R.choice([2, 3, 4])
    return mc('wortel', f'{n*m} / √{m} = …', [f'{n}√{m}', f'{m}√{n}', f'√{n}'], 0, f'{n*m}√{m} / {m} = {n}√{m}.', 'T1')
@gen('herleiden', 10)
def _(R):
    c, k = nz(R, -5, 9), R.randint(2, 8)
    return gt('wvgl', f'Los op: √(x {"+" if c>=0 else "−"} {abs(c)}) = {k}.', k*k-c, f'x {"+" if c>=0 else "−"} {abs(c)} = {k*k}, x = {nl(k*k-c)}.')
@gen('herleiden', 11)
def _(R):
    c, k = R.randint(1, 9), R.randint(2, 6)
    return mc('wvgl', f'√(x + {c}) = −{k}. Wat is de oplossing?', [f'x = {nl(k*k-c)}', f'x = {k*k+c}', 'geen oplossing'], 2, 'Een wortel is nooit negatief.', 'I')
@gen('herleiden', 12)
def _(R):
    p, r_ = nz(R, -6, 6), R.randint(-9, 9)
    return gt('afspl', f'x² {sg(2*p,"x").strip()} {sg(r_).strip()} = {hk(-p)}² + q. Bereken q.'.replace('  ', ' '), r_-p*p,
              f'{hk(-p)}² = x² {sg(2*p,"x").strip()} + {p*p}; {nl(r_)} − {p*p} = {nl(r_-p*p)}.')

# ---------------- ongelijkheden ----------------
def ong(R, rel):
    a, x = R.randint(2, 5), nz(R, -5, 5); b = R.randint(-8, 8); c = -a*x + b
    om = {'<': '>', '>': '<', '≤': '≥', '≥': '≤'}
    return a, b, c, x, om[rel]
@gen('ongelijkheden', 1)
def _(R):
    rel = R.choice(['<', '>', '≤']); a, b, c, x, om = ong(R, rel)
    return mc('lin', f'Los op: −{a}x {sg(b).strip()} {rel} {nl(c)}.', [f'x {om} {nl(x)}', f'x {rel} {nl(x)}', f'x {om} {nl(-x)}'], 0,
              f'−{a}x {rel} {nl(c-b)}; delen door −{a}: teken om: x {om} {nl(x)}.', 'T1')
@gen('ongelijkheden', 2)
def _(R):
    a, b, x = R.randint(4, 8), R.randint(1, 3), nz(R, -4, 6); p = R.randint(-6, 6); q = (a-b)*x + p
    rel = R.choice(['≥', '<'])
    om = {'≥': '≤', '<': '>'}[rel]
    return mc('lin', f'Los op: {a}x {sg(p).strip()} {rel} {coef(b)}x {sg(q).strip()}.'.replace(' + 0', ''), [f'x {rel} {nl(x)}', f'x {om} {nl(x)}', f'x {rel} {nl(q-p)}'], 0,
              f'{a-b}x {rel} {nl((a-b)*x)}, x {rel} {nl(x)}.', 'T1')
@gen('ongelijkheden', 3)
def _(R):
    a, b = R.randint(-5, 1), R.randint(2, 8); l, rr = R.choice([('<', '≤'), ('≤', '<'), ('≤', '≤'), ('<', '<')])
    z = lambda t, kant: ('⟨' if t == '<' else '[') if kant == 'l' else ('⟩' if t == '<' else ']')
    g = f'{z(l,"l")}{nl(a)}, {nl(b)}{z(rr,"r")}'
    fout = [f'{z("≤" if l=="<" else "<","l")}{nl(a)}, {nl(b)}{z(rr,"r")}', f'{z(l,"l")}{nl(a)}, {nl(b)}{z("≤" if rr=="<" else "<","r")}']
    return mc('int', f'Welk interval hoort bij {nl(a)} {l} x {rr} {nl(b)}?', [g] + fout, 0, '⟨ of ⟩: de grens doet niet mee. [ of ]: de grens doet mee.', 'R')
@gen('ongelijkheden', 4)
def _(R):
    p, q = nz(R, -4, 2), R.randint(3, 6); boven = R.choice([True, False])
    if boven:
        return mc('graf', f'f en g snijden elkaar bij x = {nl(p)} en x = {nl(q)}; tussen die waarden ligt f boven g. Los op: f(x) > g(x).',
                  [f'x < {nl(p)} ∨ x > {nl(q)}', f'{nl(p)} < x < {nl(q)}', f'{nl(p)} ≤ x ≤ {nl(q)}'], 1, 'Waar f boven g ligt: tussen de snijpunten, grenzen open.', 'T1')
    return mc('graf', f'f en g snijden elkaar bij x = {nl(p)} en x = {nl(q)}; tussen die waarden ligt f boven g. Los op: f(x) < g(x).',
              [f'x < {nl(p)} ∨ x > {nl(q)}', f'{nl(p)} < x < {nl(q)}', f'x ≤ {nl(p)} ∨ x ≥ {nl(q)}'], 0, 'f ligt onder g buiten de snijpunten, grenzen open.', 'T1')
@gen('ongelijkheden', 5)
def _(R):
    p, q = R.randint(-5, -1), R.randint(1, 6)
    b, c = -(p+q), p*q
    return mc('kw', f'Los op: x²{sg(b,"x")}{sg(c)} < 0.', [f'{nl(p)} < x < {nl(q)}', f'x < {nl(p)} ∨ x > {nl(q)}', f'x < {nl(q)}'], 0,
              f'Nulpunten {nl(p)} en {nl(q)}; dalparabool ligt ertussen onder de x-as.', 'T1')
@gen('ongelijkheden', 6)
def _(R):
    q = nz(R, -6, 6); lo, hi = sorted([0, q])
    return mc('kw', f'Los op: x²{sg(-q,"x")} ≥ 0.', [f'{nl(lo)} ≤ x ≤ {nl(hi)}', f'x ≤ {nl(lo)} ∨ x ≥ {nl(hi)}', f'x ≥ {nl(hi)}'], 1,
              f'Nulpunten {nl(lo)} en {nl(hi)}; dalparabool boven de x-as buiten de nulpunten.', 'T1')
@gen('ongelijkheden', 7)
def _(R):
    c = R.randint(1, 9)
    if R.random() < .5:
        return mc('bijz', f'Los op: x² + {c} > 0.', ['elke x', 'geen enkele x', f'x > −{c}'], 0, f'x² + {c} is altijd minstens {c}.', 'I')
    return mc('bijz', f'Los op: x² + {c} < 0.', ['elke x', 'geen enkele x', f'x < −{c}'], 1, f'x² + {c} is altijd minstens {c}.', 'I')
@gen('ongelijkheden', 8)
def _(R):
    p = nz(R, -5, 5)
    return mc('bijz', f'Los op: {hk(p)}² > 0.', ['elke x', f'x ≠ {nl(p)}', f'x > {nl(p)}'], 1, f'Het kwadraat is alleen 0 bij x = {nl(p)}.', 'I')
@gen('ongelijkheden', 9)
def _(R):
    k, m = R.choice([2, 3]), R.choice([2, 3, 5]); c = k*k*m; w = f'{k}√{m}'
    return mc('bijz', f'Los exact op: x² < {c}.', [f'x < {w}', f'−{w} < x < {w}', f'x < −{w} ∨ x > {w}'], 1, f'√{c} = {w}; tussen −{w} en {w}.', 'T1')

# ---------------- lijnen ----------------
@gen('lijnen', 1)
def _(R):
    a, b, x = nz(R, -5, 5), R.randint(-8, 8), nz(R, -4, 4)
    return gt('fw', f'f(x) = {coef(a)}x{sg(b)}. Bereken f({nl(x)}).', a*x+b, f'{nl(a)} · {nl(x)}{sg(b)} = {nl(a*x+b)}.')
@gen('lijnen', 2)
def _(R):
    a, x1, y1, dx = nz(R, -4, 4), R.randint(-3, 3), R.randint(-5, 5), R.randint(1, 4)
    return gt('form', f'Een lijn gaat door ({nl(x1)}, {nl(y1)}) en ({nl(x1+dx)}, {nl(y1+a*dx)}). Bereken de richtingscoëfficiënt.', a,
              f'({nl(y1+a*dx)} − {nl(y1)}) : ({nl(x1+dx)} − {nl(x1)}) = {nl(a*dx)} : {dx} = {nl(a)}.', fouten=[[r(1/a, 3), 'Verschil y gedeeld door verschil x.']] if abs(a) != 1 else None)
@gen('lijnen', 3)
def _(R):
    a, b, x = nz(R, -4, 4), R.randint(-6, 6), nz(R, -3, 3)
    return gt('form', f'De lijn y = {coef(a)}x + b gaat door ({nl(x)}, {nl(a*x+b)}). Bereken b.', b, f'{nl(a*x+b)} = {nl(a*x)} + b, b = {nl(b)}.')
@gen('lijnen', 4)
def _(R):
    a, x = nz(R, -4, 4), nz(R, -5, 5); b = -a*x
    return gt('assen', f'f(x) = {coef(a)}x{sg(b)}. Bereken de x-coördinaat van het snijpunt met de x-as.', x, f'{coef(a)}x{sg(b)} = 0, x = {nl(x)}.')
@gen('lijnen', 5)
def _(R):
    a1, a2, x = R.randint(1, 4), R.randint(-3, -1), nz(R, -4, 4); b1, b2 = R.randint(-6, 6), None
    b2 = a1*x + b1 - a2*x
    return gt('snij', f'f(x) = {coef(a1)}x{sg(b1)} en g(x) = {coef(a2)}x{sg(b2)}. Bereken de x-coördinaat van het snijpunt.', x,
              f'{nl(a1-a2)}x = {nl(b2-b1)}, x = {nl(x)}.')
@gen('lijnen', 6)
def _(R):
    p, r_ = R.randint(2, 5), R.randint(-8, 8)
    return mc('pqr', f'Schrijf {p}x + y = {nl(r_)} in de vorm y = ax + b.', [f'y = {nl(-p)}x{sg(r_)}', f'y = {p}x{sg(r_)}', f'y = {nl(-p)}x{sg(-r_)}'], 0, f'y = {nl(r_)} − {p}x.', 'T1')
@gen('lijnen', 7)
def _(R):
    p, q, b = R.choice([2, 4, 6, 3]), 2, R.randint(-4, 4)
    a = p/q; r_ = -q*b
    return mc('pqr', f'Schrijf {p}x − {q}y = {nl(r_)} in de vorm y = ax + b.', [f'y = {coef(a)}x{sg(b)}', f'y = {coef(-a)}x{sg(-b)}', f'y = {coef(a)}x{sg(-b)}' if b else f'y = {coef(-a)}x'], 0,
              f'−{q}y = −{p}x {sg(r_).strip()}, y = {coef(a)}x{sg(b)}.', 'T1')
@gen('lijnen', 8)
def _(R):
    x, y, a = R.randint(-3, 5), R.randint(-3, 5), R.randint(2, 3)
    return gt('stelsel', f'Los op: x + y = {nl(x+y)} en {a}x − y = {nl(a*x-y)}. Geef x.', x, f'Optellen: {a+1}x = {nl((a+1)*x)}, x = {nl(x)} (y = {nl(y)}).')
@gen('lijnen', 9)
def _(R):
    x, y, b = R.randint(-2, 6), R.randint(-3, 5), R.randint(2, 3)
    return gt('stelsel', f'Los op: x + {b}y = {nl(x+b*y)} en x − y = {nl(x-y)}. Geef y.', y, f'Aftrekken: {b+1}y = {nl((b+1)*y)}, y = {nl(y)} (x = {nl(x)}).')

# ---------------- groei ----------------
@gen('groei', 1)
def _(R):
    p = R.choice([1.5, 2, 2.5, 3, 5, 7, 12])
    return gt('factor', f'Een bedrag neemt toe met {nl(p)}% per jaar. Wat is de groeifactor?', 1+p/100, f'100% + {nl(p)}% = {nl(100+p)}% → {nl(1+p/100)}.', tol=0.0005,
              fouten=[[p/100, 'Tel het percentage op bij 1.']])
@gen('groei', 2)
def _(R):
    p = R.choice([4, 8, 12, 20, 25, 30])
    return gt('factor', f'Een hoeveelheid neemt elk jaar met {p}% af. Wat is de groeifactor?', 1-p/100, f'100% − {p}% = {100-p}% → {nl(1-p/100)}.', tol=0.0005,
              fouten=[[1+p/100, 'Bij afname trek je het percentage af.']])
@gen('groei', 3)
def _(R):
    g = R.choice([0.95, 0.88, 0.75, 1.06, 1.15])
    p = round(abs(g-1)*100)
    return gt('factor', f'De groeifactor is {nl(g)}. Hoeveel procent {"af" if g<1 else "toe"}name is dat?', p,
              f'{nl(g*100)}% − 100% = {"−" if g<1 else "+"}{p}%, dus {p}% {"af" if g<1 else "toe"}name.', eenheid='%')
@gen('groei', 4)
def _(R):
    b, p, t = R.choice([500, 1500, 2500, 4000]), R.choice([2, 2.5, 4, 5]), R.choice([5, 8, 12, 15])
    v = round(b*(1+p/100)**t, 2)
    return gt('formule', f'Je zet € {b} op de bank tegen {nl(p)}% per jaar. Hoeveel staat er na {t} jaar? Rond af op centen.', v,
              f'{b} · {nl(1+p/100)}^{t} {ca(b*(1+p/100)**t, 2)}.', tol=0.005, eenheid='euro', fouten=[[b*(1+p/100*t), 'Dat is lineair. Elk jaar komt er een percentage van het nieuwe bedrag bij.']])
@gen('groei', 5)
def _(R):
    g = R.choice([1.05, 1.2, 1.15, 0.9, 1.3])
    v = round(g**7, 3)
    return gt('eenheid', f'De groeifactor per dag is {nl(g)}. Bereken de groeifactor per week op drie decimalen.', v, f'{nl(g)}^7 {ca(g**7, 3)}.', tol=0.0005,
              fouten=[[7*g, 'Het moet tot de macht 7.']])
@gen('groei', 6)
def _(R):
    g, (n, eenh) = R.choice([1.2, 1.3, 2, 0.8]), R.choice([(12, 'maand'), (4, 'kwartaal')])
    v = round(g**(1/n), 4)
    return gt('eenheid', f'De groeifactor per jaar is {nl(g)}. Bereken de groeifactor per {eenh} op vier decimalen.', v, f'{nl(g)}^(1/{n}) {ca(g**(1/n), 4)}.', tol=0.00005,
              fouten=[[round(g/n, 4), f'Delen door {n} mag niet: neem de {n}e-machtswortel.']])
@gen('groei', 7)
def _(R):
    s, g = R.choice([16, 40, 64, 100]), R.choice([1.5, 0.5, 1.25])
    rij = [s*g**k for k in range(4)]
    return mc('tabel', f'Tabel: {", ".join(nl(v) for v in rij)}. Wat voor groei is dit?', ['lineair', 'exponentieel'], 1, f'Steeds × {nl(g)}: gelijke quotiënten.', 'T1')
@gen('groei', 8)
def _(R):
    s, d = R.choice([12, 20, 35, 50]), R.choice([3, 4, 7, -5])
    return mc('tabel', f'Tabel: {", ".join(nl(s+d*k) for k in range(4))}. Welke formule hoort erbij?',
              [f'N = {s}{sg(d,"t")}', f'N = {s} · {nl(r(1+d/s,2))}^t', f'N = {nl(d)}{sg(s,"t")}'], 0, f'Gelijke verschillen van {nl(d)}.', 'T1')
@gen('groei', 9)
def _(R):
    b, g, m = R.choice([200, 500, 800]), R.choice([1.1, 1.25, 1.5]), R.choice([2, 3])
    t = 0
    while b*g**t <= m*b: t += 1
    return gt('wanneer', f'N = {b} · {nl(g)}^t. Na hoeveel jaar is N voor het eerst meer dan {m*b}?', t,
              f't = {t-1}: {nl(b*g**(t-1),1)}; t = {t}: {nl(b*g**t,1)}.', rtti='T2')

# ---------------- verbanden ----------------
@gen('verbanden', 1)
def _(R):
    lo, a = R.randint(-4, 6), R.randint(2, 8); hi = lo + 2*a
    return gt('per', f'Een periodieke grafiek heeft hoogste punt {nl(hi)} en laagste punt {nl(lo)}. Bereken de evenwichtsstand.', (hi+lo)/2,
              f'({nl(hi)} + {nl(lo)}) : 2 = {nl((hi+lo)/2)}.')
@gen('verbanden', 2)
def _(R):
    lo, a = R.randint(-4, 6), R.randint(2, 8); hi = lo + 2*a
    return gt('per', f'Hoogste punt {nl(hi)}, laagste punt {nl(lo)}. Bereken de amplitude.', a, f'({nl(hi)} − {nl(lo)}) : 2 = {a}.',
              fouten=[[2*a, 'Dat is het verschil. De amplitude is de helft.']])
@gen('verbanden', 3)
def _(R):
    p, x0, k, y = R.choice([3, 4, 6, 8]), R.randint(1, 2), R.randint(5, 12), R.randint(-3, 9)
    x = x0 + k*p
    return gt('vooruit', f'Een patroon heeft periode {p}. y({x0}) = {nl(y)}. Wat is y({x})?', y, f'{x} = {k} × {p} + {x0}, dus y({x}) = y({x0}) = {nl(y)}.')
@gen('verbanden', 4)
def _(R):
    n = R.choice([3, 5]); a = R.choice([-2, 1, 3, -1])
    o = [f'y = {coef(a)}x{"³" if n==3 else "⁵"}', f'y = {coef(-a)}x⁴', f'y = {coef(a)}x²']
    return mc('vorm', 'Welke grafiek heeft een S-vorm?', o, 0, 'Oneven macht: S-vorm.', 'R')
@gen('verbanden', 5)
def _(R):
    a, p, q = R.choice([2, -1, 3, 0.5]), nz(R, -4, 4), nz(R, -5, 5)
    return mc('top', f'Wat is het symmetriepunt van y = {coef(a)}{hk(p)}³ {"−" if q<0 else "+"} {nl(abs(q))}?', [f'({nl(p)}, {nl(q)})', f'({nl(-p)}, {nl(q)})', f'({nl(q)}, {nl(p)})'], 0,
              f'(p, q) = ({nl(p)}, {nl(q)}).', 'R')
@gen('verbanden', 6)
def _(R):
    a, p, q = R.choice([-1, 2, -3]), nz(R, -4, 4), nz(R, -5, 5)
    return mc('top', f'Heeft y = {coef(a)}{hk(p)}⁴ {"−" if q<0 else "+"} {nl(abs(q))} een top of een symmetriepunt?',
              [f'een top ({nl(p)}, {nl(q)})', f'een symmetriepunt ({nl(p)}, {nl(q)})', f'een top ({nl(-p)}, {nl(q)})'], 0, f'Even macht: top (p, q) = ({nl(p)}, {nl(q)}).', 'R')
@gen('verbanden', 7)
def _(R):
    n, k = R.choice([(2, 0), (4, 0), (6, 0)])[0], R.choice([2, 3, 5])
    sup = {2: '²', 4: '⁴', 6: '⁶'}[n]
    return mc('vgl', f'Los op: x{sup} = {k**n}.', [f'x = {k}', f'x = {k} of x = −{k}', 'geen oplossing'], 1, 'Even macht: twee oplossingen.', 'T1')
@gen('verbanden', 8)
def _(R):
    n, k = R.choice([3, 5]), R.choice([2, 3, 4])
    s = R.choice([1, -1]); c = (s*k)**n
    return gt('vgl', f'Los op: x{"³" if n==3 else "⁵"} = {nl(c)}.', s*k, f'({nl(s*k)}){"³" if n==3 else "⁵"} = {nl(c)}.')
@gen('verbanden', 9)
def _(R):
    n, c = R.choice([('⁴', 4), ('⁶', 6), ('²', 2)]), R.randint(2, 30)
    return mc('vgl', f'Los op: x{n[0]} = −{c}.', [f'x ≈ −{nl(c**(1/n[1]),2)}', f'x ≈ ±{nl(c**(1/n[1]),2)}', 'geen oplossing'], 2, 'Een even macht is nooit negatief.', 'I')

# ---------------- maken en controleren ----------------
# ---------------- TL-onderdelen (4 TL, #769) ----------------
@gen('parabolen', 13)
def _(R):
    a, xt = R.choice([-0.02, -0.04, -0.05, -0.01]), R.choice([10, 15, 20, 25])
    b = -2 * a * xt; h = a * xt * xt + b * xt
    return gt('top', f'Een boogbrug heeft de formule h = −{nl(-a)}x² + {nl(b)}x. Hier is x de afstand in meter en h de hoogte in meter. Hoe hoog is de boog op het hoogste punt?', r(h, 2),
              f'Top bij x = −{nl(b)} : (2 · −{nl(-a)}) = {nl(xt)}. h {ca(h, 2)} m.', eenheid='m', rtti='T2')
@gen('gelijkvormigheid', 11)
def _(R):
    sc, cm = R.choice([10000, 25000, 50000, 20000]), R.choice([3, 4, 6, 8, 12])
    km = sc * cm / 100000
    return gt('factor', f'Een kaart heeft schaal 1 : {sc:,}'.replace(',', ' ') + f'. Op de kaart is een weg {cm} cm. Hoeveel km is de weg in het echt?', km,
              f'{cm} × {sc:,}'.replace(',', ' ') + f' = {sc*cm:,}'.replace(',', ' ') + f' cm = {nl(km)} km.', tol=0.005, eenheid='km', fouten=[[km * 10, f'{sc*cm:,}'.replace(',', ' ') + f' cm is {nl(km*1000)} m, dus {nl(km)} km.']])
@gen('gelijkvormigheid', 12)
def _(R):
    k, o = R.choice([2, 3, 4, 0.5]), R.choice([20, 40, 60, 80])
    return gt('factor', f'Een foto wordt vergroot met factor {nl(k)}. De oppervlakte was {o} cm². Hoe groot is de oppervlakte nu?', o * k * k,
              f'Oppervlakte × k² = {o} × {nl(k*k)} = {nl(o*k*k)} cm².', eenheid='cm²', fouten=[[o * k, 'Bij oppervlakte vermenigvuldig je met k², niet met k.']])
@gen('goniometrie', 12)
def _(R):
    d, oog, h = R.choice([20, 25, 30, 40, 50]), R.choice([1.5, 1.6, 1.7]), R.choice([15, 18, 21.5, 25, 32])
    hk_ = math.degrees(math.atan((h - oog) / d)); fout = math.degrees(math.atan(h / d))
    return gt('hoek', f'Je staat {d} m van een toren. Je ogen zijn op {nl(oog)} m hoogte. De toren is {nl(h)} m hoog. Bereken de hoek waaronder je de top ziet, in graden op één decimaal.', r(hk_, 1),
              f'Hoogteverschil {nl(h)} − {nl(oog)} {ca(h-oog, 2)}. tan(hoek) {ca(h-oog, 2)} : {d}, hoek {ca(hk_, 1)}°.', eenheid='°', fouten=[[r(fout, 1), 'Trek eerst je ooghoogte van de hoogte af.']])
@gen('pythagoras', 12)
def _(R):
    l, b, h = R.randint(4, 12), R.randint(2, 8), R.randint(2, 8)
    return gt('ruimte', f'Een mier loopt over de ribben van een balk van {l} bij {b} bij {h} cm, van hoekpunt A naar het tegenoverliggende hoekpunt G. Hoeveel cm loopt hij minimaal over drie ribben?', l + b + h,
              f'Over drie ribben: {l} + {b} + {h} = {l+b+h} cm.', eenheid='cm', rtti='R')
@gen('lijnen', 10)
def _(R):
    b0, a, jaar0, jaar = R.randint(3, 9), R.choice([0.5, 0.25, 1.5, 2]), R.choice([2015, 2018, 2020]), 0
    dt = -R.randint(2, 5); jaar = jaar0 + dt
    if b0 + a * dt < 1: b0 += 10   # een boom heeft geen negatieve lengte
    L = b0 + a * dt
    return gt('fw', f'De lengte van een boom is L = {b0} + {nl(a)}t, met L in meter, t in jaren en t = 0 in {jaar0}. Hoe lang was de boom in {jaar}?', L,
              f'{jaar} is t = {nl(dt)}. L = {b0} + {nl(a)} · {nl(dt)} = {nl(L)} m.', eenheid='m', fouten=[[b0 - a * dt, 'Vóór ' + str(jaar0) + ' is t negatief.']])
@gen('lijnen', 11)
def _(R):
    a1, b1, a2, b2, t = R.randint(10, 30), R.randint(2, 5), R.randint(0, 9), R.randint(3, 6), R.choice([20, 30, 40, 50])
    if b1 == b2: b2 += 1
    v = (a2 + b2 * t) - (a1 + b1 * t); kb = f'{a2} + {b2}t' if a2 else f'{b2}t'
    return gt('form', f'Bedrijf A rekent K = {a1} + {b1}t en bedrijf B rekent K = {kb}. Maak de verschilformule V = K(B) − K(A). Wat is V bij t = {t}?', v,
              f'V = {kb if not a2 else f"({kb})"} − ({a1} + {b1}t) = {nl(a2-a1)} {"+" if b2>b1 else "−"} {nl(abs(b2-b1))}t. Bij t = {t}: V = {nl(v)}.', fouten=[[(a2 + b2 * t) + (a1 + b1 * t), 'Dat is de som. Je zoekt het verschil.']])
@gen('groei', 10)
def _(R):
    g = R.choice([1.1, 1.15, 1.2, 1.25, 1.3, 1.08])
    t = 1
    while g ** t < 2: t += 1
    d = 2 if r(g ** (t-1), 2) < 2 else 3
    return gt('wanneer', f'Een bevolking groeit met factor {nl(g)} per jaar. Na hoeveel hele jaren is de bevolking voor het eerst verdubbeld?', t,
              f'{nl(g)}^{t-1} {ca(g**(t-1), d)} en {nl(g)}^{t} {ca(g**t, d)}. Na {t} jaar.', rtti='T2')
@gen('groei', 11)
def _(R):
    th, n, start = R.choice([2, 4, 5, 8, 10]), R.randint(2, 4), R.choice([400, 800, 1600, 960])
    eind = start / 2 ** n
    return gt('formule', f'De hoeveelheid van een stof halveert elke {th} uur. Eerst is er {start} mg. Hoeveel mg is er na {th*n} uur?', eind,
              f'{th*n} uur = {n} halveringstijden: {start} : {2**n} = {nl(eind)} mg.', eenheid='mg', fouten=[[start - start / 2 * n if start - start / 2 * n > 0 else start / (2 * n), 'Halveren: elke keer de helft van wat er nog is.']])
@gen('verbanden', 10)
def _(R):
    k = R.choice([12, 18, 24, 30, 36, 60])
    o = [f'y = {k} : x', f'y = {k}x', f'y = x + {k}']
    return mc('vorm', 'Bij een omgekeerd evenredig verband is x · y steeds even groot. Welke formule hoort erbij?', o, 0, f'x · y = {k}, dus y = {k} : x.', 'R')
@gen('verbanden', 11)
def _(R):
    a, w = R.choice([2, 3, 4, 5]), R.randint(3, 9)
    return gt('vgl', f'Los op: {a}√x = {a*w}.', w * w, f'√x = {w}, dus x = {w*w}.', fouten=[[w, f'Je moet nog kwadrateren: √x = {w}, dus x = {w*w}.']])
@gen('verbanden', 12)
def _(R):
    a, c = R.choice([2, 3, 0.5]), R.choice([50, 100, 150, 200, 80])
    x = (c / a) ** (1 / 3); x1 = math.floor(x * 10) / 10; x2 = x1 + 0.1
    ant = x1 if abs(a * x1**3 - c) < abs(a * x2**3 - c) else x2
    return gt('vgl', f'Inklemmen: {nl(a)}x³ = {c}. Geef x op één decimaal.', r(ant, 1),
              f'x {ca(x1, 1)}: {nl(r(a*x1**3,1))}. x {ca(x2, 1)}: {nl(r(a*x2**3,1))}. Dichter bij {c} is {nl(r(ant,1))}.', tol=0.05, rtti='T2')

# ---------------- vwo 3-audit (1-12-2026) ----------------
@gen('herleiden', 13)
def _(R):
    p, r_, q = R.randint(1, 6), R.randint(1, 6), R.choice([1, 2, 3, -1, -2])
    n = f'x {"+" if q > 0 else "−"} {abs(q)}'
    return gt('breuk', f'Herleid {p} / x + {r_} / ({n}) tot één breuk van de vorm (ax + b) / (x({n})). Wat is a?', p + r_,
              f'Gelijknamig maken: {p}({n}) / (x({n})) + {r_}x / (x({n})). De teller is {p + r_}x {"+" if p*q > 0 else "−"} {abs(p*q)}. Dus a = {p + r_}.', fouten=[[p, 'Vermenigvuldig ook de tweede teller met x.']])
@gen('herleiden', 14)
def _(R):
    def vorm(n):
        a, b = 1, n
        for k in range(int(n ** .5), 1, -1):
            if n % (k * k) == 0: a, b = k, n // (k * k); break
        return a, b
    while True:
        m, n = R.choice([2, 3, 5, 6, 7, 10, 15, 20]), R.randint(1, 5)
        t = m + n * n; a, b = vorm(t)
        if b > 1 and a > 1: break
    w = lambda a, b: (str(a) if a > 1 else '') + '√' + str(b)
    o = [w(a, b), f'√{t} {ca(t ** .5, 1)}', w(b, a) if a != b else w(a + 1, b), f'√{m} + {n}']
    return mc('wortel', f'In driehoek ABC is ∠B = 90°, AB = √{m} en BC = {n}. Wat is AC exact?', o, 0, f'AC² = {m} + {n*n} = {t}, dus AC = √{t} = {w(a, b)}.', 'T1')
@gen('goniometrie', 13)
def _(R):
    s_, al = R.randint(6, 14), R.choice([30, 35, 40, 50, 55, 65])
    ad = s_ * math.cos(math.radians(al))
    return gt('sincos', f'Driehoek ABC is gelijkbenig met AC = BC = {s_} en ∠A = ∠B = {al}°. Bereken AB op één decimaal.', r(2 * ad, 1),
              f'Teken de hoogtelijn CD. AD = cos {al}° × {s_} {ca(ad, 2)}. AB = 2 × AD {ca(2*ad, 1)}.', tol=0.051, fouten=[[r(ad, 1), 'Dat is AD, de helft van AB.']])
@gen('gelijkvormigheid', 13)
def _(R):
    ab = R.randint(6, 24)
    if R.random() < .5:
        return gt('snavel', f'In driehoek ABC is P het midden van AC en Q het midden van BC. AB = {ab}. Hoe lang is PQ?', ab / 2,
                  f'PQ is een middenparallel: △CPQ ~ △CAB met factor ½. PQ = {nl(ab/2)}.', fouten=[[ab * 2, 'De middenparallel is half zo lang als AB.']])
    return gt('snavel', f'In driehoek ABC is P het midden van AC en Q het midden van BC. PQ = {nl(ab/2)}. Hoe lang is AB?', ab,
              f'PQ is een middenparallel: half zo lang als AB. AB = 2 × {nl(ab/2)} = {ab}.', fouten=[[ab / 4, 'AB is juist twee keer zo lang als PQ.']])
@gen('lijnen', 12)
def _(R):
    while True:
        p, q = R.randint(1, 6), R.randint(1, 6); r_ = p * q * R.randint(1, 3)
        if p != q: break
    return gt('pqr', f'Gegeven is de lijn {p if p > 1 else ""}x + {q if q > 1 else ""}y = {r_}. In welk punt snijdt de lijn de x-as? Geef de x-coördinaat.', r_ // p,
              f'Op de x-as is y = 0: {p if p > 1 else ""}x = {r_}' + (f', dus x = {r_ // p}.' if p > 1 else '.'), fouten=[[r_ // q, 'Dat is het snijpunt met de y-as.']])
@gen('lijnen', 13)
def _(R):
    while True:
        x, y, k, p2, q2 = R.randint(-5, 6), R.randint(-5, 6), R.choice([1, 2, 3, -2, -3]), R.randint(1, 4), R.randint(1, 4)
        if p2 * (-k) + q2 != 0 and x != y: break
    r1, r2 = x + k * y, p2 * x + q2 * y
    e1 = f'x {"+" if k > 0 else "−"} {abs(k) if abs(k) > 1 else ""}y = {nl(r1)}'
    e2 = f'{p2 if p2 > 1 else ""}x + {q2 if q2 > 1 else ""}y = {nl(r2)}'
    return gt('stelsel', f'Los op met vrijmaken en invullen: {e1} en {e2}. Wat is y?', y,
              f'Maak x vrij: x = {nl(r1)} {"−" if k > 0 else "+"} {abs(k) if abs(k) > 1 else ""}y. Vul in en los op: y = {nl(y)}, en dan x = {nl(x)}.', fouten=[[x, 'Dat is x.']])
@gen('verbanden', 13)
def _(R):
    e, A, P = R.choice([2, 5, 6, 10]), R.choice([1, 2, 3, 4]), R.choice([4, 8, 12, 20])
    vraag = R.choice(['top', 'dal'])
    t = P / 4 if vraag == 'top' else 3 * P / 4
    return gt('per', f'Een periodieke grafiek heeft evenwichtsstand {e}, amplitude {A} en periode {P}. Bij t = 0 zit hij op de evenwichtsstand en gaat hij omhoog. Op welk tijdstip zit {"de eerste top" if vraag == "top" else "het eerste dal"}?', t,
              f'Een periode bestaat uit vier stukken van {nl(P/4)}: top bij t = {nl(P/4)}, evenwichtsstand bij {nl(P/2)}, dal bij t = {nl(3*P/4)}.', fouten=[[P / 2, 'Na een halve periode ben je terug op de evenwichtsstand.']])

def maak(seed=752):
    R = random.Random(seed)
    var = {}
    for bid, *_rest, vragen in B:
        for k, orig in enumerate(vragen, 1):
            g = G.get((bid, k))
            if not g: continue
            sleutel = lambda v: v['q'] + repr(v.get('opts')) + repr(v.get('rij'))
            gezien = {sleutel(orig)}; lijst = []
            for poging in range(200):
                v = g(R)
                if sleutel(v) in gezien: continue
                if v['ld'] != orig['ld']: raise SystemExit(f'{bid}{k}: ander leerdoel')
                if v['type'] == 'mc':
                    if len(set(v['opts'])) != len(v['opts']): continue
                if v['type'] == 'getal':
                    if not math.isfinite(v['a']): raise SystemExit(f'{bid}{k} geen getal')
                    if v.get('fouten'):
                        v['fouten'] = [f for f in v['fouten'] if abs(f[0]-v['a']) > 2*v.get('tol', .05)]
                        if not v['fouten']: del v['fouten']
                for t in ['q', 'uitleg'] + (v.get('opts') or []):
                    if any(x in t for x in ('nan', 'inf', '+ −', '− −', 'None')): raise SystemExit(f'{bid}{k} tekst: {t}')
                gezien.add(sleutel(v)); lijst.append(v)
                if len(lijst) == N_EXTRA: break
            if len(lijst) < 2: raise SystemExit(f'{bid}{k}: te weinig varianten')
            var[(bid, k)] = lijst
    return var

KOP = '   Elke vraag heeft extra versies met dezelfde familie: bij een nieuwe toets kan een andere versie komen (#752).\n   Gemaakt met bronnen/toetslab/wiskunde/varianten.py; pas daar aan en draai het opnieuw.\n'
def losse_banken():
    """Eén bestand per lab: bank_<naam>.py met BANK = dict(bid=…, titel=…, pad=…, naam=…, oefen=…, jaren=…, niveaus=…, doelgroep=…, oms=…, lds=…, fams=…)."""
    import importlib, pathlib
    return [importlib.import_module(p.stem).BANK for p in sorted(pathlib.Path(__file__).parent.glob('bank_*.py'))]

def maak_extra(seed=757):
    """De extra banken: per familie 1 basisvraag + N_EXTRA versies, allemaal uit de generator.
    Een losse bank heeft een eigen toevalsreeks: een nieuwe bank verandert de andere banken dus niet."""
    from extra_banken import EXTRA
    from aanvullingen import AANVUL
    los = losse_banken(); R0 = random.Random(seed); BB, var, meta = [], {}, {}
    for b in EXTRA + los:
        R = random.Random(b['bid']) if b in los else R0; plus = AANVUL.get(b['bid'], {})
        vragen = trek(R, b['bid'], b['fams'], 1, var)
        vragen += trek(random.Random(b['bid'] + '-aanvulling'), b['bid'], plus.get('fams', []), len(vragen) + 1, var)
        lds = b['lds'] + plus.get('lds', [])
        BB.append((b['bid'], b['titel'], plus.get('oms', b['oms']), b['bid'], [(i, t, None) for i, t in lds], vragen))
        meta[b['bid']] = {k: b[k] for k in ('pad', 'naam', 'oefen', 'jaren', 'niveaus', 'doelgroep')}
        ids = {i for i, _ in lds}
        for i in ids:
            if not any(v['ld'] == i for v in vragen): raise SystemExit(f"{b['bid']}: geen vraag voor leerdoel {i}")
        for v in vragen:
            if v['ld'] not in ids: raise SystemExit(f"{b['bid']}: onbekend leerdoel {v['ld']}")
    return BB, var, meta

def trek(R, bid, fams, eerste, var):
    """Per familie de basisvraag; de extra versies komen in var."""
    vragen = []
    for k, g in enumerate(fams, eerste):
        gezien, lijst = set(), []
        for poging in range(300):
            v = g(R)   # None = deze getallen passen niet; trek opnieuw
            v = v and controleer(v, f'{bid}{k}')
            if v is None: continue
            sl = v['q'] + repr(v.get('opts')) + repr(v.get('rij'))
            if sl in gezien: continue
            gezien.add(sl); lijst.append(v)
            if len(lijst) == N_EXTRA + 1: break
        if len(lijst) < 3: raise SystemExit(f'{bid}{k}: te weinig versies')
        vragen.append(lijst[0]); var[(bid, k)] = lijst[1:]
    return vragen

def met_aanvulling(B, var):
    """De vaste banken uit banken.py, met hun aanvulling."""
    from aanvullingen import AANVUL
    uit = []
    for bid, titel, oms, lab, lds, vragen in B:
        plus = AANVUL.get(bid, {})
        extra = trek(random.Random(bid + '-aanvulling'), bid, plus.get('fams', []), len(vragen) + 1, var)
        uit.append((bid, titel, plus.get('oms', oms), lab, lds + [(i, t, None) for i, t in plus.get('lds', [])], vragen + extra))
    return uit

def controleer(v, naam):
    """Zelfde controles als in maak(); None = versie overslaan."""
    if v['type'] == 'mc' and len(set(v['opts'])) != len(v['opts']): return None
    if v['type'] == 'getal':
        if not math.isfinite(v['a']): raise SystemExit(f'{naam} geen getal')
        if v.get('fouten'):
            v['fouten'] = [f for f in v['fouten'] if abs(f[0]-v['a']) > 2*v.get('tol', .05)]
            if not v['fouten']: del v['fouten']
    elif v.get('fouten') is None: v.pop('fouten', None)
    for t in ['q', 'uitleg'] + (v.get('opts') or []):
        if any(x in t for x in ('nan', 'inf', '+ −', '− −', 'None', '+ 0', '1x')): raise SystemExit(f'{naam} tekst: {t}')
    return v

if __name__ == '__main__':
    var = maak()
    BB, var2, meta = maak_extra(); var.update(var2)
    B = met_aanvulling(B, var)
    if '--check' in sys.argv:
        fout = schrijf(B + BB, var, kop=KOP, check=True, meta=meta)
        for f in fout: print('AFWIJKEND:', f[1])
        print('Wiskundebanken: ' + ('gelijk aan de bron.' if not fout else 'draai bronnen/toetslab/wiskunde/varianten.py'))
        raise SystemExit(1 if fout else 0)
    schrijf(B + BB, var, kop=KOP, meta=meta)
