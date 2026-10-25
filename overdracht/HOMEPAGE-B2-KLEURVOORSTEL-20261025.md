# Homepage B2 — kleurvoorstel ter beoordeling

Datum: 25 oktober 2026. **Concept, niet voor productie.** De bestaande homepage gebruikt vakkleuren uit `site/onderdelen.js`; die blijven ongewijzigd totdat het totaalontwerp is goedgekeurd.

## Ontwerpprincipes

1. De vaknaam, de tegeltekst en het vinkje/aria-current blijven de primaire herkenning; kleur is aanvullend.
2. Kleuren moeten ook bij kleurenzienstoornissen voldoende onderscheidbaar zijn; waar tinten verwant zijn, helpt een verschillend icoon en tekstlabel.
3. Tekst op gekleurde oppervlakken moet ten minste WCAG AA-contrast halen (normale tekst 4,5:1); randen en selectie-indicatoren minimaal 3:1 waar van toepassing.
4. Bèta en Proefversie zijn **kwaliteitsstatussen**, geen vakkleuren. De statusbadge behoudt zijn eigen neutrale/amberkleuren.
5. Behoud rustige witte kaarten en licht ruitjespapier; pas alleen vakaccenten aan en geen globale stijlen van de labs.

## Voorstel palet

| Vak | Accent | Karakter |
|---|---|---|
| Wiskunde | `#2554C7` | helder koningsblauw |
| Rekenen | `#087E88` | petrolgroen |
| Natuurkunde | `#C25719` | warm oranje |
| Scheikunde | `#7240B8` | violet |
| Biologie | `#26753B` | bladgroen |
| Aardrijkskunde | `#96701A` | oker |
| Oefentoetsen | `#334155` | leigrijs |
| Presentaties | `#45536E` | blauwgrijs |
| Engels | `#A92D72` | framboos |

Deze hexwaarden zijn **kandidaten**, niet automatisch goedgekeurde contrastwaarden. Controleer eerst de werkelijke tekst-/achtergrondcombinaties, actieve toestand, focus en 200%-zoom in een browser.

## Beoordelingsroute

- Maak een visuele vergelijking met de huidige homepage op desktop en mobiel, inclusief geselecteerde vaktegel en kaarten met Bèta/Proefversie.
- Beoordeel of Wiskunde en Rekenen voldoende te onderscheiden zijn, en of de twee neutrale categorieën bewust verwant mogen zijn.
- Controleer contrast, focus en selectiestatus programmatisch en met handmatige inspectie.
- Vraag expliciete ontwerpgoedkeuring; pas pas daarna `VAKKEN[].kleur` in een **afzonderlijke** implementatie-PR aan.

## Niet inbegrepen

Geen wijziging aan productie-CSS, geen herstructurering van navigatie en geen aanpassing aan bestaande labs. De eerder genoemde kleurproeven uit PR #164 en #166 moeten bij het vergelijken worden meegenomen; dit document vervangt die goedgekeurde ontwerpen niet.
