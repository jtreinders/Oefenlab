"""Vragenbank bij Kansverdelingen. Elke familie is een generator; zie extra_banken.py voor de afspraken."""
import math
from statistics import NormalDist
from banken import mc, gt
from varianten import nl
from extra_banken import ig_mc

C = math.comb
def d3(p): return f'{p:.3f}'.replace('.', ',')
def d2(p): return f'{p:.2f}'.replace('.', ',')
def b(n, p, k): return C(n, k) * p ** k * (1 - p) ** (n - k)
def cum(n, p, k): return sum(b(n, p, i) for i in range(0, k + 1))
def kn(ld, q, p, uitleg, rtti='T1', fouten=(), tol=0.00051):
    """Een kans op drie decimalen, met de fout 'als percentage'."""
    return gt(ld, q + ' Geef een getal tussen 0 en 1. Rond af op drie decimalen.', p, uitleg, tol=tol, rtti=rtti,
              fouten=[[round(100 * p, 1), 'Geef de kans als getal tussen 0 en 1.']] + [[w, t] for w, t in fouten if abs(w - p) > 0.004])
def ctx(R):
    n = R.randint(6, 18); w, x, ps = R.choice([('Van alle fietsers rijdt {}% zonder licht. Je bekijkt {} willekeurige fietsers.', 'fietsers zonder licht', [10, 15, 20, 25]), ('Een speler scoort {}% van de strafschoppen. Je bekijkt er {}. De kans blijft gelijk.', 'doelpunten', [60, 70, 75, 80]), ('Een bus is met kans {}% te laat. Je neemt {} keer de bus.', 'keer te laat', [10, 20, 30, 40])])
    p = R.choice(ps); return w.format(p, n), x, n, p / 100

def kv_ev(R):
    x = R.choice([[0, 1, 2, 3], [0, 1, 2, 4], [1, 2, 3, 5]]); p = R.choice([[.1, .2, .4, .3], [.2, .3, .3, .2], [.5, .3, .1, .1], [.4, .3, .2, .1], [.3, .3, .3, .1]]); mu = round(sum(a * c for a, c in zip(x, p)), 3)
    return gt('ev', f'X kan de waarden {", ".join(map(str, x[:-1]))} en {x[-1]} hebben. De kansen zijn, in dezelfde volgorde, {" · ".join(nl(c) for c in p)}. Bereken de verwachtingswaarde.', mu, f'{" + ".join(f"{a} × {nl(c)}" for a, c in zip(x, p))} = {nl(mu)}.', tol=0.0051, fouten=[[sum(x) / 4, 'Neem de kansen mee: elke waarde keer zijn kans.']] if abs(sum(x) / 4 - mu) > .01 else None)
def kv_mis(R):
    p = R.sample([.05, .1, .15, .2, .25], 3); u = round(1 - sum(p), 2)
    return gt('ev', f'Een kansverdeling heeft vier uitkomsten. Drie kansen zijn {nl(p[0])}, {nl(p[1])} en {nl(p[2])}. Hoe groot is de vierde kans?', u, f'Alle kansen samen zijn 1: 1 − {nl(round(sum(p), 2))} = {nl(u)}.', tol=0.0005, rtti='R')
def kv_spel(R):
    N, a, n2, c, inl = R.choice([(100, 50, 10, 5, 2), (200, 100, 20, 5, 2), (50, 20, 5, 4, 1), (100, 25, 20, 2, 1), (200, 50, 10, 10, 1)]); u = (a + n2 * c) / N; w = round(u - inl, 3)
    return gt('spel', f'Een loterij heeft {N} loten van € {inl}. Er is één prijs van € {a} en er zijn {n2} prijzen van € {c}. Hoeveel euro win je gemiddeld per lot? Zet een minteken bij verlies.', w, f'Gemiddeld terug: ({a} + {n2} × {c}) : {N} = € {d2(u)}. Winst: {d2(u)} − {inl} = {d2(w)}.', tol=0.0051, rtti='T2', fouten=[[u, 'Trek de inleg er nog af.']])
