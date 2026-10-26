# Natuurkundige controle — 19 oktober 2026

Uitgangspunt: GitHub main `9a8ac6657ba92052997606ef1802caa6121d72e9`.
Alle verplichte bestanden zijn via de GitHub-koppeling opgehaald; hun blobhashes
komen overeen met de lokale bestanden. De lokale checkout mist alleen PR #27,
met wijzigingen aan NaSk Startlab. De eerste Git-ophaalpoging was geblokkeerd door de netwerksandbox. Met netwerktoegang voor het commando werkt Git inmiddels wel.
De werkbranch op GitHub is rechtstreeks vanaf de actuele main gemaakt.

## Correct bevonden en behouden

- De arm is de loodrechte projectie van D op de werklijn. De tekens van
  (x − D) × Fy geven linksom en rechtsom correct weer. Werklijn door D: M = 0.
- Momentenwet en evenwicht inclusief het eigen gewicht van de gelijkmatige
  balk van 3 m: Z = 1,5 m. g = 10 N/kg.
- Vaste katrol n = 1, losse n = 2, één vaste + één losse n = 2,
  twee vaste + twee losse n = 4. Ftrek = mg/n en h = s/n.
- Ook de bestaande losse katrol behoudt de touwlengte: 2y − yvrij is constant.
  De eerste voorlopige verdenking hiervan bleek onjuist; geen foutreparatie.
- Bestaande 28 oefenvarianten, hints, uitwerkingen, scorevoorwaarden en
  lokale opslag zijn met de bijgewerkte testharnas gecontroleerd.

## Verbeterpunten, geen bewezen fouten in het rekenmodel

- De oorspronkelijke browserbron en 3D-module bevatten afzonderlijke lijsten
  touwcoördinaten. Nieuwe opstellingen vragen één geometriebron.
- Vrij proberen mist verplaatsbare gewichten en een geldige takelbouwmodus.
- De bouwuitvoer verwees naar een historische exportmap; de build schrijft
  voortaan direct de bestaande leerlingpagina en kan bytegelijkheid controleren.
- Oude tests verwachtten historische lokale afhankelijkheden en exportpaden.
  Het testharnas gebruikt nu normale module-resolutie en de echte gedeelde klok.

## Nieuwe regressiebasis

`node bronnen/hefbomen/tests/model.cjs` controleert naast armen en momenten
voor iedere toegestane touwvoering het aantal verticale dragende delen,
constante totale touwlengte tijdens hijsen, beweging van het vrije uiteinde,
F × s = mg × h en afwijzen van ongeldige bouwcombinaties.

Kantelen blijft een indicatie van de begindraairichting, geen berekende
rotatiedynamica. Katrollen blijven ideaal, massaloos en wrijvingsloos;
de kracht geldt bij langzaam hijsen met constante snelheid.

## Controle tegen recentere main

Tijdens het werk verscheen main `ae17f1c` (PR #28, Stoffenonderzoekslab).
De verplichte hefboombestanden, ontwikkelafspraken, catalogus en gedeelde
ondersteuningsbestanden zijn daarin ongewijzigd. De werkbranch wordt vóór
oplevering op deze main gebaseerd; de wijzigingen aan de andere labs blijven behouden.

## Aanvullende audit — opdracht 2, 20 oktober 2026

Basis: actuele GitHub-main `b97b671`, gecontroleerd met `git fetch origin`.
Branch: `codex/hefbomen-katrollen-verbeteren`. De eerdere overdracht hierboven
beschrijft de vorige ronde en blijft als historie behouden.

### Tekenafspraak onderzocht, geen tekenfout bevestigd

Cartesische modelcoördinaten: x naar rechts, y omhoog. Linksom is positief,
rechtsom negatief. Onafhankelijke controle: `M = r_x F_y − r_y F_x`.
Bij een horizontale balk is `r_y = 0`, dus `M = (A − D) F sin(hoek)`.
In `arm(p,a,angle)` betekent **p draaipunt**, **a aangrijpingspunt**.
`momentSign = sign((a-p) sin(hoek))` was al correct. De voorlopige verdenking
van een inconsistentie is verworpen; de tekenafspraak is niet omgedraaid.

De gezamenlijke `torque()` gebruikt nu die bestaande arm en dat teken.
Readout en beweging gebruiken deze functie in plaats van dezelfde formule
opnieuw uit te schrijven. SVG heeft y omlaag: positieve modelmomenten krijgen
een negatieve SVG-hoek. De 3D-adapter keert die SVG-hoek weer om voor zijn
y-omhoog-coördinaten. De oorspronkelijke 2D- en 3D-beweging blijven behouden.

De tests vergelijken positieve/negatieve/nulmomenten aan beide kanten van D,
horizontale en schuine krachten, nul kracht, meerdere gewichten, balkmassa en
verschoven D met een onafhankelijk kruisproduct of een som van kruisproducten.

### Katrolconstructies

Alle zes routes zijn gecontroleerd: vaste, losse, één vaste + één losse,
drie-, vier- en zesdragende takel. De aanvullende test bepaalt n onafhankelijk
van `kinds.n` en `segment.support`: twee touwspanningen per bewegende schijf,
plus de touwbevestiging aan het bewegende blok wanneer aanwezig. Bij de vaste
katrol draagt één touwbevestiging de last. De test controleert bovendien de
werkelijke verticale segmenten bij beide raakpunten van iedere schijf.

Voor ieder hijspunt blijven touwlengte inclusief omloopbogen constant,
`F = mg/n`, `s = n h` en `F s = mg h`. Het losse-katroluiteinde beweegt omhoog;
alle andere vrije uiteinden in deze bank omlaag. Er is geen fout gevonden die
aanpassing van de bestaande touwroutes of katrolberekeningen rechtvaardigt.

### Antwoordafspraken

- Telantwoord: exact geheel aantal touwdelen; 2,01 wordt afgewezen.
- Berekening: expliciet afronden op twee decimalen; absolute tolerantie 0,005
  plus 1e-9 voor binaire rekenruis.
- Gemeten arm: bestaande 0,035 m meetruimte behouden. De getekende eindpunten
  moeten ieder binnen 0,07 m van D respectievelijk het loodrechte voetpunt liggen.
- Interactief evenwicht: netto moment kleiner dan 1e-8 N·m; oplossingen liggen
  exact op het bestaande instelrooster (5 N of 0,05 m).
- Conceptuele keuze: exacte vergelijking met de aangeboden keuze.
- Numerieke antwoorden ondersteunen een Nederlandse komma en optioneel de
  gevraagde eenheid. Een expliciete verkeerde eenheid wordt afgewezen, zonder
  automatische omzetting. Voor moment zijn N·m, Nm en N*m toegestaan.

`tests/audit.cjs` voert de actuele bankvoorbereiding uit voor 10.020 opgaven:
48 varianten en 394 verschillende vraag/antwoord/configuratiecombinaties.
Verwachte antwoorden zijn afzonderlijk afgeleid; de productantwoorden worden
niet als verwachte uitkomst gekopieerd. Herkenningsvragen herhalen bewust;
nieuwe rekenvarianten variëren massa, arm, hijshoogte en takeltype.
