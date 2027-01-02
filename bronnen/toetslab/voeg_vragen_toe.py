#!/usr/bin/env python3
"""Voegt vragen toe aan bestaande banken in src/banken/. Gebruik: python3 bronnen/toetslab/voeg_vragen_toe.py vragen.py [--proef]
vragen.py is een kort Python-bestand met regels als:
  bank('warmte')
  mc('fasen','T1','Vraag?',['goed','fout','fout'],'Uitleg.')
  getal('kelvin','T1','Vraag?', 22+273, 'K', 'K = °C + 273 = 22 + 273 = 295 K.', fout=[(-251,'Je trok 273 af.')])
Het antwoord van getal is een berekening: het script rekent die uit en controleert of de uitkomst in de uitleg staat.
De berekening zelf komt in tests/nagerekend.json, zodat de tests het antwoord opnieuw uitrekenen. Schrijf bij de technieklabs dus een som, geen los getal.
soort('R','id1 id2') verbetert de code van bestaande vragen en klaar() zet soorten:true (zie LEESMIJ.txt, Weten, Toepassen of Inzicht).
Bij de wiskundebanken uit de generator komen die twee in wiskunde/soorten.json; draai daarna wiskunde/varianten.py en rekenen/maak.py.
Elke vraag krijgt een vrij id (bij1, bij2, ...). niv=['havo'] beperkt een vraag tot die niveaus.
De drie onderbouwbanken voor talen hebben leerjaren: geef daar jaar=1 of jaar=2 mee."""
import ast, json, re, sys
from pathlib import Path
BANKEN = Path(__file__).resolve().parent / 'src/banken'
REKEN = Path(__file__).resolve().parent / 'tests/nagerekend.json'
SOORTEN = Path(__file__).resolve().parent / 'wiskunde/soorten.json'  # codes van de banken uit de generator
regels, huidig, sommen = {}, None, {}
fouten = []
def bank(naam):
    global huidig; huidig = naam; regels.setdefault(naam, [])
js = lambda x: json.dumps(x, ensure_ascii=False)
def voeg(ld, rtti, type, q, rest, uitleg, niv=None, ctx=None, jaar=None):
    if rtti not in ('R', 'T1', 'T2', 'I'): fouten.append(f'{huidig}: rtti {rtti}')
    d = dict(rtti=rtti, ld=ld, type=type, q=q, **rest)
    if niv: d['niv'] = niv
    if ctx: d['ctx'] = ctx
    if jaar: d.update(jaren=[jaar], ftag=ld, vaard='kennen')
    d['uitleg'] = uitleg
    regels[huidig].append(d)
def mc(ld, rtti, q, opts, uitleg, vast=None, **k):
    """De eerste optie is goed; vast=i zet de volgorde vast met antwoord i."""
    if len(set(opts)) != len(opts): fouten.append(f'{huidig}: dubbele optie bij {q}')
    voeg(ld, rtti, 'mc', q, dict(opts=opts, a=0) if vast is None else dict(opts=opts, a=vast, vast=1), uitleg, **k)
def mm(ld, rtti, q, goed, fout, uitleg, **k):
    voeg(ld, rtti, 'mm', q + ' Kies alle goede antwoorden.', dict(opts=goed + fout, a=list(range(len(goed))), p=2), uitleg, **k)
def jo(ld, rtti, q, rij, uitleg, **k): voeg(ld, rtti, 'jo', q, dict(rij=[list(r) for r in rij], p=2), uitleg, **k)
def volgorde(ld, rtti, q, items, uitleg, **k): voeg(ld, rtti, 'volgorde', q, dict(items=items, p=2), uitleg, **k)
def koppel(ld, rtti, q, paren, uitleg, extra=None, **k):
    if len({b for _, b in paren}) != len(paren): fouten.append(f'{huidig}: dubbele rechterkant bij {q}')
    voeg(ld, rtti, 'koppel', q, dict(paren=[list(p) for p in paren], p=2, **(dict(extra=extra) if extra else {})), uitleg, **k)
def woord(ld, rtti, q, goed, uitleg, **k): voeg(ld, rtti, 'woord', q, dict(a=goed), uitleg, **k)
def open_(ld, rtti, q, model, punten, uitleg, **k):
    voeg(ld, rtti, 'open', q, dict(model=model, punten=[[t, 1] for t in punten], p=len(punten)), uitleg, **k)
def getal(ld, rtti, q, a, eenheid, uitleg, tol=None, fout=None, **k):
    a = float(a); tol = abs(a) * .01 if tol is None else tol
    kaal = re.sub(r'(?<=\d)[ \u00a0](?=\d{3}(?!\d))', '', uitleg.replace('−', '-'))
    sup = str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹⁻', '0123456789-')
    waarden = [float(m[1].replace(',', '.')) * (10.0 ** int(m[2].translate(sup)) if m[2] else 1)
               for m in re.finditer(r'(-?\d+(?:,\d+)?)(?: ?[·×] ?10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+))?', kaal)]
    if not any(abs(w - a) <= max(tol, abs(a) * .006) for w in waarden + [-w for w in waarden]): fouten.append(f'{huidig}: {a:g} staat niet in de uitleg bij: {q}')
    for f, t in fout or []:
        if abs(f - a) <= tol: fouten.append(f'{huidig}: foutantwoord {f} valt binnen de marge bij: {q}')
    schoon = lambda x: int(x) if float(x).is_integer() and abs(x) < 1e15 else float(f'{x:.6g}')
    voeg(ld, rtti, 'getal', q, dict(reken=True, a=schoon(a), tol=schoon(max(tol, abs(a) * 1e-6)), eenheid=eenheid,
         **(dict(fouten=[[schoon(f), t] for f, t in fout]) if fout else {})), uitleg, **k)

