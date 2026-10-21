# Rekenlab — ontwerpgeneratoren getalbegrip (rk.g.002–rk.g.006)

Werkkaart: **Ter controle — ontwerp, niet geactiveerd.** Branch `feature/rekenlab-getalbegrip-claude`, basis main `7b5f9e1`.
Taakverdeling: Codex houdt de adaptieve engine, de centrale vaardighedenbank, koppelingen en integratie. Deze levering bevat alleen
afzonderlijk testbare generatoren voor vijf ontwerpvaardigheden uit [de ontwerpinventarisatie](rekenlab-vaardighedenbank-ontwerp/matrix.md).

## 1. Wat er is en wat niet

| Wel | Niet |
|---|---|
| Vijf generatoren met elk vijf tiers en drie of vier varianten | Geen wijziging in `site/` (de app ziet niets van dit werk) |
| Antwoordmodel in de bestaande vorm (`number`, `choice`, `sequence`) | Geen wijziging in `adaptive.mjs`, `session.mjs`, `review.mjs`, resultaatregistratie |
| Foutpatronen die de bestaande `check()` al herkent | Geen nieuwe corrector, geen nieuw antwoordtype |
| Drie oplopende hints per opgave en een uitleg na afloop | Geen wijziging aan de twintig productievaardigheden of `skills.mjs` |
| Onafhankelijke tests met een eigen orakel | Geen Rekenhuis-bestanden, geen workflow- of toolwijzigingen |

Alle nieuwe bestanden staan in `bronnen/rekenlab/getalbegrip/` (komt niet online) en in dit document.
De uitvoer van `generate()` heeft dezelfde vorm als `generate()` in `site/wiskunde/rekenlab/generators.mjs`.
Daardoor werken `check()` en `publicQuestion()` er ongewijzigd mee. Elke opgave draagt `status: 'ontwerp-niet-geactiveerd'`,
`generatorId: 'ontwerp.getalbegrip'` en `generatorVersion: '0.1.0'`.

| Bestand | Inhoud |
|---|---|
| `index.mjs` | `generate({skillId, tier, seed, variant})`, `explain(q)`, `skills` (metadata), `foutpatronen` (teksten) |
| `gemeenschappelijk.mjs` | seedspreiding (gelijk aan versie 2), weergave, meerkeuzebouwer, opgavevorm |
| `getalnamen.mjs` | Nederlandse getalnamen tot 1 miljard |
| `rk-g-002-…` t/m `rk-g-006-…` | Eén module per vaardigheid: `meta`, `make`, `explain`, `foutpatronen` |
| `tests/getalbegrip.test.mjs`, `tests/orakel.mjs` | Tests en onafhankelijk orakel |

## 2. Testen

```sh
node --test bronnen/rekenlab/getalbegrip/tests/getalbegrip.test.mjs            # 250 seeds per combinatie, ±2 s
GETALBEGRIP_N=3000 node --test bronnen/rekenlab/getalbegrip/tests/getalbegrip.test.mjs   # 285.000 opgaven
```

Het orakel rekent **uit de opgavetekst en de zichtbare gegevens**, niet uit de generatorcode: een eigen ontleder voor getalnamen,
eigen afronding (met binair zoeken voor grenzen), eigen plaatswaardetabel en eigen stapberekening op de getallenlijn.

Wat de tests controleren, per opgave: orakel = antwoordmodel; `check()` keurt het orakelantwoord goed; zelfde seed geeft dezelfde opgave;
`publicQuestion()` bevat geen antwoord of foutpatronen; elk foutpatroon wordt door `check()` fout gerekend **en** als die code herkend;
elk foutpatroon heeft een feedbacktekst; meerkeuze heeft unieke opties en precies één juiste; hints noemen het antwoord niet;
de uitleg noemt het antwoord. Daarnaast: Taalunie-voorbeelden voor getalnamen, terugleestest 0–200 000 en steekproef tot 1 miljard,
tierkenmerken (bereik, nullen, valkuilen), dekking volgens het bestaande beleid (≥ 4 inhouden, ≥ 2 structuren per tier), spreiding van
opeenvolgende seeds, weigering van ongeldige invoer, en een **isolatietest**: `skills.mjs` heeft nog 20 vaardigheden en geen
appbestand verwijst naar `getalbegrip`.

Ook gedraaid zonder fouten: `node --test bronnen/rekenlab/tests/model.test.mjs` (70/70), `tools/controleer.py`,
`tools/browsertest.py` (alleen de bekende Schakelingenlab-meldingen uit AGENTS.md §10) en `controleer_ontwerp.py`.

