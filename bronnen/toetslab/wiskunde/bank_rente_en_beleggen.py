"""Vragenbank bij Rente en beleggen. Elke familie is een generator; zie extra_banken.py voor de afspraken. Alle bedragen zijn verzonnen."""
import math
from banken import mc, gt
from varianten import nl
from extra_banken import ig_mc

def e2(x): return f'{x:,.2f}'.replace(',', 'X').replace('.', ',').replace('X', '.').replace('-', '−')
def d(x, n=2): return f'{x:.{n}f}'.replace('.', ',').replace('-', '−')
def uniek(a, fouten, m=0.03): return [[round(w, 2), t] for w, t in fouten if abs(w - a) > m]

def rb_winst(R):
    i, p = R.choice([40, 50, 80, 120, 200, 250]), R.choice([-30, -20, -10, 15, 25, 40, 60]); v = i * (100 + p) / 100
    return gt('winst', f'Een winkel koopt iets in voor € {i} en verkoopt het voor € {e2(v)}. Hoeveel procent van de inkoopprijs is de winst? Zet een minteken bij verlies.', p, f'({e2(v)} − {i}) : {i} × 100 = {nl(p)}%.', tol=0.05, eenheid='%', fouten=uniek(p, [(100 * (v - i) / v, 'Deel door de inkoopprijs, niet door de verkoopprijs.')], .1))
def rb_oud(R):
    p, o = R.choice([10, 20, 25, 40]), R.choice([60, 80, 120, 200]); n = o * (100 - p) / 100
    return gt('winst', f'Na {p}% korting kost een jas € {e2(n)}. Wat was de oude prijs in euro?', o, f'{e2(n)} : {nl(1 - p / 100)} = {o}.', tol=0.01, rtti='T2', fouten=uniek(o, [(n * (100 + p) / 100, 'Terugrekenen is delen door de factor. Er een percentage bij doen klopt niet.')]))
def rb_enkel(R):
    K, p, n = R.choice([500, 800, 1500, 2000]), R.choice([2, 2.5, 3, 4]), R.randint(3, 8); e = K * (1 + n * p / 100)
    return gt('enkelvoudig', f'Je leent € {K} uit tegen {nl(p)}% enkelvoudige rente per jaar. Hoeveel euro krijg je na {n} jaar in totaal terug?', e, f'{K} + {n} × {nl(K * p / 100)} = {nl(e)}.', tol=0.01, fouten=uniek(e, [(n * K * p / 100, 'Dat is alleen de rente.'), (K * (1 + p / 100) ** n, 'Dat is rente op rente.')]))
def rb_vorm(R):
    w, a = R.choice([('Elk jaar komt er € 30 bij.', 0), ('Elk jaar wordt het bedrag 1,03 keer zo groot.', 1), ('De rente gaat steeds over het beginbedrag.', 0), ('Je krijgt ook rente over de rente van vorig jaar.', 1)])
    return mc('enkelvoudig', f'{w} Welke soort rente is dit, en wat voor grafiek hoort erbij?', ['enkelvoudige rente, een rechte lijn', 'samengestelde rente, een lijn die steeds steiler wordt'], a, 'Een vast bedrag erbij geeft een rechte lijn. Een vaste factor geeft een kromme.', 'R')
def rb_samen(R):
    K, p, n = R.choice([500, 1000, 1500, 2500]), R.choice([2, 2.5, 3, 4, 5]), R.randint(3, 12); g = 1 + p / 100; e = K * g ** n
    return gt('samengesteld', f'Je zet € {K} op een rekening met {nl(p)}% samengestelde rente per jaar. Hoeveel euro staat erop na {n} jaar? Rond af op centen.', e, f'{K} × {nl(g)}^{n} ≈ {e2(e)}.', tol=0.011, fouten=uniek(e, [(K * (1 + n * p / 100), 'Dat is enkelvoudige rente.')]))
def rb_factor(R):
    p, t = R.choice([.5, 1.2, 3, 4.5, 6]), R.choice([1, -1]); g = round(1 + t * p / 100, 4); s = str(g).replace('.', ',')
    f = [str(round(1 + t * p / 10, 4)).replace('.', ','), str(round(p / 100, 4)).replace('.', ',')]
    return ig_mc(R, 'samengesteld', f'Een bedrag {"stijgt" if t > 0 else "daalt"} elk jaar {nl(p)}%. Wat is de groeifactor?', s, f, f'1 {"+" if t > 0 else "−"} {str(round(p / 100, 4)).replace(".", ",")} = {s}.', 'R')
def rb_aflin(R):
    A, r, n = R.choice([(12000, 2000, 5), (24000, 4000, 8), (9000, 1000, 4), (15000, 3000, 6)]); a = (A - r) / n
    return gt('afschrijving', f'Een machine kost € {A}. Na {n} jaar is de restwaarde € {r}. Je schrijft elk jaar evenveel af. Hoeveel euro per jaar?', a, f'({A} − {r}) : {n} = {nl(a)}.', tol=0.01, fouten=uniek(a, [(A / n, 'Trek eerst de restwaarde eraf.')]))
