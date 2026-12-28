"""Vragenbank bij Tellen en kansregels. Elke familie is een generator; zie extra_banken.py voor de afspraken."""
import math
from banken import mc, gt
from varianten import nl
from extra_banken import ig_mc

C, F = math.comb, math.factorial
def kn(ld, q, p, uitleg, rtti='T1', fouten=()):
    """Een kans op drie decimalen, met de fout 'als percentage'."""
    return gt(ld, q + ' Geef een getal tussen 0 en 1. Rond af op drie decimalen.', p, uitleg, tol=0.00051, rtti=rtti,
              fouten=[[round(100 * p, 1), 'Geef de kans als getal tussen 0 en 1.']] + [[w, t] for w, t in fouten if abs(w - p) > 0.002])
def d3(p): return f'{p:.3f}'.replace('.', ',')

def tk_soort(R):
    w, a = R.choice([('Je kiest een code van 4 cijfers. Een cijfer mag vaker voorkomen.', 0), ('Je zet alle 7 schilderijen op volgorde.', 1), ('Van de 20 leerlingen kies je er 3 voor een groepje.', 2), ('Je beantwoordt 10 vragen met ja of nee.', 0), ('Zes atleten komen na elkaar over de finish.', 1), ('Je pakt 5 kaarten uit een stok van 52.', 2)])
    return mc('soort', f'{w} Welke berekening past erbij?', ['een macht (nᵏ)', 'een faculteit (n!)', 'een combinatie (n nCr k)'], a,
              ['Herhaling mag en de volgorde telt: vermenigvuldig steeds met hetzelfde getal.', 'Alles komt op volgorde: n × (n − 1) × … × 1.', 'De volgorde telt niet en herhaling mag niet.'][a], 'R')
def tk_macht(R):
    n, k = R.choice([(10, 3), (10, 4), (6, 3), (26, 2), (4, 5), (3, 6), (2, 8)])
    return gt('soort', f'Een code heeft {k} plekken. Op elke plek kan een van {n} tekens staan. Tekens mogen vaker voorkomen. Hoeveel codes zijn er?', n ** k, f'{n} tot de macht {k} is {nl(n ** k)}.', fouten=[[n * k, 'Vermenigvuldig per plek: n × n × …'], [k ** n, 'Het aantal plekken is de exponent.']] if n * k != n ** k else None)
def tk_perm(R):
    n, k = R.randint(6, 12), R.randint(2, 4)
    return gt('perm', f'Aan een race doen {n} auto’s mee. Hoeveel uitslagen zijn er voor de eerste {k} plaatsen?', math.perm(n, k), f'{" × ".join(str(n - i) for i in range(k))} = {nl(math.perm(n, k))}.', fouten=[[n ** k, 'Een auto kan niet twee plaatsen hebben.'], [C(n, k), 'De volgorde telt hier wel mee.']])
def tk_fac(R):
    n = R.randint(4, 8); w = R.choice(['boeken op een plank', 'mensen op een rij', 'nummers in een afspeellijst'])
    return gt('perm', f'Op hoeveel manieren kun je {n} verschillende {w} op volgorde zetten?', F(n), f'{n}! = {nl(F(n))}.', fouten=[[n * n, 'Elke keer is er één keuze minder.']])
def tk_comb(R):
    n, k = R.randint(7, 15), R.randint(2, 4); w = R.choice(['leerlingen voor een groepje', 'boeken voor de vakantie', 'spelers voor de selectie'])
    return gt('comb', f'Je kiest {k} van de {n} {w}. De volgorde telt niet. Hoeveel keuzes zijn er?', C(n, k), f'{n} nCr {k} = {nl(C(n, k))}.', fouten=[[math.perm(n, k), f'Deel nog door {k}! = {F(k)}: de volgorde telt niet.']])
def tk_groep(R):
    a, b, p, q = R.randint(4, 8), R.randint(4, 8), R.randint(1, 2), R.randint(1, 3)
    return gt('comb', f'In een koor zitten {a} alten en {b} bassen. Voor een optreden kies je {p} alt{"en" if p > 1 else ""} en {q} bas{"sen" if q > 1 else ""}. Hoeveel groepen zijn er?', C(a, p) * C(b, q), f'({a} nCr {p}) × ({b} nCr {q}) = {C(a, p)} × {C(b, q)} = {C(a, p) * C(b, q)}.', rtti='T2', fouten=[[C(a, p) + C(b, q), 'Je kiest alten én bassen: vermenigvuldig.'], [C(a + b, p + q), 'Zo tel je ook andere verdelingen mee.']])
def tk_route(R):
    b, h = R.randint(3, 6), R.randint(2, 4)
    return gt('pascal', f'Een rooster is {b} hokjes breed en {h} hokjes hoog. Je loopt van linksonder naar rechtsboven, alleen naar rechts of omhoog. Hoeveel kortste routes zijn er?', C(b + h, h), f'Elke route heeft {b + h} stappen, waarvan {h} omhoog: {b + h} nCr {h} = {C(b + h, h)}.', rtti='T2', fouten=[[b * h, 'Dat is het aantal hokjes.'], [2 ** (b + h), f'Er moeten precies {h} stappen omhoog zijn.']])
