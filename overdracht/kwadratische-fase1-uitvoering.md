# Uitvoering fase 1 — Kwadratische Vergelijkingenlab 3 vwo

Status: fase 1 geïmplementeerd op de bestaande branch van concept-PR #154; acceptatie door de eigenaar staat open. Zie [resultaat en fase-2-grenzen](kwadratische-fase1-resultaat.md). Basis: actuele `main`. Lees `AGENTS.md`, `overdracht/ONTWERPSTANDAARD.md`, `overdracht/kwadratische-vergelijkingen-leerdoelen.md`, `overdracht/kwadratische-vergelijkingen-vervolgontwerp.md` en `overdracht/kwadratische-eindcontrole-pr150.md`. Het boek hoofdstuk 4 is de didactische referentie. Zie ook `overdracht/kwadratische-vergelijkingen-releaseplan.md` op `integratie/kwadratische-149-148`; neem dit document pas over na controle tegen main.

## Fase 1: beoogde leerlingervaring
- De leerling kiest **eerst een onderwerp**, vervolgens **Uitleg** of **Oefenen**. **Vrij proberen** is een gezamenlijke werkvorm en blijft vanuit elk onderwerp bereikbaar. Standaardvolgorde in de UI: Uitleg → Oefenen → Vrij proberen.
- Onderwerpen: (1) voorkennis: herleiden, bordjes en merkwaardige producten; (2) ontbinden in factoren inclusief nulproductregel en gemeenschappelijke factor; (3) kwadraat afsplitsen; (4) abc-formule; (5) discriminant; (6) methode kiezen; (7) gemengd oefenen; (8) grafieken en nulpunten. De leerdoelen 1–6 uit de matrix moeten vindbaar zijn; fasen 2–4 realiseren diepere oefenvormen.
- Per onderwerp een eigen, herkenbare uitleg met **minimaal twee uitgewerkte voorbeelden**, algebraïsch correcte genummerde stappen, een uitleg waarom de methode werkt, één veelvoorkomende fout en een duidelijke knop om hetzelfde onderwerp te oefenen. Geen generieke uitlegpaneel waarin alles onder elkaar staat.
- Voor kwadraat afsplitsen een eenvoudige, correct gelabelde vierkantvisualisatie (inline SVG, geen externe assets), naast de algebraïsche stappen. Geef aan wat oppervlaktemodel en algebra betekenen.
- Oefenen opent direct een opgave van het gekozen onderwerp, niet een extra algemene dropdown. De bestaande opgavegeneratoren en exacte antwoordcontrole blijven functioneren. Onderwerpen zonder zelfstandige generator (bijvoorbeeld discriminant) mogen niet schijnbaar 'af' worden genoemd: voeg minimaal een correct werkende basisoefening toe of markeer die expliciet als volgende fase in documentatie, niet als lege leerlingknop.
- Alle bestaande vijf werkvormen en grafiek/methodefuncties blijven bereikbaar. Breng grafiek/methode logisch onder onderwerpen; geen functionaliteit verwijderen. Bewaar huidige antwoorden bij tab- en onderwerpwissels; bestaande scores en localStorage-compatibiliteit behouden.
- Hints blijven beschikbaar; voor fase 1 minimaal correcte onderwerpafhankelijke opbouw en terugkoppeling, volledige tussenstapcontrole volgt fase 2.
- Laat geen boeknaam, uitgever, paginanummers of leerdoelnummers zien in de leerlinginterface.

## Concrete acceptatie
1. De leerling kan zonder algemene dropdown van Ontbinden → Uitleg → Oefenen wisselen en daarna Kwadraat afsplitsen → Uitleg → Oefenen.
2. Alle zes expliciete leerdoelen hebben een herkenbare vindplaats; geen misleidende lege schermen.
3. De gezamenlijke Vrij proberen-omgeving blijft bereikbaar vanuit ieder onderwerp.
4. Minimaal twee uitgewerkte voorbeelden per hoofdonderwerp; geen algebraïsche fouten; het vierkantmodel is visueel en rekenkundig consistent.
5. Bestaande antwoorden, hints, score, methodekeuze, grafiek en nul-oplossingencontrole blijven werken; geen dubbele scores.
6. Geen consolefouten, externe verzoeken of 404; toetsenbordnavigatie, focus en geen horizontale overloop op 390, 768, 1280 en 1920 px.
7. Voer `node bronnen/kwadratische-vergelijkingen/rekenen.test.cjs`, `node bronnen/kwadratische-vergelijkingen/exact-integratie.test.cjs`, `node bronnen/kwadratische-vergelijkingen/eindcontrole.test.cjs`, `python3 bronnen/kwadratische-vergelijkingen/browser.py`, `python3 tools/controleer.py` en `python3 tools/browsertest.py` uit. Pas gerichte tests aan op nieuwe navigatie; verwijder geen relevante assertions.

## Grenzen en overdracht
Werk alleen in `site/wiskunde/kwadratische-vergelijkingen/`, `bronnen/kwadratische-vergelijkingen/` en de bijbehorende overdracht. Geen wijzigingen aan homepage, gedeelde CSS, workflows of andere labs. Geen merge of publicatie. Schrijf in de PR: bestanden, testbewijs, openstaande punten, screenshots op mobiel/desktop en duidelijke didactische keuzes. Fase 1 is pas afgerond na beoordeling door de eigenaar.
