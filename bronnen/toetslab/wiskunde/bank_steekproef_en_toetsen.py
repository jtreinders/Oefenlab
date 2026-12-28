"""Vragenbank bij Steekproef en toetsen. Elke familie is een generator; zie extra_banken.py voor de afspraken. Alle gegevens zijn verzonnen."""
import math
from statistics import NormalDist
from banken import mc, gt
from varianten import nl
from extra_banken import ig_mc

C = math.comb
def d(p, n=3): return f'{p:.{n}f}'.replace('.', ',').replace('-', '−')
def cum(n, p, k): return sum(C(n, i) * p ** i * (1 - p) ** (n - i) for i in range(0, k + 1))
def kn(ld, q, p, uitleg, rtti='T1', fouten=(), tol=0.00051):
    return gt(ld, q + ' Geef een getal tussen 0 en 1. Rond af op drie decimalen.', p, uitleg, tol=tol, rtti=rtti,
              fouten=[[round(100 * p, 1), 'Geef de kans als getal tussen 0 en 1.']] + [[w, t] for w, t in fouten if abs(w - p) > 0.004])

def st_kies(R):
    q, g, f = R.choice([('Een school wil weten hoeveel leerlingen ontbijten.', 'leerlingen loten uit de hele leerlingenlijst', ['vragen in de rij bij de kantine', 'een oproep op de website van de school']), ('Een gemeente wil weten wat inwoners van de bus vinden.', 'inwoners loten uit het bevolkingsregister', ['mensen vragen die op de bus wachten', 'leden van de fietsersbond vragen']), ('Een bakkerij wil het gewicht van de broden controleren.', 'op willekeurige momenten een brood pakken', ['de eerste tien broden van de dag wegen', 'alleen broden wegen die klein lijken'])])
    return ig_mc(R, 'steekproef', f'{q} Welke steekproef is het best?', g, f, 'Bij loten heeft iedereen evenveel kans om mee te doen.', 'R')
