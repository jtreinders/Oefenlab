# Browserkeuring Schaallab

## WebP-beeldpilot van 21 november 2026

**Oordeel — gereed voor gebruik in het Schaallab-prototype.** De vier goedgekeurde illustraties staan op `feat/schaallab-zoom-prototype`. [Concept-PR #624](https://github.com/jtreinders/Oefenlab/pull/624)

- GitHub-head bij aanvang was `f84fd6d317e107fe2a3b8babb9f6040bb2fa67b6`.
- De vier beelden staan in commit `b486fd82eb25b7ffe2c786e49eaed6910594807d`. [Beeldcommit](https://github.com/jtreinders/Oefenlab/commit/b486fd82eb25b7ffe2c786e49eaed6910594807d)
- De exacte geteste commit met beelden, renderer en tests is `44d57a9a51a48ffddfca71b1e914a73f2111acaa`. [Geteste commit](https://github.com/jtreinders/Oefenlab/commit/44d57a9a51a48ffddfca71b1e914a73f2111acaa)

### Herkomst en bestandscontrole

Bron is het bijgevoegde `schaallab-beeldpilot-4-objecten.zip`. Het manifest vermeldt Oefenlab / OpenAI image generation als maker en omschrijft alle vier als origineel AI-gegenereerd proefbeeld. Volgens de meegeleverde leesmij zijn de beelden op zichtbare alpha bijgesneden en naar WebP omgezet. `importeer-beeldpilot.py` heeft de WebP’s byte voor byte overgenomen naar `assets/`. De vier oorspronkelijke SVG’s zijn beschikbaar als terugvaloptie.

| Bestand | Resolutie | Omvang | Catalogusmaat |
|---|---:|---:|---:|
| `aarde.webp` | 900 × 893 | 306.568 bytes | 12.742 km gemiddelde diameter |
| `jupiter.webp` | 890 × 900 | 288.330 bytes | 139.820 km gemiddelde diameter |
| `rode-bloedcel.webp` | 900 × 707 | 173.716 bytes | 8 µm diameter |
| `voetbal.webp` | 881 × 900 | 172.638 bytes | 22 cm diameter |

ZIP-integriteit, RIFF-lengte, WebP-formaat, één frame en volledige RGBA-decodering zijn voor alle vier gecontroleerd. Alle hoekpixels zijn volledig transparant. Bij alpha ≥ 128 loopt het silhouet tot de beeldranden, op één pixel onderaan bij de voetbal na. De bestanden bevatten alleen het objectbeeld. De app tekent namen, maat en schaal afzonderlijk. De vier bestanden zijn samen 941.252 bytes en worden pas gevraagd wanneer een object in de scène wordt getekend. Het testartifact bevat individuele SHA-256-hashes en alpha-metingen.

### Browser- en schaalcontrole

Desktop, tablet en mobiel zijn getest met Node 24.22.3 en Playwright 1.65.1 op Debian 13. De Node-rekentests slaagden **4/4**. `python3 tools/controleer.py` rapporteerde nul fouten en de bestaande waarschuwing over de pauzeknop van Stereolab.

| Browser | Desktop 1440 × 900 | Tablet 768 × 1024 | Mobiel 390 × 844 |
|---|---:|---:|---:|
| Chromium 159.0.8154.6 | 12 + screenshots | 12 + screenshots | 12 + screenshots |
| Firefox 159.0 | 12 | 12 | 12 |
| WebKit 27.2 | 12 | 12 | 12 |

**111 Playwright-tests geslaagd** (108 functionele tests en 3 screenshotruns), nul mislukt en nul overgeslagen. In elke browservariant laadden alle vier primaire beelden als `image/webp` via HTTP, zonder 404's, mislukte verzoeken, JavaScript-fouten of SVG-verzoeken. Geforceerde laadfouten bevestigden de terugval op SVG en vervolgens op de schematische maat, met de bijbehorende credit in het informatiepaneel.

De suite controleerde alle twintig catalogusselecties, slider, zoomknoppen, wiel, toetsenbord, slepen, pinch, focus, contrast en plaatsing na draaien en bij 320 px breedte. Chromium gebruikte CDP-touchinput. Firefox en WebKit gebruikten voor de pinch synthetische pointergebeurtenissen. Mobiele WebKit kreeg een gesimuleerde wielgebeurtenis en toonde de fullscreenknop alleen waar de API dat toeliet.

De catalogusmaat bepaalt de getekende breedte in CSS-pixels. De beeldverhouding bepaalt de hoogte en de ruimte boven het label. Bij 10⁸ m per 100 px tekent Canvas de aarde **12,742 px** breed en Jupiter **139,820 px** breed. De gemeten verhouding van de twee WebP-tekenaanroepen is **10,97316**. Ook de zichtbare silhouetbreedten van alle vier de WebP’s zijn gecontroleerd bij objectselectie, met een tolerantie kleiner dan drie fysieke pixels voor rastering. De bronresolutie bepaalt de getekende diameter dus niet.

### Screenshots

Het downloadbare werkruimte-artifact `schaallab-webp-testartifact.zip` bevat 45 Chromium-PNG’s. Elk van de drie schermformaten heeft twaalf objectbeelden (vier objecten op drie zoomstanden met geopend informatiepaneel) en drie overzichtsscènes. `overzicht.png` toont de vier objecten naast elkaar op desktop en mobiel. De schermbeelden tonen volledige objecten, leesbare labels, schaal en informatiepanelen. In het pakket staan ook de Playwright-uitvoer, Node-uitvoer, repositorycontrole, assetmetingen en benchmarkgegevens. De PNG’s komen uit de testuitvoer en staan in de map `screenshots/` van het ZIP-bestand.

### Prestatie en resterende beperkingen

De bestaande benchmark draaide per combinatie 120 zoomframes met 240 objecten in de catalogus. De nulmeting gebruikte de ontvangen branchversie met de bestaande SVG’s als primaire afbeeldingen. De WebP-versie bleef tijdens zoomen op vergelijkbare framerates. De p95-rendertijd van WebP lag tussen 1,0 en 6,0 ms per frame.

| Browser | Desktop SVG → WebP (fps) | Mobiel SVG → WebP (fps) |
|---|---:|---:|
| Chromium | 58,5 → 60,0 | 60,0 → 59,0 |
| Firefox | 59,2 → 59,2 | 59,5 → 59,0 |
| WebKit | 54,2 → 61,3 | 57,4 → 60,7 |

Een nog te laden WebP was lokaal in 9–49 ms gedownload en gedecodeerd. Voor de SVG’s was dat 2–24 ms. De schematische vorm is tijdens het laden zichtbaar en het gedecodeerde beeld wordt hergebruikt bij het zoomen. De meetgegevens staan in `prestatieresultaten.json`.

De mobiele proeven zijn browseremulaties. De uitslagen meten lokaal HTTP en decodering in de cloudomgeving. Laadtijden via een mobiel netwerk, piekgeheugen op fysieke toestellen en echte iOS-/Android-gebaren vallen buiten deze meting. De keuring dekt de vier beeldpilotobjecten. De bredere steekproef over twaalf schaalgebieden hoort bij [issue #622](https://github.com/jtreinders/Oefenlab/issues/622).

---

## Eerdere SVG-keuring

**Oordeel — GO voor een proefserie met één illustratie per schaalgebied. NO-GO voor massaproductie.** De browserkeuring valideert de schaalmotor, de plaatsing en de vier huidige proefillustraties. Voor massaproductie ontbreekt bewijs met de definitieve beeldbestanden, een actuele bron en uitsnede per object en echte mobiele hardware. Het beeld- en schaalcontract vraagt een steekproef in alle twaalf schaalgebieden. [Beeld- en schaalcontract](BEELD-EN-SCHAALCONTRACT.md) · [Projectissue #622](https://github.com/jtreinders/Oefenlab/issues/622)

## 1. Geteste versie en omgeving

Keuring op 21 november 2026 op `feat/schaallab-zoom-prototype`, [concept-PR #624](https://github.com/jtreinders/Oefenlab/pull/624). Ontvangen GitHub-head `5037563ee6a87c4ffbfe001310d9f148e75205d5`. Deze bevatte vijftien commits met onder meer pinchbediening, het Canvas-renderpad, de navigator, vier originele SVG’s en een snelle rekentest. De herstelcommit onder test is `5b0868f6201b8baa7b01424f7f4239d2dbb4bbd7`. Dit rapport is daarna toegevoegd.

Debian 13 amd64, Intel Xeon Platinum 8573C, cloud-container met een CPU-quotum van twee cores, Python 3.12.14 en Node 24.22.3. Playwright 1.65.1 draaide headless over HTTP op loopback. Desktop gebruikte DPR 1. Tablet en mobiel gebruikten DPR 2 en touch-emulatie. Firefox gebruikte touch en het mobiele viewport. Chromium en WebKit gebruikten op 390 px ook Playwrights mobiele browsermodus. Linux-WebKit draaide als WPE MiniBrowser met ontbrekende Debian-bibliotheken in de gebruikerscache.

## 2. Testresultaten

**102 geslaagd, 0 mislukt, 0 overgeslagen** in de eindmatrix. Daarvan waren 99 functionele tests en drie screenshotruns. De vier bestaande Node-rekentests slaagden. De repositorycontrole vond nul fouten en één bestaande waarschuwing over een pauzeknop in Stereolab.

| Browser | Desktop 1440 × 900 | Tablet 768 × 1024 | Mobiel 390 × 844 |
|---|---:|---:|---:|
| Chromium 159.0.8154.6 | 11 + screenshots | 11 + screenshots | 11 + screenshots |
| Firefox 159.0 | 11 | 11 | 11 |
| WebKit 27.2 | 11 | 11 | 11 |

De tests openen de live pagina en laden alle vier lokale SVG’s via de normale beeldpipeline. Ze verifiëren unieke object-ID’s, de koppeling tussen catalogus, manifest en bestanden, en afwezigheid van console- en netwerkfouten. Een aparte test onderbreekt doelbewust een SVG-verzoek en controleert dat de schaalgetrouwe proefvorm en objectinformatie bereikbaar blijven.

Alle twintig catalogusobjecten zijn gekozen via de navigator. De suite controleert het zichtbare label en beeld, de maataanduiding, zoom via schuifbalk, knoppen, toetsen, wiel en slepen, het sluiten van het informatiepaneel en focusteruggave. Met verwisselde breedte en hoogte en op 320 × 568 controleert ze overloop en botsingen tussen objecten, labels en de statusregel. De controles op namen, contrast en focus gebruiken axe-core en directe browserasserties op zichtbare focus en doelen van ten minste 44 × 44 CSS-pixels.

Chromium kreeg één- en tweevingerinput via CDP. Firefox en WebKit kregen een touch-tik via Playwright en synthetische `PointerEvent`-reeksen voor slepen, pinch en annuleren. De Playwright-mobielmodus van WebKit bood geen Fullscreen API en geen Playwright-muiswiel. De suite bevestigde daar de verborgen knop en riep de wielhandler via een `WheelEvent` aan. Rotatie is nagebootst door de viewportmaten te verwisselen.

## 3. Schermafbeeldingen

Het overdrachtspakket `schaallab-browserkeuring.zip` is beschikbaar via de downloadmap van de gedeelde Codex-werkruimte. Het bevat 24 Chromium-PNG’s, een contactblad, dit rapport, de Playwright-uitvoer in JSON en de onbewerkte benchmarkmetingen. Elk schermbeeld is beoordeeld op clipping, overlap, zichtbaarheid van het gekozen object en toegang tot het informatiepaneel.

| Scherm | Resolutie | Bestandsnamen in `screenshots/` |
|---|---:|---|
| Desktop | 1440 × 900 | `desktop-*.png` |
| Tablet | 768 × 1024 | `tablet-*.png` |
| Mobiel | 390 × 844 | `mobiel-*.png` |

Elk formaat bevat `rode-bloedcel`, `voetbal`, `aarde`, `jupiter`, `overzicht-microscopisch`, `overzicht-menselijke-schaal`, `overzicht-planeten` en `informatie-jupiter`.

## 4. Schaal en vakinhoud

### Gemeten weergave

De kern rekent met **d = 100 × L / 10^n** in CSS-pixels, met L in meter en n inclusief decimalen. Het vaste getal 100 correspondeert met de weergegeven schaal. Een stap van +1 in n maakt het beeld tienmaal kleiner. Bij +0,5 wordt de maat gedeeld door √10. Terugzoomen levert de uitgangsmaat op en het gekozen anker blijft staan zolang het beeld in de beschikbare ruimte past. Een verdubbeling van de vingerafstand geeft 0,30 decade inzoom, afgerond op de schuifbalkstap van 0,01. Dat is ongeveer 2× vergroting.

De tabel geeft grote maat gedeeld door kleine maat. De tests vergelijken de maten die de browser aan de Canvas-renderer doorgeeft met de formule en controleren de verhoudingen. Voor maatlijnen is ook de daadwerkelijke richting en lengte van de Canvas-bewerking gecontroleerd.

| Kleinere maat | Grotere maat | Verhouding |
|---|---|---:|
| Diameter Aarde | Diameter Jupiter | 10,97316 |
| Diameter Jupiter | Diameter Zon | 9,96066 |
| Diameter voetbal | Lengte mens | 7,95455 |
| Diameter zandkorrel | Lengte mier | 10,00000 |
| Lengte blauwe vinvis | Hoogte Eiffeltoren | 13,20000 |
| Hoogte Eiffeltoren | Hoogte Mount Everest boven zeeniveau | 26,81473 |
| Karakteristieke maat waterstofatoom | Diameter B-DNA | 18,86792 |

Voor Aarde–Jupiter waren bij n = 8 de beeldmaten 12,742 px en 139,820 px. De testen meten bij alle vier SVG’s bovendien de daadwerkelijke zichtbare silhouetbreedte op het canvas. De tolerantie is minder dan 3 fysieke pixels voor rastering en antialiasing. Maatlabels passen onafhankelijk van de afmeting van het geprojecteerde object.

### Controle van gegevens en uitleg

| Objecten | Controle | Referentie |
|---|---|---|
| Proton en waterstofatoom | 1,68 fm als tweemaal de elektrische ladingsstraal van het proton. 0,106 nm als tweemaal de bohrstraal. Beide zijn karakteristieke maten met een expliciete modelgrens. | [NIST protonstraal](https://physics.nist.gov/cgi-bin/cuu/Value?rp), [NIST bohrstraal](https://physics.nist.gov/cgi-bin/cuu/Value?bohrrada0) |
| DNA, coronavirus en rode bloedcel | 2 nm voor B-DNA, circa 100 nm als voorbeeldmaat voor een coronavirusdeeltje en 7–8 µm voor rode bloedcellen. De virusreferentie meet SARS-CoV-2 rond 91 ± 11 nm aan de buitenkant van de lipidenlaag. De meetkeuze staat in de uitleg. | [OpenStax DNA](https://openstax.org/books/biology-2e/pages/14-2-dna-structure-and-sequencing), [Ke e.a., Nature](https://doi.org/10.1038/s41586-020-2665-2), [OpenStax rode bloedcellen](https://openstax.org/books/anatomy-and-physiology-2e/pages/18-3-erythrocytes) |
| Zandkorrel, mier, voetbal, mens en blauwe vinvis | 0,5 mm, 5 mm en 1,75 m zijn voorbeeldmaten voor zand, mier en mens. Een wedstrijdvoetbal van 68–70 cm omtrek heeft een diameter van 21,6–22,3 cm. Een volwassen blauwe vinvis van 25 m valt binnen de beschreven soortvariatie. | [Britannica zand](https://www.britannica.com/science/sand), [IFAB spelregel 2](https://www.theifab.com/laws/latest/the-ball/), [NOAA blauwe vinvis](https://www.fisheries.noaa.gov/species/blue-whale) |
| Eiffeltoren, Mount Everest en Nederland | 330 m inclusief antenne. 8.848,86 m voor de top van de Everest boven zeeniveau volgens de meting die in 2020 gezamenlijk bekendgemaakt is. Circa 300 km als afgeronde noord-zuidmaat van Europees Nederland. | [Eiffeltoren](https://www.toureiffel.paris/en/the-monument/key-figures), [Britannica Everest](https://www.britannica.com/place/Mount-Everest) |
| Aarde, Jupiter en Zon | Volumetrisch gemiddelde stralen 6.371 km en 69.911 km voor Aarde en Jupiter. De gebruikte diameters zijn 12.742 km en afgerond 139.820 km. Voor de Zon is 1,3927 miljard m een afgeronde fotosferische diameter. | [JPL planetaire parameters](https://ssd.jpl.nasa.gov/planets/phys_par.html), [NASA Zon](https://science.nasa.gov/sun/facts/) |
| Betelgeuze | 10¹² m als orde van grootte. Een gepubliceerde schatting van 764 zonnestralen geeft ongeveer 1,06 × 10¹² m diameter en een aanzienlijke onzekerheid. | [Joyce e.a., 2020](https://doi.org/10.3847/1538-4357/abb8db) |
| Zonnestelsel, Melkweg en waarneembaar heelal | Zonnestelsel staat voor een afstand van circa 60 AE over de baan van Neptunus. De sterschijf van de Melkweg is circa 100.000 lichtjaar breed en heeft een diffuse grens. Het huidige waarneembare heelal heeft een modelafhankelijke diameter van circa 93 miljard lichtjaar, ongeveer 8,8 × 10²⁶ m. | [NASA Neptunus](https://science.nasa.gov/neptune/facts/), [NASA Melkweg](https://imagine.gsfc.nasa.gov/features/cosmic/milkyway_info.html), [Davis en Lineweaver, 2004](https://arxiv.org/abs/astro-ph/0310808) |

## 5. Prestatiemeting

De benchmark voegt 220 gesimuleerde objecten aan de twintig catalogusobjecten toe. De gesimuleerde maten liggen dicht bij elkaar, zodat veel objecten tegelijk kandidaat zijn. Over 120 frames verandert de exponent voortdurend rond de menselijke schaal. De browser meet afzonderlijk het tempo van `requestAnimationFrame`, de synchrone duur van `draw()`, toegevoegde en verwijderde objectknoppen en de synchrone tijd voor het aanmaken, toevoegen en verwijderen van knoppen. Renderduur omvat de JavaScript- en Canvas-aanroepen. Compositing en fysieke schermverversing zijn apart van die duur. De nulmeting gebruikt het oorspronkelijke HTML-bestand met dezelfde dynamisch geladen SVG-bestanden, zodat de timingverschillen vooral het render- en DOM-pad betreffen.

| Browser | Scherm | FPS basis → herstel | Render mediaan / p95 herstel (ms) | Knoppen erbij / eraf basis → herstel | Synchrone DOM-tijd basis → herstel (ms) |
|---|---|---:|---:|---:|---:|
| Chromium | desktop | 60,0 → 59,5 | 0,6 / 2,5 | 2253 / 2263 → 392 / 393 | 34,2 → 5,9 |
| Chromium | mobiel | 60,0 → 58,1 | 0,6 / 2,2 | 1595 / 1595 → 337 / 337 | 12,7 → 5,8 |
| Firefox | desktop | 57,0 → 56,1 | 2,0 / 11,0 | 2253 / 2241 → 407 / 386 | 44,0 → 17,0 |
| Firefox | mobiel | 60,0 → 60,0 | 3,0 / 7,0 | 1595 / 1595 → 446 / 441 | 28,0 → 18,0 |
| WebKit | desktop | 26,0 → 41,5 | 1,0 / 2,0 | 2277 / 2265 → 407 / 386 | 57,0 → 13,0 |
| WebKit | mobiel | 29,9 → 39,4 | 1,0 / 2,0 | 1595 / 1595 → 429 / 424 | 43,0 → 20,0 |

De mobiele runs kwamen boven 30 fps. Chromium-desktop kwam dicht bij 60 fps. Firefox-desktop en vooral WebKit-desktop bleven daaronder. De DOM-metingen verbeteren in alle zes combinaties. In de herstelde versie waren maximaal 24 labels tegelijk geplaatst op desktop en 12 tot 16 op mobiel. Bij deze drukte reserveert de nieuwe plaatsing ook ruimte voor het volledige labeldoel.

De vier SVG’s zijn elk ongeveer 0,9–1,5 kB. Resource Timing gaf over de zes herstelde runs 1,0–40,7 ms per lokaal verzoek. Voor de beelden die pas in de meting gevraagd werden, duurde laden en decoderen samen ongeveer 1,0–41,6 ms. De voetbal begon al bij de eerste scène en kon bij de decodeermeting al gereed zijn.

In Chromium was de V8-heap na expliciete garbage collection 0,96 MiB op desktop en 0,94 MiB mobiel. Dat omvat de pagina en meetinstrumentatie. De geschatte RGBA-opslag van één canvasbuffer bedroeg respectievelijk 3,96 en 3,33 MiB. De Firefox- en WebKit-metingen hebben geen vergelijkbaar getal voor de JS-heap. Totaal proces-, GPU- en piekgeheugen zijn niet gemeten.

Browseremulatie geeft geen meting op echte mobiele hardware. Een score rond 60 fps kan enkele tienden afwijken van de 60 Hz-cadans. De laadtijden zijn lokale HTTP- en decodeermetingen van vier kleine SVG’s. Productiebeelden, mobiele netwerken en piekgeheugen tijdens het decoderen vragen hun eigen meting.

## 6. Reparaties en regressiedekking

| Bevinding | Reparatie | Controle |
|---|---|---|
| De tekst rondde n af naar beneden terwijl de renderer de fractie gebruikte. Bij n = 7,03 week de schaaltekst af van de weergave. | Eenzelfde tot twee decimalen begrensde exponent stuurt schuifbalk, Canvas en schaaltekst. Schermlezers krijgen de uitgeschreven macht. | Breuken, begrenzing, zoom heen en terug en zeven objectparen in alle engines. |
| De transparante SVG-marges verkleinden het zichtbare silhouet. De initiële Aarde besloeg 480 van 512 SVG-eenheden. Jupiter besloeg circa 585 van 640 eenheden. | Vier bestaande SVG’s strak uitgesneden. De cel is gericht op de gemeten breedte. Canvas behoudt de beeldverhouding. | Alpha-meting van ieder silhouet en gedwongen SVG-laadfout. |
| Grenzen, tekst en informatiepaneel konden het gekozen object of een label raken. | Plaatsing reserveert ruimte voor de vorm én het volledige label. Paneel en statusregel krijgen eigen ruimte buiten het canvas. Een navigatorsprong gebruikt de beschikbare plaats. | Rotatie, 320 px, aanraakdoelen en zichtbaarheid van alle twintig selecties. |
| Een zoomframe verving alle objectknoppen, inclusief de knop met toetsenbordfocus. | Zichtbare knoppen blijven bestaan, de plaatsingskandidaten blijven gecachet zolang het beeldvak even groot is en het paneel beheert focus bij openen en sluiten. | DOM-identiteit en focus na zoomen, bediening via Enter en Escape, benchmarkmutaties. |
| Een verdubbeling van de vingerafstand betekende één volledige decade. Verloren pointer capture kon een gebaar onvolledig beëindigen. | Pinch gebruikt log₁₀ van de verhouding. Pointer-up, annuleren en verlies van capture beëindigen het gebaar. | Tweevingerzoom, vervolgbediening en annulering in de touch-tests. |
| Alle maten verschenen als generieke afmetingen en als ronde proefvormen. | Gescheiden categorieën voor diameter, lengte, hoogte, afstand en modelmaat. Lengtes, hoogtes en de baanmaat gebruiken maatlijnen. | Informatietypen en Canvas-lengte van horizontale en verticale lijnen. |

## 7. Resterende bevindingen naar ernst

- **Hoog voor massaproductie.** Vier van twintig objecten hebben een eigen SVG. De huidige werken zijn gestileerd. Pose, perspectief, bron, licentie, meetdefinitie en uitsnede moeten voor elk productiebeeld worden beoordeeld. Een test met 240 catalogusitems en vier lichte beelden geeft geen uitsluitsel over het geheugenbudget van de volledige beeldcatalogus.
- **Middel.** De desktoprichtwaarde van 60 fps is in de stresstest vooral in headless WebKit nog buiten bereik. Meet met de volgende beeldproef ook in Safari en op een representatieve desktop.
- **Middel.** Native touch, fysieke schermrotatie, schermlezers en fullscreen op echte iOS- en Android-toestellen vallen buiten de gemeten omgeving. Mobiele WebKit-emulatie dekt de afwezige Fullscreen API en de gebaarlogica af.
- **Middel.** Bij zeer dichte schalen plaatst het prototype hooguit 24 objecten tegelijk en slaat het objecten over die geometrisch niet passen. Objecten onder 3 CSS-pixels blijven beschikbaar in de navigator. Snelle sprongen behouden een gekozen anker voor zover de viewport plaats biedt. Een willekeurig punt onder cursor of vingers is geen zelfstandig anker.
- **Laag.** Schetsvormen en titel maken het prototype herkenbaar. Definitieve Oefenlab-typografie, didactische indeling en beeldtaal horen bij de latere inpassing van de bronproef. Live toegankelijkheid is afzonderlijk te beoordelen.

## 8. Opnieuw uitvoeren

Gebruik Node 24 en Python 3. Draai vanuit de repositoryroot. Op een Linux-machine zijn de systeembibliotheken uit de Playwright-installatiegids nodig. Bij een bevoegde installatieroute kan de browserinstallatie met `--with-deps` worden uitgevoerd. [Playwright-browsers](https://playwright.dev/docs/browsers)

```sh
python3 tools/controleer.py
node --test bronnen/schaallab/tests/schaal.test.mjs
cd bronnen/schaallab/tests
npm ci
npx playwright install chromium firefox webkit
SCHAALLAB_SCREENSHOTS="$PWD/test-results/screenshots" npm test
node benchmark.mjs > prestatieresultaten.json
```

De testserver gebruikt poort 8766. De benchmark gebruikt poort 8767. De Playwright-uitslag staat in `test-results/resultaten.json`. Zonder `SCHAALLAB_SCREENSHOTS` draait alleen de functionele matrix. Eén combinatie is te kiezen met bijvoorbeeld `npm test -- --project=webkit-mobiel`. Voor de vergelijkende benchmark moet de oorspronkelijke commit in de Git-checkout aanwezig zijn.

```sh
git show 5037563ee6a87c4ffbfe001310d9f148e75205d5:bronnen/schaallab/prototype.html > /tmp/schaallab-basis.html
SCHAALLAB_BASELINE=/tmp/schaallab-basis.html node benchmark.mjs > prestatieresultaten.json
```

Voor deze cloudmachine zijn de ontbrekende systeembibliotheken uit de Debian 13-pakketten apart uitgepakt en via de gebruikerscache aan de WebKit-bundel gekoppeld. De systeembrede Playwright-controle bleef `libGLESv2.so.2` via `ldconfig` zoeken. Na verificatie met `ldd` en een echte WebKit-start is voor deze machine `PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1` gebruikt. De tests en scores zijn afkomstig uit gelanceerde browsers.
