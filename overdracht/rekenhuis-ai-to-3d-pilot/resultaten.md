# Gamingbed: vier echte Blender-renders, technisch geslaagd; visueel NO-GO

Uitgevoerd op 8 november 2026 op `research/rekenhuis-ai-to-3d-single-model-20261108`, PR #398. Blender 4.3.2 was beschikbaar. Alleen de twee onderzoeksmappen zijn gewijzigd. Geen merge, publicatie, spelcode-, catalogus- of savewijziging.

![Vier exacte kwartslagen van één model](../../bronnen/rekenhuis/ai-to-3d-pilot/renders/contact-sheet.png)

[Blender-model](../../bronnen/rekenhuis/ai-to-3d-pilot/renders/gaming-bed.blend) · [PNG-controle](../../bronnen/rekenhuis/ai-to-3d-pilot/renders/validation.json) · [Scènecontrole](../../bronnen/rekenhuis/ai-to-3d-pilot/renders/scene-validation.json) · [Scènegegevens](../../bronnen/rekenhuis/ai-to-3d-pilot/renders/scene-manifest.json)

## Werkelijke uitvoering en correcties

Het oorspronkelijke `build_bed.py` is eerst uitgevoerd. De eerste poging mislukte omdat deze Blender-build geen OpenImageDenoise ondersteunt. Expliciet `use_denoising=False` herstelt dit; geen ontbrekende renders als geslaagd geteld. De nulmeting met vier echte 640×640-renders staat in `baseline/`; het oorspronkelijke script is daar bewaard met uitsluitend deze compatibiliteitswijziging.

Alle vier nulmetingen zijn afzonderlijk bekeken. Het frame verborg de poten (framebodem z=.03 tegenover pootbovenkant .15), twee rode plus twee donkere kussens weken af van de referentie, dekbedbanen leken harde platen en de orthografische camera was niet exact isometrisch.

De eerste visuele correctieronde maakte het frame dunner en hoger, vier houten poten van vloer tot frame, één rood en één donker kussen, vier hoofdbordpanelen, een doorlopend dekbed met procedurele plooigeometrie, één brede grijze baan en subtiele procedurele stofbump. De camera heeft nu azimut −45° en elevatie 35,2644°. Alleen het model draait in kwartslagen; camera en licht blijven vast. Dit is een procedurele reconstructie met AI-beeldreferentie, geen automatisch AI-naar-3D-systeem.

In die ronde waren aan het voeteneinde lichte vlakken zichtbaar doordat het dekbed het matras sneed. Een tweede correctie verhoogde het doekoppervlak van .58 naar .63 meter. Alle vier beelden zijn opnieuw gerenderd en afzonderlijk bekeken; de vlakken zijn verdwenen. Het definitieve script is daarna vanuit de repository opnieuw uitgevoerd. De bronpixels worden bij het maken van het contactblad uitsluitend op een lichte achtergrond gezet, zonder retoucheren.

![Boven nulmeting, onder gecorrigeerde versie](../../bronnen/rekenhuis/ai-to-3d-pilot/renders/before-after.png)

## Controle per eindaanzicht

| Aanzicht | Visuele controle |
|---|---|
| 0 / 0° | Rood en donker kussen, paneelhoofdbord, grijze baan en houten poten herkenbaar. Geen afsnijding of lichte doorsnijdingsvlekken. |
| 1 / 90° | Zelfde onderdelen en maten, andere zichtbare zijde. Brede baan blijft over het voeteneinde lopen; perspectief is gelijk. |
| 2 / 180° | Achterzijde hoofdbord sluit aan op frame; kussens worden logisch door het bord afgedekt. Achterzijde is bewust eenvoudiger dan voorzijde. |
| 3 / 270° | Andere achterhoek met overeenkomstige afdekking. Geen los zwevende onderdelen of veranderende poten/constructie gezien. |

Resterend zichtbaar: plooien zijn te regelmatig, kussens hebben nog een afgeronde blokvorm, dekbedhoeken zijn puntig en de zoom heeft bij het voeteneinde een donkere opening. Geen fysische doek-/botsingssimulatie of volledige intersectietest uitgevoerd. Poten zijn geometrisch aanwezig, maar worden afhankelijk van de kijkrichting door het bed afgedekt.

## Vergelijking met de AI-illustratie uit #394

Werkelijk bronbeeld: `bronnen/rekenhuis/ai-assetworkflow-pilot/raw/bed-main.png`. Het vergelijkingsbeeld toont die ongewijzigde bron naast aanzicht 1 van deze proef, op gelijke canvassen; dit is geen registratie op spelmaat of gekalibreerde cameramatch.

![AI-bron en reconstructie](../../bronnen/rekenhuis/ai-to-3d-pilot/renders/reference-comparison.png)

