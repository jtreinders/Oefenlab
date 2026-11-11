# Hefbomen en katrollen — fotoherkenning (11 november 2026)

## Doel en scope
De eigenaar heeft opdracht gegeven de reeds goedgekeurde praktijkfoto's uit de centrale afbeeldingenbank te gebruiken in het lab `site/natuurkunde/hefbomen-katrollen.html`, met behoud van bestaande rekenmodellen, oefengeneratoren en voortgang.

## Implementatie
- 11 hefboomfoto's (wipwap, schaar, tang, koevoet, hamer, kruiwagen, notenkraker, pincet, onderarm, bezem, flessenopener).
- 9 katrolfoto's (vlaggenmast, waterput, twee takels, bouwtakel, fitnessmachine, waslijn, hijsblok, zeilboot).
- Elk beeld heeft een afzonderlijke herkennings- of redeneervraag met drie antwoorden, inhoudelijke feedback, een knop om te controleren en een knop voor de volgende foto.
- Foto's verschijnen uitsluitend bij `Werktuigen herkennen` en `Katrollen en takels` binnen `Uitleg` en `Oefenen`; alleen records met `status=goedgekeurd` worden geladen.
- De fotovragen tellen bewust niet mee voor het bestaande leerpad of adaptieve scores. De oorspronkelijke opgaven en interactieve tekeningen blijven intact.
- Fotografie dient als context, nooit als schaalmodel. Onvolledig kabelverloop, steuncontact of perspectief worden niet gebruikt voor numerieke berekeningen.

## Bestanden
- `bronnen/hefbomen/hefbomen-work/shell.html`
- `bronnen/hefbomen/hefbomen-work/style.css`
- `bronnen/hefbomen/hefbomen-work/app.js`
- `site/natuurkunde/hefbomen-katrollen.html` (gebouwd vanuit bovenstaande bronnen)

## Controles
- De gegenereerde websitepagina is in-memory exact vergeleken met de drie brononderdelen en `model.js`: **identiek**.
- JavaScript-syntax van `app.js` gecontroleerd: **geldig**.
- De 20 unieke afbeelding-ID's gecontroleerd tegen de actuele catalogus van de branch: **alle 20 goedgekeurd**.
- Verificatie van alle bestaande browser-, reken- en rondetests is nog afhankelijk van GitHub Actions en de gerichte browserproef; niet als geslaagd rapporteren zonder log.

## Vervolg
PR #448 pas mergen als relevante regressies en browsercontrole geslaagd zijn. Na de merge de website na publicatie op desktop en mobiel controleren. Bij CI-wachtrij en ontbrekende logs niet doen alsof tests geslaagd zijn.
