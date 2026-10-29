# PR #287 — conflictherstel, 29 oktober 2026

PR #283 is gesquasht naar main als `26061e9668289e74169fe9ad02aa10509e0fa5a2`. De oude A3-commit `f7cdb58` stond nog in de geschiedenis van #287. Daardoor probeerde een gewone merge al aanwezige A3-bestanden opnieuw toe te voegen/samen te voegen.

Alleen de twee nieuwe A3.1-commits zijn gecontroleerd gecherry-pickt op actuele main `b6742b0`: `14f374b` (concepten) en `e8e894e` (landschapsimplementatie). Beide pasten zonder inhoudelijk conflict toe. De A3-commit is niet opnieuw toegepast. Bron en gebouwde app zijn bytegelijk aan de oorspronkelijke A3.1-head. Alle afbeeldingen, originelen en masters zijn behouden; geen andere apps gewijzigd. Zie `behoud.json`.

Geslaagd na het overzetten:

- Model: 1241 controles / 216 rastergevallen (`model.txt`).
- Adapter: 8 tests; A3: 8 tests; landschap: 4 tests, inclusief alle 31 invoerhoogtes.
- Bouw, structuur, modulesyntax en bron/site-pariteit (`structuur.txt`).
- Repositorycontrole: geen fouten; twee bestaande aandachtspunten in andere apps (`repository.txt`).
- Proefbrowsermatrix op 1280/768/390, A3-browserregressie, landschapsmatrix op 1280/768/390 en gewone browserregressie: exitcode 0. Logs en machineleesbare resultaten in deze map.
- Gewone route pixelgelijk aan de actuele main-basis `b6742b0` op 1280 en 390 px (`normale-route.json`). De vergelijkingsfixture verwijst nu naar deze main-basis in plaats van de oude A3-branchcommit.

De bestaande screenshots blijven bewaard; herhaalde tests leveren hier nieuwe logs en JSON-resultaten. Chromium is gebruikt, met systeem-Python/Playwright en `SHARP_MODULE=/workspace/oefenlab-test-deps/node_modules/sharp` voor de pixelvergelijking. Browsercommando’s staan in `bronnen/weerlab/BOUWEN.md`; gewone regressie en pixelvergelijking gebruiken `implementatie/controle-regressie.py` en `implementatie/controle-normale-route.py`.

Niet getest: fysieke apparaten, Safari, echte schermlezer of andere apps. De historische losse demo’s zijn behouden. Geen wijzigingen aan modelclaims of publicatiebeleid.

PR #287 blijft draft. Geen merge of publicatie. De remote branch-head wordt vóór de push opnieuw gecontroleerd en uitsluitend vervangen met een expliciete SHA-lease; bij een afwijkende head stopt de push.
