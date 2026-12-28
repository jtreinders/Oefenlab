#!/usr/bin/env python3
"""Bouwt de tussenpagina's van de talen (Grammatica per onderwerp, Spelling per onderwerp, ...) uit site/onderdelen.js.

    python3 bronnen/tussenpaginas/bouw.py           # schrijft de pagina's
    python3 bronnen/tussenpaginas/bouw.py --check   # controleert of ze actueel zijn

Een onderwerp in VAKKEN met `tussenpagina: "<bestand>"` staat niet los op de startpagina (wel in de zoekresultaten).
De onderdelen van dat onderwerp staan op de tussenpagina. De tussenpagina zelf heeft een gewone tegel in onderdelen.js.
Nieuw lab bij zo'n onderwerp? Zet de tegel in onderdelen.js en draai dit script opnieuw.
"""
import json
import subprocess
import sys
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SITE = ROOT / 'site'
sys.path.insert(0, str(ROOT / 'tools'))
from over_onderdeel import voeg_toe as over_onderdeel  # noqa: E402

# bestand: (grote knop bovenaan: tekst, bestand), inleiding, <title>, description
PAGINAS = {
    'engels/overzicht/grammatica.html': (('Alle onderdelen in één lab', 'engels/grammatica/index.html'), 'Kies één onderwerp uit de Engelse grammatica.',
        'Engelse grammatica per onderwerp', 'Kies een onderwerp uit de Engelse grammatica: werkwoorden, woordsoorten of zinsbouw. Elk onderwerp heeft uitleg en oefeningen.'),
    'frans/overzicht/grammatica.html': (('Alle onderdelen in één lab', 'frans/grammatica/index.html'), 'Kies één onderwerp uit de Franse grammatica.',
        'Franse grammatica per onderwerp', 'Kies een onderwerp uit de Franse grammatica: werkwoorden, woordsoorten of zinsbouw. Elk onderwerp heeft uitleg en oefeningen.'),
    'duits/overzicht/grammatica.html': (('Alle onderdelen in één lab', 'duits/grammatica/index.html'), 'Kies één onderwerp uit de Duitse grammatica.',
        'Duitse grammatica per onderwerp', 'Kies een onderwerp uit de Duitse grammatica: werkwoorden, woordsoorten, zinsbouw, spelling of getallen. Elk onderwerp heeft uitleg en oefeningen.'),
    'nederlands/overzicht/werkwoorden.html': (('Alles over spelling in één lab', 'nederlands/spelling/index.html'), 'Kies wat je wilt oefenen met werkwoorden.',
        'Werkwoorden en werkwoordspelling per onderwerp', 'Kies een onderwerp over werkwoorden: persoonsvorm, verleden tijd, voltooid deelwoord, gebiedende wijs en meer.'),
    'nederlands/overzicht/woordsoorten.html': (('Alles over grammatica in één lab', 'nederlands/grammaticalab/index.html'), 'Kies een woordsoort om te oefenen.',
        'Woordsoorten per onderwerp', 'Kies een woordsoort: zelfstandig naamwoord, lidwoord, werkwoord, voorzetsel, voornaamwoord en meer. Met uitleg en oefeningen.'),
    'nederlands/overzicht/zinsbouw.html': (('Alles over grammatica in één lab', 'nederlands/grammaticalab/index.html'), 'Kies een zinsdeel of een soort zin om te oefenen.',
        'Zinsdelen en zinsbouw per onderwerp', 'Kies een zinsdeel of zinssoort: persoonsvorm, onderwerp, gezegde, voorwerpen en samengestelde zinnen. Met uitleg en oefeningen.'),
    'nederlands/overzicht/spelling.html': (('Alles over spelling in één lab', 'nederlands/spelling/index.html'), 'Kies één onderwerp uit de spelling.',
        'Spelling per onderwerp', 'Kies een spellingonderwerp: d of t, meervouden, verkleinwoorden, hoofdletters, leestekens, tussenletters en meer.'),
    'nederlands/overzicht/formuleren-en-stijl.html': (('Alles over spelling en stijl in één lab', 'nederlands/spelling/index.html'), 'Kies wat je wilt oefenen met formuleren, woorden of stijl.',
        'Formuleren en stijl per onderwerp', 'Kies een onderwerp over formuleren, woorden of stijl: verwijswoorden, zinsopbouw, beeldspraak, stijlfiguren en meer.'),
}


def catalogus():
    js = f"global.window={{}};require({json.dumps(str(SITE / 'onderdelen.js'))});console.log(JSON.stringify({{v:window.VAKKEN,o:window.ONDERDELEN}}))"
    d = json.loads(subprocess.run(['node', '-e', js], capture_output=True, text=True, check=True).stdout)
    return d['v'], d['o']


