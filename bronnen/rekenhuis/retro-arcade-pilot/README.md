# Retro Arcade — onderzoeksbronnen voor PR #402

Alleen deze map en `overdracht/rekenhuis-retro-arcade-pilot/` horen bij de pilot. Geen productie-integratie. Lees het fase-A-rapport en resultaten.md voor status/beperkingen.

`references/` bevat de vijf echte, ongewijzigde imagegen-outputs. `*-crop.png` verwijdert alleen transparante buitenmarges voor een expliciet geschatte schaalproef; de raw blijft behouden. `prompts/` bevat exact gebruikte opdrachten. `iterations/` bewaart de afgekeurde camera- en footprintproeven. `renders/` bevat vier echte objectrenders, vier aparte schaduwrenders, de .blend en echte vergelijkingsbeelden. `exports/` bevat lossless PNG/WebP op drie resoluties. `screenshots/` bevat echte Chromium-captures, geen gecomponeerde screenshotnabootsingen.

Reproduceren vanuit repositoryroot (Blender 4.3.2, Python met Pillow en Playwright, Chromium op /usr/bin/chromium):

```sh
blender -b -t 4 --python bronnen/rekenhuis/retro-arcade-pilot/scripts/build_desk.py
blender -b -t 2 --python bronnen/rekenhuis/retro-arcade-pilot/scripts/validate_scene.py
blender -b -t 4 --python bronnen/rekenhuis/retro-arcade-pilot/scripts/shadows.py
python3 bronnen/rekenhuis/retro-arcade-pilot/scripts/export_compare.py
python3 bronnen/rekenhuis/retro-arcade-pilot/scripts/contact_a.py
python3 bronnen/rekenhuis/retro-arcade-pilot/scripts/capture.py
```

Open comparison.html via een lokale HTTP-server vanuit repositoryroot. De pagina importeert bestaande projectie/catalogus alleen-lezen. Geen localStorage of save-import. Beeldgeneratie is niet deterministisch reproduceerbaar: modelversie/seed ontbreken; opgeslagen raw en exacte prompts zijn de bron. Exportherhaling betreft opgeslagen pixels, geen nieuwe AI-generatie of .blend-herbouw.

Herkomst: nieuwe eigen geometrie en materiaalnodes, geen gamingbed-script, stock, externe meshes of textures. Stijlbeelden gemaakt met image_gen.imagegen op gebruikersopdracht. Twee aanvullende arcadevoorbeelden zijn via het gesprek aangeleverd, direct aan de generator doorgegeven en niet als lokale bronbestanden beschikbaar; maker/rechten/hashes onbekend. Het oorspronkelijke Rekenhuis-concept is bekeken als meetlat, niet als generatorinput. Geen exclusiviteit of aanvullende beeldrechten geclaimd.
