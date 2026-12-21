# Duke Nukem (1991) – HTML5, verborgen in de Speelhal

Paaseitje achter het olifantje: `site/speelhal/geheim/` → `site/speelhal/duke-nukem/index.html`.
Gemaakt in een losse chat (overdracht 20-12-2026) en hier ingebouwd.

- `code/dn1.js` – spelengine; `code/template.html` – html-omhulsel; `code/borders.json` – naslag scorepaneel.
- `code/bouw_html5.py` – bouwt `site/speelhal/duke-nukem/index.html` (één bestand, alles ingebed).
- `data/spel/` – de uitgepakte *.DN1-bestanden uit de shareware-episode (zonder EXE's en demo); `data/duke1.txt` – herkomst.
- `data/reduke/` – HQ-sprites, HQ-rand en spelteksten uit ReDuke Beta 4.
- `test/stresstest.py` – alle 19 levels × 4000 ticks met willekeurige invoer (playwright + Chrome).

Opnieuw bouwen, vanuit `bronnen/duke-nukem/`: `python3 code/bouw_html5.py`

Licentie: het spelgedrag is nagebouwd met Freenukum 0.4.0 (Wolfgang Silbermayr, AGPL-3.0) als naslag;
deze versie valt daarom onder AGPL-3.0. Duke Nukem © 1991 Apogee Software / 3D Realms.
