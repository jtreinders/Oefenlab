"""Oefentoets bij Sinusregel en cosinusregel. Elke familie is een generator; varianten.py maakt de versies."""
import math
from banken import mc, gt, jo
from varianten import nl, nd, ca, r

S = lambda g: math.sin(math.radians(g))
C = lambda g: math.cos(math.radians(g))
def acos(x): return math.degrees(math.acos(x))
def asin(x): return math.degrees(math.asin(x))
def a1(x): return r(x, 1)

def sr_paar(R):
    n = R.choice(['ABC', 'PQR', 'KLM', 'DEF']); i = R.randrange(3)
    zijden = [n[1] + n[2], n[0] + n[2], n[0] + n[1]]
    return mc('paar', f'In driehoek {n} krijgt elke zijde de kleine letter van de hoek die erbij hoort. Welke zijde heet {n[i].lower()}?', zijden, i,
              f'Zijde {n[i].lower()} ligt tegenover hoek {n[i]}. Dat is {zijden[i]}.', 'R')
def sr_regel(R):
    n = R.choice(['ABC', 'PQR', 'KLM', 'DEF']); i, j = R.sample(range(3), 2); a, b = n[i].lower(), n[j].lower()
    return mc('paar', f'Welke regel geldt in elke driehoek {n}?', [f'{a} · sin {n[i]} = {b} · sin {n[j]}', f'{a} / sin {n[i]} = {b} / sin {n[j]}', f'{a} / sin {n[j]} = {b} / sin {n[i]}'], 1,
              'Deel elke zijde door de sinus van de hoek ertegenover.', 'R')
def sr_langste(R):
    h = R.choice([(35, 65), (50, 25), (48, 80), (100, 30), (42, 55), (28, 70)]); g = [h[0], h[1], 180 - sum(h)]; i = g.index(max(g))
    return mc('paar', f'In driehoek ABC is ∠A = {g[0]}° en ∠B = {g[1]}°. Welke zijde is het langst?', ['a', 'b', 'c'], i,
              f'∠C = {g[2]}°. De grootste hoek is {"ABC"[i]}. Daartegenover ligt de langste zijde: {"abc"[i]}.')
def sr_zijde(R):
    al, be = R.randint(30, 80), R.randint(35, 85); a = R.randint(5, 14)
    if abs(al - be) < 6: be += 10
    b = a * S(be) / S(al)
    return gt('zijde', f'In driehoek ABC is ∠A = {al}°, ∠B = {be}° en a = {a}. Bereken b op één decimaal.', a1(b), f'b = {a} · sin {be}° : sin {al}° {ca(b, 1)}.',
              tol=.061, fouten=[[a1(a * S(al) / S(be)), 'Je hebt de sinussen verwisseld.'], [a1(a * be / al), 'Deel door de sinus van de hoek, niet door de hoek zelf.']])
def sr_zijde2(R):
    al, be = R.randint(40, 100), R.randint(25, 50); ga = 180 - al - be; a = R.randint(6, 15); c = a * S(ga) / S(al)
    return gt('zijde', f'In driehoek PQR is ∠P = {al}°, ∠Q = {be}° en p = {a}. Bereken r op één decimaal.', a1(c), f'∠R = 180° − {al}° − {be}° = {ga}°. Dus r = {a} · sin {ga}° : sin {al}° {ca(c, 1)}.',
              tol=.061, rtti='T2', fouten=[[a1(a * S(be) / S(al)), f'Dit is q. Zijde r ligt tegenover hoek R = {ga}°.']])
def sr_hoek(R):
    al = R.randint(40, 110); a = R.randint(9, 15); b = R.randint(4, a - 2); s = b * S(al) / a; be = asin(s)
    return gt('hoek', f'In driehoek ABC is ∠A = {al}°, a = {a} en b = {b}. Bereken ∠B op één decimaal.', a1(be), f'sin B = {b} · sin {al}° : {a} {ca(s, 3)}. b is korter dan a, dus ∠B is scherp: ∠B {ca(be, 1)}°.',
              tol=.061, eenheid='°', fouten=[[a1(al * b / a), 'Reken met de sinus van de hoek, niet met de hoek zelf.'], [r(s, 2), 'Dit is de sinus. Gebruik nog sin⁻¹.']])