## 3. Didactische opbouw (gemeenschappelijk)

- **Eén hoofdhandeling per vaardigheid**, zoals de ontwerpinventaris vraagt. Contexten zijn een variant, geen extra vaardigheid.
  Bij afronden staat de afrondplaats altijd in de opgave; zelf een plaats kiezen is rk.g.053.
- **Tiers lopen op langs de dimensies uit het ontwerprecord**: getalgebied, conceptstructuur (nullen, hergroeperen, valkuilen),
  aantal stappen en representatie. Een tier is geen leerjaar of referentieniveau.
- **Afleiders zijn foutpatronen.** Bij meerkeuze is elke foute optie een bekende denkfout. Kiest een leerling die, dan geeft
  `check()` de code terug als `candidate`. Zo levert ook meerkeuze diagnostische informatie op.
- **Hints in drie stappen**: aanpak → waar je moet kijken → bijna-uitwerking, zonder het antwoord. `hint` = eerste hint (zoals nu).
- **Uitleg na afloop** via `explain(q)`. Die staat bewust niet in de opgave, anders zou `publicQuestion()` het antwoord meesturen.
- Taal B1, korte zinnen. Getallen vanaf 10 000 worden getoond met een vaste spatie (`12 006`), nooit met een punt (zie §6).
- Contexten zijn verzonnen (namen als "De Linde", "Aadorp"); er staan geen feiten over echte plaatsen in.

## 4. Per vaardigheid

### rk.g.002 Gehele getallen lezen en schrijven
Varianten: **naar-cijfers** (getalnaam → getal), **naar-naam** (getal → kies de getalnaam), **context** (getalnaam in een zin).

| Tier | Inhoud |
|---|---|
| 1 | Tot 100: tienwoorden, ronde tientallen, samengestelde getallen (vierentwintig = 24) |
| 2 | Tot 1 000, ook met lege plaats (honderdvijf = 105) |
| 3 | Tot 10 000, altijd een nul binnen het getal (4072, 3005, 7600) |
| 4 | Tot 1 000 000, nullen in en tussen groepjes (twaalfduizend zes = 12006) |
| 5 | Tot 1 miljard: lege duizendgroep of lege rest (drie miljoen veertigduizend) |

