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
