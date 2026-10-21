# Rekenhuis 4C — gedetailleerde boomproef

Datum: 21 oktober 2026. Status: **Ter visuele beoordeling**. Branch `feature/rekenhuis-fase4c-boom`, afzonderlijke vervolg-PR naar main. Startbasis: `1e25875`, inclusief de samengevoegde 4B-proef. Bij de laatste controle gesynchroniseerd met GitHub-main **`2fdbe4b`**: de voorbereidende PR #64 is inmiddels samengevoegd, evenals Claude’s nog niet geactiveerde getalbegrip-ontwerpgeneratoren uit #65. Die nieuwe bronbestanden zijn behouden; ze veranderen geen live websitebestanden of bestaande Rekenhuis-/Rekenlab-kern. Hun acht eigen tests zijn aanvullend geslaagd. De eerder ontbrekende boomafbeelding is ontvangen. De [historische nulmeting](REKENHUIS-4C-VOORONDERZOEK.md) blijft als vergelijking behouden. Niet automatisch mergen of publiceren; andere objectgroepen wachten op akkoord op deze boom.

## Wat daadwerkelijk is gebouwd

- Eén nieuw geïllustreerde boom met vier afzonderlijke aanzichten: organische, overlappende bladgroepen, kleine bladeren/twijgen, kleurvariatie, kroonopeningen, vertakkingen, bast, wortels, contactschaduw en slagschaduw. Geen filter over de oude geometrie.
- Transparante, verliesloze lokale WebP-beelden, ongewijzigde rasterbron, volledige generatieprompt, per aanzicht geregistreerd grondcontact en bronmanifest. De ingebouwde imagegen-tool gebruikte de aangeleverde boom en het oorspronkelijke concept als referenties; geen CLI/API-fallback.
- Een lichte, toegankelijke [vergelijkingspagina](../site/wiskunde/rekenhuis/boomvergelijking.html) met fase 4 / 4B / 4C op dezelfde schaal, vier aanzichten en drie identieke tuinen. Keyboardkeuze wisselt alle drie versies tegelijk. De beelden zijn echte geplaatste objecten uit de bestaande engine. Deze fictieve beoordelingsscène wordt niet opgeslagen.
- De interactieve proef via `?boomproef=1`, bereikbaar vanuit de vergelijking en het docenttestlab. Bomen in de starttuin gebruiken de nieuwe beelden; winkel, voorbeeld, inventaris en plaatsingsvoorbeeld volgen dezelfde beeldmetadata. De proef gebruikt de bestaande 4B-materialen als basis. Andere kavels/collecties krijgen geen nieuwe illustraties. Zonder query blijven de normale beelden actief.
- De extra tuin-/sport-/UI-beelden en het Hardcore Gaming-pakket zijn ongewijzigd bewaard en geïnventariseerd. Niet als volledige catalogus of nieuwe objectgroep geïntegreerd.

![Drie versies, gelijke schaal en grondcontact](rekenhuis-4c-beelden/aanzichten-0.png)

![De nieuwe boom daadwerkelijk geplaatst in de tuin, tabletvenster bij 200% wereldzoom](rekenhuis-4c-beelden/tuin-detail-768.png)

Meer bewijs: [vierde aanzicht](rekenhuis-4c-beelden/aanzichten-3.png), [drieversievergelijking op tablet](rekenhuis-4c-beelden/vergelijking-768.png), [telefoon](rekenhuis-4c-beelden/vergelijking-390.png), [winkelkaart](rekenhuis-4c-beelden/winkel-boom-768.png), [32 geplaatste bomen](rekenhuis-4c-beelden/bouwen-32-bomen-768.png). De screenshots zijn browseropnamen, geen nieuw gegenereerde spelmockups.

## Referenties en aangeleverd gamingpakket

De afzonderlijke boom is vastgelegd met resolutie en hash, naast het oorspronkelijke goedgekeurde concept. Zie [REFERENTIES-4C.md](../bronnen/rekenhuis/visueel/REFERENTIES-4C.md), het fotoregister en het gamingbronregister. De aanvullende grote objectkaarten ondersteunen materiaal-/stijlbeoordeling. De originele bestandsbytes blijven behouden; identieke aanvullende foto's zijn op inhoudshash ontdubbeld en alle aangeleverde namen zijn geregistreerd.

