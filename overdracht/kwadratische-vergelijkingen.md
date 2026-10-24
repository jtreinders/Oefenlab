# Overdracht — Kwadratische vergelijkingenlab

Dit document beschrijft de basisfase. Voor de integratie vanaf PR #147 / `f20dc23`, exacte invoer en actuele testresultaten: zie [kwadratische-integratie-exact.md](kwadratische-integratie-exact.md). De beperkingen hieronder zijn die van de basisfase.

Status: basisvaardigheden en testbasis uitgewerkt op `feat/kwadratische-vergelijkingen-fase1`, concept-PR #144. Niet gemergd of gepubliceerd.

## Scope en bestanden
- `site/wiskunde/kwadratische-vergelijkingen/index.html`: behoudt Uitleg → Oefenen → Vrij proberen, nulproductregel, kwadraat afsplitsen, abc-formule en paraboolverkenner. Toegevoegd: herleiden, bordjes, gemeenschappelijke factor en merkwaardige producten, uitgewerkte voorbeelden, oplopende hints en feedback per vaardigheid.
- `rekenen.js` naast de pagina: zuivere generatoren, oplossingsberekening, antwoordcontrole en scoretelling voor pagina en tests.
- `bronnen/kwadratische-vergelijkingen/rekenen.test.cjs` en `browser.py`: reproduceerbare automatische controles; geen extra afhankelijkheden in de leerlingpagina.
- Gedeelde bestanden, catalogus en andere labs blijven ongewijzigd. Ontwerp volgens de bestaande standaard; geen verwijzingen naar boeken of methoden in de leerlinginterface.

## Wiskundige controle en gedrag
De drie bestaande generatoren waren wiskundig correct, maar beperkten zich tot twee verschillende gehele oplossingen. Die oefeningen blijven behouden. Bordjes en merkwaardige producten oefenen ook één oplossing; gemeenschappelijke factoren oefenen expliciet de oplossing x = 0. Negatieve hoofdecoëfficiënten zijn aanwezig bij bordjes, gemeenschappelijke factoren en abc. Generatoren vermijden onbegrensde herhaallussen.

Feedback was bij elk onderwerp ten onrechte op factoren gericht; die is nu onderwerpafhankelijk. Alle verschillende oplossingen moeten ingevuld worden, in willekeurige volgorde; bij één oplossing blijft één invoervak leeg. Tolerantie 1e-9 voor de huidige gehele/halve oplossingen. Dit is geen algemene parser voor exacte wortelvormen.

Score: eerste correcte controle zonder hint of eerdere fout = zelfstandig goed. Correct na hint of fout = goed met hulp. Elke opgave telt maximaal eenmaal als beoordeeld en eenmaal als goed. Lege invoer telt niet. Opnieuw wist invoer maar bewaart de scorehistorie van de opgave en geldt als hulp; Volgende start een nieuwe opgave. Een hint na afronden verandert de score niet. Totalen worden lokaal opgeslagen; wisselen van werkvorm bewaart invoer. Herladen begint een nieuwe opgave en bewaart totalen. Geblokkeerde opslag wordt opgevangen.

Het tijdens deze opdracht toegevoegde `kwadratische-vergelijkingen-vervolgontwerp.md` is gelezen en ongewijzigd behouden. Het specificeert een latere fase, niet reeds gerealiseerde dekking.

## Resterende grenzen
- Geen volledige leerdoeldekking: zie de matrix. Exacte wortelinvoer, zelf ingevoerde tussenstappen, zelfstandige discriminantoefeningen, gemengde methodekeuze en contexten ontbreken nog.
- D<0 is getest in rekenlogica en verkenner, maar nog geen oefengenerator met nul oplossingen.
- De verkenner heeft een vast venster; a=0 blijft expliciet een rechte lijn. Geen algemene lineaire oefenmodule.
- Geen catalogusregistratie of publicatie. Release vereist apart akkoord.
- Chromium-emulatie vervangt geen echte iPhone/Safari- of handmatige toegankelijkheidscontrole.

## Validatie
Zie `bronnen/kwadratische-vergelijkingen/TESTPLAN.md` voor opdrachten en uitgevoerde resultaten.