def rb_afpro(R):
    A, p, n = R.choice([1200, 8000, 20000]), R.choice([10, 15, 20, 25]), R.randint(2, 5); g = 1 - p / 100; e = A * g ** n
    return gt('afschrijving', f'Een auto kost € {A}. Elk jaar gaat er {p}% van de waarde af. Hoeveel euro is hij na {n} jaar waard? Rond af op centen.', e, f'{A} × {nl(g)}^{n} ≈ {e2(e)}.', tol=0.011, fouten=uniek(e, [(A * (1 - n * p / 100), 'Het percentage gaat elk jaar over een kleiner bedrag.'), (A * (p / 100) ** n, f'Er blijft {100 - p}% over.')]))
def rb_rend(R):
    a, b = R.choice([-40, -20, -10, 10, 25, 50]), R.choice([-50, -25, -20, 20, 30, 40]); t = round(100 * ((1 + a / 100) * (1 + b / 100) - 1), 2); w = lambda x: f'{"stijgt" if x > 0 else "daalt"} {abs(x)}%'
    return gt('rendement', f'Een belegging {w(a)} in het eerste jaar en {w(b)} in het tweede jaar. Hoeveel procent is dat samen? Zet een minteken bij verlies.', t, f'{nl(1 + a / 100)} × {nl(1 + b / 100)} = {nl(round(1 + t / 100, 4))}, dus {nl(t)}%.', tol=0.05, eenheid='%', rtti='T2', fouten=uniek(t, [(a + b, 'Percentages na elkaar mag je niet optellen.')], .1))
def rb_herstel(R):
    p, h = R.choice([(20, 25), (50, 100), (60, 150), (75, 300)])
    return gt('rendement', f'Een belegging daalt {p}%. Hoeveel procent moet hij daarna stijgen om terug te zijn bij het beginbedrag?', h, f'1 : {nl(1 - p / 100)} = {nl(1 + h / 100)}, dus {h}% erbij.', tol=0.1, eenheid='%', rtti='I', fouten=[[p, 'De stijging gaat over een kleiner bedrag.']])
def rb_perc(R):
    K, p, n = R.choice([1000, 2000]), R.choice([1.5, 2.4, 3.2, 4.6]), R.randint(4, 10); E = round(K * (1 + p / 100) ** n, 2)
    return gt('terug', f'€ {K} groeit in {n} jaar met samengestelde rente tot € {e2(E)}. Hoeveel procent rente per jaar was dat? Rond af op één decimaal.', p, f'({e2(E)} : {K})^(1 : {n}) ≈ {d(1 + p / 100, 3)}, dus {nl(p)}%.', tol=0.051, eenheid='%', rtti='T2', fouten=uniek(p, [(100 * (E / K - 1) / n, 'Delen door het aantal jaren mag niet bij rente op rente.')], .08))
def rb_tijd(R):
    p, m, w = R.choice([2, 3, 4, 5, 6]), *R.choice([(2, 'verdubbeld'), (3, 'verdrievoudigd')]); t = math.log(m) / math.log(1 + p / 100); N = math.ceil(t)
    return gt('terug', f'Je krijgt aan het eind van elk jaar {p}% samengestelde rente. Na hoeveel hele jaren is je geld minstens {w}?', N, f'log({m}) : log({nl(1 + p / 100)}) ≈ {d(t, 1)}. De rente komt aan het eind van het jaar: {N} jaar.', tol=0.01, rtti='T2')
def rb_mj(R):
    p = R.choice([.5, .8, 1, 1.5, 2]); j = 100 * ((1 + p / 100) ** 12 - 1)
    return gt('maand', f'Een lening kost {nl(p)}% rente per maand, met rente op rente. Hoeveel procent is dat per jaar? Rond af op twee decimalen.', j, f'{str(round(1 + p / 100, 4)).replace(".", ",")}^12 ≈ {d(1 + j / 100, 4)}, dus {d(j)}%.', tol=0.0051, eenheid='%', fouten=uniek(j, [(12 * p, 'Keer 12 vergeet de rente over de rente.')]))
def rb_jm(R):
    j = R.choice([3, 6, 12, 20])
    return ig_mc(R, 'maand', f'De rente is {j}% per jaar. Hoe bereken je de groeifactor per maand?', f'{nl(1 + j / 100)} tot de macht 1 : 12', [f'{nl(1 + j / 100)} : 12', f'{nl(1 + j / 100)} tot de macht 12'], 'Twaalf maandfactoren na elkaar geven samen de jaarfactor.', 'T1')
def rb_cw(R):
    E, p, n = R.choice([1000, 2000, 5000]), R.choice([2, 3, 4, 5]), R.randint(3, 10); g = 1 + p / 100; K = E / g ** n
    return gt('contant', f'Over {n} jaar heb je € {E} nodig. De rente is {p}% per jaar. Hoeveel euro moet je nu op de rekening zetten? Rond af op centen.', K, f'{E} : {nl(g)}^{n} ≈ {e2(K)}.', tol=0.011, fouten=uniek(K, [(E * g ** n, 'Je rekent de verkeerde kant op.'), (E * (1 - p / 100) ** n, 'Terugrekenen is delen door de groeifactor.')]))
