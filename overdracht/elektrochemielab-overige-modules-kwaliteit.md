# Elektrochemielab — parallelle kwaliteitsronde overige modules

**Afspraak:** Codex werkt aan de Daniellcel op of vanaf integratie-PR #201. Deze notitie raakt **geen Daniellcelcode**, geen bestaande modulecode en geen `site/`-bestanden. Integreer pas na toetsing aan de nieuwste versie van #201.

## Vastgesteld op basis van actuele prototypebestanden
- `energiebronnen-prototype.html` importeert `energiebronnen.mjs` en kent uitleg, oefenen en vrij proberen.
- `energie-prototype.html` importeert `energiekern.mjs`; uitleg en vijf oefencasus plus vrij rekenen.
- `transitie-prototype.html` importeert `transitiekern.mjs`; uitleg over energiecentrales/CO₂, fictieve scenariovergelijking en ketenrendement.

## Module 2 — batterijen, accu's en brandstofcellen
Doel: 6 vwo-leerlingen verklaren ontladen/opladen en membraantransport, niet alleen herkennen.
Acceptatie:
1. Voor elke situatie juiste oxidatie/reductie en anode/kathode, ook wanneer bij opladen polariteit wijzigt.
2. Bij een PEM-brandstofcel: H₂-oxidatie aan anode, O₂-reductie aan kathode, H⁺ door membraan en e⁻ via uitwendige draad; totaalreactie sluit op atoom- en ladingsbehoud.
3. Interactieve vraag waarbij leerling *waarom* een membraan nodig is verklaart, met causale feedback.
4. Herkenbaar onderscheid tussen niet-oplaadbare batterij, secundaire accu en continu gevoede brandstofcel.
5. Eén examengerichte toepassingscasus met tussenstappen, juiste eenheden en aparte modeluitwerking.

## Module 3 — energiedichtheid en rendement
Doel: rekenen met eenheden én betekenisvolle uitkomsten beoordelen.
Acceptatie:
1. Massa-energie (MJ/kg, Wh/kg) en volume-energie (MJ/L) afzonderlijk behandelen.
2. Foutvriendelijk getallen invoeren (decimale komma), directe feedback op formule versus eenheidsomrekening.
3. Ketenrendement als product van fracties; niet percentages rechtstreeks vermenigvuldigen.
4. Minstens één omgekeerde vraag: gegeven nuttige energie en rendement, bereken benodigde energie-input.
5. Onderbouwde keuze tussen twee opslagtechnieken met expliciet verstrekte casuscijfers; geen ongefundeerde real-world numerieke claims.
6. Getest gedrag bij nul, negatieve input, ontbrekende en buiten bereik vallende rendementen.

## Module 4 — energietransitie
Doel: energieomzettingsketen, STEG, CO₂-reductie en afweging op gegeven data.
Acceptatie:
1. Laat zien hoe restwarmte in een STEG-centrale nuttig wordt gebruikt (gas- én stoomturbine).
2. Bespreek uitstoot **per nuttige MJ** en onderscheid emissies tijdens gebruik versus hele keten.
3. Oefen ook kwalitatief energiebehoud versus energiekwaliteit.
4. Argumentatierubric onderscheidt aanwezige onderdelen van inhoudelijk juiste motivering; geen automatische 'juist'-claim bij uitsluitend ingevulde tekst.
5. Eén samengestelde vwo6-casus met rendementsketen, CO₂-berekening en beargumenteerde keuze.
6. Fictieve waarden zijn duidelijk als oefengegevens benoemd.

## Gezamenlijke UX
- Eén app-navigatie, werkvormen Uitleg/Oefenen/Vrij proberen, consistente plaatsing van bediening en feedback; echter niet zonder afstemming aan Codex' lopende UI aanpassen.
- Ruimtelijk duidelijke illustraties, niet overal generieke witte kaarten.
- Feedback specifiek op het gemaakte denkfouttype.
- Toetsenbord, touch vanaf 390 px, reduced-motion, browser- en Node-tests.
- Alleen 'geopend' markeren als bezocht; beheersing pas bij daadwerkelijk gevalideerde opdrachten.

## Implementatieafspraken
Ontwikkel deze modules **na of onafhankelijk van** de actuele Daniellcelwerkbestanden. Laat Codex' branch ongemoeid, werk steeds vanaf actuele GitHub. Maak screenshots van werkende HTML in Chromium en controleer daarna iOS Safari. PR's als draft totdat relevante tests groen zijn. Niet publiceren via `main` zolang deze kwaliteitseisen niet gehaald zijn.
