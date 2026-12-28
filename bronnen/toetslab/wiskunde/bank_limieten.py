"""Oefentoets bij Limieten en reeksen (vwo bovenbouw en hbo/wo)."""
import math
from fractions import Fraction
from banken import mc, gt
from varianten import nl, ca, sg

SUP = str.maketrans('0123456789-', '⁰¹²³⁴⁵⁶⁷⁸⁹⁻')
def mac(c, n):
    k = '' if n == 0 else 'x' if n == 1 else 'x' + str(n).translate(SUP)
    return ('' if c == 1 and k else '−' if c == -1 and k else nl(c)) + k
def fac(p): return f'x{sg(-p)}'
def lim(p, t): return f'lim (x → {p if isinstance(p, str) else nl(p)}) {t}'
def h(n): return f'({nl(n)})' if n < 0 else nl(n)
def kies(R, ld, q, goed, fout, uitleg, rtti='T1'):
    o = [goed] + [f for f in dict.fromkeys(fout) if f != goed]; R.shuffle(o); return mc(ld, q, o, o.index(goed), uitleg, rtti)
def uk(x):
    f = Fraction(x).limit_denominator(100)
    return nl(x) if abs(x*100 - round(x*100)) < 1e-9 else f'{nl(f.numerator)}/{f.denominator} {ca(x, 2)}'
def fl(a, *l): return [[w, t] for w, t in l if abs(w - a) > 0.02] or None

def begrip(R):
    p, L = R.randint(1, 5), R.randint(2, 9); f = R.choice([w for w in range(1, 10) if w != L])
    return kies(R, 'begrip', f'Als x dichter bij {p} komt, gaat f(x) van links en van rechts naar {L}. Verder is f({p}) = {f}. Wat is de limiet van f(x) voor x → {p}?', nl(L), [nl(f), 'die bestaat niet'], f'Een limiet kijkt naar de weg ernaartoe, niet naar de waarde in het punt zelf. De limiet is {L}.', 'I')
def zijden(R):
    p, a, b = R.randint(1, 4), R.randint(-4, 0), R.randint(1, 5)
    return kies(R, 'begrip', f'Van links gaat f(x) naar {nl(a)} als x → {p}. Van rechts gaat f(x) naar {b}. Wat is de limiet van f(x) voor x → {p}?', 'die bestaat niet', [nl(b), nl((a+b)/2)], 'Links en rechts komen verschillende getallen uit. Er is dan geen limiet.', 'T1')
def invul(R):
    p = R.choice([1, 2, 3]); k = R.choice(['nul', 'inf']); b = p*p if k == 'nul' else R.choice([w for w in range(1, 9) if w != p*p])
    n = p*p - b
    return kies(R, 'begrip', f'Je vult x = {p} in bij (x²{sg(-b)})/({fac(p)}). Wat weet je dan?', 'Er staat 0/0. Je moet eerst herleiden.' if n == 0 else 'De noemer is 0 en de teller niet. Er is geen getal als limiet.', ['De limiet is 0.', 'De noemer is 0 en de teller niet. Er is geen getal als limiet.' if n == 0 else 'Er staat 0/0. Je moet eerst herleiden.'], f'De teller is {nl(n)} en de noemer is 0.', 'T1')
def ontbind(R):
    p = R.choice([-3, -2, -1, 1, 2, 3, 4]); q = R.choice([w for w in range(-5, 6) if w not in (p, 0, -p)]); L = p - q
    return gt('herleid', f'Bereken {lim(p, f"(x²{sg(-(p+q), chr(120))}{sg(p*q)})/({fac(p)})")}.', L, f'De teller is ({fac(p)})({fac(q)}). Na wegstrepen blijft {fac(q)} over. Vul x = {nl(p)} in: {nl(L)}.', tol=0.005, fouten=fl(L, (0, '0/0 is niet hetzelfde als 0. Herleid eerst.'), (-q, f'Vul na het wegstrepen nog x = {nl(p)} in.')))
