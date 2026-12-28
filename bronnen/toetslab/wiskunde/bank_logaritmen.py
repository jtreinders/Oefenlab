"""Bank bij het lab Logaritmen en het getal e. Elke familie is een generator; zie extra_banken.py."""
import math, random
from banken import mc, gt, jo
from varianten import nl, nd, ca, eur, r

SUP = str.maketrans('0123456789−', '⁰¹²³⁴⁵⁶⁷⁸⁹⁻')
def lo_sup(k): return nl(k).translate(SUP)
def lg(g, x): return f'log({x})' if g == 10 else f'{lo_sup(g)}log({x})'
def lo_mc(R, ld, q, goed, fout, uitleg, rtti):
    opts = [goed] + fout; R.shuffle(opts)
    return mc(ld, q, opts, opts.index(goed), uitleg, rtti)

def lo_waarde(R):
    g, k = R.choice([(2, 3), (2, 4), (2, 5), (2, 6), (3, 2), (3, 3), (3, 4), (5, 2), (5, 3), (4, 3), (10, 3), (10, 4), (10, 5)])
    x = g**k
    return gt('begrip', f'Bereken {lg(g, nl(x))}.', k, f'{g}{lo_sup(k)} = {nl(x)}, dus {lg(g, nl(x))} = {k}.', tol=.005, rtti='R', fouten=[[x/g, f'Je hebt gedeeld door {g}. Zoek de exponent.']])
def lo_breuk(R):
    g, k = R.choice([(2, 1), (2, 2), (2, 3), (2, 4), (3, 1), (3, 2), (5, 1), (5, 2), (4, 2), (10, 2), (10, 3)])
    return gt('begrip', f'Bereken {lg(g, "1/" + str(g**k))}.', -k, f'{g}{lo_sup(-k)} = 1/{g**k}, dus het antwoord is −{k}.', tol=.005, rtti='T1', fouten=[[k, 'Let op het teken: bij een breuk kleiner dan 1 is de exponent hier negatief.']])
def lo_omzet(R):
    g = R.choice([2, 3, 5, 7]); y = R.choice([11, 12, 20, 30, 40, 50])
    return lo_mc(R, 'begrip', f'{g}ˣ = {y}. Hoe schrijf je x als logaritme?', f'x = {lg(g, y)}', [f'x = {lg(y, g)}', f'x = {y} : {g}'], f'Het grondtal {g} blijft het grondtal. x is de exponent: x = {lg(g, y)}.', 'R')

def lo_spiegel(R):
    g, k = R.choice([(2, 2), (2, 3), (2, 4), (3, 2), (3, 3), (4, 2), (5, 2)]); x = g**k
    return lo_mc(R, 'grafiek', f'Het punt ({k}, {x}) ligt op de grafiek van y = {g}ˣ. Welk punt ligt dan op de grafiek van y = {lg(g, "x")}?', f'({x}, {k})', [f'(−{k}, {x})', f'({k}, −{x})'], 'De grafieken zijn elkaars spiegelbeeld in de lijn y = x. De coördinaten ruilen dus van plaats.', 'T1')
def lo_asymptoot(R):
    g, a = R.choice([2, 3, 5, 10]), R.choice([1, 2, 3, 4, 5, 6]); t = R.choice([1, -1])
    return gt('grafiek', f'De grafiek van y = {lg(g, "x " + ("−" if t > 0 else "+") + " " + str(a))} heeft een verticale asymptoot x = … Welk getal hoort daar?', t*a, f'Tussen de haakjes moet een positief getal staan. De grens is x {"−" if t > 0 else "+"} {a} = 0, dus x = {nl(t*a)}.', tol=.005, rtti='T1', fouten=[[-t*a, 'Los op: het getal tussen de haakjes is 0. Let op het teken.'], [0, 'De grafiek is horizontaal verschoven. De asymptoot schuift mee.']])

