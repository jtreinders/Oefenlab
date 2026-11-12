#!/usr/bin/env python3
"""Bouwt de pagina's van de kleine grammaticalabs (Engels, Frans, Duits).

    python3 bronnen/taallab/bouw.py           # schrijft de html-bestanden
    python3 bronnen/taallab/bouw.py --check   # controleert of ze actueel zijn

Een lab = <vak>/grammatica/<lab>.html (hier gebouwd) + <lab>.js (uitleg en zinnen, met de hand geschreven).
De motor staat in site/gedeeld/taallab.js en taallab.css. Een nieuw lab: voeg het toe aan LABS, schrijf <lab>.js,
bouw, en zet een tegel in site/onderdelen.js.
"""
import sys
from pathlib import Path

SITE = Path(__file__).resolve().parents[2] / 'site'

TALEN = {
    'engels': {'taal': 'en', 'bijv': 'Engelse', 'naam': 'Engels'},
    'frans': {'taal': 'fr', 'bijv': 'Franse', 'naam': 'Frans'},
    'duits': {'taal': 'de', 'bijv': 'Duitse', 'naam': 'Duits'},
}

# vak, bestandsnaam, groep, korte titel (kop en navigatie), ondertitel, beschrijving
LABS = [
    ('engels', 'to-be', 'Werkwoorden', 'to be', 'am, is, are', 'Oefen de vormen van to be: kies en typ am, is of are in Engelse zinnen. Met uitleg en drie stappen.'),
    ('engels', 'present-simple-s', 'Werkwoorden', 'Present simple', 'he, she, it + s', 'Oefen de present simple: wanneer krijgt het werkwoord een -s? Met uitleg en drie stappen.'),
    ('engels', 'a-an', 'Woordsoorten', 'a of an', 'het onbepaalde lidwoord', 'Oefen a en an in Engelse zinnen: kijk naar de klank van het volgende woord. Met uitleg en drie stappen.'),
    ('frans', 'lidwoorden', 'Woordsoorten', 'Lidwoorden', 'le, la, les, un, une, des', 'Oefen de Franse lidwoorden le, la, l’, les, un, une en des. Met uitleg en drie stappen.'),
    ('frans', 'etre', 'Werkwoorden', 'être', 'je suis, tu es, il est', 'Oefen het Franse werkwoord être: suis, es, est, sommes, êtes en sont. Met uitleg en drie stappen.'),
    ('frans', 'avoir', 'Werkwoorden', 'avoir', 'j’ai, tu as, il a', 'Oefen het Franse werkwoord avoir: ai, as, a, avons, avez en ont. Met uitleg en drie stappen.'),
    ('frans', 'werkwoorden-er', 'Werkwoorden', 'Werkwoorden op -er', 'parler, jouer, aimer', 'Oefen de Franse werkwoorden op -er in de tegenwoordige tijd: stam en uitgang. Met uitleg en drie stappen.'),
    ('frans', 'aller-faire', 'Werkwoorden', 'aller en faire', 'je vais, je fais', 'Oefen de Franse werkwoorden aller en faire in de tegenwoordige tijd. Met uitleg en drie stappen.'),
    ('frans', 'ontkenning', 'Zinsbouw', 'Ontkenning', 'ne … pas', 'Oefen de Franse ontkenning met ne en pas: waar staan ze en wanneer wordt het n’? Met uitleg en drie stappen.'),
    ('duits', 'lidwoorden', 'Woordsoorten', 'Lidwoorden', 'der, die, das, ein, eine', 'Oefen de Duitse lidwoorden der, die, das, ein en eine. Met uitleg en drie stappen.'),
    ('duits', 'sein-haben', 'Werkwoorden', 'sein en haben', 'ich bin, ich habe', 'Oefen de Duitse werkwoorden sein en haben in de tegenwoordige tijd. Met uitleg en drie stappen.'),
    ('duits', 'praesens', 'Werkwoorden', 'Präsens', 'regelmatige werkwoorden', 'Oefen het Duitse Präsens van regelmatige werkwoorden: stam en uitgang. Met uitleg en drie stappen.'),
    ('duits', 'sterke-werkwoorden', 'Werkwoorden', 'Sterke werkwoorden', 'fahren → er fährt', 'Oefen Duitse sterke werkwoorden met klinkerwissel: fährt, gibt, liest. Met uitleg en drie stappen.'),
    ('duits', 'modale-werkwoorden', 'Werkwoorden', 'Modale werkwoorden', 'können, müssen, wollen', 'Oefen de Duitse modale werkwoorden können, müssen, wollen, dürfen en sollen. Met uitleg en drie stappen.'),
    ('duits', 'scheidbare-werkwoorden', 'Zinsbouw', 'Scheidbare werkwoorden', 'aufstehen → ich stehe auf', 'Oefen Duitse scheidbare werkwoorden: het voorvoegsel gaat naar het einde van de zin. Met uitleg en drie stappen.'),
]
GROEPEN = ['Werkwoorden', 'Woordsoorten', 'Zinsbouw']


