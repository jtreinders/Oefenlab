# Elektrochemielab — accu en brandstofcel, parallelle visuele ontwikkeling

## Scope en samenhang
Deze branch is gebaseerd op `codex/elektrochemielab-integratie-fase7`, maar verandert uitsluitend `energiebronnen-prototype.html` en voegt een UI-contracttest toe. Codex kan onafhankelijk de Daniellcel verbeteren. Nieuwe wijzigingen eerst reconciliëren met de actuele integratiebranch; deze PR niet direct naar main mergen.

## Toegevoegd
- PEM-model: afzonderlijk zichtbare deeltjes voor e⁻ langs de uitwendige draad en H⁺ via het membraan; eerste eenvoudige SVG-animatie.
- Afspelen/pauzeren, reset, 0,5×/1×/2×, prefers-reduced-motion en pauze bij verborgen tab.
- Deeltjesanimatie uitsluitend bij PEM, aangezien voor de andere batterijtypen geen specifieke halfreacties of transportionen zijn ingevoerd. Leerlingen krijgen hierover een verklarend tekstalternatief.
- Extra `energiebronnen-ui.test.mjs` met statische contractcontroles.

## Kwaliteitsstatus
JavaScript-syntaxis gecontroleerd, maar Node-tests, echte browserscreenshots, mobiele interactietests en animatievalidatie in Chromium/Safari zijn nog niet uitgevoerd. Geen livebestanden onder `site/` gewijzigd. De visuele vormgeving is nog niet op de mockupkwaliteit van Daniellcel. Houd de PR draft.

## Volgende stappen
1. Echte chemisch consistente SVG-layout voor de PEM-brandstofcel ontwerpen, met waterstof/zuurstofinvoer en wateruitvoer.
2. Animatie- en bewegingspaden in browser valideren (ook reduced motion en Safari).
3. Didactische open vragen en examencasus toevoegen met procesgerichte feedback.
4. Na Codex' Daniellcelwijziging gedeelde visuele thema's en navigatie inpassen zonder zijn code te overschrijven.


## Vervolgronde: aanvoer, membraan en afvoer
- Bij PEM zijn nu ook afzonderlijke grafische markeringen toegevoegd voor waterstoftoevoer H₂ links, zuurstoftoevoer O₂ rechts en waterafvoer H₂O rechts.
- Het getekende PEM-membraan wordt bij de PEM-weergave getoond en bij generieke accu/batterijmodellen verborgen. De tekst en modelreactie blijven gekoppeld aan de bestaande kern.
- De labillustratie heeft op desktop meer ruimte gekregen en valt bij kleinere schermen onder de uitleg.
- UI-contracttest uitgebreid met aanwezigheid van de PEM-illustratie en voorwaardelijke zichtbaarheid.
- De weergave is **schematisch**. De algemene accu- en batterijvoorstellingen bevatten geen verzonnen specifieke halfreacties.

**Controle uitgevoerd:** inline JavaScript-syntaxis. **Niet uitgevoerd:** volledige Node-tests, Chromium-rendering, iOS Safari en chemisch-visuele acceptatie. Niet mergen of publiceren totdat deze controles slagen.


## Didactische verdieping: voorspelvragen en reactievergelijkingen
- Nieuwe onafhankelijke `pem-didactiek.mjs` met drie voorspelvragen over H₂-toevoer, PEM-membraan en kathodereactie, inclusief verklarende feedback.
- In `energiebronnen-prototype.html` verschijnt bij selectie van de PEM-brandstofcel een extra oefenpaneel, met voorspelvragen en keuzemenu's om anode-, kathode- en totaalreactie te combineren.
- `pem-didactiek.test.mjs` bevat toetsgevallen voor goede/foute antwoorden en foutieve invoer.
- Het beoordelen van de halfreacties gebruikt momenteel **exacte gestructureerde keuzeteksten**: het is nog geen vrije chemische formule-invoer of chemische vergelijkingparser. De bestaande onafhankelijke redoxkern wordt hierdoor niet gewijzigd.
- De simulatie blijft een schematisch deeltjesmodel; de oefeningen betreffen de PEM-brandstofcel met zuur protongeleidend membraan, niet een alkalische brandstofcel.

**Controle:** inline JavaScript in de gewijzigde HTML is syntactisch geparseerd. **Nog niet uitgevoerd:** Node-tests, Playwright/Chromium, Safari en visuele inhoudscontrole. PR #205 blijft draft; geen merge of websitepublicatie.


## Vervolgronde: vierstaps examencasus PEM-brandstofcel
- Nieuwe onafhankelijke module `pem-examencasus.mjs` met fictieve, constant gehouden I = 5,0 A gedurende 32 min en U = 0,70 V; F = 96 485 C/mol, molaire massa H₂ = 2,016 g/mol, faradisch rendement 100%.
- Leerling berekent in vier afzonderlijke tussenstappen lading Q = 9600 C; n(e⁻) = 9600/96485 mol; m(H₂) = 9600/96485/2×2,016 g; E = 0,70×9600/1000 = 6,72 kJ.
- Invoer accepteert decimale komma, numerieke correctie heeft ±1% marge; feedback per denkstap.
- HTML toont deze casus alleen bij selectie van de PEM-brandstofcel. Onafhankelijke Node-test toegevoegd.

