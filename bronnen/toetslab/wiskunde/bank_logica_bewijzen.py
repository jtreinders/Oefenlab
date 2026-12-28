"""Toetsvragen bij Logica, verzamelingen en bewijzen. Elke familie krijgt een random.Random en geeft één vraag.
De antwoorden worden uitgerekend. Wordt gebruikt door varianten.py (via extra_banken.py)."""
from banken import mc, gt, jo
SUP = str.maketrans('0123456789', '⁰¹²³⁴⁵⁶⁷⁸⁹')
nl = lambda x: str(x).replace('-', '−')
par = lambda x: 'oneven' if x % 2 else 'even'
verz = lambda a: '{' + ', '.join(map(str, sorted(a))) + '}' if a else '∅'
priem = lambda n: n > 1 and all(n % d for d in range(2, int(n ** .5) + 1))
def kies(R, ld, q, goed, fout, uitleg, rtti='T1'):
    """Meerkeuzevraag met gehusselde opties; dubbele foute opties vallen weg."""
    o = [goed] + [f for f in dict.fromkeys(fout) if f != goed][:3]; R.shuffle(o)
    return mc(ld, q, o, o.index(goed), uitleg, rtti)

# ---------- beweringen ----------
OPS = {'∧': (lambda a, b: a and b, '∧ is alleen waar als beide delen waar zijn.'), '∨': (lambda a, b: a or b, '∨ is waar als minstens één deel waar is.'),
       '→': (lambda a, b: not a or b, '→ is alleen onwaar als het eerste deel waar is en het tweede onwaar.'), '↔': (lambda a, b: a == b, '↔ is waar als beide delen dezelfde waarde hebben.')}
def bw_rijen(R):
    o, na, nb = R.choice(list(OPS)), R.random() < .5, R.random() < .5; f, uit = OPS[o]
    n = sum(bool(f(p != na, q != nb)) for p in (False, True) for q in (False, True)); F = f'{"¬" if na else ""}p {o} {"¬" if nb else ""}q'
    return gt('bew', f'Je maakt de waarheidstabel van {F}. In hoeveel van de vier rijen is de formule waar?', n, f'{uit} Dat geeft {n} {"rij" if n == 1 else "rijen"} met waar.', tol=0.005, fouten=[[4 - n, 'Dat is het aantal rijen waarin de formule onwaar is.']] if n != 2 else None)
def bw_getal(R):
    n = R.randint(5, 40); E = [('even', n % 2 == 0), ('oneven', n % 2 == 1), ('groter dan 20', n > 20), ('een priemgetal', priem(n))]; (a, x), (b, y) = R.sample(E, 2)
    d = R.choice([3, 4, 5])
    rij = [[f'Als {n} {a} is, dan is {n} {b}.', (not x) or y], [f'{n} is {a} of {n} is {b}.', x or y], [f'{n} is {a} en {n} is deelbaar door {d}.', x and n % d == 0]]
    return jo('bew', f'Kijk naar het getal {n}. Zijn deze beweringen waar?', rij, f'“{n} is {a}” is {"waar" if x else "onwaar"} en “{n} is {b}” is {"waar" if y else "onwaar"}. {n} is {"" if n % d == 0 else "niet "}deelbaar door {d}. Een als-dan is alleen onwaar als het eerste deel waar is en het tweede niet. Bij “of” is één waar deel genoeg.')
def bw_leeg(R):
    d = R.choice([4, 6, 8, 10]); n = d * R.randint(2, 9) + R.randint(1, d - 1)
    return kies(R, 'bew', f'“Als {n} deelbaar is door {d}, dan is {n} een kwadraat.” Is deze bewering waar?', 'Ja, want het eerste deel is onwaar.', ['Nee, want het eerste deel is onwaar.', 'Dat kun je niet weten.', 'Ja, want beide delen zijn waar.'], f'{n} is niet deelbaar door {d}. Is het eerste deel van een als-dan onwaar, dan is de hele bewering waar (een lege waarheid).', 'R')

