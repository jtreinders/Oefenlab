# Rekenlab: antwoordspecifieke feedback

Status: ter beoordeling. Geen merge of publicatie uitgevoerd.

## Bevinding en architectuur

`check.mjs` is de enige corrector voor alle modules. Hij bepaalt waarde, notatie,
grafiekonderdelen en een vermoedelijk foutpatroon (`candidate`). `session.mjs`
registreert het eerste antwoord en verwerkt uitsluitend dat antwoord in G1/G2/G3.
Verbeterpogingen blijven afzonderlijk. `worker.mjs` bewaakt deze routes; `app.mjs`
toont de teruggegeven beoordeling. De website gebruikt de gegenereerde `.js`-kopieën
in `browser/`; die zijn opnieuw gebouwd.

De oorzaak was de presentatie: de corrector gaf vrijwel altijd dezelfde algemene
foutmelding terug, ook als er al een foutpatroon beschikbaar was. Hints haalden
na een fout alleen de algemene opgavehint op. Delen met rest kende bovendien geen
uitleg van een ontbrekend of gedeeltelijk goed antwoord.

## Wijzigingen

- `check.mjs`: presenteert bestaande foutpatronen direct. Onderscheidt rekenen,
  notatie, onvolledigheid en gedeeltelijk goede invoer. De nieuwe categorie is
  beschrijvende metadata, geen adaptieve kandidaat. Alle bestaande scorebooleans,
  kandidaten en geometrische marges blijven gelijk.
- Delen met rest: onderscheid tussen ontbrekende rest, verkeerd groepsaantal,
  verkeerde rest, te grote rest en onleesbare notatie. Bij 10 : 5 en `2` verschijnt
  de gevraagde tekst met `2 rest 0`. Bij een ontbrekende niet-nulrest krijgt de
  leerling een aftrekstap, zonder het antwoord cadeau te krijgen.
- Getallen/afronden en optellen/aftrekken: bestaande concrete patronen voor
  plaatswaarde, afronden, wisselen, lenen en bewerkingskeuze worden zichtbaar.
  Lege en onleesbare invoer krijgen een eigen aanwijzing.
- Tafels/delen: bestaande tafel- en bewerkingspatronen worden zichtbaar.
- Breuken: juiste waarde maar verkeerde vereenvoudiging/noemer wordt expliciet
  als notatiecorrectie uitgelegd. Rekenpatronen blijven vermoedens.
- Tabellen/reeksen: lege vakken, onleesbare waarden en eerste verkeerde positie
  worden aangewezen; het aantal juiste waarden wordt benoemd.
- Grafieken: juiste onderdelen worden behouden in de feedback; de volgende stap
  betreft tabel, schaal, punten of lijn. Ontbrekende constructies worden herkend.
- `app.mjs` bewaart een kopie van de laatst beoordeelde invoer. `worker.mjs`
  gebruikt voor de vervolghint dezelfde corrector en dezelfde diagnose. De hint
  reageert op de ingediende poging; pas na opnieuw controleren op een wijziging.
  Een nieuwe opgave wist deze tijdelijke invoer.
- Volledige gegenereerde uitleg verschijnt na een goed antwoord. Na een fout
  verschijnt geen uitwerking die het juiste antwoord alvast weggeeft.
- Bron- en browserregressies zijn toegevoegd. De modelverzameltest importeert
  de nieuwe feedbacktests zodat de bestaande CI ze automatisch meeneemt.

## Beoordeling invoerwijze en voorstel

De oude tekst “geheel getal rest getal” verklaart de verplichte nulrest onvoldoende.
Het enkele veld blijft staan, met een zichtbaar voorbeeld en de instructie om
ook `rest 0` te schrijven. Hiermee blijft de bestaande invoerroute intact.

Voorstel, nog niet ingevoerd: twee gelabelde velden “Hele groepen” en “Rest”,
met bij Rest de tekst “Niets over? Vul 0 in.” De UI zou die waarden samenvoegen
naar dezelfde bestaande `groepen rest restwaarde`-notatie voor de corrector.
Voordelen: minder typen op telefoon en minder notatiefouten. Nadelen: een andere
leerhandeling en twee focusstappen; toetsenbordbediening, herstel en ontbrekende
velden moeten eerst worden beoordeeld. Advies: docentbeoordeling en een korte
leerlingproef op telefoon en laptop, waarbij juist nulrest en lege rest worden
vergeleken. Deze technische browserproef bewijst geen begrijpelijkheid bij leerlingen.

## Behoud voortgang

Geen aanpassing aan `session.mjs`, `adaptive.mjs`, G1, G2, G3, generatorinhoud,
opslagschema of resultaatcontract 1.0. `numericCorrect`, `notationCorrect`,
`correct`, `candidate` en grafiekonderdelen bepalen nog steeds dezelfde uitkomst.
Een hint of verbetering na het eerste antwoord levert geen extra bewijs op.
De modeltest vergelijkt learner en export vóór/na een correcte verbetering.

## Controles

- Modelverzameltest: 114 tests (107 bestaande en 7 nieuwe groepen).
- Nieuwe groepen bevatten onder meer 10 : 5 met `2`, `2 rest 0`, `3 rest 0`,
  `1 rest 5`, `2 rest 1`, lege invoer, `2 rest` en onleesbare notatie.
- Bron-/browserdistributie en `tools/controleer.py`: in orde.
- Echte Chromiumbrowser via HTTP, productie-.js: 390 en 1280 px. Zeven
  antwoordcategorieën bij 10 : 5, hints, verbeteren, één eerste registratie,
  toetsenbord en geen horizontale overloop. Extra proeven voor afronden,
  optellen, aftrekken, tafels, vereenvoudigen, tabel en grafiek. Geen consolefouten,
  ontbrekende bronnen of externe verzoeken. Screenshots in deze map visueel bekeken.
- Browsercommando (Python Playwright vereist):
  `python bronnen/rekenlab/tests/browser-feedback.py`.
  Optioneel `REKENLAB_BROWSER` voor een bestaande Chromiuminstallatie.
- Geen fysiek mobiel toestel, Safari of leerlingproef uitgevoerd.

Algemene repositorybrowsercontrole: 62 pagina’s in orde. Twee bestaande
waarschuwingen voor mobiele overloop in Schakelingenlab (bekende uitzondering
in AGENTS.md); geen fouten. Andere apps zijn niet aangepast.

## Acceptatie bij 10 : 5

| Invoer | Feedbackkern | Registratie |
|---|---|---|
| `2` | Hele groepen goed; rest ontbreekt; expliciet `2 rest 0` | Eerste antwoord onjuist volgens bestaand contract |
| `2 rest 0` | Goed | Juist |
| `3 rest 0` | Rest klopt; controleer volle groepen van 5 in 10 | Onjuist |
| `1 rest 5` | In rest 5 past nog een volle groep van 5 | Onjuist |
| `2 rest 1` | Hele groepen goed; haal 2 × 5 van 10 af | Onjuist |

Onleesbare notatie krijgt een los notatievoorbeeld; lege invoer vraagt om beide
onderdelen. De melding bij een onjuist antwoord onthult geen gegenereerde
volledige uitwerking. De uitzondering is de expliciete notatiecorrectie met nulrest.
