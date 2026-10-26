# Zelfstandige verhoudingsgeneratoren — bouwronde 4B

Niet geactiveerd; ontwerp-API 0.1.0. Productie blijft 2.4.0 met haar bestaande
40 vaardigheden. Alleen deze map is toegevoegd. Geen integratie of publicatie.

```js
import {generate,publicQuestion,feedback,hint,explain} from './index.mjs';
const q=generate({skillId:'rk.v.007',tier:3,variant:'geheel',seed:187});
const leerling=publicQuestion(q);
const eersteHint=hint(q,1); // registreer hulp bij latere integratie
const resultaat=feedback(q,'24');
const uitleg=explain(q); // pas na een antwoordpoging tonen
```

`generate` accepteert unsigned 32-bit seeds, tiers 1–5, de geëxporteerde
varianten, optioneel `context:0|1` en optioneel een van de vaardigheidsspecifieke
`structure`-waarden. De laatste parameter maakt volledige docent- en testdekking
mogelijk. Zonder structure worden de relevante structuren deterministisch
gekozen. Bij .007 kiest de automatische route op hogere tiers alleen geld/maten;
aantallen blijven expliciet opvraagbare gehele ankers. Ongeldige invoer wordt
geweigerd. Een contextwissel verandert de tekst en fysieke verpakking, nooit
het getallenprobleem, inhoudscredit of de primaire vaardigheid.

De interface exporteert `skills`, `coverageKeys` en de uitsluitend documentaire
mapping `existingMappings['rk.v.006'] === 'b.quantity'`. Geen registry wordt
gewijzigd. Makers volgen 4A: privé-antwoordmodel, centrale `check()`, gedeelde
rationale kern en RNG. Kleine vermenigvuldig-/deelhelpers normaliseren via die
kern; er is geen aparte parser, scoreberekening of adaptieve engine.

`publicQuestion` gebruikt de bestaande publieke projectie en selecteert daarna
uitsluitend leerlingvelden. Hints, oplossingen, foutpatronen en inhoudelijke
sleutels blijven intern. Publieke ID's zijn ondoorzichtig; ze bevatten geen
antwoordstructuur. Een statische generator is geen beveiligde toetsgrens.
`hint`/`explain` zijn privé-API's voor een latere workeradapter.

Alleen het primaire doel staat in `evidenceSkills`. Voorkennis is beschrijvend;
er zijn geen nieuwe harde G1-blokkades. Hulp, verbeteringen of uitwerkingen
mogen bij integratie nooit zelfstandig eerste-antwoordbewijs worden. De
bestaande G1/G2/G3-engine blijft ongewijzigd en wordt in regressies getoetst.

## Inhoud en beoordeling

- [Dekkingsmatrix](dekkingsmatrix.md): alle tiers, handelingen en structuren.
- [Overlapmatrix](overlapmatrix.md): GO voor .005 en .007; voorwaardelijk GO
  voor .008, met expliciete grenzen tegenover b.quantity en .003.
- [100 docentvoorbeelden](voorbeelden.md): zichtbare opgave, antwoord, drie
  hints, uitleg, leerdoel, foutpatronen en afbakening.
- [Overdracht](overdracht.md) en [testverslag](testverslag.md).

## Reproduceren

```sh
node bronnen/rekenlab/bouwronde4b/voorbeelden.mjs
node --test --test-isolation=none bronnen/rekenlab/bouwronde4b/tests/generatoren.test.mjs
node --test --test-isolation=none bronnen/rekenlab/tests/model.test.mjs
node --test --test-isolation=none bronnen/rekenhuis/tests/model.test.mjs
```

De nieuwe suite draait expliciet; geen workflow of bestaande modelverzamelaar
is aangepast. Standaard 2.000 seeds per tier/variant/structuur (100 combinaties,
200.000 basisopgaven), met evenveel reproducties en contextwissels. De
onafhankelijke orakels staan samen in `tests/orakel.mjs`: uitsluitend zichtbare
Nederlandse opgaven en opties, eigen BigInt-breukparen, geen maker-/kernimport.
`REKENLAB_4B_N` kan de ontwikkelrun verkorten; dat vervangt de volledige run niet.