De drie aangeleverde gaming-ZIP's zijn identiek; één kopie bewaard. De 45 ZIP-bestanden omvatten **38 PNG's, zes JPG's en een LEESMIJ**. Alle PNG's blijken volledig ondoorzichtig. Ze missen geschikte transparantie, vier aanzichten en grondankers; het zijn meegeknipte illustraties, geen kant-en-klare dynamische meubels. Het bureau bevat bovendien al monitoren/pc, wat later moet worden gescheiden om dubbel geplaatste apparatuur te voorkomen. Een mogelijke mapping naar bestaande gaming-ID's staat in de bronregistratie. Geen schermplaatjes gebruikt als HTML-bediening. Hardcore Gaming blijft antraciet/rood/koud wit; Neon & Cyber blijft een afzonderlijke stijl. Afgebeelde prijzen zijn geen economische goedkeuring.

## Beeldarchitectuur en compatibiliteit

`tree-assets.mjs` bevat uitsluitend beeldpaden, afmetingen en ankers. `tree-quality.mjs` past die metadata optioneel toe na de bestaande renderer. Dezelfde logische wereldpositie krijgt zo een kleiner bijgesneden beeld, zonder de enorme transparante 1024 × 768-canvas mee te nemen. Het wortelcontact is voor elk aanzicht `(0,40)`, de geregistreerde kruinbovenkant `y=-120`. De illustratie wordt uniform geschaald; geen CSS-draaiing of uitrekken.

`garden-tree` blijft **80 munten, 2 × 2 tegels, hoogte 160, rotaties 0–3**. Geen wijziging in plaatsingsregels, hitpolygonen, dieptevolgorde, overlapdetectie, kamer-/verdieping-/kavelmodel, economie, boosters of beloningsengine. Sleutel `rekenhuis_v1` en schema 4 blijven gelijk. Alleen de proef-URL kiest de presentatie; beeldpaden of proefvelden worden nooit in de save gezet. Terugkeer behoudt dezelfde munten/inventaris/plaatsingen. De vergelijkingspagina leest of overschrijft de leerlingvoortgang niet.

De bestaande generieke engine kan dus zowel SVG als rasterbeelden gebruiken zonder nieuwe plaatsingslogica. De tijdelijke opt-in/adapters zijn afgebakend beoordelingsgereedschap. Voor een goedgekeurde productiecatalogus horen beeldprofielen uiteindelijk expliciet bij catalogusmetadata; geen honderden extra pad-/kleuruitzonderingen stapelen. Dat vervolg is hier niet gebouwd.

## SVG versus raster: gemeten keuze voor deze proef

De huidige SVG-boom van fase 4 heeft 19 ovale kruingroepen; 4B voegt materiaalverlopen en filters toe met dezelfde basisvorm. De nieuwe rasterbron bevat werkelijk nieuwe bladranden, takken, bast en schaduw. Alleen de oude boom groter exporteren kon dat niet leveren. Een complex opnieuw getekend SVG blijft een mogelijke toekomstige bronvorm, maar is niet als vierde, pixelgelijke hertekening gebouwd. De vergelijking bewijst geen algemene superioriteit van raster boven vector.

| Bestanden | Bron / uitvoer |
| --- | --- |
| Ongewijzigde gegenereerde rasterbron | 1262 × 1246 RGBA, 2.190.149 bytes |
| Vier spelbeelden | Elk 631 × 623, transparant WebP lossless |
| Bytes per aanzicht 0 / 1 / 2 / 3 | 408.154 / 405.460 / 399.350 / 389.026 |
| Totaal WebP | **1.601.990 bytes**; bij uitsluitend één aanzicht wordt alleen dat beeld geladen |
| Dezelfde vier cellen als PNG | 2.748.848 bytes; WebP circa 42% kleiner, dezelfde zichtbare pixels |
| Gedecodeerde RGBA-buffers | 1.572.452 bytes per uniek beeld; alle vier circa 6 MiB samen, exclusief browser/GPU-overhead |