# ---------- omkeren en ontkennen ----------
def om_vorm(R):
    m, k = R.choice([2, 3, 4, 5]), R.choice([2, 3, 4]); d = m * k; w = R.choice(['omkering', 'contrapositie'])
    om, co, inv = f'Als n deelbaar is door {m}, dan is n deelbaar door {d}.', f'Als n niet deelbaar is door {m}, dan is n niet deelbaar door {d}.', f'Als n niet deelbaar is door {d}, dan is n niet deelbaar door {m}.'
    return kies(R, 'omk', f'“Als n deelbaar is door {d}, dan is n deelbaar door {m}.” Wat is de {w}?', om if w == 'omkering' else co, [om, co, inv], 'Omkering: wissel de delen om. Contrapositie: wissel ze om én ontken ze allebei.', 'R')
def om_interval(R):
    a = R.randint(-5, 5); b = a + R.randint(2, 7)
    return kies(R, 'omk', f'Wat is de ontkenning van “x > {nl(a)} en x ≤ {nl(b)}”?', f'x ≤ {nl(a)} of x > {nl(b)}', [f'x ≤ {nl(a)} en x > {nl(b)}', f'x < {nl(a)} of x ≥ {nl(b)}', f'x > {nl(a)} of x ≤ {nl(b)}'], 'De Morgan: ontken elk deel en maak van “en” een “of”.', 'T1')
def om_kwantor(R):
    w, e, ne = R.choice([('leerling', 'heeft een fiets', 'geen fiets heeft'), ('getal in de lijst', 'is even', 'niet even is'), ('kamer', 'heeft een raam', 'geen raam heeft'), ('boek', 'is geleend', 'niet geleend is')]); lid = 'geen enkel' if w in ('getal in de lijst', 'boek') else 'geen enkele'; el = 'Elk' if w in ('getal in de lijst', 'boek') else 'Elke'; bet = 'dat' if el == 'Elk' else 'die'
    return kies(R, 'omk', f'Wat is de ontkenning van “{el} {w} {e}”?', f'Er is een {w} {bet} {ne}.', [f'{lid[0].upper() + lid[1:]} {w} {e}.', f'Niet meer dan één {w} {e}.', f'Er is precies één {w} {bet} {ne}.'], 'Eén uitzondering is genoeg om “elk” onwaar te maken. Er mogen er ook meer zijn.', 'T1')

# ---------- verzamelingen ----------
def vz_reken(R):
    A, B = set(R.sample(range(1, 10), 5)), set(R.sample(range(1, 10), 4)); o = R.choice('∩∪∖'); G = {'∩': A & B, '∪': A | B, '∖': A - B}
    return kies(R, 'verz', f'A = {verz(A)} en B = {verz(B)}. Wat is A {o} B?', verz(G[o]), [verz(x) for x in (A & B, A | B, A - B, B - A)], {'∩': 'A ∩ B: alles wat in A én in B zit.', '∪': 'A ∪ B: alles wat in A of in B zit, of in allebei.', '∖': 'A ∖ B: alles wat wel in A zit, maar niet in B.'}[o])
def vz_tel(R):
    x, y, b, g = R.randint(4, 14), R.randint(3, 12), R.randint(2, 8), R.randint(1, 7); N = x + y + b + g
    return gt('verz', f'Van {N} leerlingen spelen er {x + b} een instrument. Er zitten er {y + b} op een sport. {b} doen allebei. Hoeveel leerlingen doen geen van beide?', g, f'|A ∪ B| = {x + b} + {y + b} − {b} = {x + y + b}. Dan blijven er {N} − {x + y + b} = {g} over.', tol=0.005, rtti='T2', fouten=[[x + y + b, 'Dat is het aantal dat minstens één van de twee doet.']])
def vz_macht(R):
    n = R.randint(3, 7)
    return gt('verz', f'Een verzameling heeft {n} elementen. Hoeveel deelverzamelingen heeft ze?', 2 ** n, f'Elk element doet wel of niet mee: 2{str(n).translate(SUP)} = {2 ** n}.', tol=0.005, fouten=[[2 * n, f'Niet 2 · {n}, maar {n} keer met 2 vermenigvuldigen.'], [2 ** n - 1, 'Tel ook de lege verzameling mee.']])

