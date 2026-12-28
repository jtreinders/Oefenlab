"""Oefentoets bij Matrices en determinanten. Elke familie is een generator; varianten.py maakt de versies.
Een matrix staat in één regel: [1 2 | 3 4]. De streep begint een nieuwe rij."""
from banken import mc, gt, jo
from varianten import nl

def nz(R, a, b):
    while True:
        x = R.randint(a, b)
        if x: return x
def h(x): return f'({nl(x)})' if x < 0 else nl(x)
def m(A): return '[' + ' | '.join(' '.join(nl(x) for x in r) for r in A) + ']'
def k(v): return f'({", ".join(nl(x) for x in v)})'
def mat(R, r, c, a=-5, b=6): return [[nz(R, a, b) for _ in range(c)] for _ in range(r)]
def maal(A, B): return [[sum(x*B[i][j] for i, x in enumerate(r)) for j in range(len(B[0]))] for r in A]
def det2(A): return A[0][0]*A[1][1] - A[0][1]*A[1][0]
def det3(A): return sum((-1)**j * A[0][j] * det2([[r[q] for q in range(3) if q != j] for r in A[1:]]) for j in range(3))
def verg(c, b):
    t = ''
    for x, l in zip(c, 'xyz'):
        if x == 0: continue
        t += (('−' if x < 0 else '') if not t else (' − ' if x < 0 else ' + ')) + ('' if abs(x) == 1 else str(abs(x))) + l
    return f'{t or "0"} = {nl(b)}'
def fout(goed, *paren):
    uit, gezien = [], {goed}
    for w, t in paren:
        if w not in gezien: uit.append([w, t]); gezien.add(w)
    return uit
NOOT = 'De streep in de matrix begint een nieuwe rij.'
PLEK = [('linksboven', 0, 0), ('rechtsboven', 0, 1), ('linksonder', 1, 0), ('rechtsonder', 1, 1)]

def mx_plek(R):
    A = mat(R, 2, 3, -9, 9); i, j = R.randrange(2), R.randrange(3)
    return gt('optel', f'A = {m(A)}. {NOOT} Welk getal staat op rij {i+1}, kolom {j+1}?', A[i][j], f'Ga eerst naar rij {i+1} en tel dan {j+1} plekken naar rechts: {nl(A[i][j])}.', rtti='R')
def mx_som(R):
    A, B = mat(R, 2, 2), mat(R, 2, 2); p, q = R.choice([(2, 1), (3, 1), (1, -2), (2, -1), (1, -1), (2, 3)]); t, i, j = R.choice(PLEK); x = p*A[i][j] + q*B[i][j]
    naam = f'{"" if p == 1 else p}A {"−" if q < 0 else "+"} {"" if abs(q) == 1 else abs(q)}B'
    return gt('optel', f'A = {m(A)} en B = {m(B)}. {NOOT} Welk getal staat {t} in {naam}?', x, f'{p} · {h(A[i][j])} {"−" if q < 0 else "+"} {abs(q)} · {h(B[i][j])} = {nl(x)}.', fouten=fout(x, (p*A[i][j] - q*B[i][j], 'Let op de plus of min tussen de matrices.')))
def mx_kanop(R):
    a, b = R.sample([2, 3, 4], 2); goed = R.random() < .5; B = (a, b) if goed else (b, a)
    return mc('optel', f'A is een {a} × {b}-matrix en B is een {B[0]} × {B[1]}-matrix. Kun je A + B uitrekenen?', ['ja', 'nee'], 0 if goed else 1, 'Optellen kan alleen als beide matrices evenveel rijen en evenveel kolommen hebben.', 'R')

