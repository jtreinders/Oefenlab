# Bouwronde 4C — zelfstandige conceptgeneratoren

> **Vervolg: integratie PR #246.** De vijf makers zijn inmiddels via `runtime.mjs` aangesloten op de bestaande engine: 47 actieve vaardigheden, generatorversie 2.6.0; .008 blijft inactief. De oorspronkelijke conceptscope hieronder is historisch. Zie het [integratieverslag](../../../overdracht/rekenlab-bouwronde4c-integratie/README.md) voor actuele dekking, browserbewijs en vrijgavegrenzen.


Gestart op main `6bf4fe6`; bijgewerkt naar main `d02137d`, inclusief het ontwerp uit PR #222. Alleen deze map wordt toegevoegd. Productie blijft 42 actieve vaardigheden en versie 2.5.0. `rk.v.008` blijft inactief. Geen productieadapter, browserdistributie, registratie, opslagmigratie of publicatie.

```js
import {generate,publicQuestion,feedback,hint,explain} from './index.mjs';
const q=generate({skillId:'rk.v.013',tier:3,variant:'rekenen',seed:17});
const leerling=publicQuestion(q);
const hulp=hint(q,1);
const resultaat=feedback(q,'8;800');
const uitleg=explain(q);
```

De API volgt 4A/4B: tiers 1–5, unsigned 32-bit seed, optionele context 0/1 en structuur uit `skills[id].structures`. Ongeldige parameters worden geweigerd. Automatische variant- en structuurkeuze is deterministisch. De bestaande RNG, rationale kern, centrale `check()` en publieke projectie blijven leidend; geen tweede engine.

De vijf afzonderlijke makers bevatten hun eigen metadata en taakbouw. De drie numerieke procentmakers delen alleen de taakverpakking en exacte rekenstappen in `procenttaken.mjs`. Private modellen bevatten uitleg, drie hints en foutpatronen. `publicQuestion()` geeft uitsluitend leerlingtekst, antwoordvorm en opties met ondoorzichtige vraag-ID. Dit is geen beveiligde toetsomgeving.

Elk resultaat draagt uitsluitend zijn eigen `evidenceSkills`. `existingMappings` is leeg. Er zijn geen mastery-policies en er wordt niets naar productievoortgang geschreven. Bij latere integratie telt alleen een eerste antwoord zonder hulp; hints, verbeteringen en onderliggende breukrekenstappen geven geen extra bewijs.

## Reproduceren

```sh
node --test --test-isolation=none bronnen/rekenlab/bouwronde4c/tests/generatoren.test.mjs
node bronnen/rekenlab/bouwronde4c/voorbeelden.mjs
python3 tools/controleer.py
node --test --test-isolation=none bronnen/rekenlab/tests/model.test.mjs
node --test --test-isolation=none bronnen/rekenhuis/tests/model.test.mjs
```

De volledige suite gebruikt 2.000 seeds per tier/variant/structuur. `REKENLAB_4C_N` verkort alleen ontwikkelruns. Het onafhankelijke BigInt-orakel importeert geen maker, kern of corrector en leest uitsluitend publieke tekst/opties. Voorbeelden gebruiken hetzelfde onafhankelijke orakel.

Zie [dekkingsmatrix](dekkingsmatrix.md), [overlap en vrijgave](overlapmatrix.md), [50 voorbeelden](voorbeelden.md) en [testverslag](testverslag.md). Leerjaarankers en D01–D07 zijn niet gevalideerd; leerlingproef en aparte integratiebeoordeling blijven nodig.
