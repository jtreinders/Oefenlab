"""Toetsbank Grafen en netwerken: families zoals in extra_banken.py. De hoofdbank neemt BANK op in EXTRA.
Los controleren: python3 bronnen/toetslab/wiskunde/bank_grafen_netwerken.py"""
import math
from itertools import combinations, product
from banken import mc, gt, jo

SUB = str.maketrans('0123456789', '₀₁₂₃₄₅₆₇₈₉')
sub = lambda n: str(n).translate(SUB)
enz = lambda l, w='en': str(l[0]) if len(l) == 1 else f"{', '.join(map(str, l[:-1]))} {w} {l[-1]}"
def fout(a, lijst):
    """Meldingen zonder het goede antwoord en zonder dubbele waarden."""
    uit, gezien = [], {a}
    for w, t in lijst:
        if w is not None and w not in gezien: gezien.add(w); uit.append([w, t])
    return uit or None
def zoek(R, maak, goed):
    while True:
        v = maak(R)
        if goed(*v): return v
def graad(e, n): return [sum(i in t for t in e) for i in range(n)]
def stukken(e, n):
    s = list(range(n))
    for a, b in e: s = [s[b] if x == s[a] else x for x in s]
    return len(set(s))
def takken(R, n, m):
    """Willekeurige samenhangende graaf met n knopen en m takken."""
    alle = list(combinations(range(n), 2))
    while True:
        e = sorted(R.sample(alle, m))
        if stukken(e, n) == 1: return e
naam = lambda e: ', '.join('ABCDEFG'[a] + 'ABCDEFG'[b] for a, b in e)
weeg = lambda e, w: ', '.join(f"{'ABCDEFG'[a]}{'ABCDEFG'[b]} = {x}" for (a, b), x in zip(e, w))

