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

## Digitaal examen oefenen (`digitaal.html`)

Een heel examen maken in een omgeving zoals bij digitale examens: kopbalk met hulpmiddelen (vergroten, markeren,
voorlezen, uitleg, rekenmachine, formulekaart, meetlat, letterplankje), vraagnummers onderin, overzicht en inleveren.
Gebruikt `kern.js` en dezelfde data. Paarse balken: besluit JT 03-12-2026 (alleen op deze pagina).
Voorstel en besluiten: projectdoc `claude/facet-oefenomgeving-voorstel.md`.

- De vraagsoort wordt afgeleid uit de tekst (`soortVan` in `digitaal.js`): meerkeuze (`**A**`-regels + letter in het cv),
  keuzelijst (`[a / b / c]` in de tekst; goede keuzes uit het cv, anders zelf nakijken), rekenvak (vorm berekenen),
  tekenen/invullen op de uitwerkbijlage (nog op papier) en een tekstvak.
- Antwoorden in localStorage (`examendigitaal_<vak>_<examen>`); na inleveren gaan de punten ook naar Mijn voortgang van de trainer.
- De formulekaart staat in `digitaal.js` (`FORMULEKAART`, nu alleen `nask1-kb`).
- De meetlat meet op examengrootte: 1 cm = 96/2,54 px, net als de plaatjes (150 dpi × 0,64).
- Test: `python3 tests/examentrainer/digitaal.py [map-voor-schermafbeeldingen]`.
