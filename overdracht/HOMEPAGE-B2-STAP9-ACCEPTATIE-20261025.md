# Homepage B2 — stap 9: mobiele en toegankelijkheidsacceptatie

Peildatum: 25 oktober 2026. Basis: PR #170 gemerged; CI voor de homepage was groen.

## Automatische controles

De Playwright-test controleert breedtes 320, 375, 390, 414, 430 en 768 px in drie standen: 100%, 200% CSS-zoom en de reflow bij een gehalveerde viewport. Bij de laatste stand worden ook mediaqueries op de effectieve breedte toegepast: respectievelijk 160, 187, 195, 207, 215 en 384 CSS-pixels (oneven breedtes naar beneden afgerond). Dit controleert het layoutaspect van 200% browserzoom; het bedient niet de zoomfunctie van de browser. CSS-zoom is evenmin echte browserzoom. Pinchzoom en tekstvergroting zijn afzonderlijke handmatige controles.

Alle 18 combinaties controleren horizontale overloop bij Alles, ieder vak, zoeken met niveau en geopende niveauhulp, en reset. Vakselectie, de volledige verwachte resultaten, aria-current, zoekopdracht Rekenhuis, niveaufilter, Tab, Enter, spatie, pijltjestoets en focus na selectie/reset worden meegenomen. Elke combinatie heeft een eigen testresultaat; na fouten worden zoom en viewport altijd hersteld. De bestaande overige regressies blijven behouden.

Bij overloop verschijnen viewport- en scrollbreedte, CSS-zoom, selectors, tekst, element- en tekstgrenzen, minimum-/gridbreedtes en afbreekgedrag in de diagnostiek. De Actions-log toont een selectie inclusief vakhoofden; `results.json` in de gerapporteerde OUTPUT_DIR bevat alle gevonden elementen. In dezelfde map wordt een screenshot bewaard. Er is geen workflow gewijzigd; deze lokale bestanden worden door de bestaande workflow niet als artifact geüpload.

Dit is een simulatie in Chromium, **geen** echte iPhone-, Android- of schermlezertest. Een falende zoomtest moet onderzocht worden; niet versoepelen zonder functionele onderbouwing.

## Herstel van PR #173

- Onderzochte uitgangscommit: `32f35cb82cd495a4a9834e197b180b0ae7fee4a4`. Actions-run `40136957349`, job `121000457169`: alleen de mobiele zoomgroep faalde op 320 px; 25 andere groepen slaagden.
- Reproductie: op 320 px met `html.style.zoom = '2'` was scrollWidth 356 px. Zonder CSS-zoom op de equivalente viewport van 160 px was scrollWidth 178 px. Dit is dus een daadwerkelijk layoutprobleem, niet alleen een verschil in zoomsimulatie.
- Oorzaak: de ononderbroken vaknaam Aardrijkskunde in `#result-vak-aardrijkskunde` vraagt 166,109 px minimumruimte. Bij 160 px viewport blijft na de paginamarges slechts 136 px over. De impliciete gridkolom in `.stack` neemt die tekstminimummaat over en verbreedt de overige onderdelen. Kaarten en vaktegels hadden al afbreekregels; de vakhoofden niet.
- Productiewijziging: uitsluitend `overflow-wrap:anywhere` op de bestaande `.subject`-regel in `site/homepage.css`. De vaknaam kan zo bij ruimtegebrek afbreken, zonder inhoud te verbergen, lettergrootte te verkleinen of overloop weg te knippen. HTML, JavaScript en andere apps wijzigen niet.
- Met uitgebreide diagnostiek maar zonder CSS-herstel: 41 van 43 groepen groen; zowel 320 px/200% CSS-zoom als de equivalente reflow op 160 px falen. Na CSS-herstel: **43 van 43 groepen groen**, 326 layoutmetingen zonder overloop, geen JavaScript-fouten, externe verzoeken of HTTP-foutresponses (Chromium 154.0.8037.57).
- Schermafbeeldingen vóór/na op 320, 375, 390, 430, 768 en 1280 px, inclusief de kaartgroep op 1280 px, zijn byte-identiek. De bestaande vormgeving op die breedtes is behouden.
- `python3 tools/controleer.py`: 97 HTML-bestanden, alles in orde. `python3 bronnen/tests/audit-controles.py` en `node --check site/ontwerp/tests/homepage-b.cjs`: geslaagd. De algemene browserronde door alle afzonderlijke apps is niet uitgevoerd; de volledige homepage-suite inclusief touch, landscape, geschiedenis, submap, opslagblokkade, afbeeldingen en bestaande ontwerpvarianten wel.
- De nieuwe Actions-run moet op de herstelcommit groen zijn. Overgeslagen jobs gelden niet als geslaagde controles. Echte apparaten en schermlezers zijn hieronder nog niet afgetekend.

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