def tk_pascal(R):
    n, k = R.randint(5, 9), R.randint(2, 4)
    return gt('pascal', f'In de driehoek van Pascal staan in rij {n} de getallen {C(n, k - 1)} en {C(n, k)} naast elkaar. Welk getal staat eronder, in rij {n + 1}?', C(n + 1, k), f'{C(n, k - 1)} + {C(n, k)} = {C(n + 1, k)}.', rtti='R')
def tk_binom(R):
    n, a, b = R.randint(3, 6), R.choice([1, 2, 3]), R.choice([1, 2, 3, -1, -2]); k = R.randint(1, n - 1); u = C(n, k) * a ** k * b ** (n - k)
    hk = f'({"" if a == 1 else a}x {"−" if b < 0 else "+"} {abs(b)})'; s = '⁰¹²³⁴⁵⁶'
    return gt('binomium', f'Werk {hk}{s[n]} uit. Welk getal staat er voor x{s[k] if k > 1 else ""}?', u, f'({n} nCr {k}) × {nl(a)}{s[k]} × ({nl(b)}){s[n - k]} = {C(n, k)} × {a ** k} × {"(" + nl(b ** (n - k)) + ")" if b ** (n - k) < 0 else nl(b ** (n - k))} = {nl(u)}.', rtti='T2', fouten=[[C(n, k), 'Neem ook de getallen in de haakjes mee, tot de juiste macht.'], [-u, 'Let op het minteken.']])
def tk_vaas(R):
    r, w, k = R.randint(4, 8), R.randint(4, 8), R.randint(2, 4); j = R.randint(1, k - 1); g, t = C(r, j) * C(w, k - j), C(r + w, k)
    return kn('kans', f'In een vaas zitten {r} rode en {w} witte ballen. Je pakt er {k} tegelijk. Hoe groot is de kans op precies {j} rode?', g / t, f'({r} nCr {j}) × ({w} nCr {k - j}) : ({r + w} nCr {k}) = {g} : {t} ≈ {d3(g / t)}.', 'T2', [(C(k, j) * (r / (r + w)) ** j * (w / (r + w)) ** (k - j), 'Dat is met terugleggen.')])
def tk_minstens(R):
    r, w, k = R.randint(3, 6), R.randint(4, 8), R.randint(2, 3); p = 1 - C(w, k) / C(r + w, k)
    return kn('kans', f'In een doos zitten {r} kapotte en {w} goede lampjes. Je pakt er {k} tegelijk. Hoe groot is de kans op ten minste één kapot lampje?', p, f'1 − ({w} nCr {k}) : ({r + w} nCr {k}) = 1 − {C(w, k)} : {C(r + w, k)} ≈ {d3(p)}.', 'T2', [(1 - p, 'Dat is de kans op geen enkel kapot lampje. Neem 1 min die kans.')])
def tk_som(R):
    ab, a, b, o = R.randint(3, 12), R.randint(5, 25), R.randint(5, 25), R.randint(5, 25); n = a + b + ab + o
    return gt('som', f'Van de {n} leerlingen sporten er {a + ab}. {b + ab} leerlingen spelen een instrument. {ab} doen allebei. Hoeveel leerlingen doen geen van beide?', o, f'Minstens één: {a + ab} + {b + ab} − {ab} = {a + b + ab}. Geen van beide: {n} − {a + b + ab} = {o}.', rtti='T2', fouten=[[o - ab, f'De {ab} die allebei doen, trek je nu twee keer af.'], [a + b + ab, 'Dat zijn de leerlingen die minstens één van de twee doen.']])
def tk_of(R):
    pa, pb = R.choice([.3, .4, .5, .6]), R.choice([.2, .25, .35]); pab = R.choice([.05, .1, .15]); u = round(pa + pb - pab, 3)
    return gt('som', f'P(A) = {nl(pa)}, P(B) = {nl(pb)} en P(A en B) = {nl(pab)}. Bereken P(A of B).', u, f'{nl(pa)} + {nl(pb)} − {nl(pab)} = {nl(u)}.', tol=0.0005, fouten=[[round(pa + pb, 3), 'De overlap telt nu dubbel.']])
def tk_vw(R):
    a, b, c, d = (R.randint(6, 30) for _ in range(4))
    return kn('voorwaarde', f'In klas 4 komen {a} leerlingen met de fiets en {b} met de bus. In klas 5 zijn dat er {c} en {d}. Je kiest iemand uit klas 4. Hoe groot is de kans dat die leerling met de fiets komt?', a / (a + b), f'De groep is klas 4: {a} + {b} = {a + b}. De kans is {a} : {a + b} ≈ {d3(a / (a + b))}.', 'T1', [(a / (a + b + c + d), 'Je weet al dat de leerling uit klas 4 komt. Deel door die groep.'), (a / (a + c), 'Je hebt de voorwaarde omgedraaid.')])