def verschil(R):
    p = R.randint(2, 9); k = R.choice([1, 2, 3]); L = 2*p*k
    return gt('herleid', f'Bereken {lim(p, f"({mac(k, 2)} − {k*p*p})/(x − {p})")}.', L, f'De teller is {"" if k == 1 else f"{k} · "}(x − {p})(x + {p}). Er blijft {"" if k == 1 else f"{k} · "}(x + {p}) over. Dat gaat naar {L}.', tol=0.005, rtti='T2' if k > 1 else 'T1', fouten=fl(L, (0, '0/0 is niet hetzelfde als 0. Herleid eerst.'), (2*p, f'Vergeet de factor {k} niet.')))
def oneindig(R):
    n = R.choice([1, 2, 3]); a, c = R.choice([2, 3, 4, 6, 9]), R.choice([1, 2, 4, 5]); b, d = R.randint(1, 9), R.randint(1, 9); L = a/c
    return gt('oneindig', f'Bereken {lim("∞", f"({mac(a, n)} + {b})/({mac(c, n)} + {d})")}. Rond af op twee decimalen als dat nodig is.', round(L, 2), f'Alleen de hoogste machten tellen: {a} : {c} = {nl(L)}.', tol=0.006, fouten=fl(L, (round(b/d, 2), 'De losse getallen doen er bij grote x niet toe.'), (round(c/a, 2), 'Je hebt omgekeerd gedeeld.')))
def oneindig_mc(R):
    a, c, b = R.randint(2, 9), R.randint(2, 9), R.randint(1, 9); boven = R.random() < .5
    t = f'({mac(a, 2)} + {b})/({mac(c, 1)} + {b})' if boven else f'({mac(a, 1)} + {b})/({mac(c, 2)} + {b})'
    return kies(R, 'oneindig', f'Wat gebeurt er met {t} als x → ∞?', 'gaat naar ∞' if boven else 'gaat naar 0', [f'gaat naar {a}/{c}', 'gaat naar 0' if boven else 'gaat naar ∞'], f'De hoogste macht staat {"boven" if boven else "onder"} de streep. {"De breuk blijft groeien." if boven else "De noemer wint het."}', 'T1')
def as_v(R):
    c = R.choice([1, 2, 4]); p = R.choice([-5, -3, -2, -1, 1, 2, 3, 5]); a = R.randint(1, 6); b = R.choice([w for w in range(1, 10) if a*p + w != 0])
    return gt('asymptoot', f'Welke verticale asymptoot heeft f(x) = ({mac(a, 1)} + {b})/({mac(c, 1)}{sg(-c*p)})? Geef het getal: x = …', p, f'De noemer is 0 als x = {nl(p)}. De teller is daar niet 0.', tol=0.005, fouten=fl(p, (-p, 'Let op het teken.')))
def as_mc(R):
    p, q, a = *R.sample(range(1, 7), 2), R.randint(2, 5)
    return kies(R, 'asymptoot', f'Welke asymptoten heeft f(x) = ({mac(a, 1)} − {q})/(x − {p})?', f'x = {p} en y = {a}', [f'x = {a} en y = {p}', f'x = {q} en y = {a}'] if q != p else [f'x = {a} en y = {p}'], f'De noemer is 0 bij x = {p}. Voor grote x gaat f(x) naar {a}.', 'T2') if a*p != q else as_mc(R)
def standaard(R):
    k, m = R.sample([2, 3, 4, 5, 6, 8], 2); t = R.choice([f'sin({k}x)', f'(e^({k}x) − 1)', f'ln(1 + {k}x)', f'tan({k}x)']); L = k/m
    return gt('standaard', f'Bereken {lim(0, f"{t}/({m}x)")}. Rond af op twee decimalen als dat nodig is.', round(L, 2), f'{t}/({k}x) gaat naar 1. Dus de limiet is {k} : {m} = {uk(L)}.', tol=0.006, rtti='T2', fouten=fl(L, (1, 'Binnenin staat niet hetzelfde als in de noemer.'), (0, '0/0 is niet hetzelfde als 0.'), (round(m/k, 2), 'Je hebt omgekeerd gedeeld.')))