def sr_sinus_tweemaal(R):
    h = R.choice([20, 25, 35, 40, 48, 55, 62, 70, 75])
    return gt('hoek', f'Welke stompe hoek heeft dezelfde sinus als {h}°?', 180 - h, f'sin {h}° = sin(180° − {h}°) = sin {180-h}°.', eenheid='°', rtti='R', fouten=[[90 - h, 'Samen moeten de hoeken 180° zijn, niet 90°.'], [90 + h, 'Neem 180° min de hoek.']])
def sr_aantal(R):
    wil = R.choice([0, 1, 2, 2])
    while True:
        al, a, b = R.randint(25, 60), R.randint(3, 14), R.randint(6, 12); h = b * S(al)
        if wil == 0 and a < h - .5: break
        if wil == 1 and a > b: break
        if wil == 2 and h + .4 < a < b: break
    u = [f'Zijde a is korter dan de hoogte b · sin A {ca(h, 1)}. Hij raakt de onderlijn niet.', 'Zijde a is langer dan b. Naast hoek A past alleen een scherpe hoek B.', f'Zijde a is langer dan de hoogte ({nd(h, 1)}) en korter dan b. Hoek B kan scherp of stomp zijn.'][wil]
    return mc('aantal', f'Je weet: ∠A = {al}°, a = {a} en b = {b}. Hoeveel verschillende driehoeken ABC passen hierbij?', ['geen', 'één', 'twee'], wil, u, 'T2')
def sr_aantal_stomp(R):
    while True:
        al, a, b = R.randint(28, 50), R.randint(4, 11), R.randint(6, 13); s = b * S(al) / a
        if a < b and .55 < s < .95: break
    be = 180 - asin(s)
    return gt('aantal', f'Je weet: ∠A = {al}°, a = {a} en b = {b}. Er passen twee driehoeken bij. Bereken de stompe hoek B op één decimaal.', a1(be), f'sin B = {b} · sin {al}° : {a} {ca(s, 3)}. De scherpe hoek is {nd(180-be, 1)}°. De stompe is 180° − {nd(180-be, 1)}° = {nd(be, 1)}°.',
              tol=.061, eenheid='°', rtti='T2', fouten=[[a1(180 - be), 'Dit is de scherpe hoek. Neem 180° min deze hoek.']])
def sr_aantal_jo(R):
    al = R.choice([30, 40, 50]); b = R.choice([8, 10, 12]); h = b * S(al)
    return jo('aantal', f'Van driehoek ABC staan ∠A = {al}° en b = {b} vast. Juist of onjuist?', [[f'Bij a = {b + 3} past precies één driehoek.', True], [f'Bij a = {int(h) - 2} passen er twee driehoeken.', False], ['Twee mogelijke hoeken B zijn samen 180°.', True]],
              f'De hoogte is {b} · sin {al}° {ca(h, 1)}. Is a korter, dan past er geen driehoek. Is a langer dan b, dan past er één.')
def sr_coszijde(R):
    b, c, al = R.randint(4, 11), R.randint(4, 11), R.choice([x for x in range(35, 140) if abs(x - 90) > 5]); q = b*b + c*c - 2*b*c*C(al); a = math.sqrt(q)
    return gt('cosregel', f'In driehoek ABC is b = {b}, c = {c} en ∠A = {al}°. Bereken a op één decimaal.', a1(a), f'a² = {b}² + {c}² − 2 · {b} · {c} · cos {al}° {ca(q, 1)}. Dus a {ca(a, 1)}.',
              tol=.061, fouten=[[a1(math.hypot(b, c)), 'Dit is Pythagoras. Die geldt alleen bij een rechte hoek.'], [a1(q), 'Neem nog de wortel.'], [a1(math.sqrt(b*b + c*c + 2*b*c*C(al))), 'Let op het minteken.']])
def sr_coshoek(R):
    while True:
        a, b, c = R.randint(5, 14), R.randint(4, 12), R.randint(4, 12)
        if len({a, b, c}) == 3 and 2*max(a, b, c) < a+b+c-1: break
    k = (b*b + c*c - a*a) / (2*b*c); al = acos(k)
    return gt('cosregel', f'Een driehoek heeft zijden a = {a}, b = {b} en c = {c}. Bereken ∠A op één decimaal.', a1(al), f'cos A = ({b}² + {c}² − {a}²) : (2 · {b} · {c}) {ca(k, 3)}. Dus ∠A {ca(al, 1)}°.',
              tol=.061, eenheid='°', rtti='T2', fouten=[[a1(180 - al), 'De zijde tegenover de hoek gaat eraf: b² + c² − a².']])
