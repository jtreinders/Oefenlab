"""Oefentoets bij Rijen en sommen (havo en vwo bovenbouw)."""
from banken import mc, gt
from varianten import nl, ca, sg, nz

SUP = str.maketrans('0123456789-', '⁰¹²³⁴⁵⁶⁷⁸⁹⁻'); SUB = str.maketrans('0123456789-', '₀₁₂₃₄₅₆₇₈₉₋')
def u(n): return 'u' + str(n).translate(SUB)
def h(n): return str(n).translate(SUP)
def haak(x): return f'({nl(x)})' if x < 0 else nl(x)
def rij(l): return '; '.join(nl(x) for x in l)
def kies(R, ld, q, goed, fout, uitleg, rtti='T1'):
    o = [goed] + fout; R.shuffle(o); return mc(ld, q, o, o.index(goed), uitleg, rtti)
def fl(a, *l): return [[w, t] for w, t in l if abs(w - a) > 0.02]

def soort(R):
    a = R.randint(1, 6); k = R.randint(0, 2); v = R.randint(2, 6); r = R.choice([2, 3])
    l = [a + v*n for n in range(4)] if k == 0 else [a * r**n for n in range(4)] if k == 1 else [a + n*n for n in range(4)]
    n = ['rekenkundig', 'meetkundig', 'geen van beide']
    w = [f'Er komt steeds {v} bij.', f'Je vermenigvuldigt steeds met {r}.', 'De verschillen zijn 1, 3 en 5, en delen geeft ook geen vast getal.'][k]
    return mc('herken', f'Welke soort rij is {rij(l)}; …?', n, k, w, 'T1')
def volgende(R):
    r = R.choice([2, 3, 0.5, -2]); a = R.choice([16, 32, 48]) if r == 0.5 else R.randint(1, 5); l = [a * r**n for n in range(5)]
    return gt('herken', f'Bereken de volgende term van de meetkundige rij {rij(l[:4])}; …', l[4], f'De factor is {nl(r)}. {nl(l[3])} · {haak(r)} = {nl(l[4])}.', tol=0.005, fouten=fl(l[4], (2*l[3]-l[2], 'Vermenigvuldig met de factor. Tel niet het verschil op.')))
def rek_term(R):
    s, v, N = R.choice([0, 1]), nz(R, -6, 6), R.randint(12, 40); a = R.randint(2, 30); w = a + v*(N-s)
    return gt('direct', f'Een rekenkundige rij begint met {u(s)} = {a} en {u(s+1)} = {nl(a+v)}. Bereken {u(N)}.', w, f'v = {nl(v)}. Van {s} naar {N} zijn {N-s} stappen: {a} + {N-s} · {haak(v)} = {nl(w)}.', tol=0.005, fouten=fl(w, (a+v*(N-1+s), f'Tel de stappen na: van {s} naar {N} zijn het er {N-s}.')))
def meet_mc(R):
    a, r = R.sample(range(2, 8), 2)
    return kies(R, 'direct', f'Een meetkundige rij begint met u₁ = {a} en heeft factor {r}. Welke formule klopt?', f'uₙ = {a} · {r}ⁿ⁻¹', [f'uₙ = {a} · {r}ⁿ', f'uₙ = {a} + {r} · (n − 1)'], f'Vul n = 1 in: {a} · {r}⁰ = {a}. Dat klopt.', 'R')
def meet_term(R):
    p, pc, N = R.choice([200, 500, 1000]), R.choice([5, 10, 20]), R.randint(3, 6); r = 1 + pc/100; w = p * r**N
    return gt('direct', f'Een bedrag van € {p} groeit elk jaar met {pc}%. Hoeveel euro is het na {N} jaar? Rond af op twee decimalen.', round(w, 2), f'{p} · {nl(r)}{h(N)} {ca(w, 2)}.', tol=0.011, rtti='T2', fouten=fl(w, (p*(1+pc/100*N), 'Het percentage gaat elk jaar over het nieuwe bedrag.')))
def recursie(R):
    a, b, p = R.choice([2, 3, -2]), nz(R, -5, 5), R.randint(1, 6); x = a*p+b; w = a*x+b
    return gt('recursie', f'Gegeven is uₙ₊₁ = {nl(a)} · uₙ{sg(b)} met u₀ = {p}. Bereken u₂.', w, f'u₁ = {nl(a)} · {p}{sg(b)} = {nl(x)} en u₂ = {nl(a)} · {haak(x)}{sg(b)} = {nl(w)}.', tol=0.005, fouten=fl(w, (x, 'Dat is u₁. Vul die waarde nog een keer in.')))
