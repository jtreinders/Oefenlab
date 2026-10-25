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
