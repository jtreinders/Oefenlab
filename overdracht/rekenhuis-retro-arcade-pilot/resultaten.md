# Retro Arcade — fase A geleverd, bureauproef visueel NO-GO

**Vijf echte referentiegeneraties zijn geleverd. De één-objectproef met een nieuw 3D-bureau is uitgevoerd, maar haalt de visuele productiepoort niet. Route B kon niet uitgevoerd worden: de beschikbare beeldgenerator heeft geen blootgestelde geometry/depth/normal-conditioning.** Geen opschaling naar bank en pc. Geen productie-integratie, merge of publicatie.

De gebruiker waardeerde de retro-meubels en leverde twee voorbeelden aan om de arcade-kant te versterken. Daarom is een aanvullende kamerplaat gemaakt met CRT-kasten, lichtbakken en warm verlichte randen. De meubels bleven behouden. De speelautomaten zijn uitsluitend sfeerreferentie: daarvoor bestaat geen catalogus-ID. Zie [fase A met alle drie losse hoofdbeelden](fase-a.md).

![Aanvullende speelhalrichting](../../bronnen/rekenhuis/retro-arcade-pilot/references/style-arcade-revision.png)

## Werkelijke methodevergelijking

Gekozen: bestaand `desk`, 2 × 1, hoogte 57, canvas 320², vloeranker (160,180). Eén nieuw bewerkbaar Blender 4.3.2-model met 32 onderdelen, gefreesde afrondingen, apart email, hout en messing, doorlopende horizontale ribbels, één lade en vier taps toelopende poten. Geen model of bouwscript van het gamingbed hergebruikt. De reconstructie is met een nieuw script opgebouwd, geen automatische image-to-3D-conversie. Dit is een kandidaat; de term hoogwaardige route is geen kwaliteitsbewijs.

| Route | Werkelijk uitgevoerd | Resultaat |
|---|---|---|
| A: vaste 3D-geometrie | Eén scène, vier rotaties, aparte echte contactschaduwen, .blend, exports en geïsoleerde kamer | Geometrie/projectie/footprint geslaagd; visueel NO-GO; schaduw-alpha afgekeurd |
| B: gecontroleerde AI/illustratie | Niet beschikbaar; geen passende toolinterface | Geblokkeerd, geen vier-view-contactblad geclaimd |
| AI-hoofdbeeld | Eén ongewijzigde referentie | Materiaal-/lichtdoel, geen bewezen geometrie of vloeranker |

![Vier echte 3D-renders](../../bronnen/rekenhuis/retro-arcade-pilot/renders/contact-sheet.png)

![Ongewijzigde referentie naast 3D](../../bronnen/rekenhuis/retro-arcade-pilot/renders/reference-comparison.png)

Contactblad: alle vier dezelfde uitsnede, één schaal. Side-by-side: beide beelden passen in dezelfde presentatiebox; dat maakt hun perspectief of anker niet gelijk. Geen individuele hoek geretoucheerd, gespiegeld of vervangen. [Browservergelijking](../../bronnen/rekenhuis/retro-arcade-pilot/comparison.html) via lokale HTTP-server.

## Afwijkingen en beslispoort

Voorlopige auteurscores, 1–5; gebruiker beslist visueel. Geen onafhankelijke gebruikers- of leerlingtest.

| Variant | Silhouet | Materiaal | Licht | Detail | Mobiele leesbaarheid | Geometrie |
|---|---:|---:|---:|---:|---:|---|
| AI-hoofdbeeld bureau | 4 | 4 | 4 | 4 | 4, voorlopig op geschatte schaal | Niet bewezen |
| 3D-bureau | 3 | 3 | 3 | 3 | 3 | 5 |
| Route B | — | — | — | — | — | Geblokkeerd |

- **Vorm en schaal:** de echte 2 × 1-geometrie oogt smaller en hoger dan de brede AI-referentie. De referentie volgt de gevraagde camera niet aantoonbaar. Voor de 3D-proef is de originele footprint leidend gebleven; geen catalogusverruiming. De diepte van het model is in de laatste technische correctie 90% gemaakt om de uitstekende ladeknop binnen de originele footprint te houden. Dit vergroot de zichtbare verhoudingafwijking.
- **Onderdelen:** één lade, één knop, vier poten en drie doorlopende ribbels per pod zijn in alle richtingen vast. De achterzijde heeft een gesloten petrol apron. Geen verdwijnende of toegevoegde onderdelen tussen de renders. De RGB-hoofdbeeldbron bewijst geen exacte achterzijde.
- **Kleur en materiaal:** petrol/crème/hout/messing zijn aanwezig, maar het hout is lichter, rechter en gelijkmatiger dan het diepe gelakte hout in de bron. Het messing oogt donker/bruin en mist de brede warme reflecties van de referentie. De emailribbels geven scherpe highlights. Hogere resolutie maakt dat niet vanzelf beter.
- **Licht en detail:** brede vaste key/fill/rim; de harde bleke highlights op het blad en relatief donkere poten benaderen het hoofdbeeld onvoldoende. Microstructuur verdwijnt op catalogusschaal. De echte contactschaduw is nog ruisachtig.
- **Ankers en alpha:** 3D-vloerorigin en volledig geëvalueerde footprint kloppen na correctie. De objectexports hebben een geheel transparante buitenrand; dat bewijst op zichzelf geen perfecte antialiasing. De losse Cycles-schaduwen bevatten laag-alpha-ruis tot aan de canvasrand en halen de alpha-poort niet. Ze blijven zichtbaar als afgekeurde kandidaat, zonder pixelretouche. De gecombineerde object+schaduwroute is dus niet productieklaar.