def mx_vector(R):
    A = mat(R, 2, 2); v = [nz(R, -5, 6), nz(R, -5, 6)]; i = R.randrange(2); x = A[i][0]*v[0] + A[i][1]*v[1]
    return gt('maal', f'A = {m(A)} en v = {k(v)}. {NOOT} Wat is het {["eerste", "tweede"][i]} kental van A · v?', x, f'Rij {i+1} keer de kolom: {h(A[i][0])} · {h(v[0])} + {h(A[i][1])} · {h(v[1])} = {nl(x)}.', fouten=fout(x, (A[0][i]*v[0] + A[1][i]*v[1], 'Neem een rij van A, geen kolom.')))
def mx_product(R):
    A, B = mat(R, 2, 2, -4, 5), mat(R, 2, 2, -4, 5); t, i, j = R.choice(PLEK); C = maal(A, B); x = C[i][j]
    return gt('maal', f'A = {m(A)} en B = {m(B)}. {NOOT} Welk getal staat {t} in A · B?', x, f'Rij {i+1} van A keer kolom {j+1} van B: {h(A[i][0])} · {h(B[0][j])} + {h(A[i][1])} · {h(B[1][j])} = {nl(x)}.', rtti='T2',
              fouten=fout(x, (A[i][j]*B[i][j], 'Vermenigvuldig niet plek voor plek. Neem rij keer kolom.'), (maal(B, A)[i][j], 'Dit is B · A. De volgorde telt.')))
def mx_maat(R):
    a, b, c = R.sample([2, 3, 4, 5], 3)
    if R.random() < .6: return mc('maal', f'A is een {a} × {b}-matrix en B is een {b} × {c}-matrix. Hoe groot is A · B?', [f'{a} × {c}', f'{c} × {a}', f'{b} × {b}', 'A · B bestaat niet'], 0, f'De binnenste getallen zijn gelijk ({b}). De buitenste geven de grootte: {a} × {c}.')
    return mc('maal', f'A is een {a} × {b}-matrix en B is een {c} × {b}-matrix. Hoe groot is A · B?', [f'{a} × {b}', f'{a} × {c}', f'{c} × {a}', 'A · B bestaat niet'], 3, f'A heeft {b} kolommen en B heeft {c} rijen. Dat past niet.')

AFB = [('een kwartslag linksom draaien om O', [[0, -1], [1, 0]]), ('een kwartslag rechtsom draaien om O', [[0, 1], [-1, 0]]), ('een halve slag draaien om O', [[-1, 0], [0, -1]]), ('spiegelen in de x-as', [[1, 0], [0, -1]]), ('spiegelen in de y-as', [[-1, 0], [0, 1]]), ('spiegelen in de lijn y = x', [[0, 1], [1, 0]])]
def mx_wat(R):
    A = R.sample(AFB, 4)
    return mc('vlak', f'A = {m(A[0][1])}. {NOOT} Wat doet A met een figuur in het vlak?', [a[0] for a in A], 0, f'(1, 0) gaat naar {k([A[0][1][0][0], A[0][1][1][0]])} en (0, 1) naar {k([A[0][1][0][1], A[0][1][1][1]])}. Dat is {A[0][0]}.')
def mx_welke(R):
    A = R.sample(AFB, 4)
    return mc('vlak', f'Welke matrix hoort bij {A[0][0]}?', [m(a[1]) for a in A], 0, f'Zet het beeld van (1, 0) in kolom 1 en het beeld van (0, 1) in kolom 2: {m(A[0][1])}.')
def mx_opp(R):
    while True:
        A = mat(R, 2, 2, -4, 5); D = det2(A)
        if abs(D) > 1: break
    o = R.randint(2, 12); x = o*abs(D)
    return gt('vlak', f'Een figuur heeft oppervlakte {o}. Je past A = {m(A)} toe. {NOOT} Hoe groot is de oppervlakte van het beeld?', x, f'det A = {nl(D)}. De oppervlakte wordt {abs(D)} keer zo groot: {o} · {abs(D)} = {x}.', rtti='T2', fouten=fout(x, (-x, 'Een oppervlakte is nooit negatief.'), (abs(D), 'Vermenigvuldig nog met de oude oppervlakte.')))

