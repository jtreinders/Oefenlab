# Standaard: afbeeldingen en media

Versie 24 december 2026, met JT doorgelopen en akkoord. Geldt voor foto's, illustraties, stilstaande tekeningen, kaartplaatjes, video en geluid. Bewegende beelden vallen onder de [simulatiestandaard](../../SIMULATIESTANDAARD.md). Bronnen: AGENTS.md §6a en §7, het [beeldregister](../../beeldregister/README.md) en de beoordelingsregels van de [audit van 22 december](../2026-12-22/ronde1/README.md). ★ = nieuwe regel.

## Regels

| Nr. | Regel | Bij afwijking |
|---|---|---|
| B1 | Het beeld klopt vakinhoudelijk en past bij de tekst en de vraag ernaast. | A |
| B2 | Het beeld laadt en staat lokaal op de site. | A |
| B3 | Het beeld verklapt geen antwoord. | A |
| B4 | We mogen het beeld gebruiken. Is de herkomst of licentie onbekend, dan beslist JT. | A |
| B5 | Maker, licentie, bronpagina en bewerking staan in `bronnen.csv` of in de beeldbank. De bronvermelding is zichtbaar in de app. | B |
| B6 | Het beeld voegt iets toe aan de leerstof. | B |
| B7 | De soort past bij het doel: een foto om iets te herkennen, een schema of doorsnede om iets te begrijpen. Een eenvoudige tekening zonder bewegende functie wordt vervangen door een herkenbaar, goed beeld (besluit JT 16-12-2026). | B |
| B8 | Het beeld is scherp en op 390 px nog te lezen. ★ Tekst in het beeld is daar minstens 10 px groot. | B |
| B9 | Tekst in het beeld is Nederlands, behalve bij talen of een echte bron. Geluid in een andere taal is weg als het niet nodig is. | B |
| B10 | Het beeld past bij de leeftijd. | B |
| B11 | Bij een vergroting of schaalmodel staat een maat of *niet op schaal*. | B |
| B12 | Een beeld met betekenis heeft een alt-tekst die zegt wat je ziet. Een versiering heeft een lege alt. | B |
| B13 | Een krachtpijl begint in het aangrijpingspunt (A). Er staat een zichtbare schaal bij: een lijntje met het aantal newton (B). Besluit JT 16-12-2026. | A of B |
| B14 | ★ De bronvermelding zegt het als een beeld met AI is gemaakt. | B |
| B15 | ★ Personen op eigen foto's zijn niet herkenbaar, tenzij er toestemming is vastgelegd. | A |
| B16 | Het kaartplaatje is 480 × 240, jpg, en toont het kenmerkende beeld van de app zoals die nu is. | C |

Of een beeld er goed en geloofwaardig uitziet, staat in de standaard [beeldkwaliteit](beeldkwaliteit.md). Beoordeel beide in dezelfde ronde, zodat elk beeld maar één keer open hoeft.

## Zo controleer je

1. **Register maken:** `python3 controles/afbeeldingen/beeldregister.py`. Vergelijk met de vorige commit: welke beelden zijn nieuw of veranderd? Alleen die, plus het kwart van deze ronde, hoef je te bekijken.
2. **Met een script:** ontbrekende bestanden, afmetingen, lege alt-teksten en mappen met beelden zonder `bronnen.csv`.
3. **Zelf bekijken, op de pagina.** Open het beeld waar de leerling het ziet, op 1280 en 390 px. Een los bestand zegt te weinig.
4. **Licentie:** controleer bij een steekproef de oorspronkelijke bronpagina.

Beelden bij examenvragen horen bij de Toetsenbank. Controleer hier alleen of ze laden.