**Nog niet gecontroleerd:** werkelijke Node-uitvoering, browserscreenshots, mobiel en chemische acceptatie door docent. Deze oefencasus is geen gevalideerde echte examenopgave of model van praktijkrendement. Geen merge of publicatie.

## Vrije invoer chemische reacties
- Beperkte en afzonderlijk testbare chemische parser toegevoegd als `pem-reactieinvoer.mjs`.
- Alleen PEM-stoffen H₂, O₂, H⁺, e⁻ en H₂O worden ondersteund; niet bedoeld als algemene scheikundeparser.
- Reactie-invoer mag ASCII-notatie en subscripts/superscripts bevatten, evenals een tekstpijl of Unicode-pijl.
- Controle vindt plaats op twee zijden, atoombehoud, ladingsbehoud en inhoudelijk gevraagde reactierichting. Gehele evenredige varianten van coëfficiënten worden geaccepteerd.
- In `energiebronnen-prototype.html` kunnen leerlingen de anode-, kathode- en totaalreactie zelfstandig typen; feedback is specifiek voor syntax, atomen, lading of reactiekeuze.
- Node-testbestand `pem-reactieinvoer.test.mjs` toegevoegd.

**Nog nodig:** testen in echte Node- en browseromgeving, beoordeling van tekstinvoer op mobiel, chemische inhoudsreview. Geen wijzigingen aan `site/` of de Daniellcel. PR #205 blijft draft.


## Integratie na Daniellcel-merge #206
Op 25 oktober is #206 naar de integratiebranch van PR #201 gemerged. PR #205 heeft daardoor een achterstand van één mergecommit, maar GitHub rapporteert momenteel geen mergeconflict. Deze branch niet naar main mergen; de PR blijft tegen #201 gericht. Vóór latere merge opnieuw branch en diff controleren.

## Browsertest voor de vrije PEM-invoer
`bronnen/elektrochemielab/pem_browser.py` toegevoegd: Chromium Playwright op desktop (1440 px), tablet (768 px), mobiel (390 px), reduced-motion; test zichtbaarheid van PEM-oefeningen, acceptatie van correcte vrije halfreacties, afwijzing van onjuiste ladingsbalans, verbergen bij accukeuze, JavaScript-fouten en horizontale overflow.

Uitvoeren met `python bronnen/elektrochemielab/pem_browser.py` vanuit een checkout met Python Playwright en Chromium. De test is vastgelegd maar **nog niet gedraaid**. Laat PR #205 draft totdat browser en Node-resultaten bekend zijn en de vormgeving is afgestemd op #206.


## Kwaliteitsronde werkvormen en gecontroleerde functies
- De PEM-voorspelvragen en vierstaps examencasus zijn nu uitsluitend zichtbaar bij combinatie **PEM-brandstofcel + Oefenen**, niet langer bij Uitleg of Vrij proberen. De bijbehorende Playwright-test is daarop aangepast.
- De onafhankelijke JavaScript-functies voor PEM-reactiecontrole, rekenantwoorden en gestructureerde didactiek zijn met gerichte voorbeeldgevallen daadwerkelijk uitgevoerd in een geïsoleerde JavaScript-omgeving; alle tien voorbeeldcontroles waren correct. Dit is **geen** volledige uitvoering van Node-testbestanden en geen browseracceptatie.
- PR #205 blijft concept. Na de merge van #206 in #201 loopt de branch één mergecommit achter; GitHub meldt geen mergeconflict, maar de laatste visuele afstemming en complete tests ontbreken nog.


## Technische afwerking — invoercontrole
De PEM-examencasus gebruikt nu `parseDutchNumber` uit de bestaande energiekern. Dat voorkomt alternatieve getalnotaties (`0x...`, exponentnotatie en eenheden in het antwoordveld) die eerder door `Number()` onbedoeld werden geaccepteerd. Nieuwe regressietest toegevoegd. De vier positieve rekengevallen en vijf ongeldige invoeren zijn daadwerkelijk als onafhankelijke JavaScript-functietests uitgevoerd en geslaagd. Browser- en volledige Node-tests nog niet in een checkout uitgevoerd; daarom geen merge of vrijgave.

## Afrondingsronde 25 oktober 2026
De eerdere open controles en eerste vormgeving zijn opgevolgd in [de actuele afrondingsoverdracht](elektrochemielab-pem-afronding-20261025.md): werkende SVG-labopstelling, 56 groene Node-tests, uitgebreide Chromium-acceptatie op drie breedtes en vijf echte screenshots. Die overdracht bevat de actuele scope, resultaten en grenzen; bovenstaande tussenstanden zijn historische voortgangsnotities.
