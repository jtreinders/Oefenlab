// Beide generatorversies en de ongewijzigde G1-regressies worden in CI gedraaid.
import "./diagnostiek.test.mjs";
import "./voortgang.test.mjs";
import "./leerroute.test.mjs";
import './extern.test.mjs';
import './legacy-model.test.mjs';
import './g1-regressions.test.mjs';
import './g2-regressions.test.mjs';
import './g3-regressions.test.mjs';

import './integers-regressions.test.mjs';
import '../getalbegrip/tests/getalbegrip.test.mjs';
import '../optellen-aftrekken/tests/optellen-aftrekken.test.mjs';
import './reading-regressions.test.mjs';
import '../bouwronde4y-b/kern.test.mjs';

import './feedback.test.mjs';
import '../bouwronde4y-a/kern.test.mjs';

import './language.test.mjs';
import '../bouwronde4x-b/kern.test.mjs';

import '../bouwronde2a/tests/kommagetallen.test.mjs';
import '../bouwronde2b/tests/generatoren.test.mjs';
import './decimals-regressions.test.mjs';

import '../bouwronde4a/tests/generatoren.test.mjs';
import './ratios-regressions.test.mjs';

import './ratios4b-compat.test.mjs';
import './ratios4b-regressions.test.mjs';

import './percent-compat.test.mjs';
import './percent-regressions.test.mjs';

import './historical-sessions.test.mjs';

import './percent-rewards.test.mjs';

import './percent-change-compat.test.mjs';
import './percent-change-regressions.test.mjs';
import './percent-change-rewards.test.mjs';

import '../bouwronde4e-integratie/runtime.test.mjs';
import './measure-compat.test.mjs';
import '../bouwronde4e-integratie/beloningen.test.mjs';
import '../bouwronde4e-integratie/planner-seeds.test.mjs';

// Inactieve instrument- en bewijsproef; geen productieplannerwijziging.
import "../bouwronde4i/tests/model.test.mjs";

// Lokale open-antwoorddossiers; geen resultaatcontractwijziging.
import "../open-antwoorden/tests/contract.test.mjs";
// Inactieve bronkandidaat: snelle proeven en afzonderlijk gemarkeerde volledige proef.
import "../bouwronde4h/tests/generatoren.test.mjs";
import "../bouwronde4h/tests/antipatronen.test.mjs";

import '../fase1-review/risicos.test.mjs';

import '../bouwronde4j-review/review.test.mjs';
// Inactieve getallen-/breukkandidaten; geen activering.
import "../bouwronde4j/tests/model.test.mjs";

// Integratie 4K: dezelfde runtime, historisch cohort en onafhankelijke orakels.
import '../meetprecisie-integratie/integration.test.mjs';

// 4L: samengesteld contract, bronidentiteit, integratie en bevroren 2.9.0.
import '../integratie4l/contract.test.mjs';
import '../integratie4l/integration.test.mjs';

import '../bouwronde4m/bron.test.mjs';
import '../inventarisatie/controle.test.mjs';
import '../integratie4m/integration.test.mjs';

import '../integratie4n/integration.test.mjs';

import '../integratie4o/integration.test.mjs';

import '../bouwronde4p/tests/model.test.mjs';
import '../integratie4p/integration.test.mjs';

// Bronontwikkeling 4T in meten en verbanden.
import '../bouwronde4t-b/tests/model.test.mjs';

// 4Q: onafhankelijke bronorakels en dezelfde leerlingroute via de runtime.
import '../bouwronde4q/tests/generatoren.test.mjs';
import '../integratie4q/integration.test.mjs';
import '../integratie4p/classificatie.test.mjs';

// Bronontwikkeling 4T. De leerlingroute gebruikt deze makers nog niet.
import '../bouwronde4t-a/tests/model.test.mjs';

// 4S bronpakket A. Zelfstandige makers, zonder registratie in de leerlingroute.
import '../bouwronde4s-a/tests/model.test.mjs';
import '../bouwronde4s-b/tests/model.test.mjs';

// Gerichte bronproef voor bouwronde 4U, pakket A.
import '../bouwronde4u-a/tests/model.test.mjs';

// Gerichte bronproef voor bouwronde 4U, pakket B.
import '../bouwronde4u-b/tests/model.test.mjs';

// Gerichte bronproef voor bouwronde 4V, pakket A.
import '../bouwronde4v-a/tests/model.test.mjs';

// Gerichte bronproef voor bouwronde 4V, pakket B.
import '../bouwronde4v-b/tests/model.test.mjs';

import '../integratie4s/integration.test.mjs';
import '../integratie4t/bronadapter.test.mjs';
import '../integratie4t/integration.test.mjs';

import '../integratie4u/integration.test.mjs';

import '../integratie4v/integration.test.mjs';

import '../bouwronde4x-a/kern.test.mjs';
import '../integratie4x/integration.test.mjs';

// 906: standaard lichte browserrooktest, volledige suites blijven handmatig.
import './browser-rooktest-config.test.mjs';

import '../bouwronde4z-a/model.test.mjs';
import '../bouwronde4z-b/model.test.mjs';
import '../integratie4z/integration.test.mjs';

import '../bouwronde5a-a/model.test.mjs';
import '../bouwronde5a-b/model.test.mjs';
import '../integratie5a/integration.test.mjs';

import '../bouwronde5b-a/model.test.mjs';
import '../bouwronde5b-b/model.test.mjs';
import '../integratie5b/integration.test.mjs';

import '../bouwronde5c-a/model.test.mjs';
import '../bouwronde5c-b/model.test.mjs';
import '../integratie5c/integration.test.mjs';

import '../integratie5d/integration.test.mjs';
import '../bouwronde5d-a/model.test.mjs';
import './kwaliteitsronde.test.mjs';
import './uitleganimaties.test.mjs';
