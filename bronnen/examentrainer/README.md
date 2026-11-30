# Examentrainer – data bijwerken

De app staat in `site/examentrainer/`; de vragen staan in `site/examentrainer/data/` en komen uit de Toetsenbank.

1. Haal de nieuwste Toetsenbank op (`jtreinders/toetsenbank`, branch `main`).
2. Export, vanuit de Toetsenbank-map:
   `python3 -I scripts/export_web.py <oefenlab>/site/examentrainer/data --vak nask2-gt nask2-kb nask1-gt nask1-kb wiskunde-gt biologie-gt --vervang`
   (`--vervang` is nodig omdat stap 3 de PNG's vervangt door WebP; het script ruimt dan de oude bestanden op.)
3. Afbeeldingen naar WebP (besluit JT 30-11-2026):
   `python3 bronnen/examentrainer/webp.py site/examentrainer/data`
4. Testen: `node --test tests/examentrainer/data.test.cjs` en `python3 tests/examentrainer/browser.py site/examentrainer/data`.

Welke vakken erin staan, bepaalt de lijst bij `--vak`. Nog niet opgenomen (30-11-2026):
- `nask1-bb`: alleen losse examenvragen zonder bronvermelding per vraag;
- `economie-gt`, `natuurkunde-vwo`, `wiskunde-b-vwo`: formules in LaTeX, eerst een formuleweergave nodig.

Een vraag zonder bronvermelding (examen zonder `bron`) toont de trainer niet.