# ---------------- graaf en graad ----------------
def gr_takken(R):
    n = R.randint(5, 7); d = sorted(graad(takken(R, n, R.randint(n, n + 3)), n), reverse=True); s = sum(d)
    return gt('graaf', f'Een graaf heeft knopen met graad {enz(d)}. Hoeveel takken heeft de graaf?', s // 2, f'De som van de graden is {s}. Elke tak telt twee keer mee: {s} : 2 = {s//2}.', tol=0.001,
              fouten=fout(s // 2, [(s, 'Elke tak telt bij twee knopen mee. Deel nog door 2.'), (n, 'Dat is het aantal knopen.')]))
def gr_volledig(R):
    n = R.randint(5, 14); a = n * (n - 1) // 2
    q = R.choice([f'Hoeveel takken heeft de volledige graaf K{sub(n)}?', f'{n} teams spelen allemaal één keer tegen elkaar. Hoeveel wedstrijden zijn er?'])
    return gt('graaf', q, a, f'Elke knoop heeft graad {n-1}. {n} · {n-1} : 2 = {a}.', tol=0.001, fouten=fout(a, [(n * (n - 1), 'Je telt elke tak dubbel.'), (n * n, 'Een knoop is niet met zichzelf verbonden.')]))
def gr_graad(R):
    n = R.randint(5, 6); e = takken(R, n, R.randint(n, n + 2)); d = graad(e, n); i = max(range(n), key=lambda i: d[i]); L = 'ABCDEFG'
    return gt('graaf', f'Een graaf heeft de takken {naam(e)}. Wat is de graad van knoop {L[i]}?', d[i], f'{L[i]} zit in {d[i]} takken: {naam([t for t in e if i in t])}.', tol=0.001, rtti='R', fouten=fout(d[i], [(len(e), 'Dat zijn alle takken. Tel alleen de takken met deze letter.')]))
def gr_kan(R):
    n = R.randint(5, 6); d = sorted(graad(takken(R, n, R.randint(n, n + 2)), n), reverse=True); f1 = d[:]; f1[0] -= 1; f2 = d[:]; f2[-1] += 1
    return mc('graaf', 'Welke rij graden kan echt bij een graaf horen?', [', '.join(map(str, d)), ', '.join(map(str, sorted(f1, reverse=True))), ', '.join(map(str, sorted(f2, reverse=True)))], 0, f'De som van de graden moet even zijn. Alleen {", ".join(map(str, d))} heeft een even som: {sum(d)}.', 'T2')

# ---------------- Euler ----------------
def eu_soort(R):
    k = R.choice([0, 2, 4]); d = [2 * R.randint(1, 3) + 1 for _ in range(k)] + [2 * R.randint(1, 3) for _ in range(R.randint(2, 4))]; R.shuffle(d)
    o = ['een Eulerkring', 'alleen een Eulerwandeling die ergens anders eindigt', 'geen van beide']; a = {0: 0, 2: 1, 4: 2}[k]
    return mc('euler', f'Een samenhangende graaf heeft knopen met graad {enz(d)}. Wat heeft deze graaf?', o, a, f'Er zijn {k} knopen met een oneven graad. Bij 0 is er een kring, bij 2 een wandeling, bij meer niets.', 'T1')
def eu_extra(R):
    k = 2 * R.randint(2, 6)
    return gt('euler', f'Een samenhangende graaf heeft {k} knopen met een oneven graad. Hoeveel takken moet je minstens toevoegen voor een Eulerkring? Dubbele takken mogen.', k // 2, f'Elke nieuwe tak maakt twee oneven knopen even: {k} : 2 = {k//2}.', tol=0.001, rtti='T2',
              fouten=fout(k // 2, [(k, 'Eén tak maakt twee knopen tegelijk even.'), (k // 2 - 1, 'Dan houd je twee oneven knopen over. Dat is wel een wandeling, maar geen kring.')]))
def eu_begin(R):
    n = 5; e = zoek(R, lambda R: (takken(R, n, R.randint(6, 8)),), lambda e: sum(x % 2 for x in graad(e, n)) == 2)[0]; d = graad(e, n); L = 'ABCDE'; o = [L[i] for i in range(n) if d[i] % 2]; v = [L[i] for i in range(n) if not d[i] % 2]
    return mc('euler', f'Een graaf heeft de takken {naam(e)}. Waar moet een Eulerwandeling beginnen en eindigen?', [f'bij {o[0]} en {o[1]}', f'bij {v[0]} en {v[1]}', f'bij {sorted([o[0], v[2]])[0]} en {sorted([o[0], v[2]])[1]}'], 0, f'Alleen {o[0]} en {o[1]} hebben een oneven graad.', 'T1')
def eu_brug(R):
    a, b, c = R.randint(1, 3), R.randint(1, 3), R.randint(1, 3); d = [a + b, a + c, b + c]; k = sum(x % 2 for x in d)
    return mc('euler', f'Een stad heeft drie delen. Tussen P en Q liggen {a}, tussen P en R {b} en tussen Q en R {c} bruggen. Kun je over elke brug precies één keer lopen?', ['Ja, en je eindigt waar je begon', 'Ja, maar je eindigt in een ander deel', 'Nee, dat kan niet'], 0 if k == 0 else 1,
              f'Aantal bruggen: P {d[0]}, Q {d[1]}, R {d[2]}. Er zijn {k} delen met een oneven aantal.', 'T1')

# ---------------- Hamilton ----------------
def ha_soort(R):
    s = R.choice([('Een sneeuwschuiver moet door elke straat van het dorp rijden.', 1), ('Een gids wil elk van de tien bezienswaardigheden één keer bezoeken en daarna terug naar het hotel.', 0), ('Je tekent een figuur in één keer. Elke lijn trek je precies één keer.', 1), ('Een drone maakt één foto boven elk van de twaalf akkers en vliegt terug.', 0), ('Een monteur loopt langs alle leidingen van een gebouw, elke leiding één keer.', 1), ('Een bus haalt de spelers op bij zeven haltes en gaat naar het stadion. Bij elke halte komt hij één keer.', 0)])
    return mc('hamilton', f'{s[0]} Welk soort route is dit?', ['Hamilton: elke knoop één keer', 'Euler: elke tak één keer', 'kortste route tussen twee knopen'], s[1], 'Bij Euler moet je langs elke tak, bij Hamilton langs elke knoop.', 'R')
def ha_aantal(R):
    n = R.randint(4, 8); a = math.factorial(n - 1) // 2
    return gt('hamilton', f'Een handelsreiziger bezoekt {n} steden, zijn eigen stad telt mee. Alle steden zijn met elkaar verbonden. Hoeveel verschillende rondritten zijn er? Achterstevoren telt als dezelfde.', a, f'({n} − 1)! : 2 = {math.factorial(n-1)} : 2 = {a}.', tol=0.001,
              fouten=fout(a, [(2 * a, 'Heen en achterstevoren is dezelfde rondrit. Deel door 2.'), (math.factorial(n), 'Begin altijd thuis en deel door 2.')]))
def ha_rit(R):
    P = list(combinations(range(4), 2)); w = zoek(R, lambda R: ([R.randint(3, 15) for _ in P],), lambda w: len({w[0]+w[3]+w[5]+w[2], w[0]+w[4]+w[5]+w[1], w[1]+w[3]+w[4]+w[2]}) == 3)[0]
    f = lambda *r: sum(w[P.index(tuple(sorted((r[i], r[i + 1]))))] for i in range(4)); d = {'ABCDA': f(0, 1, 2, 3, 0), 'ABDCA': f(0, 1, 3, 2, 0), 'ACBDA': f(0, 2, 1, 3, 0)}; m = min(d.values())
    return gt('hamilton', f'Vier steden hebben deze afstanden: {weeg(P, w)} km. Hoe lang is de kortste rondrit langs alle steden?', m, '. '.join(f'{k}: {v} km' for k, v in d.items()) + f'. De kortste is {m} km.', tol=0.001, eenheid='km', rtti='T2',
              fouten=fout(m, [(v, 'Er is een kortere rondrit. Reken alle drie uit.') for v in sorted(d.values())[1:]]))

# ---------------- kortste route ----------------
def dk_route(R):
    e = [(0, 1), (0, 2), (1, 2), (1, 3), (2, 3)]; w = zoek(R, lambda R: ([R.randint(2, 14) for _ in e],), lambda w: len({w[0] + w[3], w[1] + w[4], w[0] + w[2] + w[4], w[1] + w[2] + w[3]}) == 4)[0]
    r = {'ABD': w[0] + w[3], 'ACD': w[1] + w[4], 'ABCD': w[0] + w[2] + w[4], 'ACBD': w[1] + w[2] + w[3]}; m = min(r.values())
    return gt('kortste', f'Een netwerk heeft de takken {weeg(e, w)}. Hoe lang is de kortste route van A naar D?', m, '. '.join(f'{k}: {v}' for k, v in r.items()) + f'. De kortste is {m}.', tol=0.001, fouten=fout(m, [(v, 'Er is een kortere route.') for v in sorted(r.values())[1:]]))
def dk_bij(R):
    d, t, o = zoek(R, lambda R: (R.randint(4, 15), R.randint(2, 9), R.randint(8, 25)), lambda d, t, o: o > d and d + t != o); a = min(o, d + t)
    return gt('kortste', f'Bij Dijkstra wordt knoop P vast met afstand {d}. Buur Q heeft nu de voorlopige afstand {o}. De tak PQ heeft gewicht {t}. Welke afstand krijgt Q?', a, f'Via P: {d} + {t} = {d+t}. Er stond {o}. De kleinste is {a}.', tol=0.001,
              fouten=fout(a, [(max(o, d + t), 'Houd de kleinste van de twee.'), (t, 'Tel de afstand van P erbij.'), (o + d + t, 'Kies de kleinste. Niet optellen.')]))
def dk_vast(R):
    v = zoek(R, lambda R: (R.sample(range(3, 25), 4),), lambda v: True)[0]; k = v.index(min(v)); L = 'PQRS'
    return mc('kortste', f'Halverwege Dijkstra zijn nog vier knopen niet vast. Hun voorlopige afstanden zijn {", ".join(f"{L[i]} = {x}" for i, x in enumerate(v))}. Welke knoop wordt nu vast?', list(L), k, f'De kleinste voorlopige afstand is {min(v)}, bij {L[k]}.', 'R')
def dk_jo(R):
    a, b, c = zoek(R, lambda R: (R.randint(2, 6), R.randint(2, 6), R.randint(8, 16)), lambda a, b, c: c != a + b)
    return jo('kortste', f'Van A naar B is de tak {a}, van B naar C {b} en rechtstreeks van A naar C {c}. Juist of onjuist?', [[f'De kortste route van A naar C is {min(a + b, c)}.', True], ['De kortste route heeft altijd de minste takken.', False], ['Dijkstra werkt niet altijd goed als er negatieve gewichten zijn.', True]],
              f'Via B is het {a} + {b} = {a+b}, rechtstreeks {c}. Bij negatieve gewichten kan een vaste knoop later toch korter worden.')

# ---------------- bomen ----------------
def bo_takken(R):
    n = R.randint(8, 40); k = R.randint(1, 4)
    if k == 1: return gt('bomen', f'Een boom heeft {n} knopen. Hoeveel takken heeft hij?', n - 1, f'{n} − 1 = {n-1}.', tol=0.001, rtti='R', fouten=fout(n - 1, [(n, 'Dan zit er een kring in.'), (n + 1, 'Het is één minder, niet één meer.')]))
    return gt('bomen', f'Een graaf zonder kringen heeft {n} knopen en bestaat uit {k} losse stukken. Hoeveel takken heeft hij?', n - k, f'Elk stuk is een boom en heeft één tak minder dan knopen: {n} − {k} = {n-k}.', tol=0.001, rtti='T2', fouten=fout(n - k, [(n - 1, f'Dat geldt voor één boom. Hier zijn er {k}.')]))
def bo_weg(R):
    n = R.randint(5, 12); m = n + R.randint(2, 9); a = m - n + 1
    return gt('bomen', f'Een samenhangende graaf heeft {n} knopen en {m} takken. Hoeveel takken haal je weg om een opspannende boom over te houden?', a, f'Een boom met {n} knopen heeft {n-1} takken. {m} − {n-1} = {a}.', tol=0.001, fouten=fout(a, [(m - n, 'Een boom heeft één tak minder dan er knopen zijn.'), (n - 1, 'Dat zijn de takken die blijven.')]))
def bo_min(R):
    e = [(0, 1), (0, 2), (1, 2), (1, 3), (2, 3)]; w = R.sample(range(2, 15), 5); m = min(sum(w[i] for i in s) for s in combinations(range(5), 3) if stukken([e[i] for i in s], 4) == 1); blind = sum(sorted(w)[:3])
    return gt('bomen', f'Een netwerk heeft vier knopen en de takken {weeg(e, w)}. Wat kost de minimale opspannende boom?', m, f'Kies met Kruskal steeds de goedkoopste tak die geen kring maakt. Je hebt 3 takken nodig. Samen {m}.', tol=0.001, rtti='T2',
              fouten=fout(m, [(sum(w), 'Tel alleen de takken van de boom.'), (blind, 'Zo ontstaat een kring. Sla die tak over.')]))
def bo_verschil(R):
    n = R.randint(5, 20)
    return jo('bomen', f'Je zoekt een minimale opspannende boom in een samenhangende graaf met {n} knopen. Juist of onjuist?', [[f'De boom heeft {n-1} takken.', True], ['Kruskal en Prim geven dezelfde totale kosten.', True], ['Bij Kruskal moet elke gekozen tak vastzitten aan de vorige.', False]], 'Bij Prim groeit één boom. Bij Kruskal mogen er onderweg losse stukken zijn.')

# ---------------- vlakke grafen ----------------
def vl_f(R):
    V = R.randint(5, 15); E = R.randint(V, 3 * V - 6); F = 2 - V + E
    return gt('vlak', f'Een samenhangende vlakke graaf heeft {V} knopen en {E} takken. Hoeveel gebieden zijn er, met de buitenkant erbij?', F, f'V − E + F = 2, dus F = 2 − {V} + {E} = {F}.', tol=0.001, fouten=fout(F, [(F - 1, 'Tel de buitenkant ook mee.'), (E - V, 'Je vergeet de 2.')]))
def vl_e(R):
    V = R.randint(5, 14); E = R.randint(V, 3 * V - 6); F = 2 - V + E
    return gt('vlak', f'Een veelvlak zonder gaten heeft {V} hoekpunten en {F} zijvlakken. Hoeveel ribben heeft het?', E, f'V − E + F = 2, dus E = {V} + {F} − 2 = {E}.', tol=0.001, fouten=fout(E, [(V + F, 'Haal er nog 2 af.'), (V + F + 2, 'De 2 gaat eraf.')])) if F >= 4 and 2 * E >= 3 * V else vl_e(R)
def vl_max(R):
    V = R.randint(5, 20); a = 3 * V - 6
    return gt('vlak', f'Een eenvoudige vlakke graaf heeft {V} knopen. Hoeveel takken heeft hij hoogstens?', a, f'E ≤ 3V − 6 = 3 · {V} − 6 = {a}.', tol=0.001, fouten=fout(a, [(3 * V, 'Haal er nog 6 af.'), (V * (V - 1) // 2, 'Dat is de volledige graaf. Die is niet vlak.')]))
def vl_niet(R):
    n = R.choice(['K₅', 'K₆', 'K₃,₃', 'K₃,₄']); w = R.sample(['K₄', 'K₂,₃', 'K₂,₅', 'een boom met 12 knopen', 'een kring met 9 knopen'], 2)
    return mc('vlak', 'Welke graaf kun je niet tekenen zonder kruisingen?', [n] + w, 0, f'K₅ en K₃,₃ zijn niet vlak. Een graaf waar een van die twee in zit, is dat ook niet. {n} is dus niet vlak.', 'R')

# ---------------- kleuren ----------------
def kl_kring(R):
    n = R.randint(5, 25); a = 3 if n % 2 else 2
    return gt('kleuren', f'Een graaf is één kring met {n} knopen. Hoeveel kleuren heb je minstens nodig, als buren moeten verschillen?', a, f'{n} is {"oneven, dus om en om komt niet uit: 3 kleuren" if n % 2 else "even, dus om en om lukt: 2 kleuren"}.', tol=0.001, fouten=fout(a, [(5 - a, 'Kijk of het aantal knopen even of oneven is.'), (n, 'Knopen zonder tak ertussen mogen dezelfde kleur hebben.')]))
def kl_volledig(R):
    n = R.randint(4, 9)
    return gt('kleuren', f'{n} toetsen hebben allemaal leerlingen gemeen: geen twee toetsen mogen tegelijk. Hoeveel tijdvakken zijn er minstens nodig?', n, f'Dit is de volledige graaf K{sub(n)}. Alle knopen zijn met elkaar verbonden, dus {n} kleuren.', tol=0.001, fouten=fout(n, [(2, 'Dan vallen er toetsen samen.'), (n * (n - 1) // 2, 'Dat is het aantal takken.')]))
def kl_rooster(R):
    n = 5; L = 'ABCDE'; e = takken(R, n, R.randint(5, 8))
    a = next(k for k in range(1, 6) if any(all(c[x] != c[y] for x, y in e) for c in product(range(k), repeat=n)))
    return gt('kleuren', f'Vijf toetsen A tot en met E. Deze paren mogen niet tegelijk: {naam(e)}. Hoeveel tijdvakken zijn er minstens nodig?', a, f'Kleur de graaf met deze takken. Met {a} kleuren lukt het, met minder niet.', tol=0.001, rtti='T2', fouten=fout(a, [(a + 1, 'Het lukt met minder.'), (a - 1, 'Dan vallen er twee toetsen samen die niet samen mogen.'), (5, 'Sommige toetsen mogen tegelijk.')]))
def kl_jo(R):
    n = R.randint(6, 30); k = 2 * R.randint(2, 6) + 1
    return jo('kleuren', 'Juist of onjuist? Buren krijgen steeds verschillende kleuren.', [[f'Een boom met {n} knopen kan met 2 kleuren.', True], [f'Een graaf met een kring van {k} knopen kan met 2 kleuren.', False], ['Elke vlakke graaf kan met hoogstens 4 kleuren.', True]], f'Een boom heeft geen kringen. {k} is oneven, dus om en om kleuren mislukt. De laatste zin is de vierkleurenstelling.')

BANK = dict(
    bid='grafen-netwerken', titel='Grafen en netwerken', pad='../wiskunde/grafen-netwerken.html', naam='Grafen en netwerken', oefen='?tab=oefen',
    jaren=[5, 6], niveaus=['vwo'], doelgroep='verdieping vwo en hoger onderwijs',
    oms='Graden, Euler en Hamilton, de kortste route met Dijkstra, opspannende bomen, vlakke grafen en het kleuren van grafen.',
    lds=[('graaf', 'Je kunt knopen, takken en graden aanwijzen en rekenen met de som van de graden.'),
         ('euler', 'Je kunt met de graden bepalen of er een Eulerwandeling of Eulerkring is en er een lopen.'),
         ('hamilton', 'Je kunt een Hamiltonpad of Hamiltonkring zoeken en de kortste rondrit bij een kleine graaf.'),
         ('kortste', 'Je kunt de kortste route vinden met het algoritme van Dijkstra.'),
         ('bomen', 'Je kunt een minimale opspannende boom maken met Kruskal of Prim.'),
         ('vlak', 'Je kunt uitleggen wat een vlakke graaf is en rekenen met V − E + F = 2 en E ≤ 3V − 6.'),
         ('kleuren', 'Je kunt een graaf kleuren met zo min mogelijk kleuren en er een rooster mee maken.')],
    fams=[gr_takken, gr_volledig, gr_graad, gr_kan, eu_soort, eu_extra, eu_begin, eu_brug, ha_soort, ha_aantal, ha_rit, dk_route, dk_bij, dk_vast, dk_jo,
          bo_takken, bo_weg, bo_min, bo_verschil, vl_f, vl_e, vl_max, vl_niet, kl_kring, kl_volledig, kl_rooster, kl_jo])

if __name__ == '__main__':
    import random
    from varianten import controleer
    R = random.Random(1); ld = {i for i, _ in BANK['lds']}
    for f in BANK['fams']:
        vs = [controleer(f(R), f.__name__) for _ in range(400)]; ok = [v for v in vs if v]
        assert len({v['q'] + str(v.get('opts')) + str(v.get('rij')) for v in ok}) >= 5 and len(ok) == 400, (f.__name__, len(ok))
        for v in ok:
            assert v['ld'] in ld and len(set(v.get('opts') or [])) == len(v.get('opts') or [])
            for w, _ in v.get('fouten') or []: assert abs(w - v['a']) > .01
    print(f"{BANK['bid']}: {len(BANK['fams'])} families, elk 400 versies in orde.")