codes, af, gen_codes = [], set(), json.loads(SOORTEN.read_text(encoding='utf-8'))
def soort(rtti, ids):
    """Verbetert de rtti-code van bestaande vragen: soort('R', 'eh04 eh05')."""
    if rtti not in ('R', 'T1', 'T2', 'I'): fouten.append(f'{huidig}: rtti {rtti}')
    codes.extend((huidig, i, rtti) for i in ids.split())
def klaar():
    """De bank is nagelopen op Weten, Toepassen en Inzicht."""
    af.add(huidig)
def hercodeer(naam, t):
    gemaakt = 'wiskunde/varianten.py' in t[:900] or 'rekenen/maak.py' in t[:900]
    for b, i, rtti in codes:
        if b != naam: continue
        if gemaakt and not i.startswith('bij'):
            if not re.search(r'''\bid['"]?: ?['"]''' + re.escape(i) + r'''['"]''', t): fouten.append(f'{naam}: vraag {i} niet gevonden')
            if naam not in af and naam not in gen_codes: fouten.append(f'{naam}: soort() bij een bank uit de generator vraagt ook klaar()')
            gen_codes.setdefault(naam, {})[i] = rtti; continue
        t, n = re.subn(r'''(?m)^(.*?\bid: ?(['"])''' + re.escape(i) + r'''\2.*?\brtti: ?(['"]))(?:R|T1|T2|I)(?=\3)''', lambda m: m[1] + rtti, t)
        if not n: t, n = re.subn(r'''(?m)^(\s*[A-Z]\w*\((['"])''' + re.escape(i) + r'''\2, ?(['"]))(?:R|T1|T2|I)(?=\3)''', lambda m: m[1] + rtti, t)  # korte vorm W('eg01','T1',...)
        if n != 1: fouten.append(f'{naam}: vraag {i} met rtti {n} keer gevonden')
    if naam in af and not re.search(r'\bsoorten: ?true', t):
        if gemaakt: gen_codes.setdefault(naam, {})
        else:
            t, n = re.subn(r'''(\bid: ?(['"])''' + re.escape(naam) + r'''\2,)''', r'\1 soorten:true,', t, count=1)
            if n != 1: fouten.append(f'{naam}: id van de bank niet gevonden')
    return t

def main():
    bron = Path(sys.argv[1]); tekst = bron.read_text(encoding='utf-8')
    for knoop in ast.walk(ast.parse(tekst)):
        if isinstance(knoop, ast.Call) and getattr(knoop.func, 'id', '') == 'getal':
            sommen[ast.literal_eval(knoop.args[2])] = ast.unparse(knoop.args[3])
    exec(compile(tekst, str(bron), 'exec'), globals())
    nieuw, reken = {}, json.loads(REKEN.read_text(encoding='utf-8')) if REKEN.exists() else {}
    for naam, rij in regels.items():
        pad = BANKEN / f'{naam}.vragen.js'; t = hercodeer(naam, pad.read_text(encoding='utf-8'))
        if not rij: nieuw[pad] = t; continue
        einden = list(re.finditer(r',?\s*\n\s*\]\)?\s*,?\s*\n\s*\}\);', t))
        push = not einden and re.search(r'\n(?=(?:window\.)?TOETSLAB\.\w+\([\s\S]*,vragen\}\);)', t)  # banken met vragen.push(...) en leerjaren
        if push and not all('jaren' in d for d in rij): fouten.append(f'{naam}: geef jaar=1 of jaar=2 mee'); continue
        if len(einden) != 1 and not push: fouten.append(f'{naam}: einde van de vragenlijst niet gevonden'); continue
        n = max([int(x) for x in re.findall(r"id: ?['\"]bij(\d+)['\"]", t)] + [0]); uit = []
        zwaar = 'moeilijkheid:' in t
        for d in rij:
            if js(d['q'])[1:-1] in t and d['type'] != 'jo' and not d.get('ctx'): fouten.append(f"{naam}: vraag bestaat al: {d['q']}")
            if not re.search(r"(?:id: ?|\[)['\"]" + re.escape(d['ld']) + r"['\"]", t): fouten.append(f"{naam}: onbekend leerdoel {d['ld']}")
            n += 1
            if zwaar: d = {'moeilijkheid': dict(R=1, T1=1, T2=2, I=3)[d['rtti']], **d}
            if d['type'] == 'getal' and re.search(r'[a-z*/+-]', sommen[d['q']].lstrip('-').replace('e', '')): reken.setdefault(naam, {})[f'bij{n}'] = sommen[d['q']]
            uit.append(f" {{id:'bij{n}'," + ','.join(f'{k}:{js(v)}' for k, v in d.items()) + '}')
        if push: nieuw[pad] = t[:push.start()] + '\nvragen.push(\n' + ',\n'.join(uit) + '\n);' + t[push.start():]; continue
        i = einden[0]; kern = re.sub(r'^,?', '', i[0], count=1)
        nieuw[pad] = t[:i.start()] + ('\n' if t[:i.start()].endswith('[') else ',\n') + ',\n'.join(uit) + kern + t[i.end():]
    if fouten: print('\n'.join(fouten)); sys.exit(1)
    if '--proef' not in sys.argv:
        SOORTEN.write_text('{\n' + ',\n'.join(f' {js(b)}:{js(c)}' for b, c in sorted(gen_codes.items())) + '\n}\n', encoding='utf-8')
        for pad, t in nieuw.items(): pad.write_text(t, encoding='utf-8')
        REKEN.write_text(json.dumps(reken, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    print(sum(map(len, regels.values())), 'vragen in', len(regels), 'banken', '(proef)' if '--proef' in sys.argv else 'toegevoegd')
if __name__ == '__main__': main()
