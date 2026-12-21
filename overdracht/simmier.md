# Mierenlab – verdergebouwde speelbare versie

Open `site/biologie/simmier/index.html` in een browser nadat de zip volledig is uitgepakt.
Voor lokaal spelen op Windows is ook één losse Mierenlab-spelen.html geleverd, met alle beelden ingesloten.

## Twee spelstanden

- **Expeditie:** tuin → tapijt → keukenvloer → spoelbak. Lever in ieder nieuw vak twee stukjes voedsel af aan je eigen nest om de volgende doorgang vrij te spelen. Volg het pad naar die doorgang en gebruik E of de knop. In het laatste vak win je door de rode koningin te verslaan. Elk vak heeft zijn eigen levende kolonie, rood en zwart nest en speltoestand. Het verlaten vak wordt gepauzeerd, en bij terugkeer wordt zijn toestand hervat. Het is geen 192-vakkenreconstructie van SimAnt.
- **Kort spel:** Claude’s bestaande tuinduel en winvoorwaarde blijven behouden. De presentatie gebruikt nu de scrollcamera en nieuwe beeldlaag. De tweede moeilijkheid in het oorspronkelijke duel is ongewijzigd.

## Bediening

Pijltjes/WASD of klik/tik op het terrein sturen de gele mier. Spatie pakt of legt voedsel neer. Enter/N bij een nestingang: in of uit. E bij een vrijgespeelde doorgang. De minimap en de cameraknoppen verplaatsen alleen het kijkvenster; **Volg geel** of F volgt de mier weer. Om de volgende plek te vinden helpt *Loop naar volgende doorgang*; vertrek blijft een aparte actie. Met *Dichterbij* vergroot je dezelfde scène. Op touch is er ook een richtingstoetsenblok.

## Documentatie voor repo-integratie

- Productiepad: `site/biologie/simmier/`. De zip wijzigt geen homepage, logboek, sitemap of kastregister. Gebruik `python3 bronnen/mierenlab/code/build.py --oefenlab` vanuit volledige checkout om de gedeelde stylesheet en terugknop mee te nemen. Zonder optie bouwt dit een zelfstandige map die offline werkt. Met `--zelfstandig pad.html` wordt alle eigen art in één HTML ingesloten.
- Voor publicatie hoort de verborgen kast bij Biologie. Omschrijving: **Leid je eigen kolonie. Verzamel voedsel, graaf gangen en volg de mieren van de tuin tot aan de spoelbak.** Neem voor de kast een echte in-game opname na acceptatie, niet een beeldproef.
- Canvas gebruikt wereldcoördinaten 3072 × 1536 voor de vier oppervlakken, 2560 × 1672 voor het nest inclusief bovenzone. De sprite van een werkster krijgt een tekenvak van 34 wereldpixels. Oude raster- en simulatieafmetingen blijven behouden voor bestaande saves. De botsingsrechthoeken staan in `gebieden.js`; buiten zijn de spin, regen, maaier, voetstappen, mierenleeuwkuilen en bewegende rups actief. Binnen nemen we de buitengevaren niet mee.
- Tunnelvloeren worden per bestaande gangcel getekend; nieuwe graafcellen verschijnen meteen. Originele spelbestanden, screenshots, de emulator, externe fonts en leerlingtracking zitten niet in deze oplevering.
- Opslag: lokaal onder mierenlab-v2, met leesondersteuning voor het oude mierenlab-v1-formaat. Bewaar bij online integratie het bestaande pad als er al gebruikers op spelen. Opslag van losse offline bestanden kan per locatie/browser gescheiden zijn.
- Niet getest: fysieke telefoon, Safari en leerlingensessies. Chromium-proeven gebruiken gescripte beginstanden voor route en eindgevecht; er is geen meerdaagse handmatige test gedaan.

## Tests

`node bronnen/mierenlab/test/geel.js`, `node bronnen/mierenlab/test/win.js`, `node bronnen/mierenlab/test/balans.js` en `node bronnen/mierenlab/test/gebieden.cjs`. Speelpad in browser: `CHROME_BIN=/pad/naar/chrome node bronnen/mierenlab/test/doorbouw.cjs` (Playwright vereist). Voer die uit vanuit deze map, na de standaardbuild en de zelfstandige HTML-build.

## Volledig spel en Werkbank (nieuw)

