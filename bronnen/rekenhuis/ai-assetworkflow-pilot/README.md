# AI-assetworkflow: onderzoeksartefacten

Alleen onderzoek, geen productie-integratie. Lees [advies en beperkingen](../../../overdracht/rekenhuis-ai-assetworkflow-pilot/resultaten.md).

Vanaf repositoryroot:

```
python -m http.server 8765 --bind 127.0.0.1
```

Open `http://127.0.0.1:8765/bronnen/rekenhuis/ai-assetworkflow-pilot/comparison.html`.

Reproduceerbare verwerking (Pillow 12+, Playwright en Chromium aanwezig in onderzoeksomgeving):

```
python bronnen/rekenhuis/ai-assetworkflow-pilot/scripts/process.py
python bronnen/rekenhuis/ai-assetworkflow-pilot/scripts/validate.py
python bronnen/rekenhuis/ai-assetworkflow-pilot/scripts/capture.py
blender -b -t 3 --python bronnen/rekenhuis/ai-assetworkflow-pilot/scripts/build-bases.py
```

`capture.py` maakt uitsluitend de in de opdracht gevraagde geïsoleerde vergelijkingsbeelden; geen spelregressiesuite. Draai server eerst. Blender-bases gebruiken 640² Cycles CPU, 16 samples, seed 117, geen denoiser. Deze Blender-build heeft geen OpenImageDenoise: eerste poging stopte vóór uitvoer. Eén technische correctie schakelde denoising uit. Eerste bureaubasis had coplanaire overlap in het L-blad; één modelcorrectie verwijderde die (bewijs `raw/desk-base-before-fix.png`, timing `base-desk-correction.json`). Bestaande `base-renders.json` bevat oorspronkelijke geslaagde renderloop; gecorrigeerd bureau apart geregistreerd.

`reference/sources.json` legt broncommit, pad en hash van Git-kopieën vast. Geen cherry-pick, geen sitewijziging. `reference/build_scene.py` en `reference/validate_assets.py` zijn ongewijzigde #393-bronnen ter inzage, niet bedoeld als uitvoerbare pipeline in deze map. `scripts/validate.py` hergebruikt hun generieke ideeën (SHA, alpha-randen, bbox, unieke views); stoel-specifieke assertions zijn niet ongecontroleerd overgenomen.

`raw/` bewaart echte image_gen-uitvoer, inclusief afgewezen witte achtergrond. `prompts/` bevat exacte prompts; toolparameters: `transparent_background=true`; hoofdbeelden verwijzen naar goedgekeurd concept en objectcrop; beeldbewerking naar hoofdbeeld; hybride bewerking daarnaast naar `bases/*-directions.png`. `generation-runs.json` registreert duur en ontbrekende model-/seedmetadata. Exacte hergeneratie van AI kan niet worden gegarandeerd. Export vanuit bewaarde raw-bestanden is wel deterministisch te controleren.

`manifest.json` bevat 72 technische exports: drie routes (AI, hybride, eenvoudige basis), drie objecten, vier aanzichten, PNG én WebP. Dat zijn **geen 72 generaties**. Hoofdbeeld wordt in twee routes hergebruikt. AI-vloerregistratie is geschat via alpha-bbox, niet gevalideerd tegen CAD. De geometrische basis heeft echte pivots in renderregistratie. Geen catalogus/saves aangeraakt.