def kv_sd(R):
    x, p, v = R.choice([((0, 1, 2, 3), (.1, .2, .3, .4), 1), ((0, 1, 2, 3), (.4, .3, .2, .1), 1), ((1, 2, 3, 4), (.4, .1, .1, .4), 1.85), ((1, 2, 3, 4), (.1, .4, .4, .1), .65), ((0, 2, 4, 6), (.2, .3, .3, .2), 4.2)]); s = math.sqrt(v); mu = sum(a * c for a, c in zip(x, p))
    return gt('sd', f'X heeft de waarden {", ".join(map(str, x))} met kansen {" · ".join(nl(c) for c in p)}. Bereken de standaardafwijking. Rond af op twee decimalen.', s, f'μ = {nl(round(mu, 3))}. De variantie is {nl(v)}. σ = √{nl(v)} ≈ {d2(s)}.', tol=0.0051, rtti='T2', fouten=[[v, 'Dat is de variantie. Neem nog de wortel.']] if v != 1 else None)
def kv_som(R):
    n, s, m = R.choice([4, 9, 16, 25]), R.choice([3, 5, 8, 10]), R.choice([50, 120, 200]); k = R.random() < .5; r = math.isqrt(n); u = s * r if k else s / r
    return gt('wortel', f'Een pakje weegt gemiddeld {m} gram met σ = {s} gram. Je neemt {n} pakjes, onafhankelijk van elkaar. Bereken de standaardafwijking van {"het totale gewicht" if k else "het gemiddelde gewicht"}. Rond zo nodig af op twee decimalen.', u, f'{s} {"×" if k else ":"} √{n} = {nl(round(u, 2))}.', tol=0.0051, rtti='T2', fouten=[[s * n if k else s / n, f'Gebruik √{n} = {r}, niet {n}.']])
def kv_wel(R):
    q, a = R.choice([('Je gooit 20 keer met een dobbelsteen en telt de zessen.', 0), ('Je pakt 5 kaarten uit een stok, zonder terugleggen, en telt de harten.', 1), ('Je gooit een munt tot je kop hebt en telt de worpen.', 2), ('Bij 30 vierkeuzevragen gok je alles. Je telt de goede antwoorden.', 0), ('Uit een groep van 12 leerlingen kies je er 4 en je telt de brildragers.', 1), ('Je test onderdelen tot je een kapot onderdeel vindt.', 2)])
    return mc('binomiaal', f'{q} Is het aantal binomiaal verdeeld?', ['ja', 'nee, de kans verandert steeds', 'nee, het aantal pogingen ligt niet vast'], a, ['Een vast aantal onafhankelijke pogingen met steeds dezelfde kans.', 'Zonder terugleggen verandert de kans bij elke keer trekken.', 'Je stopt pas bij het eerste succes.'][a], 'R')
def kv_precies(R):
    w, x, n, p = ctx(R); k = min(n - 1, max(1, round(n * p) + R.randint(-1, 1))); a = b(n, p, k)
    return kn('binomiaal', f'{w} Hoe groot is de kans op precies {k} {x}?', a, f'({n} nCr {k}) × {nl(p)}^{k} × {nl(round(1 - p, 2))}^{n - k} ≈ {d3(a)}.', fouten=[(cum(n, p, k), f'Dat is de kans op hoogstens {k}.'), (p ** k * (1 - p) ** (n - k), 'Vermenigvuldig nog met het aantal volgordes.')])
def kv_min(R):
    w, x, n, p = ctx(R); k = min(n - 1, max(2, round(n * p) + R.randint(0, 1))); a = 1 - cum(n, p, k - 1)
    return kn('cumulatief', f'{w} Hoe groot is de kans op minstens {k} {x}?', a, f'1 − P(X ≤ {k - 1}) ≈ {d3(a)}.', 'T2', [(1 - cum(n, p, k), f'Zo telt {k} zelf niet mee. Gebruik 1 − P(X ≤ {k - 1}).')])
