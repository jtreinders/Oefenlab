# Feitelijke controles fase 1

- Blender 4.3.2; Cycles CPU, 4 threads, 48 samples, seed 399, denoising uit. Eén definitief opgeslagen model; vier objectrenders en vier aparte schaduwrenders.
- [Scènecheck](../../../bronnen/rekenhuis/bed-quality-final/renders/scene-validation.json): geslaagd voor invarianten. 221 modelobjecten inclusief geometrische naadcurves, vier gegronde poten, identieke geëvalueerde geometriehash op vier yaws, stabiel bronanker. Geen automatische vrijgave van stofintersecties, zwevende naden of beeldkwaliteit.
- [Exportcontrole](../../../bronnen/rekenhuis/bed-quality-final/export-validation.json): oorspronkelijke PNG-validator op de vier 640-objectbeelden; daarnaast alle 48 RGBA-exportbestanden gecontroleerd op maat, alpha, ingebed profiel en pixels tegenover Lanczos-bronafleiding. De schaduwlaag is niet als spelgeschikt goedgekeurd.
- `pytest -q bronnen/rekenhuis/ai-to-3d-pilot/test_validate_bed.py`: 4 geslaagd in .64 s; één waarschuwing van de geïnstalleerde anyio/pytest-plugin over een toekomstige pytest-API.
- `node --test bronnen/rekenhuis/tests/model.test.mjs`: 101 geslaagd, 0 mislukt, circa 66,4 s.
- `python3 tools/controleer.py`: 121 HTML-bestanden; geen fouten; één bestaande waarschuwing voor de ontbrekende Zo-leer-je-dit-knop in Meetlab.
- [Browsercontrole](../../../bronnen/rekenhuis/bed-quality-final/browser-validation.json): Chromium, 390/768/1280 px, DPR 1; controle op beeldlading, horizontale overloop, paginafouten, HTTP-fouten en externe verzoeken; schaduwknop met toetsenbord bediend. Alleen de aangevraagde geïsoleerde proef, geen brede productie-browsermatrix of fysieke apparaattest.
- [Rendertijden](../../../bronnen/rekenhuis/bed-quality-final/renders/render-times.json): werkelijke monotone meting per object- en schaduwrender, totaal en bronhashes. Renderherhaling/pixelreproduceerbaarheid van de hele Blender-run is deze ronde niet afzonderlijk getest. PNG/WebP-equivalentie is wel op alle exports gecontroleerd.

Actieve model-/materiaaluren en niet-gerenderde menselijke herwerktijd zijn niet afzonderlijk gemeten en blijven onbekend. Eén scriptstart mislukte vóór rendering door een ontbrekend materiaal; één technische reparatie. Daarna één volledige beeldronde, zonder extra visueel herwerk. Geen bewezen urenbesparing, nul goedgekeurde objecten.

Gemeten complete Blender-run: **413.8 s**; vier objectrenders samen 100.0 s, vier schaduwrenders samen 313.6 s. De rest is scène-opbouw/opslag. Broncanvas in de echte kamerschil: 104,7 px op 390, 105,4 px op 768 en 159,6 px op 1280. Dit betreft het canvas; de zichtbare alpha-silhouetten zijn kleiner. PNG-objectmarge op 640: minimaal 81 px.