def sr_correctie(R):
    al = R.choice([25, 50, 65, 100, 115, 135, 150]); st = al > 90
    return mc('cosregel', f'In driehoek ABC is ∠A = {al}°. Wat weet je over a²?', ['a² is kleiner dan b² + c²', 'a² is precies b² + c²', 'a² is groter dan b² + c²'], 2 if st else 0,
              f'{al}° is een {"stompe" if st else "scherpe"} hoek. De cosinus is {"negatief, dus er komt iets bij" if st else "positief, dus er gaat iets af"}.', 'R')
def sr_opp(R):
    b, c, al = R.randint(4, 14), R.randint(4, 14), R.choice([x for x in range(25, 150) if abs(x - 90) > 5]); o = .5*b*c*S(al)
    return gt('opp', f'In driehoek ABC is b = {b}, c = {c} en ∠A = {al}°. Bereken de oppervlakte op één decimaal.', a1(o), f'½ · {b} · {c} · sin {al}° {ca(o, 1)}.',
              tol=.061, fouten=[[a1(2*o), 'Vergeet de helft niet.'], [b*c/2, 'Vermenigvuldig nog met de sinus van de hoek.']])
def sr_opp_formule(R):
    n = R.choice(['ABC', 'PQR', 'KLM']); i = R.randrange(3); j, k = [x for x in range(3) if x != i]; a, b, c = n[i].lower(), n[j].lower(), n[k].lower()
    return mc('opp', f'Je kent in driehoek {n} de zijden {b} en {c}. Welke hoek heb je nodig om de oppervlakte met ½ · {b} · {c} · sin(…) te berekenen?', [f'hoek {n[j]}', f'hoek {n[k]}', f'hoek {n[i]}'], 2,
              f'De hoek moet tussen de zijden {b} en {c} liggen. Dat is hoek {n[i]}.', 'R')
def sr_opp_terug(R):
    b, al = R.randint(5, 14), R.randint(30, 75); o = R.randint(20, 60); c = 2*o/(b*S(al))
    return gt('opp', f'Een driehoek heeft oppervlakte {o}. Twee zijden maken een hoek van {al}°. Een van die zijden is {b}. Bereken de andere op één decimaal.', a1(c), f'{o} = ½ · {b} · x · sin {al}°, dus x = {o} : (½ · {b} · sin {al}°) {ca(c, 1)}.',
              tol=.061, rtti='T2', fouten=[[a1(c/2), 'Vergeet de ½ niet.']])
def sr_kies(R):
    q, a, u = R.choice([('∠A = 40°, ∠B = 75° en a = 6. Je zoekt b.', 0, 'a en ∠A zijn een compleet paar: sinusregel.'), ('b = 5, c = 9 en ∠A = 50°. Je zoekt a.', 1, 'Twee zijden en de hoek ertussen: cosinusregel.'),
        ('a = 6, b = 8 en c = 11. Je zoekt ∠C.', 1, 'Drie zijden en geen hoek: cosinusregel.'), ('∠A = 110°, a = 12 en b = 7. Je zoekt ∠B.', 0, 'a en ∠A zijn een compleet paar: sinusregel.'), ('∠C = 90°, a = 5 en b = 9. Je zoekt c.', 2, 'Bij een rechte hoek is Pythagoras genoeg.'),
        ('a = 4, c = 7 en ∠B = 100°. Je zoekt b.', 1, 'Twee zijden en de hoek ertussen: cosinusregel.'), ('∠C = 90°, a = 8 en c = 17. Je zoekt b.', 2, 'Bij een rechte hoek is Pythagoras genoeg.')])
    return mc('kiezen', f'Van driehoek ABC weet je: {q} Welke regel past het best?', ['sinusregel', 'cosinusregel', 'stelling van Pythagoras'], a, u)
def sr_kies_jo(R):
    g = R.choice([55, 70, 105, 120])
    return jo('kiezen', 'Juist of onjuist?', [['Met alleen drie hoeken kun je de lengte van een zijde berekenen.', False], [f'Ken je twee zijden en de hoek van {g}° ertussen, dan begin je met de cosinusregel.', True], ['De sinusregel geldt ook in een rechthoekige driehoek.', True]],
              'Met drie hoeken weet je de vorm, niet de grootte. sin 90° = 1, dus de sinusregel werkt ook bij een rechte hoek.')
