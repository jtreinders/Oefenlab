# Laatste gamingbedronde — NO-GO

Uitgevoerd op 8 november 2026 voor PR #399, uitsluitend fase 1. **NO-GO voor deze 3D-route als bewezen productiemethode.** Er zijn gerichte verbeteringen, maar stof, detail en licht halen niet alle vereiste 4/5. De beelden blijven ter beoordeling aan de gebruiker; de scores hieronder zijn voorlopige auteursbeoordelingen. Geen derde verbetercyclus. Fase 2 en 3 zijn niet uitgevoerd.

![Vier echte renders](../../../bronnen/rekenhuis/bed-quality-final/contact-sheet.png)

[Voor/na, vier hoeken](../../../bronnen/rekenhuis/bed-quality-final/before-after.png) · [Ongewijzigde AI-bron naast 3D](../../../bronnen/rekenhuis/bed-quality-final/reference-comparison.png) · [Gelijke objectgrootte en uitsneden](../../../bronnen/rekenhuis/bed-quality-final/equal-size-crops.png) · [Bewerkbare Blender-scène](../../../bronnen/rekenhuis/bed-quality-final/renders/gaming-bed.blend)

## Werkelijke bron en begrensde ingreep

Het script opent de echte opgeslagen `ai-to-3d-pilot/renders/gaming-bed.blend` uit #398. Frame, hoofdbord, panelen, matras en vier poten worden behouden en éénmalig proportioneel aangepast. De dekbed- en kussengeometrie worden vervangen binnen hetzelfde model. Het echte eenvoudige `ai-assetworkflow-pilot/bases/bed.blend` uit #394 is afzonderlijk in Blender geopend en geïnspecteerd; het is geen gelijkwaardige rijke variant en is niet als eindmodel gepresenteerd. Het ongewijzigde `raw/bed-main.png` uit #394 is de visuele meetlat. [Bronhashes](../../../bronnen/rekenhuis/bed-quality-final/source-hashes.json) en [inspectie van #394](../../../bronnen/rekenhuis/bed-quality-final/pr394-scene-inspection.json) maken dit controleerbaar.

De vier vorige eindrenders en de AI-bron zijn bekeken. [Voorafscore en verhouding](../../../bronnen/rekenhuis/bed-quality-final/vooraf.md), [echte browserscreenshot nulmeting](../../../bronnen/rekenhuis/bed-quality-final/screenshots/before-1280.png) en de gelijke uitsneden leggen het verschil vast. De envelop van #398 was circa 1,67 × 2,22 × 1,18 m: hoogte/breedte .707. Eén globale wijziging X×1,12 en Z×.86 verlaagt die verhouding naar circa .55. Het definitieve geëvalueerde model meet 1,876 × 2,206 × 1,030 m. De beoogde verandering is meetbaar; exacte fysieke AI-verhoudingen zijn uit één beeld niet bewijsbaar. Achterkant, verborgen constructie en werkelijke camera blijven aannames.

Eén gerichte visuele ronde: afgeronde dekbedhoeken en zoom, plaatselijke asymmetrische plooien, een geïntegreerde grijze materiaalzone, geometrische stiknaden, zachtere kussens met biezen en procedurele stof met weefstructuur, kleurvariatie, bump en sheen. De opgeslagen bron had geen gebruikte `stitch`-materiaaldata; de eerste scriptpoging stopte daardoor vóór de eerste render. Een ontbrekend materiaal is aangemaakt en dezelfde ronde is uitgevoerd. Geen volgende esthetische correctie of retouche na beoordeling.

## Beoordeling

