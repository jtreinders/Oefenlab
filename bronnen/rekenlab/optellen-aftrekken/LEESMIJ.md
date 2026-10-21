# Ontwerpgeneratoren optellen en aftrekken (rk.g.007–rk.g.009)

**Niet geactiveerd.** Deze map komt niet online en wordt door de Rekenlab-app en de engine niet geladen.
Volledige overdracht (tiers, varianten, foutdiagnose, testresultaten, vergelijking met de bank, interfacevoorstellen):
[overdracht/rekenlab-optellen-aftrekken-generatoren.md](../../../overdracht/rekenlab-optellen-aftrekken-generatoren.md).

```js
import {generate,explain,skills,foutpatronen} from './index.mjs';
const q=generate({skillId:'rk.g.009',tier:3,seed:12345});   // variant optioneel
// check(q, antwoord) en publicQuestion(q) uit site/wiskunde/rekenlab/ werken ongewijzigd.
```

Testen vanuit de repositoryroot: `node --test bronnen/rekenlab/optellen-aftrekken/tests/optellen-aftrekken.test.mjs`
(meer seeds: `OPTAF_N=3000`).
