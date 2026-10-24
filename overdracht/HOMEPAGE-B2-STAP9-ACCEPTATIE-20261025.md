# Homepage B2 — stap 9: mobiele en toegankelijkheidsacceptatie

Peildatum: 25 oktober 2026. Basis: PR #170 gemerged; CI voor de homepage was groen.

## Automatische controles

De nieuwe Playwright-test controleert op breedtes 320, 375, 390, 414, 430 en 768 px met 200% browserzoom: geen horizontale overloop, vakselectie Rekenen, zoekopdracht Rekenhuis, reset naar Alles. Dit is een simulatie in Chromium, **geen** echte iPhone-, Android- of schermlezertest. Een falende zoomtest moet onderzocht worden; niet versoepelen zonder functionele onderbouwing.

## Handmatige acceptatie (nog uit te voeren)

- [ ] iPhone Safari: portret en landschap, 320/375/390/414/430 px waar beschikbaar; geen afgekapt zoekveld, knoppen, vaktegels of kaarten.
- [ ] Android Chrome: portret en landschap; vak kiezen, zoeken, niveau kiezen, wissen, browser terug/vooruit.
- [ ] Safari en Chrome: tekstvergroting tot 200% en waar mogelijk 400%; leesbaarheid, bediening en geen verlies van inhoud.
- [ ] Extern toetsenbord: vanaf bovenaan met Tab/Shift+Tab, Enter, spatie en Escape; focus altijd zichtbaar; springlink, vaktegels, zoekveld, niveauhulp, reset en resultaatlinks bereikbaar.
- [ ] VoiceOver op iPhone of NVDA op Windows: navigatie 'Kies een vak'; links 'Toon vak …'; huidige selectie herkenbaar; aantal resultaten aangekondigd; focus na vakselectie op passende resultaatkop; verborgen velden niet uitgesproken.
- [ ] Controleer dat het vinkje geen enige aanwijzing is voor selectie en dat kleurcontrast voldoende is.
- [ ] Controleer oude en nieuwe deeplinks en de knop Terug/Vooruit in een echte browser.

## Vrijgavebesluit

Stap 9 is pas volledig geaccepteerd wanneer automatische tests groen zijn **en** de handmatige checks zijn afgetekend. Geen automatische testresultaten presenteren als bewijs voor echte apparaten of schermlezers. Grote visuele wijzigingen blijven buiten deze stap.