Foutpatronen: `zero-omitted` (126 voor 12006), `spoken-concatenation` (200000763 voor tweehonderdduizend zevenhonderddrieënzestig),
`tens-units-reversal` (42 voor vierentwintig; typisch Nederlands, omdat je de eenheden eerst hoort), `place-shift` (alleen meerkeuze),
`notation-thousands-point`.
Getalnamen volgen de spellingregels: aaneen tot en met *duizend*, spatie na *duizend*, *miljoen*/*miljard* los, trema in
*tweeëntwintig* ([samenvatting van de regels](https://webwoordenboek.nl/kenniscentrum/hoe-schrijf-je-cijfers-in-letters);
de Taalunie-pagina zelf is niet rechtstreeks nagelezen). Getallen boven 1000 die op precies *één* eindigen (2001) worden niet
gemaakt, omdat de schrijfwijze daar twijfel geeft. 1100–1999 heet consequent *duizend honderd…*, niet *elfhonderd…* (beide zijn goed).

### rk.g.003 Plaatswaarde van gehele getallen
Varianten: **cijferwaarde** (welke waarde heeft de 7 in 4072), **plaatsnaam** (meerkeuze), **samenstellen**, **ontbinden**.

| Tier | Inhoud |
|---|---|
| 1 | Twee cijfers |
| 2 | Drie cijfers; samenstellen met een ontbrekende plaats (4 honderdtallen en 6 eenheden = 406) |
| 3 | Vier cijfers met een nul; ontbinden met ontbrekende term (4072 = 4000 + … + 2) |
| 4 | Vijf of zes cijfers; delen in willekeurige volgorde; "hoeveel tientallen in totaal" |
| 5 | Zeven cijfers; hergroeperen (… 14 honderdtallen …) en totalen in grotere eenheden |

Het gevraagde cijfer komt altijd maar één keer voor, zodat de vraag zonder onderstreping eenduidig is.
Foutpatronen: `digit-not-value`, `place-off-by-one`, `counted-from-left`, `zero-omitted`, `order-as-given`, `no-regrouping`,
`regroup-ignored`, `digit-not-total`, `value-not-count`. Plaatsnamen gaan tot *miljoenen*; daarom stopt tier 5 bij zeven cijfers.

### rk.g.004 Gehele getallen vergelijken en ordenen
Varianten: **vergelijken** (<, = of >), **ordenen** (puntkomma-reeks, zoals `b.order`), **kiezen** (typ het grootste/kleinste),
**context** (meerkeuze met namen, bijvoorbeeld welke school de meeste flessen inzamelde).
De kernvalkuil uit het ontwerprecord is *tekstvolgorde*: 987 lijkt groter dan 1 024 als je alleen naar het eerste cijfer kijkt.
Vanaf tier 3 bevat de structuur `length-trap` altijd zo'n geval (getest). Andere structuren: omgedraaide cijfers (47/74),
dezelfde cijfers in andere volgorde (904/940/409), nul op een andere plaats, gelijk begin.
Foutpatronen: `lexicographic`, `symbol-direction`, `lexicographic-order`, `reversed-order`, `direction-confusion`.
Aantal getallen bij ordenen: 3, 3, 4, 4, 5.

### rk.g.005 Gehele getallen op een getallenlijn
Varianten: **positie** (getal bij de pijl), **ontbrekend** (getal bij het vraagteken, labels niet aan de uiteinden),
**midden** (midden tussen twee getallen), **plaatsen** (bij welke letter hoort het getal; meerkeuze).
Alle antwoorden liggen op een streepje; schatten tussen streepjes valt hier bewust buiten.

| Tier | Inhoud |
|---|---|
| 1 | 0–10 of 0–100 in tien stappen, extra label halverwege |
| 2 | Tot 1 000; stappen 2, 5, 10, 100; begin niet altijd bij 0 |
| 3 | Tot 10 000; stappen als 20, 25, 50, 250; 4 tot 10 stappen |
| 4 | Tot 1 000 000; stappen als 250, 2 500, 5 000; labels niet naast elkaar |
| 5 | Tot 10 miljoen; stappen als 125 000 of 500 000 |

Foutpatronen: `tick-count` (elke stap als 1 tellen), `interval-off-by-one`, `assumed-step` (stap 10 aannemen),
`adjacent-step`, `half-of-end`, `half-difference`, `sum-not-halved`.
Elke opgave heeft `data.description`: een tekstbeschrijving van de lijn voor schermlezers.

### rk.g.006 Gehele getallen afronden
Varianten: **afronden**, **context** (zelfde handeling in een zin, plaats gegeven), **grens** (kleinste/grootste getal dat X wordt),
**kiezen** (welk getal wordt X; meerkeuze).

| Tier | Inhoud |
|---|---|
| 1 | Tot 100 op tientallen, geen 5 als beslissend cijfer |
| 2 | Tot 1 000 op tien- of honderdtallen; ook precies een 5 |
| 3 | Tot 10 000, ook op duizendtallen; doorschuiven over een 9 (3 975 → 4 000) |
| 4 | Tot 1 000 000; valkuil stapsgewijs afronden (1 449 → 1 400, niet 1 500) |
| 5 | Tot 1 miljard, op duizendtallen tot miljoenen; doorschuiven over meerdere negens |

Afronden is half naar boven (5 en hoger omhoog). Foutpatronen: `truncate`, `five-down`, `always-up`, `chain-rounding`,
`digits-dropped` (800 → 8), `wrong-place`, `boundary-exclusive`, `same-leading-digit` ("alles met een 8 vooraan wordt 800"),
`multiple-not-boundary`, `five-included`.

## 5. Benodigde interfacecomponenten

| Component | Nodig voor | Bestaat al? |
|---|---|---|
| Getalinvoer (`presentation: 'number'`) | alle number-antwoorden | Ja |
| Reeksinvoer met puntkomma (`'text'` + `sequence`) | rk.g.004 ordenen | Ja, maar zie voorstel 3 |
| **Meerkeuzeknoppen** (`presentation: 'choice'`, opties in `data.options` als `{value, label}`) | rk.g.002 naar-naam, rk.g.003 plaatsnaam, rk.g.004 context, rk.g.006 kiezen, rk.g.005 plaatsen | **Nee.** Getalnamen of letters A–D intypen is niet werkbaar. rk.g.004 vergelijken werkt al zoals `b.compare` (typ `<`), maar wordt met knoppen ook beter |
| **Getallenlijn voor hele getallen** (`presentation: 'whole-numberline'`; `start`, `step`, `intervals`, `labels`, `marker`, `letters`, `description`) | alle varianten van rk.g.005 | **Nee.** De bestaande `numberline` tekent alleen breuken tussen 0 en een paar gehelen |
| Contexttabel (`data.rows` met naam en waarde) | rk.g.004 context | Nee; nu staan de waarden in de opgavetekst. Een kleine tabel leest beter |
| Uitleg na afloop (`explain(q)` via de worker) | alle vijf | Nee; nu bestaat alleen `hint` |
| Gelaagde hints (`hints[0..2]`) | alle vijf | Gedeeltelijk: de UI toont alleen `hint` |
| Feedbackteksten per foutpatroon | alle vijf | Ja, maar de nieuwe codes moeten in de tekstenlijst (`check.mjs` → `patterns`) |

Toegankelijkheid voor de nieuwe componenten: meerkeuze als echte `<button>`s met `aria-pressed`, toetsenbord bedienbaar;
de getallenlijn als SVG met `role="img"` en `aria-label` = `data.description`; minstens 44 px hoge knoppen (oefenlab.css).

## 6. Voorstellen (niet uitgevoerd; besluit bij JT en Codex)

1. **Meerkeuzecomponent** en **getallenlijncomponent** toevoegen in `app.mjs` (zie §5). Zonder deze twee zijn 8 van de 19 varianten
   niet goed te gebruiken (alle vier van rk.g.005 en vier meerkeuzevarianten). Risico: laag; raakt alleen weergave.
2. **Spaties in getalinvoer.** `parse()` weigert `12 006`. Een leerling die netjes groepeert, krijgt dan "fout". Voorstel: de UI haalt
   spaties binnen een getal weg vóór verzenden, of `parse()` accepteert een spatie als groepsscheiding. Punt (`12.006`) kan niet
   als duizendtal worden gelezen, want de punt is al een komma. Daarom tonen de generatoren nooit een punt, vragen ze om "zonder
   punt of spatie" te typen en herkennen ze `12.006` als foutpatroon `notation-thousands-point`. Risico: middel; raakt de gedeelde corrector.
3. **Foutpatronen bij reeksen.** `check()` vergelijkt patronen alleen als getal of keuze, dus een reekspatroon (`lexicographic-order`)
   wordt nooit herkend. De patronen staan wel in de opgave en zijn getest met het eigen orakel. Voorstel: in `check()` bij `sequence` ook
   patronen als reeks vergelijken. Risico: laag; alleen een extra tak.
4. **Feedbackteksten** uit `foutpatronen` opnemen in de gedeelde tekstlijst bij integratie.
5. **Testopname in CI.** De nieuwe tests draaien nog niet in `.github/workflows/rekenlab.yml`, om conflicten met Codex te vermijden.
   Voorstel: bij integratie één regel `import '../getalbegrip/tests/getalbegrip.test.mjs';` in `model.test.mjs`.
6. **Integratiepunten voor Codex**: registratie onder een eigen generatorId (geen `prototype.A/B/C`), eigen versie (nu 0.1.0),
   en de keuze of `rk.g.*`-IDs naast de twintig lokale IDs komen. De velden `prerequisites`/`priorKnowledge` verwijzen naar
   ontwerp-IDs (bijvoorbeeld `rk.g.001`) die nog niet bestaan; de engine moet daar niet op routeren tot dat besloten is.

## 7. Beperkingen en open punten voor de beoordeling

- Tiergrenzen, aantallen getallen en contexten zijn **eigen didactische keuzes**, niet gekalibreerd met leerlingdata.
  Bronankers (PO10A, SLO17-G) blijven `partial_elaboration` en `provisional`, zoals in het ontwerp.
- Bewijs blijft beperkt tot het eindantwoord: de werkelijk gebruikte strategie is niet gemeten (zie `notProvenByEndAnswer` in de records).
- rk.g.002: er is geen variant waarin de leerling zelf een getalnaam typt; spelling als invoer controleren vraagt een nieuwe corrector.
- rk.g.004: geen `=`-gevallen (twee gelijke hele getallen vergelijken is triviaal); `=` staat wel als keuze.
- rk.g.005: alleen positieve gehele getallen; negatieve getallen horen bij een andere vaardigheid.
- Te beoordelen: zijn tier 4–5 van rk.g.002 en rk.g.005 (miljoenen) passend voor de doelgroep, of horen ze in een verdiepingsprofiel?

Graag beoordeling vóórdat de generatoren aan de werkende rekenapp worden gekoppeld.
