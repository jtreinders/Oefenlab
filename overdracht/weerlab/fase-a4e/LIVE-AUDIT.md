# A4e — live audit

Op 6 november 2026 zijn **alle 63 bestanden** onder
`site/aardrijkskunde/weerlab/` via HTTPS opgehaald van jtreinders.nl.
Alle bestanden geven HTTP 200 en zijn bytegelijk aan startcommit
`7554cfc750b6012c180f74caa01724ca1ca87ec7` op main.
[Bestandslijst met tijden, URL's en SHA-256](live-bestanden.json).
Dit geldt voor Weerlab, niet voor alle overige apps op de website.

Reproduceren vanaf een checkout:

```sh
python3 bronnen/weerlab/tests/a4e-live.py --out /tmp/weerlab-a4e-live.json
```

De vergelijking omvat HTML, CSS, JavaScript, kaartgegevens en lokale beeldassets.
De tijden zijn één HTTP-overdracht per bestand via de cloudproxy, vier gelijktijdige
werkers; geen browser-FCP, fysieke telefoonmeting of zuivere hostinglatentie.
Er zijn geen bestanden gewijzigd op de hosting. Geen publicatieworkflow gestart.
Het actuele `publiceer-automatisch.yml` heeft alleen `workflow_dispatch`;
de cronregels zijn uitgecommentarieerd. Een merge is dus geen bewijs van publicatie.

De browseraudit en interactiematrix worden afzonderlijk toegevoegd aan het centrale
A4e-eindrapport. De 63 gelijke bestanden zijn geen bewijs dat alle bediening werkt.
Na A4e-codewijzigingen onderscheidt de eindoverdracht de startversie die live is
van de nieuwe versie op main en de nog steeds expliciete proefroute.
