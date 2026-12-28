"""Toetsbank Groepen en permutaties: families zoals in extra_banken.py. Afspraak, net als in het lab: a ∘ b = eerst b, dan a;
draaien tegen de klok in; assen en plekken liggen vast in het vlak. Los controleren: python3 bronnen/toetslab/wiskunde/bank_groepen_permutaties.py"""
import math
from itertools import product
from banken import mc, gt, jo
from varianten import nl

SUP, SUB = str.maketrans('0123456789', '⁰¹²³⁴⁵⁶⁷⁸⁹'), str.maketrans('0123456789', '₀₁₂₃₄₅₆₇₈₉')
sup = lambda n: '' if n == 1 else str(n).translate(SUP)
zn = lambda n: 'ℤ' + str(n).translate(SUB)
na = lambda a, b: tuple(a[x] for x in b)                     # a ∘ b: eerst b, dan a
def inv(p): return tuple(p.index(i) for i in range(len(p)))
def kringen(p):
    gezien, uit = set(), []
    for i in range(len(p)):
        if i in gezien: continue
        k = []
        while i not in gezien: gezien.add(i); k.append(i); i = p[i]
        uit.append(k)
    return uit
kt = lambda p: ''.join('(' + ' '.join(str(x + 1) for x in k) + ')' for k in kringen(p) if len(k) > 1) or 'e'
rij = lambda p: ', '.join(f'{i+1} → {x+1}' for i, x in enumerate(p))
orde = lambda p: math.lcm(*map(len, kringen(p)))
wissels = lambda p: sum(len(k) - 1 for k in kringen(p))
def perm(R, n):
    p = list(range(n)); R.shuffle(p); return tuple(p)
def zoek(R, maak, goed):
    while True:
        v = maak(R)
        if goed(*v): return v
def fout(a, lijst):
    """Meldingen zonder het goede antwoord en zonder dubbele waarden."""
    uit, gezien = [], {a}
    for w, t in lijst:
        if w not in gezien: gezien.add(w); uit.append([w, t])
    return uit or None
def uniek(goed, rest, n=4):
    uit = [goed]
    for x in rest:
        if x not in uit: uit.append(x)
    return uit[:n]
zet = lambda l: '{' + ', '.join(map(str, l)) + '}'

# Symmetrieën als permutatie van plekken (vanaf 0, tegen de klok in genummerd).
D3 = {'e': (0, 1, 2), 'r': (1, 2, 0), 'r²': (2, 0, 1), 's₁': (0, 2, 1), 's₂': (2, 1, 0), 's₃': (1, 0, 2)}
D4 = {'e': (0, 1, 2, 3), 'r': (1, 2, 3, 0), 'r²': (2, 3, 0, 1), 'r³': (3, 0, 1, 2), 'h': (1, 0, 3, 2), 'v': (3, 2, 1, 0), 'd₁': (0, 3, 2, 1), 'd₂': (2, 1, 0, 3)}
def maal(G, a, b):
    p = na(G[a], G[b]); return next(k for k, q in G.items() if q == p)
UIT3 = 'Gelijkzijdige driehoek: plek 1 boven, plek 2 linksonder, plek 3 rechtsonder. r draait 120° tegen de klok in. s₁, s₂ en s₃ spiegelen in de as door plek 1, 2 en 3. De assen liggen vast.'
UIT4 = 'Vierkant: plek 1 linksboven, 2 linksonder, 3 rechtsonder, 4 rechtsboven. r draait 90° tegen de klok in, h en v spiegelen in de horizontale en de verticale as. De assen liggen vast.'
VOLG = 'a ∘ b betekent: eerst b, dan a.'

# ---------------- symmetrie ----------------
def sy_tel(R):
    naam, d, s = R.choice([('regelmatige vijfhoek', 5, 5), ('regelmatige zeshoek', 6, 6), ('regelmatige achthoek', 8, 8), ('regelmatige tienhoek', 10, 10), ('rechthoek die geen vierkant is', 2, 2), ('ruit die geen vierkant is', 2, 2), ('vierkant', 4, 4), ('gelijkzijdige driehoek', 3, 3)])
    return gt('symmetrie', f'Hoeveel symmetrieën heeft een {naam}? Tel niets doen mee.', d + s, f'{d} draaiingen (met niets doen) en {s} spiegelingen: {d + s}.', tol=0.001,
              fouten=fout(d + s, [(d + s - 1, 'Niets doen telt mee.'), (d, 'Tel de draaiingen en de spiegelingen.'), (8, 'Over de diagonaal vouwen past hier niet.')]))