De bouwstap controleert identieke alpha en alle RGB-waarden van pixels met alpha > 0 na WebP-decodering. RGB onder volledig transparante pixels mag de codec wijzigen; dat heeft geen visueel effect. Eén beeld wordt hergebruikt voor meerdere instanties met dezelfde rotatie. Dit is een bewuste bron-/netwerkkost voor een kwaliteitsproef, geen opdracht om 375 objecten elk onbeperkt zwaar te maken. Op 768 px/DPR 2 blijven bladvorm en bast bij normale werkzoom herkenbaar; bij extreem inzoomen op een desktop met hoge schermdichtheid blijft raster eindig. Bronresolutie voor een definitieve catalogus hoort bij de afgesproken maximale gebruiksschaal, geen blinde vergroting.

### Prestaties met meerdere bomen

Gemeten met Edge **155.0.4283.62**, Windows x64, **Intel Core i5-7300U 2,60 GHz**. De echte `renderEstate`-engine tekent legaal gekochte/geplaatste bomen, afwisselend vier rotaties, met pan/zoom per frame. Acht opwarmframes en veertig meetframes per scenario. Tabletvenster 768 × 1024, DPR 2; desktop 1280 × 1024, DPR 1. Geïsoleerde browsercontexten; geen fysiek tablet. Alle 18 scenario's en methodedetails staan in [prestaties.json](rekenhuis-4c-beelden/prestaties.json).

| Venster, nieuwe 4C-boom | Aantal | JS/DOM-tekenwerk mediaan / p95 | Frame-interval mediaan / p95 |
| --- | ---: | --- | --- |
| Tabletvenster | 1 | 5,5 / 16,2 ms | 16,7 / 16,9 ms |
| Tabletvenster | 16 | 7,2 / 18,6 ms | 16,7 / 16,8 ms |
| Tabletvenster | 32 | 7,4 / 14,3 ms | **16,7 / 16,8 ms** |
| Desktop | 1 | 6,7 / 9,9 ms | 16,7 / 16,8 ms |
| Desktop | 16 | 8,0 / 14,0 ms | 16,7 / 33,4 ms |
| Desktop | 32 | 9,6 / 13,7 ms | **16,7 / 33,3 ms** |

Met 32 4B-bomen liep het frame-interval in deze proef op tot ongeveer 100 ms mediaan en 133 ms p95. Die versie gebruikt veel SVG-materialen/filters; de nieuwe rasterproef is in dezelfde scène soepeler. De oorspronkelijke eenvoudigere fase-4-boom blijft eveneens snel. Dit ondersteunt WebP als uitvoer voor **deze** rijke boom. Herordening, rastercache en hostbelasting kunnen metingen beïnvloeden; dit is geen hard apparaatbreed FPS-beloftesysteem. Het rAF-interval omvat browserplanning/paintgelegenheid en is geen geïsoleerde GPU-timer. De laad-/decodewaarden komen van lokale HTTP, met mogelijk warme cache na eerdere scenario's; ze zijn geen benchmark van een trage internetverbinding.

## Tests en controle

Uitvoer vastgelegd in [rekenhuis-4c-tests.txt](rekenhuis-4c-tests.txt).

