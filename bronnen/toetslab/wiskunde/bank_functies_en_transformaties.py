"""Oefentoets bij Functies en transformaties. Velden en werkwijze: zie bronnen/wiskundelab/README.md."""
import math
from banken import mc, gt, jo
from varianten import nl, nz, sg, coef, poly

P = lambda x, y: f'({nl(x)}, {nl(y)})'
xm = lambda p: 'x' if p == 0 else f'x{sg(-p)}'          # x − p
lin = lambda a, b: sg(a, 'x', True) + sg(b)             # ax + b
def hussel(R, goed, fout):
    """Zet het goede antwoord op een willekeurige plek; geeft (opties, index)."""
    o = [goed]
    for f in fout:
        if f not in o: o.append(f)
    o = o[:4]; R.shuffle(o)
    return o, o.index(goed)
def keer(a, t): return f'{coef(a)}{t}'
def veel(c):
    """Veelterm uit coëfficiënten, hoogste macht eerst."""
    n = len(c) - 1; s = ''
    for i, k in enumerate(c):
        if k: s += sg(k, {0: '', 1: 'x', 2: 'x²', 3: 'x³'}[n-i], s == '')
    return s or '0'
def waarde(c, x):
    y = 0
    for k in c: y = y*x + k
    return y
def deel(c, p):
    """Deelt door x − p; geeft (quotiënt, rest)."""
    q = [c[0]]
    for k in c[1:]: q.append(k + p*q[-1])
    return q[:-1], q[-1]
def binnen(b, x):
    """b·x uitgeschreven, met haakjes om een negatief getal."""
    return f'{nl(b)} · {nl(x) if x >= 0 else f"({nl(x)})"}'

# --- domein en bereik ---
def ft_domein(R):
    p, q = nz(R, -7, 7), nz(R, -6, 6)
    o, a = hussel(R, f'x ≥ {nl(p)}', [f'x ≥ {nl(-p)}', f'x ≤ {nl(p)}', f'x ≥ {nl(q)}' if q not in (p, -p) else 'x ≥ 0'])
    return mc('domein', f'Wat is het domein van f(x) = √({xm(p)}){sg(q)}?', o, a, f'Onder de wortel mag geen negatief getal staan: {xm(p)} ≥ 0, dus x ≥ {nl(p)}.', 'T1')
def ft_domein_grens(R):
    b, p = R.choice([2, 3, 4, 5]), nz(R, -6, 6)
    return gt('domein', f'Het domein van f(x) = √({nl(-b*p)}{sg(b, "x")}) is x ≥ a. Bereken a.', p, f'{nl(-b*p)}{sg(b, "x")} ≥ 0 geeft {nl(b)}x ≥ {nl(b*p)}, dus x ≥ {nl(p)}.', tol=.005,
              fouten=[[-p, 'Let op het teken als je het losse getal naar de andere kant brengt.'], [b*p, f'Deel ook nog door {b}.']])
def ft_bereik(R):
    a, p, q = R.choice([-3, -2, 2, 3]), nz(R, -6, 6), nz(R, -6, 6)
    g, f = ('≥', '≤') if a > 0 else ('≤', '≥')
    o, i = hussel(R, f'y {g} {nl(q)}', [f'y {f} {nl(q)}', f'y {g} {nl(-q)}', 'y ≥ 0'])
    return mc('domein', f'Wat is het bereik van f(x) = {keer(a, f"√({xm(p)})")}{sg(q)}?', o, i,
              f'√({xm(p)}) is 0 of groter. Keer {nl(a)} geeft {"0 of groter" if a > 0 else "0 of kleiner"}. Daarna {"+" if q > 0 else "−"} {abs(q)}: y {g} {nl(q)}.', 'T2')

