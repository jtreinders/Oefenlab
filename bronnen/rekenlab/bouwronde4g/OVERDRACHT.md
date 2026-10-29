# Rekenlab 4G — overdracht

Basis-main `8d059caeac7c1fd80e28b7d78efc2c528bfc412c`, 29 oktober 2026.
Eigen branch `codex/rekenlab-4g-meetvaardigheden`. Geen andere branch gewijzigd.
**Productie blijft 60 actieve vaardigheden en generator 2.8.0.** .001 en .010
blijven inactief. Alleen deze bronmap wijzigt.

## Inhoud en leesroute

- [Leerdoelenmatrix](leerdoelenmatrix.md): vijf tiers per vaardigheid; zelfstandig
  kunnen, voorkennis, denkhandeling, progressie, foutdiagnose en bewijsgrens.
- `rk-m-001.mjs`: grootheid en eenheid herkennen; eenheid kiezen onder expliciete
  kaarteis; bereik/resolutie; instrumentverzameling/tijdvoorwaarde; eigen meetplan.
  Alle noodzakelijke instrumentgegevens staan bij de opgave. Andere correcte
  eenheden en meerdere geschikte instrumenten worden eerlijk behandeld.
- `rk-m-010.mjs`: aflezen, afronden, totale foutgrens, foutbronnen combineren/
  resolutiebudget, verschilinterval/instrumentkeuze. T1–T3 zijn niet langer één
  taak op een andere schaal. T4/T5 behouden en begrenzen de goede 4E-handelingen.
- `index.mjs` en `gemeenschappelijk.mjs`: tiergebonden façade met bestaande RNG,
  exacte kern en centrale antwoordcontrole. Geen tweede adaptieve engine,
  sessieopslag, beloning of resultaatcontractexport. Alleen eigen primaire ID.
- [120 docentvoorbeelden](voorbeelden.md), ook JSON; `voorbeelden.mjs`
  reproduceert die voorbeelden en controleert ze met het onafhankelijke orakel.
- `tests/orakel.mjs`: eigen exacte BigInt-rekenkunde en criteria uit uitsluitend
  publieke data. `generatoren.test.mjs`: volledige matrix, alle opties, fout- en
  notatiealternatieven, reproduceerbaarheid, publieke grenzen en hercontrole #290.
- `tests/browser.cjs` met `fixture.html`: minimale bronpresentatie, geen productie-
  app. Echte Chromium/WebKit, 390/1280, alle cellen, hints, invoer, toetsenbord,
  overloop en eigen-planfase vóór de controleberekening.
- `broncontroles.py`, `regressie.py`, `bewaar-beelden.py`, `controleer-behoud.py`
  en `sluit-controles.py`: echte logs/exits, behoud van oude beelden/fixtures en
  controle dat alleen afgeronde groene ingangen als groen worden samengevat.
- [Hercontrole van eerdere tegenvoorbeelden](hercontrole-290.md), [kritische
  beoordeling](kritische-review.md) en [integratieplan](integratieplan.md).

AGENTS.md, ontwerpmatrix, actuele productie-registry, overdrachten 4E/4F,
PR #276/#288/#290 inclusief beschikbare discussies/reviews, bestaande makers,
centrale kern/controle, onafhankelijke orakels en regressie-ingangen zijn gelezen.
De drie PR's hadden bij deze inventarisatie geen aparte comments/reviews; de
inhoudelijke afwijzingen staan in #290 en de 4F-acceptatie. Open #277/#287 zijn
losstaande onderwerpen, zonder noodzakelijke voorganger of bronoverlap.

## Beoordeling per vaardigheid

**.001: verbeterd bronmateriaal, NO-GO voor volledige automatische activering.**
T1–T4 hebben de eerdere ambiguïteiten opgelost; T5 vraagt een eigen meetplan.
Een automatisch juist controlegeval bewijst die zelfstandige strategie niet.
Vrije alternatieve plannen vragen een docentbeslissing met criteria/provenance;
deze bron voert geen automatische tekstscore in. `primaryEvidenceEligible` en
`automaticMasteryAllowed` blijven daarom bij T5 false. De openbare eerste fase
lekt het voorgedane controlegeval niet. Geen administratieve afsluiting van #290.

**.010: voorlopig GO als vijf-tierbronkandidaat; geen productie-GO.** De exacte
antwoorden en de tierprogressie zijn opnieuw onderzocht. Het gevraagde oordeel
van een onafhankelijke didactische beoordelaar staat nog open. De uitvoerende
agent heeft wel een tweede kritische lezing en onafhankelijke oraclecontroles
uitgevoerd; dat wordt niet als review door een andere persoon/agent gepresenteerd.
Zonder die review blijft de PR concept en wordt niet gemergd.

