# Rekenlab 4W-A – brondeel `rk.g.012` en `rk.g.013`

Status: **bronprototype / nog geen productie-GO**, gebouwd vanaf `main` na PR #816.

## Wat dit pakket daadwerkelijk toetst
- **`rk.g.012`**: twee verschillende, gelijkwaardige aangeboden ontledingen van één factor, met expliciete keuze, juiste deelproducten en eindproduct. Beide zijn correct; de leerling wordt niet gedwongen de vooraf door het orakel gekozen ontleding te nemen. Er is **geen** bewijs van een werkelijk zelfstandig bedachte strategie of vrij geformuleerde verantwoording.
- **`rk.g.013`**: exact deelbare, contextuele verdeling of groepering; betekenis van de gevraagde grootheid, het gegeven aantal, quotiënt en terugproduct moeten ieder kloppen. De betekenis is niet uit het eindantwoord alleen afgeleid. Er is **geen** bewijs van vrije modelkeuze of delen met rest.
- `assessProduct` en `assessDivision` controleren verplichte velden apart. De bron zet **altijd `primaryEvidenceEligible:false`**. Bestaande leerlingbewijzen, vaardigheden en dekkingsmatrix blijven ongewijzigd.

## Grenzen en noodzakelijke verbeteringen vóór integratie
1. De bronopgaven zijn nog niet aangesloten op de centrale Rekenlab-generator, UI, herstel, corrector, toegankelijkheidsroute of adaptieve bewijsregistratie.
2. Er zijn numerieke voorbeelden per tier, maar nog geen inhoudelijk gevalideerde progressie per tier. De vragen laten alleen gekozen **aangeboden** strategie zien. Om `rk.g.012` volledig te claimen is extra onafhankelijke strategieconstructie of aantoonbaar gelijkwaardig alternatief nodig.
3. Bij `rk.g.013` zijn deler en quotiënt in beide betekenissen correct; toets vóór integratie expliciet diversiteit van situaties en interpretaties, inclusief wanneer getallen en antwoordgrootte samenvallen.
4. De broncode gebruikt uitsluitend deterministische parameters en geen systeemklok of browseropslag.
5. Betrek de bestaande acceptatiecriteria uit `bronnen/rekenlab/integratie4l/`, `integratie4m/` en de catalogusrijen uit `dekking.json` bij verdere ontwikkeling. Bestaande historische generatorversies mogen niet veranderen.
6. Integreer pas in een afzonderlijke PR met gerichte tests voor juiste velden, verkeerde strategie, geholpen antwoorden, sessieherstel, bewijsgrens en Chromium/WebKit. Daarna één volledige acceptatierun volgens #785.

## Gerichte tests
`node --test bronnen/rekenlab/bouwronde4w-a/kern.test.mjs`

De test bestrijkt vijf tiers, 128 seeds en beide deelvarianten; determinisme, correcte gegenereerde waarden, ongeldige invoer en foutdetectie per verplicht veld. Dit zijn broncontracttests; zij vervangen **geen** productieacceptatie.

Relates to #815. Geen wijzigingen in `site/` of `.github/`. Geen publicatie.
