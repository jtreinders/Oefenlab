# Overdracht bouwronde 4D

Datum: 26 oktober 2026. Eigen branch: `rekenlab-bouwronde4d`.
Basis: actuele main `b13870e8aaf70ce49d56935455955116973d41ac`.

## Geraadpleegde afspraken

AGENTS.md volledig gelezen; vaardighedenmatrix en ontwerp 4C; 4A-verhoudingen, 4B-overlap en overdracht, eerdere 1B-/2C-overdrachten en bron-LEESMIJ; 4C-makercontract, onafhankelijke orakels en tests; bestaande centrale corrector, rationale kern en projectie. De cloud-runtime-skill is gebruikt voor netwerktoegang; de eerste fetch zonder netwerktoestemming faalde en fetch met de toegestane netwerkroute slaagde.

PR #246 is een open concept voor integratie van 4C op branch `codex/issue-230-procentintegratie`, gecontroleerde head `672059333ecd4e6b13cea0f681b83d552fd07f9c`. Deze branch is niet gewijzigd of overgenomen. 4D importeert geen 4C-bronbestanden en vereist geen merge van #246. De bronmap kan als geheel op dezelfde main of op main na die integratie worden getest. De productiecontracten blijven leidend; er is geen tweede engine.

## Geleverde bestanden

- Vijf `rk-v-*.mjs`: eigen metadata, vijf voorlopige tiers, inhoudelijke taakbouw, twee varianten en de relevante structuren.
- `gemeenschappelijk.mjs`: kleine exacte rekenhulpen en taakverpakking met concrete foutvoorstellen, drie hints en foutcategorieën.
- `index.mjs`: deterministische façade, strikte invoercontrole, centrale correctie en publieke projectie. Geen registratie in productie.
- `tests/orakel.mjs`: onafhankelijke exacte reconstructie uit zichtbare tekst, zonder imports.
- `tests/generatoren.test.mjs`: seedmatrix, foutpatronen, afleiders, notaties, componentcontrole, grenzen en regressie van bestaand primair bewijs.
- `voorbeelden.mjs`: reproduceert 110 docentvoorbeelden en de dekkingsmatrix. Alle hints en uitleg staan ook in de voorbeelden.
- Matrices, testverslag en uitvoerlogs: reviewbare dekking, overlap en afzonderlijk GO/NO-GO per ID.

## Vervolg

GO betreft zelfstandige conceptmakers; geen activeringsbesluit. Beoordeel voor integratie de leerlingtaal en beide varianten met leerlingen. Vereis bij beheersing beide handelingen en de relevante structuren; context en hogere bedragen vormen geen zelfstandig extra bewijs. De keuzevariant meet het herkennen van een correcte foutverbetering, geen zelfgeschreven redenering.

Bij een latere integratie: eigen versie-/cohortbesluit, historische fixtures, echte worker-/sessieroutes, hints en eerste antwoorden, opslag/herstel, G1/G2/G3, mobiele invoer en Rekenhuis-regressies. Verander uitkomstcontract 1.0 niet. Geen tweede credit voor .009–.013, breuken, verhoudingen of onderliggende rekenstappen. Voorlopige tiers zijn geen PO-/vmbo- of 1F/2F-certificering. Open didactische punten uit eerdere rondes blijven open.

Deze opdracht levert uitsluitend een concept-PR. Geen merge, nieuwe actieve vaardigheden, wijziging van de productiegeneratorversie, wijzigingen onder `site/` of handmatige publicatie.