def tk_vwmc(R):
    x, y = R.choice([('sport', 'muziek'), ('regen', 'wind'), ('ziek', 'koorts'), ('bus', 'te laat'), ('vwo', 'bijbaan')])
    return ig_mc(R, 'voorwaarde', f'Wat betekent P({x} | {y})?', f'de kans op {x}, als je weet dat {y} geldt', [f'de kans op {y}, als je weet dat {x} geldt', f'de kans dat {x} en {y} allebei gelden'], 'Achter het streepje staat wat je al weet.', 'R')
def tk_onaf(R):
    pa, pb = R.choice([(.4, .5), (.2, .3), (.6, .5), (.25, .4), (.3, .7)]); ja = R.random() < .5; v = round(pa * pb, 4); pab = v if ja else round(v + R.choice([-.03, .04, .05]), 4)
    return mc('onafh', f'P(A) = {nl(pa)}, P(B) = {nl(pb)} en P(A en B) = {nl(pab)}. Zijn A en B onafhankelijk?', ['ja', 'nee'], 0 if ja else 1, f'{nl(pa)} × {nl(pb)} = {nl(v)}. Dat is {"gelijk" if ja else "niet gelijk"} aan P(A en B).', 'T1')
def tk_onafk(R):
    pa, pb = R.choice([.2, .3, .4, .6, .7]), R.choice([.1, .25, .5, .8])
    return gt('onafh', f'A en B zijn onafhankelijk. P(A) = {nl(pa)} en P(B) = {nl(pb)}. Bereken P(A en B).', round(pa * pb, 4), f'{nl(pa)} × {nl(pb)} = {nl(round(pa * pb, 4))}.', tol=0.0005, fouten=[[round(pa + pb, 3), 'Bij en vermenigvuldig je.']])
def tk_bayes(R):
    b, s, v = R.choice([1, 2, 5]), R.choice([80, 90, 95]), R.choice([2, 5, 10]); z, g = 100 * b * s / 100, (10000 - 100 * b) * v / 100
    return kn('omkeren', f'Een ziekte komt voor bij {b}% van de mensen. Een test geeft een melding bij {s}% van de zieken en bij {v}% van de gezonden. Iemand krijgt een melding. Hoe groot is de kans dat die persoon ziek is?', z / (z + g), f'Op 10.000 mensen: {nl(z)} terechte en {nl(g)} onterechte meldingen. {nl(z)} : {nl(z + g)} ≈ {d3(z / (z + g))}.', 'I', [(s / 100, 'Dat is de kans op een melding als iemand ziek is.')])
def tk_vf(R):
    m, k = R.randint(2, 4), R.randint(2, 4); s = R.randint(2, m + k - 1); a = sum(1 for i in range(m + 1) if 0 <= s - i <= k); t = ' + '.join; p = lambda n: t(['1', 'x', 'x²', 'x³', 'x⁴'][:n + 1])
    return gt('voortbrengend', f'Werk ({p(m)})({p(k)}) uit. Welk getal staat er voor x{"⁰¹²³⁴⁵⁶⁷⁸"[s]}?', a, f'Tel de paren met samen exponent {s}: dat zijn er {a}.', rtti='T2')

BANK = dict(
    bid='tellen-en-kansregels', titel='Tellen en kansregels', pad='../wiskunde/tellen-en-kansregels.html', naam='Tellen en kansregels', oefen='?tab=oefen',
    jaren=[4, 5, 6], niveaus=['havo', 'vwo'], doelgroep='havo/vwo bovenbouw',
    oms='Permutaties, combinaties, driehoek van Pascal, binomium, Venndiagram, voorwaardelijke kans, onafhankelijkheid en de regel van Bayes.',
    lds=[('soort', 'Je kunt kiezen of de volgorde telt en of herhaling mag.'), ('perm', 'Je kunt het aantal volgordes berekenen.'), ('comb', 'Je kunt het aantal combinaties berekenen.'),
         ('pascal', 'Je kunt routes tellen en de driehoek van Pascal gebruiken.'), ('binomium', 'Je kunt het binomium van Newton gebruiken (vwo).'), ('kans', 'Je kunt een kans berekenen met combinaties.'),
         ('som', 'Je kunt een Venndiagram en de somregel gebruiken.'), ('voorwaarde', 'Je kunt een voorwaardelijke kans berekenen.'), ('onafh', 'Je kunt controleren of gebeurtenissen onafhankelijk zijn.'),
         ('omkeren', 'Je kunt een voorwaardelijke kans omkeren (vwo).'), ('voortbrengend', 'Je kunt tellen met een voortbrengende functie (hoger onderwijs).')],
    fams=[tk_soort, tk_macht, tk_perm, tk_fac, tk_comb, tk_groep, tk_route, tk_pascal, tk_binom, tk_vaas, tk_minstens, tk_som, tk_of, tk_vw, tk_vwmc, tk_onaf, tk_onafk, tk_bayes, tk_vf])