# --- verschuiven ---
def ft_schuif(R):
    c, d = nz(R, -6, 6), nz(R, -6, 6)
    F = lambda c, d: f'g(x) = ({xm(c)})²{sg(d)}'
    o, i = hussel(R, F(c, d), [F(-c, d), F(c, -d), F(d, c)])
    return mc('schuif', f'De grafiek van f(x) = x² schuift {abs(c)} naar {"rechts" if c > 0 else "links"} en {abs(d)} {"omhoog" if d > 0 else "omlaag"}. Welke formule hoort erbij?', o, i,
              f'{abs(c)} naar {"rechts" if c > 0 else "links"}: vervang x door {xm(c)}. {abs(d)} {"omhoog" if d > 0 else "omlaag"}: zet er {"+" if d > 0 else "−"} {abs(d)} achter.', 'T1')
def ft_schuif_punt(R):
    x, y, c, d = nz(R, -5, 5), nz(R, -5, 5), nz(R, -6, 6), nz(R, -5, 5)
    return gt('schuif', f'Het punt A{P(x, y)} ligt op de grafiek van f. Het bijbehorende punt B ligt op de grafiek van g(x) = f({xm(c)}){sg(d)}. Wat is de x-coördinaat van B?', x+c,
              f'{xm(c)} betekent {abs(c)} naar {"rechts" if c > 0 else "links"}: {nl(x)}{sg(c)} = {nl(x+c)}.', tol=.005, fouten=[[x-c, f'Let op: {xm(c)} schuift naar {"rechts" if c > 0 else "links"}.'], [x+d, 'Dat getal schuift omhoog of omlaag, niet opzij.']])

# --- rekken ---
def ft_rek(R):
    b = R.choice([2, 3, 4, 5]); soort = R.choice(['uit', 'in'])
    f = {'xkeer': f'vermenigvuldigen ten opzichte van de x-as met {b}', 'xdeel': f'vermenigvuldigen ten opzichte van de x-as met 1/{b}', 'ykeer': f'vermenigvuldigen ten opzichte van de y-as met {b}', 'ydeel': f'vermenigvuldigen ten opzichte van de y-as met 1/{b}'}
    g = f['xkeer' if soort == 'uit' else 'ydeel']
    o, i = hussel(R, g, [v for v in f.values() if v != g])
    return mc('rek', f'Hoe ontstaat de grafiek van g(x) = {f"{b} · f(x)" if soort == "uit" else f"f({b}x)"} uit die van f?', o, i,
              f'Elke hoogte wordt {b} keer zo groot. De afstand tot de x-as wordt dus {b} keer zo groot.' if soort == 'uit' else f'Voor dezelfde hoogte heb je een x nodig die {b} keer zo klein is. De afstand tot de y-as wordt dus {b} keer zo klein.', 'T1')
def ft_rek_punt(R):
    b = R.choice([2, 3, 4]); x, y = b*nz(R, -3, 3), nz(R, -6, 6)
    return gt('rek', f'Het punt A{P(x, y)} ligt op de grafiek van f. Het bijbehorende punt B ligt op de grafiek van g(x) = f({b}x). Wat is de x-coördinaat van B?', x//b,
              f'{b}x moet {nl(x)} zijn, dus x = {nl(x)} : {b} = {nl(x//b)}. De hoogte blijft {nl(y)}.', tol=.005, fouten=[[x*b, f'Bij f({b}x) wordt x juist {b} keer zo klein.'], [x, 'De hoogte blijft gelijk, maar de x niet.']])

# --- volgorde ---
def ft_volgorde(R):
    a, d = R.choice([2, 3, 4]), nz(R, -5, 5); eerst = R.random() < .5
    s = [f'verschuif {abs(d)} {"omhoog" if d > 0 else "omlaag"}', f'vermenigvuldig ten opzichte van de x-as met {a}']
    if not eerst: s.reverse()
    F = lambda a, d: f'g(x) = {a}x²{sg(d)}'
    o, i = hussel(R, F(a, a*d if eerst else d), [F(a, d if eerst else a*d), F(a, -(a*d if eerst else d)), f'g(x) = {a}(x{sg(d)})²'])
    return mc('volgorde', f'Begin met f(x) = x². Eerst: {s[0]}. Daarna: {s[1]}. Welke formule krijg je?', o, i,
              f'{a} · (x²{sg(d)}) = {a}x²{sg(a*d)}.' if eerst else f'Eerst {a}x². Daarna komt er {"+" if d > 0 else "−"} {abs(d)} achter: {a}x²{sg(d)}.', 'T2')