| Criterium | Voor #398 | Na deze ronde | Onderbouwing |
|---|---:|---:|---|
| Silhouet | 3 | 3 | Lager en breder; afgeronde zoom. Dekbed blijft plaatvormig en kussens hebben een onnatuurlijke centrale vouw/pinch. |
| Stof/materiaal | 3 | 3 | Weefbump en lokale plooien toegevoegd; grote vlakken ogen nog synthetisch en missen de natuurlijke zachtheid van de AI-bron. |
| Licht/contact | 3 | 3 | Echte afzonderlijke Cycles-schaduw aanwezig; ruis en brede schaduwstaarten zijn onvoldoende afgewerkt voor een spelasset. |
| Detail | 2 | 3 | Werkelijke naden en biezen helpen, maar vervangen geen overtuigende stoffering. Dunne naden verdwijnen op mobiele spelgrootte. |
| Geometrische consistentie | 5 | 4 | Rotatie-invariantie blijft 5/5, maar de nieuwe hoofdbordnaden steken bij achteraanzichten boven het bord uit. De constructie is daardoor niet volledig plausibel. |
| Anker/projectie | bronanker | technisch geslaagd | 2:1-vloerprojectie, stabiel vloeranker en isotrope registratie binnen de 1×2-proefruimte. Geen productie-integratie. |

De AI-hoofdillustratie blijft de eerder beoordeelde 4/5-meetlat voor silhouet, materiaal, licht en detail; dit is geen nieuwe onafhankelijke beoordeling. Een correct anker maakt de visuele tekortkomingen niet goed.

Vier poten blijven geometrisch aanwezig en op z=0. Bij sommige achterhoeken verdwijnen poten achter het hoofdbord/frame; vier poten gelijktijdig zichtbaar in ieder aanzicht is hier **niet gehaald**. Bij 180° zijn bovendien los uitstekende rechthoekige hoofdbordnaden zichtbaar: de naadhoogte volgt de aangepaste panelen onvoldoende. Dit is een concrete nieuwe geometrische tekortkoming, ondanks de geslaagde rotatiehashcheck. Er is geen volledige automatische test op zelfdoorsnijding van stof uitgevoerd.

Alle vier nieuwe eindaanzichten zijn afzonderlijk bekeken:

| Yaw | Feitelijke observatie |
|---|---|
| 0° | Ronde zoom en lagere/bredere vorm; rood en donker kussen behouden. Centrale kussenpinch en dunne opening onder voetzoom blijven zichtbaar. |
| 90° | Dezelfde onderdelen en maat; plaatselijke plooien minder regelmatig, maar stof blijft strak en kussens ogen onnatuurlijk ingedeukt. |
| 180° | Ongewijzigde achterconstructie met zichtbare zwevende naadsegmenten boven het hoofdbord. Een deel van de poten/kussens wordt logisch afgedekt. |
| 270° | Dezelfde fout aan de andere achterhoek; geen wisselende onderdelen of per-aanzicht schaalverandering. |

## Camera, footprint en echte mobiele proef

De oude camera had elevatie 35,2644° (vloerhelling .577). De vaste nieuwe camera heeft elevatie 30° en azimut −45°: vloerhelling .5 en daarmee 2:1. Dat is een bewuste cameracorrectie, zichtbaar in de voor/na; niet alle beeldverschil komt uit materialen. Alleen het model draait 0/90/180/270°. Broncanvas 1280², ortho_scale 3,85. Het vloeranker is bij elke rotatie (640,0003; 729,2569) px vanaf linksboven; geen uitlijning via veranderende alpha-boundingbox.

De bestaande catalogus bevat `bed` (Houten bed), 1×2 en hoogte 63, maar **geen afzonderlijk gamingbed-item**. De eerdere overdracht noemde hoogte 68; de feitelijke configuratie op deze branch zegt 63. Er is niets in de catalogus gewijzigd. Deze proef registreert de nieuwe geometrie uitsluitend in een geïsoleerde [2:1-kamerschil](../../../bronnen/rekenhuis/bed-quality-final/room.html).

Met één uniforme schaal van 1,87594 modelmeter per tegel gebruikt het bed 1×1,176 tegels binnen 1×2. Dit past zonder rekken of voetafdrukwijziging, maar vult slechts 58,8% van de gereserveerde lengte. Op volle twee tegels lengte zou het circa 1,70 tegels breed worden en buiten de toegestane breedte vallen. Geen claim van een visueel passende vervanging van het bestaande bed.

Echte Chromium-screenshots met vier rotaties, groene 1×2-omtrek, gedeeld vloeranker en afzonderlijke schaduw:

