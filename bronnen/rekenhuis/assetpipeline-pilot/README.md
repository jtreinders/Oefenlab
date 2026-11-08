# Gamingstoel — geïsoleerde Blender-beslisproef

Zie [resultaten en GO/NO-GO](../../../overdracht/rekenhuis-assetpipeline-pilot/resultaten.md). Geen bestand onder `site/` wordt gewijzigd. De proefpagina importeert de bestaande renderer uitsluitend om een eigen, niet opgeslagen proef-DOM te bouwen.

## Gereedschap

Werkelijk gebruikt: Linux x86_64, Blender **4.3.2**, Cycles CPU, 3 renderthreads; Python 3.12, Pillow **13.0.0** / libwebp **1.6.0**, Playwright **1.62.0**, `/usr/bin/chromium`. Python-pakketten staan in `requirements.txt`; Blender en Chromium zijn systeempakketten. Geen GPU of OpenImageDenoise vereist. Blender-build zonder die denoiser is expliciet ondersteund. Andere Blender-/WebP-versies kunnen andere pixels/bytes opleveren.

## Zelf herhalen

Vanuit de repositoryroot, met bovengenoemde versies:

```sh
set -eu
blender -b -t 3 --python bronnen/rekenhuis/assetpipeline-pilot/build_scene.py
python bronnen/rekenhuis/assetpipeline-pilot/export_assets.py
python bronnen/rekenhuis/assetpipeline-pilot/validate_assets.py
python bronnen/rekenhuis/assetpipeline-pilot/test_validator.py

# Tweede, volledig nieuwe scène en nieuwe Cycles-renders:
blender -b -t 3 --python bronnen/rekenhuis/assetpipeline-pilot/build_scene.py -- --output /tmp/rekenhuis-rebuild
python bronnen/rekenhuis/assetpipeline-pilot/export_assets.py --input /tmp/rekenhuis-rebuild
python bronnen/rekenhuis/assetpipeline-pilot/validate_assets.py --compare /tmp/rekenhuis-rebuild

# In een apart proces, vanuit de repositoryroot:
python -m http.server 8000
# Daarna in een tweede terminal:
python bronnen/rekenhuis/assetpipeline-pilot/browser_check.py
```

Open `http://127.0.0.1:8000/bronnen/rekenhuis/assetpipeline-pilot/comparison.html`. De browserproef verwacht deze poort en een lokale Chromium-installatie. Er is geen publicatiestap.

## Bestanden en contract

- `build_scene.py`: oorspronkelijke, parametrische geometrie; kuip, rood/donker kunstleer, matte middenpanelen, losse hoofd-/lendenkussens, bies en echte stikselgeometrie, armleuningen, verstelmechaniek, metalen vijfster en dubbele zwenkwielen. Namen in de `.blend` houden onderdelen bewerkbaar.
- `renders/gaming-chair.blend`: bewerkbare scène in aanzicht 0. Eén vaste orthografische camera (azimut 45°, elevatie 30°), drie vaste area lights. Alleen de ouder van de stoel draait −90° per aanzicht. Wereldmiddelpunt blijft (0,0,0).
- `renders/source-{0..3}.png`: 1280×1280 RGBA uit echte Cycles-renders. `chair-{r}-{320|640}.{png|webp}`: vaste Lanczos-verkleining, zonder uitsnijden, individuele schaalcorrectie of alpha-poetsen; WebP quality 88, method 6, alpha behouden. PNG is de verliesloze exportreserve. De export verwijdert alleen wisselende PNG-tekstmetadata (datum, bestandspad, rendertijd) uit de 1280-bronnen, zonder één RGBA-pixel te wijzigen; tijden staan apart in de scènegegevens.
- Logisch doek 320×320; hoekanker (160,180), geprojecteerd voetafdrukcentrum (160,200), 1×1-logische voetafdruk. Modeluniformschaal 0,9. De wereldassen projecteren als 2:1-diagonalen; hun getallen staan in het manifest.
- Contactschaduw: een **transparante raytraced ambient-occlusion-ontvanger**, afstand 0,18, sterkte 0,65. Geen volledige slagschaduw, onderlinge kamerreflecties of dynamisch kamerlicht. De aanvankelijke oneindige shadow catcher gaf brede korrelige waas en is afgewezen. Materiaallicht op de stoel komt wel van Cycles en de drie area lights.
- `export_assets.py`: uitvoer, hashes, bounding boxes op 30% alpha, vast contactblad. Zachte schaduw wordt bij de contourmeting buiten beschouwing gelaten waar alpha lager is dan 77/255; de werkelijke alpha wordt nergens weggeknipt.
- `validate_assets.py`: controleert alle 20 bestanden, volledige transparante randstroken, resoluties, manifest-/pixelhashes, vier verschillende aanzichten, cameragelijkheid, geprojecteerde basis, vloeranker en plausibele contouren. `--compare` vergelijkt ook de **bestandsbytes** van 20 opnieuw gerenderde/geëxporteerde bestanden. `.blend` en timingmetadata zijn niet bytegelijk beloofd; de scènehash wordt wel vastgelegd en gecontroleerd.
- `test_validator.py`: positieve basisproef plus vijf echte foutinjecties; gewijzigde hoekpixel en dubbel aanzicht krijgen opnieuw geldige hashes zodat de semantische controle wordt getest.
- `reference/sources.json`: echte Git-bronnen en hashes. SVG = gewone huidige stoel op de onderzoeksbranch; WebP = de gekozen hybride stoel uit de vastgelegde head van #390. Geen opgeschroefde rasterisatie als WebP-baseline.
- `comparison.*`: drie varianten, dezelfde bestaande kamerschil en dezelfde vaste detailuitsnede. Bronnamen zijn te verbergen; dit maakt de auteursbeoordeling niet onafhankelijk blind.
- `browser_check.py`, `screenshots/`, `measurements/`: echte browserbediening, opslagafscherming, drie breedtes, ruwe timings en controlegegevens. Timings zijn lokale microbenchmarks, geen fysieke-telefoonprestatieclaim.

## Herkomst en gebruik

De nieuwe geometrie, materialen en scripts zijn voor deze proef gemaakt; geen gedownload model, scan, texture pack of externe font-/beeldservice gebruikt. Blender is het GPL-gereedschap; dat maakt een eigen render niet automatisch een GPL-model van een derde. Bestaande SVG/WebP-referenties blijven interne onderzoeksreferenties met hun oorspronkelijke herkomst. De WebP-bronketen in #390 gebruikt image_gen en bewaarde PNG's. Voor het goedgekeurde conceptbeeld is de maker/licentie niet aangeleverd; gebruik als ontwerpreferentie, geen nieuwe externe hergebruiklicentie of productiepublicatie geclaimd.