def sr_kies_info(R):
    n = R.choice(['ABC', 'PQR', 'KLM', 'DEF']); a, b, c = n.lower()
    return mc('kiezen', f'Bij welke gegevens van driehoek {n} heb je een compleet paar voor de sinusregel?', [f'{a}, {b} en ∠{n[2]}', f'{a}, {b} en ∠{n[0]}', f'{a}, {b} en {c}'], 1, f'Zijde {a} en ∠{n[0]} liggen tegenover elkaar. Dat is een paar.', 'R')
def sr_toren(R):
    al = R.randint(20, 35); be = al + R.randint(12, 25); d = R.choice([20, 30, 40, 50]); bt = d*S(al)/S(be-al); h = bt*S(be)
    return gt('praktijk', f'Je ziet de top van een toren onder een hoek van {al}° met de grond. Je loopt {d} m recht naar de toren toe. Nu is de hoek {be}°. Hoe hoog is de toren? Rond af op één decimaal.', a1(h),
              f'De hoek bij de top is {be}° − {al}° = {be-al}°. De schuine afstand is {d} · sin {al}° : sin {be-al}° {ca(bt, 1)} m. De hoogte is die afstand · sin {be}° {ca(h, 1)} m.', tol=.11, eenheid='m', rtti='T2', fouten=[[a1(bt), 'Dit is de schuine afstand. Vermenigvuldig nog met de sinus.']])
def sr_koers(R):
    k1 = R.randint(2, 12)*5; dk = R.choice([40, 50, 60, 70, 80, 100, 110]); return gt('praktijk', f'Een boot vaart van A naar B met koers {k1:03d}°. Bij B draait hij naar koers {k1+dk:03d}°, naar C. Hoe groot is ∠ABC in driehoek ABC?', 180-dk,
              f'De boot draait {k1+dk}° − {k1}° = {dk}°. Rechtdoor is 180°, dus ∠ABC = 180° − {dk}° = {180-dk}°.', eenheid='°', fouten=[[dk, 'Dit is hoeveel de boot draait. Trek dat af van 180°.']])
def sr_afstand(R):
    a, b, g = R.randint(5, 14), R.randint(5, 14), R.choice([55, 65, 75, 100, 115, 125]); q = a*a+b*b-2*a*b*C(g); x = math.sqrt(q)
    return gt('praktijk', f'Twee schepen vertrekken uit dezelfde haven. Het ene vaart {a} km, het andere {b} km. De hoek tussen de routes is {g}°. Hoe ver zijn ze van elkaar? Rond af op één decimaal.', a1(x),
              f'√({a}² + {b}² − 2 · {a} · {b} · cos {g}°) {ca(x, 1)} km.', tol=.061, eenheid='km', rtti='T2', fouten=[[a1(math.hypot(a, b)), 'Pythagoras geldt alleen bij een hoek van 90°.'], [a1(q), 'Neem nog de wortel.']])

BANK = dict(
    bid='sinusregel-cosinusregel', titel='Sinusregel en cosinusregel', pad='../wiskunde/sinusregel-cosinusregel.html', naam='Sinusregel en cosinusregel', oefen='?tab=oefen',
    jaren=[4, 5, 6], niveaus=['havo', 'vwo'], doelgroep='havo en vwo bovenbouw',
    oms='Zijden, hoeken en oppervlakte berekenen in elke driehoek, met de sinusregel en de cosinusregel. Ook met hoogtes en koersen.',
    lds=[('paar', 'Je weet welke zijde bij welke hoek hoort en kent de sinusregel.'), ('zijde', 'Je kunt met de sinusregel een zijde berekenen.'), ('hoek', 'Je kunt met de sinusregel een hoek berekenen.'),
         ('aantal', 'Je kunt beslissen of er nul, één of twee driehoeken passen.'), ('cosregel', 'Je kunt met de cosinusregel een zijde of een hoek berekenen.'), ('opp', 'Je kunt de oppervlakte berekenen met twee zijden en de hoek ertussen.'),
         ('kiezen', 'Je kunt kiezen welke regel past.'), ('praktijk', 'Je kunt een hoogte, afstand of koers berekenen met een driehoek.')],
    fams=[sr_paar, sr_regel, sr_langste, sr_zijde, sr_zijde2, sr_hoek, sr_sinus_tweemaal, sr_aantal, sr_aantal_stomp, sr_aantal_jo, sr_coszijde, sr_coshoek, sr_correctie, sr_opp, sr_opp_formule, sr_opp_terug, sr_kies, sr_kies_jo, sr_kies_info, sr_toren, sr_koers, sr_afstand])
