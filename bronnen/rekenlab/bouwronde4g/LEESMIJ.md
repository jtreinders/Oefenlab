# Rekenlab 4G — twee inactieve meetkandidaten

Alleen broncode, tests en overdracht. Productie blijft **60 actieve vaardigheden /
2.8.0**; geen registry-, sessie-, economie-, workflow- of sitewijziging.
De historische 4E-makers blijven bestaan. Deze 4G-makers zijn een nieuwe
ontwerpversie en mogen niet als productiesessies worden opgeslagen.

Lees de [leerdoelenmatrix](leerdoelenmatrix.md), [120 voorbeelden](voorbeelden.md),
[hercontrole #290](hercontrole-290.md), [kritische review](kritische-review.md),
[regressie-overdracht](OVERDRACHT.md) en het [integratieplan](integratieplan.md).
Het reviewdocument onderscheidt bronkwaliteit van volledige automatische
activering en benoemt de ontbrekende onafhankelijke didactische beoordelaar.

```js
import {generate,publicQuestion,feedback,hint} from './index.mjs';
const q=generate({skillId:'rk.m.010',tier:3,variant:'interval',structure:'lengte',seed:42});
const leerling=publicQuestion(q); // geen oplossing, hints of bewijsmetadata
const uitslag=feedback(q,'3;4');  // bestaande centrale corrector
const eersteHint=hint(q,1);      // drie oplopende hints, alleen op verzoek
```

`skills[id].variantsByTier[tier-1]` bepaalt de toegestane vormen. Een vorm uit een
andere tier wordt geweigerd. `structure` is lengte/massa/inhoud; `seed` is een
unsigned 32-bit geheel getal. De gedeelde bestaande RNG en exacte rationale kern
blijven leidend. Getalvelden hebben vaste eenheden. Gelijkwaardige breuken en
decimale notaties worden centraal geaccepteerd. Intervalvelden vragen twee
getallen met `;`; combinaties van geschikte instrumenten/kaarten zijn keuzeopties.

Bij .001 T5 geeft `publicQuestion(q)` alleen het open meetplan. De presentatie
moet dat eigen plan eerst bewaren en later aan een docent aanbieden. Pas daarna
mag `publicQuestion(q,{phase:'calculation'})` het controlegeval tonen. De API is
geen beveiligde toetsgrens en bewaart zelf niets. `feedback` controleert uitsluitend
die deelberekening; `primaryEvidenceEligible` en `automaticMasteryAllowed` blijven
voor de gehele T5-vraag false. Geen automatische score voor een vrije tekst,
geen sessie-engine of beloningsautoriteit in deze bronmap.

Reproduceren vanaf de repositoryroot:

```sh
python3 bronnen/rekenlab/bouwronde4g/broncontroles.py
node --test --test-isolation=none bronnen/rekenlab/bouwronde4g/tests/generatoren.test.mjs
node bronnen/rekenlab/bouwronde4g/voorbeelden.mjs --check
python3 bronnen/rekenlab/bouwronde4g/regressie.py
PLAYWRIGHT_BROWSERS_PATH=/workspace/.oefenlab-browsers REKENLAB_BROWSER=/usr/bin/chromium node bronnen/rekenlab/bouwronde4g/tests/browser.cjs
python3 bronnen/rekenlab/bouwronde4g/bewaar-beelden.py
python3 bronnen/rekenlab/bouwronde4g/controleer-behoud.py
python3 bronnen/rekenlab/bouwronde1a/bouw.py --check
python3 bronnen/rekenlab/bouw-browser.py --check
python3 tools/controleer.py
```

De volledige seedmatrix gebruikt 60 cellen × 625 seeds = 37.500 uitvoeringen,
met afwisseling van kleine en grote 32-bit seeds. Unieke publieke prompts en
canonieke inhoud worden afzonderlijk gelogd; antwoordvolgorde of instrumentletter
geeft geen nieuwe inhoud. Een onafhankelijke testsolver leest alleen de publieke
gegevens en gebruikt eigen BigInt-breuken. De testfixture is een minimale lokale
presentatie van de broncontracten, geen gebouwde productie-app.

De browseromgeving vereist Playwright, Chromium en de echte WebKit-engine plus
systeembibliotheken. `regressie.py` bewaart eerdere logs onder een pogingsnummer
voordat het een ingang herhaalt. Een mislukte, ontbrekende of te lange run is
nooit groen. Algemene, taal- en mobiele workflowingang moeten elk binnen de bestaande
600 seconden eindigen. Taal en mobiel draaien daarvoor afzonderlijk zonder
parallelle zware browsersuite; mobiel inclusief alle kinderen.
Het beeldscript mag pas na de volledige browserketen draaien en herstelt alleen
bekende historische screenshotpaden; nieuwe bytes worden onder `/tmp` bewaard,
met hashes in de overdracht. Bestaande historische fixtures blijven ongewijzigd.
