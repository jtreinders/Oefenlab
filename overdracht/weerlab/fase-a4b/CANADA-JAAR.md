# Proef: een jaar sneeuw in Canada

31 oktober 2026 · Claude · branch `claude/weerlab-canada-jaar` (bouwt voort op #302).

Open `wereld.html#regio=canada`. Onder het landschap staat **Een jaar sneeuw**.

![November, februari, juli](screenshots/canada-jaar-nov-feb-jul.webp)

[Module op 1280 px](screenshots/canada-jaar-module.webp) · [telefoon](screenshots/canada-jaar-390.webp)

## Wat de leerling doet

1. **Voorspel:** in welke maand smelt de sneeuw weg?
2. **Speel het jaar af** (of schuif door de maanden). Het landschap gaat van zomer naar winter en terug. Grafiek en tekst geven per maand temperatuur, neerslag, sneeuwval, smelt en sneeuwvoorraad.
3. **Verander één ding:** "Wat als het elke maand … °C warmer is?" (−4 tot +6). Bij +6 smelt de sneeuw al in april en valt er in april vooral regen.
4. **Verklaar** met de tabel: smelten kan pas boven 0 °C; boven 4 °C valt neerslag als regen.

## Model en data

- **Klimaatgemiddelde:** maandtemperatuur en -neerslag van station Stony Rapids Airport, normalen 1981–2010, Environment and Climate Change Canada (`klimaatnormalen.mjs`). Overgenomen via de klimaattabel op Wikipedia; de site van ECCC staat geautomatiseerd ophalen niet toe. Voor 1991–2020 moet JT of iemand met een browser de officiële tabel overnemen.
- **Berekend:** `kern/sneeuw.mjs`, graaddagenmodel per maand (Hock 2003). Onder −2 °C alles sneeuw, boven 4 °C alles regen, daartussen geleidelijk; smelt 3 mm water per graad boven 0 °C per dag.
- **Toetsing aan het station:** model 148 mm sneeuw per jaar, gemeten 144 mm (neerslag min regen). Sneeuwdeel per maand komt overeen met regen/sneeuw van het station. Smelt valt in mei bij elke graaddagfactor tussen 2 en 6; juni–september sneeuwvrij; piek ± 150 mm water in april.
- **Schematisch:** het landschap (zomer- en winterbeeld vloeien in elkaar over) en meerijs (bij een maandgemiddelde onder 0 °C).

## Techniek

Het terrein wordt niet opnieuw getekend. Zomer- en winterbeeld liggen per laag op elkaar; alleen de dekking van de winterlagen verandert (`beeld/regiobeeld.mjs`: `tekenJaar`, `zetJaarstand`). Overgang 0,6 s, zonder overgang bij "minder beweging". Eigen knop Afspelen/Pauzeren; stopt bij een verborgen tabblad en bij terug naar de kaart. Tijdens afspelen leest een schermlezer niet elke maand voor. Maand en temperatuurverschil worden bewaard in `weerlab_v1.atlas`.

## Tests

`tests/sneeuw.mjs` (5): massabehoud bij 15 instellingen, geen smelt bij ≤ 0 °C, toetsing aan het station, warmer = minder sneeuwmaanden en veel kouder = blijvende sneeuw, normalen horen bij een locatie met zomer- en winterbeeld. Alle andere snelle tests groen; gematigd landschap byte-gelijk.

Browser (1280 en 390): februari winterbeeld met ijs, mei en juli zomerbeeld; +6 °C maakt april sneeuwvrij; afspelen gaat door de maanden en pauzeert; instellingen blijven na herladen; Griekenland houdt Zomer/Winter-knoppen; toetsenbord werkt; geen fouten, geen horizontaal scrollen.

## Grenzen

- Maandstappen: alle smelt valt in één maand (in werkelijkheid april–mei).
- Het beeld toont óf er sneeuw ligt, niet hoe dik. November en februari zien er daarom hetzelfde uit; de dikte staat in de grafiek.
- Meerijs is een vuistregel; op grote meren smelt het ijs vaak pas in juni.
- Normalen 1981–2010, niet 1991–2020.