# ---------- direct bewijs ----------
def di_vorm(R):
    e, a, b = R.randint(0, 1), R.randint(3, 9), R.randint(2, 9); c = a * e + b
    return kies(R, 'direct', f'n is {par(e)}. Schrijf n = 2k{" + 1" if e else ""}. Waaraan is {a}n + {b} dan gelijk?', f'{2 * a}k + {c}', [f'{2 * a}k + {b + 1 if e else a + b}', f'{a + 2}k + {c}', f'{2 * a}k + {c + 2}'], f'{a} · 2k = {2 * a}k. ' + (f'En {a} · 1 + {b} = {c}.' if e else f'De {b} blijft staan.'), 'T1')
def di_tegen(R):
    a, b, l = R.choice([(4, 6, 12), (6, 9, 18), (6, 10, 30), (4, 10, 20), (6, 8, 24), (6, 15, 30), (9, 12, 36)])
    return kies(R, 'direct', f'“Als n deelbaar is door {a} en door {b}, dan is n deelbaar door {a * b}.” Welk getal is een tegenvoorbeeld?', f'n = {l}', [f'n = {a * b}', f'n = {2 * a * b}', f'n = {a}'], f'{l} is deelbaar door {a} en door {b}, maar niet door {a * b}. Een tegenvoorbeeld moet wel aan de voorwaarde voldoen.', 'T1')
def di_begin(R):
    r, s = R.randint(0, 1), R.randint(0, 1); f = lambda l, x: f'2{l}{" + 1" if x else ""}'
    q = f'n is {par(r)} en m is {par(s)}. Je bewijst dat n + m {par(r + s)} is, voor alle zulke getallen. Hoe begin je?'
    return kies(R, 'direct', q, f'Neem n = {f("k", r)} en m = {f("l", s)}.', [f'Neem n = {f("k", r)} en m = {f("k", s)}.', f'Neem n = {2 + r} en m = {4 + s}.', f'Neem aan dat n + m {par(r + s)} is.'], 'Gebruik twee letters, want n en m hoeven niets met elkaar te maken te hebben. Eén voorbeeld is geen bewijs, en de conclusie mag je niet aannemen.', 'I')

# ---------- uit het ongerijmde ----------
def og_aanname(R):
    p = R.choice([2, 3, 5, 7, 11]); S, T, F = R.choice([(f'√{p} is geen breuk', f'√{p} is wel een breuk.', [f'√{p} is geen breuk.', f'√{p} is een geheel getal.', f'√{p} is negatief.']), (f'er is geen grootste veelvoud van {p}', f'Er is een grootste veelvoud van {p}.', [f'Er is geen grootste veelvoud van {p}.', f'Elk getal is een veelvoud van {p}.', f'Er is een kleinste veelvoud van {p}.'])])
    return kies(R, 'onger', f'Je bewijst uit het ongerijmde: {S}. Wat neem je aan?', T, F, 'Je neemt het tegendeel aan van wat je wilt bewijzen, en zoekt een tegenspraak.', 'R')
def og_euclides(R):
    P = sorted(R.sample([2, 3, 5, 7, 11], R.choice([2, 3]))); N = 1
    for p in P: N *= p
    N += 1; d = next(k for k in range(2, N + 1) if N % k == 0)
    return gt('onger', f'In het bewijs van Euclides vermenigvuldig je alle priemgetallen uit een lijst en tel je er 1 bij op. De lijst is {", ".join(map(str, P))}. Wat is de kleinste priemdeler van het getal dat je krijgt?', d, f'{" · ".join(map(str, P))} + 1 = {N}. ' + ('Dat is zelf een priemgetal.' if d == N else f'{N} = {d} · {N // d}.') + f' {d} staat niet in de lijst.', tol=0.005, rtti='T2', fouten=[[N, 'Dit is het getal zelf. Zoek zijn kleinste priemdeler.']] if d != N else None)
