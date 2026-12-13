# Onderwijsondersteuning · sessie 21

Werkpakket T van [#1290](https://github.com/jtreinders/Oefenlab/issues/1290).
De leerlingroutes zijn vrij te openen op Oefenlab. Planning en redactiegegevens
staan uitsluitend in browseropslag of in het bestand dat de gebruiker downloadt.

## Opgeleverd

| Pakket | Route | Uitwerking |
| --- | --- | --- |
| A · Leerstrategieën | `/leren/strategie/` | Zeven leerproeven, drie rondes van zes vragen, veranderende hulp, uitleg per stap en bronnen. Vergelijk een poging zonder zichtbare woorden met een herkenningstaak. |
| B · Tekstenbank | `/nederlands/tekstenbank/?selectie=met-opdracht` | 150 teksten met een leesopdracht en uitklapbaar voorbeeldantwoord. Filters voor leesvaardigheid, herkomst, tekstdoel en leesroute. |
| C · Toetslab | `/toetslab/matrijs/` | Werkblad met bestaande of eigen vragen, filters, selectie per familie, matrijs per leerdoel en moeilijkheid, puntentelling, bron van labels, docentcorrectie en toets-, correctie-, CSV- en JSON-export. Een bank met 28 vragen is ook beschikbaar in Oefentoetsen. |
| D · Studieplanner | `/leren/planner/` | Meerdere leerdoelen en toetsdata, weekbudget in minuten, verschillende oefendagen per leerdoel, afvinken, voortgang, lokale opslag, import en export. De koppeling vanuit Zo leer je dit kan een lab vooraf selecteren. |
| E · Presentatielab | `/presentatielab/#leerstrategieen` | Een lesreeks met klassikale vragen en leerdoelen uit de nieuwe toetsbank. Herbruikbare klassikale meerkeuzevraag, antwoorden onthullen, handen tellen, naar de volgende of vorige dia springen, volledig scherm, HTML-export van gekozen dia’s en print naar PDF. |

## Tekstdekking

De inventarisatie leest de hoofdexport, de aparte gedichtbundels en het
leerjaar-1-pakket. Bronbestanden, kandidaatregister, velddefinities,
hergebruikbewijzen, gedichtentoelichting en de overdracht in de README
zijn meegenomen. De historie van de corpusuitbreidingen staat onder meer in
[#1149](https://github.com/jtreinders/Oefenlab/pull/1149),
[#1153](https://github.com/jtreinders/Oefenlab/pull/1153),
[#1156](https://github.com/jtreinders/Oefenlab/pull/1156),
[#1161](https://github.com/jtreinders/Oefenlab/pull/1161),
[#1164](https://github.com/jtreinders/Oefenlab/pull/1164),
[#1168](https://github.com/jtreinders/Oefenlab/pull/1168),
[#1169](https://github.com/jtreinders/Oefenlab/pull/1169),
[#1170](https://github.com/jtreinders/Oefenlab/pull/1170),
[#1172](https://github.com/jtreinders/Oefenlab/pull/1172),
[#1183](https://github.com/jtreinders/Oefenlab/pull/1183),
[#1192](https://github.com/jtreinders/Oefenlab/pull/1192) en
[#1202](https://github.com/jtreinders/Oefenlab/pull/1202).
De 934 gedichten zijn apart, zonder referentieniveau en met de brede rubriek
amuseren. De spellingexport is afgeleid en telt niet als nieuwe tekst.
De 111 bronrecords die niet in de hoofdexport zaten tellen hier niet mee.

Aantallen per primair tekstdoel vóór de uitbreiding, gevolgd door het aantal
nieuwe teksten. De bandbreedte 1F–2F telt slechts eenmaal.

| Niveau of leesroute | Informeren | Instrueren | Amuseren | Activeren | Overtuigen | Beschouwen |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Op weg naar 1F | 10 + 13 | 0 + 8 | 0 + 9 | 0 + 8 | 0 + 11 | 0 + 1 |
| 1F | 37 + 12 | 0 + 8 | 37 + 7 | 0 + 8 | 0 + 10 | 0 + 5 |
| 1F–2F | 7 | 35 | 39 | 0 | 0 | 0 |
| 2F | 63 + 15 | 0 + 7 | 2 + 7 | 0 + 5 | 7 + 9 | 0 + 7 |
| 3F | 38 | 0 | 0 | 0 | 2 | 0 |
| 4F | 0 | 0 | 0 | 0 | 0 | 0 |
| Zonder niveau | 0 | 17 | 19 | 43 | 29 | 40 |

De basis bevatte 425 webteksten (298 authentiek, 72 vertalingen, 25 bewerkingen
en 30 eigen teksten). De aanvulling brengt de hoofdexport op 575. Er is geen
extern bronmateriaal toegevoegd. Elk nieuw fragment legt eigen herkomst en
CC0 1.0 vast. Namen, metingen en genoemde instellingen in de oefensituaties
zijn fictief. Niveau, woordsteun en taak zijn didactische voorstellen.

| Leesvaardigheid | Bestaande oefendata, met eigen taakvormen | Nieuw in Tekstenbank |
| --- | --- | ---: |
| Hoofd- en bijzaken | 16 teksten met gemarkeerde zinnen | 20 |
| Signaalwoorden | 20 open invulfragmenten en markeringen bij de verbanden | 18 |
| Tekstverbanden | 60 herkenfragmenten, 6 paren oorzaak tegenover reden | 19 |
| Woordraadstrategieën | 40 kaarten | 18 |
| Feiten en meningen | 40 losse beweringen en voorbeelden in de betogen | 18 |
| Argumentatie | 20 betogen in de lesselectie | 18 |
| Formeel en informeel | 20 formele en 20 informele teksten in de lesselectie | 18 |
| Tekstdoelen | 40 kaarten en doellabels in de hoofdcollectie | 21 |

De nieuwe inhoud legt meer nadruk op schriftelijke onderbouwing met context,
bijvoorbeeld een detail kiezen voor een specifieke lezer of bepalen welk
tegenargument door de schrijver is beantwoord. De bestaande instapselecties
en 60 voorbeelden met vaste formuleringen blijven beschikbaar. Voor 3F,
4F en docentvalidatie van alle voorgestelde niveaus staat werk open.

## Aansluiting op issues en eerdere PR’s

- [#545](https://github.com/jtreinders/Oefenlab/issues/545) loopt door in de
  demo’s en oefenvragen. Er zijn voorbeelden over vergelijkingen,
  gemengde opgaven, verklaren en een kleine conceptmap van de bloedsomloop.
  De tekenopdrachten voor hart, verteringsstelsel en atoom hebben checklists
  die na het tekenen openen. De koppeling per genoemd vaklab staat nog open.
- [#987](https://github.com/jtreinders/Oefenlab/issues/987) vraagt een
  afzonderlijk besluit over ingangen voor Gas en druk en
  Materiaaleigenschappen op vmbo. De bestaande niveau-ingangen zijn behouden.
- [#647](https://github.com/jtreinders/Oefenlab/issues/647) is uitgewerkt als
  een beperkte docentpilot. OBIT staat standaard uit, heeft handmatig
  toegekende labels, telt vraagfamilies via de daadwerkelijke selectie en
  wordt nooit uit RTTI afgeleid. Vier vertegenwoordigde labels zijn nog
  geen representatieve OBIT-dekking. Een inhoudelijke docentbeoordeling en
  voldoende onafhankelijke vragen per doelgroep zijn nodig voor bredere inzet.
- [#841](https://github.com/jtreinders/Oefenlab/issues/841) hoort bij de
  lopende Claude-wijziging [#1167](https://github.com/jtreinders/Oefenlab/pull/1167).
  Geen wijziging aan workflows. [#843](https://github.com/jtreinders/Oefenlab/issues/843)
  betreft Examentrainer en heeft een aparte scope.
- Geen overlap met de NT2-, gespreks-, uitspraak- of grammaticalabs uit
  [sessie 17](https://github.com/jtreinders/Oefenlab/pull/1341).
  Bestaande afbeeldingen en presentatiereeksen zijn behouden.
- Beide ideeënregisters bevatten geen I- of T-ID voor deze vijf
  onderwijsondersteuningsonderdelen. Voeg bij de aansluitende integratie
  een blok **Onderwijsondersteuning (#1290, werkpakket T)** toe aan
  `ideeenregister-nieuwe-labs.md` met A–E, bovenstaande routes, de PR en
  status *gerealiseerd*, met C aanvullend *OBIT-pilot, deels*.
  De al toegewezen I- en T-IDs blijven ongewijzigd.

## Integratievoorstel voor catalogus en publicatie

Alle nieuwe routes zijn ook vanuit bestaande ingangen bereikbaar. Voor
centrale vindbaarheid gaat de catalogus in een afzonderlijke PR na deze
implementatie. Voorstel om bij de bestaande `toetslab / toetsen`-groep
drie zoekkaarten toe te voegen, met `schooltype: "beide", bouw: "beide",
kwaliteitsstatus: "ontwikkeling"`. Daarmee krijgen de vakoverstijgende
hulpmiddelen geen inhoudelijk onjuiste indeling onder Wiskunde of Nederlands.
De centrale knoppen blijven naar Oefentoetsen en Presentaties verwijzen.

| Titel | Soort | Bestand | Tegeltekst |
| --- | --- | --- | --- |
| Leerstrategieën | Lab | `leren/strategie/index.html` | Probeer zeven leerstrategieën en ontdek het verschil tussen herkennen en zelf ophalen. |
| Studieplanner | Hulpmiddel | `leren/planner/index.html` | Verdeel je leertaken over de dagen vóór je toetsen en vink af wat af is. |
| Toetsmatrijs | Hulpmiddel | `toetslab/matrijs/index.html` | Maak een toets met vaste vragen en controleer leerdoelen, classificatie en punten. |

Maak in de integratiestap per kaart een 480 × 240 JPG-uitsnede van de
betreffende werkweergave en voeg die toe als `img/leerstrategieen.jpg`,
`img/studieplanner.jpg` en `img/toetsmatrijs.jpg`. Registreer de drie
adressen in `site/sitemap.xml`. De Tekstenbank en Presentatielab gebruiken
hun bestaande tegels. App-html en bouwuitvoer veranderen alleen als de
bestaande catalogusgenerator dat voor deze drie ingangen noodzakelijk maakt.

Controleer na vrijgave van beide PR’s de daadwerkelijke publicatierun,
`https://jtreinders.nl/versie.json`, de vijf routes en hun gewijzigde
assets. Test vanuit de homepage de nieuwe kaarten, en bevestig het logboek
pas met het publicatiebewijs.

## Beperkingen

- In deze repository is geen afzonderlijke compacte vraagcode V1 gevonden.
  Het bestaande JS-bankcontract en de leerlingmotor zijn intact. De
  docentimport accepteert een eigen, versieerbaar JSON-werkblad en vaste
  meerkeuze/open vragen zonder figuur uit de bestaande banken. Complexe
  rekentypen, beeldvragen en generatoren blijven in de leerlingmotor.
- De planner werkt met een terugkerend weekbudget en een horizon van
  366 dagen. Hij biedt een haalbare suggestie waar mogelijk en meldt
  ontbrekende sessies. Een afgevinkte sessie blijft zichtbaar als een
  leerdoel of beschikbare tijd wordt aangepast.
- De HTML-presentatie-export bewaart statische dia-inhoud. Live labs worden
  links; de export heeft geen toetsbediening of live handentelling.
  De docentbediening wordt in het presentatievenster getoond.
- Praktijkvalidatie door docenten en leerlingen staat open.

## Controles

```sh
python3 tools/controleer.py
python3 bronnen/tekstenbank/bouw.py --check
python3 bronnen/tekstenbank/leerjaar-1/bouw.py --check
python3 bronnen/toetslab/build.py --check
node --test bronnen/onderwijsondersteuning/model.test.mjs bronnen/tests/tekstenbank.test.mjs bronnen/toetslab/tests/selectie.cjs
for t in bronnen/presentatielab/tests/*.cjs; do node "$t"; done
python3 bronnen/onderwijsondersteuning/browser.py
```

De Chromium-proef gebruikt een draaiende HTTP-server met `site/` als root
op poort 3000. De browserproeven omvatten touch op 390 px en toetsenbord of
muis op 1280 px. De browser heeft geen HTTP- of consolefouten gezien.
