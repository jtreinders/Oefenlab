# Rekenhuis 4D — speelbare hoogwaardige voorbeeldtuin

Datum: 22 oktober 2026. Status: **Ter visuele beoordeling**. Implementatiebranch: `feature/rekenhuis-fase4d-tuin`; vervolgbranch: `fix/rekenhuis-fase4d-controles`. Uitvoering expliciet opgedragen na samenvoeging van [het plan uit PR #75](REKENHUIS-4D-VOORBEELDTUIN.md). Geen merge of publicatie door de assistent uitgevoerd; de nieuwe vormgeving is uitsluitend een proef. GitHub registreert dat **PR #78 op 22 oktober om 21:38:21 UTC door `jtreinders` is samengevoegd** (`088b2ea`), terwijl de laatste controles nog liepen. De laatste terugvalcorrectie en actuele testregistratie worden daarom in een afzonderlijke vervolg-PR ter beoordeling aangeboden. Die correctie houdt kaarten van artikelen zonder 4D-profiel exact gelijk; de zeven illustraties en 108 screenshots veranderen niet.

## Openen en beoordelen

Start een lokale HTTP-server vanuit `site/`. Open daarna:

- **Speelbare tuin:** `wiskunde/rekenhuis/?tuinproef=1`.
- **Alle objecten en vier aanzichten:** `wiskunde/rekenhuis/tuinvergelijking.html`.
- **Gewoon spel:** `wiskunde/rekenhuis/`.

De ingang staat ook in het bestaande docenttestlab. Het gewone spel en de bestaande 4B-/4C-proeflinks behouden hun presentatie. De 4D-proef bewaart haar eigen schema-4-spel onder `rekenhuis_proef_4d_v1`; `rekenhuis_v1` wordt daarbij niet gelezen of overschreven. Bij geblokkeerde of beschadigde proefopslag blijft de tuin speelbaar/exporteerbaar zonder beschadigde opslag te overschrijven. Import vervangt alleen het geopende proefspel. De vergelijkingspagina leest/bewaart geen spelvoortgang.

De proef begint met één gekocht/geplaatst exemplaar van elk artikel en testmunten die via bestaande gesimuleerde beloningen zijn verkregen. De acht kosten samen **995 munten**. Daarna kun je alle acht opnieuw kopen, vrij plaatsen, draaien, verslepen, met toetsenbord verplaatsen en opbergen. Geen nieuwe plaatsings-, prijs- of beloningsregels. De normale startmunten blijven 25.

## Wat is gemaakt

Zeven nieuwe gedetailleerde rasterillustraties, elk met vier afzonderlijke perspectieven en echte alpha: struik, bloemenperk, tuinbank, parasol, ligstoel, vijver en hek. Bronnen hebben onder meer kleine bladeren en takjes, losse bloemblaadjes en aarde, houtnerf/verbindingen/bouten, stofnaden/plooien, verschillende steenoppervlakken, waterreflecties en contact-/slagschaduw. Het hek heeft transparante openingen. Geen eenvoudige geometrische SVG als definitieve vervanging, geen hele tuinafbeelding als achtergrond, geen meegeknipte winkelprijzen of UI.

De bestaande boom is de achtste illustratie. Haar vier WebP-bestanden, `tree-assets.mjs`, `tree-quality.mjs` en oorspronkelijke rasterbron zijn **ongewijzigd**. De bestaande 4C-hash-/ankertests blijven slagen. Op de voorbeeldtuinscreenshots worden alle objecten op dezelfde wereldschaal weergegeven; de losse beoordelingskaarten vergroten elk object voor materiaalinspectie.

Voor de bronnen zijn de opgeslagen 4C-kaarten, het oorspronkelijke concept en de bestaande boom gebruikt met de ingebouwde imagegen-tool. De volledige eerste prompts, correctieprompts, definitieve ongewijzigde RGBA-bronnen en exportregistratie staan in `bronnen/rekenhuis/visueel/garden-4d*`. Herhaalde kijkrichtingen bij meubels/bloemen zijn gericht opnieuw geïllustreerd. Alle zichtbare RGB-pixels en alpha van de gerasterde export zijn na lossless WebP-decode gecontroleerd. De export verkleint grotere bronnen naar het uitvoerbudget; lossless betreft die uitvoerpixels, geen claim dat resampling de originele bronpixels bewaart.

Vier geschilderde aanzichten zijn geen exact gedeeld 3D-model. Kleine variaties in nerf, bloemen, stenen en constructiedetails tussen richtingen blijven mogelijk. De opdrachtgever beoordeelt of detail, silhouetten, schaduw en samenhang bij de boom passen; technische tests kennen geen esthetisch akkoord toe.

## Scène en spelcompatibiliteit

De tuin blijft de bestaande kavel `garden-1` van 24 × 24 tegels met het bestaande huis. Het technische plan zette boom en struik achter het huis; de eerste browseropname liet zien dat ze daar deels schuilgingen. Voor de beoordelingsscène zijn hun plaatsen en die van het bloemenperk naar de vrije voor-/linkerzijde verschoven: boom `(-3,8)`, struik `(0,10)`, bloemenperk `(3,10)`. Bank `(9,2)`, parasol `(13,2)`, ligstoel `(16,2)`, vijver `(10,7)` en hek `(7,13)` blijven apart. Begincamera is 150%; de bestaande zoomgrenzen en camera-/plaatsingslogica zijn behouden.

De acht catalogus-ID's, prijzen, voetafdrukken, hoogtes, vier rotaties en `furniture`-laag zijn gelijk. Het hek blijft één 1×1-segment. De vijver blijft laag en 3×3, zonder vastgebakken hoge bomen. Parasol en ligstoel zijn afzonderlijke instanties op aparte cellen. Isometrie, huisbuffer, botsingen, kavelregels, hitpolygonen en dieptevolgorde zijn ongewijzigd. De bestaande renderers tekenen nog steeds elk spelobject afzonderlijk.

Geen wijzigingen in `storage.mjs`, `estate.mjs`, `world.mjs`, `shop.mjs`, `rewards.mjs`, `boosters.mjs`, catalogusprijzen of Rekenlab. Bewaarde voortgang en export/import blijven schema 4; geen beeldprofiel, URL of beeldbytes in de save.

## Gedeelde presentatiearchitectuur

`visual-assets.mjs` koppelt de zeven gegenereerde profielen plus de bestaande boom aan catalogus-ID's. `resolveVisual(item, rotation, profile, options)` kiest één `{href,size,anchor}` voor de renderer. Wereld, thumbnails, inventaris en plaatsingsvoorbeeld gebruiken dezelfde resolver; huis-/projectweergave heeft een compatibele standaard. Projectfasen en bestaande animatieframes behouden hun paden. Een ontbrekend profiel/artikel gebruikt de bestaande catalogusmetadata.

Alleen de 4D-ingang kiest `garden-4d`; de standaard is `standard`. Geen DOM-nabewerking of extra objectregex per nieuw artikel. Een volgend catalogusartikel vraagt bronwerk en vier registraties, geen nieuwe rendererfunctie. `build-garden.cjs` exporteert registergestuurd uitsluitend de nieuwe uitvoermap en metadata. Bestaande generatoren en boomexports blijven intact. Alleen lokale bestanden; geen framework, CDN of nieuwe runtimebibliotheek.

## Beelden en kosten

| Artikel | Vier uitvoerbeelden samen | Ruwe RGBA samen |
| --- | ---: | ---: |
| Boom, bestaande 4C | 1.601.990 bytes | 6.289.808 bytes |
| Struik | 491.954 bytes | 1.658.880 bytes |
| Bloemenperk | 400.406 bytes | 2.288.640 bytes |
| Tuinbank | 467.856 bytes | 2.829.312 bytes |
| Parasol | 806.816 bytes | 6.289.808 bytes |
| Ligstoel | 422.248 bytes | 3.254.272 bytes |
| Vijver | 707.282 bytes | 3.598.336 bytes |
| Hek | 316.312 bytes | 2.328.576 bytes |
| **Totaal 32 aanzichten** | **5.214.864 bytes** | **28.537.632 bytes ≈ 27,2 MiB** |

Eén richting van elk: **1.307.686 bytes** aan objectbeelden. Alle drie beeldbudgetten uit het plan worden gehaald (8 MB totaal, 2 MB voor acht actuele richtingen, 32 MiB ruwe RGBA). Browser-/GPU-kopieën komen bovenop deze ruwe buffers. Bron-PNG's samen ongeveer 11 MB, buiten het sitepakket; screenshots staan eveneens buiten `site/`. De site krijgt circa 3,6 MB nieuwe spelbeelden naast de bestaande boom. De runtime deelt beeld-URL's tussen instanties en laadt geen volledige 32-cellenatlas. De winkel/inventaris gebruiken richting 0, een geplaatste rotatie laadt haar eigen bestand wanneer nodig.

## Screenshots

Echte Chromium-browseropnamen in [rekenhuis-4d-beelden](rekenhuis-4d-beelden/), geen gegenereerde tuinscènes:

| Formaat | Complete tuin | Winkel | Alle objecten |
| --- | --- | --- | --- |
| Telefoon 390 px / DPR 2 | [Tuin](rekenhuis-4d-beelden/tuin-390.png) | [Winkel](rekenhuis-4d-beelden/winkel-390.png) | [Objectkaarten](rekenhuis-4d-beelden/objecten-390.png) |
| Tablet 768 px / DPR 2 | [Tuin](rekenhuis-4d-beelden/tuin-768.png) | [Winkel](rekenhuis-4d-beelden/winkel-768.png) | [Objectkaarten](rekenhuis-4d-beelden/objecten-768.png) |
| Desktop 1280 px / DPR 1 | [Tuin](rekenhuis-4d-beelden/tuin-1280.png) | [Winkel](rekenhuis-4d-beelden/winkel-1280.png) | [Objectkaarten](rekenhuis-4d-beelden/objecten-1280.png) |

Per artikel staan daarnaast alle vier richtingen op elk formaat in `garden-<artikel>-<rotatie>-<breedte>.png`: **96 afzonderlijke objectopnamen**. `spelen-<breedte>.png` toont de volledige proefpagina met bediening. In totaal 108 screenshots.

![Alle acht objecten in de speelbare tabletproef](rekenhuis-4d-beelden/tuin-768.png)

## Tests en prestaties

Uitvoer: [rekenhuis-4d-tests.txt](rekenhuis-4d-tests.txt).

| Controle | Resultaat |
| --- | --- |
| Rekenhuis-modelsuite | **53/53** geslaagd; inclusief vier nieuwe 4D-groepen, acht vaste artikelcontracten, opslagisolatie, rotaties/botsingen, bronankers, hashes en beeldbudgetten |
| Actuele Rekenlab-modelsuite | **114/114** geslaagd; geïntegreerde generatoren van actuele main behouden |
| Volledige Rekenhuis-browserreeks | Fase 1–4D geslaagd op 390/768/1280 px: bestaande touch-/muis-/toetsenbordbediening, camera/pinch, munten/boosters, huis, kavels, projecten, oude proeflinks en opslag |
| Gerichte 4D-browserreeks | Acht aankopen per formaat, vier rotaties per artikel, geldig/ongeldig plaatsen, toetsenbordverplaatsing, opbergen, herladen, echte bestandsexport/import en gewone opslag bytegelijk behouden |
| Geblokkeerde opslag | Acht zichtbare proefobjecten, spelen en export mogelijk; beschadigde proefopslag blijft intact |
| Beeldexport | 28 nieuwe WebP's met alpha, celregistratie en hashes; lossless zichtbare pixels gecontroleerd; bestaande vier boombeelden onveranderd |
| `python3 tools/controleer.py` | **Alles in orde**: 78 HTML-bestanden, 36 onderdelen in acht vakken |
| `python3 bronnen/tests/audit-controles.py` | Geslaagd |
| Algemene sitebrowsercontrole | **63 pagina’s in orde**; uitsluitend twee bekende Schakelingenlab-scrollwaarschuwingen (567/615 px bij telefoonbreedte 390 px) |
| `git diff --check` | Geslaagd |

De standaard Playwright-browserdownload ontbrak. De algemene repositorytool is daarom ongewijzigd uitgevoerd via een tijdelijke Python-launcher die alleen `/usr/bin/chromium` als browserpad doorgeeft. De Rekenhuis-runner gebruikt zijn bestaande `REKENHUIS_BROWSER`-optie. Geen nieuwe browser-/Sharp-afhankelijkheid in de site of wijzigingen in `tools/`.

De eerste prestatiepassage met gelijktijdige browserreeksen is afgebroken; de definitieve meting draait afzonderlijk. Ook na de laatste hekankerregistratie is opnieuw gemeten. Bij 32 instanties worden alle **32 unieke aanzichten** gebruikt; elke variant staat werkelijk via de bestaande plaatsingsfuncties in de wereld. Drie runs per profiel/aantal/formaat, telkens twaalf opwarmframes en 120 meetframes.


Metingen: [prestaties.json](rekenhuis-4d-beelden/prestaties.json). Chromium 154.0.8037.57, Linux, INTEL(R) XEON(R) PLATINUM 8573C. Vensters op een desktophost; geen apparaatbrede FPS-belofte.

| 32 objecten | Oude beelden: JS/DOM p95 | 4D: JS/DOM p95 | 4D: rAF p95, slechtste run |
| --- | ---: | ---: | ---: |
| 390 px | 4.0 ms | 3.4 ms | 16.8 ms |
| 768 px | 3.6 ms | 5.0 ms | 33.2 ms |
| 1280 px | 6.6 ms | 3.3 ms | 16.8 ms |

JS/DOM-p95 is hier de mediaan van de drie afzonderlijke p95-waarden; rAF toont bewust de slechtste p95 van de drie runs. De koude laadproef (cache uit, 10 Mbit/s, 100 ms latency, tabletvenster) toont de hele app en acht gedecodeerde wereldbeelden binnen **2228 ms**, onder de voorgestelde grens van 4 s. Laad-/decodewaarden van de overige runs zijn lokaal HTTP met mogelijk warme cache.

**Open prestatiecriterium:** de voorgestelde relatieve grens van hoogstens 20% extra JS/DOM-p95 wordt niet overal gehaald: 768 px: 3.6 → 5.0 ms (+39%). De absolute tijden blijven klein; de rAF-p95 van de nieuwe 32-objectscène blijft in alle drie formaten binnen circa 33,4 ms. Dit is een expliciete afwijking ter beoordeling, geen stilzwijgend versoepelde eis. Vóór invoering als standaard zijn vooral metingen op fysieke tablets nodig.

## Grenzen voor beoordeling

- Browserformaten en touch/DPR zijn geëmuleerd op een Linux-desktophost. Geen fysiek iPhone/iPad, Safari, Firefox, schermlezer of leerlingenherkenningsproef uitgevoerd. Een fysieke apparaatproef en visueel akkoord blijven nodig vóór productiegebruik.
- Raster blijft eindig bij extreme zoom/DPR. De bestaande zoom tot 400% blijft beschikbaar; de primaire detailbeoordeling is op normale werkzoom en 200%.
- Het huis en de grasbasis behouden hun lagere bestaande detailniveau; deze opdracht vervangt zeven objecten. Ook andere kavels, sporten, kamers en gamingcollecties krijgen standaard geen nieuwe beelden.
- Referentiebeelden zijn aangeleverde ontwerpinvoer, zonder nieuwe externe licentieclaim. Hun afwijkende afgebeelde prijzen zijn niet overgenomen.
- Goedkeuring van deze PR moet de volledige tuin betreffen. De proef wordt niet automatisch standaard en er wordt niet automatisch samengevoegd of gepubliceerd.

## Bestanden en herhalen

- `site/wiskunde/rekenhuis/visual-{assets,resolver}.mjs`, `garden-assets.mjs`: gedeeld profiel en beeldkeuze.
- `renderer.mjs`, `estate-renderer.mjs`, `house-renderer.mjs`: optioneel profiel voor bestaande afbeeldingsplaatsen; geometrie behouden.
- `app.mjs`, `index.html`, `garden-review.mjs`: proefingang, dezelfde interacties, eigen opslagadapter en geldige beginwereld.
- `tuinvergelijking.html`, `garden-gallery.mjs`, `garden-review.css`: losse materiaal-/aanzichtbeoordeling.
- `assets/garden-quality/`: 28 transparante WebP's en manifest met celmaten, ankers, bytes, alpha en hashes.
- `bronnen/rekenhuis/visueel/garden-4d/`, `garden-4d-prompts.json`, `build-garden.cjs`, `capture-garden.cjs`: bronnen, prompts, registratie en reproduceerbare export/capture.
- `bronnen/rekenhuis/tests/garden-quality.test.mjs`, `browser-garden-quality.cjs`: compatibiliteit, opslagisolatie, aankoop/plaatsing/rotatie en browsermatrix; aangesloten op bestaande test-ingangen.
- Deze oplevering, planstatus, testlog en `rekenhuis-4d-beelden/`: overdracht en bewijs.

Zie de [bron-LEESMIJ](../bronnen/rekenhuis/visueel/garden-4d/LEESMIJ.md) voor export-/capturecommando's. Branch gestart op main **`5a1e81d`** (samengevoegde PR #75) en bij oplevering gesynchroniseerd met nieuwste main **`bf43fdd`**. De tijdens het werk samengevoegde PR #76 (Stoffenonderzoekslab H2) en #77 (Rekenlab-feedback) zijn ongewijzigd meegenomen; zij wijzigen geen Rekenhuis-renderer. Rekenhuis-modeltests en de bijgewerkte Rekenlab-suite zijn opnieuw geslaagd; de algemene sitebrowsercontrole is eveneens op die basis herhaald. De vervolgbranch bevat ook de door de eigenaar gemaakte samenvoeging `088b2ea`. Claude's actuele Rekenlab- en presentatie-integraties zijn behouden; uitsluitend Rekenhuis en bijbehorende bronnen/overdracht zijn gewijzigd.
