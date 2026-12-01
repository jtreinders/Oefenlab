# Examentrainer – data bijwerken

De app staat in `site/examentrainer/`; de vragen staan in `site/examentrainer/data/` en komen uit de Toetsenbank.

1. Haal de nieuwste Toetsenbank op (`jtreinders/toetsenbank`, branch `main`).
2. Export, vanuit de Toetsenbank-map:
   `python3 -I scripts/export_web.py <oefenlab>/site/examentrainer/data --vak nask2-gt nask1-gt nask1-kb wiskunde-gt biologie-gt economie-gt aardrijkskunde-gt natuurkunde-vwo wiskunde-b-vwo biologie-vwo aardrijkskunde-vwo nederlands-vwo --vervang`
   (`--vervang` is nodig omdat stap 3 de PNG's vervangt door WebP; het script ruimt dan de oude bestanden op.)
3. Afbeeldingen naar WebP (besluit JT 30-11-2026):
   `python3 bronnen/examentrainer/webp.py site/examentrainer/data`
4. Testen: `node --test tests/examentrainer/data.test.cjs` en `python3 tests/examentrainer/browser.py site/examentrainer/data`.

Welke vakken erin staan, bepaalt de lijst bij `--vak`. Nog niet opgenomen (30-11-2026):
- `nask1-bb`: alleen losse examenvragen zonder bronvermelding per vraag (#820);
- `nask2-kb`: NaSk2 bestaat niet meer op KB (besluit JT); de trainer toont bij KB een melding (lijst `VERVALLEN` in `trainer.js`).

Formules: een vak heeft formules als er tussen `$…$` LaTeX staat (`\frac`, `^{…}`). Dan laadt de trainer KaTeX (`lib/katex/`)
en worden formules in Word echte vergelijkingen. Bij economie is `$` de dollar; dat blijft gewone tekst.

Een vraag zonder bronvermelding (examen zonder `bron`) toont de trainer niet.

Na elke wijziging aan de code van de trainer (`*.js`, `*.css`, `lib/`): `python3 bronnen/examentrainer/versie.py`. Dat zet een versie achter elk bestand, zodat browsers geen oude kopie gebruiken. De datatest controleert dit.
