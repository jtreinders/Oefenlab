# Urban & Street — ronde 5

[PR #369](https://github.com/jtreinders/Oefenlab/pull/369), branch `feature/rekenhuis-urban-ronde5-visueel`.

Visuele verfijning van de negen bestaande artikelen en beide bestaande kamers. Uitsluitend bereikbaar via `?urbanproef=1`; de twee voorbeeldspellen houden hun bestaande, afzonderlijke opslag. Geen productiepublicatie uitgevoerd.

[Visuele nulmeting en prioriteiten](nulmeting.md) · [ontwerpbesluiten](ontwerpbesluiten.md) · [volledige voor/na-galerij](vergelijking.html) · [ongewijzigde contracten met hashes](contracten.json) · [voorstel ronde 6](../ronde-6-voorstel.md).

## Echte screenshots

De nulmeting is rechtstreeks gemaakt van main `3b9049f`, inclusief PR #359. De eindbeelden zijn opnieuw gemaakt van de definitieve ronde-5-code. Chromium 156.0.8078.79, DPR 1, viewporthoogte 1000, touch ingeschakeld. Geen bewerking of gegenereerde totaalkamer. Alle meubels blijven afzonderlijke objecten.

| Scène | 390 px | 768 px | 1280 px |
|---|---|---|---|
| Jongerenkamer vóór | [beeld](voor/390-jongerenkamer.png) | [beeld](voor/768-jongerenkamer.png) | [beeld](voor/1280-jongerenkamer.png) |
| Jongerenkamer na | [beeld](na/390-jongerenkamer.png) | [beeld](na/768-jongerenkamer.png) | [beeld](na/1280-jongerenkamer.png) |
| Atelier vóór | [beeld](voor/390-atelier.png) | [beeld](voor/768-atelier.png) | [beeld](voor/1280-atelier.png) |
| Atelier na | [beeld](na/390-atelier.png) | [beeld](na/768-atelier.png) | [beeld](na/1280-atelier.png) |

### Jongerenkamer, 1280 px

Ronde 4:

![Jongerenkamer ronde 4](voor/1280-jongerenkamer.png)

Ronde 5:

![Jongerenkamer ronde 5](na/1280-jongerenkamer.png)

### Atelier, 390 px

Ronde 4:

![Atelier ronde 4 mobiel](voor/390-atelier.png)

Ronde 5:

![Atelier ronde 5 mobiel](na/390-atelier.png)

De galerij bevat ook de twaalf voor/na-beelden van de huisoverzichten. Dezelfde architectuur verschijnt in geselecteerde kamer en overzicht; raam/deur en opgeslagen stijlen blijven intact.

## Negen artikelen en alle 36 aanzichten

Iedere objectkaart is een echte browserscreenshot met vier bron-SVG-aanzichten op dezelfde uitsnede en schaal vóór/na (320×320 per vak, per artikel uitvergroot voor detailinspectie). De poster heeft conform het bestaande model uitsluitend plaatsbare rotaties 0 en 3; 1 en 2 zijn gecontroleerde bronachterkanten.

| Artikel | Voor | Na | Concrete wijziging |
|---|---|---|---|
| Industrieel bed | [vier aanzichten](voor/urban-bed.png) | [vier aanzichten](na/urban-bed.png) | Volumineuze linnenmatras, zachter kussen, petrol deken met naden/plooilijnen, stalen hoofdeinde en pootcontact |
| Bureau | [vier aanzichten](voor/urban-desk.png) | [vier aanzichten](na/urban-desk.png) | Houtverloop, gevarieerde korte nerf, randlicht, stalen dwarsverbindingen en contactpunten |
| Stoel | [vier aanzichten](voor/urban-chair.png) | [vier aanzichten](na/urban-chair.png) | Afgeronde gestoffeerde zitting/rug, zichtbare rugsteunen en onderstel |
| Boekenkast | [vier aanzichten](voor/urban-shelf.png) | [vier aanzichten](na/urban-shelf.png) | Drie verschillende boekgroepen, doos en liggende boeken, schaduw onder planken, diagonale staalverbinding |
| Bank | [vier aanzichten](voor/urban-sofa.png) | [vier aanzichten](na/urban-sofa.png) | Afgeronde losse zitkussens, voller rug-/armvolume, naden en kleine plooien, afzonderlijke poten |
| Vloerkleed | [vier aanzichten](voor/urban-rug.png) | [vier aanzichten](na/urban-rug.png) | Weefstructuur, afgewerkte rand, bredere rustige banen en vrijwel geen slagschaduw |
| Skateboard | [vier aanzichten](voor/urban-skateboard.png) | [vier aanzichten](na/urban-skateboard.png) | Gripspikkels in één compact pad, bevestigingsboutjes, deckrand/houtverloop en zachter contact |
| Sportposter | [vier aanzichten](voor/urban-sport-poster.png) | [vier aanzichten](na/urban-sport-poster.png) | Binnenrand/lichtkant, grafische balhighlight en strakker contrast; oorspronkelijke rustige compositie behouden |
| Vloerlamp | [vier aanzichten](voor/urban-floor-lamp.png) | [vier aanzichten](na/urban-floor-lamp.png) | Gerichte metaaltinten rondom kap/voet, dubbele binnenrand, steellicht en verbinding; neutrale lichtopening in de asset |

## Kritische visuele beoordeling

Ontwerpoordeel op een schaal van 1–5; dit zijn subjectieve beoordelingen naast de screenshots, geen automatisch berekende kwaliteitsmetingen. De goedgekeurde [conceptafbeelding](../../../bronnen/rekenhuis/visueel/rekenhuis-goedgekeurd-concept.jpg) blijft de meetlat.

| Criterium | Ronde 4 | Ronde 5 | Onderbouwing |
|---|---:|---:|---|
| Materiaalweergave | 2 | 3 | Linnen/petrol hebben vormlicht, hout korte variabele nerven, metaal gerichte tonen; materialen blijven duidelijk vectorachtig |
| Meubelvolume | 2 | 3 | Vooral matras, kussen en bank zijn minder doosvormig; achthoekige contouren blijven zichtbaar |
| Schaduwen | 2 | 3 | Rustiger basiscontouren en pootcontact, bijna vlak kleed; geen fysisch berekende zachte slagschaduw |
| Kamerarchitectuur | 3 | 4 | Meer gevarieerde planken/baksteen, rustig beton, diepere raamdagkanten en vensterbank; metselverband nog regelmatig |
| Mobiele leesbaarheid | 3 | 3 | Stoel en bed krijgen duidelijker vorm; fijne details en skateboard blijven klein; geen overloop |
| Visuele samenhang | 3 | 4 | Dezelfde materiaal- en schaduwregie over negen objecten en beide schillen, zonder extra felle accentkleuren |

Isometrie en verhoudingen blijven in alle vier rotaties consistent met de oorspronkelijke ankers. De kamer A combineert slapen, ontspannen en studeren; kamer B heeft een grotere vrije werk-/loopzone en een rusthoek vooraan. Geen bestaande save is herschikt. Het atelier mist nog specifieke creatieve spullen; het is ruimtelijk onderscheidend, maar qua activiteit nog niet zo uitgesproken als een echt atelier.

**Eindoordeel:** merkbare visuele vooruitgang ten opzichte van ronde 4, vooral in meubelsilhouet, matrasvolume, vloer en raam. Het goedgekeurde concept wordt **nog niet voldoende benaderd om gelijkwaardige beeldkwaliteit te claimen**. Dat beeld heeft organische stoffering, veel rijkere voorwerpdetails, zachte materiaalovergangen en een schilderachtige lichtregie. Deze ronde blijft een compacte isometrische vectorwereld. Mobiele leesbaarheid is behouden, maar fijne detaillering levert daar weinig winst. Poster en skateboard zijn subtiel verfijnd; hun silhouet en compositie zijn grotendeels hetzelfde gebleven.

## Controles en prestaties

Alle onderstaande controles zijn na de laatste productcodewijziging opnieuw uitgevoerd op `e100a35`. Latere commits voegen uitsluitend overdracht en bewijs toe. De snelle Rekenlab-set is een deelverzameling van de volledige set en wordt niet dubbel geteld.

| Controle | Resultaat |
|---|---|
| Volledige Rekenhuis-modelsuite | 101 geslaagd, 0 mislukt |
| Snelle Rekenlab-set | 185 geslaagd, 0 mislukt |
| Volledige Rekenlab-modelsuite, inclusief historie/volume | 316 geslaagd, 0 mislukt; 272 s |
| Urban-generator | 36 SVG's en manifest exact reproduceerbaar |
| Browserbouw | 43 Rekenhuis- en 75 Rekenlab-modules in orde |
| Websitecontrole | Geen fouten; alleen bestaande Meetlab-waarschuwing over ontbrekende leerhulpknop |
| Volledige algemene Rekenhuis-browsersuite | Ononderbroken geslaagd na laatste codewijziging; oude saves 1–5, bonus, bouwen/verdiepingen, tuin/sport, 4B/4C/4D, muis/touch/toetsenbord, export/import, geblokkeerde opslag; geen JS-/bron-/netwerkfouten |
| Rekenlab-koppeling 5A | Volledig geslaagd: echte antwoorden, hervatten, fout MIME, bonus, quota/corruptie, meerdere ontvangers en precies één betaling |
| Rekenlab-koppeling 5B | Volledig geslaagd: onafhankelijke zichtbare antwoorden, echte aankoop/plaatsing, herladen en opslagfout-/retryproeven |
| Urban-objectmatrix Chromium | 390/768/1280 geslaagd: negen aankopen, 34 toegestane rotaties per breedte, plaatsen/verplaatsen/opbergen, echte bestandsimport/export, lamp aan/uit met herladen, proefafscherming, Cozy/Gaming en behoud gewone save |
| Urban-kamermatrix Chromium | 390/768/1280 geslaagd: beide kamers en huisoverzichten, deur/raam, drie geïsoleerde opslagsleutels, touchselectie/draaien/opbergen, herladen/export/import; beschadigde en geblokkeerde atelieropslag beschermd |
| Firefox 153 | Gerichte kamermatrix op 390/768/1280 volledig geslaagd; dezelfde asserties, met muis i.p.v. touch; ook beschadigde/geblokkeerde atelieropslag en echte export/import |
| SVG-grenzen | Alle 36 bronaanzichten via native `getBBox()` binnen de oorspronkelijke viewBox; visueel alle vier rotaties per artikel beoordeeld |
| Andere collecties | 108 combinaties van profiel/stijl/afwerking/deur leveren bytegelijke niet-Urban-kamerschillen t.o.v. ronde 4 |

Samen 417 modeltests, zonder de snelle deelverzameling nogmaals op te tellen. Alle verplichte lokale controles zijn afgerond. [Machineleesbare resultaten](testresultaten.json). GitHub Actions en mergestatus zijn te volgen in [PR #369](https://github.com/jtreinders/Oefenlab/pull/369).


WebKit is gedownload maar start niet door ontbrekende `libgtk-4`, `libgraphene`, `libharfbuzz-icu`, `libmanette`, `libhyphen` en `libGLESv2`. De installatie van systeemafhankelijkheden vereiste roottoegang die deze omgeving niet biedt. WebKit/Safari, echte telefoons en schermlezer zijn dus **niet getest**. Firefox is geen touchtest; echte touchgebaren zijn met Chromium gecontroleerd.

`regressie.py` voert de bestaande Urban-suites uit met hun asserties intact en verplaatst alleen de screenshotuitvoer naar tijdelijke mappen. Voor Firefox vervangt hij expliciet touch door muis. Een eerste tussenrun miste de bestaande galerij-HTML in de tijdelijke uitvoermap; de runner kopieert die fixture nu mee. Die run en onderbroken tussenruns zijn niet als eindbewijs geteld. Na de deurdrempelcorrectie én na de cacheoptimalisatie zijn alle controles opnieuw uitgevoerd. Geen time-outs of productregels aangepast om tests te laten slagen.

## Prestatievergelijking

Ronde 3 (`b0d3a36`) en ronde 4 (actuele basis `3b9049f`) zijn opnieuw uit Git-archieven geserveerd met hetzelfde lokale Chromium 156 als ronde 5. De scènes en maten zijn gelijk: de eerdere vaste zes-meubelscène, het negen-objectenvoorbeeld en het atelier. Het atelier bestond nog niet in ronde 3. Historische tijden uit Chromium 129 zijn niet rechtstreeks als hardwarevergelijking gebruikt.

Per versie/scène/breedte drie opwarmopbouwen en drie series van dertig opbouwen. Daarna dezelfde proef met omgekeerde versievolgorde. Hieronder staat de mediaan van de zes series samen, in ms per **dertig** opbouwen. Tijdens beide definitieve metingen draaiden geen modelsuites of andere browserregressies. Dit meet DOM/scène-opbouw, geen gegarandeerde framesnelheid of volledige GPU-rastertijd. [Eerste meting](prestaties.json), [omgekeerde herhaling](prestaties-herhaling.json).

| Breedte | Scène | Ronde 3 | Ronde 4 | Ronde 5 | Verschil t.o.v. 4 |
|---|---|---:|---:|---:|---:|
| 390 | 6 meubels | 60.0 | 54.8 | 55.9 | +2.1% |
| 390 | Jongerenkamer, 9 | 61.8 | 59.5 | 71.8 | +20.8% |
| 390 | Atelier, 9 | — | 77.2 | 62.9 | -18.5% |
| 768 | 6 meubels | 54.2 | 57.2 | 59.7 | +4.3% |
| 768 | Jongerenkamer, 9 | 69.3 | 63.9 | 52.9 | -17.1% |
| 768 | Atelier, 9 | — | 71.4 | 63.2 | -11.5% |
| 1280 | 6 meubels | 55.7 | 54.2 | 58.6 | +8.1% |
| 1280 | Jongerenkamer, 9 | 59.7 | 57.2 | 52.4 | -8.5% |
| 1280 | Atelier, 9 | — | 75.6 | 64.4 | -14.7% |

De eerste versie vóór optimalisatie kostte in de twee ateliermetingen op 768 px 87 en 163 ms per dertig opbouwen. Daarom zijn de materiaalcoördinaten begrensd en vaste materiaalfragmenten gecachet (maximaal zestien geometrieën, zonder saves/kamerobjecten). De ongecachete metingen zijn bewaard als [eerste](prestaties-ongecachet.json) en [herhaling](prestaties-herhaling-ongecachet.json). In vijf van de zes negen-objectensituaties zijn de definitieve opbouwtijden lager dan ronde 4. De jongerenkamer op 390 px stijgt in de gecombineerde meting van 59,5 naar 71,8 ms per dertig opbouwen (+20,8%, circa 0,41 ms per opbouw); de afzonderlijke reeksen variëren duidelijk. Bij de zes-meubelscène zijn de verschillen +2,1 tot +8,1%, maximaal circa 0,15 ms per opbouw. Er is dus geen claim dat iedere situatie sneller is. Geen claim dat deze cloudmeting echt mobiele hardware vervangt.

| Omvang | Ronde 3/4 | Ronde 5 | Verschil |
|---|---:|---:|---:|
| Alle 36 SVG's, bytes | 319.667 | 386.079 | +20,8% |
| Elementen binnen alle 36 SVG's | 2.586 | 3.028 | +17,1% |
| Negen aanzichten, rotatie 0, bytes | 80.207 | 96.793 | +16.586 bytes |
| Gzip per bestand, samen (theoretisch) | 59.522 | 76.968 | +29,3%; geen hostingcompressieclaim |
| Inline scène-elementen jongerenkamer | 486 | 452 | −7,0% |
| Inline scène-elementen atelier | 612 | 571 | −6,7% |

[Assettellingen](prestaties-assets.json). De SVG's zijn zwaarder door vormvolume en details; dat is een meetbare kostenpost, geen gelijk gebleven bestandsgrootte. De eerste detailproef (575 kB, 5.080 elementen) is vereenvoudigd vóór definitieve acceptatie. De uiteindelijke kamerschil gebruikt minder DOM-elementen en hergebruikt vaste materiaalmarkup, waardoor deze proef geen consistente relevante rendervertraging laat zien. De mobiele uitschieter en de grotere assets blijven expliciete aandachtspunten voor een hardwareproef.

Voor responsiviteit zijn per kamer/breedte acht echte draai-acties gemeten: klik, bevestigde opslag en twee paintframes. Inclusief Playwright-wachttijd en eventueel scrollen, dus geen zuivere invoerlatentie:

| Breedte | Jongerenkamer mediaan / maximum | Atelier mediaan / maximum |
|---|---:|---:|
| 390 | 100 / 125 ms | 120 / 181 ms |
| 768 | 124 / 150 ms | 133 / 146 ms |
| 1280 | 132 / 155 ms | 141 / 160 ms |

Geen zichtbare blokkade in deze proeven bij draaien/verplaatsen; geen garantie voor oudere telefoons. `performance.memory` is als ruwe JS-heapwaarde bewaard, maar verschilt door GC, contexten en caching en omvat niet betrouwbaar de SVG-/GPU-decodecache. Daaruit volgt **geen betrouwbare geheugengroeivergelijking**. De materiaalcache is expliciet begrensd; een hardware-/geheugenprofiel blijft vervolgwerk.

## Herhalen en vrijgave

Zie [herhaal.sh](herhaal.sh) voor alle controlecommando's. Serveer `site/` op :8099. Voor de historische vergelijking zijn archieven van `b0d3a36` op :8103 en `3b9049f` op :8104 nodig, met `site/wiskunde/rekenhuis`, `site/gedeeld` en `site/terug.js`. `performance.py` meet de drie versies; `URBAN_PERF_REVERSE=1` keert de versievolgorde om. `capture.py na` maakt de actuele kamerbeelden en grensmetingen; `details.py` maakt daarna beide sets detailkaarten op gelijke uitsnede uit de archiefserver en de actuele server.

De gewone spelregels, actieve collecties, product-ID's, prijzen, opslagversie/-sleutels, beloningen, voorbeeldindelingen, ankers, maten en plaatsingscontracten zijn bytegelijk aan de basis. Er is geen productiepublicatie uitgevoerd. De huidige publicatieworkflow is uitsluitend handmatig te starten en is niet gestart.
