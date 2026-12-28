"""Oefentoets bij Integreren (vwo bovenbouw)."""
import math
from fractions import Fraction
from banken import mc, gt
from varianten import nl, ca, sg

SUP = str.maketrans('0123456789-', '⁰¹²³⁴⁵⁶⁷⁸⁹⁻'); SUB = str.maketrans('0123456789-', '₀₁₂₃₄₅₆₇₈₉₋')
def grens(a, b, t): return f'∫{str(a).translate(SUB)}{str(b).translate(SUP)} {t} dx'
def mac(c, n):
    k = '' if n == 0 else 'x' if n == 1 else 'x' + str(n).translate(SUP)
    return ('' if c == 1 and k else '−' if c == -1 and k else nl(c)) + k
def kies(R, ld, q, goed, fout, uitleg, rtti='T1'):
    o = [goed] + fout; R.shuffle(o); return mc(ld, q, o, o.index(goed), uitleg, rtti)
def uk(x):
    f = Fraction(x).limit_denominator(100)
    return nl(x) if abs(x*100 - round(x*100)) < 1e-9 else f'{f.numerator}/{f.denominator} {ca(x, 2)}'.replace('-', '−')

def macht_mc(R):
    n, k = R.randint(2, 5), R.choice([1, 2, 3, 4]); a = k * (n + 1)
    return kies(R, 'prim', f'Welke functie is een primitieve van f(x) = {mac(a, n)}?', mac(k, n+1), [mac(a, n+1), mac(a*n, n-1)], f'Exponent 1 omhoog en delen door {n+1}: {a} : {n+1} = {k}. Dus F(x) = {mac(k, n+1)}.')
def stand_mc(R):
    k = R.choice([2, 3, 4, 5, 6]); f, goed, fout = R.choice([('sin x', f'−{k} cos x', [f'{k} cos x', f'{k} sin x']), ('cos x', f'{k} sin x', [f'−{k} sin x', f'{k} cos x']), ('eˣ', f'{k}eˣ', [f'{k}xeˣ', f'{k}eˣ⁺¹']), ('/x', f'{k} ln |x|', [f'−{k}/x²', f'{k}/x²'])])
    return kies(R, 'prim', f'Welke functie is een primitieve van f(x) = {k}{" " if f[0] in "sc" else ""}{f}?', goed, fout, f'Differentieer {goed}: dat geeft {k}{" " if f[0] in "sc" else ""}{f}.', 'R')
def ketting(R):
    k, c, n = R.choice([2, 3, 4, 5]), R.randint(1, 6), R.choice([2, 3, 4]); w = 1 / (k * (n + 1))
    return kies(R, 'ketting', f'Welke functie is een primitieve van f(x) = ({k}x + {c}){str(n).translate(SUP)}?', f'1/{k*(n+1)} · ({k}x + {c}){str(n+1).translate(SUP)}', [f'1/{n+1} · ({k}x + {c}){str(n+1).translate(SUP)}', f'{k}/{n+1} · ({k}x + {c}){str(n+1).translate(SUP)}'], f'Deel door de nieuwe exponent {n+1} en door {k}, de afgeleide van {k}x + {c}.', 'T2')
def ketting_int(R):
    k = R.choice([2, 4, 5]); A = R.choice([1, 2, 3])
    return gt('ketting', f'Bereken de integraal van {"" if A == 1 else A}e^({k}x) van 0 tot 1. Rond af op twee decimalen.', round(A*(math.exp(k)-1)/k, 2), f'Een primitieve is {A}/{k} · e^({k}x). Dus {A}/{k} · (e^{k} − e⁰) {ca(A*(math.exp(k)-1)/k, 2)}.', tol=0.011, rtti='T2', fouten=[[round(A*(math.exp(k)-1), 2), f'Deel nog door {k}.']])
