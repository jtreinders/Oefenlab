# Rekenlab 4Q · Verbinden van gegevens, diagrammen en gemiddelde

Bronkandidaten voor de module **Verbanden**. De makers, presentatie en tests staan
in dit werkpakket. De huidige productieversie op de bronbasis is 2.12.0 met
76 vaardigheden. [4O (#628)](https://github.com/jtreinders/Oefenlab/pull/628) werkt
afzonderlijk aan de centrale bestanden en kandidaatversie 2.13.0.

## Overlap met de huidige vaardigheden

De oorspronkelijke [vaardighedenbank](../../../overdracht/rekenlab-vaardighedenbank-ontwerp/vaardigheden.json)
beschrijft de doelen. In de actuele [dekkingsmatrix](../inventarisatie/dekking.json)
en [backlog](../inventarisatie/backlog.json) staan alle vier als ontbrekend.
De [koppeltabel van de bestaande vaardigheden](../../../overdracht/rekenlab-fase38/bestaande-twintig.md),
de [generatorfamilies](../../../overdracht/rekenlab-vaardighedenbank-ontwerp/families.md)
en de [G2-overdracht](../g2-kalibratie.md) maken de volgende aansluiting zichtbaar.

| Ontwerpdoel | Bestaande deelhandeling | Zelfstandig getoetst in 4Q |
| --- | --- | --- |
| rk.b.003 | `c.read` leest gegeven rijen af. `c.fill` vult een waarde aan vanuit een lineair patroon. `c.formula` maakt tabelwaarden vanuit een formule. | Ruwe gegevens turven, groeperen, tellen en totalen controleren. Een foutieve tabel herstellen door opnieuw te tellen. |
| rk.b.020 | `c.read` en `c.interpret` zoeken een waarde bij een kenmerk, respectievelijk in een tabel en in een lijngrafiek. Vermenigvuldigen is elders aanwezig. | Een vaste waarde per pictogram toepassen, inclusief expliciet gedefinieerde halve symbolen. Aantallen vergelijken bij verschillende legenda’s. |
| rk.b.021 | `c.graph` kiest schalen en plaatst punten en een lijn. `c.interpret` leest en vergelijkt in een lijngrafiek. | Categorie en hoogte verbinden. Een geschikte schaal kiezen, nulbasis en labels beoordelen en te tekenen staven per categorie instellen. |
| rk.b.026 | `c.read` haalt gegevens uit een tabel. Optellen en delen worden onder Getallen geoefend. | Gemiddelden berekenen en duiden, ook bij ontbrekende waarden, frequenties, uitschieters en groepen van verschillende grootte. |

## Broncontract

- `index.mjs` exporteert de vier definities, de dekkingsregels en de maker met
  dezelfde aanroepvorm als de makers voor 4N. `statisticsExample(id, tier, variant, seed)`
  gebruikt een directe bronseed. De productieaanroep gebruikt de bestaande
  gemengde seed. De betekenis van een productie-seed moet per versie vastliggen.
- Elke opgave biedt drie hints en een uitwerking. `data.visuals` en `data.fields`
  beschrijven de leerlingweergave. Het antwoordmodel, de uitwerking,
  de hints en de inhoudssleutel horen bij de interne opgave.
- `mountStatistics(visual, inputs, data, options)` toont tabellen, te turven
  lijsten, markeerbare pictogrammen en staafdiagrammen in de bestaande Rekenlabstijl.
  Geef `questionId`, de bewaarde conceptinvoer `saved`, `onDraft` en de HTML-ID's
  `formId` en `instructionId` mee. Met `formId` doen invoervelden in de tabel
  mee met het centrale antwoordformulier, ook als de tabel erbuiten staat.
- Gebruik `answer()` om de samengestelde invoer aan de bestaande corrector
  door te geven. Roep `showFeedback(result.components)` aan voor de bijbehorende
  invoervelden. `reset()` leegt de invoer, markeringen en interactieve staven.
  De host bewaart het concept per opgave. De bronfixture gebruikt daarvoor
  afgeschermde lokale opslag.
- De staafeditor maakt een expliciete keuze voor 0 zichtbaar. Een leeg of
  ongeldig veld laat die staaf leeg. Aanraken of klikken past de staaf aan
  op de dichtstbijzijnde roosterlijn, ook bij een afwijkende schaal. Het invoerveld biedt exacte invoer en
  bediening met de pijltjestoetsen. De tekstweergave beschrijft het rooster
  en de posities van de staven.
- De data-as gebruikt een lineaire transformatie van `min` en `max`. De
  aangeleverde labels staan elk op één gelijke roosterafstand. De opgaven
  over schaallabels veranderen bewust het label op één positie. De beelddiagrammen
  gebruiken halve eenheden als gehele telling en tonen precies de helft van hetzelfde symbool.
  Gemiddelden gebruiken de bestaande rationale rekenkern.

## Acceptatiematrix en bewijsgrenzen

De [acceptatiematrix](acceptatiematrix.md) beschrijft alle 40 combinaties.
Het [integratieplan](integratie.md) beschrijft het bewijsbeleid, de aansluiting
op de meest actuele Rekenlabversie en wat op de integratiekandidaat wordt getest.

## Bronproeven

```sh
node --test bronnen/rekenlab/bouwronde4q/tests/generatoren.test.mjs
node bronnen/rekenlab/bouwronde4q/tests/browser.cjs
sh bronnen/rekenlab/tests/snel.sh
python3 bronnen/rekenlab/bouwronde1a/bouw.py --check
python3 bronnen/rekenlab/bouw-browser.py --check
python3 tools/controleer.py
```

De browserproef gebruikt Playwright en Chromium. Met `REKENLAB_BROWSER`
kan een geïnstalleerde Chromium worden gekozen. De proef laadt de bronmodules in
een lokale browserfixture met de bestaande CSS. De 4Q-orakels rekenen vanuit
leerlingdata en toetsen met de bestaande corrector. Met acht vaste seeds per
combinatie zie je 320 reproduceerbare opgaven; de tests controleren ook
onvolledigheid, ongeldige invoer en ontbrekend bewijs.