def recursie_mc(R):
    q, b = R.choice([10, 20, 30, 40]), R.choice([25, 60, 80]); f = nl(1-q/100)
    return kies(R, 'recursie', f'Elke week verdwijnt {q}% van de vissen in een vijver. Daarna komen er {b} vissen bij. Welke recursieformule past?', f'uₙ₊₁ = {f} · uₙ + {b}', [f'uₙ₊₁ = {nl(q/100)} · uₙ + {b}', f'uₙ₊₁ = {f} · (uₙ + {b})'], f'Er blijft {100-q}% over, dus keer {f}. Daarna komt {b} erbij.', 'T2')
def twee_rek(R):
    p, d, v, b = R.randint(2, 4), R.randint(3, 6), R.choice([2, 3, 4, 5, -2, -3]), R.randint(1, 20); A, B = b+v*p, b+v*(p+d)
    return gt('twee', f'Van een rekenkundige rij is {u(p)} = {nl(A)} en {u(p+d)} = {nl(B)}. Bereken u₀.', b, f'v = ({nl(B)} − {haak(A)}) : {d} = {nl(v)}. Terug: {nl(A)} − {p} · {haak(v)} = {b}.', tol=0.005, rtti='T2', fouten=fl(b, (A-v*(p-1), f'Van {p} terug naar 0 zijn het {p} stappen.')))
def twee_meet(R):
    r, p, b = R.choice([2, 3, 4, 5]), R.randint(1, 3), R.randint(1, 4); A, B = b*r**p, b*r**(p+2)
    return gt('twee', f'Van een meetkundige rij met positieve termen is {u(p)} = {A} en {u(p+2)} = {B}. Bereken de factor r.', r, f'r² = {B} : {A} = {r*r}, dus r = {r}.', tol=0.005, rtti='T2', fouten=[[r*r, 'Dat is de factor over twee stappen. Trek nog de wortel.']])
def som_rek(R):
    a, v, k = R.randint(1, 9), R.randint(2, 6), R.randint(8, 25); e = a+v*(k-1); S = k*(a+e)/2
    return gt('som_rek', f'Bereken {a} + {a+v} + {a+2*v} + … + {e}.', S, f'Het aantal termen is ({e} − {a}) : {v} + 1 = {k}. De som is ½ · {k} · ({a} + {e}) = {nl(S)}.', tol=0.005, rtti='T2', fouten=fl(S, ((k-1)*(a+e)/2, 'Je telt één term te weinig.'), (k*(a+e), 'Neem nog de helft.')))
def aantal(R):
    s, N = R.choice([0, 1, 3, 5]), R.randint(12, 40)
    return gt('som_rek', f'Hoeveel termen heeft de som {u(s)} + {u(s+1)} + … + {u(N)}?', N-s+1, f'{N} − {s} + 1 = {N-s+1}.', tol=0.005, fouten=[[N-s, 'De eerste term telt ook mee.']])
def som_meet(R):
    a, r = R.randint(2, 5), R.choice([2, 3]); k = R.randint(5, 9 if r == 2 else 7); S = a*(r**k-1)//(r-1)
    return gt('som_meet', f'Gegeven is uₙ = {a} · {r}ⁿ. Bereken u₀ + u₁ + … + {u(k-1)}.', S, f'Er zijn {k} termen. {a} · ({r}{h(k)} − 1) : {r-1} = {S}.', tol=0.005, rtti='T2', fouten=fl(S, (a*(r**(k-1)-1)/(r-1), 'Er is ook een term met n = 0. Tel het aantal termen na.')))
def som_meet_mc(R):
    a, r = R.sample(range(2, 7), 2); k = R.randint(6, 12)
    return kies(R, 'som_meet', f'Een meetkundige rij heeft eerste term {a} en factor {r}. Hoe bereken je de som van de eerste {k} termen?', f'{a} · ({r}{h(k)} − 1) : ({r} − 1)', [f'½ · {k} · ({a} + {r})', f'{a} · {r}{h(k)} : ({r} − 1)'], 'Som = eerste term · (rᵃᵃⁿᵗᵃˡ − 1) : (r − 1).', 'R')
def somteken(R):
    a, b, p = R.randint(2, 4), R.randint(1, 5), R.randint(0, 3); l = [a*k+b for k in range(p, p+4)]; S = sum(l)
    return gt('sigma', f'Bereken Σ ({a}k + {b}) voor k = {p} tot en met k = {p+3}.', S, f'{" + ".join(map(str, l))} = {S}.', tol=0.005, fouten=fl(S, (S-l[-1], 'De laatste term telt ook mee.'), (l[-1], 'Tel alle termen op.')))