def kv_omzet(R):
    k = R.randint(4, 9); s = R.randint(0, 3); q, g, f = [(f'P(X ≥ {k})', f'1 − P(X ≤ {k - 1})', [f'1 − P(X ≤ {k})', f'P(X ≤ {k - 1})']), (f'P(X > {k})', f'1 − P(X ≤ {k})', [f'1 − P(X ≤ {k - 1})', f'P(X ≤ {k})']), (f'P(X < {k})', f'P(X ≤ {k - 1})', [f'P(X ≤ {k})', f'1 − P(X ≤ {k - 1})']), (f'P({k} ≤ X ≤ {k + 3})', f'P(X ≤ {k + 3}) − P(X ≤ {k - 1})', [f'P(X ≤ {k + 3}) − P(X ≤ {k})', f'P(X ≤ {k + 2}) − P(X ≤ {k - 1})'])][s]
    return ig_mc(R, 'cumulatief', f'X telt hele aantallen. Wat is gelijk aan {q}?', g, f, f'Schrijf op welke aantallen meedoen. Dan zie je: {q} = {g}.', 'T1')
def kv_mu(R):
    n, p = R.choice([(50, .2), (80, .25), (100, .4), (150, .6), (200, .3), (400, .5), (60, .1)]); s = math.sqrt(n * p * (1 - p))
    return gt('musigma', f'X is binomiaal verdeeld met n = {n} en p = {nl(p)}. Bereken de standaardafwijking. Rond af op twee decimalen.', s, f'√({n} × {nl(p)} × {nl(round(1 - p, 2))}) ≈ {d2(s)}.', tol=0.0051, fouten=[[s * s, 'Neem nog de wortel.'], [n * p, 'Dat is de verwachtingswaarde.']])
def kv_mu2(R):
    n, p = R.choice([(40, .25), (120, .3), (250, .4), (90, .7), (500, .02)]); w = R.choice(['mensen krijgen een brief', 'zaadjes worden geplant', 'klanten krijgen een aanbod'])
    return gt('musigma', f'{n} {w}. De kans op succes is steeds {nl(p)}. Hoeveel successen verwacht je?', round(n * p, 4), f'{n} × {nl(p)} = {nl(round(n * p, 4))}.', rtti='R')
def nctx(R):
    return R.choice([('De inhoud van een fles', 'ml', 500, 4), ('De lengte van een groep mannen', 'cm', 180, 7), ('Het gewicht van een brood', 'gram', 800, 12), ('De levensduur van een batterij', 'uur', 60, 5)])
def kv_vuist(R):
    w, e, m, s = nctx(R); a, z, pc, u = R.choice([(-1, 1, 68, 'Binnen 1σ van het gemiddelde ligt 68%.'), (-2, 2, 95, 'Binnen 2σ van het gemiddelde ligt 95%.'), (None, 1, 84, '50% + 34% = 84%.'), (2, None, 2.5, 'Buiten 2σ ligt 5%, dus 2,5% aan elke kant.'), (1, None, 16, 'Buiten 1σ ligt 32%, dus 16% aan elke kant.'), (0, 2, 47.5, 'De helft van 95% is 47,5%.')])
    q = f'minder dan {m + z * s} {e}' if a is None else f'meer dan {m + a * s} {e}' if z is None else f'tussen {m + a * s} en {m + z * s} {e}'
    return gt('vuist', f'{w} is normaal verdeeld met μ = {m} en σ = {s} {e}. Hoeveel procent is {q}? Gebruik de vuistregels.', pc, u, tol=0.6, eenheid='%')
def kv_z(R):
    m, s, z = R.choice([50, 100, 170]), R.choice([4, 5, 8, 10]), R.choice([-2, -1.5, -.5, .5, 1.5, 2.5]); g = m + z * s
    return gt('normaal', f'Een normale verdeling heeft μ = {m} en σ = {s}. Bereken de z-waarde van {nl(g)}.', z, f'({nl(g)} − {m}) : {s} = {nl(z)}.', tol=0.005, rtti='R', fouten=[[-z, 'Het is waarde min gemiddelde. Let op het teken.'], [z * s, 'Deel nog door de standaardafwijking.']])
def kv_norm(R):
    w, e, m, s = nctx(R); z = R.choice([-1.4, -.8, .6, 1.2, 1.7]); g = round(m + z * s, 1); hoog = R.random() < .5; p = NormalDist(m, s).cdf(g); a = 1 - p if hoog else p
    return kn('normaal', f'{w} is normaal verdeeld met μ = {m} en σ = {s} {e}. Hoe groot is de kans op een waarde {"boven" if hoog else "onder"} {nl(g)} {e}?', a, f'z = ({nl(g)} − {m}) : {s} ≈ {d2((g - m) / s)}. De kans is ≈ {d3(a)}.', 'T2', [(1 - a, 'Dat is de andere kant van de grens.')], tol=0.0021)