## Technische bewijzen

Ruwe uitvoer en echte exits/tijden staan in [resultaten](resultaten/).
`eindstatus.json` wordt uitsluitend geschreven wanneer alle technische ingangen
werkelijk slagen. Aanvankelijke mislukte pogingen blijven als diagnoses bewaard.
Een overgeslagen draft-CI is nooit bewijs van groene CI.

De nieuwe matrix bevat 60 tier/vorm/dimensiecellen × 625 seeds = **37.500
opgave-uitvoeringen**, **73.125 onafhankelijke optieoordelen** en **13.125 extra
controles op equivalente rationale invoer**. Daarnaast zijn **23.682**
correcte komma-/puntnotaties onafhankelijk exact opgebouwd en gecontroleerd. Dat zijn verschillende tellingen,
geen 123.750 unieke opgaven. De log vermeldt unieke zichtbare prompts én unieke
canonieke inhoud afzonderlijk. Instrumentletters/volgorde tellen niet als nieuwe
inhoud.

| Vaardigheid | Uitvoeringen | Unieke publieke prompts | Unieke canonieke inhoud |
|---|---:|---:|---:|
| rk.m.001 | 18.750 | 10.170 | 9.063 |
| rk.m.010 | 18.750 | 15.561 | 13.776 |

 De 120 docentvoorbeelden zijn allemaal verschillende eerste-fasevragen en
vertegenwoordigen 114 canonieke inhoudssleutels, zestig voorbeelden
per vaardigheid, met twee voorbeelden per cel en hun werkelijk gebruikte seeds.

Historie: **2.167.500 volledige vraagmodellen en 291 hervatte sessies**, versies
1.0.0 t/m 2.8.0. De 2.8.0-herkomst wordt apart uit de oorspronkelijke Git-commit
gereconstrueerd. Geen oude fixture is opnieuw vastgelegd. De gezamenlijke
Rekenlab-/Rekenhuis-modelingang omvat 398 tests; de bestaande bron-/acceptatie-
combinatie 413. Beide volledig geslaagd, zonder skips.

Bestaande algemene, taal-, decimale, meet-, historie-, opslag-/toetsenbord-,
notatie- en mobiele browseringangen en zes volledige Rekenhuis-ingangen worden
uitgevoerd. De algemene, taal- en mobiele workflowingangen moeten elk binnen 600 seconden
eindigen; de mobiele keten inclusief alle kinderen. Exacte uitkomsten staan in de afsluitende resultaten;
een ontbrekende of rode ingang houdt de vrijgave tegen.

De nieuwe bronproef omvat 240 gevallen en 24 open-planroutes, beide engines op
390/1280. Dat vervangt de productieproeven niet en claimt geen geïntegreerde
nieuwe sessies. Opgeslagen productievragen, G1/G2/G3, eerste antwoord, resultaat-
contract 1.0 en beloningen worden via de bestaande volledige proeven gecontroleerd.

## Omgeving en diagnoses

Node 24.19.0, Playwright 1.62.1, Chromium 129 uit de bestaande workflowcache en
WebKit 26.5/v2336. De eerste nieuwe bronbrowserproef gebruikte Chromium via
`/usr/bin/chromium`; de herhaling gebruikt dezelfde 129 als de regressieketen.
De systeem-Playwright had aanvankelijk geen WebKit-engine. De engine is lokaal
geïnstalleerd; ontbrekende Debian-bibliotheken zijn alleen in de lokale
browserbundle uitgepakt. Geen systeempakket, workflow, hosting of secret gewijzigd.
`PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1` slaat pakketindexvalidatie over;
het vervangt geen engine: de echte WebKit is gestart en draait alle assertions.

De eerste drie getroffen oude browseringangen zijn volledig herhaald. De
taalproef eindigde onder parallelle belasting functioneel groen in 645,54 s,
buiten de bestaande 600 s. Dat telt niet als groen tijdsbewijs; de afzonderlijke
herhaling met Chromium 154 zonder andere zware suite slaagt in **286,84 s**. Eén
nieuwe bronbrowserproef draaide tijdens een bronwijziging: de Node-orakelimport
stond nog op de oude taaktekst en brak af. Die run is apart bewaard en telt niet
als groen; de volledige proef wordt op de stabiele bron opnieuw uitgevoerd.
De eerste ontwikkelproeven misten het centrale `rules`-veld of hadden een te
korte eindhint. Beide zijn opgelost en de volledige matrix is herhaald. Een
orakel-regex voor eenheid `mg` las aanvankelijk alleen `m`; een woordgrens sluit
nu die parserfout. Geen productieantwoord of historische fixture is aangepast.