def rb_inleg(R):
    a, p, n = R.choice([100, 200, 500]), R.choice([2, 3, 4, 5]), R.randint(3, 10); g = 1 + p / 100; e = a * g * (g ** n - 1) / (g - 1)
    return gt('contant', f'Je zet {n} jaar lang aan het begin van elk jaar € {a} op een rekening met {p}% rente. Hoeveel euro staat erop aan het eind van jaar {n}? Rond af op centen.', e, f'{a} × {nl(g)} × ({nl(g)}^{n} − 1) : {nl(p / 100)} ≈ {e2(e)}.', tol=0.05, rtti='T2', fouten=uniek(e, [(e / g, 'De laatste inleg krijgt ook nog een jaar rente.'), (n * a, 'Dat is de inleg zonder rente.')], .1))
def rb_optie(R):
    K, pr, v, c = R.choice([50, 80, 100]), R.randint(3, 7), R.choice([-15, -8, 9, 12, 20]), R.random() < .5; S = K + v; u = max(0, S - K if c else K - S)
    return gt('optie', f'Je betaalt € {pr} voor een {"calloptie: het recht om te kopen" if c else "putoptie: het recht om te verkopen"} voor € {K}. De koers eindigt op € {S}. Hoeveel euro winst maak je? Zet een minteken bij verlies.', u - pr, f'Uitbetaling € {u}, min de prijs € {pr}: {nl(u - pr)}.', tol=0.01, rtti='T2', fouten=uniek(u - pr, [(u, 'Trek de prijs van de optie er nog af.'), (abs(v) - pr if u == 0 else u, 'Het is een recht, geen plicht: je gebruikt de optie hier niet.' if u == 0 else 'Trek de prijs van de optie er nog af.')]))
def rb_q(R):
    u, dd, r = R.choice([(1.2, .8, 0), (1.2, .8, .04), (1.1, .9, .02), (1.25, .75, .05), (1.5, .5, .1), (1.3, .8, .05)]); q = (1 + r - dd) / (u - dd)
    return gt('optie', f'Een koers gaat keer {nl(u)} of keer {nl(dd)}. De rente is {nl(100 * r)}% per stap. Bereken de rekenkans q op stijgen. Rond af op drie decimalen.', q, f'({nl(1 + r)} − {nl(dd)}) : ({nl(u)} − {nl(dd)}) = {nl(round(q, 3))}.', tol=0.00051, fouten=uniek(q, [(1 - q, 'Dat is de rekenkans op dalen.')], .002))
def rb_prijs(R):
    u, D, q = R.choice([(20, 0, .5), (30, 0, .4), (10, 0, .6), (24, 4, .5)]); r = R.choice([0, .25]); c = (q * u + (1 - q) * D) / (1 + r)
    return gt('optie', f'Een optie is over een jaar € {u} of € {D} waard. De rekenkans op € {u} is {nl(q)}. De rente is {nl(100 * r)}%. Wat is de eerlijke prijs nu, in euro?', c, f'({nl(q)} × {u} + {nl(1 - q)} × {D}) : {nl(1 + r)} = {nl(round(c, 2))}.', tol=0.01, rtti='T2', fouten=uniek(c, [(c * (1 + r), 'Deel nog door 1 + rente.')]))

BANK = dict(
    bid='rente-en-beleggen', titel='Rente en beleggen', pad='../wiskunde/rente-en-beleggen.html', naam='Rente en beleggen', oefen='?tab=oefen',
    jaren=[4, 5, 6], niveaus=['havo', 'vwo'], doelgroep='havo/vwo bovenbouw',
    oms='Winst en verlies, enkelvoudige en samengestelde rente, afschrijving, contante waarde, vaste inleg en opties.',
    lds=[('winst', 'Je kunt winst, verlies en een oude prijs berekenen.'), ('enkelvoudig', 'Je kunt rekenen met enkelvoudige rente.'), ('samengesteld', 'Je kunt rekenen met samengestelde rente.'), ('afschrijving', 'Je kunt afschrijven met een vast bedrag en met een percentage.'),
         ('rendement', 'Je kunt het rendement over meer jaren berekenen.'), ('terug', 'Je kunt een percentage of looptijd terugrekenen (vwo).'), ('maand', 'Je kunt rente omrekenen tussen maand en jaar (vwo).'), ('contant', 'Je kunt een contante waarde en een vaste inleg berekenen (vwo).'), ('optie', 'Je kunt winst en prijs van een optie berekenen (hbo/wo).')],
    fams=[rb_winst, rb_oud, rb_enkel, rb_vorm, rb_samen, rb_factor, rb_aflin, rb_afpro, rb_rend, rb_herstel, rb_perc, rb_tijd, rb_mj, rb_jm, rb_cw, rb_inleg, rb_optie, rb_q, rb_prijs])
