# Oefenlab — vakkenpalet en kleurenfamilies

Datum vastlegging: 9 november 2026. Status: vastgelegde ontwerpkeuze; geen automatische uitbreiding van het vakkenaanbod.

## Ontwerpprincipe
Inhoudelijk verwante vakken gebruiken kleuren die dicht bij elkaar liggen op de kleurencirkel. De nabijheid tussen rekenen/wiskunde en natuurwetenschappen is bewust toegestaan. Kleur ondersteunt herkenning; vaknaam, focus en selectie moeten ook zonder kleur duidelijk zijn.

## Vastgelegd palet

| Familie | Vak | Hex | Status |
|---|---|---|---|
| Rekenen en wiskunde | Rekenen | `#0e7490` | Actief in `site/onderdelen.js` |
| Rekenen en wiskunde | Wiskunde | `#1d4fd8` | Actief |
| Natuurwetenschappen | Biologie | `#166534` | Actief |
| Natuurwetenschappen | Scheikunde | `#0f766e` | Actief |
| Natuurwetenschappen | Natuurkunde | `#155e75` | Actief |
| Talen | Nederlands | `#9f1239` | Gereserveerd; nog niet actief |
| Talen | Engels | `#be185d` | Actief |
| Talen | Duits | `#7e22ce` | Gereserveerd; nog niet actief |
| Talen | Frans | `#6d28d9` | Gereserveerd; nog niet actief |
| Mens en maatschappij | Aardrijkskunde | `#7a5a12` | Actief |
| Mens en maatschappij | Geschiedenis | `#30343b` | Gereserveerd; nog niet actief |
| Neutrale cataloguscategorieën | Oefentoetsen, Presentaties | `#16233b` | Actief; ongewijzigd |

## Herkomst en uitvoering
- PR #166: ontwerpprincipe en visuele proef met kleurenfamilies; zie `overdracht/HOMEPAGE-B2-KLEURENFAMILIES-BESLUIT.md` en `overdracht/HOMEPAGE-B2-KLEURENFAMILIES-PROEF.html`.
- PR #188: de kleuren van Natuurkunde, Scheikunde en Biologie daadwerkelijk aangepast in `site/onderdelen.js`; gemerged.
- `site/onderdelen.js` is de actuele bron voor **actieve** cataloguskleuren.
- De oudere kleurenlijst in `overdracht/ONTWERPSTANDAARD.md` (oranje Natuurkunde, paars Scheikunde, lichter groen Biologie) is historisch en wordt door dit palet en de actuele catalogus overschreven.
- Nieuwe vakken worden niet zichtbaar gemaakt totdat daarvoor een afzonderlijk besluit en implementatie zijn genomen.
- Bij nieuwe labs geldt de vakkleur als actiekleur volgens `LABSTIJL.md`. Verander bestaande labs niet automatisch; behoud uitzonderingen Straling en Reflections.
- Toets contrast, kleurenblindheid, focus en herkenbare selectie voordat nieuwe vakken of kleuren daadwerkelijk worden uitgerold.

Dit document legt de laatste afgesproken vakkenfamilies en kleurcodes op één plaats vast; het wijzigt geen websitecode of publicatieworkflows.