def pagina(vak, lab, kop, onder, beschrijving):
    t = TALEN[vak]
    delen = []
    for groep in GROEPEN:
        items = ''.join(f'<li><a href="{l}.html"{" aria-current=\"page\"" if l == lab else ""}>{k}</a></li>'
                        for v, l, g, k, _, _ in LABS if v == vak and g == groep)
        if items:
            delen.append(f'<div><h3>{groep}</h3><ul>{items}</ul></div>')
    return f'''<!DOCTYPE html>
<!-- Gebouwd door bronnen/taallab/bouw.py. Niet met de hand aanpassen. -->
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{kop} oefenen · {t['bijv']} grammatica</title>
<meta name="description" content="{beschrijving}">
<link rel="stylesheet" href="../../gedeeld/oefenlab.css">
<link rel="stylesheet" href="../../gedeeld/lab.css">
<link rel="stylesheet" href="../../gedeeld/taallab.css">
<link rel="icon" href="data:,">
</head>
<body data-vak="{vak}" data-lab="{lab}" data-taal="{t['taal']}">
<div class="wrap">
  <header class="top">
    <h1 class="logo">{kop} <small>{t['bijv']} grammatica · {onder}</small></h1>
    <span class="score" id="score" aria-live="polite"></span>
    <nav class="tabs" role="tablist" aria-label="Werkvorm">
      <button type="button" role="tab" id="tab-oefen" data-tab="oefen" aria-selected="false">Oefenen</button>
      <button type="button" role="tab" id="tab-vrij" data-tab="vrij" aria-selected="true">Vrij proberen</button>
      <button type="button" role="tab" id="tab-uitleg" data-tab="uitleg" aria-selected="false">Uitleg</button>
    </nav>
  </header>

  <div class="layout">
    <main class="left" id="left"><section class="card"><p>Het lab laadt…</p></section></main>
    <aside class="viewer-card" aria-label="De zin">
      <div class="stage zinvak" id="stage"><div class="stage-msg"><span><b>?</b>Hier verschijnt de zin.</span></div></div>
      <div class="caption" id="caption"></div>
    </aside>
  </div>
  <p class="sr-only" id="melding" role="status" aria-live="polite"></p>

  <nav class="card andere" aria-label="Andere onderdelen van de {t['bijv']} grammatica">
    <h2>Ander onderdeel oefenen</h2>
    <div class="anderegrid">{''.join(delen)}</div>
  </nav>

  <details class="card docent uitklap">
    <summary>Voor de docent: aanpak, zinnen en grenzen</summary>
    <p><b>Opbouw.</b> Eén onderdeel van de grammatica, voor de onderbouw. Uitleg geeft de regel met voorbeelden. Oefenen heeft drie stappen: herkennen (aanklikken), kiezen en zelf invullen. Een ronde is tien zinnen; acht zonder fout is <i>gehaald</i>. Na een fout krijgt de leerling een hint en één nieuwe poging (niet bij een keuze uit twee). Vrij proberen mengt de drie vormen, zonder beoordeling.</p>
    <p><b>Zinnen.</b> De zinnen zijn voor Oefenlab geschreven met een AI-assistent (Claude) en nog niet door een docent {t['naam']} nagekeken. Aantal zinnen: <span id="docent-aantal"></span>. Ziet u een fout? Geef die door aan de maker van de site.</p>
    <p><b>Invullen.</b> Hoofdletters en extra spaties tellen niet mee. Een spelfout telt wel als fout, ook een vergeten accent of umlaut; de feedback laat het goede antwoord zien.</p>
    <p><b>Privacy.</b> De voortgang staat alleen in deze browser (localStorage). Er wordt niets verstuurd.</p>
    <div class="actions"><button type="button" class="btn sec" id="wis-voortgang">Wis mijn voortgang</button></div>
    <p class="small" id="docent-status" role="status"></p>
  </details>
</div>
<script src="../../terug.js" defer></script>
<script type="module" src="../../gedeeld/taallab.js"></script>
</body>
</html>
'''


def main():
    check = '--check' in sys.argv
    fout = 0
    for vak, lab, _, kop, onder, beschrijving in LABS:
        pad = SITE / vak / 'grammatica' / f'{lab}.html'
        nieuw = pagina(vak, lab, kop, onder, beschrijving)
        if not (pad.parent / f'{lab}.js').exists():
            print(f'databestand ontbreekt: {vak}/grammatica/{lab}.js'); fout += 1
        if check:
            if not pad.exists() or pad.read_text(encoding='utf-8') != nieuw:
                print(f'niet actueel: {vak}/grammatica/{lab}.html'); fout += 1
        else:
            pad.write_text(nieuw, encoding='utf-8')
    print(f'{len(LABS)} taallabs ' + ('actueel.' if check and not fout else 'gecontroleerd.' if check else 'gebouwd.'))
    sys.exit(1 if fout else 0)


if __name__ == '__main__':
    main()
