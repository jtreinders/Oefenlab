"""Toetsbank Getaltheorie: families zoals in extra_banken.py. De hoofdbank neemt BANK op in EXTRA.
Los controleren: python3 bronnen/toetslab/wiskunde/bank_getaltheorie.py"""
import math
from banken import mc, gt, jo
from varianten import nl

CIJ = '0123456789ABCDEF'
SUB, SUP = str.maketrans('0123456789', '₀₁₂₃₄₅₆₇₈₉'), str.maketrans('0123456789', '⁰¹²³⁴⁵⁶⁷⁸⁹')
sub = lambda n: str(n).translate(SUB)
sup = lambda n: str(n).translate(SUP)
hk = lambda n: f'({nl(n)})' if n < 0 else nl(n)
def tal(n, g):
    s = ''
    while n: s = CIJ[n % g] + s; n //= g
    return s or '0'
def phi(n): return sum(math.gcd(i, n) == 1 for i in range(1, n + 1))
def euclides(a, b):
    r = []
    while b: r.append((a, b, a // b, a % b)); a, b = b, a % b
    return r
def stappen(a, b): return '; '.join(f'{p} = {q} · {d} + {r}' for p, d, q, r in euclides(a, b))
def fout(a, lijst):
    """Meldingen zonder het goede antwoord en zonder dubbele waarden."""
    uit, gezien = [], {a}
    for w, t in lijst:
        if w is not None and w not in gezien: gezien.add(w); uit.append([w, t])
    return uit or None
def uniek(goed, rest, n=3):
    uit = [goed]
    for x in rest:
        if x not in uit: uit.append(x)
    return uit[:n]
def zoek(R, maak, goed):
    while True:
        v = maak(R)
        if goed(*v): return v

# ---------------- talstelsels ----------------
def ts_naar(R):
    g = R.choice([2, 2, 3, 5]); N = R.randint({2: 17, 3: 28, 5: 26}[g], {2: 63, 3: 80, 5: 124}[g]); s = tal(N, g); k = len(s)
    som = ' + '.join(f'{c} · {g**(k-1-i)}' for i, c in enumerate(s) if c != '0')
    return gt('stelsels', f'Schrijf {s}{sub(g)} als gewoon getal (grondtal 10).', N, f'{som} = {N}.', tol=0.001,
              fouten=fout(N, [(N * g, 'De laatste plek is 1 waard.'), (sum(map(int, s)), 'Doe elk cijfer keer de waarde van zijn plek.')]))
def ts_van(R):
    N = R.randint(18, 60); s = tal(N, 2)
    return gt('stelsels', f'Schrijf {N} binair (grondtal 2).', int(s), f'Deel steeds door 2 en lees de resten van onder naar boven: {N} = {s}₂.', tol=0.001, rtti='T1',
              fouten=fout(int(s), [(int(s[::-1]), 'Lees de resten van onder naar boven.')]))
def ts_hex(R):
    a, b = zoek(R, lambda R: (R.randint(1, 15), R.randint(10, 15)), lambda a, b: a != b); N = 16 * a + b; h = tal(N, 16)
    return mc('stelsels', f'Hoe schrijf je {N} hexadecimaal?', uniek(h, [h[::-1], tal(N + 1, 16), f'{a}{b}', tal(N + 16, 16)]), 0, f'{N} = 16 · {a} + {b}. 10 tot en met 15 schrijf je als A tot en met F: {h}₁₆.', 'T1')
def ts_bits(R):
    a, b = zoek(R, lambda R: (R.randint(8, 15), R.randint(1, 14)), lambda a, b: a != b); f = lambda x: format(x, '04b')
    return mc('stelsels', f'Wat is {tal(a*16+b, 16)}₁₆ binair?', uniek(f'{f(a)} {f(b)}', [f'{f(b)} {f(a)}', f'{f(a)} {f(b)[::-1]}', f'{f(a)} {f(b ^ 1)}', f'{f(a ^ 2)} {f(b)}']), 0,
              f'Elk hexcijfer is vier bits: {CIJ[a]} = {a} = {f(a)} en {CIJ[b]} = {b} = {f(b)}.', 'T1')

# ---------------- modulorekenen ----------------
def mo_neg(R):
    a, n = zoek(R, lambda R: (-R.randint(10, 60), R.randint(4, 13)), lambda a, n: a % n); r = a % n
    return gt('modulo', f'Bereken {nl(a)} mod {n}.', r, f'{nl(a)} = {n} · ({nl(a // n)}) + {r}. Een rest ligt van 0 tot en met {n-1}.', tol=0.001,
              fouten=fout(r, [(r - n, f'Een rest is nooit negatief. Tel er {n} bij op.'), (n - r, f'Dat is de rest van {-a}.')]))
def mo_reken(R):
    a, b, n = zoek(R, lambda R: (R.randint(15, 60), R.randint(15, 60), R.randint(6, 13)), lambda a, b, n: a % n > 1 and b % n > 1); x, y = a % n, b % n
    return gt('modulo', f'Bereken ({a} · {b}) mod {n}.', x * y % n, f'{a} ≡ {x} en {b} ≡ {y}. {x} · {y} = {x*y}, en {x*y} mod {n} = {x*y%n}.', tol=0.001,
              fouten=fout(x * y % n, [(x * y, f'Neem nog de rest bij delen door {n}.'), ((x + y) % n, 'Vermenigvuldig de resten. Niet optellen.')]))
def mo_congruent(R):
    a, n, k = zoek(R, lambda R: (R.randint(12, 50), R.choice([6, 7, 8, 9, 11]), R.randint(2, 5)), lambda a, n, k: 2 * a % n)
    return mc('modulo', f'Welk getal is congruent met {a} modulo {n}?', [nl(a - k * n), nl(-a), nl(a - k * n + 1)] if a - k * n != -a and a - k*n + 1 != -a else [nl(a + k * n), nl(-a), nl(a + k * n + 1)], 0,
              f'Het verschil met {a} moet een veelvoud van {n} zijn.', 'R')
def mo_dag(R):
    d = ['maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag', 'zondag']; i, k = zoek(R, lambda R: (R.randint(0, 6), R.randint(30, 200)), lambda i, k: k % 7 and 2 * k % 7)
    r = k % 7
    return mc('modulo', f'Vandaag is het {d[i]}. Welke dag is het over {k} dagen?', uniek(d[(i + r) % 7], [d[(i - r) % 7], d[(i + r + 1) % 7], d[(i + r - 1) % 7]]), 0, f'{k} mod 7 = {r}. Tel er {r} bij {d[i]} op: {d[(i+r)%7]}.', 'T1')
def mo_macht(R):
    a, n = zoek(R, lambda R: (R.randint(3, 9), R.randint(10, 19)), lambda a, n: math.gcd(a, n) == 1 and pow(a, 2, n) > 1 and a * a > n and pow(a, 4, n) != 1 and pow(a, 2, n) ** 2 > n)
    q, v = pow(a, 2, n), pow(a, 4, n)
    return gt('modulo', f'Bereken {a}⁴ mod {n}. Kwadrateer twee keer en neem steeds de rest.', v, f'{a}² = {a*a} ≡ {q}. {q}² = {q*q} ≡ {v} (mod {n}).', tol=0.001, rtti='T2',
              fouten=fout(v, [(4 * a % n, f'{a}⁴ is geen {a} · 4.'), (2 * q % n, 'Kwadrateer opnieuw. Niet verdubbelen.')]))

# ---------------- Euclides ----------------
def paar(R, gmin=2):
    return zoek(R, lambda R: (R.randint(60, 200), R.randint(24, 90)), lambda a, b: a > b and 3 <= len(euclides(a, b)) <= 5 and gmin <= math.gcd(a, b) <= 20)
def eu_ggd(R):
    a, b = paar(R); g = math.gcd(a, b)
    return gt('euclides', f'Bereken ggd({a}, {b}) met het algoritme van Euclides.', g, f'{stappen(a, b)}. De laatste rest die niet 0 is: {g}.', tol=0.001,
              fouten=fout(g, [(0, 'Neem de laatste rest vóór de 0.'), (a % b, 'Ga verder tot de rest 0 is.'), (1, 'Er is een grotere gemeenschappelijke deler.')]))
def eu_kgv(R):
    a, b = zoek(R, lambda R: (R.randint(8, 40), R.randint(8, 40)), lambda a, b: a < b and math.gcd(a, b) > 1 and b % a); g = math.gcd(a, b)
    return gt('euclides', f'De ggd van {a} en {b} is {g}. Bereken het kgv.', a * b // g, f'kgv = {a} · {b} : {g} = {nl(a*b//g)}.', tol=0.001, fouten=fout(a * b // g, [(a * b, 'Deel nog door de ggd.'), (g, 'Dat is de ggd.')]))
def eu_stap(R):
    a, b = paar(R, 1); r = a % b
    return mc('euclides', f'Je berekent ggd({a}, {b}) met Euclides. De eerste stap is {a} = {a//b} · {b} + {r}. Wat doe je daarna?', uniek(f'{b} delen door {r}', [f'{a} delen door {r}', f'{b} delen door {a//b}']), 0,
              'Ga verder met het kleinste getal en de rest.', 'R')

# ---------------- ax + by = c ----------------
def di_kan(R):
    a, b = zoek(R, lambda R: (2 * R.randint(2, 9), 2 * R.randint(2, 9)), lambda a, b: a != b and a % 10 != 1); g = math.gcd(a, b)
    ja = g * R.randint(3, 12); nee = [ja + 1, ja + g + 1] if g > 1 else []
    return mc('dio', f'Voor welke c heeft {a}x + {b}y = c een oplossing met gehele getallen?', [f'c = {ja}', f'c = {nee[0]}', f'c = {nee[1]}'], 0, f'ggd({a}, {b}) = {g} moet c delen. {ja} = {g} · {ja//g}.', 'T1')
def di_stap(R):
    g, p, q = zoek(R, lambda R: (R.randint(2, 4), R.randint(2, 7), R.randint(2, 7)), lambda g, p, q: math.gcd(p, q) == 1 and p != q and (g * p) % 10 != 1 and (g * q) % 10 != 1); a, b = g * p, g * q; x, y = R.randint(1, 5), R.randint(1, 5)
    return gt('dio', f'{a}x + {b}y = {a*x+b*y} heeft de oplossing x = {x}, y = {y}. Wat is de eerstvolgende grotere x die bij een gehele oplossing hoort?', x + q, f'x gaat steeds {b} : ggd({a}, {b}) = {b} : {g} = {q} omhoog. Dus x = {x+q}.', tol=0.001, rtti='T2',
              fouten=fout(x + q, [(x + b, 'Deel de stap nog door de ggd.'), (x + p, 'Dat is de stap van y.'), (x + 1, 'Dan is y geen geheel getal.')]))
def di_terug(R):
    r, k, q1, q2 = zoek(R, lambda R: (R.randint(1, 4), R.randint(2, 5), R.randint(1, 3), R.randint(2, 4)), lambda *v: True)
    r1 = r * k; b = q2 * r1 + r; a = q1 * b + r1
    return gt('dio', f'{a} = {q1} · {b} + {r1} en {b} = {q2} · {r1} + {r}. Schrijf {r} = {a} · x + {b} · y met x = {nl(-q2)}. Wat is y?', 1 + q1 * q2, f'{r} = {b} − {q2} · ({a} − {q1} · {b}) = {a} · ({nl(-q2)}) + {b} · {1+q1*q2}.', tol=0.001, rtti='T2',
              fouten=fout(1 + q1 * q2, [(q1 * q2, f'Vergeet de ene {b} niet die er al stond.'), (1 - q1 * q2, 'Let op: min keer min is plus.')]))

# ---------------- inverse ----------------
def iv_inv(R):
    a, n = zoek(R, lambda R: (R.randint(3, 12), R.randint(7, 23)), lambda a, n: a < n - 1 and math.gcd(a, n) == 1); x = pow(a, -1, n)
    return gt('inverse', f'Bereken de inverse van {a} modulo {n}. Geef het getal van 1 tot en met {n-1}.', x, f'{a} · {x} = {a*x} = {n} · {(a*x-1)//n} + 1.', tol=0.001, fouten=fout(x, [(n - a, 'Dat is het tegengestelde. Het product moet 1 zijn.'), (n - x, 'Dan is het product −1. Je zoekt 1.')]))
def iv_los(R):
    a, b, n = zoek(R, lambda R: (R.randint(3, 9), R.randint(2, 12), R.randint(7, 17)), lambda a, b, n: a < n and b < n and math.gcd(a, n) == 1 and b % a); i = pow(a, -1, n); x = i * b % n
    return gt('inverse', f'Los op: {a}x ≡ {b} (mod {n}). Geef de kleinste x vanaf 0.', x, f'De inverse van {a} is {i}. x ≡ {i} · {b} = {i*b} ≡ {x} (mod {n}).', tol=0.001, rtti='T2', fouten=fout(x, [(i, 'Dat is de inverse. Vermenigvuldig hem nog met de rechterkant.'), (i * b, f'Neem nog de rest bij delen door {n}.'), ((b - a) % n, f'Tussen {a} en x staat keer.')]))
def iv_bestaat(R):
    n = R.choice([10, 12, 14, 15, 18, 20, 21]); ok = R.choice([x for x in range(2, n) if math.gcd(x, n) == 1]); nee = R.sample([x for x in range(2, n) if math.gcd(x, n) > 1], 2)
    return mc('inverse', f'Welk getal heeft een inverse modulo {n}?', [str(ok), str(nee[0]), str(nee[1])], 0, f'De ggd met {n} moet 1 zijn. Dat geldt alleen voor {ok}.', 'R')
def iv_aantal(R):
    g, m, p = zoek(R, lambda R: (R.randint(2, 5), R.randint(3, 6), R.randint(1, 5)), lambda g, m, p: p < m and math.gcd(p, m) == 1 and g * p > 1 and (g * p) % 10 != 1); a, n = g * p, g * m; b = g * R.randint(1, m - 1)
    return gt('inverse', f'Hoeveel oplossingen van 0 tot en met {n-1} heeft {a}x ≡ {b} (mod {n})?', g, f'ggd({a}, {n}) = {g} en {g} deelt {b}. Dus er zijn {g} oplossingen.', tol=0.001, rtti='T2', fouten=fout(g, [(1, 'De ggd is groter dan 1. Er zijn er meer.'), (0, 'De ggd deelt de rechterkant. Er zijn dus oplossingen.')]))

# ---------------- Chinese reststelling ----------------
def cr_twee(R):
    m, n, x = zoek(R, lambda R: (R.randint(3, 6), R.randint(5, 11), R.randint(12, 60)), lambda m, n, x: m < n and math.gcd(m, n) == 1 and n < x < m * n)
    return gt('crt', f'Een getal heeft rest {x%m} bij delen door {m} en rest {x%n} bij delen door {n}. Wat is het kleinste getal vanaf 0 dat klopt?', x, f'Met rest {x%n} bij {n}: {", ".join(str(v) for v in range(x % n, x + 1, n))}. {x} heeft rest {x%m} bij {m}.', tol=0.001, rtti='T2',
              fouten=fout(x, [(x + m * n, f'Dat klopt, maar er is een kleiner getal. Haal er {m*n} af.'), (x % n, f'De rest bij {m} klopt dan niet.')]))
def cr_periode(R):
    m, n, x = zoek(R, lambda R: (R.randint(3, 8), R.randint(4, 11), R.randint(5, 40)), lambda m, n, x: m < n and math.gcd(m, n) == 1 and x < m * n)
    return gt('crt', f'{x} is het kleinste getal met rest {x%m} bij {m} en rest {x%n} bij {n}. Wat is het volgende getal met deze twee resten?', x + m * n, f'Het patroon herhaalt om de {m} · {n} = {m*n}. {x} + {m*n} = {x+m*n}.', tol=0.001, fouten=fout(x + m * n, [(m * n, f'Tel het nog bij {x} op.'), (x + m + n, 'Vermenigvuldig de twee delers. Niet optellen.')]))
def cr_kan(R):
    g, m, n = zoek(R, lambda R: (R.choice([2, 3, 4]), R.randint(2, 4), R.randint(3, 5)), lambda g, m, n: m < n and math.gcd(m, n) == 1); M, N = g * m, g * n; a = R.randint(0, M - 1); goed = zoek(R, lambda R: (R.randint(0, N - 1),), lambda b: (a - b) % g == 0 and b != a)[0]
    f1, f2 = (goed + 1) % N, (goed + 1 + g) % N
    return mc('crt', f'x heeft rest {a} bij delen door {M}. Welke rest bij delen door {N} kan daarbij horen?', [f'rest {goed}', f'rest {f1}', f'rest {f2}'], 0, f'ggd({M}, {N}) = {g}. De twee resten moeten modulo {g} gelijk zijn: allebei {a%g}.', 'I')

# ---------------- Fermat en Euler ----------------
def fe_fermat(R):
    p, a, s, q = zoek(R, lambda R: (R.choice([5, 7, 11, 13]), R.randint(2, 6), R.randint(1, 3), R.randint(3, 15)), lambda p, a, s, q: a < p - 1 and s < p - 1); k = (p - 1) * q + s; v = pow(a, s, p)
    return gt('fermat', f'Bereken {a}{sup(k)} mod {p}.', v, f'{a}{sup(p-1)} ≡ 1 (mod {p}). {k} = {p-1} · {q} + {s}. Dus {a}{sup(k)} ≡ {a}{sup(s)} = {a**s} ≡ {v}.', tol=0.001, rtti='T2',
              fouten=fout(v, [(pow(a, k % p, p), f'Neem de exponent modulo {p-1}, niet modulo {p}.'), (a ** s, f'Neem nog de rest bij delen door {p}.')]))
def fe_phi(R):
    p, q = zoek(R, lambda R: (R.choice([2, 3, 5, 7]), R.choice([3, 5, 7, 11, 13])), lambda p, q: p < q); f = (p - 1) * (q - 1)
    return gt('fermat', f'Bereken φ({p*q}).', f, f'{p*q} = {p} · {q}, dus φ({p*q}) = {p-1} · {q-1} = {f}.', tol=0.001, fouten=fout(f, [(p * q - 1, 'Dat geldt alleen voor een priemgetal.'), (p + q - 2, 'Vermenigvuldig p − 1 en q − 1.')]))
def fe_laatste(R):
    a, s, q = zoek(R, lambda R: (R.choice([3, 7, 13, 17]), R.randint(1, 3), R.randint(5, 30)), lambda *v: True); k = 4 * q + s; v = pow(a, s, 10)
    return gt('fermat', f'Wat is het laatste cijfer van {a}{sup(k)}?', v, f'φ(10) = 4 en {k} = 4 · {q} + {s}. Dus het is het laatste cijfer van {a}{sup(s)} = {a**s}: {v}.', tol=0.001, rtti='I', fouten=fout(v, [(a * k % 10, 'Een macht is geen gewone vermenigvuldiging.'), (pow(a, k % 10, 10), 'Neem de exponent modulo 4, niet modulo 10.')]))
def fe_jo(R):
    p = R.choice([7, 11, 13, 17, 19]); a = R.randint(2, 6); n = R.choice([9, 15, 21, 25])
    return jo('fermat', f'Juist of onjuist? {p} is een priemgetal, {n} niet.', [[f'{a}{sup(p-1)} ≡ 1 (mod {p})', True], [f'{a}{sup(p)} ≡ 1 (mod {p})', False], [f'φ({n}) = {n-1}', False]],
              f'Bij een priemgetal p geldt a tot de macht p − 1 ≡ 1. Dan is {a}{sup(p)} ≡ {a}. En φ({n}) = {phi(n)}, want {n} is geen priemgetal.')

BANK = dict(
    bid='getaltheorie', titel='Getaltheorie', pad='../wiskunde/getaltheorie.html', naam='Getaltheorie', oefen='?tab=oefen',
    jaren=[5, 6], niveaus=['vwo'], doelgroep='verdieping vwo en hoger onderwijs',
    oms='Talstelsels, modulorekenen, het algoritme van Euclides, ax + by = c, inversen, de Chinese reststelling en de stellingen van Fermat en Euler.',
    lds=[('stelsels', 'Je kunt een getal omzetten tussen grondtal 10 en een ander grondtal, zoals binair en hexadecimaal.'),
         ('modulo', 'Je kunt rekenen met resten (modulo n), ook met negatieve getallen en machten.'),
         ('euclides', 'Je kunt de ggd vinden met het algoritme van Euclides, en daarmee het kgv.'),
         ('dio', 'Je kunt bepalen of ax + by = c gehele oplossingen heeft en ze allemaal opschrijven.'),
         ('inverse', 'Je kunt een inverse modulo n vinden en ax ≡ b (mod n) oplossen.'),
         ('crt', 'Je kunt een getal vinden bij twee of drie gegeven resten (Chinese reststelling).'),
         ('fermat', 'Je kunt grote machten modulo n berekenen met de stelling van Fermat of Euler.')],
    fams=[ts_naar, ts_van, ts_hex, ts_bits, mo_neg, mo_reken, mo_congruent, mo_dag, mo_macht, eu_ggd, eu_kgv, eu_stap, di_kan, di_stap, di_terug,
          iv_inv, iv_los, iv_bestaat, iv_aantal, cr_twee, cr_periode, cr_kan, fe_fermat, fe_phi, fe_laatste, fe_jo])

if __name__ == '__main__':
    import random
    from varianten import controleer
    R = random.Random(1); ld = {i for i, _ in BANK['lds']}
    for f in BANK['fams']:
        vs = [controleer(f(R), f.__name__) for _ in range(400)]; ok = [v for v in vs if v]
        assert len({v['q'] + str(v.get('opts')) for v in ok}) >= 5 and len(ok) == 400, (f.__name__, len(ok))
        for v in ok:
            assert v['ld'] in ld
            for w, _ in v.get('fouten') or []: assert abs(w - v['a']) > .01
    print(f"{BANK['bid']}: {len(BANK['fams'])} families, elk 400 versies in orde.")