def pagina(rel, vakken, onderdelen):
    (knop, doel), inleiding, titel, beschrijving = PAGINAS[rel]
    tegel = next(o for o in onderdelen if o['bestand'] == rel)
    vak = next(v for v in vakken if v['id'] == tegel['vak'])
    groepen = [w for w in vak['onderwerpen'] if w.get('tussenpagina') == rel]
    blokken = []
    for w in groepen:
        labs = [o for o in onderdelen if o['vak'] == vak['id'] and o['onderwerp'] == w['id']]
        kaarten = ''.join(
            f'\n      <li class="keus"><a href="../../{escape(o["bestand"])}">{escape(o["titel"])}</a><p>{escape(o.get("tekst", ""))}</p>'
            + ('<span class="label">In ontwikkeling</span>' if o.get('kwaliteitsstatus') == 'ontwikkeling' else '') + '</li>' for o in labs)
        blokken.append(f'''
  <section aria-labelledby="kop-{w['id']}">
    <h2 id="kop-{w['id']}">{escape(w['naam'])} <small>{len(labs)} {'onderdeel' if len(labs) == 1 else 'onderdelen'}</small></h2>
    <ul class="keuzes">{kaarten}
    </ul>
  </section>''')
    html = f'''<!DOCTYPE html>
<!-- Gebouwd door bronnen/tussenpaginas/bouw.py uit onderdelen.js. Niet met de hand aanpassen. -->
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{titel} | Oefenlab</title>
<link rel="canonical" href="https://jtreinders.nl/{rel}">
<meta name="description" content="{beschrijving}">
<link rel="stylesheet" href="../../gedeeld/oefenlab.css">
<link rel="icon" href="data:,">
<style>
.wrap{{max-width:1180px;margin:0 auto;padding:20px 16px 48px}}
h1,h2{{font-family:Kalam,var(--ol-font);line-height:1.2}}
h1{{margin:0;font-size:1.9rem}}
h2{{margin:28px 0 10px;font-size:1.35rem}}
h2 small{{font:400 .95rem var(--ol-font);color:var(--ol-soft);margin-left:6px}}
.inleiding{{margin:6px 0 16px;color:var(--ol-soft)}}
.alles{{display:inline-flex;align-items:center;text-decoration:none}}
.keuzes{{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,260px),1fr));gap:12px}}
.keus{{position:relative;background:var(--ol-surface);border:1px solid var(--ol-line);border-left:5px solid var(--vak);border-radius:10px;padding:12px 14px;min-width:0;overflow-wrap:anywhere}}
.keus a{{color:var(--ol-ink);font-weight:700;font-size:1.08rem;text-decoration:none}}
.keus a::after{{content:"";position:absolute;inset:0;border-radius:10px}}
.keus:hover{{border-color:var(--vak)}}
.keus:hover a{{text-decoration:underline}}
.keus a:focus-visible{{outline:none}}
.keus:has(a:focus-visible){{outline:3px solid var(--ol-ink);outline-offset:2px}}
.keus p{{margin:4px 0 0;font-size:.95rem;line-height:1.4;color:var(--ol-soft)}}
.label{{display:inline-block;margin-top:8px;padding:2px 10px;border-radius:999px;background:var(--ol-hint-bg);color:var(--ol-hint);font-size:.88rem;font-weight:700}}
</style>
<script src="../../gedeeld/plek.js" defer></script>
</head>
<body data-vak="{vak['id']}">
<main class="wrap">
  <h1 data-naam="{escape(tegel['titel'])}">{escape(tegel['titel'])}</h1>
  <p class="inleiding">{inleiding}</p>
  <a class="ol-btn alles" href="../../{doel}">{knop}</a>{''.join(blokken)}
</main>
<script src="../../terug.js" defer></script>
</body>
</html>
'''
    return over_onderdeel(rel, html)


def main():
    vakken, onderdelen = catalogus()
    gebruikt = {w['tussenpagina'] for v in vakken for w in v['onderwerpen'] if w.get('tussenpagina')}
    if gebruikt != set(PAGINAS):
        sys.exit(f'PAGINAS en onderdelen.js verschillen: {gebruikt ^ set(PAGINAS)}')
    oud = []
    for rel in PAGINAS:
        pad, nieuw = SITE / rel, pagina(rel, vakken, onderdelen)
        if pad.is_file() and pad.read_text(encoding='utf-8') == nieuw:
            continue
        oud.append(rel)
        if '--check' not in sys.argv:
            pad.parent.mkdir(parents=True, exist_ok=True)
            pad.write_text(nieuw, encoding='utf-8')
    if '--check' in sys.argv and oud:
        sys.exit('Verouderd (draai python3 bronnen/tussenpaginas/bouw.py): ' + ', '.join(oud))
    print(f'{len(PAGINAS)} tussenpagina\'s, {len(oud)} gewijzigd')


if __name__ == '__main__':
    main()