def somregel(R):
    n, a, b = R.choice([10, 20, 30, 40]), R.randint(2, 5), R.randint(1, 6); B = n*(n+1)//2; S = a*B+b*n
    return gt('sigma', f'Bereken Σ ({a}k + {b}) voor k = 1 tot en met k = {n}.', S, f'{a} · ½ · {n} · {n+1} + {n} · {b} = {a*B} + {b*n} = {S}.', tol=0.005, rtti='T2', fouten=[[a*B+b, f'De {b} telt {n} keer mee.']])
def oneindig(R):
    r, a = R.choice([(0.5, 6), (0.5, 10), (0.2, 8), (0.2, 12), (0.75, 5), (0.8, 3), (-0.5, 9), (-0.5, 12), (0.6, 4)]); S = a/(1-r)
    return gt('oneindig', f'Een meetkundige reeks heeft eerste term {a} en factor {nl(r)}. Bereken de som van alle oneindig veel termen.', S, f'{a} : (1 − {haak(r)}) = {nl(S)}.', tol=0.006, fouten=fl(S, (a/(1+r), 'In de noemer staat 1 − r.')))
def oneindig_mc(R):
    a = R.randint(2, 9); g = R.choice([0.3, 0.9, -0.4]); f = R.sample([1.1, 2, -1.5, 1, 3], 2)
    return kies(R, 'oneindig', f'Een oneindige meetkundige reeks begint met {a}. Bij welke factor r heeft de reeks een som?', f'r = {nl(g)}', [f'r = {nl(x)}' for x in f], 'De som bestaat alleen als r tussen −1 en 1 ligt.', 'R')
def evenwicht(R):
    a, E = R.choice([0.5, 0.8, 0.75, 0.9, 0.6]), R.choice([20, 40, 60, 80, 100]); b = round(E*(1-a), 2)
    return gt('evenwicht', f'Gegeven is uₙ₊₁ = {nl(a)} · uₙ + {nl(b)}. Bereken het evenwicht.', E, f'E = {nl(a)} · E + {nl(b)}, dus {nl(1-a)} · E = {nl(b)} en E = {E}.', tol=0.005, rtti='T2', fouten=fl(E, (b/a, f'Haal {nl(a)} · E naar links. Dan staat er {nl(1-a)} · E.')))
def evenwicht_mc(R):
    a, E = R.choice([0.4, 0.7, 1.2, 1.5, 2]), R.choice([10, 30, 50]); s = E + R.choice([5, 10]); k = a < 1
    return kies(R, 'evenwicht', f'De rij uₙ₊₁ = {nl(a)} · uₙ{sg(round(E*(1-a), 2))} heeft evenwicht {E}. De rij begint bij u₀ = {s}. Wat gebeurt er op de lange duur?', f'De rij daalt en nadert {E}' if k else 'De rij stijgt steeds verder', ['De rij stijgt steeds verder' if k else f'De rij daalt en nadert {E}', f'De rij blijft {s}'], f'De afstand tot {E} wordt elke stap met {nl(a)} vermenigvuldigd.', 'I')

BANK = dict(
    bid='rijen', titel='Rijen en sommen', pad='../wiskunde/rijen.html', naam='Rijen en sommen', oefen='?tab=oefen',
    jaren=[4, 5, 6], niveaus=['havo', 'vwo'], doelgroep='havo en vwo bovenbouw',
    oms='Rekenkundige en meetkundige rijen, recursie, somformules, somteken, oneindige som en evenwicht.',
    lds=[('herken', 'Je herkent een rekenkundige en een meetkundige rij.'),
         ('direct', 'Je kunt een directe formule opstellen en een term berekenen.'),
         ('recursie', 'Je kunt rekenen met een recursieformule.'),
         ('twee', 'Je kunt een rij vinden als je twee termen weet.'),
         ('som_rek', 'Je kunt de som van een rekenkundige rij berekenen.'),
         ('som_meet', 'Je kunt de som van een meetkundige rij berekenen.'),
         ('sigma', 'Vwo: je kunt een som met het somteken lezen en splitsen.'),
         ('oneindig', 'Vwo: je kunt de som van een oneindige meetkundige reeks berekenen.'),
         ('evenwicht', 'Vwo: je kunt het evenwicht van een rij vinden.')],
    fams=[soort, volgende, rek_term, meet_mc, meet_term, recursie, recursie_mc, twee_rek, twee_meet, som_rek, aantal, som_meet, som_meet_mc, somteken, somregel, oneindig, oneindig_mc, evenwicht, evenwicht_mc])