def bep(R):
    a, b = R.choice([(0, 2), (0, 3), (1, 2), (1, 3), (1, 4)]); c = R.randint(1, 5); u = b**3 - a**3 + c*(b-a)
    return gt('bepaald', f'Bereken {grens(a, b, f"(3x² + {c})")}.', u, f'F(x) = x³ + {mac(c, 1)}. F({b}) − F({a}) = {b**3+c*b} − {a**3+c*a} = {u}.', tol=0.005, fouten=[[6*b - 6*a, 'Je hebt gedifferentieerd. Zoek een primitieve.']] if 6*(b-a) != u else None)
def bep_breuk(R):
    b = R.choice([1, 2, 4, 5]); c = R.choice([1, 2, 4]); u = c * b**3 / 3
    return gt('bepaald', f'Bereken {grens(0, b, mac(c, 2))}. Een breuk mag, anders twee decimalen.', u, f'F(x) = {c}/3 · x³, dus de uitkomst is {uk(u)}.', tol=0.006, fouten=[[c * b**3, 'Deel nog door de nieuwe exponent 3.']])
def onder(R):
    b, c = R.choice([3, 6]), R.choice([1, 2]); u = c * b**3 / 6
    return gt('onder', f'De grafiek van f(x) = {mac(c, 2)} − {mac(c*b, 1)} en de x-as sluiten een gebied in. Bereken de oppervlakte.', u, f'De nulpunten zijn 0 en {b}. De integraal is −{nl(u)}, want het gebied ligt onder de x-as. De oppervlakte is {nl(u)}.', tol=0.006, rtti='T2', fouten=[[-u, 'Een oppervlakte is nooit negatief.']])
def onder_mc(R):
    p, q = R.sample(range(2, 10), 2)
    return kies(R, 'onder', f'Een gebied van {p} ligt boven de x-as en een gebied van {q} eronder. Wat is de integraal over beide stukken samen?', nl(p-q), [nl(p+q), nl(q-p)], f'Boven de x-as telt positief, eronder negatief: {p} − {q} = {nl(p-q)}.', 'I')
def tussen(R):
    p = R.randint(-2, 1); d = R.choice([1, 2, 3, 6]); q = p + d; m = R.choice([1, 2, 3]); u = d**3/6
    return gt('tussen', f'Bereken de oppervlakte tussen y = x²{sg(-(p+q)+m, "x")}{sg(p*q)} en y = {mac(m, 1)}. Een breuk mag, anders twee decimalen.', u, f'De snijpunten zijn x = {nl(p)} en x = {nl(q)}. Integreer bovenste − onderste: de oppervlakte is {uk(u)}.', tol=0.006, rtti='T2', fouten=[[-u, 'Doe bovenste − onderste.']])
def tussen_mc(R):
    a, b = R.choice([('x²', 'x'), ('x²', '√x'), ('x³', 'x')])
    return kies(R, 'tussen', f'Welke integraal van 0 tot 1 geeft de oppervlakte tussen y = {a} en y = {b}?', f'∫ ({b} − {a}) dx', [f'∫ ({a} − {b}) dx', f'∫ ({b} + {a}) dx'], f'Vul x = ¼ in: y = {b} ligt boven y = {a}. Het is bovenste − onderste.', 'R')
def wentel(R):
    c, b = R.choice([1, 2, 3]), R.choice([1, 2, 3]); u = math.pi * c*c * b**3 / 3
    return gt('wentel', f'Het gebied onder y = {mac(c, 1)} van x = 0 tot x = {b} draait om de x-as. Bereken de inhoud op twee decimalen.', round(u, 2), f'π · ∫ {mac(c*c, 2)} dx = π · {uk(c*c*b**3/3).split(" ")[0]} {ca(u, 2)}.', tol=0.011, rtti='T2', fouten=[[round(c*c*b**3/3, 2), 'Vermenigvuldig nog met π.']])
def wentel_mc(R):
    f, g = R.choice([('√x', 'x'), ('3x', '9x²'), ('x²', 'x⁴'), ('eˣ', 'e^(2x)'), ('2√x', '4x')])
    return kies(R, 'wentel', f'Het gebied onder y = {f} draait om de x-as. Welke formule geeft de inhoud?', f'π · ∫ {g} dx', [f'2π · ∫ {f} dx', f'π · ∫ {f} dx'], f'Elke doorsnede is een cirkel met straal {f}. De oppervlakte is π · ({f})² = π · {g}.', 'R')