def kv_grens(R):
    w, e, m, s = nctx(R); pc = R.choice([5, 10, 20, 25]); hoog = R.random() < .5; g = NormalDist(m, s).inv_cdf(1 - pc / 100 if hoog else pc / 100)
    return gt('grens', f'{w} is normaal verdeeld met μ = {m} en σ = {s} {e}. Bij welke grens hoort de {"hoogste" if hoog else "laagste"} {pc}%? Rond af op één decimaal.', g, f'Links van de grens ligt {nl((100 - pc if hoog else pc) / 100)}. De grens is ≈ {f"{g:.1f}".replace(".", ",")} {e}.', tol=0.071, eenheid=e, rtti='T2', fouten=[[2 * m - g, 'Die grens ligt aan de andere kant van het gemiddelde.']])
def kv_corr(R):
    k = R.randint(20, 60); hoog = R.random() < .5
    return gt('benader', f'Je benadert een binomiale kans met een normale verdeling. Welke grens neem je bij P(X {"≥" if hoog else "≤"} {k})?', k - .5 if hoog else k + .5, f'De hele staaf van {k} moet meedoen: {nl(k - .5 if hoog else k + .5)}.', fouten=[[k, 'Dan snijd je de staaf doormidden.'], [k + .5 if hoog else k - .5, f'Dan doet de staaf van {k} niet mee.']])
def kv_poisson(R):
    l, k = R.choice([2, 3, 4]), R.randint(0, 4); a = math.exp(-l) * l ** k / math.factorial(k)
    return kn('hoger', f'Het aantal telefoontjes per uur is Poissonverdeeld met gemiddelde {l}. Hoe groot is de kans op precies {k} telefoontjes in een uur?', a, f'e^(−{l}) × {l}^{k} : {k}! ≈ {d3(a)}.', 'T2')
def kv_geo(R):
    p, k = R.choice([.2, .25, .4, .5]), R.randint(2, 5); a = (1 - p) ** (k - 1) * p
    return kn('hoger', f'De kans op raak is steeds {nl(p)}. Hoe groot is de kans dat het bij poging {k} voor het eerst raak is?', a, f'{k - 1} keer mis en dan raak: {nl(1 - p)}^{k - 1} × {nl(p)} ≈ {d3(a)}.', 'T2', [((1 - p) ** k * p, 'Je telde één misser te veel.')])

BANK = dict(
    bid='kansverdelingen', titel='Kansverdelingen', pad='../wiskunde/kansverdelingen.html', naam='Kansverdelingen', oefen='?tab=oefen',
    jaren=[4, 5, 6], niveaus=['havo', 'vwo'], doelgroep='havo/vwo bovenbouw',
    oms='Verwachtingswaarde, standaardafwijking, binomiale en normale verdeling, wortel-n-wet, normale benadering en Poisson.',
    lds=[('ev', 'Je kunt een verwachtingswaarde berekenen.'), ('spel', 'Je kunt zeggen of een spel eerlijk is.'), ('sd', 'Je kunt de standaardafwijking van een kansverdeling berekenen (vwo).'), ('wortel', 'Je kunt de wortel-n-wet gebruiken (vwo).'),
         ('binomiaal', 'Je kunt een binomiale verdeling herkennen en een kans berekenen.'), ('cumulatief', 'Je kunt rekenen met hoogstens en minstens.'), ('musigma', 'Je kunt μ en σ van een binomiale verdeling berekenen.'),
         ('vuist', 'Je kunt de vuistregels van de normale verdeling gebruiken.'), ('normaal', 'Je kunt een kans berekenen bij een normale verdeling.'), ('grens', 'Je kunt een grens berekenen bij een gegeven kans.'),
         ('benader', 'Je kunt de continuïteitscorrectie gebruiken (vwo).'), ('hoger', 'Je kunt rekenen met Poisson en wachttijden (hbo/wo).')],
    fams=[kv_ev, kv_mis, kv_spel, kv_sd, kv_som, kv_wel, kv_precies, kv_min, kv_omzet, kv_mu, kv_mu2, kv_vuist, kv_z, kv_norm, kv_grens, kv_corr, kv_poisson, kv_geo])