def ft_volgorde_y(R):
    a, d, y = R.choice([-2, 2, 3, 4]), nz(R, -5, 5), nz(R, -4, 5)
    while y == -d: d = nz(R, -5, 5)
    return gt('volgorde', f'Het punt A(2, {nl(y)}) ligt op de grafiek van f. Verschuif de grafiek eerst {abs(d)} {"omhoog" if d > 0 else "omlaag"}. Vermenigvuldig daarna ten opzichte van de x-as met {nl(a)}. Wat wordt de y-coördinaat van A?', a*(y+d),
              f'Eerst {nl(y)}{sg(d)} = {nl(y+d)}. Daarna {binnen(a, y+d)} = {nl(a*(y+d))}.', tol=.005, rtti='T1', fouten=[[a*y+d, 'Je hebt de volgorde omgedraaid. Verschuif eerst.']])

# --- asymptoten ---
def ft_asym(R):
    while True:
        p, q, a = nz(R, -6, 6), nz(R, -6, 6), R.choice([-4, -3, -2, 2, 3, 4, 5])
        if abs(p) != abs(q): break
    F = lambda p, q: f'x = {nl(p)} en y = {nl(q)}'
    o, i = hussel(R, F(p, q), [F(-p, q), F(q, p), F(p, a) if a != q else F(p, 0)])
    return mc('asym', f'Welke asymptoten heeft de grafiek van f(x) = {nl(a)}/({xm(p)}){sg(q)}?', o, i, f'De noemer is 0 bij x = {nl(p)}. Voor heel grote x wordt de breuk bijna 0 en blijft y = {nl(q)} over.', 'T1')
def ft_asym_breuk(R):
    while True:
        c, q, p, n = R.choice([2, 3, 4]), nz(R, -4, 4), nz(R, -5, 5), nz(R, -9, 9)
        a = q*c
        if a not in (1, -1) and a*p + n != 0: break
    return gt('asym', f'Gegeven is f(x) = ({lin(a, n)})/({lin(c, -c*p)}). De horizontale asymptoot is y = q. Bereken q.', q,
              f'Voor heel grote x tellen de losse getallen bijna niet mee. Dan blijft {nl(a)}x/{c}x = {nl(q)} over.', tol=.005, rtti='T1',
              fouten=[[p, 'Dat is de x waarbij de noemer 0 is. Daar zit de verticale asymptoot.'], [a, f'Deel nog door {c}, het getal voor x in de noemer.'], [0, 'De teller groeit even snel mee. De breuk gaat dus niet naar 0.']])

# --- samengestelde functie ---
def ft_samen(R):
    a, b, c, x = R.choice([-2, 2, 3]), nz(R, -5, 5), nz(R, -5, 5), nz(R, -3, 3)
    g = a*x + b
    return gt('samen', f'Gegeven zijn f(x) = x²{sg(c)} en g(x) = {lin(a, b)}. Bereken f(g({nl(x)})).', g*g + c, f'Eerst g({nl(x)}) = {nl(g)}. Dan f({nl(g)}) = {nl(g*g)}{sg(c)} = {nl(g*g+c)}.', tol=.005,
              fouten=[[a*(x*x+c)+b, f'Je hebt g(f({nl(x)})) berekend. Begin met de binnenste functie: g.'], [(x*x+c)*g, 'Je hebt de uitkomsten vermenigvuldigd. Vul de uitkomst van g in bij f.']])