def st_schat(R):
    n, N = R.choice([50, 100, 200, 250]), R.choice([1000, 2000, 5000, 12000]); k = R.randint(n // 5, 4 * n // 5)
    return gt('steekproef', f'In een aselecte steekproef van {n} mensen hebben er {k} een huisdier. De stad heeft {N} inwoners. Schat het aantal inwoners met een huisdier.', k * N // n, f'{k} : {n} × {N} = {k * N // n}.', tol=1)
def st_bip(R):
    n, p = R.choice([100, 200, 400, 500]), R.choice([.2, .3, .4, .5, .6]); s = math.sqrt(p * (1 - p) / n); hoog = R.random() < .5; g = p + 2 * s if hoog else p - 2 * s
    return gt('interval', f'In een steekproef van {n} is het deel {nl(p)}. Bereken de {"bovengrens" if hoog else "ondergrens"} van het 95%-betrouwbaarheidsinterval. Rond af op drie decimalen.', g, f'σ = √({nl(p)} × {nl(round(1 - p, 2))} : {n}) ≈ {d(s, 4)}. De grens is {nl(p)} {"+" if hoog else "−"} 2 × {d(s, 4)} ≈ {d(g)}.', tol=0.0016, rtti='T2', fouten=[[p + s if hoog else p - s, 'Neem twee keer de standaardafwijking.']] if s > .02 else None)
def st_bim(R):
    m, s, n = R.choice([80, 150, 480]), R.choice([10, 20, 30]), R.choice([25, 100, 400]); se = s / math.sqrt(n); hoog = R.random() < .5; g = m + 2 * se if hoog else m - 2 * se
    return gt('interval', f'Een steekproef van {n} heeft gemiddelde {m} en standaardafwijking {s}. Bereken de {"bovengrens" if hoog else "ondergrens"} van het 95%-betrouwbaarheidsinterval voor het gemiddelde.', g, f'{s} : √{n} = {nl(se)}. De grens is {m} {"+" if hoog else "−"} 2 × {nl(se)} = {nl(g)}.', tol=0.011, rtti='T2', fouten=[[m + 2 * s if hoog else m - 2 * s, f'Deel de standaardafwijking nog door √{n}.']])
def st_bet(R):
    a, b = R.choice([(472, 488), (61, 65), (148, 154)])
    return ig_mc(R, 'interval', f'Het 95%-betrouwbaarheidsinterval voor een gemiddelde loopt van {a} tot {b}. Wat betekent dat?', 'Zo’n interval bevat bij ongeveer 95 van de 100 steekproeven het echte gemiddelde.', [f'95% van de mensen zit tussen {a} en {b}.', f'Het echte gemiddelde is precies {(a + b) // 2}.'], 'Het interval gaat over het gemiddelde, niet over losse mensen.', 'T2')
def st_vier(R):
    n, f = R.choice([50, 100, 200, 250]), R.choice([2, 3])
    return gt('omvang', f'Bij een steekproef van {n} is het betrouwbaarheidsinterval te breed. Je wilt het {f} keer zo smal. Hoe groot moet de steekproef worden?', n * f * f, f'De breedte gaat met √n. {f} keer zo smal vraagt {f * f} keer zoveel mensen: {n * f * f}.', rtti='T2', fouten=[[n * f, f'Dan wordt het interval maar √{f} keer zo smal.']])
def st_n(R):
    p, b, n = R.choice([(.5, .1, 400), (.2, .1, 256), (.5, .2, 100), (.5, .05, 1600), (.2, .2, 64), (.5, .04, 2500)])
    return gt('omvang', f'Je verwacht een deel van ongeveer {nl(p)}. Het 95%-betrouwbaarheidsinterval mag {nl(b)} breed zijn. Hoe groot moet n minstens zijn?', n, f'4σ = {nl(b)}, dus σ = {nl(round(b / 4, 4))}. n = {nl(p)} × {nl(1 - p)} : {nl(round(b / 4, 4))}² = {n}.', tol=1, rtti='I', fouten=[[n / 4, 'Het interval is 4 standaardafwijkingen breed, niet 2.']])
def st_phi(R):
    while True:
        a, b, c, e = (R.randint(8, 50) for _ in range(4)); f = (a * e - b * c) / math.sqrt((a + b) * (c + e) * (a + c) * (b + e))
        if abs(f) > .05: break
    return gt('phi', f'Een kruistabel heeft in rij 1 de getallen {a} en {b}, en in rij 2 de getallen {c} en {e}. Bereken phi. Rond af op twee decimalen.', f, f'({a} × {e} − {b} × {c}) : √({a + b} × {c + e} × {a + c} × {b + e}) ≈ {d(f, 2)}.', tol=0.0051, fouten=[[-f, 'Let op het teken: eerst a × d, dan min b × c.']])
def st_phio(R):
    f = R.choice([-.52, -.31, -.12, .08, .15, .24, .35, .45, .61]); i = 2 if abs(f) > .4 else 1 if abs(f) >= .2 else 0
    return mc('phi', f'Bij een kruistabel is φ = {nl(f)}. Hoe groot is het verschil tussen de groepen?', ['gering', 'middelmatig', 'groot'], i, 'Het teken telt niet mee. Onder 0,2 is gering, boven 0,4 is groot.', 'R')
def st_eff(R):
    m, v, s1, s2 = R.choice([50, 60, 170]), R.choice([2, 3, 5, 6, 9]), R.choice([6, 8, 10]), R.choice([6, 8, 10, 12]); g = (s1 + s2) / 2
    return gt('effect', f'Groep A heeft gemiddelde {m + v} en standaardafwijking {s1}. Groep B heeft gemiddelde {m} en standaardafwijking {s2}. Bereken de effectgrootte. Rond af op twee decimalen.', v / g, f'{v} : {nl(g)} ≈ {d(v / g, 2)}.', tol=0.0051, fouten=[[v / (s1 + s2), 'Deel door het gemiddelde van de standaardafwijkingen, niet door de som.']])
def st_r(R):
    w, r, f = R.choice([('Alle punten liggen precies op een dalende lijn.', '−1', ['0', '1']), ('Alle punten liggen precies op een stijgende lijn.', '1', ['0', '−1']), ('De punten liggen zonder patroon door elkaar.', '0', ['1', '−1']), ('De punten liggen dicht bij een stijgende lijn, maar niet erop.', '0,9', ['−0,9', '0,1']), ('De punten liggen dicht bij een dalende lijn, maar niet erop.', '−0,9', ['0,9', '−0,1'])])
    return ig_mc(R, 'verband', f'{w} Welke correlatiecoëfficiënt past het best?', f'r = {r}', [f'r = {x}' for x in f], 'Het teken zegt de richting. Hoe dichter bij 1 of −1, hoe dichter de punten bij een lijn liggen.', 'R')
def st_oorz(R):
    a, b, z = R.choice([('ijsverkoop', 'het aantal zonnebranden', 'het mooie weer'), ('schoenmaat', 'de leesvaardigheid van kinderen', 'de leeftijd'), ('het aantal ooievaars', 'het aantal geboortes per dorp', 'de grootte van het dorp')])
    return ig_mc(R, 'verband', f'Er is een sterk positief verband tussen {a} en {b}. Wat mag je concluderen?', f'Ze hangen samen, maar {z} kan beide verklaren.', [f'Het eerste veroorzaakt het tweede.', 'De correlatie is negatief.'], 'Een verband is nog geen oorzaak.', 'T1')
def st_regr(R):
    a, b, x = R.choice([.5, 1.2, 2.5, -.8, -1.5]), R.choice([10, 20, 35]), R.randint(3, 9); y = a * x + b
    return gt('regressie', f'Een regressielijn heeft de formule y = {nl(a)}x + {b}. Voorspel y bij x = {x}.', round(y, 3), f'{nl(a)} × {x} + {b} = {nl(round(y, 3))}.', tol=0.005, fouten=[[round(a * x, 3), f'Tel er nog {b} bij op.']])
def st_res(R):
    a, b, x, e = R.choice([.5, 1.5, 2]), R.choice([4, 10, 20]), R.randint(2, 9), R.choice([-1.2, -.7, .4, .9, 1.6]); m = round(a * x + b + e, 1)
    return gt('regressie', f'De regressielijn is y = {nl(a)}x + {b}. Bij x = {x} is {nl(m)} gemeten. Bereken het residu.', round(e, 1), f'Voorspeld: {nl(a * x + b)}. Residu: {nl(m)} − {nl(a * x + b)} = {nl(round(e, 1))}.', tol=0.005, rtti='T2', fouten=[[round(-e, 1), 'Het is gemeten min voorspeld.']])
def st_hyp(R):
    p, w, t = R.choice([(.3, 'Je vermoedt dat het minder is.', '<'), (.1, 'Je vermoedt dat het meer is.', '>'), (.5, 'Je wilt weten of dat klopt.', '≠'), (.8, 'Je vermoedt dat het minder is.', '<')])
    return ig_mc(R, 'hypothese', f'Iemand beweert dat het deel {nl(p)} is. {w} Welke hypothesen horen daarbij?', f'H₀: p = {nl(p)} en H₁: p {t} {nl(p)}', [f'H₀: p = {nl(p)} en H₁: p {x} {nl(p)}' for x in '<>≠' if x != t], 'H₀ is de bewering. H₁ is het vermoeden.', 'T1')
def st_ov(R):
    while True:
        n, p = R.choice([(20, .5), (25, .4), (30, .3), (40, .2), (50, .1)]); k = round(n * p + R.choice([1.3, 1.8, 2.3]) * math.sqrt(n * p * (1 - p))); a = 1 - cum(n, p, k - 1)
        if a > .003: break
    return kn('toets', f'H₀: p = {nl(p)} en H₁: p > {nl(p)}. In een steekproef van {n} is het {k} keer raak. Bereken de overschrijdingskans.', a, f'P(X ≥ {k}) = 1 − P(X ≤ {k - 1}) ≈ {d(a)}.', 'T2', [(C(n, k) * p ** k * (1 - p) ** (n - k), 'Neem ook de uitkomsten die nog extremer zijn.'), (1 - cum(n, p, k), f'{k} zelf hoort er ook bij.')])
def st_bes(R):
    al, ov, tw = R.choice([.05, .01]), R.choice([.004, .008, .02, .03, .04, .07, .12]), R.random() < .4; g = al / 2 if tw else al
    return mc('toets', f'Een {"tweezijdige" if tw else "eenzijdige"} toets met α = {nl(al)} geeft overschrijdingskans {nl(ov)}{" (aan één kant)" if tw else ""}. Wat is de conclusie?', ['H₀ verwerpen', 'H₀ niet verwerpen', 'H₀ is bewezen'], 0 if ov <= g else 1, f'Vergelijk {nl(ov)} met {nl(g)}{" (de helft van α)" if tw else ""}.', 'T1')
def st_gem(R):
    mu, s, n = R.choice([(500, 10, 25), (250, 6, 36), (100, 8, 16), (1000, 15, 100)]); se = s / math.sqrt(n); x = round(mu - R.choice([1.2, 1.6, 2, 2.4]) * se, 1); a = NormalDist(mu, se).cdf(x)
    return kn('toets', f'Volgens H₀ is μ = {mu}, met σ = {s}. Een steekproef van {n} heeft gemiddelde {nl(x)}. Hoe groot is de kans op dit gemiddelde of lager, als H₀ klopt?', a, f'σ : √n = {nl(round(se, 3))}. z ≈ {d((x - mu) / se, 2)}. De kans is ≈ {d(a)}.', 'T2', [(NormalDist(mu, s).cdf(x), f'Gebruik σ : √{n} voor een gemiddelde.')], tol=0.0021)
def st_t(R):
    mu, n, s, v = R.choice([50, 80, 120]), R.choice([9, 16, 25]), R.choice([4, 6, 10]), R.choice([-3, -2, 2, 3, 4]); t = v / (s / math.sqrt(n))
    return gt('hoger', f'H₀: μ = {mu}. Een steekproef van {n} heeft gemiddelde {mu + v} en s = {s}. Bereken de t-waarde. Rond af op twee decimalen.', t, f'{nl(v)} : ({s} : √{n}) ≈ {d(t, 2)}.', tol=0.0051, rtti='T2', fouten=[[v / s, f'Deel s nog door √{n}.'], [-t, 'Let op het teken.']])
def st_chi(R):
    r, k, n = R.choice([(40, 30, 100), (50, 48, 100), (60, 50, 150), (80, 45, 200)])
    return gt('hoger', f'Een rij van een kruistabel heeft totaal {r} en een kolom totaal {k}. Er zijn {n} waarnemingen. Welk aantal verwacht je in dat vakje als er geen samenhang is?', r * k / n, f'{r} × {k} : {n} = {nl(r * k / n)}.', tol=0.005, rtti='T1')
def st_soort(R):
    q, a = R.choice([('H₀ klopt, maar je verwerpt H₀ toch.', 0), ('H₀ klopt niet, maar je verwerpt H₀ niet.', 1), ('Een test geeft vals alarm (H₀: er is niets aan de hand).', 0), ('Een onderzoek ziet een echt effect niet (H₀: geen effect).', 1)])
    return mc('hoger', f'{q} Welke fout is dit?', ['fout van de eerste soort', 'fout van de tweede soort'], a, 'Soort 1: H₀ ten onrechte verwerpen. Soort 2: H₀ ten onrechte houden.', 'T1')

BANK = dict(
    bid='steekproef-en-toetsen', titel='Steekproef en toetsen', pad='../wiskunde/steekproef-en-toetsen.html', naam='Steekproef en toetsen', oefen='?tab=oefen',
    jaren=[4, 5, 6], niveaus=['havo', 'vwo'], doelgroep='havo/vwo bovenbouw',
    oms='Betrouwbaarheidsinterval, phi, effectgrootte, correlatie, regressie, hypothesen toetsen, t-toets en chi-kwadraat.',
    lds=[('steekproef', 'Je kunt een goede steekproef kiezen en een schatting maken.'), ('interval', 'Je kunt een 95%-betrouwbaarheidsinterval berekenen en uitleggen.'), ('omvang', 'Je kunt berekenen hoe groot een steekproef moet zijn.'),
         ('phi', 'Je kunt twee groepen vergelijken met phi.'), ('effect', 'Je kunt twee groepen vergelijken met de effectgrootte.'), ('verband', 'Je kunt een correlatie schatten en weet dat een verband geen oorzaak bewijst.'), ('regressie', 'Je kunt voorspellen met een regressielijn en een residu berekenen.'),
         ('hypothese', 'Je kunt hypothesen opstellen (vwo).'), ('toets', 'Je kunt een hypothese toetsen met een overschrijdingskans (vwo).'), ('hoger', 'Je kunt rekenen met de t-toets, chi-kwadraat en twee soorten fouten (hbo/wo).')],
    fams=[st_kies, st_schat, st_bip, st_bim, st_bet, st_vier, st_n, st_phi, st_phio, st_eff, st_r, st_oorz, st_regr, st_res, st_hyp, st_ov, st_bes, st_gem, st_t, st_chi, st_soort])