def gem(R):
    b = R.choice([2, 3, 4, 6]); c = R.randint(0, 4); u = b*b/3 + c
    return gt('gemiddeld', f'Bereken de gemiddelde waarde van f(x) = x²{sg(c)} op het interval van 0 tot {b}. Een breuk mag, anders twee decimalen.', u, f'De integraal is {uk(b**3/3 + c*b)}. Deel door de breedte {b}: {uk(u)}.', tol=0.006, fouten=[[b**3/3 + c*b, f'Deel nog door de breedte {b}.'], [b*b/2 + c, 'Neem niet het gemiddelde van begin en eind.']])
def gem_om(R):
    g, b, a = R.randint(3, 9), R.randint(6, 10), R.randint(1, 4)
    return gt('gemiddeld', f'De gemiddelde waarde van f op het interval van {a} tot {b} is {g}. Hoe groot is de integraal van f van {a} tot {b}?', g*(b-a), f'Integraal = gemiddelde · breedte = {g} · {b-a} = {g*(b-a)}.', tol=0.005, rtti='T2', fouten=[[g*b, f'De breedte is {b} − {a} = {b-a}.']])
def trap(R):
    h = R.choice([1, 2, 3, 5]); y = [R.randint(1, 9) for _ in range(4)]; u = h/2*(y[0] + 2*y[1] + 2*y[2] + y[3])
    return gt('benader', f'Metingen met tussenafstand {h}: {", ".join(map(str, y))}. Benader de oppervlakte met de trapeziumregel.', u, f'{h}/2 · ({y[0]} + 2 · {y[1]} + 2 · {y[2]} + {y[3]}) = {nl(u)}.', tol=0.005, fouten=[[h*sum(y), 'De buitenste waarden tellen half mee.']])
def simp(R):
    h = R.choice([1, 3, 6]); y = [R.randint(1, 9) for _ in range(5)]; u = h/3*(y[0] + 4*y[1] + 2*y[2] + 4*y[3] + y[4]); t = h/2*(y[0] + 2*y[1] + 2*y[2] + 2*y[3] + y[4])
    return gt('benader', f'Metingen met tussenafstand {h}: {", ".join(map(str, y))}. Benader de oppervlakte met de regel van Simpson. Rond af op twee decimalen.', u, f'{h}/3 · ({y[0]} + 4 · {y[1]} + 2 · {y[2]} + 4 · {y[3]} + {y[4]}) {ca(u, 2)}.', tol=0.006, rtti='T2', fouten=[[t, 'Dat is de trapeziumregel.']] if abs(t-u) > 0.02 else None)

BANK = dict(
    bid='integreren', titel='Integreren', pad='../wiskunde/integreren.html', naam='Integreren', oefen='?tab=oefen',
    jaren=[5, 6], niveaus=['vwo'], doelgroep='vwo bovenbouw',
    oms='Primitieven, bepaalde integraal, oppervlakte tussen grafieken, omwentelingslichaam, gemiddelde waarde, trapeziumregel en Simpson.',
    lds=[('prim', 'Je kunt een primitieve geven van machten, sin x, cos x, eˣ en 1/x.'),
         ('ketting', 'Je kunt een primitieve geven van een functie van ax + b.'),
         ('bepaald', 'Je kunt een bepaalde integraal berekenen.'),
         ('onder', 'Je kent het verschil tussen een integraal en een oppervlakte.'),
         ('tussen', 'Je kunt de oppervlakte tussen twee grafieken berekenen.'),
         ('wentel', 'Je kunt de inhoud van een omwentelingslichaam berekenen.'),
         ('gemiddeld', 'Je kunt de gemiddelde waarde van een functie berekenen.'),
         ('benader', 'Je kunt een integraal benaderen met de trapeziumregel en de regel van Simpson.')],
    fams=[macht_mc, stand_mc, ketting, ketting_int, bep, bep_breuk, onder, onder_mc, tussen, tussen_mc, wentel, wentel_mc, gem, gem_om, trap, simp])