def ft_samen_formule(R):
    a, b, c = R.choice([2, 3, 4, 5]), nz(R, -6, 6), nz(R, -6, 6)
    o, i = hussel(R, f'({lin(a, b)})²{sg(c)}', [f'{a}(x²{sg(c)}){sg(b)}', f'({lin(a, b)})(x²{sg(c)})', f'{a}x²{sg(b)}{sg(c)}'])
    return mc('samen', f'Gegeven zijn f(x) = x²{sg(c)} en g(x) = {lin(a, b)}. Welke formule hoort bij f(g(x))?', o, i, f'Vervang de x in f door de hele formule van g: ({lin(a, b)})²{sg(c)}.', 'T1')

# --- absolute waarde (vwo) ---
def ft_abs(R):
    a, m, k = R.choice([2, 3, 4]), nz(R, -5, 5), R.choice([1, 2, 3, 4]); c = a*k
    F = lambda u, v: f'x = {nl(min(u, v))} of x = {nl(max(u, v))}'
    o, i = hussel(R, F(m-k, m+k), [f'alleen x = {nl(m+k)}', F(-m-k, -m+k), F(m+k, -m-k) if m+k else F(-1, 1)])
    return mc('abs', f'(vwo) Los op: |{lin(a, -a*m)}| = {c}.', o, i, f'{lin(a, -a*m)} = {c} geeft x = {nl(m+k)}. {lin(a, -a*m)} = −{c} geeft x = {nl(m-k)}.', 'T1')
def ft_abs_knik(R):
    a, m, d = R.choice([2, 3, 4, 5]), nz(R, -6, 6), nz(R, -5, 5)
    return gt('abs', f'(vwo) De grafiek van y = |{lin(a, -a*m)}|{sg(d)} heeft een knik. Wat is de x-coördinaat van de knik?', m, f'De knik zit waar {lin(a, -a*m)} = 0, dus bij x = {nl(m)}.', tol=.005,
              fouten=[[-m, 'Let op het teken: vul je antwoord in tussen de strepen. Daar moet 0 uitkomen.'], [d, 'Dat is de y-coördinaat van de knik.'], [a*m, f'Deel nog door {a}.']])

# --- inverse (vwo) ---
def ft_inv(R):
    a, b = R.choice([2, 3, 4, 5]), nz(R, -7, 7)
    o, i = hussel(R, f'(x{sg(-b)})/{a}', [f'x/{a}{sg(-b)}', f'1/({lin(a, b)})', f'(x{sg(b)})/{a}'])
    return mc('inverse', f'(vwo) Gegeven is f(x) = {lin(a, b)}. Wat is de formule van de inverse f⁻¹(x)?', o, i, f'Verwissel x en y: x = {a}y{sg(b)}. Dan {a}y = x{sg(-b)} en y = (x{sg(-b)})/{a}.', 'T1')
def ft_inv_waarde(R):
    b, k = nz(R, -6, 6), R.choice([-3, -2, 2, 3, 4])
    y = k**3 + b
    return gt('inverse', f'(vwo) Gegeven is f(x) = x³{sg(b)}. Bereken f⁻¹({nl(y)}).', k, f'Zoek de x met x³{sg(b)} = {nl(y)}. Dan is x³ = {nl(k**3)}, dus x = {nl(k)}.', tol=.005, rtti='T2',
              fouten=[[y**3+b, f'Je hebt {nl(y)} in f ingevuld. De inverse gaat de andere kant op.'], [k**3, 'Trek nog de derdemachtswortel.']])

# --- delen en reststelling (vwo) ---
def ft_delen(R):
    while True:
        p, u, v, rest = nz(R, -4, 4), nz(R, -5, 5), nz(R, -6, 6), nz(R, -5, 5)
        c = [1, u-p, v-p*u, rest-p*v]
        q = [1, u, v]; qf, rf = deel(c, -p)   # qf en rf: gedeeld door x + p, de bekende tekenfout
        if all(c) and all(abs(k) != 11 for k in c + qf): break
    o, i = hussel(R, f'{veel(q)}, rest {nl(rest)}', [f'{veel(q)}, rest {nl(-rest)}', f'{veel(qf)}, rest {nl(rf)}', f'{veel([1, u, -v])}, rest {nl(rest)}'])
    return mc('delen', f'(vwo) Deel {veel(c)} door {xm(p)}. Wat is het quotiënt en wat is de rest?', o, i, f'Controleer: ({xm(p)})({veel(q)}){sg(rest)} = {veel(c)}.', 'T2')