- [390 px](../../../bronnen/rekenhuis/bed-quality-final/screenshots/room-390.png)
- [768 px](../../../bronnen/rekenhuis/bed-quality-final/screenshots/room-768.png)
- [1280 px](../../../bronnen/rekenhuis/bed-quality-final/screenshots/room-1280.png)

Dit zijn browseremulaties op DPR 1, geen fysieke mobiele apparaten. De broncanvassen meten werkelijk circa 105/105/160 CSS-pixels op deze drie schermmaten; het zichtbare bed is kleiner. De kleine spelweergave maakt stofbump en stiksels nauwelijks leesbaar; de rode kussenkleur en grijze baan blijven herkenbaar. Geen productiepagina, prijzen, saves of actieve spelassets aangepast.

## Exports en herbruikbaarheid

Vier echte 1280²-objectrenders en vier echte 1280²-schaduwrenders staan in `renders/`. De schaduw is door dezelfde Cycles-scène gemaakt, met camera-onzichtbare objecten die schaduw blijven werpen; geen getekende ellips of gegenereerd plaatje. De schaduwlaag is **kandidaat, niet spelgoedgekeurd**: zichtbare samplingruis en zwakke alpha-staarten tot de canvasrand blijven aanwezig. Objectbeelden hebben transparante achtergrond zonder witte matte. Geen beeldretouche; vergelijkingsbladen compositeren alleen op een lichte achtergrond.

48 PNG/WebP-exports: object plus schaduw × vier hoeken × 1280/640/320. PNG en WebP bewaren RGBA lossless; verkleining gebruikt Lanczos. Alle afgeleide exports bevatten hetzelfde ingebedde sRGB-profiel; de Blender AgX-weergavetransformatie is in de pixels verwerkt. [Exportmanifest](../../../bronnen/rekenhuis/bed-quality-final/exports/manifest.json) bevat bestands- en pixelhashes, alpha-bbox en groottes. Ruwe Blender-PNG's zijn bewaard; ze zijn niet als ICC-profielhoudende exports voorgesteld.

Herbruikbaar als onderzoeksbouwstenen: vaste yaw-pivot/camera, geometriehashcheck, vloerankerregistratie, lossless exportmanifest, procedureel stofmateriaal en curvegeometrie voor naden/biezen. De huidige kussenvorm, stofplooien, brede schaduwlaag en 1×2-vulling zijn geen goedgekeurde standaard. Deze methode is niet bewezen schaalbaar door alleen technische consistentie.

## Controles en werkelijke metingen

De exacte technische resultaten en rendertijden staan in de gekoppelde JSON-bestanden en [metingen.md](metingen.md). Actieve modeluren en materiaaluren zijn niet apart geklokt; ze zijn onbekend. Rendertijd is geen totale productietijd. Eén technische herstelactie vóór rendering (ontbrekend materiaal), geen extra beeldkwaliteitscyclus. Geen claim over arbeidsbesparing of kosten per goedgekeurd object: deze ronde levert nul goedgekeurde objecten op.

## Herhalen

Vanaf repositoryroot met Blender 4.3.2, Pillow, pytest en Playwright/Chromium:

```sh
blender -b -t 4 --python bronnen/rekenhuis/bed-quality-final/refine.py
blender -b bronnen/rekenhuis/bed-quality-final/renders/gaming-bed.blend -t 2 --python bronnen/rekenhuis/bed-quality-final/check_scene.py -- bronnen/rekenhuis/bed-quality-final/renders/scene-validation.json
python3 bronnen/rekenhuis/bed-quality-final/export.py
python3 -m http.server 8765
# In een tweede terminal:
python3 bronnen/rekenhuis/bed-quality-final/capture.py
pytest -q bronnen/rekenhuis/ai-to-3d-pilot/test_validate_bed.py
node --test bronnen/rekenhuis/tests/model.test.mjs
python3 tools/controleer.py
```

**Besluit: stoppen met dit gamingbed.** De gebruiker beoordeelt de echte beelden. Fase 2 en de blinde Retro Arcade-pilot blijven apart en wachten op die beoordeling. Geen merge of publicatie.
