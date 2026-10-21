# Ontwerpgeneratoren getalbegrip (rk.g.002–rk.g.006)

**Niet geactiveerd.** Deze map komt niet online en wordt door de Rekenlab-app en de engine niet geladen.
Volledige overdracht, didactiek, interfacecomponenten en voorstellen: [overdracht/rekenlab-getalbegrip-generatoren.md](../../../overdracht/rekenlab-getalbegrip-generatoren.md).

```js
import {generate,explain,skills,foutpatronen} from './index.mjs';
const q=generate({skillId:'rk.g.006',tier:4,seed:12345});   // variant optioneel
// check(q, antwoord) en publicQuestion(q) uit site/wiskunde/rekenlab/ werken ongewijzigd.
```

Testen vanuit de repositoryroot: `node --test bronnen/rekenlab/getalbegrip/tests/getalbegrip.test.mjs`
(meer seeds: `GETALBEGRIP_N=3000`).