| Controle | Resultaat |
| --- | --- |
| Rekenhuis-modelsuite | **49/49** geslaagd, inclusief 99 munt-/boostercombinaties, sessieontdubbeling, oude migraties en drie nieuwe 4C-groepen |
| Rekenlab-modelsuite | **70/70** geslaagd |
| Nieuwste main: niet geactiveerde getalbegrip-ontwerpgeneratoren | **8/8** aanvullende tests geslaagd, zonder die generatoren te activeren of te wijzigen |
| Volledige Rekenhuis-browserproef | Fase 1–4C geslaagd op 390/768/1280 px; touch/muis, draaien/verplaatsen/opbergen, ongeldige plaatsing, kopen, toetsenbord, camera/pinch, opslag en echte export/import |
| Extra vergelijking-/scopetest | Geslaagd: rotatiekeuze met toetsenbord, drie versies, geen verborgen tabstops in de vergelijkingsafbeeldingen, geen wijziging van bestaande save; andere kavel houdt oude boom, logische hitvorm gelijk, adapter idempotent |
| Bron-/beeldcontrole | Acht referentiebomen en vier nieuwe aanzichten geladen; vier cel-exports en hashes; alle zichtbare kleuren en alpha verliesloos; oorspronkelijke bronbestanden intact |
| Screenshots en prestaties | Geslaagd op telefoon/tablet/desktopvensters; geen pagina-overloop, JavaScript-fout, ontbrekende bron of externe verzoeken in de gerichte proeven |
| `python tools/controleer.py` | **77 HTML-bestanden**, 36 onderdelen in acht vakken: Alles in orde |
| `python bronnen/tests/audit-controles.py` | Geslaagd |
| Algemene sitebrowsercontrole | **62 pagina’s in orde**; alleen de twee bestaande Schakelingenlab-scrollwaarschuwingen op 390 px (565/613 px). Lokale Edge-runner, repositorytool ongewijzigd |
| `git diff --check` | Geslaagd |

## Grenzen en resterende beoordeling

De boom is een **kandidaat voor de visuele standaard**, nog geen door de opdrachtgever goedgekeurd eindbeeld. Vier handmatig/generatief geïllustreerde aanzichten vormen geen exact 3D-model; fijne takcontinuïteit tussen rotaties en silhouetsamenhang moeten visueel worden beoordeeld. De grondcontacten, logische geometrie en beeldschaal zijn wel gecontroleerd. Geen nieuwe boomanimatie toegevoegd. Geen fysiek tablet, leerlingenherkenningsproef, Safari/Firefox of schermlezer getest. Die herkenning en uiteindelijke stijlkeuze vragen beoordeling buiten deze lokale browserproef.

De rest van de tuin en meubels toont daardoor nog het lagere oude detailniveau. Dat is de bedoelde begrenzing: **eerst deze boom beoordelen**. Gamingachtergronden verwijderen, echte vieraanzicht-sprites maken en de volledige grafische vervanging van struiken/gras/gebouwen/meubels horen bij afzonderlijk vervolgwerk na akkoord. Elf stijl-ID's, Hardcore/Neon-onderscheid, boosterduur, muntbeloningen en bouwprijzen blijven gelijk aan de vastgelegde 4B-configuratie.

## Bestanden en herhalen

- `site/wiskunde/rekenhuis/tree-*.mjs`, `tree-review.css`, `boomvergelijking.html`, `assets/tree-quality/`: beeldprofiel, optionele presentatielaag, fictieve beoordelingsscène en vergelijkingspagina.
- `app.mjs` en `index.html`: opt-in, beperkte banner en docentlink.
- `bronnen/rekenhuis/visueel/`: originele aangeleverde bronnen, ontdubbelde extra foto's, gaming-ZIP/register, rasterbron, exacte prompt, Sharp-bouwstap en Playwright-capture.
- `bronnen/rekenhuis/tests/`: drie modelgroepen en gerichte browserproeven, aangesloten op bestaande test-ingangen.
- `overdracht/REKENHUIS-VISUELE-STANDAARD.md`, dit rapport, historische nulmeting en `rekenhuis-4c-beelden/`: standaard, resultaten en bewijs.

Reproduceer vanuit de repositoryroot met lokale ontwikkelpakketten: `node bronnen/rekenhuis/visueel/build-tree.cjs`, daarna `node bronnen/rekenhuis/visueel/capture-tree.cjs`. De capture start een eigen tijdelijke Python-HTTP-server; zie de [bron-LEESMIJ](../bronnen/rekenhuis/visueel/LEESMIJ.md). Testpakketten worden niet onderdeel van de statische site. De [exacte generatieprompt](../bronnen/rekenhuis/visueel/boom-4c-prompt.md) maakt de herkomst controleerbaar; opnieuw genereren is niet deterministisch. Alle verdere afgeleide bouwstappen gebruiken de vastgelegde bron.