def mx_det(R):
    A = mat(R, 2, 2, -6, 7); (a, b), (c, d) = A; x = det2(A)
    return gt('det', f'A = {m(A)}. {NOOT} Bereken det A.', x, f'ad − bc = {h(a)} · {h(d)} − {h(b)} · {h(c)} = {nl(a*d)} − {h(b*c)} = {nl(x)}.', fouten=fout(x, (a*d + b*c, 'Trek de tweede diagonaal van de eerste af.'), (-x, 'Neem ad min bc, niet andersom.')))
def mx_det3(R):
    A = [[R.randint(-3, 4) for _ in range(3)] for _ in range(3)]; x = det3(A)
    return gt('det', f'A = {m(A)}. {NOOT} Bereken det A.', x, f'Tel de drie producten schuin naar rechts op en trek de drie producten schuin naar links eraf. Je krijgt {nl(x)}.', rtti='T2', fouten=fout(x, (-x, 'Naar rechts min naar links, niet andersom.')))
def mx_detk(R):
    a, b, q = nz(R, -5, 6), nz(R, -5, 6), nz(R, -6, 6); c = a*q
    if abs(a) == 1: a = 2*a; c = a*q
    x = b*q
    return gt('det', f'A = [k {nl(b)} | {nl(c)} {nl(a)}]. {NOOT} Voor welke k is det A = 0?', x, f'{nl(a)}k − {h(b)} · {h(c)} = 0, dus {nl(a)}k = {nl(b*c)} en k = {nl(x)}.', rtti='T2', fouten=fout(x, (-x, 'Let op het minteken in ad − bc.')))

def mx_inv(R):
    while True:
        A = mat(R, 2, 2, -5, 6); D = det2(A)
        if D in (1, -1, 2, -2, 4, 5, -5): break
    (a, b), (c, d) = A; t, i, j = R.choice(PLEK); W = [[d, -b], [-c, a]]; x = round(W[i][j]/D, 2)
    return gt('inv', f'A = {m(A)}. {NOOT} Welk getal staat {t} in de inverse van A?', x, f'det A = {nl(D)}. In {m(W)} staat daar {nl(W[i][j])}. Deel door {nl(D)}: {nl(x)}.', rtti='T2', fouten=fout(x, (W[i][j], 'Deel nog door de determinant.'), (A[i][j], 'Verwissel a en d en draai het teken van b en c om.')))
def mx_bestaat(R):
    a, b, q = nz(R, -4, 5), nz(R, -4, 5), R.choice([-3, -2, 2, 3]); nul = R.random() < .5; A = [[a, b], [a*q, b*q + (0 if nul else R.choice([-2, -1, 1, 2]))]]; D = det2(A)
    return mc('inv', f'A = {m(A)}. {NOOT} Heeft A een inverse?', ['ja', 'nee'], 1 if D == 0 else 0, f'det A = {nl(D)}. Een inverse bestaat alleen als de determinant niet 0 is.')
def mx_wissel(R):
    while True:
        a, b, c = nz(R, -4, 5), nz(R, -4, 5), nz(R, -4, 5)
        if (1 + b*c) % a == 0:
            d = (1 + b*c)//a
            if d and a != d and b != c and abs(d) < 12: break
    A = [[a, b], [c, d]]; O = [m([[d, -b], [-c, a]]), m([[a, -b], [-c, d]]), m([[d, b], [c, a]]), m([[-d, b], [c, -a]])]
    return mc('inv', f'A = {m(A)} heeft determinant 1. {NOOT} Wat is de inverse?', O, 0, 'Verwissel de getallen linksboven en rechtsonder. Draai het teken van de andere twee om.')

def stel(R, n=2):
    while True:
        A = mat(R, n, n, -4, 5); D = det2(A) if n == 2 else det3(A)
        if D: break
    x = [nz(R, -5, 6) for _ in range(n)]
    return A, x, [sum(p*q for p, q in zip(r, x)) for r in A], D
