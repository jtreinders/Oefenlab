# Technische validatie van de verdiepingsronde

Basis PR #390: `70d4dc3`; main opnieuw gecontroleerd op `d9d398b`. Geen productiepublicatie. De proef blijft afgeschermd en niet visueel goedgekeurd. Technisch dragerontwerp: afzonderlijke concept-PR [#391](https://github.com/jtreinders/Oefenlab/pull/391), vijf contracttests, geen runtimewijziging.

| Controle | Resultaat |
|---|---|
| Canonieke Rekenhuis-modelsuite | 107 geslaagd, 0 mislukt; 83,85 s. Inclusief de twee nieuwe atelierproeven, Gaming, Cozy, Urban, oude saves, munten, rotaties, inventaris en export/import. |
| Rekenlab-modelsuite (`snel.sh`) | 185 geslaagd, 0 mislukt; 279,60 s tijdens parallelle zware controles op twee CPU's. Geen timeout verhoogd; geen aparte historische volledige volumematrix geclaimd. |
| Browserbouw | Rekenhuis 47 en Rekenlab 75 modules; beide `--check` geslaagd. |
| Websitecontrole | 122 HTML-bestanden; geen fouten. Bestaande Meetlab-leerhulpwaarschuwing buiten scope. |
| Volledige Rekenhuis-browsersuite | Definitieve run onafgebroken geslaagd, exit 0. Schema 1–6, inventaris/munten/boosters, bouwen, huis, tuin, 4B/4C/4D, echte muis/touch, toetsenbord, blocked storage en echte bestandsimport/-export. Geen JS-fouten, ontbrekende bronnen of externe verzoeken. |
| Koppeling 5A en 5B | Beide volledige scripts geslaagd, exit 0. Echte antwoorden, ontvangst, herladen, foutopslag, retry en exact één betaling; 390/768/1280. |
| Gaming-proef | Chromium en Firefox: 390/768/1280; kopen, plaatsen, selecteren, draaien, opbergen, licht, pauze, reduced motion, herladen, huis, echte export/import en standaardafscherming geslaagd. Gewone save bytegelijk. |
| Nieuw bureauatelier | Chromium en Firefox: 390/768/1280; echte bedieningsknoppen, monitor selecteren/draaien, bureau draaien/verplaatsen/opbergen/terugplaatsen, afzonderlijke accessoires, herladen, download/import, oude save, geen dubbel bezit of muntwijziging. Touch in Chromium; Firefox ondersteunt Playwright-touchcontext niet. Gewone save en bestaande Gaming-voorbeeldsave zijn beide vooraf geladen en blijven na ateliergebruik bytegelijk. |
| Laatste gerichte lus | Na begrenzing van schermreflectie bij kwartslagapparatuur: zes Gaming-/ateliermodeltests opnieuw groen, 80 broncontouren binnen het kader en de volledige Chromium-atelierproef opnieuw geslaagd. |
| WebKit | Engine gedownload en start werkelijk geprobeerd. Geblokkeerd door libgtk-4, libgraphene, libharfbuzz-icu, libmanette, libhyphen en libGLESv2; geen systeeminstaller/sudo beschikbaar. Geen geslaagde WebKit-proef geclaimd. |
| Vergelijkingspagina | Alle beelden laden en geen horizontale overloop op 390/768/1280; geen browser-/HTTP-fouten. |
| SVG-bronketen | 48 gewone aanzichten plus 32 atelieraanzichten bytegelijk te genereren; `--check` groen. Alle 80 echte SVG-`getBBox()`-contouren binnen 320×320. |
| Rasterbronketen | Acht 640×640-WebP's, transparante buitenranden, zelfde logische 320×320 en anker (160,180). De acht runtimebestanden zijn bytegelijk opnieuw opgebouwd uit bewaarde PNG-bronnen. |

Eerste mislukkingen: het nieuwe importveld veroorzaakte mobiele overloop en is begrensd. Een vroege atelierproef bereikte tijdens veel parallelle browser-/modelwerkzaamheden geen `networkidle` binnen 30 s; de volledige proef is daarna zonder timeoutverhoging herhaald en geslaagd. Firefox was aanvankelijk niet geïnstalleerd; na installatie slagen beide matrices. De tussentijdse algemene browser-/modelruns zijn niet als eindbewijs gebruikt: de definitieve algemene browserrun en canonieke modelrun zijn volledig afgerond.

De vaste tests, getimede scripts en captures staan in `bronnen/rekenhuis/tests/`. Voor de canonieke modelrun: `node --test bronnen/rekenhuis/tests/model.test.mjs`; de atelierproeven worden nu ook door CI via deze suite uitgevoerd. Browsercommando's staan in het historische testdocument; toegevoegd: `browser-gaming-atelier.py`, `capture-gaming-details.py`, `capture-gaming-before-details.py`, `check-gaming-bounds.py`, `performance-gaming-verdieping.py` en `benchmark-gaming-hybrid.py`.

## A/B-formaatkeuze

Vier aanzichten per object; PNG en WebP zijn dezelfde nieuwe illustraties. De SVG is de werkelijke vorige PR-bron, geen automatisch opgeschaalde vector.