def standaard_mc(R):
    k = R.randint(2, 9); a, b = R.choice([(f'sin({k}x)/({k}x)', '1'), (f'sin({k}x)/x', str(k)), (f'(e^({k}x) − 1)/x', str(k)), (f'sin x/({k}x)', f'1/{k}'), (f'ln(1 + {k}x)/({k}x)', '1')])
    return kies(R, 'standaard', f'Naar welk getal gaat {a} als x → 0?', b, [o for o in ('0', '1', str(k), f'1/{k}') if o != b][:3], 'sin(u)/u, (eᵘ − 1)/u en ln(1 + u)/u gaan naar 1 als u naar 0 gaat.')
def sprong(R):
    p, b, m = R.choice([1, 2, 3]), R.randint(-3, 5), R.choice([1, 2, 3, 4]); L = p*p + b; a = L - m*p
    return gt('sprong', f'f(x) = x²{sg(b)} als x < {p} en f(x) = {mac(m, 1)} + a als x ≥ {p}. Voor welke a heeft de grafiek geen sprong?', a, f'Van links gaat f(x) naar {nl(L)}, van rechts naar {m*p} + a. Dus a = {nl(a)}.', tol=0.005, rtti='T2', fouten=fl(a, (L, f'Trek {m*p} er nog af.')))
def sprong_mc(R):
    p, a, b = R.randint(1, 3), R.randint(1, 4), R.randint(1, 5); s = R.random() < .5; L = a*p + b; c = L - p*p + (0 if s else R.choice([1, 2, -2]))
    return kies(R, 'sprong', f'f(x) = {mac(a, 1)} + {b} als x < {p} en f(x) = x²{sg(c)} als x ≥ {p}. Is f continu in x = {p}?', 'ja, want links en rechts komt hetzelfde uit' if s else 'nee, want links en rechts komt iets anders uit', ['nee, want links en rechts komt iets anders uit' if s else 'ja, want links en rechts komt hetzelfde uit', 'nee, want er zijn twee formules'], f'Van links: {nl(L)}. Van rechts: {nl(p*p+c)}.')
def hop(R):
    k = R.randint(2, 6); t, L, u = R.choice([(f'(1 − cos({k}x))/x²', k*k/2, f'Twee keer differentiëren geeft {k*k} · cos({k}x)/2'), (f'(e^({k}x) − 1)/sin x', k, f'Differentiëren geeft {k} · e^({k}x)/cos x'), (f'(e^({k}x) − 1 − {k}x)/x²', k*k/2, f'Twee keer differentiëren geeft {k*k} · e^({k}x)/2')])
    return gt('hopital', f'Bereken {lim(0, t)} met de regel van l’Hôpital.', L, f'{u}. Vul x = 0 in: {nl(L)}.', tol=0.005, rtti='T2', fouten=fl(L, (0, '0/0 is niet hetzelfde als 0.'), (k*k, 'Deel nog door 2.')))
def hop_mc(R):
    k = R.randint(2, 5); goed, a, b = R.choice([(f'(x² − {k*k})/(x − {k}) bij x = {k}', f'(x² + 1)/(x + {k}) bij x = {k}', f'{k}/x bij x = 0'), (f'sin({k}x)/x bij x = 0', f'cos({k}x)/x bij x = 0', f'(x + {k})/(x² + 1) bij x = 0'), (f'(e^({k}x) − 1)/x bij x = 0', f'e^({k}x)/x bij x = 0', f'x/({k} + x) bij x = 0')])
    return kies(R, 'hopital', 'Bij welke limiet mag je de regel van l’Hôpital gebruiken?', goed, [a, b], 'De regel mag alleen als invullen 0/0 of ∞/∞ geeft.', 'I')
