#!/usr/bin/env python3
"""Hangt een nieuw wiskundelab aan de site: tegel, Zo leer je dit, beeldbeschrijvingen, logboekconcept, oefentoets en sitemap.
Nogmaals draaien mag: wat er al staat, blijft staan. Zo kun je bij een conflict main nemen en dit opnieuw doen.

Gebruik: python3 bronnen/wiskundelab/inhaken.py gegevens.json [nog-een.json …]

gegevens.json (bewaar het buiten de repository):
  {"id": "logaritmen", "onderwerp": "functies", "schooltype": "havo/vwo", "bouw": "bovenbouw",
   "tekst": "tegeltekst, hoogstens 100 tekens", "zoektekst": "langere omschrijving en zoekwoorden",
   "beelden": ["wat je ziet, voor schermlezers en zoekmachines", "…"],
   "logboek": "Een of twee zinnen voor het openbare logboek.", "pr": 1234}
De titel komt uit meta.json, de leerdoelen uit bronnen/toetslab/wiskunde/bank_*.py (de bank met pad ../wiskunde/<id>.html).
Het kaartplaatje maak je met foto.cjs. "hogeronderwijs": true en "vakken" mogen erbij als de tegel dat nodig heeft."""
import json
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
TOETS = ROOT / 'bronnen/toetslab'
sys.path.insert(0, str(TOETS / 'wiskunde'))
q = lambda t: json.dumps(t, ensure_ascii=False)


def lees(p): return (ROOT / p).read_text(encoding='utf-8')
def schrijf(p, t): (ROOT / p).write_text(t, encoding='utf-8')


def tegel(g, titel):
    p, s = 'site/onderdelen.js', lees('site/onderdelen.js')
    if f'bestand: "wiskunde/{g["id"]}.html"' in s: return
    if len(g['tekst']) > 100: raise SystemExit(f'{g["id"]}: tegeltekst heeft {len(g["tekst"])} tekens (hoogstens 100)')
    ho = ', hogeronderwijs: true' if g.get('hogeronderwijs') else ''
    blok = (f'  {{\n    vak: "wiskunde", onderwerp: {q(g["onderwerp"])},\n    titel: {q(titel)},\n'
            f'    schooltype: {q(g["schooltype"])}, bouw: {q(g["bouw"])}{ho}, kwaliteitsstatus: "ontwikkeling",\n    soort: "Lab",\n'
            f'    tekst: {q(g["tekst"])}, zoektekst: {q(g["zoektekst"])},\n    plaatje: "img/{g["id"]}.jpg",\n    bestand: "wiskunde/{g["id"]}.html"\n  }},\n')
    kop = s.index('/* ================= Natuurkunde =')
    plek = s.rfind(f'vak: "wiskunde", onderwerp: {q(g["onderwerp"])}', 0, kop)
    einde = s.index('\n  },\n', plek) + 6 if plek > 0 else s.rfind('\n  },\n', 0, kop) + 6
    schrijf(p, s[:einde] + blok + s[einde:])


def leren(g, titel, banken):
    p, s = 'site/leren/labs.js', lees('site/leren/labs.js')
    if f"{{ id: '{g['id']}'," in s: return
    if not banken: print(f'{g["id"]}: geen oefentoets gevonden, dus geen Zo leer je dit'); return
    b = ', '.join(f"{{ bank: '{x['bid']}', ld: [{', '.join(repr(i) for i, _ in x['lds'])}] }}" for x in banken)
    regel = f"  {{ id: '{g['id']}', titel: {q(titel)}, vak: 'wiskunde', bestand: '../wiskunde/{g['id']}.html',\n    banken: [{b}] }},\n"
    anker = "  { id: 'construeren',"
    schrijf(p, s.replace(anker, regel + anker, 1))


def lijst(g, titel):
    p = 'bronnen/beeldbeschrijvingen.json'; d = json.loads(lees(p)); d.setdefault(f'wiskunde/{g["id"]}.html', g['beelden'])
    schrijf(p, json.dumps(d, ensure_ascii=False, indent=2) + '\n')
    p = 'overdracht/logboek.json'; d = json.loads(lees(p)); sleutel = f'{g["id"]}-nieuw'
    if not any(x['id'] == sleutel for x in d):
        d.append({'id': sleutel, 'publicatiedatum': None, 'titel': f'Nieuw: {titel}', 'omschrijving': g['logboek'], 'vak': 'wiskunde', 'lab': f'wiskunde/{g["id"]}.html',
                  'onderdeel': None, 'url': None, 'type': 'nieuw', 'prs': [g['pr']] if g.get('pr') else [], 'status': 'concept', 'publicatiebewijs': None,
                  'bewijsbestanden': [f'wiskunde/{g["id"]}.html', 'onderdelen.js']})
    for x in d:
        if x['id'] == sleutel and g.get('pr') and g['pr'] not in x['prs']: x['prs'].append(g['pr'])
    schrijf(p, json.dumps(d, ensure_ascii=False, indent=2) + '\n')


def main(paden):
    from varianten import losse_banken
    alle, draai = losse_banken(), lambda *a: subprocess.run([sys.executable, *map(str, a)], cwd=ROOT, check=True, stdout=subprocess.DEVNULL)
    draai(TOETS / 'wiskunde/varianten.py'); draai(TOETS / 'build.py')
    uit = TOETS / 'out/site/toetslab'
    shutil.copy(uit / 'toetslab.html', ROOT / 'site/toetslab/toetslab.html')
    for f in (uit / 'banken').iterdir(): shutil.copy(f, ROOT / 'site/toetslab/banken' / f.name)
    for pad in paden:
        g = json.loads(Path(pad).read_text(encoding='utf-8'))
        titel = json.loads(lees(f'bronnen/wiskundelab/labs/{g["id"]}/meta.json'))['titel']
        tegel(g, titel); leren(g, titel, [b for b in alle if b['pad'] == f'../wiskunde/{g["id"]}.html']); lijst(g, titel)
        print('ingehaakt', g['id'])
    # Verwante onderdelen staan onder elk lab: daarna alles opnieuw bouwen en bijwerken.
    draai(ROOT / 'tools/over_onderdeel.py'); draai(ROOT / 'bronnen/wiskundelab/bouw.py'); draai(ROOT / 'tools/vindbaarheid_site.py')


if __name__ == '__main__':
    main(sys.argv[1:])
