"""Vier extra wiskundebanken: Statistiek, Procenten, Kans en Kwadratische vergelijkingen.
Elke familie is een generator; de eerste uitkomst is de basisvraag, de volgende zijn extra versies.
Wordt gebruikt door varianten.py."""
import math, random
from banken import mc, gt, jo
from varianten import nl, nd, ca, eur, r, sg, poly, hk, coef, nz

def pr(x, d=1): return r(x, d)
def lijst(xs): return ', '.join(nl(x) for x in xs)
def med(xs):
    s = sorted(xs); n = len(s)
    return s[n//2] if n % 2 else (s[n//2-1] + s[n//2]) / 2
def kwart(xs):
    """Zoals het onderdeel Statistiek: mediaan van de onderste en de bovenste helft, zonder de middelste waarneming bij een oneven aantal."""
    s = sorted(xs); n = len(s); h = n // 2
    return med(s[:h]), med(s), med(s[n-h:])

# =============================== STATISTIEK ===============================
def st_aflezen_cirkel(R):
    g = R.choice([36, 54, 72, 90, 108, 144, 180])
    return gt('aflezen', f'In een cirkeldiagram hoort bij "fiets" een sector van {g}°. Hoeveel procent van de leerlingen komt op de fiets?', g/360*100,
              f'{g} : 360 × 100% = {nl(g/360*100)}%.', eenheid='%', fouten=[[g, 'Een hele cirkel is 360°, niet 100°.']])
def st_aflezen_lijn(R):
    a, b = R.randint(4, 14), R.randint(15, 26); u1, u2 = R.choice([(8, 12), (9, 15), (10, 14), (7, 13)])
    return gt('aflezen', f'In een lijndiagram lees je af: om {u1} uur is het {a} °C en om {u2} uur {b} °C. Hoeveel graden steeg de temperatuur per uur gemiddeld? Rond af op één decimaal.',
              pr((b-a)/(u2-u1)), f'({b} − {a}) : ({u2} − {u1}) = {nl(b-a)} : {u2-u1} {ca((b-a)/(u2-u1), 1)} °C per uur.', eenheid='°C', rtti='T1')
def st_staaf(R):
    mx = R.choice([37, 47, 68, 83, 140, 260]); stap = {37: 5, 47: 10, 68: 10, 83: 10, 140: 20, 260: 50}[mx]; top = math.ceil(mx / stap) * stap
    return mc('staaf', f'Je tekent een staafdiagram. De grootste waarde is {mx}. Welke verdeling van de verticale as past het best?',
              [f'van 0 tot {top}, in stappen van {stap}', f'van 0 tot {mx}, in stappen van 1', f'van {mx//2} tot {top}, in stappen van {stap}'], 0,
              'Begin bij 0, kies ronde stappen en kom net boven de grootste waarde uit.', 'T1')
def st_histo(R):
    xs = [R.randint(10, 49) for _ in range(14)]; lo = R.choice([10, 20, 30]); n = sum(lo <= x < lo+10 for x in xs)
    return gt('histo', f'Waarnemingen: {lijst(xs)}. Je maakt klassen van 10. Wat is de frequentie van de klasse {lo} – < {lo+10}?', n,
              f'Tel de getallen van {lo} tot en met {lo+9}: dat zijn er {n}.', rtti='T1')
def st_steelblad(R):
    stelen = R.sample([2, 3, 4, 5, 6], 3); stelen.sort()
    rijen = {s: sorted(R.randint(0, 9) for _ in range(R.randint(2, 5))) for s in stelen}
    alle = [10*s+b for s in stelen for b in rijen[s]]
    tekst = '; '.join(f'{s} | {" ".join(str(b) for b in rijen[s])}' for s in stelen)
    vraag = R.choice(['aantal', 'grootste', 'kleinste'])
    a = {'aantal': len(alle), 'grootste': max(alle), 'kleinste': min(alle)}[vraag]
    q = {'aantal': 'Hoeveel waarnemingen zijn er?', 'grootste': 'Wat is de grootste waarneming?', 'kleinste': 'Wat is de kleinste waarneming?'}[vraag]
    return gt('steelblad', f'Steelbladdiagram (steel = tientallen): {tekst}. {q}', a,
              f'Elk blad is één waarneming. {"Tel alle bladeren" if vraag=="aantal" else "Lees steel en blad samen: " + nl(a)}.' + (f' Dat zijn er {a}.' if vraag == 'aantal' else ''), rtti='R')
def st_lijn(R):
    k = R.choice([
        ('de temperatuur elk uur van een dag', 0),
        ('het aantal leerlingen per vervoermiddel', 1),
        ('het verdeelde budget van een school over vijf posten', 2)])
    return mc('lijn', f'Je wilt {k[0]} laten zien. Welk diagram past het best?', ['een lijndiagram', 'een staafdiagram', 'een cirkeldiagram'], k[1],
              'Lijndiagram: verandering in de tijd. Staafdiagram: aantallen vergelijken. Cirkeldiagram: verdeling van een geheel.', 'I')
def st_lijn_punt(R):
    jaren = [2018, 2019, 2020, 2021, 2022]; j = R.choice(jaren[1:-1]); w = R.randint(120, 480)
    return mc('lijn', f'Je tekent een lijndiagram van het aantal bezoekers per jaar. In {j} waren het er {w}. Waar zet je het punt?',
              [f'boven {j}, op hoogte {w}', f'boven {w}, op hoogte {j}', f'tussen {j} en {j+1}, op hoogte {w}'], 0,
              'De tijd staat horizontaal. De hoeveelheid staat verticaal.', 'R')
def st_cirkel(R):
    n = R.choice([20, 24, 30, 36, 40, 60]); k = R.randint(2, n//2)
    g = k/n*360
    return gt('cirkel', f'Van {n} leerlingen komen er {k} met de bus. Hoeveel graden wordt de sector voor de bus? Rond af op een geheel getal.', round(g),
              f'{k} : {n} × 360° ' + (f'= {round(g)}°.' if abs(g - round(g)) < 1e-9 else f'≈ {nd(g, 1)}° ≈ {round(g)}°.'), tol=0.5, eenheid='°', fouten=[[round(k/n*100), 'Dat is het percentage. Reken om naar graden: × 360.']])
def st_gem(R):
    xs = [R.randint(2, 30) for _ in range(R.randint(5, 8))]; m = sum(xs)/len(xs)
    return gt('gemiddelde', f'Bereken het gemiddelde van {lijst(xs)}. Rond af op één decimaal.', pr(m), f'Som {sum(xs)} : {len(xs)} {ca(m, 2)}' + ('.' if abs(m - r(m)) < 1e-9 else f' ≈ {nd(m, 1)}.'))
def st_gewogen(R):
    vals = sorted(R.sample(range(1, 7), 4)); fr = [R.randint(1, 9) for _ in vals]
    m = sum(v*f for v, f in zip(vals, fr)) / sum(fr)
    return gt('gewogen', f'Aantal broers en zussen: {", ".join(f"{v} ({f}×)" for v, f in zip(vals, fr))}. Bereken het gemiddelde op één decimaal.', pr(m),
              f'({" + ".join(f"{v}·{f}" for v, f in zip(vals, fr))}) : {sum(fr)} = {sum(v*f for v, f in zip(vals, fr))} : {sum(fr)} {ca(m, 1)}.',
              fouten=[[pr(sum(vals)/len(vals)), 'Tel elke waarde zo vaak mee als hij voorkomt.']])
def st_gewogen_cijfer(R):
    c1, c2, w1, w2 = R.choice([5.5, 6.2, 7.4, 4.8]), R.choice([6.8, 8.1, 5.9, 7.7]), 1, R.choice([2, 3])
    m = (c1*w1 + c2*w2) / (w1+w2)
    return gt('gewogen', f'Je haalt een {nl(c1)} (telt 1 keer) en een {nl(c2)} (telt {w2} keer). Bereken je gemiddelde op één decimaal.', pr(m),
              f'({nl(c1)} + {w2} × {nl(c2)}) : {1+w2} {ca(m, 1)}.', fouten=[[pr((c1+c2)/2), 'Het tweede cijfer telt zwaarder.']])
def st_mediaan(R):
    xs = [R.randint(1, 40) for _ in range(R.choice([7, 8, 9, 10]))]; m = med(xs)
    return gt('medmod', f'Bepaal de mediaan van {lijst(xs)}.', m, f'Gesorteerd: {lijst(sorted(xs))}. De middelste {"waarneming is" if len(xs)%2 else "twee waarnemingen zijn"} {nl(m) if len(xs)%2 else lijst(sorted(xs)[len(xs)//2-1:len(xs)//2+1]) + ", gemiddeld " + nl(m)}.',
              fouten=[[xs[len(xs)//2], 'Zet de getallen eerst op volgorde.']] if xs[len(xs)//2] != m else None)
def st_modus(R):
    m = R.randint(2, 9); rest = [x for x in range(1, 11) if x != m]; xs = [m, m, m] + R.sample(rest, 5); R.shuffle(xs)
    return gt('medmod', f'Bepaal de modus van {lijst(xs)}.', m, f'{m} komt het vaakst voor.', rtti='R')
def st_kwartiel(R):
    xs = [R.randint(10, 60) for _ in range(R.choice([9, 11]))]; q1, m, q3 = kwart(xs)
    w = R.choice(['Q1', 'Q3', 'IQR'])
    a = {'Q1': q1, 'Q3': q3, 'IQR': q3 - q1}[w]
    q = {'Q1': 'het eerste kwartiel Q1', 'Q3': 'het derde kwartiel Q3', 'IQR': 'de kwartielafstand'}[w]
    return gt('kwartiel', f'Waarnemingen: {lijst(xs)}. Bepaal {q}.', a,
              f'Gesorteerd: {lijst(sorted(xs))}. Mediaan {nl(m)}; Q1 = {nl(q1)}; Q3 = {nl(q3)}; kwartielafstand = {nl(q3-q1)}.', rtti='T1')
def st_spreiding(R):
    xs = [R.randint(5, 95) for _ in range(8)]
    return gt('kwartiel', f'Bereken de spreidingsbreedte van {lijst(xs)}.', max(xs)-min(xs), f'Grootste − kleinste = {max(xs)} − {min(xs)} = {max(xs)-min(xs)}.', rtti='T1')
def st_boxplot(R, w=None):
    mi = R.randint(10, 30); q1 = mi + R.randint(5, 15); me = q1 + R.randint(3, 12); q3 = me + R.randint(3, 12); ma = q3 + R.randint(5, 20)
    w = w or R.choice(['iqr', 'sb'])
    if w == 'pct':
        return mc('boxplot', f'Boxplot: minimum {mi}, Q1 = {q1}, mediaan {me}, Q3 = {q3}, maximum {ma}. Hoeveel procent van de waarnemingen ligt tussen {q1} en {q3}?',
                  ['ongeveer 50%', 'ongeveer 25%', 'ongeveer 75%'], 0, 'De doos loopt van Q1 tot Q3: daar ligt de middelste helft.', 'R')
    a = q3 - q1 if w == 'iqr' else ma - mi
    return gt('boxplot', f'Boxplot: minimum {mi}, Q1 = {q1}, mediaan {me}, Q3 = {q3}, maximum {ma}. Bereken de {"kwartielafstand" if w=="iqr" else "spreidingsbreedte"}.', a,
              f'{"Q3 − Q1" if w=="iqr" else "maximum − minimum"} = {a}.', rtti='T1')
def st_klassen(R, midden=True):
    b, s = R.choice([5, 10, 20]), R.choice([0, 10, 20, 40])
    k = R.randint(1, 4); lo = s + k*b
    if midden:
        return gt('klassen', f'Klassen: {s} – < {s+b}, {s+b} – < {s+2*b}, enzovoort. Wat is het klassenmidden van {lo} – < {lo+b}?', lo + b/2,
                  f'({lo} + {lo+b}) : 2 = {nl(lo+b/2)}.', rtti='R')
    return mc('klassen', f'Klassen: {s} – < {s+b}, {s+b} – < {s+2*b}, enzovoort. In welke klasse valt de waarneming {lo}?',
              [f'{lo} – < {lo+b}', f'{lo-b} – < {lo}', 'in allebei'], 0, f'– < {lo} betekent: kleiner dan {lo}. Dus {lo} hoort bij de volgende klasse.', 'R')

STAT = dict(
    bid='statistiek', titel='Statistiek', pad='../wiskunde/statistieklab.html', naam='Statistiek', oefen='?tab=oefen',
    jaren=[1, 2, 3], niveaus=['vmbo-gt', 'havo'], doelgroep='onderbouw',
    oms='Diagrammen aflezen en tekenen, frequentietabel en histogram, gemiddelde, mediaan en modus, kwartielen, boxplot en klassen.',
    lds=[('aflezen', 'Je kunt een beelddiagram, staafdiagram, lijndiagram en cirkeldiagram aflezen.'), ('staaf', 'Je kunt een staafdiagram tekenen.'),
         ('histo', 'Je kunt een frequentietabel maken en een histogram tekenen.'), ('steelblad', 'Je kunt een steelbladdiagram aflezen.'),
         ('lijn', 'Je kunt een lijndiagram tekenen.'), ('cirkel', 'Je kunt een cirkeldiagram tekenen.'), ('gemiddelde', 'Je kunt het gemiddelde berekenen.'),
         ('gewogen', 'Je kunt het gewogen gemiddelde en het gemiddelde uit een frequentietabel berekenen.'), ('medmod', 'Je kunt de mediaan en de modus bepalen.'),
         ('kwartiel', 'Je kunt kwartielen, kwartielafstand en spreidingsbreedte bepalen.'), ('boxplot', 'Je kunt een boxplot aflezen.'),
         ('klassen', 'Je kunt werken met een klassenindeling.')],
    fams=[st_aflezen_cirkel, st_aflezen_lijn, st_staaf, st_histo, st_steelblad, st_lijn, st_lijn_punt, st_cirkel, st_gem, st_gewogen, st_gewogen_cijfer,
          st_mediaan, st_modus, st_kwartiel, st_spreiding, st_boxplot, lambda R: st_boxplot(R, 'pct'), st_klassen, lambda R: st_klassen(R, False)])

# =============================== PROCENTEN ===============================
def pc_deel(R):
    n = R.choice([20, 25, 40, 50, 80, 120, 160]); k = R.randint(1, n-1)
    return gt('deel', f'{k} van de {n} leerlingen sporten bij een club. Hoeveel procent is dat? Rond af op één decimaal.', pr(k/n*100),
              f'{k} : {n} × 100% {ca(k/n*100, 1)}%.', eenheid='%', fouten=[[pr(n/k*100), 'Deel het deel door het geheel.']])
def pc_deel2(R):
    p, n = R.choice([15, 35, 12, 8, 65]), R.choice([240, 360, 180, 420])
    return gt('deel', f'Bereken {p}% van {n}.', p*n/100, f'{nl(p/100)} × {n} = {nl(p*n/100)}.')
def pc_verandering(R):
    o = R.choice([80, 120, 250, 400, 64]); n = o + R.choice([-1, 1])*R.choice([4, 6, 10, 18, 22, 30])
    v = (n-o)/o*100
    return gt('verandering', f'Een prijs gaat van € {o} naar € {n}. Bereken de procentuele verandering op één decimaal. Een daling geef je met een min.', pr(v),
              f'(nieuw − oud) : oud × 100% = ({n} − {o}) : {o} × 100% {ca(v, 1)}%.', eenheid='%', fouten=[[pr((n-o)/n*100), 'Deel door de oude waarde, niet door de nieuwe.']])
def pc_korting(R):
    p, o = R.choice([15, 20, 25, 30, 35]), R.choice([40, 60, 79, 120, 250])
    return gt('verandering', f'Een jas van € {o} krijgt {p}% korting. Wat is de nieuwe prijs?', round(o*(1-p/100), 2),
              f'{nl(1-p/100)} × {o} = {eur(o*(1-p/100))}.', tol=0.005, eenheid='euro', fouten=[[o*p/100, 'Dat is de korting zelf. Trek die af van de oude prijs.']])
def pc_meer(R):
    a = R.choice([40, 50, 60, 80, 120]); b = a + R.choice([10, 20, 30, 15])
    if R.random() < .5:
        return gt('verandering', f'Anna verdient € {a}, Bram € {b}. Hoeveel procent verdient Bram meer dan Anna? Rond af op één decimaal.', pr((b-a)/a*100),
                  f'Vergelijk met Anna: ({b} − {a}) : {a} × 100% {ca((b-a)/a*100, 1)}%.', eenheid='%', fouten=[[pr((b-a)/b*100), 'Deel door het bedrag waarmee je vergelijkt: dat van Anna.']])
    return gt('verandering', f'Anna verdient € {a}, Bram € {b}. Hoeveel procent verdient Anna minder dan Bram? Rond af op één decimaal.', pr((b-a)/b*100),
              f'Vergelijk met Bram: ({b} − {a}) : {b} × 100% {ca((b-a)/b*100, 1)}%.', eenheid='%', fouten=[[pr((b-a)/a*100), 'Deel door het bedrag waarmee je vergelijkt: dat van Bram.']])
def pc_factor(R):
    p = R.choice([3, 7, 12, 18, 2.5]); s = R.choice([1, -1])
    return gt('factor', f'Een hoeveelheid {"neemt toe" if s>0 else "neemt af"} met {nl(p)}%. Wat is de vermenigvuldigingsfactor?', 1+s*p/100,
              f'100% {"+" if s>0 else "−"} {nl(p)}% = {nl(100+s*p)}% → {nl(1+s*p/100)}.', tol=0.0005)
def pc_twee(R):
    p1, p2 = R.choice([10, 20, 25, 30]), R.choice([10, 20, 25, 40]); s1, s2 = 1, -1
    f = (1+p1/100)*(1-p2/100); v = (f-1)*100
    return gt('factor', f'Een prijs stijgt eerst {p1}% en daalt daarna {p2}%. Hoeveel procent is de totale verandering? Een daling geef je met een min.', r(v, 2),
              f'{nl(1+p1/100)} × {nl(1-p2/100)} {ca(f, 4)}, dus {nl(v)}%.', eenheid='%', fouten=[[p1-p2, 'Je mag de procenten niet optellen: vermenigvuldig de factoren.']] if p1 != p2 or True else None)
def pc_oud(R):
    p, o = R.choice([10, 15, 20, 25, 40]), R.choice([40, 60, 80, 120, 200])
    n = o*(1-p/100)
    return gt('oud', f'Na {p}% korting kost een artikel € {eur(n)}. Wat was de oude prijs?', o, f'{nl(1-p/100)} × oud = {eur(n)}, dus oud = {eur(n)} : {nl(1-p/100)} = {o}.',
              eenheid='euro', fouten=[[pr(n*(1+p/100), 2), 'Je mag niet gewoon terug optellen. Deel door de factor.']])
def pc_oud2(R):
    p, o = R.choice([9, 21]), R.choice([50, 100, 150, 300])
    n = o*(1+p/100)
    return gt('oud', f'Een prijs inclusief {p}% btw is € {eur(n)}. Wat is de prijs zonder btw?', o, f'oud = {eur(n)} : {nl(1+p/100)} = {o}.', tol=0.005, eenheid='euro')
def pc_totaal(R):
    p, t = R.choice([20, 25, 30, 40, 15]), R.choice([40, 60, 80, 120, 200])
    return gt('totaal', f'{nl(p*t/100)} leerlingen is {p}% van alle leerlingen. Hoeveel leerlingen zijn er in totaal?', t,
              f'1% is {nl(p*t/100)} : {p} = {nl(t/100)}; 100% is {t}.', fouten=[[p*t/100*p/100, 'Deel door het percentage en vermenigvuldig met 100.']])
def pc_punt(R):
    a = R.choice([10, 20, 25, 40, 8]); b = a + R.choice([2, 5, 10])
    if R.random() < .5:
        return gt('punt', f'Het percentage stemmers stijgt van {a}% naar {b}%. Met hoeveel procentpunt stijgt het?', b-a, f'{b} − {a} = {b-a} procentpunt.', rtti='T1')
    return gt('punt', f'Het percentage stemmers stijgt van {a}% naar {b}%. Met hoeveel procent stijgt het? Rond af op één decimaal.', pr((b-a)/a*100),
              f'({b} − {a}) : {a} × 100% {ca((b-a)/a*100, 1)}%.', eenheid='%', fouten=[[b-a, 'Dat is het aantal procentpunten.']])
def pc_inter(R):
    j1, j2 = R.choice([(2010, 2020), (2000, 2010), (2014, 2024)]); w1 = R.choice([400, 520, 1200]); d = R.choice([60, 80, 150, 200])
    j = R.randint(j1+1, j2-1)
    v = w1 + d*(j-j1)/(j2-j1)
    return gt('inter', f'In {j1} waren er {w1} leden, in {j2} {w1+d}. Neem aan dat de groei lineair was. Schat het aantal leden in {j}.', pr(v),
              f'Per jaar {nl(d)} : {j2-j1} = {nl(d/(j2-j1))}. {w1} + {j-j1} × {nl(d/(j2-j1))} {ca(v, 1)}.', tol=0.51)
def pc_misleid(R):
    a1, n1 = R.choice([(30, 10000), (12, 4000), (45, 15000)]); a2 = a1 + R.randint(5, 20); n2 = n1*R.choice([2, 3])
    return mc('misleid', f'Stad A: {a1} ongelukken op {nl(n1)} inwoners. Stad B: {a2} ongelukken op {nl(n2)} inwoners. Waar is het relatief het onveiligst?',
              ['in stad A', 'in stad B', 'overal even veilig'], 0 if a1/n1 > a2/n2 else 1,
              f'Relatief: A {nl(a1/n1*1000, 2)} en B {nl(a2/n2*1000, 2)} per 1000 inwoners. Vergelijk niet alleen de absolute aantallen.', 'I')
def pc_misleid_diagram(R):
    a = R.choice([180, 200, 240, 300]); d = R.choice([5, 10]); b = a + d; start = a - d
    return mc('misleid', f'Een staafdiagram toont {a} en {b} leden. De tweede staaf lijkt twee keer zo hoog als de eerste. De verticale as begint bij {start}. Wat is er aan de hand?',
              [f'de as begint niet bij 0, dus het verschil lijkt groter dan het is', 'het aantal leden is echt verdubbeld', 'de staven zijn verkeerd gekleurd'], 0,
              f'De groei is maar {nl(b-a)} leden ({nl((b-a)/a*100, 1)}%). Omdat de as bij {start} begint, lijkt het verschil groot.', 'T2')
def pc_artikel(R):
    o, n = R.choice([(2.4, 3), (1.6, 2), (5, 4), (8, 6.8), (12.5, 15)])
    v = (n-o)/o*100
    return gt('artikel', f'In een artikel staat: "De omzet ging van {nl(o)} miljoen naar {nl(n)} miljoen euro." Bereken de procentuele verandering. Een daling geef je met een min.', v,
              f'({nl(n)} − {nl(o)}) : {nl(o)} × 100% = {nl(v)}%.', eenheid='%', rtti='T2')

def pc_promille(R):
    p, n = R.choice([0.5, 1.5, 2, 2.5, 3, 4, 8]), R.choice([12000, 24000, 4500, 80000, 150000])
    nt = f'{n:,}'.replace(',', ' ') if n >= 10000 else str(n)
    return gt('deel', f'Een fabriek maakt {nt} lampen. Van de lampen is {nl(p)}‰ kapot. Hoeveel lampen zijn kapot?', p / 1000 * n,
              f'{nl(p)}‰ = {nl(p/1000)}. {nl(p/1000)} × {nt} = {nl(p/1000*n)}.', tol=0.5, fouten=[[p / 100 * n, 'Promille is per duizend, niet per honderd.']])
def pc_verhouding(R):
    a, b = R.choice([(1, 2), (2, 3), (3, 5), (1, 4), (2, 5), (3, 4)]); tot = (a + b) * R.choice([12, 15, 20, 30])
    return gt('deel', f'Sanne en Jim verdelen € {tot} in de verhouding {a} : {b}. Hoeveel euro krijgt Sanne?', tot / (a + b) * a,
              f'{a} + {b} = {a+b} delen. Eén deel = {tot} : {a+b} = {nl(tot/(a+b))}. Sanne: {a} × {nl(tot/(a+b))} = {nl(tot/(a+b)*a)} euro.', eenheid='euro', fouten=[[tot / a, 'Deel door het totaal aantal delen.']])

PROC = dict(
    bid='procenten', titel='Procenten', pad='../wiskunde/procentenlab/index.html', naam='Procenten', oefen='?tab=oefen',
    jaren=[2, 3], niveaus=['vmbo-gt', 'havo'], doelgroep='onderbouw',
    oms='Deel en geheel, procentuele verandering, vermenigvuldigingsfactor, terugrekenen, procentpunt, interpoleren en misleidende gegevens.',
    lds=[('deel', 'Je kunt een deel als percentage van het geheel berekenen.'), ('verandering', 'Je kunt een procentuele verandering berekenen.'),
         ('factor', 'Je kunt rekenen met de vermenigvuldigingsfactor, ook bij twee veranderingen na elkaar.'), ('oud', 'Je kunt terugrekenen naar de oude waarde.'),
         ('totaal', 'Je kunt van een deel naar het totaal rekenen.'), ('punt', 'Je kunt procent en procentpunt uit elkaar houden.'),
         ('inter', 'Je kunt interpoleren en extrapoleren.'), ('misleid', 'Je kunt misleidende diagrammen en gegevens herkennen.'),
         ('artikel', 'Je kunt rekenen met gegevens uit een artikel.')],
    fams=[pc_deel, pc_deel2, pc_verandering, pc_korting, pc_meer, pc_factor, pc_twee, pc_oud, pc_oud2, pc_totaal, pc_punt, pc_inter, pc_misleid, pc_misleid_diagram, pc_artikel, pc_promille, pc_verhouding])

# =============================== KANS ===============================
def brk(t, n):
    g = math.gcd(t, n); return f'{t//g}/{n//g}' if n//g != 1 else str(t//g)
def ka_dobbel(R):
    w = R.choice([('een even getal', 3), ('meer dan 4', 2), ('minder dan 3', 2), ('een 6', 1), ('geen 1', 5), ('een priemgetal', 3)])
    goed = brk(w[1], 6); fout = {brk(w[1]+1, 6), brk(max(1, w[1]-1), 6), brk(6-w[1], 6) if w[1] != 3 else '1/3'} - {goed}
    return mc('kans', f'Je gooit één keer met een gewone dobbelsteen. Hoe groot is de kans op {w[0]}?', [goed] + sorted(fout)[:2], 0,
              f'Gunstig: {w[1]} van de 6 uitkomsten. Kans = {w[1]}/6' + (f' = {goed}.' if goed != f'{w[1]}/6' else '.'), 'T1')
def ka_zak(R):
    rd, bl, gr = R.randint(1, 6), R.randint(1, 6), R.randint(1, 6); n = rd+bl+gr; kl = R.choice([('rood', rd), ('blauw', bl), ('groen', gr)])
    return gt('kans', f'In een zak zitten {rd} rode, {bl} blauwe en {gr} groene knikkers. Je pakt er zonder te kijken één. Hoe groot is de kans op {kl[0]}? Geef je antwoord in procent op één decimaal.',
              pr(kl[1]/n*100), f'{kl[1]} : {n} × 100% {ca(kl[1]/n*100, 1)}%.', eenheid='%')
def ka_relfreq(R):
    n = R.choice([50, 120, 200, 400]); k = R.randint(n//10, n//4)
    return gt('relfreq', f'Bij {n} worpen met een dobbelsteen kwam {k} keer een zes. Bereken de relatieve frequentie van zes in procent op één decimaal.', pr(k/n*100),
              f'{k} : {n} × 100% {ca(k/n*100, 1)}%.', eenheid='%')
def ka_wetgroot(R):
    return mc('relfreq', f'Je gooit eerst {R.choice([10, 20])} keer en daarna {R.choice([1000, 5000])} keer met een munt. Bij welke proef ligt de relatieve frequentie van kop waarschijnlijk dichter bij 50%?',
              ['bij de kleine proef', 'bij de grote proef', 'bij beide even dichtbij'], 1, 'Hoe vaker je een proef herhaalt, hoe dichter de relatieve frequentie bij de kans komt.', 'I')
def ka_twee(R):
    s = R.choice([4, 5, 6, 7, 8, 9, 10]); n = sum(1 for a in range(1, 7) for b in range(1, 7) if a+b == s)
    return gt('twee', f'Je gooit met twee dobbelstenen en telt de ogen op. Op hoeveel manieren kun je samen {s} gooien? Tel (1, 2) en (2, 1) apart.', n,
              f'Paren: {", ".join(f"({a}, {s-a})" for a in range(1, 7) if 1 <= s-a <= 6)}. Dat zijn er {n}.', fouten=[[math.ceil(n/2), 'Tel (a, b) en (b, a) allebei.']] if n > 1 else None)
def ka_twee_kans(R):
    s = R.choice([5, 6, 7, 8, 9]); n = sum(1 for a in range(1, 7) for b in range(1, 7) if a+b == s)
    goed = brk(n, 36)
    return mc('twee', f'Je gooit met twee dobbelstenen. Hoe groot is de kans dat de som {s} is?', [goed, brk(n, 11), brk(n+1, 36)], 0,
              f'Rooster: 36 uitkomsten, {n} met som {s}. Kans = {n}/36' + (f' = {goed}.' if goed != f'{n}/36' else '.'), 'T1')
def ka_rooster(R):
    k = R.choice([2, 3, 4, 5])
    return gt('rooster', f'Je gooit {k} keer met een munt. Hoeveel verschillende uitkomsten (zoals KMK) zijn er?', 2**k, f'Elke worp 2 mogelijkheden: {" × ".join(["2"]*k)} = {2**k}.',
              fouten=[[2*k, 'Vermenigvuldig, niet optellen.']])
def ka_menu(R):
    a, b, c = R.randint(2, 5), R.randint(2, 6), R.randint(2, 4)
    return gt('rooster', f'Een menu heeft {a} voorgerechten, {b} hoofdgerechten en {c} toetjes. Hoeveel verschillende menu\'s van drie gangen zijn er?', a*b*c,
              f'Vermenigvuldigingsregel: {a} × {b} × {c} = {a*b*c}.', fouten=[[a+b+c, 'Je kiest uit álle drie: vermenigvuldig.']])
def ka_code(R):
    n, k = R.choice([(10, 3), (10, 4), (26, 2), (5, 3)]); met = R.random() < .5
    a = n**k if met else math.perm(n, k)
    wat = {10: 'cijfers (0 t/m 9)', 26: 'letters (a t/m z)', 5: 'kleuren, gekozen uit 5 kleuren'}[n]
    return gt('telregel', f'Een code bestaat uit {k} {wat}. {"Een" if met else "Elke" if n == 5 else "Elk"} {"kleur" if n == 5 else "teken"} mag {"vaker" if met else "maar één keer"} voorkomen. Hoeveel codes zijn er?', a,
              f'{" × ".join(str(n if met else n-i) for i in range(k))} = {a}.', fouten=[[math.perm(n, k) if met else n**k, f'Let op: mag een {"kleur" if n == 5 else "teken"} vaker voorkomen?']])
def ka_volgorde(R):
    n = R.randint(5, 9)
    return gt('telregel', f'{n} lopers doen mee aan een wedstrijd. Op hoeveel manieren kunnen goud, zilver en brons worden verdeeld?', n*(n-1)*(n-2),
              f'{n} × {n-1} × {n-2} = {n*(n-1)*(n-2)}: zonder herhaling.', fouten=[[n**3, 'Iemand kan niet twee medailles winnen.']])
def ka_som(R):
    a, b = R.randint(3, 7), R.randint(2, 6)
    return gt('telregel', f'Je kiest óf een broodje ({a} soorten) óf een soep ({b} soorten). Hoeveel keuzes heb je?', a+b,
              f'Somregel bij óf … óf: {a} + {b} = {a+b}.', fouten=[[a*b, 'Je kiest maar één ding: tel op.']])

def ka_verwacht(R):
    p, n = R.choice([10, 15, 20, 25, 40]), R.choice([40, 60, 80, 200, 300])
    return gt('kans', f'De kans dat een bus te laat is, is {p}%. Op hoeveel van de {n} ritten verwacht je dat de bus te laat is?', p * n / 100,
              f'Verwacht aantal = kans × aantal = {nl(p/100)} × {n} = {nl(p*n/100)}.', rtti='T1')
def ka_competitie(R):
    n, heel = R.randint(4, 12), R.random() < .5
    return gt('telregel', f'Bij een {"hele" if heel else "halve"} competitie speelt elk team {"twee keer" if heel else "één keer"} tegen elk ander team. Er doen {n} teams mee. Hoeveel wedstrijden zijn er?',
              n * (n - 1) if heel else n * (n - 1) // 2, f'{n} × {n-1}' + ('' if heel else ' : 2') + f' = {n*(n-1) if heel else n*(n-1)//2}.', rtti='T1',
              fouten=[[n * (n - 1) // 2 if heel else n * (n - 1), 'Let op: hele of halve competitie?']])
def ka_afval(R):
    k = R.randint(3, 7); n = 2 ** k
    return gt('telregel', f'Bij een afvaltoernooi met {n} spelers valt de verliezer van elke wedstrijd af. Hoeveel wedstrijden worden er gespeeld?', n - 1,
              f'Per wedstrijd valt één speler af. Er moeten {n-1} spelers af, dus {n-1} wedstrijden.', rtti='I', fouten=[[n // 2, 'Dat is alleen de eerste ronde.']])

KANS = dict(
    bid='kans', titel='Tellen en kans', pad='../wiskunde/kanslab/index.html', naam='Kans', oefen='',
    jaren=[2, 3], niveaus=['vmbo-gt', 'havo'], doelgroep='onderbouw',
    oms='Kansen bij een dobbelsteen of zak knikkers, relatieve frequentie, twee dobbelstenen, rooster en boom, en telregels.',
    lds=[('kans', 'Je kunt een kans berekenen als gunstige uitkomsten gedeeld door alle uitkomsten.'),
         ('relfreq', 'Je kunt de relatieve frequentie berekenen en vergelijken met de kans.'),
         ('twee', 'Je kunt met een rooster kansen bij twee dobbelstenen berekenen.'),
         ('rooster', 'Je kunt mogelijkheden tellen met een rooster, een boomdiagram of de vermenigvuldigingsregel.'),
         ('telregel', 'Je kunt tellen met en zonder herhaling en de somregel gebruiken.')],
    fams=[ka_dobbel, ka_zak, ka_relfreq, ka_wetgroot, ka_twee, ka_twee_kans, ka_rooster, ka_menu, ka_code, ka_volgorde, ka_som, ka_verwacht, ka_competitie, ka_afval])

# =============================== KWADRATISCHE VERGELIJKINGEN ===============================
def opl(xs):
    xs = sorted(set(xs))
    return ' of '.join(f'x = {nl(x)}' for x in xs)
def kw_factoren(R):
    p, q = nz(R, -7, 7), nz(R, -7, 7)
    while p == q or p == -q: q = nz(R, -7, 7)
    b, c = -(p+q), p*q
    return mc('factoren', f'Los op: x²{sg(b,"x")}{sg(c)} = 0.', [opl([p, q]), opl([-p, -q]), opl([p, -q])], 0,
              f'Ontbinden: {hk(p)}{hk(q)} = 0, dus {opl([p, q])}.', 'T1')
def kw_gemeen(R):
    a, k = R.choice([1, 2, 3]), nz(R, -6, 6)
    return mc('factoren', f'Los op: {coef(a)}x²{sg(-a*k,"x")} = 0.', [opl([0, k]), opl([k]), opl([0, -k])], 0,
              f'x buiten haakjes: {coef(a)}x{hk(k)} = 0, dus x = 0 of x = {nl(k)}. Deel nooit door x: dan verlies je x = 0.', 'T1')
def kw_bordjes(R):
    p, k = nz(R, -5, 5), R.choice([1, 2, 3, 4, 5])
    return mc('kwadraat', f'Los op: {hk(-p)}² = {k*k}.', [opl([-p+k, -p-k]), opl([-p+k]), opl([p+k, p-k])], 0,
              f'{hk(-p)[1:-1]} = {k} of {hk(-p)[1:-1]} = −{k}. Dus {opl([-p+k, -p-k])}.', 'T1')
def kw_afsplits(R):
    p, c = nz(R, -5, 5), R.randint(-6, 6)
    kaal = lambda n: n > 1 and all(n % (k*k) for k in range(2, int(math.isqrt(n))+1))
    n = p*p - c
    while not kaal(n): c = R.randint(-6, 6); n = p*p - c
    t = f'x = {nl(-p)} + √{n} of x = {nl(-p)} − √{n}'
    return mc('kwadraat', f'Los exact op met kwadraatafsplitsen: x²{sg(2*p,"x")}{sg(c)} = 0.', [t, f'x = {nl(p)} + √{n} of x = {nl(p)} − √{n}', f'x = {nl(-p)} + √{p*p+c} of x = {nl(-p)} − √{p*p+c}' if p*p+c > 0 and p*p+c != n else f'x = {nl(-p)} + {n} of x = {nl(-p)} − {n}'], 0,
              f'{hk(-p)}² − {p*p}{sg(c)} = 0 → {hk(-p)}² = {n} → {t}.', 'T1')
def kw_D(R):
    a, b, c = nz(R, -3, 4), R.randint(-7, 7), R.randint(-8, 8)
    D = b*b - 4*a*c
    return gt('abc', f'Bereken de discriminant van {poly(a,b,c,"y")[4:]} = 0.', D,
              f'D = b² − 4ac = ({nl(b)})² − 4 · {nl(a)} · {nl(c)} = {nl(D)}.', fouten=[[b*b + 4*a*c, 'Let op: min 4ac.']] if 4*a*c else None)
def kw_abc(R):
    while True:
        a, b, c = R.choice([1, 2, 3, -1, -2]), R.randint(-7, 7), R.randint(-8, 8)
        D = b*b - 4*a*c
        if D > 0 and math.isqrt(D)**2 != D: break
    xs = sorted([(-b + math.sqrt(D))/(2*a), (-b - math.sqrt(D))/(2*a)])
    return gt('abc', f'Los op met de abc-formule: {poly(a,b,c,"y")[4:]} = 0. Geef de grootste oplossing op twee decimalen.', round(xs[1], 2),
              f'D = {D}; x = ({nl(-b)} ± √{D}) : {nl(2*a)}; x {ca(xs[0], 2)} of x {ca(xs[1], 2)}.', tol=0.005)
def kw_discr(R):
    a = R.choice([1, 2, -1]); soort = R.choice([0, 1, 2])
    if soort == 1:
        p = nz(R, -4, 4); b, c = -2*a*p, a*p*p
    else:
        b = R.randint(-6, 6); c = R.randint(-6, 6)
        while (b*b-4*a*c > 0) != (soort == 2) or b*b-4*a*c == 0: b, c = R.randint(-6, 6), R.randint(-6, 6)
    D = b*b - 4*a*c; n = 2 if D > 0 else 1 if D == 0 else 0
    return mc('discr', f'Hoeveel oplossingen heeft {poly(a,b,c,"y")[4:]} = 0?', ['geen', 'één', 'twee'], n,
              f'D = {D}. D > 0: twee; D = 0: één; D < 0: geen.', 'T1')
def kw_methode(R):
    k = R.choice([
        ('(x − 3)(x + 5) = 0', 'direct aflezen: een product is 0'),
        ('x² = 20', 'worteltrekken'),
        ('x² + 6x − 7 = 0', 'ontbinden in factoren'),
        ('3x² − 7x + 1 = 0', 'de abc-formule')])
    opts = ['direct aflezen: een product is 0', 'worteltrekken', 'ontbinden in factoren', 'de abc-formule']
    return mc('methode', f'Welke methode is het handigst voor {k[0]}?', opts, opts.index(k[1]),
              'Product = 0: aflezen. Alleen x²: worteltrekken. Mooie getallen: ontbinden. Anders: abc-formule.', 'I')
def kw_grafiek(R):
    p, q = nz(R, -5, 5), nz(R, -5, 5)
    while p == q: q = nz(R, -5, 5)
    b, c = -(p+q), p*q
    return mc('grafiek', f'Waar snijdt de grafiek van {poly(1,b,c,"y")} de x-as?', [f'({nl(min(p,q))}, 0) en ({nl(max(p,q))}, 0)', f'({nl(-max(p,q))}, 0) en ({nl(-min(p,q))}, 0)', f'(0, {nl(c)})'], 0,
              f'Los op: {poly(1,b,c,"y")[4:]} = 0 → {hk(p)}{hk(q)} = 0 → x = {nl(p)} of x = {nl(q)}.', 'T1')
def kw_context(R):
    v = R.choice([10, 15, 20, 25, 30]); g = 5
    return gt('context', f'Een bal wordt omhoog geschoten. De hoogte is h = −5t² + {v}t (h in meter, t in seconden). Na hoeveel seconden is de bal weer op de grond?', v/g,
              f'−5t² + {v}t = 0 → −5t(t − {nl(v/g)}) = 0 → t = 0 of t = {nl(v/g)}. Op de grond na {nl(v/g)} s.', eenheid='s', rtti='T2')
def kw_context2(R):
    w = R.randint(2, 8); extra = R.choice([2, 3, 4, 5])
    return gt('context', f'Een rechthoekig grasveld is {extra} m langer dan breed. De oppervlakte is {w*(w+extra)} m². Hoe breed is het veld?', w,
              f'x(x + {extra}) = {w*(w+extra)} → x²{sg(extra,"x")} − {w*(w+extra)} = 0 → (x − {w})(x + {w+extra}) = 0 → x = {w} (een negatieve breedte kan niet).', eenheid='m', rtti='T2')

KWAD = dict(
    bid='kwadratische-vergelijkingen', titel='Kwadratische vergelijkingen', pad='../wiskunde/kwadratische-vergelijkingen/index.html', naam='Kwadratische vergelijkingen', oefen='',
    jaren=[3], niveaus=['havo'], doelgroep='havo/vwo leerjaar 3',
    oms='Ontbinden, (x + p)² = c en kwadraatafsplitsen, abc-formule en discriminant, methode kiezen, grafieken en contextopgaven.',
    lds=[('factoren', 'Je kunt kwadratische vergelijkingen oplossen door te ontbinden in factoren.'),
         ('kwadraat', 'Je kunt vergelijkingen (x + p)² = c oplossen en kwadraatafsplitsen.'),
         ('abc', 'Je kunt de discriminant berekenen en de abc-formule gebruiken.'),
         ('discr', 'Je kunt met de discriminant het aantal oplossingen bepalen.'),
         ('methode', 'Je kunt de handigste oplosmethode kiezen.'),
         ('grafiek', 'Je kunt de snijpunten van een parabool met de x-as berekenen.'),
         ('context', 'Je kunt kwadratische vergelijkingen gebruiken in een context.')],
    fams=[kw_factoren, kw_gemeen, kw_bordjes, kw_afsplits, kw_D, kw_abc, kw_discr, kw_methode, kw_grafiek, kw_context, kw_context2])

# =============================== RUIMTEMEETKUNDE ===============================
TELLING={'balk':(8,12,6),'kubus':(8,12,6),'driezijdig prisma':(6,9,5),'vierzijdige piramide':(5,8,5),'driezijdige piramide':(4,6,4),'vijfzijdig prisma':(10,15,7)}
def ru_tellen(R):
    f=R.choice(list(TELLING)); w=R.randint(0,2); wat=['hoekpunten','ribben','zijvlakken'][w]
    return gt('figuren',f'Hoeveel {wat} heeft een {f}?',TELLING[f][w],f'Een {f} heeft {TELLING[f][0]} hoekpunten, {TELLING[f][1]} ribben en {TELLING[f][2]} zijvlakken.',rtti='R')
def ru_naam(R):
    k=R.choice([('twee gelijke evenwijdige grondvlakken en rechthoekige zijvlakken','een prisma'),('een grondvlak en zijvlakken die samenkomen in één top','een piramide'),('één rond grondvlak en een top','een kegel'),('twee ronde vlakken en een gebogen vlak','een cilinder')])
    opts=['een prisma','een piramide','een kegel','een cilinder']
    return mc('figuren',f'Een ruimtefiguur heeft {k[0]}. Hoe heet hij?',opts,opts.index(k[1]),f'Dat is {k[1]}.','R')
def ru_uitslag(R):
    k=R.choice([('vier vierkanten op een rij, met boven het tweede en onder het derde nog één vierkant',0),('vijf vierkanten op een rij en één vierkant erboven',1),('een blok van 2 bij 3 vierkanten',1),('vier vierkanten op een rij, met boven het eerste en onder het vierde nog één vierkant',0),('vier vierkanten op een rij, met twee vierkanten boven het eerste en het tweede',1)])
    return mc('uitslag',f'Je hebt zes vierkanten: {k[0]}. Kun je hiervan een kubus vouwen?',['ja','nee'],k[1],'Vier op een rij met aan elke kant één extra vierkant werkt. Vijf op een rij, een blok van 2 bij 3, of twee extra vierkanten naast elkaar aan dezelfde kant gaat niet.','I')
def ru_uitslag_opp(R):
    r=R.randint(2,9)
    return gt('uitslag',f'De uitslag van een kubus met ribbe {r} cm bestaat uit zes vierkanten. Hoeveel cm² is de uitslag samen?',6*r*r,f'6 × {r} × {r} = {6*r*r} cm².',eenheid='cm²',fouten=[[r*r,'Er zijn zes vierkanten.']])
def ru_aanzicht(R):
    h=[R.randint(1,3) for _ in range(3)]; d=[R.randint(0,3) for _ in range(3)]; tot=[max(a,b) for a,b in zip(h,d)]
    w=R.randint(0,2)
    return gt('aanzicht',f'Een bouwsel heeft drie kolommen van links naar rechts. Voorste rij: {", ".join(map(str,h))} blokjes hoog. Achterste rij: {", ".join(map(str,d))} blokjes hoog. Hoe hoog is kolom {w+1} in het vooraanzicht?',tot[w],f'In het vooraanzicht zie je van elke kolom de hoogste stapel: de hoogste van {h[w]} en {d[w]} is {tot[w]}.',rtti='T1')
def ru_aanzicht_tel(R):
    h=[[R.randint(0,3) for _ in range(3)] for _ in range(2)]; h[0][0]=max(1,h[0][0])
    n=sum(1 for r in h for v in r if v)
    return gt('aanzicht',f'Een bouwsel staat op een grondvlak van 2 rijen en 3 kolommen. De hoogtes zijn: voorste rij {", ".join(map(str,h[0]))}, achterste rij {", ".join(map(str,h[1]))}. Hoeveel vakjes zijn er gekleurd in het bovenaanzicht?',n,'In het bovenaanzicht kleur je elk vakje waar minstens één blokje staat. Hoe hoog maakt niet uit.',rtti='T1')
def ru_perspectief(R):
    k=R.choice([('Waar ligt de horizon in een perspectieftekening?',['op ooghoogte','altijd bovenaan','onder het voorwerp'],0),
                ('Wat gebeurt er met verticale lijnen in een perspectieftekening?',['ze blijven verticaal','ze lopen naar het verdwijnpunt','ze worden horizontaal'],0),
                ('Waar snijden evenwijdige lijnen die van je af lopen elkaar?',['in het verdwijnpunt op de horizon','nergens','onder de horizon'],0)])
    return mc('perspectief',k[0],k[1],k[2],'Regels: horizon op ooghoogte, lijnen van je af naar het verdwijnpunt, verticaal blijft verticaal.','R')
def ru_diagonaalvlak(R):
    l,b,h=R.randint(3,9),R.randint(2,7),R.randint(2,8); d=math.sqrt(l*l+b*b)
    return gt('diagonaalvlak',f'Balk ABCD.EFGH heeft AB = {l}, BC = {b} en AE = {h}. Bereken de oppervlakte van het diagonaalvlak ACGE. Rond af op één decimaal.',pr(d*h),
              f'AC = √({l}² + {b}²) {ca(d, 2)}. ACGE is een rechthoek: {nl(d,2)} × {h} {ca(d*h, 1)}.',rtti='T2',fouten=[[l*h,'AC is de diagonaal van het grondvlak, niet AB.']])
def ru_coord(R):
    l,b,h=R.randint(2,9),R.randint(2,7),R.randint(2,8); k=R.choice([('G',(l,b,h)),('F',(l,0,h)),('H',(0,b,h)),('C',(l,b,0))]); w=R.randint(0,2)
    return gt('coordinaten',f'Balk ABCD.EFGH staat in een assenstelsel met A in de oorsprong. AB = {l} langs de x-as, AD = {b} langs de y-as en AE = {h} langs de z-as. Wat is de {"xyz"[w]}-coördinaat van {k[0]}?',k[1][w],
              f'{k[0]}({k[1][0]}, {k[1][1]}, {k[1][2]}).',rtti='T1')
def ru_coord_midden(R):
    l,b,h=2*R.randint(1,4),2*R.randint(1,3),2*R.randint(1,4)
    return gt('coordinaten',f'Balk ABCD.EFGH: A(0, 0, 0) en G({l}, {b}, {h}). M is het midden van AG. Wat is de z-coördinaat van M?',h/2,f'M ligt halverwege: M({nl(l/2)}, {nl(b/2)}, {nl(h/2)}).',rtti='T1')
def ru_hoogte(R):
    st=R.choice([5,10,20]); b=R.choice([0,10,50,100]); k=R.randint(1,5)
    return gt('hoogtelijnen',f'Op een kaart liggen hoogtelijnen met {st} m tussen elke twee lijnen. De laagste lijn hoort bij {b} m. Punt P ligt op de {k+1}e lijn, als je de laagste lijn als eerste telt. Hoe hoog ligt P?',b+k*st,f'{b} + {k} × {st} = {b+k*st} m.',eenheid='m',rtti='T1',fouten=[[b+(k+1)*st,'De laagste lijn is de eerste: tel vanaf daar.']])
def ru_steil(R):
    k=R.choice([('oostkant','westkant'),('noordkant','zuidkant'),('westkant','oostkant')])
    return mc('hoogtelijnen',f'Op een kaart liggen aan de {k[0]} de hoogtelijnen dicht bij elkaar en aan de {k[1]} ver uit elkaar. Waar is de helling het steilst?',[f'aan de {k[0]}',f'aan de {k[1]}','overal even steil'],0,'Hoogtelijnen dicht bij elkaar betekent: op een korte afstand veel hoogteverschil. Dat is steil.','I')

RUIM = dict(
    bid='ruimtemeetkunde', titel='Ruimtemeetkunde', pad='../wiskunde/ruimtelab.html', naam='Ruimtefiguren', oefen='?tab=oefen',
    jaren=[2, 3, 4], niveaus=['vmbo-gt', 'havo'], doelgroep='onderbouw en 4 TL',
    oms='Ruimtefiguren, uitslagen van een kubus, aanzichten, perspectief, diagonaalvlak, coördinaten in de ruimte en hoogtelijnen.',
    lds=[('figuren','Je kunt ruimtefiguren herkennen en hun hoekpunten, ribben en zijvlakken tellen.'),('uitslag','Je kunt beslissen of een figuur een uitslag van een kubus is.'),
         ('aanzicht','Je kunt het voor-, boven- en zijaanzicht van een bouwsel bepalen.'),('perspectief','Je kent de regels van perspectief: horizon, verdwijnpunt, verticale lijnen.'),
         ('diagonaalvlak','Je kunt de oppervlakte van een diagonaalvlak berekenen.'),('coordinaten','Je kunt coördinaten in de ruimte geven.'),('hoogtelijnen','Je kunt hoogtes aflezen op een kaart met hoogtelijnen.')],
    fams=[ru_tellen,ru_naam,ru_uitslag,ru_uitslag_opp,ru_aanzicht,ru_aanzicht_tel,ru_perspectief,ru_diagonaalvlak,ru_coord,ru_coord_midden,ru_hoogte,ru_steil])

# =============================== EENHEDEN EN AFRONDEN ===============================
def ee_afronden(R):
    x=R.randint(1,999)+R.randint(1,9999)/10000; d=R.randint(0,2); a=pr(x,d)
    return gt('afronden',f'Rond {nl(x)} af op {["een geheel getal","één decimaal","twee decimalen"][d]}.',a,f'Kijk naar het eerste cijfer dat wegvalt: {nl(x)} ≈ {nd(a,d)}.',tol=10**-d/4,rtti='R')
def ee_rond(R):
    x=R.randint(12345,987654); op=R.choice([('honderdtallen',100),('duizendtallen',1000)]); a=round(x/op[1])*op[1]
    return gt('afronden',f'Een festival had {nl(x)} bezoekers. Rond af op {op[0]}.',a,f'{nl(x)} ≈ {nl(a)}.',tol=0.5,rtti='R')
def ee_groot(R):
    w,e=R.choice([('miljoen',6),('miljard',9)]); m=R.choice([2.4,3.75,12.5,0.8,1.2,45.6]); a=round(m*10**e)
    return gt('groot',f'Schrijf {nl(m)} {w} als gewoon getal.',a,f'1 {w} heeft {e} nullen: {nl(m)} × {nl(10**e)} = {nl(a)}.',tol=0.5,rtti='R',fouten=[[round(m*10**(e-3)),'Tel de nullen: miljoen 6, miljard 9.']])
def ee_notatie(R):
    c=R.choice([1.5,2.3,4.06,7.8,9.1]); n=R.randint(4,9)
    return gt('notatie',f'Schrijf {nl(c*10**n)} als {nl(c)} × 10^n. Wat is n?',n,f'De komma schuift {n} plaatsen naar links: {nl(c)} × 10^{n}.',tol=0,rtti='T1')
def ee_notatie_klein(R):
    c=R.choice([1.5,2.3,4.06,7.8,9.1]); n=R.randint(2,6); x=c*10**-n
    return gt('notatie',f'Schrijf {nl(x)} als {nl(c)} × 10^n. Wat is n?',-n,f'De komma schuift {n} plaatsen naar rechts, dus de macht is negatief: n = −{n}.',tol=0,rtti='T1',fouten=[[n,'Een getal kleiner dan 1 heeft een negatieve macht.']])
def ee_lengte(R):
    L=['km','hm','dam','m','dm','cm','mm']; i,j=R.choice([(0,3),(3,5),(5,3),(3,0),(3,6),(0,5)]); w=R.choice([2.5,0.75,12,345,4.8]); a=w*10**(j-i)
    return gt('lengte',f'Reken {nl(w)} {L[i]} om naar {L[j]}.',a,f'{abs(j-i)} treden, elke trede {"×" if j>i else ":"} 10: {nl(w)} {L[i]} = {nl(a)} {L[j]}.',tol=abs(a)*1e-4,eenheid=L[j],rtti='T1',fouten=[[w*10**(i-j),'Andersom: van groot naar klein wordt het getal groter.' if j>i else 'Andersom: van klein naar groot wordt het getal kleiner.']])
def ee_gewicht(R):
    i,j,f=R.choice([('kg','g',1000),('g','kg',0.001),('g','mg',1000),('ton','kg',1000)]); w=R.choice([2.5,0.75,12,345,0.06]); a=w*f
    return gt('lengte',f'Reken {nl(w)} {i} om naar {j}.',a,f'{nl(w)} {i} = {nl(a)} {j}.',tol=abs(a)*1e-4,eenheid=j,rtti='T1',fouten=[[w/f,'Andersom: van groot naar klein wordt het getal groter.' if f>1 else 'Andersom: van klein naar groot wordt het getal kleiner.']])
def ee_opp(R):
    i,j,f=R.choice([('m²','dm²',100),('m²','cm²',10000),('dm²','cm²',100),('cm²','m²',0.0001),('cm²','mm²',100)]); w=R.choice([2.5,0.4,36,1200,0.08]); a=w*f
    return gt('oppinh',f'Reken {nl(w)} {i} om naar {j}.',a,f'Bij oppervlakte is elke trede {"×" if f>1 else ":"} 100: {nl(w)} {i} = {nl(a)} {j}.',tol=abs(a)*1e-4,eenheid=j,rtti='T1',fouten=[[w*math.sqrt(f),'Bij oppervlakte is elke trede × 100, niet × 10.' if f>1 else 'Bij oppervlakte is elke trede : 100, niet : 10.']])
def ee_inhoud(R):
    i,j,f=R.choice([('m³','liter',1000),('liter','ml',1000),('cm³','ml',1),('dm³','liter',1),('ml','liter',0.001)]); w=R.choice([1.5,0.25,4,750,0.6]); a=w*f
    return gt('oppinh',f'Reken {nl(w)} {i} om naar {j}.',a,f'1 dm³ = 1 liter, 1 cm³ = 1 ml, 1 m³ = 1000 liter: {nl(w)} {i} = {nl(a)} {j}.',tol=abs(a)*1e-4,eenheid=j,rtti='T1')
def ee_tijd(R):
    u=R.randint(1,4); q=R.choice([0.25,0.5,0.75,0.2,0.1,0.4])
    return gt('tijd',f'Een fietstocht duurt {nl(u+q)} uur. Dat is {u} uur en hoeveel minuten?',q*60,f'{nl(q)} × 60 = {nl(q*60)} minuten.',tol=0.01,eenheid='min',rtti='T1',fouten=[[q*100,'Een uur heeft 60 minuten, niet 100.']])
def ee_duur(R):
    b=R.randint(6*60,14*60)//5*5; d=R.randint(7,60)*5; e=b+d; hm=lambda m:f'{m//60}:{m%60:02d}'
    return gt('tijd',f'Een trein vertrekt om {hm(b)} en komt aan om {hm(e)}. Hoeveel minuten duurt de reis?',d,f'Van {hm(b)} tot {hm(e)} is {d//60} uur en {d%60} minuten = {d} minuten.',tol=0,eenheid='min',rtti='T1')
def ee_snelheid(R):
    v=R.choice([36,54,72,90,108,18])
    return gt('snelheid',f'Een auto rijdt {v} km/u. Hoeveel m/s is dat?',v/3.6,f'{v} : 3,6 = {nl(v/3.6)} m/s.',tol=0.06,eenheid='m/s',rtti='T1',fouten=[[v*3.6,'Van km/u naar m/s deel je door 3,6.']])
def ee_afstand(R):
    v=R.choice([12,15,18,24,80,100]); t=R.choice([0.5,1.5,2.25,0.75])
    return gt('snelheid',f'Je rijdt {nl(t)} uur met een gemiddelde snelheid van {v} km/u. Hoeveel km leg je af?',v*t,f'afstand = snelheid × tijd = {v} × {nl(t)} = {nl(v*t)} km.',tol=0.01,eenheid='km',rtti='T2')
def ee_vuist(R):
    s=R.choice([3,6,9,12,15]); h=R.choice([500,1000,1500]); t=R.choice([15,20,24]); k=R.randint(0,1)
    if k: return gt('vuistregel',f'Bij onweer deel je het aantal seconden tussen bliksem en donder door 3. Dan heb je de afstand in km. Je telt {s} seconden. Hoe ver weg is het onweer?',s/3,f'{s} : 3 = {nl(s/3)} km.',tol=0.01,eenheid='km',rtti='T2')
    return gt('vuistregel',f'Per 100 m hoger wordt het ongeveer 0,6 °C kouder. Beneden is het {t} °C. Hoe warm is het op {h} m hoogte?',t-h/100*0.6,f'{t} − {h//100} × 0,6 = {nl(t-h/100*0.6)} °C.',tol=0.01,eenheid='°C',rtti='T2')

EENH = dict(
    bid='eenheden', titel='Eenheden en afronden', pad='../wiskunde/eenhedenlab.html', naam='Afronden en omrekenen', oefen='?tab=oefen',
    jaren=[1, 2, 3, 4], niveaus=['vmbo-gt', 'havo'], doelgroep='onderbouw en 4 TL',
    oms='Afronden, grote getallen, wetenschappelijke notatie, eenheden van lengte, gewicht, oppervlakte en inhoud, tijd, snelheid en vuistregels.',
    lds=[('afronden','Je kunt afronden op decimalen en ronde getallen.'),('groot','Je kunt werken met grote getallen.'),('notatie','Je kunt de wetenschappelijke notatie gebruiken.'),
         ('lengte','Je kunt eenheden van lengte en gewicht omrekenen.'),('oppinh','Je kunt eenheden van oppervlakte en inhoud omrekenen.'),('tijd','Je kunt rekenen met tijd.'),
         ('snelheid','Je kunt snelheid omrekenen en afstand berekenen.'),('vuistregel','Je kunt een vuistregel gebruiken om te schatten.')],
    fams=[ee_afronden,ee_rond,ee_groot,ee_notatie,ee_notatie_klein,ee_lengte,ee_gewicht,ee_opp,ee_inhoud,ee_tijd,ee_duur,ee_snelheid,ee_afstand,ee_vuist])

# =============================== OPPERVLAKTE ===============================
PI = math.pi
def m2(x): return nl(x, 2)
def op_rechthoek(R):
    a, b = R.choice([3.5, 4.2, 6, 2.8, 5.5]), R.choice([80, 120, 250, 65, 140])
    return gt('rechthoek', f'Een rechthoekig kleed is {nl(a)} m lang en {b} cm breed. Bereken de oppervlakte in m².', a*b/100,
              f'Maak de eenheden gelijk: {b} cm = {nl(b/100)} m. Oppervlakte = {nl(a)} × {nl(b/100)} = {m2(a*b/100)} m².', tol=0.005, eenheid='m²', rtti='T1', fouten=[[a*b, 'Maak eerst de eenheden gelijk: reken cm om naar m.']])
def op_rechthoek_zijde(R):
    b = R.choice([4, 5, 6, 8, 12]); a = R.choice([3, 7, 9, 11, 15])
    return gt('rechthoek', f'Een rechthoekige tuin heeft een oppervlakte van {a*b} m². De tuin is {b} m breed. Hoe lang is de tuin?', a,
              f'Oppervlakte = lengte × breedte, dus lengte = {a*b} : {b} = {a} m.', tol=0.01, eenheid='m', rtti='T2', fouten=[[a*b*b, 'Je moet delen door de breedte, niet vermenigvuldigen.']])
def op_driehoek(R):
    z, h = R.choice([6, 8, 10, 12, 7, 9]), R.choice([4, 5, 7, 3, 11])
    return gt('driehoek', f'Een driehoek heeft een zijde van {z} cm. De hoogte op die zijde is {h} cm. Bereken de oppervlakte.', 0.5*z*h,
              f'Oppervlakte = 0,5 × zijde × hoogte = 0,5 × {z} × {h} = {nl(0.5*z*h)} cm².', tol=0.01, eenheid='cm²', rtti='R', fouten=[[z*h, 'Vergeet niet de helft te nemen: 0,5 × zijde × hoogte.']])
def op_stomp(R):
    z, h, s = R.choice([4, 5, 6, 8]), R.choice([3, 4, 6, 7]), R.choice([9, 10, 11])
    return gt('driehoek', f'Driehoek ABC heeft een stompe hoek bij B. Zijde AB = {z} cm. De hoogte vanuit C op het verlengde van AB is {h} cm. Zijde BC = {s} cm. Bereken de oppervlakte.', 0.5*z*h,
              f'De hoogte hoort bij zijde AB, ook al ligt hij buiten de driehoek. 0,5 × {z} × {h} = {nl(0.5*z*h)} cm².', tol=0.01, eenheid='cm²', rtti='T2', fouten=[[0.5*z*s, 'BC is een schuine zijde, geen hoogte. Gebruik de hoogte die loodrecht op AB staat.']])
def op_par(R):
    z, h, s = R.choice([6, 8, 9, 12]), R.choice([3, 4, 5]), R.choice([6, 7])
    return gt('parallel', f'Een parallellogram heeft een zijde van {z} cm. De hoogte op die zijde is {h} cm. De schuine zijde is {s} cm. Bereken de oppervlakte.', z*h,
              f'Oppervlakte = zijde × hoogte = {z} × {h} = {z*h} cm². De schuine zijde gebruik je niet.', tol=0.01, eenheid='cm²', rtti='T1', fouten=[[z*s, 'Gebruik de hoogte, niet de schuine zijde.'], [0.5*z*h, 'Bij een parallellogram neem je niet de helft.']])
def op_trap(R):
    a, b, h = R.choice([10, 12, 14, 9]), R.choice([4, 6, 5, 7]), R.choice([3, 4, 6, 5])
    return gt('parallel', f'Een trapezium heeft evenwijdige zijden van {a} m en {b} m. De afstand tussen die zijden (de hoogte) is {h} m. Bereken de oppervlakte.', 0.5*(a+b)*h,
              f'Oppervlakte = 0,5 × (a + b) × hoogte = 0,5 × ({a} + {b}) × {h} = {nl(0.5*(a+b)*h)} m².', tol=0.01, eenheid='m²', rtti='T1', fouten=[[(a+b)*h, 'Vergeet niet de helft te nemen.'], [a*b*h, 'Tel de evenwijdige zijden op, vermenigvuldig ze niet.']])
def op_ruit(R):
    d1, d2 = R.choice([6, 8, 10, 12]), R.choice([4, 5, 7, 9])
    return gt('ruit', f'De diagonalen van een ruit zijn {d1} cm en {d2} cm. Bereken de oppervlakte.', 0.5*d1*d2,
              f'Oppervlakte = 0,5 × diagonaal × diagonaal = 0,5 × {d1} × {d2} = {nl(0.5*d1*d2)} cm².', tol=0.01, eenheid='cm²', rtti='T1', fouten=[[d1*d2, 'Neem de helft: de ruit is de helft van de rechthoek om de diagonalen.']])
def op_vlieger(R):
    d1, d2 = R.choice([40, 50, 60, 80]), R.choice([30, 35, 45, 70])
    return gt('ruit', f'Een vlieger (het speelgoed) heeft de vorm van een vlieger. De diagonalen zijn {d1} cm en {d2} cm. Hoeveel cm² stof zit er minstens in?', 0.5*d1*d2,
              f'0,5 × {d1} × {d2} = {nl(0.5*d1*d2)} cm².', tol=0.01, eenheid='cm²', rtti='T1', fouten=[[d1*d2, 'Neem de helft van diagonaal × diagonaal.']])
def op_verdeel(R):
    h = R.choice([3, 4, 5, 6]); d = R.choice([1, 2, 3]); top = R.choice([3, 4, 5]); c = d + top; b = c + R.choice([1, 2, 3])
    opp = 0.5*(b + top)*h
    return gt('vierhoek', f'Vierhoek ABCD ligt in een assenstelsel: A(0, 0), B({b}, 0), C({c}, {h}) en D({d}, {h}). Verdeel de vierhoek in een rechthoek en driehoeken en bereken de oppervlakte (in hokjes).', opp,
              f'Rechthoek {top} × {h} = {top*h}. Driehoek links: 0,5 × {d} × {h} = {nl(0.5*d*h)}. Driehoek rechts: 0,5 × {b-c} × {h} = {nl(0.5*(b-c)*h)}. Samen {nl(opp)} hokjes.', tol=0.01, eenheid='hokjes', rtti='T2', fouten=[[b*h, 'Haal de driehoeken aan de zijkanten eraf: die horen niet helemaal bij de vierhoek.']])
def op_inlijst(R):
    W, H = R.choice([6, 7, 8]), R.choice([5, 6]); x1, y2, x3, y4 = R.randint(1, W-1), R.randint(1, H-1), R.randint(1, W-1), R.randint(1, H-1)
    P = [(x1, 0), (W, y2), (x3, H), (0, y4)]
    opp = abs(sum(P[i][0]*P[(i+1) % 4][1] - P[(i+1) % 4][0]*P[i][1] for i in range(4)))/2
    hoeken = [0.5*(W-x1)*y2, 0.5*(W-x3)*(H-y2), 0.5*x3*(H-y4), 0.5*x1*y4]
    return gt('vierhoek', f'Vierhoek ABCD heeft de hoekpunten A({x1}, 0), B({W}, {y2}), C({x3}, {H}) en D(0, {y4}). Lijst de vierhoek in met een rechthoek van {W} bij {H} en bereken de oppervlakte (in hokjes).', opp,
              f'Rechthoek: {W} × {H} = {W*H}. Haal de vier driehoeken in de hoeken eraf: {"; ".join(nl(x) for x in hoeken)}. {W*H} − {nl(sum(hoeken))} = {nl(opp)} hokjes.', tol=0.01, eenheid='hokjes', rtti='T2', fouten=[[W*H, 'Dat is de rechthoek eromheen. Haal de vier driehoeken in de hoeken eraf.']])
def op_omtrek(R):
    if R.random() < 0.5:
        d = R.choice([8, 12, 20, 35, 50])
        return gt('cirkel', f'Een rond tafelblad heeft een diameter van {d} cm. Bereken de omtrek. Rond af op één decimaal.', r(PI*d),
                  f'Omtrek = π × diameter = π × {d} {ca(PI*d, 1)} cm.', tol=0.05, eenheid='cm', rtti='T1', fouten=[[r(PI*d*d/4), 'Dat is de oppervlakte. De omtrek is π × diameter.'], [r(2*PI*d), 'Je rekende met 2 × π × diameter. Dat is twee keer te veel.']])
    s = R.choice([3, 5, 7, 15, 25])
    return gt('cirkel', f'Een cirkel heeft een straal van {s} m. Bereken de omtrek. Rond af op één decimaal.', r(2*PI*s),
              f'Diameter = 2 × {s} = {2*s} m. Omtrek = π × {2*s} {ca(2*PI*s, 1)} m.', tol=0.05, eenheid='m', rtti='T1', fouten=[[r(PI*s), 'Gebruik de diameter: dat is twee keer de straal.']])
def op_cirkelopp(R):
    if R.random() < 0.5:
        s = R.choice([3, 4, 6, 9, 12])
        return gt('cirkel', f'Een cirkel heeft een straal van {s} cm. Bereken de oppervlakte. Rond af op één decimaal.', r(PI*s*s),
                  f'Oppervlakte = π × straal × straal = π × {s} × {s} {ca(PI*s*s, 1)} cm².', tol=0.05, eenheid='cm²', rtti='T1', fouten=[[r(2*PI*s), 'Dat is de omtrek. De oppervlakte is π × r × r.']])
    d = R.choice([10, 14, 20, 30])
    return gt('cirkel', f'Een rond zwembadje heeft een diameter van {d} dm. Bereken de oppervlakte van de bodem. Rond af op één decimaal.', r(PI*d*d/4),
              f'Straal = {d} : 2 = {nl(d/2)} dm. Oppervlakte = π × {nl(d/2)} × {nl(d/2)} {ca(PI*d*d/4, 1)} dm².', tol=0.05, eenheid='dm²', rtti='T2', fouten=[[r(PI*d*d), 'Je rekende met de diameter. Neem eerst de straal: de helft van de diameter.']])
def op_balk(R):
    l, b, h = R.choice([5, 6, 8, 10]), R.choice([3, 4, 5]), R.choice([2, 3, 7])
    o = 2*(l*b + l*h + b*h)
    return gt('hoekig', f'Een doos (balk) is {l} cm lang, {b} cm breed en {h} cm hoog. Hoeveel cm² karton zit er in de doos (zonder overlap)?', o,
              f'Er zijn drie paren gelijke zijvlakken: 2 × ({l}×{b} + {l}×{h} + {b}×{h}) = 2 × ({l*b} + {l*h} + {b*h}) = {o} cm².', tol=0.01, eenheid='cm²', rtti='T1', fouten=[[l*b*h, 'Dat is de inhoud. Voor de oppervlakte tel je de zes zijvlakken op.'], [l*b+l*h+b*h, 'Elk zijvlak komt twee keer voor. Vermenigvuldig met 2.']])
def op_kubus(R):
    z = R.choice([3, 4, 5, 6, 12])
    return gt('hoekig', f'Een kubus heeft ribben van {z} cm. Bereken de oppervlakte.', 6*z*z,
              f'Zes vierkanten van {z} × {z} = {z*z} cm². 6 × {z*z} = {6*z*z} cm².', tol=0.01, eenheid='cm²', rtti='R', fouten=[[z**3, 'Dat is de inhoud.'], [4*z*z, 'Een kubus heeft zes zijvlakken, niet vier.']])
def op_prisma(R):
    a, b, c = R.choice([(3, 4, 5), (6, 8, 10), (5, 12, 13)]); L = R.choice([10, 12, 15, 20])
    o = 2*0.5*a*b + (a+b+c)*L
    return gt('hoekig', f'Een prisma heeft als grondvlak een rechthoekige driehoek met rechthoekszijden {a} cm en {b} cm en een schuine zijde van {c} cm. Het prisma is {L} cm lang. Bereken de oppervlakte.', o,
              f'Twee driehoeken: 2 × 0,5 × {a} × {b} = {nl(a*b)}. Drie rechthoeken: ({a} + {b} + {c}) × {L} = {(a+b+c)*L}. Samen {nl(o)} cm².', tol=0.01, eenheid='cm²', rtti='T2', fouten=[[(a+b+c)*L, 'Vergeet de twee driehoekige grondvlakken niet.']])
def op_piramide(R):
    a, s = R.choice([6, 8, 10, 12]), R.choice([5, 7, 9, 13])
    o = a*a + 4*0.5*a*s
    return gt('hoekig', f'Een piramide heeft een vierkant grondvlak met zijden van {a} cm. Elk zijvlak is een driehoek met een hoogte van {s} cm. Bereken de oppervlakte.', o,
              f'Grondvlak: {a} × {a} = {a*a}. Vier driehoeken: 4 × 0,5 × {a} × {s} = {nl(2*a*s)}. Samen {nl(o)} cm².', tol=0.01, eenheid='cm²', rtti='T2', fouten=[[4*0.5*a*s, 'Tel het grondvlak er ook bij.'], [a*a + 4*a*s, 'Een zijvlak is een driehoek: neem de helft.']])
def op_cilinder(R):
    s, h = R.choice([3, 4, 5, 10]), R.choice([8, 12, 15, 20])
    o = 2*PI*s*s + 2*PI*s*h
    return gt('rond', f'Een blik (cilinder) heeft een straal van {s} cm en een hoogte van {h} cm. Bereken de oppervlakte van het blik. Rond af op één decimaal.', r(o),
              f'Twee cirkels: 2 × π × {s} × {s} {ca(2*PI*s*s, 1)}. Mantel: omtrek × hoogte = 2 × π × {s} × {h} {ca(2*PI*s*h, 1)}. Samen {ca(o, 1)} cm².', tol=0.15, eenheid='cm²', rtti='T2', fouten=[[r(2*PI*s*h), 'Dat is alleen de mantel. Tel de bodem en het deksel erbij.'], [r(PI*s*s*h), 'Dat is de inhoud.']])
def op_bol(R):
    s = R.choice([3, 5, 6, 10, 12])
    return gt('rond', f'Een bal heeft een straal van {s} cm. Bereken de oppervlakte met 4 × π × r × r. Rond af op één decimaal.', r(4*PI*s*s),
              f'4 × π × {s} × {s} {ca(4*PI*s*s, 1)} cm².', tol=0.15, eenheid='cm²', rtti='T1', fouten=[[r(PI*s*s), 'Bij een bol doe je 4 × π × r × r.']])
def op_kegel(R):
    s, a = R.choice([3, 4, 5, 6]), R.choice([8, 10, 13])
    o = PI*s*s + PI*s*a
    return gt('rond', f'Een kegel heeft een grondvlak met straal {s} cm. De schuine zijde (van de punt naar de rand) is {a} cm. De oppervlakte van de mantel is π × r × schuine zijde. Bereken de totale oppervlakte. Rond af op één decimaal.', r(o),
              f'Grondvlak: π × {s} × {s} {ca(PI*s*s, 1)}. Mantel: π × {s} × {a} {ca(PI*s*a, 1)}. Samen {ca(o, 1)} cm².', tol=0.15, eenheid='cm²', rtti='T2', fouten=[[r(PI*s*a), 'Dat is alleen de mantel. Tel het grondvlak erbij.']])
def op_hectare(R):
    l, b = R.choice([250, 400, 180, 320]), R.choice([120, 150, 90, 200])
    return gt('gemengd', f'Een rechthoekig weiland is {l} m lang en {b} m breed. Hoeveel hectare is dat? (1 ha = 10 000 m²)', l*b/10000,
              f'{l} × {b} = {l*b} m². {l*b} : 10 000 = {nl(l*b/10000)} ha.', tol=0.005, eenheid='ha', rtti='T2', fouten=[[l*b/100, 'Een hectare is 10 000 m², niet 100 m².']])
def op_prijs(R):
    l, b, p = R.choice([4, 5, 6]), R.choice([3, 3.5, 4.5]), R.choice([25, 32, 45])
    return gt('gemengd', f'Een vloer is {l} m bij {nl(b)} m. Laminaat kost € {p} per m². Wat kost het laminaat voor de hele vloer?', l*b*p,
              f'Oppervlakte: {l} × {nl(b)} = {nl(l*b)} m². Prijs: {nl(l*b)} × {p} = € {nl(l*b*p)}.', tol=0.005, eenheid='euro', rtti='T1', fouten=[[2*(l+b)*p, 'Je rekende met de omtrek. Laminaat gaat over de oppervlakte.']])
def op_raam(R):
    b, h = R.choice([80, 100, 120]), R.choice([100, 120, 150])
    o = b*h + 0.5*PI*(b/2)**2
    return gt('gemengd', f'Een raam bestaat uit een rechthoek van {b} cm breed en {h} cm hoog, met daarop een halve cirkel. De diameter van de halve cirkel is {b} cm. Bereken de oppervlakte van het raam. Rond af op hele cm².', round(o),
              f'Rechthoek: {b} × {h} = {nl(b*h)}. Halve cirkel: 0,5 × π × {nl(b/2)} × {nl(b/2)} {ca(0.5*PI*(b/2)**2, 1)}. Samen ≈ {nl(round(o))} cm².', tol=1, eenheid='cm²', rtti='I', fouten=[[round(b*h + PI*(b/2)**2), 'Het is een halve cirkel: neem de helft.']])

OPP = dict(
    bid='oppervlakte', titel='Oppervlakte', pad='../wiskunde/oppervlaktelab.html', naam='Oppervlakte', oefen='?tab=oefen',
    jaren=[1, 2, 3], niveaus=['vmbo-gt', 'havo'], doelgroep='onderbouw',
    oms='Oppervlakte van rechthoek, driehoek, parallellogram, trapezium, ruit, vlieger, cirkel en vierhoeken in een rooster, en van balk, kubus, prisma, piramide, cilinder, kegel en bol.',
    lds=[('rechthoek', 'Je kunt de oppervlakte van een rechthoek berekenen, ook als je eerst de eenheden gelijk moet maken.'),
         ('driehoek', 'Je kunt de oppervlakte van een driehoek berekenen met de hoogte die bij de zijde hoort, ook als die buiten de driehoek ligt.'),
         ('parallel', 'Je kunt de oppervlakte van een parallellogram en een trapezium berekenen.'),
         ('ruit', 'Je kunt de oppervlakte van een ruit en een vlieger berekenen met de diagonalen.'),
         ('vierhoek', 'Je kunt de oppervlakte van een vierhoek berekenen door hem te verdelen of in te lijsten.'),
         ('cirkel', 'Je kunt de omtrek en de oppervlakte van een cirkel berekenen.'),
         ('hoekig', 'Je kunt de oppervlakte van een balk, kubus, prisma en piramide berekenen door alle zijvlakken op te tellen.'),
         ('rond', 'Je kunt de oppervlakte van een cilinder, kegel en bol berekenen.'),
         ('gemengd', 'Je kunt zelf de goede aanpak kiezen, en rekenen met hectare en prijzen.')],
    fams=[op_rechthoek, op_rechthoek_zijde, op_driehoek, op_stomp, op_par, op_trap, op_ruit, op_vlieger, op_verdeel, op_inlijst, op_omtrek, op_cirkelopp,
          op_balk, op_kubus, op_prisma, op_piramide, op_cilinder, op_bol, op_kegel, op_hectare, op_prijs, op_raam])

# =============================== IMAGINAIRE GETALLEN ===============================
# Bij het lab Imaginaire getallen: vermenigvuldigen is rekken en draaien, i is een kwartslag.
SUPC = '⁰¹²³⁴⁵⁶⁷⁸⁹'
def ig_sup(n): return ''.join(SUPC[int(c)] for c in str(n))
def ig_cz(a, b):
    """Complex getal als tekst: 3 + 2i, −2 − i, i, 0."""
    im = lambda k: ('' if abs(k) == 1 else nl(abs(k))) + 'i'
    if b == 0: return nl(a)
    if a == 0: return ('−' if b < 0 else '') + im(b)
    return f'{nl(a)} {"−" if b < 0 else "+"} {im(b)}'
def ig_haak(a, b): return f'({ig_cz(a, b)})' if (a and b) or a < 0 or b < 0 else ig_cz(a, b)
def ig_term(k, s): return ('−' if k < 0 else '') + ('' if abs(k) == 1 else nl(abs(k))) + s
def ig_som(*termen):
    """Termen optellen met nette tekens: 8, −4i wordt 8 − 4i."""
    t = termen[0]
    for u in termen[1:]: t += f' − {u[1:]}' if u.startswith('−') else f' + {u}'
    return t
def ig_mc(R, ld, q, goed, fout, uitleg, rtti='T1'):
    opts = [goed] + fout; R.shuffle(opts)
    return mc(ld, q, opts, opts.index(goed), uitleg, rtti)
def ig_doet(a, b):
    r = math.hypot(a, b); g = round(math.degrees(math.atan2(b, a)))
    rek = '' if abs(r - 1) < 1e-9 else f'{"rekken" if r > 1 else "krimpen"} met factor {nl(r, 2)}'
    if g == 0: return (rek[0].upper() + rek[1:]) if rek else 'Niets: alles blijft staan'
    draai = 'een halve slag' if abs(g) == 180 else f'een kwartslag {"linksom" if g > 0 else "rechtsom"}' if abs(g) == 90 else f'{abs(g)}° {"linksom" if g > 0 else "rechtsom"} draaien'
    draai = draai[0].upper() + draai[1:]
    return f'{draai} en {rek}' if rek else draai
def ig_rek(R):
    w = R.choice([2, 3, -1, -2, -3]); a = R.choice([x for x in (-4, -3, -2, -1, 2, 3, 4) if abs(x * w) <= 12])
    return gt('rek', f'Je vermenigvuldigt de hele getallenlijn met {nl(w)}. Waar komt {nl(a)} terecht?', a * w,
              f'{nl(a)} × {nl(w)} = {nl(a*w)}.' + (' Keer een negatief getal draait de lijn een halve slag.' if w < 0 else ' De lijn rekt uit.'), tol=0.005, rtti='T1', fouten=[[-a*w, 'Let op het teken: keer een negatief getal draait de lijn een halve slag.' if w < 0 else 'Let op het teken: keer een positief getal blijft elk punt aan dezelfde kant van 0.']])
def ig_rek_mc(R):
    w = R.choice([2, 3, 4, 0.5, -1, -2, -3])
    goed = ig_doet(w, 0)
    fout = [ig_doet(-w, 0), 'Een kwartslag linksom' + ('' if abs(w) == 1 else f' en {"rekken" if abs(w) > 1 else "krimpen"} met factor {nl(abs(w))}')]
    return ig_mc(R, 'rek', f'Wat doet vermenigvuldigen met {nl(w)} met de getallenlijn?', goed, fout,
                 'Een positief getal rekt of krimpt. Een negatief getal draait ook een halve slag om 0.', 'R')
def ig_kwart(R):
    k = R.choice([-4, -3, -2, -1, 1, 2, 3, 4]); reel = R.random() < 0.5
    a, b = (k, 0) if reel else (0, k)
    ia, ib = -b, a
    return ig_mc(R, 'kwart', f'Waar komt {ig_cz(a, b)} terecht als je vermenigvuldigt met i?', ig_cz(ia, ib), [ig_cz(-ia, -ib), ig_cz(-a, -b)],
                 f'Keer i is een kwartslag linksom. {ig_haak(a, b)} · i = {ig_cz(ia, ib)}.', 'T1')
def ig_ii(R):
    k = R.choice([2, 3, 4, 5, 6, 7, -2, -3, -5])
    return gt('kwart', f'Bereken i · i · {ig_haak(k, 0)}.', -k, f'i · i = −1 (twee kwartslagen). −1 · {ig_haak(k, 0)} = {nl(-k)}.', tol=0.005, rtti='T1', fouten=[[k, 'i · i is −1, niet 1.']])
def ig_macht(R):
    n = R.randint(3, 30)
    return mc('macht', f'Hoeveel is i{ig_sup(n)}?', ['1', 'i', '−1', '−i'], n % 4,
              f'{n} = {n//4} × 4 + {n%4}. Vier kwartslagen is een heel rondje. Dus i{ig_sup(n)} = i{ig_sup(n%4)} = {["1","i","−1","−i"][n%4]}.', 'T1')
def ig_macht_som(R):
    p, q = R.sample([2, 4, 6, 8, 10, 12, 14], 2)
    w = (1 if p % 4 == 0 else -1) + (1 if q % 4 == 0 else -1)
    return gt('macht', f'Bereken i{ig_sup(p)} + i{ig_sup(q)}.', w, f'i{ig_sup(p)} = {nl(1 if p%4==0 else -1)} en i{ig_sup(q)} = {nl(1 if q%4==0 else -1)}. Samen {nl(w)}.', tol=0.005, rtti='T2')
def ig_vlak(R):
    a = R.choice([-4, -3, -2, -1, 1, 2, 3, 4]); b = R.choice([x for x in (-4, -3, -2, -1, 1, 2, 3, 4) if abs(x) != abs(a)])
    zin = f'{nl(abs(a))} naar {"links" if a < 0 else "rechts"} en {nl(abs(b))} naar {"beneden" if b < 0 else "boven"}'
    return ig_mc(R, 'vlak', f'Een punt ligt {zin} vanaf 0. Welk getal is dat?', ig_cz(a, b), [ig_cz(b, a), ig_cz(a, -b)],
                 f'Opzij is het reële deel ({nl(a)}), omhoog of omlaag het imaginaire deel ({nl(b)}).', 'R')
def ig_imdeel(R):
    a = R.choice([-5, -3, -2, 2, 3, 4, 6]); b = R.choice([x for x in (-4, -3, -2, 2, 3, 5) if x != a])
    return gt('vlak', f'Wat is het imaginaire deel van {ig_cz(a, b)}?', b, f'Het imaginaire deel is het getal voor i: {nl(b)}.', tol=0.005, rtti='R', fouten=[[a, 'Dat is het reële deel. Het imaginaire deel staat voor i.']])
def ig_keeri(R):
    a = R.choice([-3, -2, -1, 1, 2, 3, 4]); b = R.choice([x for x in (-3, -2, -1, 1, 2, 3, 4) if abs(x) != abs(a)])
    return ig_mc(R, 'keeri', f'Bereken i · {ig_haak(a, b)}.', ig_cz(-b, a), [ig_cz(b, -a), ig_cz(b, a), ig_cz(-a, -b)],
                 f'i · {ig_haak(a, b)} = {ig_som(ig_term(a, 'i'), ig_term(b, 'i²'))}. Omdat i² = −1 is dat {ig_cz(-b, a)}.', 'T1')
def ig_keeri_re(R):
    a = R.choice([-3, -2, 1, 2, 3, 5]); b = R.choice([x for x in (-4, -3, -2, 2, 3, 4) if abs(x) != abs(a)])
    return gt('keeri', f'Bereken i · {ig_haak(a, b)}. Wat is het reële deel van de uitkomst?', -b,
              f'i · {ig_haak(a, b)} = {ig_cz(-b, a)}. Het reële deel is {nl(-b)}.', tol=0.005, rtti='T1', fouten=[[b, 'Vergeet niet dat i² = −1.'], [a, 'Dat is het imaginaire deel van de uitkomst.']])
def ig_draai_mc(R):
    a, b = R.choice([(1, 1), (1, -1), (-1, 1), (0, 2), (0, -1), (-2, 0)])
    goed = ig_doet(a, b)
    kand = [ig_doet(*w) for w in [(1, 1), (1, -1), (-1, 1), (0, 1), (0, -1), (0, 2), (2, 0), (-1, 0), (-2, 0), (1, 0.5)]]
    fout = [t for t in dict.fromkeys(kand) if t != goed]
    fout = R.sample(fout, 3)
    return ig_mc(R, 'eenplusi', f'Wat doet vermenigvuldigen met {ig_cz(a, b)} met de punten van het vlak?', goed, fout,
                 f'Het punt {ig_cz(a, b)} ligt op afstand {nl(math.hypot(a, b), 2)} van 0, onder een hoek van {nl(round(math.degrees(math.atan2(b, a))))}°. Zo ver draait en rekt het.', 'T2')
def ig_eenplusi(R):
    a, b = R.choice([(1, 1), (2, 1), (1, 2), (3, 1), (2, -1), (-1, 2), (3, 2), (1, -3)])
    re, im = a - b, a + b
    deel = R.choice(['re', 'im'])
    return gt('eenplusi', f'Bereken (1 + i) · {ig_haak(a, b)}. Wat is het {"reële" if deel == "re" else "imaginaire"} deel van de uitkomst?', re if deel == 're' else im,
              f'(1 + i) · {ig_haak(a, b)} = {ig_haak(a, b)} + i · {ig_haak(a, b)} = {ig_haak(a, b)} + {ig_haak(-b, a)} = {ig_cz(re, im)}.', tol=0.005, rtti='T2',
              fouten=[[im if deel == 're' else re, 'Dat is het andere deel van de uitkomst.'], [a + b if deel == 're' else a - b, 'Let op: i² = −1.']])

IMAG = dict(
    bid='imaginaire-getallen', titel='Imaginaire getallen', pad='../wiskunde/imaginaire-getallen.html', naam='Imaginaire getallen', oefen='?tab=oefen',
    jaren=[3, 4, 5, 6], niveaus=['vmbo-gt', 'havo', 'vwo'], doelgroep='instap complexe getallen',
    oms='Vermenigvuldigen als rekken en draaien, i als kwartslag en i² = −1, machten van i, punten a + bi in het vlak, keer i en keer 1 + i.',
    lds=[('rek', 'Je kunt vermenigvuldigen met een positief getal zien als rekken of krimpen vanuit 0, en keer −1 als een halve slag om 0.'),
         ('kwart', 'Je weet dat vermenigvuldigen met i een kwartslag linksom is, en dat i² = −1.'),
         ('macht', 'Je kunt machten van i uitrekenen met kwartslagen.'),
         ('vlak', 'Je kunt een complex getal a + bi als punt in het vlak zetten en aflezen.'),
         ('keeri', 'Je kunt een complex getal met i vermenigvuldigen, in het beeld en met i² = −1.'),
         ('eenplusi', 'Je weet dat keer (1 + i) 45° draait en rekt met factor √2 ≈ 1,41, en je kunt ermee rekenen.')],
    fams=[ig_rek, ig_rek_mc, ig_kwart, ig_ii, ig_macht, ig_macht_som, ig_vlak, ig_imdeel, ig_keeri, ig_keeri_re, ig_draai_mc, ig_eenplusi])

# =============================== REKENEN MET COMPLEXE GETALLEN ===============================
def cg_nz(R, lo=-4, hi=4): return R.choice([k for k in range(lo, hi + 1) if k])
def cg_optel(R):
    a, b, c, d = (cg_nz(R) for _ in range(4)); plus = R.random() < 0.6; op = '+' if plus else '−'
    re, im = (a + c, b + d) if plus else (a - c, b - d); deel = R.choice(['reële', 'imaginaire'])
    return gt('optel', f'Bereken {ig_haak(a, b)} {op} {ig_haak(c, d)}. Wat is het {deel} deel van de uitkomst?', re if deel == 'reële' else im,
              f'{ig_haak(a, b)} {op} {ig_haak(c, d)} = {ig_cz(re, im)}.', tol=0.005, rtti='T1',
              fouten=[[(b + d) if deel == 'imaginaire' and not plus else (a + c), 'Je moet aftrekken, niet optellen. Let op: min een negatief getal wordt plus.']] if not plus else None)
def cg_maal(R):
    a, b, c, d = (cg_nz(R, -3, 3) for _ in range(4)); re, im = a*c - b*d, a*d + b*c
    return ig_mc(R, 'maal', f'Bereken {ig_haak(a, b)} · {ig_haak(c, d)}.', ig_cz(re, im), [ig_cz(a*c + b*d, im), ig_cz(a*c, b*d), ig_cz(re, a*d - b*c)],
                 f'Uitwerken: {ig_som(nl(a*c), ig_term(a*d, 'i'), ig_term(b*c, 'i'), ig_term(b*d, 'i²'))}. Met i² = −1 wordt dat {ig_cz(re, im)}.', 'T1')
def cg_maal_re(R):
    a, b, c, d = (cg_nz(R, -4, 4) for _ in range(4)); re = a*c - b*d
    return gt('maal', f'Bereken {ig_haak(a, b)} · {ig_haak(c, d)}. Wat is het reële deel van de uitkomst?', re,
              f'Het reële deel komt van {ig_som(f'{nl(a)} · {ig_haak(c, 0)}', f'{ig_term(b, "i")} · {ig_haak(0, d)}')} = {ig_som(nl(a*c), ig_term(b*d, 'i²'))} = {nl(re)}.', tol=0.005, rtti='T1', fouten=[[a*c + b*d, 'Gebruik i² = −1.']])
def cg_conj(R):
    a, b = cg_nz(R), cg_nz(R)
    return ig_mc(R, 'conj', f'Wat is de geconjugeerde van {ig_cz(a, b)}?', ig_cz(a, -b), [ig_cz(-a, b), ig_cz(-a, -b), ig_cz(b, a)] if abs(a) != abs(b) else [ig_cz(-a, b), ig_cz(-a, -b)],
                 'Bij de geconjugeerde blijft het reële deel gelijk en draait het teken van het imaginaire deel om.', 'R')
def cg_zz(R):
    a, b = cg_nz(R, -6, 6), cg_nz(R, -6, 6)
    return gt('conj', f'z = {ig_cz(a, b)}. Bereken z · z̄.', a*a + b*b, f'z · z̄ = {ig_haak(a, 0)}² + {ig_haak(b, 0)}² = {nl(a*a + b*b)}.', tol=0.005, rtti='T1', fouten=[[a*a - b*b, 'Gebruik i² = −1: het wordt a² + b².']])
def cg_mod(R):
    x, y = R.choice([(3, 4), (6, 8), (5, 12), (8, 15), (1, 2), (2, 3), (1, 4), (3, 5), (2, 5)])
    if R.random() < 0.5: x, y = y, x
    a, b = x * R.choice([1, -1]), y * R.choice([1, -1]); m = math.hypot(a, b); heel = abs(m - round(m)) < 1e-9
    return gt('mod', f'Bereken |{ig_cz(a, b)}|.' + ('' if heel else ' Rond af op twee decimalen.'), round(m, 2) if not heel else round(m),
              f'|{ig_cz(a, b)}| = √({ig_haak(a, 0)}² + {ig_haak(b, 0)}²) = √{nl(a*a + b*b)}' + (f' = {nl(round(m))}.' if heel else f' ≈ {nd(m, 2)}.'), tol=0.006, rtti='T1', fouten=[[abs(a) + abs(b), 'Gebruik Pythagoras: kwadrateren, optellen en de wortel nemen.']])
def cg_arg(R):
    a, b = cg_nz(R), cg_nz(R); g = math.degrees(math.atan2(b, a)); ruw = math.degrees(math.atan(b / a))
    return gt('arg', f'Bereken arg({ig_cz(a, b)}) in graden, tussen −180° en 180°. Rond af op één decimaal.', round(g, 1),
              f'tan⁻¹({nl(b)} / {ig_haak(a, 0)}) {ca(ruw, 1)}°' + (f'. Het punt ligt links van de imaginaire as, dus {"+" if b > 0 else "−"} 180°: {nl(g) if abs(g - r(g)) < 1e-9 else nd(g, 1)}°.' if a < 0 else '.'), tol=0.06, eenheid='°', rtti='T2',
              fouten=[[round(ruw, 1), 'Kijk naar het kwadrant: links van de imaginaire as moet er 180° bij of af.']] if a < 0 else None)
def cg_deel(R):
    e, f = cg_nz(R, -3, 3), R.randint(-3, 3); c, d = cg_nz(R, -2, 2), cg_nz(R, -2, 2)
    zr, zi = e*c - f*d, e*d + f*c
    return ig_mc(R, 'deel', f'Bereken {ig_haak(zr, zi)} : {ig_haak(c, d)}.', ig_cz(e, f), [ig_cz(-e, f), ig_cz(e, -f), ig_cz(zr*c + zi*d, zi*c - zr*d)] if f else [ig_cz(-e, 0), ig_cz(0, e), ig_cz(zr*c + zi*d, zi*c - zr*d)],
                 f'Vermenigvuldig teller en noemer met {ig_haak(c, -d)}. De noemer wordt {nl(c*c + d*d)}. Uitkomst: {ig_cz(e, f)}. Controle: {ig_haak(e, f)} · {ig_haak(c, d)} = {ig_cz(zr, zi)}.', 'T2')
def cg_pool(R):
    r1, r2 = R.choice([2, 3, 1.5, 4]), R.choice([2, 2.5, 3, 0.5]); g1, g2 = R.choice([20, 30, 45, 60, 100]), R.choice([15, 30, 40, 50, 70])
    if R.random() < 0.5:
        return gt('pool', f'|z| = {nl(r1)} en arg(z) = {g1}°. |w| = {nl(r2)} en arg(w) = {g2}°. Bereken |z · w|.', r1*r2, f'Moduli vermenigvuldigen: {nl(r1)} × {nl(r2)} = {nl(r1*r2)}.', tol=0.005, rtti='T1', fouten=[[r1 + r2, 'De moduli vermenigvuldig je, niet optellen.']])
    return gt('pool', f'|z| = {nl(r1)} en arg(z) = {g1}°. |w| = {nl(r2)} en arg(w) = {g2}°. Bereken arg(z · w).', g1 + g2, f'Argumenten optellen: {g1}° + {g2}° = {g1 + g2}°.', tol=0.05, eenheid='°', rtti='T1', fouten=[[g1 * g2, 'De argumenten tel je op.']])

CREK = dict(
    bid='complexe-getallen', titel='Rekenen met complexe getallen', pad='../wiskunde/complexe-getallen.html', naam='Rekenen met complexe getallen', oefen='?tab=oefen',
    jaren=[4, 5, 6], niveaus=['vwo'], doelgroep='vwo wiskunde D',
    oms='Optellen, vermenigvuldigen en delen van complexe getallen, geconjugeerde, modulus en argument, en vermenigvuldigen in het vlak.',
    lds=[('optel', 'Je kunt complexe getallen optellen en aftrekken, en dat in het vlak zien als verschuiven.'),
         ('maal', 'Je kunt complexe getallen vermenigvuldigen met i² = −1.'),
         ('conj', 'Je kunt de geconjugeerde bepalen en z · z̄ berekenen.'),
         ('mod', 'Je kunt de modulus berekenen.'),
         ('arg', 'Je kunt het argument berekenen, ook links van de imaginaire as.'),
         ('deel', 'Je kunt delen door een complex getal.'),
         ('pool', 'Je weet dat vermenigvuldigen de moduli vermenigvuldigt en de argumenten optelt.')],
    fams=[cg_optel, cg_maal, cg_maal_re, cg_conj, cg_zz, cg_mod, cg_arg, cg_deel, cg_pool])

# =============================== POOLVORM EN EULER ===============================
def pe_pi(g):
    """Hoek als veelvoud van π (stappen van 15°), anders in graden."""
    if g == 0: return '0'
    if g % 15: return f'{nl(g)}°'
    t = g // 15; k = math.gcd(abs(t), 12); a, n = t // k, 12 // k
    return f'{"−" if a < 0 else ""}{"" if abs(a) == 1 else abs(a)}π{"" if n == 1 else "/" + str(n)}'
def pe_pool(r, g): return f'{"" if r == 1 else nl(r) + " · "}e^({"−" if g < 0 else ""}i·{pe_pi(abs(g))})'
def pe_norm(g):
    h = g % 360
    return h - 360 if h > 180 else h
def pe_r(R):
    a, b = R.choice([(3, 4), (-3, 4), (5, -12), (-6, -8), (1, 1), (-2, 2), (2, -3), (-1, 3)])
    m = math.hypot(a, b); heel = abs(m - round(m)) < 1e-9
    return gt('pool', f'Schrijf {ig_cz(a, b)} als r · e^(iφ). Bereken r' + ('.' if heel else ' op twee decimalen.'), round(m) if heel else round(m, 2), f'r = √({ig_haak(a, 0)}² + {ig_haak(b, 0)}²) {ca(m, 2)}.', tol=0.006, rtti='T1', fouten=[[abs(a) + abs(b), 'Gebruik Pythagoras.']])
def pe_phi(R):
    a, b = R.choice([(1, 1), (-1, 1), (-2, -2), (3, -3), (1, 2), (-3, 1), (-2, -5), (4, -1)])
    g = math.degrees(math.atan2(b, a)); ruw = math.degrees(math.atan(b / a))
    return gt('pool', f'Schrijf {ig_cz(a, b)} als r · e^(iφ). Bereken φ in graden, tussen −180° en 180°, op één decimaal.', round(g, 1), f'φ = arg({ig_cz(a, b)}) {ca(g, 1)}°.', tol=0.06, eenheid='°', rtti='T2',
              fouten=[[round(ruw, 1), 'Links van de imaginaire as moet er 180° bij of af.']] if a < 0 else None)
def pe_a(R):
    r, g = R.choice([2, 3, 4]), R.choice([30, 60, 120, 135, 150, -30, -60, -135])
    deel = R.choice(['reële', 'imaginaire']); w = r * (math.cos(math.radians(g)) if deel == 'reële' else math.sin(math.radians(g)))
    return gt('pool', f'Schrijf {pe_pool(r, g)} als a + bi. Wat is het {deel} deel? Rond af op twee decimalen.', round(w, 2), f'{"a = r · cos φ" if deel == "reële" else "b = r · sin φ"} = {nl(r)} · {"cos" if deel == "reële" else "sin"} {nl(g)}° {ca(w, 2)}.', tol=0.006, rtti='T1')
def pe_euler(R):
    k = R.choice([1, 2, 3, 4, 5, 6, -1, -2])
    return mc('euler', f'Hoeveel is e^({"−" if k < 0 else ""}i·{pe_pi(abs(k) * 90)})?', ['1', 'i', '−1', '−i'], (k % 4),
              f'e^(iφ) = cos φ + i · sin φ. {pe_pi(k * 90)} is {nl(k * 90)}°: {["1", "i", "−1", "−i"][k % 4]}.', 'T1')
def pe_euler_cos(R):
    g = R.choice([30, 45, 60, 120, 135, 150, 210, 300])
    return gt('euler', f'e^(i·{pe_pi(g)}) = a + bi. Bereken a op twee decimalen.', round(math.cos(math.radians(g)), 2), f'a = cos {pe_pi(g)} = cos {g}° {ca(math.cos(math.radians(g)), 2)}.', tol=0.006, rtti='T1',
              fouten=[[round(math.sin(math.radians(g)), 2), 'Dat is sin φ, het imaginaire deel.']])
def pe_maal(R):
    r1, r2, g1, g2 = R.choice([2, 3, 4, 6]), R.choice([2, 3, 0.5]), R.choice([30, 45, 60, 120]), R.choice([15, 30, 45, 90])
    maal = R.random() < 0.5; som = f'({pe_pool(r1, g1)}) {"·" if maal else ":"} ({pe_pool(r2, g2)})'
    if R.random() < 0.5:
        m = r1 * r2 if maal else r1 / r2; heel = abs(m - r(m, 2)) < 1e-9
        return gt('maal', f'Bereken de modulus van {som}.' + ('' if heel else ' Rond af op twee decimalen.'), r(m, 2), f'Moduli {"vermenigvuldigen" if maal else "delen"}: {nl(r1)} {"×" if maal else ":"} {nl(r2)} {ca(m, 2)}.', tol=0.006, rtti='T1',
                  fouten=[[r1 + r2 if maal else r1 * r2, 'Vermenigvuldigen: moduli keer. Delen: moduli delen.']])
    g = g1 + g2 if maal else g1 - g2
    return gt('maal', f'Bereken het argument (in graden) van {som}.', g, f'Argumenten {"optellen" if maal else "aftrekken"}: {g1}° {"+" if maal else "−"} {g2}° = {nl(g)}°.', tol=0.05, eenheid='°', rtti='T1',
              fouten=[[g1 - g2 if maal else g1 + g2, 'Vermenigvuldigen: argumenten optellen. Delen: aftrekken.']])
def pe_macht(R):
    n = R.randint(3, 10)
    return gt('macht', f'Bereken de modulus van (1 + i){ig_sup(n)}. Rond af op twee decimalen.', round(2 ** (n / 2), 2), f'|1 + i| = √2, dus de modulus is (√2){ig_sup(n)} {ca(2 ** (n / 2), 2)}.', tol=0.006, rtti='T1', fouten=[[round(n * math.sqrt(2), 2), 'Neem de modulus tot de macht, niet keer n.']])
def pe_macht_arg(R):
    r, g, n = R.choice([2, 1, 3]), R.choice([30, 40, 45, 50, 60, 75]), R.randint(3, 9)
    return gt('macht', f'Bereken het argument van ({pe_pool(r, g)}){ig_sup(n)} in graden. Kies φ zo dat −180° < φ ≤ 180°.', pe_norm(n * g), f'De Moivre: {n} × {g}° = {n * g}°.' + ('' if pe_norm(n * g) == n * g else f' Tussen −180° en 180° is dat {nl(pe_norm(n * g))}°.'), tol=0.05, eenheid='°', rtti='T2')
def pe_wortel(R):
    n, ri, g = R.choice([2, 3, 4, 5]), R.choice([2, 3]), R.choice([0, 60, 90, 180])
    return gt('wortel', f'Los op: z{ig_sup(n)} = {pe_pool(ri ** n, g)}. Wat is de modulus van de oplossingen?', ri, f'De modulus is de {n}e-machtswortel van {nl(ri ** n)}: {nl(ri)}.', tol=0.006, rtti='T1', fouten=[[ri ** n / n, f'Neem de {n}e-machtswortel, niet delen door {n}.']])
def pe_wortel_hoek(R):
    n = R.choice([3, 4, 5, 6, 8, 10]); w = R.choice(['1', '−1', 'i', '8', '16i'])
    return gt('wortel', f'De oplossingen van z{ig_sup(n)} = {w} liggen op een cirkel. Hoeveel graden liggen twee buren uit elkaar?', 360 / n, f'Er zijn {n} oplossingen, gelijk verdeeld over 360°: 360° : {n} {ca(360 / n, 1)}°.', tol=0.06, eenheid='°', rtti='T1', fouten=[[n, f'Deel 360° door {n}.']])
POOL = dict(
    bid='poolvorm-euler', titel='Poolvorm en Euler', pad='../wiskunde/poolvorm-euler.html', naam='Poolvorm en Euler', oefen='?tab=oefen',
    jaren=[5, 6], niveaus=['vwo'], doelgroep='vwo wiskunde D en hoger onderwijs',
    oms='Poolvorm r · e^(iφ), de formule van Euler, vermenigvuldigen en delen in poolvorm, De Moivre en n-de-machtswortels.',
    lds=[('pool', 'Je kunt een complex getal omzetten naar poolvorm r · e^(iφ) en terug naar a + bi.'),
         ('euler', 'Je kent de formule van Euler, e^(iφ) = cos φ + i · sin φ, en je weet dat e^(iπ) = −1.'),
         ('maal', 'Je kunt in poolvorm vermenigvuldigen en delen.'),
         ('macht', 'Je kunt machten berekenen met De Moivre.'),
         ('wortel', 'Je kunt de n oplossingen van zⁿ = w vinden.')],
    fams=[pe_r, pe_phi, pe_a, pe_euler, pe_euler_cos, pe_maal, pe_macht, pe_macht_arg, pe_wortel, pe_wortel_hoek])

# =============================== VERGELIJKINGEN MET COMPLEXE OPLOSSINGEN ===============================
def cv_kv(a, b, c, x='z'):
    t = lambda k, s, e: '' if not k else (('−' if k < 0 else '') if e else (' − ' if k < 0 else ' + ')) + ('' if abs(k) == 1 and s else nl(abs(k))) + s
    return t(a, x + '²', True) + t(b, x, False) + t(c, '', False) + ' = 0'
def cv_paar(R, metA=False):
    p, q = R.randint(-3, 3), R.choice([1, 2, 3]); a = R.choice([2, -1, 3]) if metA else 1
    return p, q, a, -2 * p * a, (p * p + q * q) * a
def cv_neg(R):
    k = R.choice([4, 9, 16, 25, 36, 49, 64, 81, 100, 121])
    return gt('neg', f'Los op: z² = −{k}. Geef het getal voor i bij de oplossing met de plus.', math.isqrt(k), f'(±{math.isqrt(k)}i)² = {k} · i² = −{k}. Dus z = ±{math.isqrt(k)}i.', tol=0.005, rtti='R', fouten=[[k, 'Neem nog de wortel.']])
def cv_disc(R):
    p, q, a, b, c = cv_paar(R, R.random() < 0.3)
    return gt('disc', f'Bereken de discriminant van {cv_kv(a, b, c)}.', b * b - 4 * a * c, f'D = b² − 4ac = {nl(b * b)} − {nl(4 * a * c)} = {nl(b * b - 4 * a * c)}.', tol=0.005, rtti='T1', fouten=[[b * b + 4 * a * c, 'Het is min 4ac.']])
def cv_disc_mc(R):
    soort = R.choice(['neg', 'pos', 'nul'])
    if soort == 'neg': p, q, a, b, c = cv_paar(R)
    elif soort == 'nul': p = R.choice([-3, -2, -1, 1, 2, 3]); b, c = -2 * p, p * p
    else: x1 = R.randint(-4, 3); x2 = x1 + R.randint(1, 4); b, c = -(x1 + x2), x1 * x2
    D = b * b - 4 * c; opts = ['twee reële oplossingen', 'één reële oplossing', 'geen reële oplossingen, wel twee complexe']
    return mc('disc', f'Wat voor oplossingen heeft {cv_kv(1, b, c)}?', opts, 0 if D > 0 else 1 if D == 0 else 2, f'D = {nl(D)}. {"Positief" if D > 0 else "Nul" if D == 0 else "Negatief"}: {opts[0 if D > 0 else 1 if D == 0 else 2]}.', 'T1')
def cv_abc(R):
    p, q, a, b, c = cv_paar(R, R.random() < 0.35); deel = R.choice(['re', 'im'])
    return gt('abc', f'Los op: {cv_kv(a, b, c)}. Geef ' + ('het reële deel van de oplossingen.' if deel == 're' else 'het imaginaire deel van de oplossing met de plus.'), p if deel == 're' else q,
              f'D = {nl(b * b - 4 * a * c)}, √D = {nl(math.sqrt(4 * a * a * q * q))}i. z = ({nl(-b)} ± {nl(math.sqrt(4 * a * a * q * q))}i) / {nl(2 * a)} = {ig_cz(p, q)} of {ig_cz(p, -q)}.', tol=0.005, rtti='T2',
              fouten=[[-p, 'Let op het teken: het reële deel is −b / 2a.']] if deel == 're' and p else ([[2 * abs(a) * q, 'Deel het imaginaire deel ook door 2a.']] if deel == 'im' and abs(a) != 0.5 else None))
def cv_afsplits(R):
    p, q, a, b, c = cv_paar(R)
    h = 'z²' if p == 0 else f'(z {"−" if p > 0 else "+"} {nl(abs(p))})²'
    return gt('afsplits', f'Schrijf {cv_kv(1, b, c)} als {h} = getal. Welk getal?', -q * q, (f'{h} = z² {"−" if p > 0 else "+"} {nl(abs(2 * p))}z + {nl(p * p)}, dus {h} = {nl(p * p)} − {nl(c)} = {nl(-q * q)}.' if p else f'Er is geen term met z. Dus z² = −{nl(c)}.'), tol=0.005, rtti='T1', fouten=[[q * q, 'Het is p² − c, en dat is hier negatief.']])
def cv_paar_mc(R):
    p, q, a, b, c = cv_paar(R)
    return ig_mc(R, 'paar', f'{cv_kv(1, b, c)} heeft de oplossing {ig_cz(p, q)}. Wat is de andere oplossing?', ig_cz(p, -q), [ig_cz(-p, q) if p else ig_cz(q, 0), ig_cz(-p, -q) if p else ig_cz(-q, 0)],
                 'Bij reële coëfficiënten is de andere oplossing de geconjugeerde.', 'R')
def cv_opstel(R):
    p, q = R.choice([-3, -2, -1, 1, 2, 3]), R.choice([1, 2, 3, 4])
    return gt('paar', f'z² + bz + c = 0 heeft de oplossingen {ig_cz(p, q)} en {ig_cz(p, -q)}. Bereken c.', p * p + q * q, f'c = z₁ · z₂ = {ig_haak(p, 0)}² + {nl(q)}² = {nl(p * p + q * q)}.', tol=0.005, rtti='T2', fouten=[[p * p - q * q, 'Gebruik i² = −1: het wordt p² + q².'], [-2 * p, 'Dat is b.']])
def cv_grafiek(R):
    p, q = R.choice([-3, -2, -1, 1, 2, 3]), R.choice([2, 3, 4])
    return gt('grafiek', f'De parabool y = x² + bx + c heeft top ({nl(p)}, {nl(q * q)}). Wat is het imaginaire deel van de oplossing met de plus van x² + bx + c = 0?', q, f'Het reële deel is de x van de top. Het imaginaire deel is de wortel van de y van de top: {nl(p)} ± √{nl(q * q)} · i = {ig_cz(p, q)} en {ig_cz(p, -q)}.', tol=0.005, rtti='I', fouten=[[q * q, 'Neem de wortel van de y van de top.'], [p, 'Dat is het reële deel.']])
CVGL = dict(
    bid='complexe-vergelijkingen', titel='Vergelijkingen met complexe oplossingen', pad='../wiskunde/complexe-vergelijkingen.html', naam='Vergelijkingen met complexe oplossingen', oefen='?tab=oefen',
    jaren=[4, 5, 6], niveaus=['vwo'], doelgroep='vwo wiskunde D en hoger onderwijs',
    oms='z² = −k, discriminant, abc-formule en kwadraat afsplitsen met complexe uitkomsten, geconjugeerde paren en de koppeling met de parabool.',
    lds=[('neg', 'Je kunt z² = −k oplossen met i.'),
         ('disc', 'Je kunt met de discriminant bepalen of de oplossingen reëel of complex zijn.'),
         ('abc', 'Je kunt de abc-formule gebruiken als D negatief is.'),
         ('afsplits', 'Je kunt kwadraat afsplitsen met een complexe uitkomst.'),
         ('paar', 'Je weet dat complexe oplossingen in geconjugeerde paren komen en je kunt de vergelijking opstellen.'),
         ('grafiek', 'Je kunt de oplossingen koppelen aan de top van de parabool.')],
    fams=[cv_neg, cv_disc, cv_disc_mc, cv_abc, cv_afsplits, cv_paar_mc, cv_opstel, cv_grafiek])

EXTRA = [STAT, PROC, KANS, KWAD, RUIM, EENH, OPP, IMAG, CREK, POOL, CVGL]
