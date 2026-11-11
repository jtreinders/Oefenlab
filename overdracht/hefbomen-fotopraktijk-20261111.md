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

## Afronding
- PR #448 op 11 november 2026 **succesvol samengevoegd** (squashcommit `bb1abe7cfa72e49935c6bfa21408996c8ed1d565`).
- GitHub Actions `Basiscontrole en downloadpakket` is voor de laatste headcommit geslaagd.
- Op `main` is gecontroleerd dat alle 20 fotoherkenningsvragen in de leerlingpagina staan.
- De bestaande model-, browser- en rondetests zijn **niet afzonderlijk uitgevoerd** tijdens deze wijziging; er is geen nieuwe browserproef op echte apparaten verricht. De webpublicatie zelf is nog niet apart bevestigd.
- De scope van deze chat is technisch afgerond en kan worden gearchiveerd. Voor een volgende inhoudelijke wijziging geldt opnieuw de reguliere labgoedkeuring.
