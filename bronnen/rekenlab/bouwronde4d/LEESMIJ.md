# Rekenlab bouwronde 4D

Vijf zelfstandige conceptmakers voor .014–.018. Basis: actuele main `b13870e8aaf70ce49d56935455955116973d41ac`. Alles staat in deze map; geen productieactivatie, versiewijziging in productie of publicatie. De lokale prototypeaanduiding 0.1.0 is geen productiegeneratorversie.

```js
import {generate,publicQuestion,feedback,hint,explain} from './index.mjs';
const q=generate({skillId:'rk.v.016',tier:3,variant:'rekenen',structure:'daling',seed:17});
publicQuestion(q); // Alleen leerlinggegevens
hint(q,1);         // Niveau 1–3; hulp bewust opvragen
feedback(q,'7/8;800');
explain(q);        // Uitleg na beoordeling beschikbaar maken bij latere integratie
```

Makercontract: tiers 1–5, unsigned 32-bit seed, context 0/1, structuur uit `skills[id].structures`. Variant en structuur kunnen deterministisch automatisch worden gekozen. Numerieke antwoorden zijn exacte breuken of decimalen, gescheiden door puntkomma's. De centrale corrector beoordeelt beide componenten samen. Foutpatronen zijn kandidaten, geen zekere diagnose.

De makers gebruiken de bestaande RNG, rationale kern, antwoordverpakking van 4B en centrale corrector. Er is geen tweede sessie-engine en geen import uit bouwronde 4C. PR #246 kan open zijn of gemergd zonder deze makers te veranderen. Geen imports van hun nieuwe registratie of adapter. Publieke projectie verbergt oplossingen, volledige hintsets en sleutels; dit is geen beveiligde toetsomgeving.

## Reproduceren

```sh
node --test --test-isolation=none bronnen/rekenlab/bouwronde4d/tests/generatoren.test.mjs
node bronnen/rekenlab/bouwronde4d/voorbeelden.mjs
python3 tools/controleer.py
node --test --test-isolation=none bronnen/rekenlab/tests/model.test.mjs
node --test --test-isolation=none bronnen/rekenhuis/tests/model.test.mjs
```

De volledige 4D-suite gebruikt 2.000 seeds per tier/variant/structuur, 110 combinaties. `REKENLAB_4D_N` is alleen voor kortere ontwikkelruns. Het orakel heeft geen imports en reconstrueert uit publieke tekst; keuzevragen worden beoordeeld op de beschreven bewerking/basis, rekenvragen met eigen BigInt-breuken. Vaste tegenvoorbeelden controleren de orakelregels zelf.

Zie de [dekkingsmatrix](dekkingsmatrix.md), [overlap en GO/NO-GO](overlapmatrix.md), [110 voorbeelden met hints](voorbeelden.md), [testverslag](testverslag.md) en [overdracht](overdracht.md).