- **Volledig spel:** de macrokaart is 12 × 16 vakken, met 64 huisvakken en 128 tuinvakken. Dubbelklik op een zwart vak of gebruik *Speel dit vak*. De actieve kaart simuleren we mier voor mier; de computer rekent de andere actieve kolonies intussen strategisch door, inclusief groei, voedsel, conflicten en rode uitbreiding. Kweek in een veilig zwart vak met voldoende mieren en voedsel. Een vliegklare koningin vertrekt vanuit het actieve vak, maximaal drie orthogonale stappen ver; het doel opent na haar aankomst. 45 of meer huisvakken volledig zwart en geen rode kolonie over is winst. Strategische saves staan los van korte spelen en expeditie.
- **Werkbank/Godmodus:** zet voedsel, stenen of mieren neer, wis een object, start zware regen of plaats een abstracte insecticideproef. Deze stand overschrijft een opgeslagen partij niet. Willekeurige zware regen kan de laagste verbonden gangen vullen; het water stijgt, mieren kunnen vluchten en na regen loopt het geleidelijk weg. In Kort spel en op Makkelijk kan een koningin alleen door vijandelijke mieren sterven.
- **Besturing en dieren:** tik op een bestemming om te lopen; bij een kuil mikt de speler op de veilige rand. Dubbelklik of dubbeltik op een levende zwarte mier om haar te besturen. Een wissel na verlies neemt geen loopdoel of ingedrukte richting over. De gezondheidsgrens voor automatisch eten is 0–100%; boven de grens kun je voedsel dragen. Groepsaanval: rekruteer drie mieren of minstens twee naast je gele mier, en druk J in de buurt van een dier (of Shift-klik op het dier). De spin, rups, bladluis en mierenleeuw kunnen voedsel opleveren. 0,1× en 0,5× vertragen de hele spelsimulatie.
- **Graven:** in je eigen nest gebruik je *Gang graven* om steen heen, of *Kamer graven* voor ruimte aan het einde van een route. Verbonden open cellen worden als afgeronde gangen en kamers getekend; het water volgt hetzelfde masker. Graaf naar de bovenrand om een extra uitgang te maken, op een willekeurige vrije plek in het vak. De koppeling is in beide richtingen en wordt opgeslagen.
- **Eenvoudig kaartje:** zet details, de cameraomtrek en de locatiepuntjes van mieren uit. Toont alleen uitgangen, dieren en lichtblauw voedsel. Gewone minikaart blijft apart beschikbaar.

Extra regressies: `node bronnen/mierenlab/test/{wereld,weer,besturing,gangen,dieren}.cjs` per bestand en `node bronnen/mierenlab/test/volledig-browser.cjs` voor de volledige UI. De browsersimulatie gebruikt gecontroleerde beginstanden. Safari en een fysiek mobiel toestel zijn niet getest.

## Snelle start, randscrollen en volledig scherm

- **Snelle start** is een extra startscenario van Volledig spel. Op Normaal/Moeilijk starten beide kleuren met drie kolonies. Op Makkelijk krijgt zwart vier kolonies van 24, 21, 19 en 17 mieren; rood houdt drie kolonies van 11, 10 en 9. De gewone start, winstregels, koninginnenkweek en achtergrondsimulatie blijven hetzelfde. Het gekozen scenario wordt met de wereld opgeslagen.
- **Randscrollen** staat standaard aan voor een muis. Laat na een korte pauze de aanwijzer bij de rand van het canvas staan; de camera schuift zonder de mier te verplaatsen. Naar het midden of buiten het canvas stopt de beweging. Gebruik *Volg geel* om opnieuw te volgen; de knop *Randscrollen* kan het ook uitzetten. Touch krijgt dit niet automatisch.
- **Volledig scherm** gebruikt browserfullscreen als die is toegestaan. De volledige bediening blijft beschikbaar; sluit met Esc of de knop. Als de browser geen schermvullende API aanbiedt, vult het spel het browservenster in plaats van het systeemscherm.
- Extra tests: `node bronnen/mierenlab/test/snelle-start.cjs` en `CHROME_BIN=/pad/naar/chrome node bronnen/mierenlab/test/rand-en-scherm.cjs`. Maak voor de browsertest eerst de mapversie en `Mierenlab-snelle-start-spelen.html` met de buildoptie `--zelfstandig`.

