# Homepage B2 — uitvoering kleurenfamilies

Datum: 25 oktober 2026.

## Basis

De eerder vastgelegde ontwerpafspraak uit PR #166 (`overdracht/HOMEPAGE-B2-KLEURENFAMILIES-BESLUIT.md`) en de proef `overdracht/HOMEPAGE-B2-KLEURENFAMILIES-PROEF.html` zijn leidend. PR #186 is gesloten zonder merge omdat het daarvan afweek.

## Wijziging in deze PR

Alleen bestaande vakkleuren in `site/onderdelen.js`:

| Vak | Van | Naar |
|---|---|---|
| Natuurkunde | `#c2410c` | `#155e75` |
| Scheikunde | `#6d28d9` | `#0f766e` |
| Biologie | `#15803d` | `#166534` |

Rekenen en Wiskunde behouden respectievelijk `#0e7490` en `#1d4fd8`. Ook Aardrijkskunde en Engels blijven ongewijzigd. De toekomstige vakken Nederlands, Duits, Frans en Geschiedenis zijn **niet** toegevoegd. De neutrale categorieën Oefentoetsen en Presentaties blijven ongewijzigd. De bestaande tegels, labels (inclusief Bèta/Proefversie), navigatie en routes veranderen niet.

## Acceptatie vóór definitieve B2-vrijgave

- Geautomatiseerde homepage- en cataloguscontroles groen.
- De vaknamen blijven leesbaar, de geselecteerde tegel heeft een herkenbaar vinkje/aria-current en toetsenbordfocus is zichtbaar.
- Visuele beoordeling op mobiel en desktop, inclusief de Bèta- en Proefversie-badges.
- Controle van kleuronderscheid bij deuteranopie/protanopie en contrast van daadwerkelijke tekst-, rand- en focuscombinaties.
- Na publicatie live-versie en cache controleren; een merge bewijst geen publicatie.

De PR voert de eerder besproken richting uit. Een geslaagde CI-test alleen is geen bewijs van de nog open handmatige toegankelijkheids- en visuele controles.
