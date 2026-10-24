# Homepage B2 — toekomstig vakkenpalet

Status: ontwerpvoorstel ter beoordeling, 24 oktober 2026. **Geen wijziging aan de actuele catalogus, site of vakkleuren.**

## Bestaande kleuren (behouden)

| Vak | Kleur |
|---|---|
| Rekenen | `#0e7490` (nog proefstatus volgens ontwerpstandaard) |
| Wiskunde | `#1d4fd8` |
| Natuurkunde | `#c2410c` |
| Scheikunde | `#6d28d9` |
| Biologie | `#15803d` |
| Aardrijkskunde | `#7a5a12` |
| Engels | `#be185d` |

## Vier gereserveerde vakken (voorlopige kleuren)

| Vak | Voorstel | Aandachtspunt |
|---|---|---|
| Nederlands | `#b45309` | Nabij Aardrijkskunde: visueel testen |
| Geschiedenis | `#475569` | Neutrale leisteenkleur, herkenbaarheid testen |
| Duits | `#7c3aed` | Nabij Scheikunde: alternatieve tint onderzoeken |
| Frans | `#db2777` | Nabij Engels: alternatieve tint onderzoeken |

De hexwaarden zijn **niet goedgekeurd als definitieve vakkleuren**. Controleer alle kleuren samen op onderscheid, WCAG 2.2 AA-contrast van tekst en focus, kleurenzienstoornissen en leesbaarheid op mobiel. Vaknaam blijft zichtbaar; kleur is nooit het enige onderscheid.

## Toekomstige vakgroepen (alleen interne voorbereiding)

- Rekenen en wiskunde: Rekenen, Wiskunde.
- Natuurwetenschappen: Natuurkunde, Scheikunde, Biologie.
- Mens en maatschappij: Aardrijkskunde, Geschiedenis; optioneel Economie en Maatschappijleer.
- Talen: Nederlands, Engels, Duits, Frans.
- Technologie: optioneel Informatica.

Geen groepskoppen toevoegen aan de huidige homepage. Het huidige vakkenraster blijft behouden. Nieuwe vakken pas registreren in `window.VAKKEN` als ze inhoud krijgen in `window.ONDERDELEN`; `homepage.js` toont uitsluitend vakken met catalogusitems. Behoud alle bestaande vak-ID's, hashlinks en app-paden.

## Vervolg

1. Vergelijk definitieve alternatieven voor Duits en Frans met de bestaande kleuren.
2. Toets contrast en onderscheid van het gehele palet.
3. Leg na eigenaarstoestemming de definitieve kleuren vast in de centrale ontwerpstandaard.
4. Voeg een nieuw vak pas toe bij een daadwerkelijk ontwikkeld en getest onderdeel.
