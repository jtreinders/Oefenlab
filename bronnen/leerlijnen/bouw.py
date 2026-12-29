#!/usr/bin/env python3
"""Bouwt de pagina met leerlijnen (site/natuurkunde/leerlijnen/index.html) uit lijnen.json en site/onderdelen.js.

    python3 bronnen/leerlijnen/bouw.py           # schrijft de pagina
    python3 bronnen/leerlijnen/bouw.py --check   # meldt of de pagina verouderd is (foutcode 1)

lijnen.json: per stap [bestand uit onderdelen.js, examen, zin voor de leerling].
Examen heeft drie tekens, voor basis, kader en gl/tl: C = centraal examen, S = schoolexamen, - = extra (geen examenstof).
Titel en het label "In ontwikkeling" komen uit onderdelen.js.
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

REL = 'natuurkunde/leerlijnen/index.html'
VMBO = {'vmbo', 'vmbo/havo', 'vmbo/vwo', 'beide'}
EXAMEN = {'C': 'Centraal examen', 'S': 'Schoolexamen', '-': 'Extra'}


def catalogus():
    js = f"global.window={{}};require({json.dumps(str(SITE / 'onderdelen.js'))});console.log(JSON.stringify(window.ONDERDELEN))"
    return {o['bestand']: o for o in json.loads(subprocess.run(['node', '-e', js], capture_output=True, text=True, check=True).stdout) if o.get('bestand')}


def stap(lab, examen, zin, onderdelen):
    o = onderdelen.get(lab)
    if not o:
        sys.exit(f'Leerlijnen: {lab} staat niet in site/onderdelen.js')
    if o.get('schooltype') not in VMBO:
        sys.exit(f'Leerlijnen: {o["titel"]} heeft geen vmbo-label meer')
    if len(examen) != 3 or set(examen) - set(EXAMEN):
        sys.exit(f'Leerlijnen: examen van {lab} klopt niet: {examen}')
    nieuw = ' <span class="label maak">In ontwikkeling</span>' if o.get('kwaliteitsstatus') == 'ontwikkeling' else ''
    return f'''
      <li class="stap" data-lab="{escape(lab)}" data-examen="{examen}">
        <div class="stapin">
          <a href="../../{escape(lab)}">{escape(o['titel'])}</a>
          <p>{escape(zin)}</p>
          <p class="labels"><span class="label ex">{EXAMEN[examen[2]]}</span>{nieuw}</p>
        </div>
        <label class="ol-check" hidden><input type="checkbox"> Gedaan<span class="ol-sr">: {escape(o['titel'])}</span></label>
      </li>'''


def pagina():
    onderdelen = catalogus()
    lijnen = json.loads((Path(__file__).parent / 'lijnen.json').read_text(encoding='utf-8'))['natuurkunde']
    nav = ''.join(f'\n      <li><a href="#{l["id"]}">{escape(l["naam"])} <span data-tel="{l["id"]}">({len(l["stappen"])} labs)</span></a></li>' for l in lijnen)
    secties = ''.join(f'''
  <section class="lijn" id="{l['id']}" aria-labelledby="kop-{l['id']}" tabindex="-1">
    <h2 id="kop-{l['id']}">{escape(l['naam'])}</h2>
    <p class="wat">{escape(l['wat'])}</p>
    <ol class="stappen">{''.join(stap(*s, onderdelen) for s in l['stappen'])}
    </ol>
    <div class="ol-row"><button class="ol-btn-ghost deel" type="button" hidden>Kopieer link naar deze leerlijn</button><span class="melding" role="status"></span></div>
  </section>''' for l in lijnen)
    codes = ''.join(f'<li>{escape(l["naam"])}: {escape(l["examen"])}</li>' for l in lijnen)
    html = f'''<!DOCTYPE html>
<!-- Gebouwd door bronnen/leerlijnen/bouw.py uit lijnen.json en onderdelen.js. Niet met de hand aanpassen. -->
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Leerlijnen natuurkunde vmbo – labs op volgorde | Oefenlab</title>
<link rel="canonical" href="https://jtreinders.nl/{REL}">
<meta name="description" content="Acht leerlijnen voor NaSk 1 op het vmbo. Per onderwerp zie je met welk lab je begint, wat daarna komt en wat bij het examen hoort.">
<link rel="stylesheet" href="../../gedeeld/oefenlab.css">
<link rel="stylesheet" href="leerlijnen.css">
<link rel="icon" href="data:,">
<script src="../../gedeeld/plek.js" defer></script>
</head>
<body data-vak="natuurkunde">
<main class="wrap">
  <h1 data-naam="Leerlijnen vmbo">Leerlijnen natuurkunde vmbo</h1>
  <p class="inleiding">Kies een onderwerp en werk de labs van boven naar beneden af. Je mag ook ergens anders beginnen.</p>
  <div id="nivkeuze" hidden>
    <p class="ol-label" id="nivkop">Wat is jouw niveau?</p>
    <div class="ol-seg" id="niv" role="group" aria-labelledby="nivkop"></div>
  </div>
  <p class="legenda"><b>Centraal examen</b> en <b>Schoolexamen</b>: dit onderwerp hoort bij dat examen. <b>Extra</b>: dit hoort op jouw niveau niet bij de examenstof. Een lab kan ook meer behandelen dan je voor het examen nodig hebt.</p>
  <nav aria-label="Leerlijnen">
    <ul class="kies">{nav}
    </ul>
  </nav>{secties}
  <p class="opslag">Wat je afvinkt, blijft alleen in deze browser staan.</p>
  <details class="docent">
    <summary>Voor de docent</summary>
    <p>De volgorde volgt de voorkennis die de labs zelf noemen. De leerlijnen zijn een advies: alle labs blijven los te openen.</p>
    <p>De labels volgen de syllabus NaSk 1 vmbo voor het centraal examen van 2027 op Examenblad. Ze gelden voor het onderwerp van het lab, niet voor elke opgave. Wat precies in het schoolexamen komt, staat in het PTA van de school.</p>
    <ul>{codes}</ul>
    <p>Met <i>Kopieer link naar deze leerlijn</i> deel je één leerlijn. Het gekozen niveau gaat mee in de link.</p>
    <p>Voor havo en vwo komen er later leerlijnen bij.</p>
  </details>
</main>
<script src="../../gedeeld/niveau.js"></script>
<script src="leerlijnen.js"></script>
<script src="../../terug.js" defer></script>
</body>
</html>
'''
    return over_onderdeel(REL, html)


def main():
    pad, nieuw = SITE / REL, pagina()
    if pad.is_file() and pad.read_text(encoding='utf-8') == nieuw:
        print('Leerlijnen: actueel')
    elif '--check' in sys.argv:
        sys.exit('Leerlijnen verouderd (draai python3 bronnen/leerlijnen/bouw.py)')
    else:
        pad.write_text(nieuw, encoding='utf-8')
        print('Leerlijnen: geschreven')


if __name__ == '__main__':
    main()