def mx_stelmat(R):
    A, x, b, D = stel(R); (a, p), (c, d) = A
    O = list(dict.fromkeys([m(A), m([[a, c], [p, d]]), m([[p, a], [d, c]]), m([[a, b[0]], [c, b[1]]])]))
    if len(O) < 3: return mx_stelmat(R)
    return mc('stelsel', f'Schrijf het stelsel {verg(A[0], b[0])} en {verg(A[1], b[1])} als A · v = b. Wat is A? {NOOT}', O, 0, 'Elke vergelijking is een rij. Kolom 1 hoort bij x en kolom 2 bij y.')
def mx_steloplos(R):
    A, x, b, D = stel(R); i = R.randrange(2)
    return gt('stelsel', f'Los op met een matrix: {verg(A[0], b[0])} en {verg(A[1], b[1])}. Wat is {"xy"[i]}?', x[i], f'det A = {nl(D)}. De oplossing is x = {nl(x[0])} en y = {nl(x[1])}.', rtti='T2', fouten=fout(x[i], (x[1-i], f'Dit is {"yx"[i]}.')))
def mx_aantal(R):
    a, b, q = nz(R, -4, 5), nz(R, -4, 5), R.choice([-3, -2, 2, 3]); c = nz(R, -6, 8); s = R.randrange(3)
    r1, r2 = [a, b], [a*q, b*q]; e = c*q
    if s == 0: r2 = [a*q, b*q + R.choice([-1, 1])]
    if s == 1: e += R.choice([-3, -1, 2, 4])
    return mc('stelsel', f'Hoeveel oplossingen heeft het stelsel {verg(r1, c)} en {verg(r2, e)}?', ['één', 'geen', 'oneindig veel'], s, ['De determinant is niet 0. De lijnen snijden elkaar.', 'De determinant is 0 en de rechterkant past er niet bij. De lijnen lopen evenwijdig.', f'De tweede vergelijking is {nl(q)} keer de eerste. Het is dezelfde lijn.'][s], 'T2')

def mx_cr_d(R):
    A, x, b, D = stel(R); i = R.randrange(2); B = [[b[r] if j == i else A[r][j] for j in range(2)] for r in range(2)]; y = det2(B)
    return gt('cramer', f'{verg(A[0], b[0])} en {verg(A[1], b[1])}. Bereken D{"xy"[i]} voor de regel van Cramer.', y, f'Vervang de kolom van {"xy"[i]} door de rechterkant: {m(B)}. De determinant is {nl(y)}.', fouten=fout(y, (D, 'Dit is D. Vervang eerst een kolom door de rechterkant.'), (-y, 'Neem ad min bc.')))
def mx_cr_x(R):
    D, x = nz(R, -9, 9), nz(R, -8, 9); l = R.choice('xyz'); D = D if abs(D) > 1 else 6
    return gt('cramer', f'Bij een stelsel vind je D = {nl(D)} en D{l} = {nl(D*x)}. Wat is {l}?', x, f'{l} = D{l} : D = {nl(D*x)} : {h(D)} = {nl(x)}.', rtti='T1')
def mx_cr_kol(R):
    A, x, b, D = stel(R); i = R.randrange(2); (a, p), (c, d) = A
    O = [m([[b[0], p], [b[1], d]]), m([[a, b[0]], [c, b[1]]]), m(A), m([[b[0], b[1]], [c, d]])]
    if i: O[0], O[1] = O[1], O[0]
    if len(set(O)) < 4: return mx_cr_kol(R)
    return mc('cramer', f'{verg(A[0], b[0])} en {verg(A[1], b[1])}. Van welke matrix is D{"xy"[i]} de determinant? {NOOT}', O, 0, f'Vervang de kolom van {"xy"[i]} door de rechterkant. De andere kolom blijft staan.')