def og_duiven(R):
    n, k = R.choice([(7, 'weekdag'), (12, 'maand'), (4, 'jaargetijde')]), R.randint(2, 5); g, w = n
    wie = 'hetzelfde jaargetijde' if w == 'jaargetijde' else f'dezelfde {w}'
    return gt('onger', f'Hoeveel mensen heb je minstens nodig om zeker te weten dat er {k} in {wie} geboren zijn?' if w != 'weekdag' else f'Hoeveel mensen heb je minstens nodig om zeker te weten dat er {k} op {wie} geboren zijn?', g * (k - 1) + 1, f'Stel dat het nergens lukt. Dan zijn er overal hoogstens {k - 1}, dus samen hoogstens {g} · {k - 1} = {g * (k - 1)}. Eén meer is genoeg: {g * (k - 1) + 1}.', tol=0.005, rtti='I', fouten=[[g * k, f'Zoveel is niet nodig. Kijk hoeveel er kunnen zijn zonder een groep van {k}.'], [g * (k - 1), 'Dan kan het nog net misgaan. Tel er 1 bij op.']])

# ---------- inductie ----------
def in_term(R):
    e, a = R.randint(1, 4), R.randint(1, 8); b = a - 2 * e; T = f'{2 * e}n' + (f' + {b}' if b > 0 else f' − {-b}' if b else '')
    return kies(R, 'ind', f'Je bewijst met inductie een formule voor {a} + {a + 2 * e} + {a + 4 * e} + … + {T if not b else f'({T})'}. Welke term komt erbij als je van n = k naar n = k + 1 gaat?', f'{2 * e}k + {a}', [T.replace('n', 'k'), f'{2 * e}k + {a + 1}', '1'], f'Vul k + 1 in voor n: {2 * e}(k + 1){f" + {b}" if b > 0 else f" − {-b}" if b else ""} = {2 * e}k + {a}.', 'T2')
def in_basis(R):
    B = R.choice([2, 3, 4, 5]); d = R.randint(2, 9); A = B + d
    return gt('ind', f'Je bewijst met inductie dat {A}ⁿ − {B}ⁿ deelbaar is door {d}, voor elke n ≥ 1. Welk getal reken je uit in de basisstap?', d, f'Bij n = 1 staat er {A} − {B} = {d}, en dat is deelbaar door {d}.', tol=0.005, fouten=[[0, 'Je vult n = 0 in. De basisstap is hier n = 1.'], [A * A - B * B, 'Dat is n = 2. Begin bij n = 1.']])
def in_vanaf(R):
    while True:
        a, c = R.randint(3, 12), R.randint(0, 9); n = 40
        while n > 1 and 2 ** (n - 1) > a * (n - 1) + c: n -= 1
        if 3 <= n <= 8: break
    F = f'{a}n' + (f' + {c}' if c else '')
    return gt('ind', f'2ⁿ > {F} klopt vanaf een bepaald getal steeds. Bij welke n begin je de inductie, als je zo klein mogelijk begint?', n, f'Bij n = {n - 1}: 2ⁿ = {2 ** (n - 1)} en {F} = {a * (n - 1) + c}, dus niet groter. Bij n = {n}: {2 ** n} en {a * n + c}. Vanaf daar klopt het.', tol=0.005, rtti='T2')
def in_sprong(R):
    b, s = R.randint(1, 4), R.randint(2, 4)
    return kies(R, 'ind', f'P({b}) is waar. En is P(k) waar, dan is P(k + {s}) ook waar, voor elke k ≥ {b}. Voor welke n is P(n) bewezen?', f'n = {b}, {b + s}, {b + 2 * s}, {b + 3 * s}, …', [f'n = {b}, {b + 1}, {b + 2}, {b + 3}, …', f'alleen n = {b} en n = {b + s}', f'n = {b + 1}, {b + 1 + s}, {b + 1 + 2 * s}, …'], f'Je begint bij {b} en springt steeds {s} verder. De gevallen ertussen zijn nog niet bewezen.', 'I')

