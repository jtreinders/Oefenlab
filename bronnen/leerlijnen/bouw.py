#!/usr/bin/env python3
"""Bouwt per vak de pagina met leerlijnen (site/<vak>/leerlijnen/index.html) uit lijnen.json en site/onderdelen.js.

    python3 bronnen/leerlijnen/bouw.py           # schrijft de pagina's
    python3 bronnen/leerlijnen/bouw.py --check   # meldt of een pagina verouderd is (foutcode 1)

lijnen.json: per stap [bestand uit onderdelen.js, examen, zin voor de leerling, eventueel een eigen pagina voor dit niveau].
Examen heeft bij NaSk 1 (natuurkunde vmbo) drie tekens, voor basis, kader en gl/tl, en verder één teken:
C = centraal examen, S = schoolexamen, K = schoolexamen, keuze van de school, - = extra (geen examenstof).
Een v erachter (alleen havo en vwo) = het lab heeft een vmbo-label; de leerling ziet dan "Vmbo-niveau".
Opmaak en script van alle vakken staan in site/natuurkunde/leerlijnen/.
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

SOORTEN = {'vmbo': {'vmbo', 'vmbo/havo', 'vmbo/vwo', 'beide'}, 'havo': {'havo', 'vmbo/havo', 'havo/vwo', 'beide'}, 'vwo': {'vwo', 'havo/vwo', 'vmbo/vwo', 'beide'}}
EXAMEN = {'C': 'Centraal examen', 'S': 'Schoolexamen', 'K': 'Schoolexamen, keuze', '-': 'Extra'}   # ook in leerlijnen.js

NATUURKUNDE_DOCENT = """
    <p>Bij havo kiest de school twee van deze vier onderdelen: optica (B3), aarde en klimaat (E2), menselijk lichaam (F) en technische automatisering (G2). Bij vwo zijn dat kern- en deeltjesprocessen (E3), relativiteit (F2), biofysica (G1) en geofysica (G2). Voor E2 en F op de havo en G1 en G2 op het vwo is er nog geen leerlijn.</p>
    <p>Kracht, beweging en energie en Krachten samenstellen hebben voor vwo alleen het niveau vwo 3. Gebruik ze in de bovenbouw als herhaling.</p>"""
SCHEIKUNDE_DOCENT = """
    <p>NaSk 2 is alleen een examenvak op gl/tl. Daarom staan basis en kader hier niet bij.</p>
    <p>De onderdelen gebruik van stoffen (K4), werken bij practicum (K6), reinigingsmiddelen en cosmetica (K8) en chemie en industrie (K9) horen alleen bij het schoolexamen. Van die vier heeft alleen metalen (K9) een eigen leerlijn.</p>
    <p>Labs met het label <b>Vmbo-niveau</b> hebben nog geen niveau voor havo en vwo. Gebruik ze als herhaling. Het examen vraagt vaak meer dan het lab.</p>
    <p>Chemisch evenwicht hoort bij havo alleen bij het schoolexamen. Buffers en Amfolyten staan daarom alleen bij vwo.</p>"""
VAKKEN = {
    'natuurkunde': dict(kop='Leerlijnen', niveaus='basis kader gt havo vwo', vmbo='vmbo', map='', syllabi='NaSk 1 vmbo, natuurkunde havo en natuurkunde vwo', docent=NATUURKUNDE_DOCENT),
    'scheikunde': dict(kop='Leerlijnen scheikunde', niveaus='gt havo vwo', vmbo='vmbo gl/tl', map='../../natuurkunde/leerlijnen/', syllabi='NaSk 2 vmbo, scheikunde havo en scheikunde vwo', docent=SCHEIKUNDE_DOCENT),
}
KEUZE = ' <b>Schoolexamen, keuze</b>: je school kiest of je dit onderwerp krijgt.'
VMBO = ' <b>Vmbo-niveau</b>: dit lab is voor het vmbo gemaakt. Je frist er de basis mee op.'

def catalogus():
    js = f"global.window={{}};require({json.dumps(str(SITE / 'onderdelen.js'))});console.log(JSON.stringify(window.ONDERDELEN))"
    return {o['bestand']: o for o in json.loads(subprocess.run(['node', '-e', js], capture_output=True, text=True, check=True).stdout) if o.get('bestand')}


def stap(vak, soort, lab, examen, zin, pagina=None, *, onderdelen):
    o = onderdelen.get(lab)
    if not o:
        sys.exit(f'Leerlijnen: {lab} staat niet in site/onderdelen.js')
    vmbolab = examen.endswith('v')
    examen = examen.removesuffix('v')
    if vmbolab and (soort == 'vmbo' or o.get('schooltype') in SOORTEN[soort]):
        sys.exit(f'Leerlijnen: {o["titel"]} heeft nu een {soort}-label; haal de v bij {lab} weg')
    if not vmbolab and o.get('schooltype') not in SOORTEN[soort]:
        sys.exit(f'Leerlijnen: {o["titel"]} heeft geen {soort}-label meer')
    if len(examen) != (3 if soort == 'vmbo' and vak == 'natuurkunde' else 1) or set(examen) - set(EXAMEN):
        sys.exit(f'Leerlijnen: examen van {lab} klopt niet: {examen}')
    if pagina and not (SITE / pagina).is_file():
        sys.exit(f'Leerlijnen: {pagina} bestaat niet')
    nieuw = ' <span class="label extra">Vmbo-niveau</span>' if vmbolab else ''
    nieuw += ' <span class="label maak">In ontwikkeling</span>' if o.get('kwaliteitsstatus') == 'ontwikkeling' else ''
    return f'''
      <li class="stap" data-lab="{escape(lab)}" data-examen="{examen}">
        <div class="stapin">
          <a href="../../{escape(pagina or lab)}">{escape(o['titel'])}</a>
          <p>{escape(zin)}</p>
          <p class="labels"><span class="label ex">{EXAMEN[examen[-1]]}</span>{nieuw}</p>
        </div>
        <label class="ol-check" hidden><input type="checkbox"> Gedaan<span class="ol-sr">: {escape(o['titel'])}</span></label>
      </li>'''


def pagina(vak, onderdelen):
    v, rel = VAKKEN[vak], f'{vak}/leerlijnen/index.html'
    lijnen = json.loads((Path(__file__).parent / 'lijnen.json').read_text(encoding='utf-8'))[vak]
    codes_op = {s[1] for lijst in lijnen.values() for l in lijst for s in l['stappen']}
    groepen = codes = ''
    for soort, lijst in lijnen.items():
        naam = v['vmbo'] if soort == 'vmbo' else soort
        nav = ''.join(f'\n        <li><a href="#{l["id"]}">{escape(l["naam"])} <span data-tel="{l["id"]}">({len(l["stappen"])} {"lab" if len(l["stappen"]) == 1 else "labs"})</span></a></li>' for l in lijst)
        secties = ''.join(f'''
  <section class="lijn" id="{l['id']}" aria-labelledby="kop-{l['id']}" tabindex="-1">
    <h3 id="kop-{l['id']}">{escape(l['naam'])}</h3>
    <p class="wat">{escape(l['wat'])}</p>
    <ol class="stappen">{''.join(stap(vak, soort, *s, onderdelen=onderdelen) for s in l['stappen'])}
    </ol>
    <div class="ol-row"><button class="ol-btn-ghost deel" type="button" hidden>Kopieer link naar deze leerlijn</button><span class="melding" role="status"></span></div>
  </section>''' for l in lijst)
        groepen += f'''
  <div class="groep" data-soort="{soort}">
    <h2>Leerlijnen {naam}</h2>
    <nav aria-label="Leerlijnen {naam}">
      <ul class="kies">{nav}
      </ul>
    </nav>{secties}
  </div>'''
        codes += f'<li>{naam.capitalize()}: ' + '; '.join(f'{escape(l["naam"])} ({escape(l["examen"])})' for l in lijst) + '.</li>'
    html = f'''<!DOCTYPE html>
<!-- Gebouwd door bronnen/leerlijnen/bouw.py uit lijnen.json en onderdelen.js. Niet met de hand aanpassen. -->
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Leerlijnen {vak} – vmbo, havo en vwo | Oefenlab</title>
<link rel="canonical" href="https://jtreinders.nl/{rel}">
<meta name="description" content="Leerlijnen {vak} voor vmbo, havo en vwo. Per onderwerp zie je met welk lab je begint, wat daarna komt en wat bij het examen hoort.">
<link rel="stylesheet" href="../../gedeeld/oefenlab.css">
<link rel="stylesheet" href="{v['map']}leerlijnen.css">
<link rel="icon" href="data:,">
<script src="../../gedeeld/plek.js" defer></script>
</head>
<body data-vak="{vak}">
<main class="wrap">
  <h1 data-naam="{v['kop']}">Leerlijnen {vak}</h1>
  <p class="inleiding">Kies je niveau en een onderwerp. Werk de labs van boven naar beneden af. Je mag ook ergens anders beginnen.</p>
  <div id="nivkeuze" hidden>
    <p class="ol-label" id="nivkop">Wat is jouw niveau?</p>
    <div class="ol-seg" id="niv" data-niveaus="{v['niveaus']}" role="group" aria-labelledby="nivkop"></div>
  </div>
  <p class="legenda"><b>Centraal examen</b> en <b>Schoolexamen</b>: dit onderwerp hoort bij dat examen.{KEUZE if 'K' in codes_op else ''} <b>Extra</b>: dit hoort op jouw niveau niet bij de examenstof.{VMBO if any(c.endswith('v') for c in codes_op) else ''} Een lab kan ook meer behandelen dan je voor het examen nodig hebt.</p>
{groepen}
  <p class="opslag">Wat je afvinkt, blijft alleen in deze browser staan.</p>
  <details class="docent">
    <summary>Voor de docent</summary>
    <p>De volgorde volgt de voorkennis die de labs zelf noemen. De leerlijnen zijn een advies: alle labs blijven los te openen.</p>
    <p>De labels volgen de syllabi voor het centraal examen van 2027 op Examenblad: {v['syllabi']}. Ze gelden voor het onderwerp van het lab, niet voor elke opgave. Wat precies in het schoolexamen komt, staat in het PTA van de school.</p>
    <ul>{codes}</ul>
    <p>Met <i>Kopieer link naar deze leerlijn</i> deel je één leerlijn. Het gekozen niveau gaat mee in de link.</p>{v['docent']}
  </details>
</main>
<script src="../../gedeeld/niveau.js"></script>
<script src="{v['map']}leerlijnen.js"></script>
<script src="../../terug.js" defer></script>
</body>
</html>
'''
    return over_onderdeel(rel, html)


def main():
    onderdelen, verouderd = catalogus(), []
    for vak in VAKKEN:
        pad, nieuw = SITE / vak / 'leerlijnen/index.html', pagina(vak, onderdelen)
        if pad.is_file() and pad.read_text(encoding='utf-8') == nieuw:
            print(f'Leerlijnen {vak}: actueel')
        elif '--check' in sys.argv:
            verouderd.append(vak)
        else:
            pad.parent.mkdir(exist_ok=True)
            pad.write_text(nieuw, encoding='utf-8')
            print(f'Leerlijnen {vak}: geschreven')
    if verouderd:
        sys.exit(f'Leerlijnen {", ".join(verouderd)} verouderd (draai python3 bronnen/leerlijnen/bouw.py)')


if __name__ == '__main__':
    main()