def drie(R):
    x = [nz(R, -4, 5) for _ in range(3)]; U = [[1, R.randint(-2, 3), R.randint(-2, 3)], [0, 1, R.randint(-2, 3)], [0, 0, R.choice([1, 2, 3, -1, -2])]]
    U = [r + [sum(p*q for p, q in zip(r, x))] for r in U]; q = R.choice([-2, 2, 3]); return x, U, [U[0], [u + q*v for u, v in zip(U[1], U[0])], U[2]], q
def mx_veeg(R):
    x, U, M, q = drie(R); j = R.choice([1, 2, 3]); t = M[1][j] - q*M[0][j]
    return gt('vegen', f'Rij 1 is {k(M[0])} en rij 2 is {k(M[1])}. Het laatste getal is de rechterkant. Rij 2 wordt rij 2 {"−" if q > 0 else "+"} {abs(q)} · rij 1. Wat is het {["", "tweede", "derde", "laatste"][j]} getal van de nieuwe rij 2?', t, f'{h(M[1][j])} {"−" if q > 0 else "+"} {abs(q)} · {h(M[0][j])} = {nl(t)}.', fouten=fout(t, (M[1][j] + q*M[0][j], 'Let op plus of min.')))
def mx_factor(R):
    q, a = R.choice([-4, -3, -2, 2, 3, 4, 5]), R.choice([1, 1, 2, 3]); r1 = [a, nz(R, -4, 5), nz(R, -4, 5)]; r2 = [a*q, nz(R, -4, 5), nz(R, -4, 5)]
    return gt('vegen', f'Rij 1 is {k(r1)} en rij 2 is {k(r2)}. Je neemt rij 2 − c · rij 1. Het eerste getal moet 0 worden. Wat is c?', q, f'{nl(a*q)} − c · {a} = 0, dus c = {nl(q)}.', fouten=fout(q, (-q, 'Het minteken staat al in rij 2 − c · rij 1.')))
def mx_terug(R):
    x, U, M, q = drie(R); i = R.randrange(3)
    return gt('vegen', f'Na het vegen staat er: {"; ".join(verg(r[:3], r[3]) for r in U)}. Wat is {"xyz"[i]}?', x[i], f'Werk van onder naar boven: z = {nl(x[2])}, y = {nl(x[1])}, x = {nl(x[0])}.', rtti='T2')

BANK = dict(
    bid='matrices', titel='Matrices en determinanten', pad='../wiskunde/matrices.html', naam='Matrices en determinanten', oefen='?tab=oefen',
    jaren=[4, 5, 6], niveaus=['vwo'], doelgroep='vwo bovenbouw en hoger onderwijs',
    oms='Rekenen met matrices, determinanten, de inverse, stelsels, de regel van Cramer en vegen.',
    lds=[('optel', 'Je kunt matrices optellen en met een getal vermenigvuldigen.'), ('maal', 'Je kunt een matrix met een vector of een matrix vermenigvuldigen.'), ('vlak', 'Je kunt uitleggen wat een matrix met het vlak doet.'),
         ('det', 'Je kunt een determinant van 2 × 2 en 3 × 3 berekenen.'), ('inv', 'Je kunt de inverse van een 2 × 2-matrix berekenen.'), ('stelsel', 'Je kunt een stelsel met twee onbekenden oplossen met een matrix.'),
         ('cramer', 'Je kunt de regel van Cramer gebruiken.'), ('vegen', 'Je kunt een stelsel met drie onbekenden oplossen door te vegen.')],
    fams=[mx_plek, mx_som, mx_kanop, mx_vector, mx_product, mx_maat, mx_wat, mx_welke, mx_opp, mx_det, mx_det3, mx_detk, mx_inv, mx_bestaat, mx_wissel, mx_stelmat, mx_steloplos, mx_aantal, mx_cr_d, mx_cr_x, mx_cr_kol, mx_veeg, mx_factor, mx_terug])