Minimum is overal ≥4 en geometrie 5, correcte ankers/footprint en geen clipping/randfouten. De 3D-route haalt materiaal/licht/detail/mobiel niet en de schaduw faalt de randpoort: **NO-GO voor opschaling**. Bank en pc zijn daarom niet verder gemodelleerd. Een nieuwe documentversie is geen bewijs dat deze methode schaalbaar is.

## Technische correcties en bewijs

1. Eerste camera 35,264° leverde bij een tegelstap (160,92,376) bronpixels op, dus geen 2:1. De puntmeting ving dat af. Gecorrigeerd naar elevatie 30°: (+160,+80) en (−160,+80) bij 1280², equivalent aan (+40,+20)/(−40,+20) op spelcanvas 320². Vloerorigin (640,720) → (160,180).
2. Eerste volledige boundscontrole vond de uitstekende ladeknop buiten de één-tegel-diepte. De hele modeldiepte is 90% gemaakt; opnieuw gerenderd en geëvalueerd. Alle vier rotaties passen nu volledig binnen 2 × 1 / 1 × 2, vier voetpads op z=0. De geometriehash van geëvalueerde lokale vertices is gelijk in alle vier richtingen.
3. Eerste schaduwrender met 96 samples gestopt wegens lange rendertijd. Eindkandidaat gebruikt 16 samples, 1280²; de lagere samplekwaliteit en randruis zijn expliciet afkeurgronden. Geen denoiser of geschilderde schaduw ingezet om dit te verhullen.

Afgekeurde objectrenders en metingen staan in `iterations/camera-35deg/` en `iterations/knob-clearance/`. [Geometriecontrole](../../bronnen/rekenhuis/retro-arcade-pilot/measurements/geometry-check.json), [scène en tijden](../../bronnen/rekenhuis/retro-arcade-pilot/measurements/scene.json), [manifest](../../bronnen/rekenhuis/retro-arcade-pilot/manifest.json), [.blend](../../bronnen/rekenhuis/retro-arcade-pilot/renders/retro-arcade-desk.blend).

## Echte browserbeelden

Chromium 156, headless Linux, DPR 1, geïsoleerde contexten, lokale HTTP-server. Dezelfde projectie uit `world.mjs` en actuele footprint uit `config.mjs`, alleen-lezen. Geen leerlingopslag of saves. Vier richtingen per breedte, met vast vloeranker en zichtbare footprint. Dit is een geïsoleerde kamer; productie-interactie en huisintegratie zijn niet getest.

| Breedte | Kamer, richting 0 | Volledige vergelijking |
|---|---|---|
| 390 | [PNG](../../bronnen/rekenhuis/retro-arcade-pilot/screenshots/room-390-view-0.png) | [PNG](../../bronnen/rekenhuis/retro-arcade-pilot/screenshots/comparison-390.png) |
| 768 | [PNG](../../bronnen/rekenhuis/retro-arcade-pilot/screenshots/room-768-view-0.png) | [PNG](../../bronnen/rekenhuis/retro-arcade-pilot/screenshots/comparison-768.png) |
| 1280 | [PNG](../../bronnen/rekenhuis/retro-arcade-pilot/screenshots/room-1280-view-0.png) | [PNG](../../bronnen/rekenhuis/retro-arcade-pilot/screenshots/comparison-1280.png) |

Alle vier kamerrotaties per breedte staan in dezelfde screenshotmap. De losse AI-referenties worden ook klein getoond met transparante marges verwijderd: geschatte afbeeldingsbreedtes 120/120/80 spelpixels (alpha-bbox kan restmarges bevatten) voor sofa/desk/pc. Dat is een herkenbaarheidsproef op catalogusschaal, geen gevalideerde AI-plaatsingsregistratie. De ribbels en kleurverdeling blijven leesbaar; zeer fijne vezels, nerf en elektronica verdwijnen. De pc blijft gevoelig voor radioassociatie. Fysieke telefoons/tablets en Safari zijn niet onderzocht.

## Controles, tijd en beperkingen

De meetbestanden registreren de echte eindcontroles. Object- en schaduwpixels worden afzonderlijk verliesloos naar PNG/WebP op 1280/640/320 geëxporteerd met vast opgeslagen sRGB-profiel. Schaduw-randfouten worden geregistreerd, niet als geslaagd geboekt. Geen deterministische nieuwe AI-generatie geclaimd.

Rekenhuis-modeltests: **101/101 geslaagd**, circa 131,7 s. Algemene controle: **geen fouten**, één bestaande Meetlab-waarschuwing voor ontbrekende knop *Zo leer je dit*. Browser: 12 rotatie/breedte-combinaties zonder fouten; export: 48 verliesloze bestanden en 48/48 byte-identieke herhaling. De schaduw-alpha blijft expliciet afgekeurd. Browser- en exportresultaten staan in de meetbestanden en [het controleverslag](controles.md); geen nachttests/workflows gestart.

De eerste vier generaties duurden samen circa 132,4 s, de arcade-bijsturing circa 37,9 s (gemeten toolwachttijd inclusief serviceoverhead). Blender-tijden van alle voltooide objectpogingen en eindschaduwen zijn apart geregistreerd. De gestopte eerste schaduwpoging telt als herwerk; niet weggelaten uit de tijdregistratie. Actieve arbeid is niet afzonderlijk geklokt; geen precieze menselijke productietijd of kostenbesparing geclaimd. Nul goedgekeurde vier-view-objecten: kostprijs per goedgekeurd object niet vast te stellen.

[Voorgestelde standaardopdracht v1.0](02-standaardopdracht-alle-stijlen-v1.0-voorstel.md). De gebruikersreactie steunt de retro-ontwerprichting; dat is geen automatische goedkeuring van alle nieuwe arcade-details of van de 3D-assets. PR blijft concept.