def ft_rest(R):
    while True:
        p, c = nz(R, -3, 3), [R.choice([1, 2]), nz(R, -5, 5), nz(R, -6, 6), nz(R, -9, 9)]
        if waarde(c, p): break
    y = waarde(c, p)
    return gt('delen', f'(vwo) Bereken de rest als je P(x) = {veel(c)} deelt door {xm(p)}.', y, f'Volgens de reststelling is de rest P({nl(p)}) = {nl(y)}.', tol=.005,
              fouten=[[waarde(c, -p), f'Je hebt {nl(-p)} ingevuld. {xm(p)} is 0 bij x = {nl(p)}.'], [c[-1], 'Dat is P(0). Vul de x in waarbij de deler 0 is.']])
def ft_factor(R):
    while True:
        a, b, d = nz(R, -4, 4), nz(R, -4, 4), nz(R, -3, 3)
        c = [1, -a-b-d, a*b+a*d+b*d, -a*b*d]
        if all(abs(k) != 11 for k in c): break
    ks = [k for k in (1, -1, 2, -2, 3, -3, 4, -4)]
    ok = [k for k in ks if waarde(c, k) == 0]; nee = [k for k in ks if waarde(c, k)]
    rij = [[f'{xm(k)} is een factor van P(x).', True] for k in R.sample(ok, 1)] + [[f'{xm(k)} is een factor van P(x).', False] for k in R.sample(nee, 2)]
    R.shuffle(rij); g = next(k for k in ok if [f'{xm(k)} is een factor van P(x).', True] in rij)
    return jo('delen', f'(vwo) Gegeven is P(x) = {veel(c)}. Juist of onjuist?', rij, f'{xm(g)} is een factor, want P({nl(g)}) = 0. Bij de andere twee komt er geen 0 uit.', 'T2')

BANK = dict(
    bid='functies-en-transformaties', titel='Functies en transformaties', pad='../wiskunde/functies-en-transformaties.html', naam='Functies en transformaties', oefen='?tab=oefen',
    jaren=[4, 5, 6], niveaus=['havo', 'vwo'], doelgroep='havo/vwo bovenbouw',
    oms='Domein en bereik, verschuiven en rekken, asymptoten en samengestelde functies. Voor vwo ook absolute waarde, inverse functie en polynomen delen.',
    lds=[('domein', 'Je kunt het domein en het bereik van een functie bepalen.'),
         ('schuif', 'Je kunt een grafiek verschuiven en de nieuwe formule geven.'),
         ('rek', 'Je kunt een grafiek rekken ten opzichte van de x-as en de y-as.'),
         ('volgorde', 'Je kunt transformaties in de goede volgorde uitvoeren.'),
         ('asym', 'Je kunt de asymptoten van een gebroken functie vinden.'),
         ('samen', 'Je kunt rekenen met een samengestelde functie.'),
         ('abs', 'Je kunt rekenen met de absolute waarde (vwo).'),
         ('inverse', 'Je kunt de inverse van een functie vinden (vwo).'),
         ('delen', 'Je kunt een polynoom delen en de reststelling gebruiken (vwo).')],
    fams=[ft_domein, ft_domein_grens, ft_bereik, ft_schuif, ft_schuif_punt, ft_rek, ft_rek_punt, ft_volgorde, ft_volgorde_y, ft_asym, ft_asym_breuk, ft_samen, ft_samen_formule,
          ft_abs, ft_abs_knik, ft_inv, ft_inv_waarde, ft_delen, ft_rest, ft_factor])