Browserproeven schrijven screenshots op historische overdrachtspaden. Nieuwe
bytes worden buiten de repository bewaard onder `/tmp/rekenlab-4g-browserbeelden`;
het hashmanifest blijft bij deze overdracht. De oorspronkelijke Git-bytes worden
hersteld, waarna de behoudscontrole alle bestaande bestanden vergelijkt.
Geen fysieke telefoon, echte Safari-app, schermlezer, leerlingproef, externe
docentacceptatie of formele niveauvalidatie geclaimd.

## Vervolg

Zie integratieplan voor de ontbrekende docentroute van .001 en de afzonderlijke
review/integratie van .010. Geen versie gekozen, vaardigheid geactiveerd,
Rekenhuis-economie veranderd, PR gemergd of handmatige publicatie uitgevoerd.

## Definitieve lokale uitkomsten

| Controle | Volledig resultaat |
|---|---|
| Nieuwe bronmatrix | 6/6, 37.500 uitvoeringen; 73.125 optieoordelen, 13.125 breuknotaties en 23.682 komma-/puntnotaties; geen skips |
| Nieuwe bronbrowser | 240 gevallen / 24 open-planroutes; Chromium/WebKit, 390 en 1280 px |
| Bestaande Rekenlab-/Rekenhuis-modellen | 398/398; G1/G2/G3, eerste antwoord, primaire credit, export en beloningen |
| Bestaande bronnen 4A–4E en tweede 4F-acceptatie | 413/413; historische makers en afwijzingsbewijzen blijven intact |
| Alle historische modellen/saves | 2.167.500 exact / 291 hervat; 1.0.0 t/m 2.8.0; aparte 2.8.0-herkomstcontrole |
| Bestaande meetbrowser | 900 gevallen / 16 volledige reeksen; beide engines, vijf breedtes, Rekenhuis-ontvangst en ontdubbeling |
| Historische browser | 120 gevallen / 24 volledige reeksen; beide engines, vijf breedtes |
| Opslag/toetsenbord en notaties | 48 scenario's; 32 notatiescenario's plus exacte niet-eindige tijdsbreuken |
| Algemene browser | 407 combinaties + 60 aanvullende gevallen; 498,26 s, binnen 600 s |
| Decimalen | 704 gevallen / 16 volledige reeksen |
| Taal/antwoordvormen incl. volledige 4A-kindproef | 80 + 320 gevallen; afzonderlijk **286,84 s**, binnen 600 s |
| Volledige mobiele ingang incl. alle kinderen | **456,07 s**, binnen de bestaande 600 s; geen ingekorte matrix |
| Alle zes Rekenhuis-browseringangen | Allemaal exit 0; dubbele ontvangers, eerste antwoorden, bonussen, oude saves, opslagfouten en ontdubbeling |
| Bronbouw / browserbouw / repository | 57 bestanden / 75 modules / geen fouten; twee bestaande aandachtspunten buiten scope |
| Behoud | Alle bestaande getrackte bestanden bytegelijk; 681 afzonderlijke app-/Rekenhuis-/fixturehashes; geen activering |

De voorlaatste afsluiting ontdekte drie bekende 5C-screenshots buiten de eerste
conservatieve padlijst. Hun herkomst is gecontroleerd in
`bronnen/rekenhuis/tests/browser-phase5c.cjs:28`; alleen dat screenshotpad is
bijgevoegd. In totaal zijn 116 testbeelden buiten de repository bewaard en de
historische bytes hersteld. Er is geen onverwachte bronwijziging toegestaan.

De afsluiter vergelijkt bovendien de SHA-256 van alle negen nieuwe JS-/HTML-
bronnen met zowel de volledige modelcontrole als de bronbrowserproef. Een
bronwijziging tijdens een run of na een controle blokkeert de groene eindstatus.
De vroege samenvatting zonder deze bewaking blijft als diagnose bewaard; alleen
`eindstatus.json` met passende actuele bronhashes telt als definitief bewijs.
Ruwe diagnose-uitvoer is ongewijzigd bewaard, inclusief spaties uit de testrunner;
de eigen bron- en documentatiediff heeft geen witruimtefouten.

De onafhankelijke didactische review is nog niet afgerond. Alle technische
uitkomsten hierboven zijn lokale bewijzen, geen CI- of menselijke acceptatie.
Daarom blijft de zelfstandige PR concept; geen merge of productie-integratie.