def sy_hoek(R):
    n, k = zoek(R, lambda R: (R.choice([5, 6, 8, 9, 10, 12]), R.randint(2, 5)), lambda n, k: k < n); h = 360 // n
    return gt('symmetrie', f'r is de kleinste draaiing waarna een regelmatige figuur met {n} hoeken weer past. Hoeveel graden draait r{sup(k)}?', k * h, f'r is 360° : {n} = {h}°. Dan is r{sup(k)} gelijk aan {k} · {h}° = {k*h}°.', tol=0.001, eenheid='°',
              fouten=fout(k * h, [(h, f'Dat is r. Doe dat {k} keer.'), (180 * (n - 2) // n, 'Dat is de hoek in een hoekpunt.')]))
def sy_na(R):
    a, b = zoek(R, lambda R: (R.choice(list(D3)[1:]), R.choice(list(D3)[1:])), lambda a, b: maal(D3, a, b) != maal(D3, b, a)); g, o = maal(D3, a, b), maal(D3, b, a)
    return mc('symmetrie', f'{UIT3} Welke ene beweging is {a} ∘ {b}? {VOLG}', uniek(g, [o] + [x for x in D3 if x not in (g, o)]), 0, f'Eerst {b}, dan {a}. {". ".join(f"Hoek {i+1} gaat naar plek {D3[b][i]+1} en dan naar plek {D3[a][D3[b][i]]+1}" for i in range(2))}. Dat doet {g} ook.', 'T2')
def sy_plek(R):
    a, b, h = zoek(R, lambda R: (R.choice(['r', 'r²', 'r³']), R.choice(['h', 'v']), R.randint(0, 3)), lambda *v: True); p, o = na(D4[a], D4[b]), na(D4[b], D4[a])
    return gt('symmetrie', f'{UIT4} In de start ligt hoek {h+1} op plek {h+1}. Je voert {a} ∘ {b} uit: eerst {b}, dan {a}. Op welke plek ligt hoek {h+1}?', p[h] + 1, f'{b} brengt hoek {h+1} naar plek {D4[b][h]+1}. Daarna brengt {a} hem naar plek {p[h]+1}.', tol=0.001, rtti='T2',
              fouten=fout(p[h] + 1, [(o[h] + 1, f'Begin met {b}, en laat de assen vast liggen.'), (D4[b][h] + 1, f'Voer {a} ook nog uit.')]))

# ---------------- permutaties ----------------
def pe_punt(R):
    s, t, k = zoek(R, lambda R: (perm(R, 5), perm(R, 5), R.randint(0, 4)), lambda s, t, k: s[t[k]] != t[s[k]] and t[k] != k)
    return gt('perm', f'σ: {rij(s)}. τ: {rij(t)}. Bereken (σ ∘ τ)({k+1}). Je doet eerst τ, dan σ.', s[t[k]] + 1, f'τ brengt {k+1} naar {t[k]+1}. σ brengt {t[k]+1} naar {s[t[k]]+1}.', tol=0.001,
              fouten=fout(s[t[k]] + 1, [(t[s[k]] + 1, 'Dat is eerst σ, dan τ.'), (t[k] + 1, 'Doe σ ook nog.'), (s[k] + 1, 'Begin met τ.')]))
def pe_inv(R):
    p, = zoek(R, lambda R: (perm(R, 4),), lambda p: orde(p) > 2); f = [p] + [q for q in (perm(R, 4) for _ in range(9)) if q not in (p, inv(p))]
    return mc('perm', f'σ: {rij(p)}. Welke permutatie is de inverse van σ?', uniek(rij(inv(p)), map(rij, f)), 0, 'Draai elke pijl om en zet de getallen weer op volgorde.', 'T1')
def pe_fac(R):
    n = R.randint(4, 7); w, waar = R.choice([('boeken', 'op een plank'), ('leerlingen', 'in een rij'), ('kaarten', 'naast elkaar')]); a = math.factorial(n - 1)
    return gt('perm', f'Je zet {n} verschillende {w} {waar}. Eén ervan staat altijd vooraan. Hoeveel volgordes zijn er?', a, f'De andere {n-1} mogen vrij: {n-1}! = {nl(a)}.', tol=0.001, fouten=fout(a, [(math.factorial(n), 'Eén ding heeft een vaste plek.'), ((n - 1) ** 2, 'Je hebt bij elke plek één keuze minder.')]))

# ---------------- kringen ----------------
def kr_maak(R):
    p, = zoek(R, lambda R: (perm(R, 5),), lambda p: orde(p) > 2); q = [inv(p)] + [perm(R, 5) for _ in range(9)]
    return mc('kring', f'σ: {rij(p)}. Hoe schrijf je σ in kringen?', uniek(kt(p), map(kt, q)), 0, f'Begin bij 1 en volg de pijlen tot je terug bent. Wat blijft staan, laat je weg. σ = {kt(p)}.')
def kr_orde(R):
    n = R.choice([7, 8, 9]); p, = zoek(R, lambda R: (perm(R, n),), lambda p: sum(len(k) > 1 for k in kringen(p)) > 1); l = [len(k) for k in kringen(p) if len(k) > 1]
    return gt('kring', f'Wat is de orde van {kt(p)}?', orde(p), f'De kringen hebben lengte {" en ".join(map(str, l)) if len(l) == 2 else ", ".join(map(str, l))}. Het kgv is {orde(p)}.', tol=0.001, fouten=fout(orde(p), [(sum(l), 'Niet optellen. Neem het kgv.'), (math.prod(l), 'Het kan eerder. Neem het kgv.'), (max(l), 'Dan is een andere kring nog niet terug.')]))
def kr_even(R):
    n = R.choice([6, 7]); ps = [zoek(R, lambda R: (perm(R, n),), lambda p: wissels(p) % 2 == t and wissels(p) > 1)[0] for t in (0, 1, 1)]
    return mc('kring', 'Welke permutatie is even?', uniek(kt(ps[0]), map(kt, ps[1:])), 0, f'Tel per kring de lengte min 1. Bij {kt(ps[0])} is dat samen {wissels(ps[0])}, en dat is even.', 'R')
def kr_maal(R):
    s, t = zoek(R, lambda R: (perm(R, 4), perm(R, 4)), lambda s, t: all(sum(len(k) > 1 for k in kringen(x)) == 1 for x in (s, t)) and na(s, t) != na(t, s)); g = na(s, t)
    return mc('kring', f'Schrijf {kt(s)} ∘ {kt(t)} met losse kringen. De rechter kring gaat eerst.', uniek(kt(g), [kt(na(t, s)), kt(inv(g)), kt(s), kt(t)]), 0, f'Volg elk getal, eerst door {kt(t)} en dan door {kt(s)}: {rij(g)}.', 'T2')

# ---------------- groepsregels ----------------
def gr_welke(R):
    p, q, n = R.choice([5, 7, 11, 13]), R.choice([6, 8, 9, 10, 12]), R.randint(4, 9)
    goed = R.choice([f'0 tot en met {n-1}, optellen modulo {n}', f'1 tot en met {p-1}, vermenigvuldigen modulo {p}'])
    nee = [f'1 tot en met {q-1}, vermenigvuldigen modulo {q}', R.choice(['alle oneven gehele getallen, optellen', 'de getallen 0, 1, 2, 3, …, optellen']), f'0 tot en met {n-1}, vermenigvuldigen modulo {n}']
    return mc('groep', 'Wat is een groep?', uniek(goed, nee), 0, f'Bij deze klopt alles: gesloten, associatief, een neutraal element en bij elk element een inverse. Vermenigvuldigen modulo {q} is niet gesloten, want {q} is geen priemgetal.', 'R')
def gr_regel(R):
    S, r, u = R.choice([('alle oneven gehele getallen met optellen', 0, '3 + 5 = 8 is even.'), ('de getallen 1, 2, 3, … met optellen', 2, '0 zit er niet in.'), ('de getallen 0, 1, 2, … met optellen', 3, '0 is neutraal, maar bij 3 hoort −3, en dat zit er niet in.'), ('alle gehele getallen met aftrekken', 1, '(9 − 4) − 3 = 2, maar 9 − (4 − 3) = 8.'), ('de getallen 1, 2, 3, … met vermenigvuldigen', 3, '1 is neutraal, maar bij 2 hoort ½, en dat zit er niet in.')])
    l = ['gesloten', 'associatief', 'neutraal element', 'inverse']
    return mc('groep', f'Geen groep: {S}. Je controleert in deze volgorde: gesloten, associatief, neutraal element, inverse. Welke regel gaat als eerste mis?', [l[r]] + [x for x in l if x != l[r]], 0, u, 'T1')
def gr_inv(R):
    p, a = zoek(R, lambda R: (R.choice([7, 11, 13]), R.randint(2, 11)), lambda p, a: a < p - 1); x = pow(a, -1, p)
    return gt('groep', f'Neem de groep 1 tot en met {p-1} met vermenigvuldigen modulo {p}. Wat is de inverse van {a}?', x, f'{a} · {x} = {a*x} = {p} · {a*x//p} + 1, dus de rest is 1.', tol=0.001, fouten=fout(x, [(p - a, 'Dat is de inverse bij optellen.')]))
def gr_nieuw(R):
    k = R.choice([-5, -4, -3, -2, 2, 3, 4, 5]); t = f'{"−" if k < 0 else "+"} {abs(k)}'
    return gt('groep', f'Op de gehele getallen spreek je af: a ∗ b = a + b {t}. Wat is het neutrale element?', -k, f'Zoek e met a + e {t} = a. Dan is e = {nl(-k)}.', tol=0.001, rtti='T2', fouten=fout(-k, [(0, f'a ∗ 0 = a {t}. Dat verandert a.'), (k, 'Let op het teken.')]))

# ---------------- tabel en orde ----------------
def ta_orde(R):
    n, a = zoek(R, lambda R: (R.randint(8, 20), R.randint(3, 15)), lambda n, a: a < n and math.gcd(a, n) > 1); o = n // math.gcd(a, n)
    return gt('tabel', f'Wat is de orde van {a} in {zn(n)} (optellen modulo {n})?', o, f'{", ".join(str(a*(i+1)%n) for i in range(o))}: na {o} keer ben je weer op 0.', tol=0.001, fouten=fout(o, [(math.gcd(a, n), f'Dat is de ggd. Deel {n} daardoor.'), (n, 'Je bent eerder terug.'), (o - 1, 'Tel de stap naar 0 ook mee.')]))
def ta_macht(R):
    p, a = zoek(R, lambda R: (R.choice([7, 11, 13]), R.randint(2, 12)), lambda p, a: a < p); l = []; x = 1
    while True:
        x = x * a % p; l.append(x)
        if x == 1: break
    return gt('tabel', f'Neem 1 tot en met {p-1} met vermenigvuldigen modulo {p}. Wat is de orde van {a}?', len(l), f'De machten van {a} zijn {", ".join(map(str, l))}. Na {len(l)} keer sta je op 1.', tol=0.001, rtti='T2', fouten=fout(len(l), [(p - 1, 'Je bent al eerder terug bij 1.'), (p, f'Er zijn maar {p-1} elementen.')]))
def ta_leeg(R):
    n = R.choice([4, 5]); nm = ['e', 'a', 'b', 'c', 'd'][:n]; h = list(range(1, n)); R.shuffle(h); h = [0] + h; q = [h.index(i) for i in range(n)]
    i, g = R.randint(1, n - 1), R.randint(0, n - 1); r = [nm[q[(h[i] + h[j]) % n]] for j in range(n)]; goed = r[g] if g else r[1]; plek = g or 1
    return mc('tabel', f'Een groep heeft de elementen {", ".join(nm)}. In de tabel staat in rij {nm[i]}: {", ".join("?" if j == plek else x for j, x in enumerate(r))}. Welk element staat op het vraagteken?', uniek(goed, [x for x in nm if x != goed]), 0, f'Elk element staat precies één keer in een rij. Alleen {goed} ontbreekt.')
def ta_abels(R):
    goed = R.choice([f'{zn(R.randint(5, 12))} met optellen', 'de draaiingen van een zeshoek', 'de draaiingen van een vijfhoek', 'de symmetrieën van een rechthoek'])
    nee = R.sample(['alle symmetrieën van een gelijkzijdige driehoek', 'alle symmetrieën van een vierkant', 'alle permutaties van drie dingen', 'alle permutaties van vier dingen', 'alle symmetrieën van een regelmatige vijfhoek'], 2)
    return mc('tabel', 'Welke groep is abels? Dan is a ∘ b = b ∘ a voor elk paar.', [goed] + nee, 0, 'Bij de andere twee vind je een paar waarbij de volgorde wel uitmaakt.', 'R')

# ---------------- ondergroepen ----------------
def on_voort(R):
    n = R.choice([8, 10, 12, 14, 15, 16, 18, 20]); g = R.choice([a for a in range(2, n) if math.gcd(a, n) == 1]); f = R.sample([a for a in range(2, n) if math.gcd(a, n) > 1], 3)
    return mc('onder', f'Welk getal is een voortbrenger van {zn(n)} (optellen modulo {n})?', [str(g)] + [str(x) for x in f], 0, f'De ggd met {n} moet 1 zijn. Dat geldt alleen voor {g}.', 'T1')
def on_verz(R):
    n, a = zoek(R, lambda R: (R.randint(8, 16), R.randint(3, 14)), lambda n, a: a < n and 3 <= n // math.gcd(a, n) <= 5); d = math.gcd(a, n); H = list(range(0, n, d))
    return mc('onder', f'Welke verzameling is de ondergroep ⟨{a}⟩ van {zn(n)} (optellen modulo {n})?', uniek(zet(H), [zet(H[1:]), zet([0, a]), zet(H[:-1])]), 0, f'Tel steeds {a} op: {", ".join(str(a*i%n) for i in range(1, len(H)+1))}. Op volgorde: {zet(H)}.', 'T1')
def on_aantal(R):
    n = R.choice([8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 24, 28, 30]); d = [k for k in range(1, n + 1) if n % k == 0]
    return gt('onder', f'Hoeveel ondergroepen heeft {zn(n)}? Tel {{0}} en de hele groep mee.', len(d), f'Bij elke deler hoort één ondergroep. De delers zijn {", ".join(map(str, d))}.', tol=0.001, rtti='T2', fouten=fout(len(d), [(len(d) - 2, 'Tel {0} en de hele groep ook mee.'), (len(d) - 1, 'Tel {0} en de hele groep allebei mee.')]))
def on_sym(R):
    G = D4; gesloten = lambda l: all(maal(G, a, b) in l for a in l for b in l)
    goed = R.choice([['e', 'r²'], ['e', 'h'], ['e', 'v'], ['e', 'r', 'r²', 'r³'], ['e', 'r²', 'h', 'v']]); nee = R.sample([['e', 'r'], ['e', 'h', 'v'], ['e', 'r', 'r²'], ['r', 'r²', 'r³'], ['e', 'r²', 'h'], ['h', 'v'], ['e', 'r', 'h']], 3)
    assert gesloten(goed) and not any('e' in l and gesloten(l) for l in nee)
    return mc('onder', f'{UIT4} Welke verzameling is een ondergroep?', [zet(goed)] + [zet(l) for l in nee], 0, f'e zit in {zet(goed)}, en elke combinatie blijft erbinnen. Bij de andere mist e of kom je erbuiten.', 'T2')

# ---------------- Lagrange ----------------
def la_neven(R):
    d, k, a = zoek(R, lambda R: (R.randint(3, 5), R.randint(2, 4), R.randint(1, 15)), lambda d, k, a: a % d and a < d * k); n = d * k; H = list(range(0, n, d)); g = sorted((a + h) % n for h in H)
    return mc('lagrange', f'In {zn(n)} (optellen modulo {n}) is H = {zet(H)}. Welke verzameling is de nevenklasse {a} + H?', uniek(zet(g), [zet(H), zet(sorted((x + 1) % n for x in g)), zet(sorted(set(H + [a])))]), 0, f'Tel {a} op bij elk element van H, modulo {n}: {zet(g)}.', 'T1')
def la_index(R):
    m, k = zoek(R, lambda R: (R.randint(3, 12), R.randint(2, 9)), lambda m, k: m != k)
    return gt('lagrange', f'Een groep heeft {m*k} elementen. Een ondergroep H heeft er {m}. Hoeveel verschillende nevenklassen heeft H?', k, f'Alle nevenklassen hebben {m} elementen: {m*k} : {m} = {k}.', tol=0.001, fouten=fout(k, [(k - 1, 'H zelf telt ook mee.'), (m, 'Dat is de grootte van een nevenklasse.')]))
def la_niet(R):
    n = R.choice([10, 12, 14, 15, 16, 18, 20, 21, 24, 28, 30]); d = [k for k in range(2, n) if n % k == 0]; g = R.choice([k for k in range(3, n) if n % k])
    return mc('lagrange', f'Een groep heeft {n} elementen. Welke orde kan een ondergroep zeker niet hebben?', [str(g)] + [str(x) for x in R.sample(d, 2)], 0, f'De orde moet een deler van {n} zijn. {g} is dat niet.', 'T1')
def la_jo(R):
    n, m = R.choice([(12, 6), (24, 12), (60, 30), (60, 20), (60, 15)]); g = R.choice([k for k in range(5, n) if n % k])
    return jo('lagrange', f'Een groep heeft {n} elementen. Verder weet je niets. Is het zeker waar?', [[f'Er is geen ondergroep van orde {g}.', True], [f'Er is een ondergroep van orde {m}.', False], [f'De orde van elk element is een deler van {n}.', True]],
              f'De stelling van Lagrange zegt welke ordes niet kunnen. {m} is een deler van {n}, maar dat is geen garantie. Zo heeft A₄ 12 elementen en geen ondergroep van orde 6.')

BANK = dict(
    bid='groepen', titel='Groepen en permutaties', pad='../wiskunde/groepen-permutaties.html', naam='Groepen en permutaties', oefen='?tab=oefen',
    jaren=[5, 6], niveaus=['vwo'], doelgroep='verdieping vwo en hoger onderwijs',
    oms='Symmetrieën van figuren, permutaties en kringen, de groepsregels, groepstabellen, ondergroepen, nevenklassen en de stelling van Lagrange.',
    lds=[('symmetrie', 'Je kunt de symmetrieën van een figuur tellen en twee bewegingen na elkaar uitvoeren.'),
         ('perm', 'Je kunt permutaties samenstellen, omkeren en tellen.'),
         ('kring', 'Je kunt een permutatie in kringen schrijven, de orde vinden en zeggen of hij even of oneven is.'),
         ('groep', 'Je kunt met de vier groepsregels nagaan of iets een groep is.'),
         ('tabel', 'Je kunt een groepstabel lezen, de orde van een element vinden en zeggen of een groep abels is.'),
         ('onder', 'Je kunt ondergroepen herkennen en vinden welke ondergroep een element voortbrengt.'),
         ('lagrange', 'Je kunt nevenklassen opschrijven en de stelling van Lagrange gebruiken.')],
    fams=[sy_tel, sy_hoek, sy_na, sy_plek, pe_punt, pe_inv, pe_fac, kr_maak, kr_orde, kr_even, kr_maal, gr_welke, gr_regel, gr_inv, gr_nieuw,
          ta_orde, ta_macht, ta_leeg, ta_abels, on_voort, on_verz, on_aantal, on_sym, la_neven, la_index, la_niet, la_jo])

if __name__ == '__main__':
    import random
    from varianten import controleer
    from math import cos, sin, radians, hypot
    # De tabellen van driehoek en vierkant onafhankelijk nagerekend met coördinaten.
    def beeld(pts, f): return tuple(min(range(len(pts)), key=lambda i: hypot(pts[i][0] - f(p)[0], pts[i][1] - f(p)[1])) for p in pts)
    draai = lambda h: lambda p: (cos(radians(h)) * p[0] - sin(radians(h)) * p[1], sin(radians(h)) * p[0] + cos(radians(h)) * p[1])
    spiegel = lambda h: lambda p: (cos(radians(2*h)) * p[0] + sin(radians(2*h)) * p[1], sin(radians(2*h)) * p[0] - cos(radians(2*h)) * p[1])
    hoeken = lambda l: [(cos(radians(h)), sin(radians(h))) for h in l]
    P3, P4 = hoeken([90, 210, 330]), hoeken([135, 225, 315, 45])
    for G, P, B in [(D3, P3, {'e': draai(0), 'r': draai(120), 'r²': draai(240), 's₁': spiegel(90), 's₂': spiegel(210), 's₃': spiegel(330)}),
                    (D4, P4, {'e': draai(0), 'r': draai(90), 'r²': draai(180), 'r³': draai(270), 'h': spiegel(0), 'v': spiegel(90), 'd₁': spiegel(135), 'd₂': spiegel(45)})]:
        for a, b in product(G, G):
            assert G[a] == beeld(P, B[a]) and na(G[a], G[b]) == beeld(P, lambda p: B[a](B[b](p))), (a, b)
    R = random.Random(1); ld = {i for i, _ in BANK['lds']}
    for f in BANK['fams']:
        vs = [controleer(f(R), f.__name__) for _ in range(400)]; ok = [v for v in vs if v]
        n = len({v['q'] + str(v.get('opts')) + str(v.get('rij')) for v in ok}); assert n >= 5 and len(ok) > 390, (f.__name__, len(ok), n)
        for v in ok:
            assert v['ld'] in ld
            for w, _ in v.get('fouten') or []: assert abs(w - v['a']) > .01
    print(f"{BANK['bid']}: {len(BANK['fams'])} families, elk 400 versies in orde.")