def conv(R):
    p = R.choice([2, 3, 4]); k = R.randint(2, 9)
    goed = R.choice([f'Σ 1/n{str(p).translate(SUP)}', f'Σ (1/{k})ⁿ']); fout = R.sample(['Σ 1/n', 'Σ 1/√n', f'Σ n/(n + {k})', f'Σ (1 + 1/{k})ⁿ'], 2)
    return kies(R, 'reeks', 'Welke reeks convergeert? De reeksen lopen van n = 1 tot oneindig.', goed, fout, '1/nᵖ convergeert als p groter is dan 1. Een meetkundige reeks convergeert als r tussen −1 en 1 ligt.', 'T1')
def verh(R):
    a, b = R.sample(range(2, 8), 2); m = R.choice(['n · ', 'n² · ']); L = a/b
    return gt('reeks', f'Bij de reeks met termen {m}({a}/{b})ⁿ doe je de verhoudingstest. Naar welk getal L gaat term n + 1 gedeeld door term n? Rond af op twee decimalen.', round(L, 2), f'(n + 1)/n gaat naar 1, dus L = {a} : {b} = {uk(L)}. De reeks {"convergeert" if L < 1 else "divergeert"}.', tol=0.006, rtti='T2', fouten=fl(L, (round(b/a, 2), 'Deel de nieuwe term door de vorige.')))
def som_oneindig(R):
    a, n = R.choice([(3, 1), (6, 1), (12, 2), (4, 2), (9, 1)]); r = R.choice([Fraction(1, 2), Fraction(1, 3), Fraction(1, 4), Fraction(2, 5)]); S = float(a/(1-r))
    return gt('reeks', f'Een meetkundige reeks begint met {a} en elke term is {r} keer de vorige. Naar welk getal gaat de som? Rond af op twee decimalen.', round(S, 2), f'De som is {a} : (1 − {r}) {"= " + nl(S) if abs(S*100-round(S*100)) < 1e-9 else ca(S, 2)}.', tol=0.011, fouten=fl(S, (float(a*(1-r)), 'Deel door 1 − r.')))
def straal(R):
    k = R.randint(2, 9); a = R.randint(1, 5); t, L = R.choice([(f'(x − {a})ⁿ/{k}ⁿ', k), (f'n · (x − {a})ⁿ/{k}ⁿ', k), (f'(x − {a})ⁿ/(n · {k}ⁿ)', k), (f'{k}ⁿ · (x − {a})ⁿ', 1/k)])
    return gt('straal', f'Bereken de convergentiestraal R van Σ {t}. Rond af op twee decimalen als dat nodig is.', round(L, 2), f'De verhoudingstest geeft |x − {a}| < {k if L > 1 else f"1/{k}"}. Dus R = {uk(L)}.', tol=0.006, rtti='T2', fouten=fl(L, (round(1/L, 2), 'Je hebt het getal omgekeerd.'), (a, 'Dat is het midden.')))
def straal_mc(R):
    a, r = R.randint(-3, 5), R.randint(1, 6)
    return kies(R, 'straal', f'Een machtreeks heeft midden x = {nl(a)} en convergentiestraal {r}. Tussen welke waarden convergeert de reeks zeker?', f'tussen {nl(a-r)} en {nl(a+r)}', [f'tussen {nl(-r)} en {r}', f'tussen {nl(a)} en {nl(a+r)}', f'tussen {nl(a-2*r)} en {nl(a+2*r)}'], f'Ga {r} naar links en {r} naar rechts van {nl(a)}.')
