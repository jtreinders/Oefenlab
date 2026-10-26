# Fase 7b — gedeelde navigatie en minimale voortgang

## Toegevoegd op PR #201
- `bronnen/elektrochemielab/module-nav.mjs` — gedeelde navigatie met overzichtslink en vier modulestappen, aangevuld met een toegankelijk active-page label.
- Alle vier de HTML-prototypes laden dezelfde module-nav.
- De startpagina toont welke modules op **dit apparaat** al zijn geopend en biedt een knop om deze markeringen te wissen.

## Bewust beperkt
De registratie gebruikt browser-localStorage wanneer beschikbaar. Er worden **geen persoonsgegevens, scores, opdrachten of beheersingspercentages** bijgehouden. Als opslag niet beschikbaar is, functioneert de navigatie verder. Niet claimen dat een module is afgerond enkel omdat deze is geopend. Er is geen synchronisatie tussen apparaten.

## Uitgevoerde verificatie
De JavaScript-syntaxis van de navigatiemodule is gecontroleerd. Via GitHub is bevestigd dat alle vier de prototypen de navigatiemodule laden en dat de startpagina vier modules kent. Dit is geen echte browser-/regressietest.

## Open vóór merge
- Alle Node-tests van de vier modules uitvoeren.
- Gezamenlijke browsernavigatie testen op desktop en mobiel, inclusief localStorage-denial.
- De onafhankelijke prototypes qua kleuren, typografie en visuele simulatie gelijk trekken met Oefenlab.
- Een echte beheersingsregistratie pas invoeren na leerdoelen- en feedbackontwerp.
- De hoofd-PR blijft draft totdat de integratie betrouwbaar is; **niet publiceren**.