| Object | Vorige SVG | Nieuwe PNG | Nieuwe WebP |
|---|---:|---:|---:|
| Stoel | 97.229 B | 168.830 B | 45.042 B |
| Bank | 74.138 B | 280.129 B | 44.798 B |
| Samen | 171.367 B | 448.959 B | 89.840 B |

WebP bespaart bij deze twee reeksen **47,6% beeldbytes** tegenover de eerdere SVG's. PNG blijft in de bronmap, buiten `site/`. Het visuele materiaal is duidelijk beter op dezelfde bronruimte; 640px-resolutie geeft voldoende reserve voor winkel/kamer op de geteste breedtes, maar is niet onbeperkt schaalbaar zoals vector. Transparantie is aanwezig, inclusief tussen de objectdelen. Er is geen wit achtergrondvlak in de runtime. De resterende alpha-rand en organische vormvariatie moeten bij grote vergroting artistiek beoordeeld blijven.

De onderhoudslast is hoger: nieuwe AI-generaties zijn niet bytegelijk en exacte 3D-samenhang wordt niet gegarandeerd. Vier vaste, gecontroleerde bronnen met bronhashes en deterministische extractie zijn daarom verplicht. WebP is hier gekozen voor twee zachte meubels; voor constructies en kleine accessoires is geen automatische rasteruitrol gedaan.

`hybride-metingen.json` bevat een aparte Chromium-proef met data-URL's, negen decodeermonsters en 100 canvasdraws. Eerste decode voor vier beelden: stoel SVG 42,0 / PNG 48,6 / WebP 73,1 ms; bank 20,4 / 27,6 / 55,3 ms. Cached medianen: stoel 0,1 / 0,8 / 1,2 ms; bank 0,1 / 0,3 / 0,3 ms. Vierbeelden-canvasdraw: stoel 0,513 / 0,015 / 0,017 ms; bank 0,227 / 0,022 / 0,012 ms. Dit is een lokale microbenchmark met cache-/planningseffecten en canvascommando's; geen bewijs van snellere totale app, compositor of fysieke telefoon.

## Scène en bestanden

Vergelijking **vorige PR-head 70d4dc3 → deze ronde**, niet opnieuw vanaf main. Beide servers gebruiken dezelfde tien oorspronkelijke objecten en dezelfde meetcode. Vijf opwarmrenders; negen series van dertig, mediaan per render. Gemeten na de zware model-/browserruns. Laden omvat eerste scèneopbouw plus laden/decoderen van objectbeelden. De twaalfobjectenkamer is apart vermeld. Ruwe resultaten: `prestaties-verdieping.json`.

| Breedte | Scèneopbouw oud → nieuw | Draai/verplaats oud → nieuw | Eerste beeld oud → nieuw | Nieuwe 12-objectenkamer |
|---|---|---|---|---|
| 390 | 2,81 → 1,70 ms | 1,88 → 1,75 ms | 233,4 → 174,2 ms | 2,08 ms |
| 768 | 2,40 → 1,85 ms | 1,82 → 1,62 ms | 263,5 → 159,2 ms | 2,32 ms |
| 1280 | 1,90 → 2,56 ms | 1,69 → 1,67 ms | 171,1 → 207,5 ms | 2,12 ms |

Geen algemene versnellingsclaim: de 1280px-scèneopbouw en eerste laadmeting zijn trager. Alle lokale scène-opbouwmedianen blijven onder 3 ms. Dezelfde 40 gekozen aanzichten: 430.965 → 385.544 B (**−10,5%**). Met bed/kleed: 482.868 → 471.136 B (**−2,4%**). Hoofdscène-DOM 266 → 268 elementen; grotere proef 355.

**Pakketkosten zijn hoger:** alle bewaarde reserve-SVG's, 32 atelieraanzichten en acht WebP's samen 1.061.043 B tegenover 482.868 B proefassets in de vorige ronde (**+119,7%**), exclusief manifest/code en ongewijzigde standaardassets. Daarvan is 330.685 B uitsluitend voor de dragerproef. Niet alle varianten worden tegelijk geladen. Bron-PNG's en screenshots staan buiten de site. Er is geen betrouwbare geheugencijfermeting of fysiek toestelonderzoek uitgevoerd. De afgeschermde proef is kleiner qua gekozen beeldreeksen, niet qua totale distributiemap.

## Oplevering

Main en de werkbranch zijn opnieuw vergeleken vóór push; geen conflicten of noodzakelijke voorgangers. #390 blijft open voor visuele beoordeling. Spelcode `c1406d6` is op GitHub groen: [algemene controle](https://github.com/jtreinders/Oefenlab/actions/runs/42410430703) en [Rekenhuis-CI](https://github.com/jtreinders/Oefenlab/actions/runs/42410430681). De aangescherpte opslagopzet wijzigt alleen de browsertest; de actuele headcontrole wordt ook in de PR vastgelegd. Browser-/zip-stappen worden bij PR’s door de bestaande workflow overgeslagen; de browserresultaten hierboven zijn lokaal uitgevoerd. Geen merge en geen productiepublicatie.