De AI-bron heeft fijnere weefstructuur, kussenranden, stiknaden, natuurlijkere plooien en overtuigender glans/contactschaduw. Het model bewaart nu herkenbare materiaalzones en onderdelen, maar hoofdbord en bed ogen hoger/smaller dan de illustratie. Met één perspectiefbeeld zijn echte breedte/diepte/hoogte niet betrouwbaar te meten. Achterzijde en verborgen details zijn aannames.

Voorlopige auteursbeoordeling (1–5, geen onafhankelijke eindacceptatie):

| Criterium | Nieuwe proef | AI-hoofdbeeld / beperking |
|---|---:|---|
| Silhouet/verhoudingen | 3 | AI 4 volgens #394; model nog te hoog en strak |
| Stof/materiaal | 3 | AI 4; microdetail en naden ontbreken |
| Licht | 3 | AI 4; geen vloercontactschaduw in deze transparante scène |
| Detail | 2 | AI 4; hoofdbordpanelen helpen maar geen echte stiksels |
| Geometrische consistentie | 5 | Eén geëvalueerde geometrie op vier yaws; AI-vervolgbeelden hadden drift |
| Projectie/bronanker | 4 | Exact isometrisch en vast bronanker; spelregistratie niet bewezen |
| Mobiel/performance | niet beoordeeld | Geen nieuwe spelintegratie of browserproef |

**NO-GO voor productie en opschaling naar bureau/stoel.** De technische rotatiepoort slaagt, maar materiaal/licht halen de verlangde 4/5 nog niet. Er is geen productievrijgave.

## Technische verificatie en aannames

- Vier unieke 640×640 RGBA-PNG's; transparante hoeken, niet leeg, minimaal 75 px marge. `validate_bed.py` slaagt op echte renders.
- Vier bestaande pytest-tests slagen: geldig, ontbrekend, afgeknipt, dubbel. Pillow/pytest zijn in een tijdelijke virtualenv geïnstalleerd; geen projectafhankelijkheden gewijzigd.
- `check_scene.py` opent de opgeslagen .blend: 15 meshobjecten, vier pootonderkanten op z=0, orthografische exacte isometrie. Hashes van geëvalueerde geometrie in bedcoördinaten zijn gelijk bij 0/90/180/270°. Vloerorigin projecteert steeds op (320; 370,1655) px vanaf linksboven, onafhankelijk van de alpha-bbox.
- Maten zijn aannames in meters: envelop ongeveer 1,67 × 2,22 × 1,18, matras 1,50 × 2,03 × .23. De bestaande game-footprint 1×2/hoogte 68 blijft onaangetast. Geen passende catalogusregistratie bewezen.
- Cycles CPU, 4 threads, 64 samples, seed 398, denoising uit, vaste softboxes en transparante wereld. Finale rendertijd en bronhash staan in het manifest; eerste eindrun circa 61,5 s. Actieve arbeidstijd is niet afzonderlijk geklokt. Geen besparingsclaim.
- Eindbeelden zijn vanuit hetzelfde script tweemaal gebouwd; RGBA-pixelhashvergelijking en artefactgroottes staan in `artifacts.json`. Alle vier pixelbuffers zijn identiek. PNG-bestandsbytes verschillen door rendermetadata; .blend-byte-identiteit wordt niet geclaimd.
- Algemene `tools/controleer.py`: geen fouten, bestaande Meetlab-waarschuwing. Rekenhuis-modeltests: 101/101 geslaagd in circa 106 seconden.

## Herhalen

Vanaf repositoryroot (Blender 4.3.2, Python met Pillow en pytest):

```sh
blender -b -t 4 --python bronnen/rekenhuis/ai-to-3d-pilot/build_bed.py -- --out /tmp/bed-rebuild
python3 bronnen/rekenhuis/ai-to-3d-pilot/validate_bed.py /tmp/bed-rebuild --report /tmp/bed-rebuild/validation.json
blender -b /tmp/bed-rebuild/gaming-bed.blend -t 4 --python bronnen/rekenhuis/ai-to-3d-pilot/check_scene.py -- /tmp/bed-rebuild/scene-validation.json
pytest -q bronnen/rekenhuis/ai-to-3d-pilot/test_validate_bed.py
python3 bronnen/rekenhuis/ai-to-3d-pilot/make_contact.py /tmp/bed-rebuild --baseline bronnen/rekenhuis/ai-to-3d-pilot/baseline --reference bronnen/rekenhuis/ai-assetworkflow-pilot/raw/bed-main.png
```

Deze levering voltooit de gevraagde render-/correctiestap. De bredere uitvoeropdracht is nog niet volledig uitgevoerd: 1280-bronrenders, 320/WebP-exports, echte spelkamer-/mobiele screenshots en gekalibreerde 2:1-spelcamera/footprintregistratie ontbreken. De getoonde beelden zijn echte Blender-stills en samengestelde vergelijkingsbladen, geen browserscreenshots. Eerst natuurlijke stof, naden, zoom/hoeken en contactschaduw verbeteren; daarna pas een nieuwe visuele poort en registratie in een geïsoleerde kamerschil. Geen bureauproef bij dit NO-GO-resultaat.