def tay_c(R):
    k = R.randint(2, 6); f, c, u = R.choice([(f'e^({k}x)', k*k/2, f'f″(0) = {k*k}'), (f'cos({k}x)', -k*k/2, f'f″(0) = −{k*k}'), (f'ln(1 + {k}x)', -k*k/2, f'f″(0) = −{k*k}')])
    return gt('taylor', f'Welk getal staat voor x² in de reeks van Maclaurin van f(x) = {f}?', c, f'{u}. Deel door 2! = 2: {nl(c)}.', tol=0.005, rtti='T2', fouten=fl(c, (2*c, 'Deel nog door 2!.'), (-c, 'Let op het teken.')))
def tay_mc(R):
    k = R.randint(2, 5); f, g, *w = R.choice([(f'e^({k}x)', f'1 + {k}x + {nl(k*k/2)}x²', f'1 + {k}x + {k*k}x²', f'1 + x + ½x²'), (f'cos({k}x)', f'1 − {nl(k*k/2)}x²', f'1 − {k*k}x²', f'{k}x − {nl(k*k/2)}x²'), (f'ln(1 + {k}x)', f'{k}x − {nl(k*k/2)}x²', f'1 + {k}x − {nl(k*k/2)}x²', f'{k}x − {k*k}x²')])
    return kies(R, 'taylor', f'Welke veelterm van graad 2 past het best bij f(x) = {f} rond x = 0?', g, w, 'Neem f(0), f′(0) en f″(0) : 2.', 'T1')
def tay_w(R):
    x = R.choice([.1, .2, .3, .4, .5]); f, u, e = R.choice([(f'e^{nl(x)}', 1 + x + x*x/2, f'1 + {nl(x)} + {nl(x)}²/2'), (f'cos {nl(x)}', 1 - x*x/2, f'1 − {nl(x)}²/2'), (f'ln {nl(1+x)}', x - x*x/2, f'{nl(x)} − {nl(x)}²/2')]); u = round(u, 3)
    return gt('taylor', f'Benader {f} met de reeks van Maclaurin tot en met x². Geef drie decimalen.', u, f'{e} = {nl(u)}.', tol=0.0006, rtti='T1', fouten=[[round(u + (x*x/2 if f[0] == 'e' else -x*x/2), 3), 'Deel het kwadraat door 2.']])

BANK = dict(
    bid='limieten', titel='Limieten en reeksen', pad='../wiskunde/limieten.html', naam='Limieten en reeksen', oefen='?tab=oefen',
    jaren=[5, 6], niveaus=['vwo'], doelgroep='vwo bovenbouw en hbo/wo',
    oms='Limieten berekenen, asymptoten, continuïteit en standaardlimieten. Voor hbo/wo ook convergentie, machtreeksen en Taylor.',
    lds=[('begrip', 'Je weet wat een limiet is en wanneer die niet bestaat.'),
         ('herleid', 'Je kunt een limiet met 0/0 berekenen door te herleiden.'),
         ('oneindig', 'Je kunt een limiet voor x naar oneindig berekenen.'),
         ('asymptoot', 'Je kunt asymptoten vinden met limieten.'),
         ('standaard', 'Je kunt een standaardlimiet gebruiken.'),
         ('sprong', 'Je kunt nagaan of een functie ergens een sprong heeft.'),
         ('hopital', 'Hbo/wo: je kunt de regel van l’Hôpital gebruiken.'),
         ('reeks', 'Hbo/wo: je kunt onderzoeken of een reeks convergeert.'),
         ('straal', 'Hbo/wo: je kunt de straal van een machtreeks bepalen.'),
         ('taylor', 'Hbo/wo: je kunt een functie benaderen met een reeks van Maclaurin.')],
    fams=[begrip, zijden, invul, ontbind, verschil, oneindig, oneindig_mc, as_v, as_mc, standaard, standaard_mc, sprong, sprong_mc, hop, hop_mc, conv, verh, som_oneindig, straal, straal_mc, tay_c, tay_mc, tay_w])
