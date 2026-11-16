# Draaireeksen (eigen foto's, 16-11-2026)

Fotoreeksen waarin een voorwerp telkens een stukje is gedraaid. Ze zijn bedoeld
voor een **draaibare weergave**: de leerling sleept met muis of vinger en de app
bladert door de foto's, zodat het lijkt alsof het voorwerp ronddraait.

Deze map staat bewust **buiten `site/`**: er is nog geen app die de reeksen
gebruikt. Kopieer een reeks pas naar de map van een app als die app gebouwd wordt.

| Reeks | Foto's | Formaat |
|---|---|---|
| `bekerglas-250ml-duran` | 23 | 675 × 900 |
| `bekerglas-250ml-vos` | 24 | 675 × 900 |
| `teclubrander` | 23 | 675 × 900 |
| `maatcilinder-100ml` | 24 | 450 × 900 |
| `bekerglas-150ml-duran` | 23 (IMG_8680 ontbreekt) | 675 × 900 |
| `maatcilinder-10ml` | 24 | 450 × 900 |
| `erlenmeyer-100ml` | 22 | 675 × 900 |

## Verwerking

- Volgorde = volgorde van de bestandsnummers van de originele foto's.
- Het voorwerp is per foto opgespoord met template-matching op randen en daarna
  gecentreerd. Alle foto's van één reeks hebben dezelfde uitsnede en grootte.
  Zo valt de hand linksonder in beeld weg.
- Geen kleur- of lichtcorrectie. Verschillen in belichting (bijvoorbeeld bij de
  erlenmeyer) zijn nog zichtbaar.
- `manifest.json` noemt per foto het bronbestand, de SHA256 van het origineel en
  de uitsnede in pixels.

## Beperkingen

- De reeksen zijn uit de hand gefotografeerd. Hoek en afstand verschillen iets;
  in een draaier kan het voorwerp licht verspringen.
- Een echt 3D-model (fotogrammetrie) is met deze foto's van doorzichtig glas
  vrijwel zeker niet goed te maken. Een draaier met foto's werkt wel.
- Status: wacht op visuele controle door JT.
