# Rekenlab — bouwronde 2: ontwerpgeneratoren optellen en aftrekken (rk.g.007–rk.g.009)

Werkkaart: **Ter controle — ontwerp, niet geactiveerd.** Branch `feature/rekenlab-optellen-aftrekken-claude`, basis main `2fdbe4b`
(inclusief PR #65). Er stond bij de start geen Codex-branch voor Rekenlab op GitHub; deze levering raakt alleen nieuwe bestanden.

## 1. Wat er is en wat niet

| Wel | Niet |
|---|---|
| Drie generatoren in `bronnen/rekenlab/optellen-aftrekken/` (komt niet online) | Geen wijziging in `site/`, dus ook niet in `adaptive.mjs`, `session.mjs`, `review.mjs`, `app.mjs`, `skills.mjs`, `check.mjs` |
| Vijf tiers en 5–6 varianten per vaardigheid; uitvoer in de vorm van `generate()` | Geen wijziging aan de 20 productievaardigheden of de 5 getalbegripgeneratoren (PR #65) |
| Antwoordtypen `number` en `choice`; resultaatcontract ongewijzigd | Geen nieuwe corrector, geen nieuw antwoordtype, geen Rekenhuis-code |
| Foutpatronen die de bestaande `check()` herkent | Geen nieuwe routering: voorvaardigheden blijven voorlopige metadata |

| Bestand | Inhoud |
|---|---|
| `index.mjs` | `generate({skillId, tier, seed, variant})`, `explain(q)`, `skills`, `foutpatronen` |
| `gemeenschappelijk.mjs` | seedspreiding (gelijk aan versie 2), weergave, kolomrekenen en foutprocedures, opgavevorm |
| `rk-g-007-feiten.mjs`, `rk-g-008-optellen.mjs`, `rk-g-009-aftrekken.mjs` | Eén module per vaardigheid: `meta` (tiers, varianten, beheersingsvariatie), `make`, `explain`, `foutpatronen` |
| `tests/optellen-aftrekken.test.mjs`, `tests/orakel.mjs` | Tests en onafhankelijk rekenorakel |

De module is bewust **zelfstandig**: hij importeert niets uit `bronnen/rekenlab/getalbegrip/`, zodat de integratie daarvan door Codex
deze generatoren niet kan breken. Alleen `random()` en de rationale vergelijking komen uit de bestaande kern (alleen lezen).

## 2. Tiers per vaardigheid

De moeilijkheid komt uit **getalstructuur en benodigd inzicht**, niet alleen uit grotere getallen. Elke opgave legt drie soorten
moeilijkheid apart vast in `features.difficulty`: rekenkundig (cijfers, aantal overschrijdingen/leningen, nullen), conceptueel
(structuur, plaats van de onbekende) en contextueel (0 = kaal, 1 = context).

### rk.g.007 Optel- en aftrekfeiten onderhouden (tot 20)

| Tier | Inhoud | Voorbeelden |
|---|---|---|
| 1 | Splitsingen tot 10; alleen optellen of splitsen; onbekende achteraan; aanvullen tot 10 | `4 + 3 = …`, `Splits 8: 8 is 3 en …`, `7 + … = 10` |
| 2 | Feiten tot 10 met optellen én aftrekken; onbekende ook vooraan; soms 0 | `9 − … = 4`, `… + 4 = 10`, `10 − … = 6` |
| 3 | Tot 20 zonder tientaloverschrijding; aanvullen tot 20 | `12 + 5`, `17 − 4`, `… − 3 = 14`, `13 + … = 20` |
| 4 | Tot 20 mét overschrijding; rekenen via het tiental | `8 + 5`, `13 − 5`, `8 + 5 = 8 + 2 + …` |
| 5 | Gemengd: overschrijding met de onbekende vooraan, inverse in twee richtingen, drie delen, compenseren | `… − 8 = 7`, `Je weet: 15 − 8 = 7. Hoeveel is 7 + 8?`, `6 + 9 = 6 + 10 − …` |

**Geen automatiseringsclaim.** Een goed antwoord bewijst niet dat de leerling het feit uit het hoofd kent. Elke opgave heeft
`features.automatization: 'not-measured'`; er wordt geen reactietijd gemeten of geregistreerd.

### rk.g.008 Optellen van gehele getallen

| Tier | Inhoud | Voorbeeld |
|---|---|---|
| 1 | Zonder overschrijding: onder 100, of grote ronde getallen | `23 + 14`, `3000 + 4000` |
| 2 | Precies één tientaloverschrijding, uitkomst onder 100 | `47 + 28`, `46 + 7` |
| 3 | Drie cijfers met honderdtaloverschrijding, ook dubbel | `268 + 157` |
| 4 | Vier cijfers, minstens twee overschrijdingen, ook doorschuiven over een 9 | `1786 + 2958` |
| 5 | Drie termen: handige volgorde, of een kolom met 20 of meer | `3975 + 2086 + 125` |

Tier 1 bevat bewust grote ronde getallen: die zijn groter maar eenvoudiger dan `47 + 28`.

### rk.g.009 Aftrekken van gehele getallen

| Tier | Inhoud | Voorbeeld |
|---|---|---|
| 1 | Zonder lenen, onder 100, of grote ronde getallen | `48 − 23`, `700 − 300` |
| 2 | Over het tiental, ook vanaf een tiental | `52 − 28`, `60 − 27` |
| 3 | Drie cijfers over het honderdtal, ook met een nul in het eerste getal | `403 − 176`, `532 − 278` |
| 4 | Vier cijfers, minstens twee grenzen, ook meerdere nullen | `2004 − 768`, `3000 − 1452` |
| 5 | Vijf cijfers vlak boven een rond getal, of een klein verschil (aanvullen handig) | `10 002 − 7856`, `8003 − 7986` |

Alle uitkomsten zijn positief of nul (getest). Negatieve getallen horen bij rk.g.045.

## 3. Alle opgavevarianten

| Vaardigheid | Variant | Wat de leerling doet | Antwoord |
|---|---|---|---|
| rk.g.007 | `feit` | som of verschil uitrekenen | number |
| | `splitsen` | ontbrekend deel van een splitsing (tier 5: drie delen) | number |
| | `ontbrekend-plus` | ontbrekende term bij optellen, op beide plaatsen | number |
| | `ontbrekend-min` | ontbrekend getal bij aftrekken: wat er af gaat, of het begingetal | number |
| | `inverse` | een gegeven feit gebruiken voor de omgekeerde som | number |
| | `tiental` | aanvullen tot 10/20, splitsen via het tiental, compenseren met 9 en 8 | number |
| rk.g.008 | `kaal` | optelling uitrekenen | number |
| | `ontbrekend` | ontbrekende term (begin, eind of midden bij drie termen) | number |
| | `handig` | rijgen, compenseren of handige volgorde: het getal op de puntjes | number |
| | `tussenstap` | welke stap van een uitwerking is fout, of kloppen ze allemaal | choice |
| | `context` | dezelfde optelling in een korte, realistische situatie | number |
| rk.g.009 | `kaal` | aftrekking uitrekenen | number |
| | `ontbrekend` | het afgetrokken getal of het begingetal | number |
| | `aanvullen` | verschil via sprongen; tier 1–2 alle sprongen gegeven, tier 3 één, tier 4–5 zelf | number |
| | `handig` | rijgen, compenseren, gelijk verschil (`2004 − 768 = 1999 − …`), aftrekken vanaf een rond getal | number |
| | `tussenstap` | foute stap herkennen, ook een **strategische** fout (compenseren in de verkeerde richting) | choice |
| | `context` | wat er overblijft, of hoeveel meer | number |

Aftrekken gebruikt dus niet alleen de leenprocedure: aanvullen, rijgen, compenseren en gelijk verschil komen als gelijkwaardige routes voor.

**Contexten** zijn transparant: de bewerking is duidelijk ("erbij", "samen", "nog over", "hoeveel meer"). Zelf de bewerking kiezen
is rk.g.020. Grootheden passen bij de grootte van de getallen (bus onder 100, boeken en loten onder 1000, bezoekers of inwoners
daarboven). Namen en situaties zijn verzonnen.

## 4. Foutdiagnose en feedback

Elk foutpatroon wordt **berekend uit de opgave zelf** met een expliciete foutprocedure. Het orakel rekent ieder patroon met een
eigen implementatie na. Een patroon is een mogelijke diagnose bij één antwoord, geen bewezen kennistekort.

| Code | Procedure (voorbeeld) | Feedback (kern) |
|---|---|---|
| `counting-off-by-one` | uitkomst ± 1 (`8 + 5 → 12`) | begin te tellen ná het begingetal |
| `ten-forgotten` | tiental vergeten (`8 + 5 → 3`) | de uitkomst is groter dan 10 |
| `carry-forgotten` | elke kolom los, onthouden weg (`47 + 28 → 65`) | bij 10 of meer gaat 1 naar links |
| `one-carry-forgotten` | één keer onthouden vergeten | controleer elke kolom met 10 of meer |
| `column-sums-written` | kolomsommen naast elkaar (`47 + 28 → 615`) | schrijf alleen de eenheden, onthoud het tiental |
| `place-value-misaligned` | links uitgelijnd (`46 + 7 → 116`) | eenheden onder eenheden |
| `place-value-mixing` | 20 als 2 (`47 + 20 = 49`, in tussenstappen) | 20 is twee tientallen |
| `smaller-from-larger` | per kolom klein van groot (`52 − 28 → 36`) | het onderste cijfer gaat van het bovenste af |
| `borrow-not-reduced` | geleend, buurcijfer niet verlaagd (`52 − 28 → 34`) | maak het buurcijfer 1 kleiner |
| `zero-skipped` | nul niet tot 9 gemaakt, daardoor twee keer geleend (`403 − 176 → 137`) | een nul wordt bij lenen een 9 |
| `difference-as-sum` | opgeteld i.p.v. verschil | gevraagd is het verschil |
| `operation-swap` / `wrong-inverse` | verkeerde omgekeerde bewerking (`… − 6 = 7 → 1`) | controleer door in te vullen |
| `wrong-part` | het andere deel gegeven | welk deel blijft over? |
| `part-for-whole`, `one-part-forgotten` | splitsing in drie delen | zoek het ontbrekende deel |
| `decade-confusion` | `13 + … = 20 → 17` | kijk naar het hele getal |
| `whole-number-not-split`, `first-part-repeated` | via het tiental | splits: één stuk tot 10, dan de rest |
| `part-already-used`, `full-sum`, `full-difference`, `full-result`, `rounded-number` | handig rekenen | alleen het getal op de puntjes |
| `shift-direction` | gelijk verschil de verkeerde kant op | beide getallen evenveel kleiner |
| `first-jump-only`, `last-jump-only` | aanvullen | het verschil is alle sprongen samen |
| `compensation-direction` | in tussenstappen: te veel afgehaald en nog eens afgetrokken | wie te veel afhaalt, doet het verschil erbij |
| `error-not-noticed` | "alle stappen kloppen" terwijl er een fout in zit | reken elke stap na |
| `notation-thousands-point` | `2.146` | typ zonder punt of spatie |

Bij `tussenstap` volgen de stappen na een fout correct op de foute uitkomst. Er is dus precies één foute stap (getest).
De soort fout staat in `answer.uitleg.fout` en gaat niet naar het scherm.

## 5. Hints en uitleg

- **Drie oplopende hints** per opgave: aanpak → waar je moet kijken → bijna-uitwerking. Hints noemen het antwoord nooit (getest).
  `hint` = eerste hint, zoals nu in de app.
- **Uitleg na beantwoording** via `explain(q)`: kolomsgewijs met onthouden, of de gebruikte strategie met controle via de omgekeerde som.
  Bij aftrekken laat de uitleg ook de aanvulroute zien. Bij tussenstappen noemt de uitleg de foute stap en de juiste uitkomst.
- **Geen verborgen antwoorden in leerlinggegevens.** `data` en `numberRange` bevatten alleen getallen die ook in de
  opgave staan; `contentKey` is gehasht. Verborgen waarden voor de uitleg staan in `answer.uitleg`; `publicQuestion()` verwijdert `answer` al. Kenmerken
  verraden bij tussenstappen niet óf er een fout is (getest).

## 6. Testresultaten (daadwerkelijk uitgevoerd)

```sh
node --test bronnen/rekenlab/optellen-aftrekken/tests/optellen-aftrekken.test.mjs          # 300 seeds, ±1 s
OPTAF_N=3000 node --test bronnen/rekenlab/optellen-aftrekken/tests/optellen-aftrekken.test.mjs  # ±20 s
```

Run met `OPTAF_N=3000`: **9 van 9 tests geslaagd**.

| Controle | Aantal |
|---|---|
| Gegenereerde opgaven (3 vaardigheden × 5 tiers × 17 varianten × 3000 seeds) | 255.000 |
| Orakelantwoord = antwoordmodel én `check()` keurt goed | 255.000 |
| Foute antwoorden fout gerekend (antwoord + 1, elke foute optie, "onzin") | 519.575 + 255.000 |
| Foutpatronen: uit de opgave afgeleid, fout gerekend en eenduidig herkend | 669.025 |
| Lekcontroles op leerlinggegevens | 255.000 |
| Structuurcontroles per tier (bereik, overschrijdingen, lenen, nullen, positie onbekende) | 60.000 |
| Tussenstapopgaven (0 of 1 foute stap, alle fouttypen komen voor, 10–45 % zonder fout) | 6.000 |
| Inhoudssleutel = getalfamilie (één sleutel per familie en omgekeerd, over vier varianten) | 7.600 |
| Vertaling naar fase-38-kernstructuren (toegestane waarden, consistent met overschrijdingen/lenen) | 8.500 |
| Regressie: 20 productievaardigheden (met het bestaande `oracle-v2`) en 5 getalbegripgeneratoren | 6.200 |

Ook gedraaid, zonder fouten: `bronnen/rekenlab/tests/model.test.mjs` 70/70, `getalbegrip.test.mjs` 8/8, `tools/controleer.py`,
`tools/browsertest.py` (alleen de twee bekende Schakelingenlab-meldingen uit AGENTS.md §10). Geen bestaande test is aangepast.

Het orakel vond tijdens de ontwikkeling twee echte fouten, die zijn opgelost: een foute derde stap die werd overschreven, en
verborgen uitkomsten in `data`/`contentKey` bij rk.g.007.

**Inhoudssleutel.** `contentKey` is de getalfamilie: `8 + 5`, `5 + 8`, `13 − … = 5` en `… − 5 = 8` tellen als één inhoud. Zo kan een
leerling geen beheersing halen door hetzelfde feit in vier vormen te zien. De sleutel is gehasht (`rk.g.007:fam-…`), want de familie
bevat het antwoord en kenmerken gaan naar het scherm. Gevolg: tier 1 van rk.g.007 heeft maar ongeveer 25 verschillende inhouden, en aanvullen
tot 10 maar 5. De testgrens is daarom ≥ 12 inhouden per tier (bestaand beleid: ≥ 4).

## 7. Vergelijking met de centrale vaardighedenbank

| Record | Bank | Deze uitwerking |
|---|---|---|
| rk.g.007 | "Splitsingen en inverse relaties tot 20; snelheid vereist apart bewijs"; taaktypen getalsplitsing en ontbrekend optel- of aftrekgetal; `number`; familie gf.g.03 (aanvullen, verschil, inverse); profiel `basis` | Beide taaktypen, plus feiten, inverse en tientalstrategieën; alleen `number`; snelheid expliciet niet gemeten |
| rk.g.008 | "Sommen met overdracht en passende strategie; schriftelijke aanpak is variant"; kale optelling en passende uitwerking herkennen; `number`, `choice`; gf.g.04 (splitsen, compenseren, kolomsgewijs); profiel `po5` | Kaal, ontbrekend, rijgen/compenseren, uitwerking beoordelen (`choice`), context |
| rk.g.009 | "Verschil en aanvulling, ook over plaatswaardegrenzen"; kaal verschil en aanvulvraag; `number`, `choice`; gf.g.04 | Kaal, ontbrekend, aanvullen, vier strategieën, uitwerking beoordelen, context |

### Vergelijking met het fase-38-voorstel van Codex (branch `docs/rekenlab-fase38-validatie`, nog niet gemerged)

Tijdens dit werk verscheen een specificatie voor bouwronde 1 met eigen tiers en kernstructuren voor rk.g.007–009. Ik heb die branch
niet gewijzigd. Deze generatoren volgen de opdracht van JT; de verschillen staan hieronder, zodat JT kan beslissen.

| Punt | Fase 38 | Deze generatoren | Gevolg |
|---|---|---|---|
| Varianten | twee per vaardigheid (bijv. `direct-fact`, `missing-number`) | 5–6 per vaardigheid, zoals JT vroeg | Strategievarianten zijn varianten van dezelfde ID, geen eigen beheersing; dat sluit aan |
| Kernstructuren (`coverageKey`) | vaste lijsten, bijv. `no-carry`, `one-carry`, `chain-carry`, `missing-addend` | eigen, fijnere structuren | Extra veld `features.fase38Structure` vertaalt naar die lijsten (getest). Bij rk.g.007 geven strategievormen (compenseren, via 10) `null` |
| Meervoudig lenen zonder nul | geen eigen sleutel | eigen structuur `multi-borrow` | Valt in de vertaling onder `one-borrow`; voorstel: eigen sleutel |
| Inhoud | familie; omwisselen en inverse tellen niet dubbel | idem (overgenomen) | — |
| rk.g.007 tier 1 | 0–5 | tot 10, één deel ≤ 5 | Te beslissen |
| rk.g.008/009 tier 1 | uitkomst/aftrektal 21–100 | onder 100, plus grote ronde getallen (`3000 + 4000`) | Ronde getallen tonen dat groot niet moeilijk hoeft te zijn; te beslissen |
| rk.g.008 tier 5 | uitkomst ≤ 100 000, één optelverband | drie termen, uitkomst < 10 000 | JT vroeg drie termen (`3975 + 2086 + 125`) |
| Verschil 0, aftrekker 0 | uitdrukkelijk getest (`a − a`, `a − 0`) | alleen bij rk.g.007; bij rk.g.009 is het verschil altijd ≥ 1 | Kleine aanpassing als dat gewenst is |
| Tijd/snelheid | geen | geen (`automatization: 'not-measured'`) | Sluit aan |

Afwijkingen en grensgevallen ten opzichte van de bank:

- **Profiel.** De bank plaatst rk.g.008/009 bij `po5`. Tier 4–5 (vier en vijf cijfers, drie termen) gaan verder en zijn bedoeld voor
  consolidatie en vmbo-herhaling. De bank noemt dit niet expliciet.
- **rk.g.018 Eigenschappen van bewerkingen gebruiken.** Handig rekenen (compenseren, gelijk verschil, handige volgorde) raakt deze
  vaardigheid. Hier is de strategie steeds voorgedaan en vult de leerling één getal in. Zelf een eigenschap kiezen hoort bij rk.g.018.
- **rk.g.020 Bewerking kiezen.** Contexten zijn bewust transparant, zodat ze rk.g.020 niet meten.
- **rk.g.050 Schatten.** Hints noemen schatten als controle. Er wordt niet op schatten beoordeeld.
- **Voorkennis.** `prerequisites` = de recordwaarden (rk.g.001; rk.g.003 + rk.g.007). Dit zijn ontwerp-ID's. De engine mag er niet op routeren
  tot daarover besloten is.
- **Beheersingsvariatie** (voorstel per vaardigheid, in `skills[id].beheersingsVariatie`):
  - rk.g.007: optellen én aftrekken; onbekende op twee plaatsen; inverse; vanaf tier 4 overschrijding in beide bewerkingen.
  - rk.g.008: twee overschrijdingsstructuren; ontbrekende term op meerdere plaatsen; één strategie-opgave; één context; vanaf tier 3 een nul.
  - rk.g.009: kaal én context; ontbrekend getal op beide plaatsen; één aanvulopgave; één strategie-opgave; vanaf tier 3 een nul in het eerste getal.

  De bestaande drempel (≥ 4 inhouden, ≥ 2 structuren) wordt per tier ruim gehaald (getest). De variatie hierboven is strenger en vraagt
  een afzonderlijk besluit.

## 8. Benodigde interfaceaanpassingen (voorstellen)

1. **Meerkeuzeknoppen met stappenlijst** voor `tussenstap` (`presentation: 'choice'`, `data.steps` als lijst, `data.options`).
   De stappen staan ook in de opgavetekst, dus zonder component is het leesbaar, maar typen van "B" is onhandig.
   Dit is hetzelfde component als bij getalbegrip.
2. **Uitleg na afloop** (`explain(q)` in de worker, met de volledige opgave) en **gelaagde hints** (`hints[0..2]`).
3. **Feedbackteksten**: de codes uit `foutpatronen` opnemen in de gedeelde tekstenlijst van `check.mjs`.
4. **Spaties in getalinvoer** (`2 146`) worden nu fout gerekend. Dit voorstel bestaat al uit PR #65. Tot dan vraagt elke opgave vanaf
   1000 om "zonder punt of spatie" te typen.
5. **Optioneel: lege getallenlijn** bij `aanvullen` om sprongen te tekenen. Dat is niet nodig voor de antwoordcontrole, maar wel didactisch sterk.
   Het vraagt een nieuwe presentatie; die is hier niet gebouwd.
6. **CI**: één regel `import '../optellen-aftrekken/tests/optellen-aftrekken.test.mjs';` in `model.test.mjs` bij integratie.
   Die regel is nu weggelaten om conflicten met Codex te voorkomen.

Geen enkele variant heeft een nieuw antwoordtype nodig.

## 9. Resterende beperkingen

- Tiergrenzen en verdeling zijn eigen didactische keuzes, niet met leerlingen beproefd.
- Een eindantwoord toont niet welke strategie de leerling gebruikte. `handig` meet of de leerling een voorgedane strategie kan afmaken,
  niet of hij die zelf kiest.
- Bij `tussenstap` kan een leerling raden (3 of 4 opties). Eén antwoord zegt daar weinig.
- `smaller-from-larger` en `borrow-not-reduced` kunnen bij één som dezelfde waarde geven. Dan blijft één code over (de eerste),
  omdat `check()` bij twee codes geen kandidaat teruggeeft.
- Schriftelijk kolomrekenen als invoer (cijfer voor cijfer) is niet mogelijk zonder nieuwe invoer; de bank noemt dit een variant.

## 10. Overdracht voor Codex (integratie na goedkeuring)

- `generate()` geeft dezelfde vorm als de productiegenerator. Gebruik een eigen `generatorId: 'ontwerp.optellen-aftrekken'` en
  versie `0.1.0`. Registreer dus niet onder `prototype.A/B/C`.
- `check()` en `publicQuestion()` werken ongewijzigd. Let op: `answer.uitleg` moet in de worker blijven, net als `answer`.
- `explain(q)` heeft de volledige opgave nodig (met `answer`), dus aanroepen in de worker en alleen de tekst naar de UI sturen.
- `features.fase38Structure` vertaalt naar de kernstructuren uit het fase-38-voorstel; kies bij integratie welke lijst `coverageKey` wordt.
- `contentKey` = gehashte getalfamilie (FNV-1a); de engine vergelijkt alleen op gelijkheid, dus dat werkt ongewijzigd.
- `features.regrouping`, `zerosInNumbers`, `missingPosition` en `difficulty` zijn extra velden. De bestaande engine negeert ze; ze zijn bedoeld
  voor latere beheersingsregels.
- De drie modules zijn onafhankelijk van getalbegrip. Gedeelde helpers samenvoegen kan bij integratie. Draai daarna deze tests opnieuw.
- Niets hier wijzigt opslag of resultaatregistratie. Bestaande voortgang blijft geldig.

Graag beoordeling vóórdat de generatoren aan de werkende rekenapp worden gekoppeld.
