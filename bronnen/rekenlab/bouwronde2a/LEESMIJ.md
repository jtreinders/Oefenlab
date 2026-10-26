> Integratie-update 23 oktober 2026: de makers zijn aangesloten in bouwronde 2c. Zie `overdracht/rekenlab-bouwronde2c.md` voor de actuele runtime, bewijskeuzes en tests. De oorspronkelijke oplevering hieronder blijft als historie behouden.

# Bouwronde 2a — opgavengeneratoren kommagetallen (rk.g.036, .037, .038, .039, .042)

**Niet geactiveerd.** Deze map komt niet online. De Rekenlab-app, `skills.mjs`, de engine en de browserdistributie laden haar niet.
Volledige overdracht (tiers, varianten, foutpatronen, dekking, getallenlijn, exports, testverslag, taken voor Codex):
[overdracht/rekenlab-bouwronde2a-kommagetallen/overdracht.md](../../../overdracht/rekenlab-bouwronde2a-kommagetallen/overdracht.md).

```js
import {makeDecimalQuestion,generate,decimalRows,decimalPolicies} from './index.mjs';
const q=generate({skillId:'rk.g.038',tier:4,seed:12345});   // variant optioneel
// check(q, antwoord) en publicQuestion(q) uit site/wiskunde/rekenlab/ werken ongewijzigd.
```

Testen vanuit de repositoryroot:

```sh
node --test bronnen/rekenlab/bouwronde2a/tests/kommagetallen.test.mjs              # 400 seeds, ±12 s
KOMMA_N=3000 node --test bronnen/rekenlab/bouwronde2a/tests/kommagetallen.test.mjs # zware run, ±100 s
node bronnen/rekenlab/bouwronde2a/voorbeelden.mjs                                  # schrijft de steekproef
```