## 3D-kaart en spelstandkeuze

- De wereldkaart opent standaard als een zelfgetekende isometrische maquette: links een huis met opengewerkte kamers en rechts een tuin met paden, hek en schuur. Het is een 2D-projectie met 3D-uitstraling, geen WebGL-model. Geen externe afbeeldingen of SimAnt-assets nodig.
- Dezelfde 192 spelvakken blijven selecteerbaar. Klik of tik op een ruit om te kiezen, dubbelklik om een zwart vak te spelen, of gebruik *Speel dit vak*. Met de pijltjestoetsen kies je een vak en met Enter open je het. *Plat raster* biedt dezelfde vakken op een recht raster.
- Het beginmenu laat Volledig spel, Snelle start, Expeditie, Kort spel en Godmodus vóór de moeilijkheid zien. Vanuit de wereldkaart opent *Andere spelstand* hetzelfde menu, zonder de partij direct te beëindigen. Je kunt vanuit dat menu ook doorgaan zonder een nieuwe partij te beginnen.
- Browserregressie: `node bronnen/mierenlab/test/wereldkaart-en-menu.cjs` op desktop en 390 px mobiel (met Playwright en Chrome). De oude regressie kiest zo nodig eerst *Plat raster* voor de rasterknoppen.

## Voortplanting zoals in DOS en Retro-tuin

- De oorspronkelijke Caste Control verdeelde nieuw broed over werksters, soldaten en voortplanters. De tutorial raadde voor de oefening ongeveer zeven mannetjes en zeven jonge koninginnen aan; dat is geen harde spelregel. Daarna begon je met **Mate** een aparte paringsvlucht. Zodra je bevruchte koninginnen had, koos je handmatige plaatsing binnen drie vakken of liet je de computer kiezen. Bronnen: https://www.gamesdatabase.org/Media/SYSTEM/Microsoft_DOS/Manual/formated/SimAnt_-_The_Electronic_Ant_Colony.pdf#page=19 en https://www.retrogames.cz/manualy/DOS/SimAnt_-_DOS_-_Manual.pdf#page=56.
- In deze versie verdeelt het ingestelde percentage echt de nieuwe geboorten; werksters en soldaten delen de rest. De lokale, actieve kaart telt eigen uitgekomen poppen; andere vakken houden hun voortplanting strategisch bij. Als er te weinig voedsel of te weinig ruimte is, komt er minder broed; voortplanters kosten extra voedsel. **Start kweek** is een preset van 40%, geen tweede mechaniek.
- Per vak: aparte telling voor mannetjes, jonge koninginnen en bevruchte koninginnen. Eén mannetje en één jonge koningin volstaan om een ronde te beginnen; dat is onze toegankelijkere spelkeuze. Na verzending landt de koningin na een korte reistijd. De oude voorraad vliegklare koninginnen wordt behouden bij het laden van een bestaande campagne. De twee meldingen onderscheiden geboorte en het afronden van de paringsvlucht; bij handmatig kan de speler daarna een vertrekvak kiezen en een koningin sturen.
- **Tuin: Modern / Retro** onder het speelveld. De Retro-tuin is een eigen VGA-achtige pixelweergave (geen originele gamebeelden): gedekte grijs-olijfkleurige grond, grijze stenen, kleine planten en contrasterende voedselstipjes. Het kijkvenster is ruimer. Dit verandert geen kaartcellen, dieren, botsingen of posities. Het kleurenthema van huis en nesten blijft behouden.
- Extra regressie: `node bronnen/mierenlab/test/kweek-en-retro.cjs` op desktop en 390 px mobiel (met Playwright en Chrome), vanuit de projectmap na bouwen van de mapversie en `Mierenlab-kweek-en-retro-spelen.html`.

## Ingangen op Oefenlab

- Biologie → Ecologie → Simmier: `biologie/simmier/` kiest **Snelle start**.
- Speelhal → Simmier: `biologie/simmier/?via=speelhal` kiest **Kort spel**.
- Beide ingangen gebruiken dezelfde spelcode, voortgang en instellingen. Er start pas een nieuw spel na niveaukeuze.
- Bouw en vergelijk: `python3 bronnen/mierenlab/code/build.py --oefenlab` en daarna hetzelfde commando met `--check`.