def lo_regel(R):
    g = R.choice([2, 3, 5, 10]); a = R.choice([4, 6, 8, 10, 12]); b = R.choice([2, 3] if a in (6, 12) else [2]); plus = R.random() < .5
    goed, f1 = (a*b, a+b) if plus else (a//b, a-b)
    if goed == f1: return lo_regel(R)
    t = '+' if plus else '−'
    return lo_mc(R, 'regels', f'Schrijf als één logaritme: {lg(g, a)} {t} {lg(g, b)}.', lg(g, goed), [lg(g, f1), lg(g, a**b)], f'Bij {"optellen" if plus else "aftrekken"} van logaritmen {"vermenigvuldig" if plus else "deel"} je de getallen: {a} {"·" if plus else ":"} {b} = {goed}.', 'R')
def lo_macht(R):
    g = R.choice([2, 3, 7, 10]); a, n = R.choice([(3, 2), (4, 2), (5, 2), (6, 2), (2, 3), (4, 3), (5, 3), (3, 4)])
    return gt('regels', f'{n} · {lg(g, a)} = {lg(g, "…")}. Welk getal hoort op de puntjes?', a**n, f'Het getal ervoor wordt de exponent: {a}{lo_sup(n)} = {a**n}.', tol=.005, rtti='T1', fouten=[[a*n, f'Je hebt {n} · {a} gedaan. Het getal ervoor wordt een exponent.']])
def lo_grondtal(R):
    g, x = R.choice([2, 3, 4, 5, 6, 7]), R.choice([10, 15, 20, 30, 45, 50, 70]); a = math.log(x)/math.log(g)
    return gt('regels', f'Bereken {lg(g, x)}. Rond af op twee decimalen.', r(a, 2), f'log({x}) : log({g}) ≈ {nd(a, 2)}.', tol=.0051, rtti='T1', fouten=[[1/a, 'Je hebt omgekeerd gedeeld.'], [math.log10(x/g), 'Deel de twee logaritmen, niet de getallen.']])

def lo_exp(R):
    b, g, y = R.choice([2, 3, 4, 5]), R.choice([2, 3, 1.5, 1.2]), R.choice([40, 60, 70, 100, 200]); a = math.log(y/b)/math.log(g)
    return gt('expverg', f'Los op: {b} · {nl(g)}ˣ = {y}. Rond af op twee decimalen.', r(a, 2), f'{nl(g)}ˣ = {y} : {b} {ca(y/b, 2)}. Dus x = log({y}/{b}) : log({nl(g)}) ≈ {nd(a, 2)}.', tol=.0051, rtti='T2', fouten=[[math.log(y)/math.log(g), f'Deel eerst door {b}.'], [math.log(y)/math.log(b*g), f'Je mag {b} en {nl(g)} niet samennemen: alleen {nl(g)} staat tot de macht x.']])
def lo_logverg(R):
    g, k = R.choice([(2, 3), (2, 4), (2, 5), (3, 2), (3, 3), (5, 2), (10, 2)]); a = R.choice([1, 2, 3, 4, 5]); t = R.choice([1, -1]); x = g**k - t*a
    return gt('logverg', f'Los op: {lg(g, "x " + ("+" if t > 0 else "−") + " " + str(a))} = {k}.', x, f'x {"+" if t > 0 else "−"} {a} = {g}{lo_sup(k)} = {g**k}, dus x = {x}.', tol=.005, rtti='T1', fouten=[[g*k - t*a, f'Je hebt {g} · {k} gedaan. Het is {g} tot de macht {k}.'], [g**k + t*a, 'Let op het teken bij het overbrengen.'], [g**k, f'Dat is x {"+" if t > 0 else "−"} {a}. Bereken nog x.']])
def lo_logdomein(R):
    p = R.choice([2, 3, 4, 5, 6, 7])
    return lo_mc(R, 'logverg', f'Bij een vergelijking met {lg(2, "x")} + {lg(2, f"x − {p}")} vind je x = {p+1} en x = −1. Wat is de oplossing?', f'alleen x = {p+1}', [f'x = {p+1} en x = −1', 'er is geen oplossing'], 'Van een negatief getal bestaat geen logaritme. Dus x = −1 valt af.', 'T2')

def lo_dubbel(R):
    p = R.choice([2, 3, 4, 5, 6, 8, 12]); a = math.log(2)/math.log(1 + p/100)
    return gt('tijd', f'Een bedrag groeit met {p}% per jaar. Na hoeveel jaar is het verdubbeld? Rond af op één decimaal.', r(a, 1), f'{nl(1+p/100)}ᵀ = 2, dus T = log(2) : log({nl(1+p/100)}) ≈ {nd(a, 1)} jaar.', tol=.051, eenheid='jaar', rtti='T2', fouten=[[100/p, 'Je rekende zonder groei op groei. Los een vergelijking met een macht op.']])
def lo_half(R):
    p = R.choice([5, 8, 10, 15, 20, 25, 30]); g = 1 - p/100; a = math.log(.5)/math.log(g)
    return gt('tijd', f'Van een stof verdwijnt {p}% per uur. Bereken de halveringstijd in uur. Rond af op één decimaal.', r(a, 1), f'De groeifactor is {nl(g)}. {nl(g)}ᵀ = 0,5, dus T = log(0,5) : log({nl(g)}) ≈ {nd(a, 1)} uur.', tol=.051, eenheid='uur', rtti='T2', fouten=[[50/p, f'Je haalde steeds evenveel weg. Het is steeds {p}% van wat er nog is.'], [math.log(2)/math.log(1+p/100), f'Bij afname is de groeifactor {nl(g)}.']])

def lo_schaal(R):
    a = R.choice([1, 2, 3]); n = R.choice([2, 3, 4])
    return gt('schaal', f'Op een logaritmische schaal liggen 10{lo_sup(a)} en 10{lo_sup(a+1)} precies 1 cm uit elkaar. Je gaat {n} cm naar rechts. Met welk getal vermenigvuldig je dan?', 10**n, f'Elke cm is keer 10. Dus {n} cm is keer 10{lo_sup(n)} = {nl(10**n)}.', tol=.005, rtti='T1', fouten=[[10*n, 'Elke stap is keer 10. Dus vermenigvuldig de factoren.']])
def lo_ph(R):
    m, n = R.choice([2, 3, 4, 5, 6]), R.choice([3, 4, 5, 6, 8, 9]); a = n - math.log10(m)
    return gt('schaal', f'De formule is pH = −log(H). Hierin is H de concentratie H⁺ in mol per liter. Bereken de pH bij H = {m} · 10{lo_sup(-n)}. Rond af op één decimaal.', r(a, 1), f'−log({m} · 10{lo_sup(-n)}) ≈ {nd(a, 1)}.', tol=.051, rtti='T1', fouten=[[n + math.log10(m), f'Reken log({m}) − {n} uit en zet er een min voor.'], [-a, 'Er staat een min voor de log.']])
def lo_db(R):
    k, n = R.choice([(10, 10), (100, 20), (1000, 30), (2, 3), (4, 6), (20, 13)]); s = R.choice([50, 55, 60, 65])
    return gt('schaal', f'De geluidssterkte is L = 10 · log(I/I₀) decibel. Eén machine maakt {s} dB. Hoeveel dB maken {k} van die machines samen? Rond af op een geheel getal.', s+n, f'I wordt {k} keer zo groot. Er komt 10 · log({k}) {'=' if n % 10 == 0 else '≈'} {n} dB bij: {s} + {n} = {s+n} dB.', tol=.5, eenheid='dB', rtti='T2', fouten=[[s*k, 'Decibellen tel je niet gewoon op. De intensiteit wordt keer zo groot.'], [s, 'Er komt wel geluid bij.']])

def lo_rente(R):
    b, p, t = R.choice([100, 200, 500, 1000]), R.choice([2, 3, 4, 5]), R.choice([5, 10, 20]); a = b*math.exp(p/100*t)
    return gt('e', f'Je zet € {b} op een rekening met {p}% rente per jaar. De rente komt er voortdurend bij: K = {b} · eᵏᵗ met k = {nl(p/100)}. Bereken K na {t} jaar. Rond af op centen.', r(a, 2), f'K = {b} · e^{nl(p*t/100)} ≈ € {nd(a, 2)}.', tol=.0051, eenheid='euro', rtti='T1', fouten=[[b*(1+p/100)**t, 'Dat hoort bij één keer per jaar rente. Hier gebruik je e.'], [b*(1+p/100*t), 'Je rekende zonder rente op rente.']])
def lo_ln(R):
    a, y = R.choice([2, 3, 4, 5]), R.choice([7, 10, 12, 20, 30, 50]); x = math.log(y)/a
    return gt('e', f'Los op: e^({a}x) = {y}. Rond af op twee decimalen.', r(x, 2), f'{a}x = ln({y}), dus x = ln({y}) : {a} ≈ {nd(x, 2)}.', tol=.0051, rtti='T1', fouten=[[math.log(y), f'Deel nog door {a}.'], [math.log10(y)/a, 'Bij grondtal e hoort ln, niet log.']])
def lo_k(R):
    g = R.choice([1.05, 1.1, 1.2, 1.5, .9, .8, .6]); k = math.log(g)
    return gt('e', f'Schrijf N = 100 · {nl(g)}ᵗ als N = 100 · eᵏᵗ. Bereken k. Rond af op drie decimalen.', r(k, 3), f'k = ln({nl(g)}) ≈ {nd(k, 3)}.', tol=.00051, rtti='T1', fouten=[[math.log10(g), 'Bij e hoort ln, niet log.'], [g-1, 'Dat is de groei per keer. Neem de ln van de groeifactor.']])
def lo_papier(R):
    s = R.choice([0, 1])
    q, goed = [('Op papier met alleen een logaritmische y-as', 'y = b · gˣ'), ('Op papier met twee logaritmische assen', 'y = a · xⁿ')][s]
    n = R.choice(['vijf', 'zes', 'acht'])
    return lo_mc(R, 'papier', f'{q} liggen {n} meetpunten op een schuine rechte lijn. Welk soort formule past erbij?', goed, ['y = a · x + b', ['y = a · xⁿ', 'y = b · gˣ'][s]], ['Gelijke stappen in x geven steeds dezelfde factor in y. Dat is exponentiële groei.', 'Keer een vast getal in x geeft keer een vast getal in y. Dat is een machtsverband.'][s], 'T1')
def lo_papier_g(R):
    g, t = R.choice([2, 3, 1.5]), R.choice([2, 3]); b = R.choice([8, 16, 40, 80] if g == 1.5 else [5, 10, 20, 50]); y = b*g**t
    return gt('papier', f'Op enkellogaritmisch papier gaat een rechte lijn door (0, {b}) en ({t}, {nl(y)}). Bereken de groeifactor per stap van 1.', g, f'g{lo_sup(t)} = {nl(y)} : {b} = {nl(g**t)}, dus g = {nl(g)}.', tol=.005, rtti='T2', fouten=[[y/b, f'Dat is de factor over {t} stappen.'], [(y-b)/t, 'Dat is een gewone helling. Hier hoort bij elke stap een factor.']])

BANK = dict(
    bid='logaritmen', titel='Logaritmen en het getal e', pad='../wiskunde/logaritmen.html', naam='Logaritmen en het getal e', oefen='?tab=oefen',
    jaren=[4, 5, 6], niveaus=['havo', 'vwo'], doelgroep='havo/vwo bovenbouw; het getal e en logaritmisch papier zijn vooral voor vwo',
    oms='Betekenis en grafiek van de logaritme, rekenregels, vergelijkingen, verdubbelingstijd, logaritmische schaal, het getal e en ln.',
    lds=[('begrip', 'Je weet wat een logaritme is en je kunt hem uit het hoofd berekenen bij mooie getallen.'),
         ('grafiek', 'Je kent de grafiek van een logaritme als spiegelbeeld van een exponentiële grafiek, met de asymptoot.'),
         ('regels', 'Je kunt de rekenregels voor logaritmen gebruiken.'),
         ('expverg', 'Je kunt een exponentiële vergelijking oplossen met een logaritme.'),
         ('logverg', 'Je kunt een logaritmische vergelijking oplossen en de oplossing controleren.'),
         ('tijd', 'Je kunt een verdubbelingstijd en een halveringstijd berekenen.'),
         ('schaal', 'Je kunt werken met een logaritmische schaal, zoals pH en decibel.'),
         ('e', 'Je kunt rekenen met het getal e en de natuurlijke logaritme (vwo).'),
         ('papier', 'Je kunt een rechte lijn op logaritmisch papier vertalen naar een formule (vwo).')],
    fams=[lo_waarde, lo_breuk, lo_omzet, lo_spiegel, lo_asymptoot, lo_regel, lo_macht, lo_grondtal, lo_exp, lo_logverg, lo_logdomein, lo_dubbel, lo_half, lo_schaal, lo_ph, lo_db, lo_rente, lo_ln, lo_k, lo_papier, lo_papier_g])