# ---------- oneindig ----------
def on_hotel(R):
    g, m = R.randint(6, 80), R.choice(['plus', 'keer']); k = R.randint(2, 9)
    if m == 'plus': return gt('onein', f'Het hotel van Hilbert is vol. Er komen {k} nieuwe gasten. Iedereen schuift zo ver op dat precies de eerste {k} kamers vrijkomen. Naar welke kamer gaat de gast uit kamer {g}?', g + k, f'Iedereen gaat van kamer n naar kamer n + {k}: {g} + {k} = {g + k}.', tol=0.005, fouten=[[g * k, f'Tel {k} erbij op, niet keer {k}.']])
    return gt('onein', f'Het hotel van Hilbert is vol. Er komt een bus met oneindig veel mensen. Elke gast verdubbelt zijn kamernummer. Stoel m uit de bus krijgt kamer 2m − 1. Welke kamer krijgt stoel {g}?', 2 * g - 1, f'2 · {g} − 1 = {2 * g - 1}.', tol=0.005, fouten=[[2 * g, 'Die kamer is voor een gast die al in het hotel was.']])
def on_plek(R):
    z = R.randint(4, 60) * R.choice([1, -1]); p = 2 * z if z > 0 else -2 * z + 1
    return gt('onein', f'De gehele getallen staan in één rij: 0, 1, −1, 2, −2, 3, −3, … Op welke plek staat {nl(z)}?', p, f'Een positief getal z staat op plek 2z. Een negatief getal −z staat op plek 2z + 1. Dus plek {p}.', tol=0.005, rtti='T2', fouten=[[2 * abs(z) + (z > 0), 'Bijna. Controleer je regel met de eerste paar getallen: 0 staat op plek 1.'], [abs(z), 'Positieve en negatieve getallen staan om en om.']])
def on_soort(R):
    J = ['De gehele getallen', 'De breuken', 'De priemgetallen', 'De even getallen', 'De kwadraten van gehele getallen']; N = ['De reële getallen', 'De getallen tussen 0 en 1', 'De oneindige rijen van nullen en enen', 'De deelverzamelingen van ℕ']
    a, b, c = *R.sample(J, 2), R.choice(N); rij = [[f'{a} zijn aftelbaar.', True], [f'{b} zijn aftelbaar.', True], [f'{c} zijn aftelbaar.', False]]; R.shuffle(rij)
    return jo('onein', 'Aftelbaar betekent: je kunt alle elementen in één rij zetten. Juist of onjuist?', rij, f'{a} en {b[0].lower() + b[1:]} kun je in één rij zetten. Bij {c[0].lower() + c[1:]} laat het diagonaalbewijs zien dat er altijd iets ontbreekt.')

BANK = dict(
    bid='logica-bewijzen', titel='Logica, verzamelingen en bewijzen', pad='../wiskunde/logica-bewijzen.html', naam='Logica, verzamelingen en bewijzen', oefen='?tab=oefen',
    jaren=[5, 6], niveaus=['vwo'], doelgroep='verdieping vwo en hoger onderwijs',
    oms='Waarheidstabellen, omkeren en ontkennen, verzamelingen, direct bewijs, bewijs uit het ongerijmde, inductie en oneindige verzamelingen.',
    lds=[('bew', 'Je kunt bepalen of een samengestelde bewering waar is, ook als het deel na “als” onwaar is.'),
         ('omk', 'Je kunt de omkering, de contrapositie en de ontkenning van een bewering geven, ook met “voor alle” en “er is een”.'),
         ('verz', 'Je kunt rekenen met verzamelingen, tellen in een Venndiagram en deelverzamelingen tellen.'),
         ('direct', 'Je kunt een direct bewijs met letters opbouwen en een bewering weerleggen met een tegenvoorbeeld.'),
         ('onger', 'Je kunt een bewijs uit het ongerijmde opbouwen.'),
         ('ind', 'Je kunt een bewijs met volledige inductie opbouwen en fouten erin vinden.'),
         ('onein', 'Je kunt uitleggen waarom ℤ en ℚ aftelbaar zijn en de getallen tussen 0 en 1 niet.')],
    fams=[bw_rijen, bw_getal, bw_leeg, om_vorm, om_interval, om_kwantor, vz_reken, vz_tel, vz_macht, di_vorm, di_tegen, di_begin, og_aanname, og_euclides, og_duiven, in_term, in_basis, in_vanaf, in_sprong, on_hotel, on_plek, on_soort])
