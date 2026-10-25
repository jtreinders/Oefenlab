# Overdracht bouwronde 4B — drie zelfstandige generators

Datum: 25 oktober 2026. Branch: `codex/rekenlab-bouwronde4b-generatoren`.
Basis: actuele GitHub-main `cf158da643f9fe5eb64806d8d5d822c5049cf8ff`.
AGENTS.md volledig gelezen, inclusief eigen branch, draft, tests en mergebeleid.

## Bronnen en samenloop

Ontwerp-PR #187 is op GitHub gelezen op head
`138b02389bee8be2755b6e9d5cb38b61bdd671e3`, inclusief het volledige document
`overdracht/rekenlab-bouwronde4b-overlap-en-ontwerp.md`. Die branch is niet
geïmporteerd of vereist. De 4A-makers, orakels, dekkingsmatrix, LEESMIJ en
ontwerp-/integratieoverdrachten zijn vanaf actuele main gelezen, evenals de
huidige `b.quantity`, centrale corrector, rationale kern en G1/G2/G3-code.

Bij start waren #188, #187, #183, #181, #180 en #162 open. #187 is de inhoudelijke
ontwerpbron; #181 raakt Rekenhuis/leerlingproductie, maar deze makerbranch heeft
er geen codeafhankelijkheid van. Bij de eindcontrole was ook #189 (Discriminant) open; dit raakt deze map niet. Andere open onderwerpen raken deze map niet.
Geen voorganger hoeft te worden gemergd om deze zelfstandige makers te reviewen.

## Bestanden

- `rk-v-005.mjs`: beoordelen en verklaren; vaste verhouding, startkosten en een
  afwijkend paar op vijf voorlopige tiers.
- `rk-v-007.mjs`: geheel terugrekenen en geheel plus complement bepalen. Het
  bekende deel is nooit het gezochte geheel. Eenheids- en niet-eenheidsbreuken,
  gehele aantallen, geld en maten; hogere tiers bevatten exacte rationale maten.
- `rk-v-008.mjs`: eind én getekende verandering, factor uit begin/eind,
  groter/kleiner verklaren, optelredenering beoordelen; steeds expliciete
  begin/eindtransformatie, zowel factor onder als boven 1.
- `gemeenschappelijk.mjs` en `index.mjs`: kleine makerhulpen en gezamenlijke
  interface met parametercontrole, centrale scoring en afgeschermde publieke
  gegevens. De bestaande RNG en rationale kern blijven leidend.
- `tests/orakel.mjs` en `tests/generatoren.test.mjs`: onafhankelijke BigInt-
  berekeningen uit uitsluitend zichtbare opgaven en controles op alle structuren,
  foutpatronen, afleiders, contextwissels, bereikbaarheid en overlapgrenzen.
- `voorbeelden.mjs` genereert de 100 docentvoorbeelden en dekkingsmatrix.
  `overlapmatrix.md`, `testverslag.md` en de uitvoerlogs maken review mogelijk.

Er is geen nieuwe rk.v.006-maker. De interface registreert uitsluitend de
bestaande mapping `rk.v.006 -> b.quantity` als documentair gegeven.

## Advies voor latere integratie

**.005 en .007: GO voor een afzonderlijke integratie-PR. .008: VOORWAARDELIJK GO,
eerst expliciete didactische beoordeling.** Zie de overlapmatrix voor de
rekenkundige overlap en de concrete voorwaarden. Geen breed onderwijseffect of
leerjaarniveau bewezen. Geen vaardigheid is in deze ronde geactiveerd.

Een integratie moet de huidige main opnieuw controleren en de bestaande
bronbouw/workerroute gebruiken. Ontwerp publieke antwoordvelden voor de twee
waarden van .007-aanvullen en .008-eind. Houd hints en antwoorden intern totdat
ze bewust opgevraagd worden. De ontwerpversie 0.1.0 is geen productiesessie.

Registreer uitsluitend eigen primaire bewijscredit. Voorkennis blijft taakgericht
beschrijvend; een fout bewijst geen algemeen tekort aan breuken of tafels. Laat
G2 verschillende relevante inhoud en conceptuele handelingen eisen. Eis bij .005 ook alle drie relaties (wel evenredig, startkosten, afwijkend paar) en beide handelingen; alleen twee nee-antwoorden dekken de vaardigheid niet. Vooral bij
.008 mogen de rekenvarianten eind/factor niet samen genoeg zijn: vergelijk- en
foutredeneringen moeten werkelijk meetellen. Context of tier telt niet als extra
structuur. Behoud G1-ondersteuning en G3 met nieuwe zelfstandige herhaling.

Behoud alleen zelfstandig juiste eerste antwoorden als beheersingsbewijs;
registreer hints en verbeterpogingen volgens de bestaande sessie-engine. Maak
geen extra engine. Test later de nieuwe IDs in echte sessies, herstel, hulp,
mobiele invoer en Rekenhuis-ontvangst. Historische versies, cohorten en saves
blijven reproduceerbaar. Besluit over een nieuwe productieversie pas in die
integratieronde; het resultaatcontract blijft 1.0.

Deze ronde wijzigt `site/`, 40 actieve vaardigheden, 2.4.0, historische opgaven,
opslag, Rekenhuis, resultaatcontract en workflows niet. Geen merge, activering,
handmatige of automatische publicatie vanuit deze opdracht.
