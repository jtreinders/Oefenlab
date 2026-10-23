> Integratie-update 23 oktober 2026: de makers zijn aangesloten in bouwronde 2c. Zie `overdracht/rekenlab-bouwronde2c.md` voor de actuele runtime, bewijskeuzes en tests. De oorspronkelijke oplevering hieronder blijft als historie behouden.

# Rekenlab bouwronde 2a — opgavengeneratoren kommagetallen

Werkkaart: **Ter controle — ontwerp, niet geactiveerd.** Datum 23 oktober 2026. Branch `feature/rekenlab-kommagetallen-claude`, basis main `89ebe1c` (bevat PR #97, technische voorbereiding van Codex). Dit is het makergedeelte waar [de voorbereiding](../rekenlab-bouwronde2a-technische-voorbereiding.md) naar verwijst. Codex integreert pas na afzonderlijke goedkeuring.

## 1. Wat is opgeleverd

Alle bestanden zijn nieuw. Er is **niets** veranderd in `site/`, in de engine, in de tests van andere vaardigheden, in Rekenhuis of in workflows.

| Bestand | Inhoud |
|---|---|
| `bronnen/rekenlab/bouwronde2a/getal.mjs` | Exacte kommagetallen als geheel getal met schaal (`{u, s}`). Optellen, aftrekken, vergelijken, ×/÷ 10ᵏ en afronden in één stap. Daarnaast weergave met komma en een interne waarde met punt. |
| `…/gemeenschappelijk.mjs` | Meerkeuze met stabiele letters A–E, foutpatroonhulp en antwoordinstructies |
| `…/rk-g-036-plaatswaarde.mjs` | rk.g.036 Decimale plaatswaarde |
| `…/rk-g-037-vergelijken-plaatsen.mjs` | rk.g.037 Kommagetallen vergelijken en plaatsen (met getallenlijndata) |
| `…/rk-g-038-afronden.mjs` | rk.g.038 Kommagetallen afronden |
| `…/rk-g-039-optellen-aftrekken.mjs` | rk.g.039 Kommagetallen optellen en aftrekken |
| `…/rk-g-042-machten-van-tien.mjs` | rk.g.042 Vermenigvuldigen en delen door 10, 100 en 1000 |
| `…/index.mjs` | Exports voor Codex (§7) en een losse `generate()` voor tests |
| `…/tests/orakel.mjs` | Onafhankelijk rekenorakel (eigen BigInt-breuken, leest alleen wat de leerling ziet) |
| `…/tests/kommagetallen.test.mjs` | Zeven testgroepen (§9) |
| `…/voorbeelden.mjs` → [`voorbeelden.md`](voorbeelden.md) | Reproduceerbare steekproef van 210 opgaven met antwoorden, foutpatronen, hints, uitleg en alle feedbackteksten. Bedoeld voor de didactische beoordeling. |

**Exact rekenen.** Er wordt nergens met binaire breuken gerekend. Een getal is een geheel aantal tienden, honderdsten of duizendsten. Afronden gebeurt rechtstreeks op de gevraagde plaats (`rondAf`), half naar boven, alleen voor niet-negatieve getallen. Het orakel controleert dat onafhankelijk met BigInt-breuken.

## 2. Tiers en varianten

Elke tier wordt moeilijker door de structuur van de getallen, niet alleen door grotere getallen:
- meer decimalen, of een ongelijk aantal decimalen;
- nullen binnen het getal;
- over een heel getal heen;
- grensgevallen;
- een ontbrekend getal;
- een strategie of een context.

Elke variant is een andere handeling, niet alleen een ander getal.

### rk.g.036 Decimale plaatswaarde — varianten `cijferwaarde`, `samenstellen`, `gelijkwaardig`

| Tier | Inhoud |
|---|---|
| 1 | Eén decimaal: tienden (2,4). Samenstellen uit eenheden en tienden. 0,4 en 0,40 herkennen. |
| 2 | Twee decimalen, ook met 0 eenheden (0,57). Lege tiendenplaats bij samenstellen (3,05). Geld als context. |
| 3 | Drie decimalen met een nul ertussen (4,072). Samenstellen met gaten en hergroeperen (1 tiende en 13 honderdsten). Hele getallen met eindnullen (3 = 3,00). |
| 4 | Twee cijfers vóór de komma (31,407). Delen in willekeurige volgorde. Een middennul mag niet weg (1,050 = 1,05, niet 1,5). |
| 5 | Hetzelfde cijfer op meerdere plaatsen (5,505): waarde per plaatsnaam, dus 0,5, 0,05 en 0,005 onderscheiden. Aantallen in woorden (35 honderdsten = 0,35). |

- `cijferwaarde` (number): welke waarde heeft een cijfer.
- `samenstellen` (number): getal uit plaatswaarden, met gaten of hergroeperen.
- `gelijkwaardig` (choice): welke schrijfwijze is even groot. Precies één optie is gelijk; de andere zijn echte andere getallen (getest).

Zo wordt "0,5 = 0,50" als herkennen gemeten, en niet afgeleid uit een getypt antwoord.

### rk.g.037 Vergelijken en plaatsen — varianten `vergelijken`, `kiezen`, `aflezen`, `stap`, `plaatsen`

| Tier | Inhoud |
|---|---|
| 1 | Eén decimaal (0,3 en 0,7; 2,1 en 1,9). Lijn van een heel getal naar het volgende in stappen van 0,1. |
| 2 | Eén tegen twee decimalen: 0,7 en 0,65, 0,4 en 0,40, 0,05 en 0,5. Lijn met stap 0,1, 0,2 of 0,05. |
| 3 | Tot drie decimalen met nullen (4,005 en 4,05). Lijn binnen één tiende, stap 0,01, 0,02 of 0,05. |
| 4 | Twee cijfers vóór de komma en gelijk begin. Lijn met stap 0,25, 0,025 of 0,005 en alleen de eindpunten als label. |
| 5 | Contexten met maten (plank, pak, fles); vijf getallen kiezen. Lijn met stap 0,001 tot 0,005 over een heel getal heen (7,992 tot 8,008). |

De drie lijnhandelingen zijn bewust gescheiden. Ze zijn niet gelijkwaardig als beheersingsbewijs:
- `aflezen`: welk getal hoort bij de pijl (number);
- `stap`: hoe groot is één stap (number);
- `plaatsen`: bij welke letter hoort dit getal (choice uit 3–4 letters op streepjes).

Het doel op de lijn is altijd een kommagetal; een heel getal op een lijn is rk.g.005.

### rk.g.038 Afronden — varianten `afronden`, `grensgeval`, `beoordelen`, `grens`

| Tier | Inhoud |
|---|---|
| 1 | Twee decimalen naar één (3,47 → 3,5). Nooit een 5 als beslissend cijfer; geen doorschuiven. `grensgeval`: beslissend cijfer 4 of 6. |
| 2 | Ook naar een heel getal (6,8 → 7). Precies een 5 (2,45 → 2,5). |
| 3 | Drie decimalen naar één of twee. Doorschuiven over een 9 (2,996 → 3,00). Stapjesvalkuil (2,349 → 2,3, niet 2,4). |
| 4 | Geheel deel tot 99. Precies halve gevallen (1,005 → 1,01). Grenzen met vier decimalen. |
| 5 | Op 0 tot 3 decimalen; doorschuiven over het hele getal (9,995 → 10,00; 19,96 → 20,0). |

- `afronden`: gewone afrondopgave, soms in een context (benzineprijs, plank, zak appels).
- `grensgeval`: altijd een beslissende 5, doorschuiven of de stapjesvalkuil.
- `beoordelen` (choice): iemand rondt af; klopt dat? Het voorgelegde antwoord is in ¾ van de gevallen een bekende fout.
- `grens`: het kleinste of grootste getal met *n* decimalen dat afgerond X wordt.

De afrondplaats staat altijd in de opgave; zelf een nauwkeurigheid kiezen is rk.g.053.

### rk.g.039 Optellen en aftrekken — varianten `optellen`, `aftrekken`, `ontbrekend`, `handig`, `context`

| Tier | Inhoud |
|---|---|
| 1 | Eén decimaal, niet over een heel getal heen (2,5 + 1,3; 4,8 − 2,3). |
| 2 | Eén decimaal over een heel getal (0,8 + 0,7; 2,3 − 0,6). Geld met twee decimalen. |
| 3 | Ongelijk aantal decimalen (2,5 + 0,37; 3,4 − 1,25), van een heel getal af (1 − 0,01), gelijke lengte met onthouden of lenen. |
| 4 | Twee en drie decimalen met nullen, minstens twee keer onthouden of lenen (4,08 + 2,975; 10 − 3,047). |
| 5 | Grotere getallen en lange leenketens (12,005 − 3,99; 20 − 0,125); handige volgorde met drie termen (2,75 + 3,8 + 0,25). |

- `handig`: compenseren (3,96 + 8,61 = 4 + 8,61 − …) en handige volgorde. De strategie staat er al; de leerling vult het ene stukje in.
- `context`: geld (alleen bij even lange bedragen, getoond met twee decimalen) of maten. De bewerking volgt duidelijk uit de vraagzin; zelf de bewerking kiezen is rk.g.020.
- Alle uitkomsten zijn ≥ 0.

### rk.g.042 Machten van tien — varianten `maal`, `delen`, `ontbrekend`, `plaatswaarde`

| Tier | Inhoud |
|---|---|
| 1 | × en : 10 met één decimaal (3,7 × 10 = 37; 45 : 10 = 4,5). |
| 2 | Ook 100: 0,37 × 100 = 37; 4,5 × 100 = 450 (nullen aanvullen); 370 : 100 = 3,7. |
| 3 | Ook 1000 en nullen na de komma: 37 : 1000 = 0,037; 2,5 × 1000 = 2500. |
| 4 | Nullen aan beide kanten (0,006 × 1000; 5 : 1000 = 0,005) en gewoon schuiven met lange getallen (4,567 × 100). |
| 5 | Twee stappen (4,2 × 100 : 1000 = 0,42; bij `delen` eerst delen) en ontbrekende factoren. |

- `ontbrekend`: ontbrekende factor (0,37 × … = 37) of begingetal (… : 100 = 0,045).
- `plaatswaarde` (choice): op welke plaats komt een cijfer na × of : 10ᵏ. Dit meet het plaatswaarde-effect en is meer dan een eindantwoord.

## 3. Foutpatronen, feedback en hints

Elk foutpatroon is een uitgeschreven foutprocedure, uitgerekend op de getallen van die opgave. Elk patroon is getest op drie dingen:
1. het is nooit goed;
2. de bestaande `check()` herkent het eenduidig als die code (met komma getypt);
3. het onafhankelijke orakel komt via een eigen implementatie op dezelfde waarde uit.

Bij meerkeuze is elke foute optie zo'n patroon. Een herkend patroon is een **mogelijke** diagnose bij één antwoord, geen bewezen tekort.

| Vaardigheid | Codes (selectie; volledige lijst met teksten in [voorbeelden.md](voorbeelden.md#feedbackteksten-per-foutpatroon)) |
|---|---|
| rk.g.036 | `digit-not-value` (7 i.p.v. 0,07), `place-off-by-one`, `tenths-as-tens` (tienden als tientallen: 70), `zero-omitted` (3 eenheden en 5 honderdsten → 3,5), `order-as-given`, `no-regrouping`, `zero-inserted` (0,4 = 0,04?), `comma-ignored`, `comma-shifted`, `middle-zero-dropped` (1,050 = 1,5?), `unit-ignored` |
| rk.g.037 | `decimal-part-as-whole` (0,7 < 0,65 omdat 7 < 65), `longer-is-larger`, `trailing-zero-larger` (0,40 > 0,4), `symbol-direction`, `direction-confusion`, `interval-off-by-one`, `assumed-step-tenth`, `assumed-unit-step`, `difference-not-divided` |
| rk.g.038 | `truncate`, `five-down`, `always-up`, `chain-rounding` (1,449 → 1,45 → 1,5), `carry-dropped` (2,996 → 2,90), `wrong-place`, `error-not-noticed`, `correct-rejected`, `boundary-exclusive`, `below-boundary`, `five-included`, `target-itself`, `same-leading-digits` |
| rk.g.039 | `misaligned` (2,5 + 0,37 → 0,62), `decimal-part-as-whole` (0,8 + 0,7 → 0,15), `carry-forgotten`, `digit-brought-down` (3,4 − 1,25 → 2,25; 1 − 0,01 → 1,01), `smaller-from-larger`, `borrow-not-reduced`, `zero-skipped`, `difference-as-sum`, `operation-swap`, `wrong-inverse`, `full-sum`, `full-difference`, `rounded-number`, `part-already-used` |
| rk.g.042 | `zeros-appended` (0,37 × 100 → 0,3700), `wrong-direction`, `wrong-count`, `count-off-by-one`, `wrong-inverse`, `one-step-only`, `both-multiply`, `both-divide`, `digit-stays` |

**Nieuw voor `check.mjs`:** 40 codes hebben nog geen feedbacktekst in `check.mjs → patterns`. Dat zijn `tenths-as-tens`, `order-as-given`, `zero-inserted`, `comma-ignored`, `comma-shifted`, `middle-zero-dropped`, `unit-ignored`, `decimal-part-as-whole`, `longer-is-larger`, `trailing-zero-larger`, `direction-confusion`, `assumed-step-tenth`, `assumed-unit-step`, `difference-not-divided`, `five-down`, `carry-dropped`, `wrong-place`, `error-not-noticed`, `correct-rejected`, `boundary-exclusive`, `target-itself`, `below-boundary`, `five-included`, `same-leading-digits`, `misaligned`, `digit-brought-down`, `difference-as-sum`, `operation-swap`, `full-sum`, `full-difference`, `rounded-number`, `part-already-used`, `zeros-appended`, `wrong-direction`, `wrong-count`, `count-off-by-one`, `one-step-only`, `both-multiply`, `both-divide` en `digit-stays`. De teksten staan klaar in `foutpatronen` (export). Veertien codes bestaan al; hun bestaande tekst past.

**Hints:** drie per opgave, oplopend van aanpak via waar je moet kijken naar een bijna-uitwerking. Voorbeeldcijfers in hints verschillen altijd van het gevraagde cijfer; afrondregels staan in woorden ("vijf of meer"). **Uitleg:** `answer.explanation`, de rekenroute met controle (bij aftrekken ook de aanvulroute). `check.mjs` toont die al na een goed antwoord.

## 4. Voorstel contentKey en coverageKey

**contentKey** = gehashte canonieke inhoud (FNV-1a, zoals 1a/1b); de façade zet `skillId:` ervoor. De inhoud bestaat uit:
- de handeling;
- de getallen als **canonieke waarde** (punt, geen eindnullen);
- bij lijnen: begin, stap, aantal intervallen en doelstreepje;
- bij afronden: de doelprecisie;
- bij gelijkwaardigheid: de vorm (eindnul erbij, eindnul weg, middennul blijft, woorden naar getal).

Bewust níet in de inhoud:
- **Context.** Getest: 5 149 paren kaal ↔ context met dezelfde getallen krijgen dezelfde sleutel.
- **Weergavenullen.** € 2,50 en 2,5 zijn één inhoud.
- **Volgorde bij optellen.** 2,5 + 0,37 is dezelfde inhoud als 0,37 + 2,5.

**coverageKey** = gesloten lijst per vaardigheid (`decimalCoverage`). Alle sleutels zijn bereikbaar op elke tier ≥ 3 (getest), dus `minStructures` = volledige lijst kan.

| ID | Bewijsstructuren (vanaf tier 3) | Alleen tier 1–2 |
|---|---|---|
| rk.g.036 | `digit-value`, `compose`, `regroup`, `equivalent` | — |
| rk.g.037 | `compare`, `choose-extreme`, `read-mark`, `infer-step`, `place-on-line` | — |
| rk.g.038 | `direction`, `half`, `carry`, `chain-trap`, `judge`, `boundary` | — |
| rk.g.039 | `add-carry`, `add-unequal`, `sub-borrow`, `sub-unequal`, `missing`, `strategy` | `add-aligned`, `sub-aligned` (`decimalBasisCoverage`) |
| rk.g.042 | `multiply`, `divide`, `zeros`, `missing`, `place-shift` | — |

rk.g.039 dekt zo plus én min; rk.g.042 beide richtingen; rk.g.037 vergelijken, aflezen, stap en plaatsen afzonderlijk. Voorstel `decimalPolicies`: `{minContents: 6, minStructures: lijstlengte, allowedStructures: lijst}`, in dezelfde vorm als 1a/1b.

## 5. Dekkingsmatrix

Aantal opgaven per structuur in 600 seeds per tier (varianten wisselen per seed, zoals in de façade):

| rk.g.036 | T1 | T2 | T3 | T4 | T5 |
|---|---|---|---|---|---|
| `digit-value` | 200 | 200 | 200 | 200 | 200 |
| `compose` | 200 | 200 | 137 | 137 | 137 |
| `regroup` | · | · | 63 | 63 | 63 |
| `equivalent` | 200 | 200 | 200 | 200 | 200 |

| rk.g.037 | T1 | T2 | T3 | T4 | T5 |
|---|---|---|---|---|---|
| `compare` | 120 | 120 | 120 | 120 | 120 |
| `choose-extreme` | 120 | 120 | 120 | 120 | 120 |
| `read-mark` | 120 | 120 | 120 | 120 | 120 |
| `infer-step` | 120 | 120 | 120 | 120 | 120 |
| `place-on-line` | 120 | 120 | 120 | 120 | 120 |

| rk.g.038 | T1 | T2 | T3 | T4 | T5 |
|---|---|---|---|---|---|
| `direction` | 300 | 50 | 59 | 54 | 54 |
| `half` | · | 250 | 75 | 85 | 74 |
| `carry` | · | · | 79 | 76 | 75 |
| `chain-trap` | · | · | 87 | 85 | 97 |
| `judge` | 150 | 150 | 150 | 150 | 150 |
| `boundary` | 150 | 150 | 150 | 150 | 150 |

| rk.g.039 | T1 | T2 | T3 | T4 | T5 |
|---|---|---|---|---|---|
| `add-carry` | · | 191 | 72 | 119 | 89 |
| `add-unequal` | · | · | 119 | 72 | 102 |
| `sub-borrow` | · | 169 | 61 | 57 | 75 |
| `sub-unequal` | · | · | 108 | 112 | 94 |
| `missing` | 120 | 120 | 120 | 120 | 120 |
| `strategy` | 120 | 120 | 120 | 120 | 120 |
| `add-aligned` (alleen tier 1–2) | 191 | · | · | · | · |
| `sub-aligned` (alleen tier 1–2) | 169 | · | · | · | · |

| rk.g.042 | T1 | T2 | T3 | T4 | T5 |
|---|---|---|---|---|---|
| `multiply` | 150 | 109 | 65 | 85 | 72 |
| `divide` | 150 | 117 | 72 | 81 | 62 |
| `zeros` | · | 74 | 163 | 134 | 166 |
| `missing` | 150 | 150 | 150 | 150 | 150 |
| `place-shift` | 150 | 150 | 150 | 150 | 150 |

**Haalbaarheid binnen een venster van 20 antwoorden.** Ik heb gemeten hoe vaak 20 opeenvolgende opgaven (gespreide seeds) **alle** bewijsstructuren bevatten:

| ID | T3 | T4 | T5 |
|---|---|---|---|
| rk.g.036 | 92 % | 92 % | 92 % |
| rk.g.037 | 100 % | 100 % | 100 % |
| rk.g.038 | 72 % | 72 % | 72 % |
| rk.g.039 | 82 % | 82 % | 86 % |
| rk.g.042 | 92 % | 99 % | 86 % |

Ik heb de verdeling al bijgesteld. De variant `grensgeval` is daarvoor toegevoegd; afronden haalde eerst maar 46 %. Bij rk.g.038 (zes structuren) blijft het venster krap. **Voorstel aan Codex:** kies bij integratie zelf of `direction` daar als bewijsstructuur nodig is. Weglaten geeft een kleinere verplichte set en een hogere haalbaarheid. Zo'n keuze hoort bij het bewijsbeleid, niet bij de maker.

## 6. Getallenlijn: hergebruik van 1b

**Datacontract** (`presentation: 'decimal-numberline'`), hetzelfde als `integer-line.mjs`:
- `intervals`;
- `labels` (streepjesindex → **kant-en-klare tekst**, bijvoorbeeld `"0,25"`);
- `marker` (streepjesindex of `null`);
- `task` (`mark`, `step` of `place`);
- `description` (tekstalternatief met dezelfde labels);
- bij `plaatsen` ook `letters` (index → letter) en `options`.

Begin, stap en antwoord staan niet in de data (getest).

- **Hergebruik zonder tweede engine.** `mountIntegerLine()` tekent op streepjesindices en heeft muis, touch, toetsenbord (pijltjes, Home, End), telhulp en tekstalternatief. Getest: de labels hebben hoogstens drie decimalen en een geheel deel onder 1000. Daardoor laat de bestaande groepsformatter (`\B(?=(\d{3})+(?!\d))`) ze ongewijzigd. Codex moet de lijn dus labels als tekst laten tonen, zonder nieuwe opmaak.
- **Nodig voor `plaatsen`:** letters A–D onder de vier gekozen streepjes tekenen. De letters staan ook in `description`. Kiezen gaat met de bestaande keuzeknoppen. De telhulp mag daar blijven, maar bepaalt het antwoord niet.
- **Voorstel voor volledig plaatsen:** later kan de leerling zelf een streepje kiezen. `answer.tickIndex` staat al klaar (privé). Een `number`-antwoord met die index werkt dan met de bestaande corrector. Wel moet de telhulpcursor dan los staan van het antwoord: nu markeert een tik op de lijn "met hulp". Tot dat besluit is `plaatsen` een keuze uit 3–4 posities. Dat is een **gedeeltelijk** plaatsingsbewijs.

## 7. Overdracht voor Codex: exports en schermonderdelen

```js
import {decimalIds, decimalRows, decimalCoverage, decimalBasisCoverage, decimalPolicies,
        makeDecimalQuestion, foutpatronen, proposedGeneratorVersion} from 'bronnen/rekenlab/bouwronde2a/index.mjs';
// decimalIds: ['rk.g.036','rk.g.037','rk.g.038','rk.g.039','rk.g.042']
// decimalRows: [{id, module:'G', label, prerequisites:[], variants:[…], tiers:[5 teksten]}]
// makeDecimalQuestion(id, tier, variant, r) → {prompt, presentation, instruction, data, answer:{kind, value, hints, explanation, display?, tickIndex?}, hint, patterns, features}
//   Zelfde vorm als makeReadingQuestion() (1b). Façade-dispatch zoals voor readingIds:
//   decimalIds.includes(skillId) ? makeDecimalQuestion(skillId, tier, variant, random(mixed)) : …
// proposedGeneratorVersion: '2.3.0' (actieve versie blijft 2.2.0)
```

- `presentation`: `number`, `choice` of `decimal-numberline`.
- `answer.value` is canoniek met punt (`'2.87'`). `answer.display` geeft de beoogde weergave met eindnullen (`'10,00'`, `'€ 2,60'` → `'2,60'`). Dat is presentatie, geen correctieregel.
- `instruction` is een publiek voorstel voor de antwoordinstructie per opgave. Voorbeelden: "Schrijf een getal. Gebruik een komma voor decimalen, bijvoorbeeld 0,45." of "Kies één antwoord." Hiermee vervalt de onjuiste algemene "Schrijf een heel getal." uit `language.mjs`.
- `data` bevat alleen zichtbare informatie. `features.numberRange` is een vaste tiergrens, geen afgeleide waarde.
- Alle leerlingteksten gebruiken al een decimale komma. `language.mjs` hoeft niets te vervangen; de regel (punt → komma tussen cijfers) doet geen kwaad.

**Benodigde schermonderdelen**

| Onderdeel | Nodig voor | Status |
|---|---|---|
| Decimaal antwoordveld: `inputmode="decimal"`, `instruction` tonen, komma toegestaan | alle `number`-opgaven | Nieuw; nu krijgen nieuwe IDs geen decimaal toetsenbord (zie voorbereiding §2) |
| Keuzeknoppen met labels (A–E) | `gelijkwaardig`, `vergelijken`, `kiezen`, `plaatsen`, `beoordelen`, `plaatswaarde` | Bestaat voor rk.g.002; nu alleen daar. Uitbreiden naar alle opgaven met `data.options`. Vijf opties bij rk.g.037 tier 5 `kiezen` |
| Getallenlijn met tekstlabels en letters | rk.g.037 `aflezen`, `stap`, `plaatsen` | `integer-line.mjs` hergebruiken; letters toevoegen (§6) |
| Uitleg na het antwoord | alle | Bestaat (`answer.explanation` in `check.mjs`) |
| Drie oplopende hints | alle | Bestaat (`answer.hints` in `session.mjs`) |
| Feedbackteksten | 40 nieuwe codes (§3) | Toevoegen aan `check.mjs → patterns` |

**Bevinding in `check.mjs` (voorstel, niet gewijzigd).** Een leerling kan een fout antwoord met een **punt** typen, zoals `0.743` bij 0,743 × 1000. Dan geeft `check()` als diagnose `notation-thousands-point` (743 met duizendtalpunt) in plaats van `zeros-appended`. Getypt met een komma gaat het goed. In de zware run gebeurde dit bij 2 225 van de 733 550 foutpatronen, alleen bij rk.g.042. Voorstel: die duizendtalregel niet toepassen als de invoer met `0.` begint.

## 8. Afwijkingen van de ontwerpbank (voorstellen)

| Punt | Ontwerpbank | Hier | Waarom |
|---|---|---|---|
| Antwoordtypen | alle vijf alleen `number` | ook `choice` bij gelijkwaardigheid, vergelijken/kiezen, plaatsen, beoordelen en plaatswaarde-effect | De taaktypen "equivalente eindige notatie", "decimale volgorde" en "foutieve afronding beoordelen" vragen een keuze. Bij een getypte waarde blijft herkennen onzichtbaar (ook genoemd in voorbereiding §1). |
| Voorkennis | g.036 ← g.003, g.024; g.042 ← g.010, g.013 enz. | `prerequisites: []` | Geen toegangspoort via niet-actieve IDs (voorbereiding §5). De relaties blijven ontwerpinformatie. |
| Labels | "Decimale … begrijpen", "Schalen met machten van tien" | "Kommagetallen …", "Vermenigvuldigen en delen door 10, 100 en 1000" | Woorden uit de opdracht en de klas. IDs en omschrijvingen blijven gelijk. Terugzetten kan in `meta.label`. |
| g.037 "decimale lijnpositie" | plaatsen | aflezen + stap + plaatsen uit 3–4 letters | Vrij plaatsen vraagt een besluit over de telhulp (§6); tot dan gedeeltelijk bewijs. |
| g.042 "verklaar plaatswaarde-effect" | verklaren | eindantwoord + keuze "op welke plaats komt het cijfer" | Een vrije verklaring is niet automatisch te controleren. De keuzevraag is een gedeeltelijke meting. |
| Plaatsingsprofiel | po6/po7 | tier 4–5 gaan verder (geheel deel tot 99, vier decimalen bij grenzen, leenketens) | Bedoeld voor consolidatie en vmbo-herhaling; geen leerjaarclaim. |
| Afronden | eindige waarden | alleen niet-negatief, half naar boven | Negatieve afronding vraagt eerst een conventie (voorbereiding §2). |
| Overlap | — | elke opgave bevat een kommagetal (getest) | Geen dubbel bewijs met gehele-getallenvaardigheden. |

## 9. Testverslag

Uitgevoerd op deze branch. De zware run en de browsertest op basis `e89018d`; na rebase op `89ebe1c` (geen Rekenlab-wijzigingen in main) opnieuw: standaardrun 7/7, model 123/123, beide distributiecontroles en `controleer.py` in orde.

| Test | Uitkomst |
|---|---|
| `KOMMA_N=3000 node --test bronnen/rekenlab/bouwronde2a/tests/kommagetallen.test.mjs` | **7 / 7 geslaagd**, ±100 s |
| Standaardrun (400 seeds, ±12 s) | 7 / 7 |
| `node --test bronnen/rekenlab/tests/model.test.mjs` (alle bestaande Rekenlab-tests, inclusief getalbegrip en plus/min) | 123 / 123 |
| `python3 bronnen/rekenlab/bouwronde1a/bouw.py --check` | 10 bron-/distributiebestanden in orde |
| `python3 bronnen/rekenlab/bouw-browser.py --check` | 26 browsermodules in orde |
| `python3 tools/controleer.py` | Alles in orde |
| `python3 tools/browsertest.py` | 68 pagina's in orde; alleen de twee bekende Schakelingenlab-meldingen (AGENTS.md §10) |

Aantallen uit de zware run:

| Controle | Aantal |
|---|---|
| Gegenereerde opgaven (5 vaardigheden × 5 tiers × 21 varianten × 3000 seeds) | 315 000 |
| Orakelantwoord = antwoordmodel én `check()` keurt het goed (ook met komma en eindnul) | 315 000 |
| Foute antwoorden fout gerekend (+0,001, elke foute optie, "onzin") | 471 762 + 315 000 |
| Foutpatronen: nooit goed, eenduidig herkend, onafhankelijk afgeleid | 733 550 |
| Waarvan met punt getypt botsend met `notation-thousands-point` (§7) | 2 225 (rk.g.042: 2 095 `zeros-appended`, 130 `one-step-only`) |
| Lekcontroles op `publicQuestion()` | 315 000 |
| Taalcontroles op leerlingteksten (opgave, instructie, hints, uitleg, opties, labels, tekstalternatief) | 2 641 632 |
| Structuurcontroles per tier | 45 000 |
| Paren kaal ↔ context met gelijke contentKey | 5 149 |

**De zeven testgroepen**
1. **Verplichte voorbeelden.** Alle voorbeelden uit de opdracht, via de kern, het orakel en de bestaande `check()`: 0,1 + 0,2 = 0,3; 0,7 > 0,65; 0,40 = 0,4; 2,5 + 0,37 = 2,87; 1 − 0,01 = 0,99; 0,37 × 100 = 37; 37 : 1000 = 0,037; 1,005 → 1,01; 9,995 → 10,00. Daarnaast 1,449 → 1,4 (niet via 1,45), 2,675 → 2,68 en 1,004 → 1,00.
2. **Hoofdtest per opgave.** Orakel = antwoordmodel; goed met komma, punt en eindnul; fout bij +0,001 en bij elke foute optie; determinisme; foutpatronen (§3); unieke opties; hints zonder antwoord; uitleg met antwoord; geen antwoord, begin, stap of index in `publicQuestion()`; komma in alle leerlingteksten; enkelvoud en meervoud; geen kapotte tekst; altijd een kommagetal; volledige kenmerken; `automatization: 'not-measured'`.
3. **Tierkenmerken.** Aantal decimalen, nullen, herhaald cijfer, nooit een 5 op tier 1, echt doorschuiven bij `carry`, echte stapjesvalkuil, aantal keer onthouden of lenen, niet-negatief, stapgrootte per tier.
4. **Dekking.** Alle bewijsstructuren bereikbaar op tier 3, 4 en 5; spreiding van inhoud tussen seeds.
5. **Context.** Context geeft geen nieuw bewijs.
6. **Getallenlijn.** Data volgen het 1b-contract; geen privévelden; labels blijven ongewijzigd door de 1b-formatter.
7. **Isolatie.** Ongeldige invoer wordt geweigerd. Er blijven 28 actieve vaardigheden; de actieve versie blijft 2.2.0; geen enkel bestand in `site/` verwijst naar `bouwronde2a`; de vorm komt overeen met 1b.

**Beperkingen**
- Tiers en verdeling zijn eigen didactische keuzes, niet met leerlingen beproefd. Een docent moet de taal en contexten in [voorbeelden.md](voorbeelden.md) beoordelen.
- Een eindantwoord toont de gebruikte strategie niet. `handig` meet afmaken van een voorgedane strategie, niet zelf kiezen.
- Eindnullen worden niet afgedwongen: bij "afronden op twee decimalen" telt 4,3 als goed voor 4,30, zoals de voorbereiding voorstelt. Het exacte aantal geschreven decimalen wordt dus niet gemeten.
- Bij keuzevragen met 3–4 opties kan een leerling raden; één antwoord zegt weinig.
- Er is geen browser- of mobiele test van deze vraagtypen gedaan: ze zijn nog niet in de app gekoppeld. De browsertest hierboven bewijst alleen dat de bestaande site ongewijzigd werkt.
- De nieuwe tests staan nog niet in `model.test.mjs`. Dat is bewust; Codex voegt ze toe bij integratie.

## 10. Wat Codex hierna moet doen (na goedkeuring van JT)

1. **Beoordelen:** tiers, varianten, `instruction`-teksten, coverage-sets en het voorstel voor rk.g.038 (§5). Beslis over plaatsen versus aflezen (§6) en over notatie van eindnullen.
2. **Versie 2.3.0 veilig invoeren:**
   - eerst een 2.2-fixture en de `v22Variants`-cohort vastleggen;
   - expliciete 2.2-dispatch;
   - oude versies weigeren de nieuwe IDs (voorbereiding §4).
3. **Registreren** in `skills.mjs`: `decimalRows`, `decimalPolicies` en een `prerequisiteFor` zonder externe fallback.
4. **Façade-dispatch** naar `makeDecimalQuestion`. De generator-ID volgt de 1a/1b-lijn (`rekenlab.getallen` of een eigen ID).
5. **Distributie:**
   - `bouwronde2a/` (en de gebruikte `optellen-aftrekken/gemeenschappelijk.mjs`) opnemen in `bouwronde1a/bouw.py`;
   - daarna `bouw-browser.py` draaien, zodat ook de `.js`-spiegels bestaan (MIME-valkuil).
6. **Interface** (§7):
   - decimaal antwoordveld met `inputmode="decimal"` en de `instruction`;
   - keuzeknoppen voor alle opgaven met opties;
   - lijn met tekstlabels en letters;
   - 40 feedbackteksten;
   - optioneel de `0.`-uitzondering in `check.mjs`.
7. **Tests:**
   - `import '../bouwronde2a/tests/kommagetallen.test.mjs';` toevoegen aan `model.test.mjs`;
   - G1/G2/G3-, contract-1.0- en browser- en mobiele regressies volgens voorbereiding §6;
   - een fysieke toetsenbordproef met komma op iPhone en Android.
8. **Pas daarna activeren**, alle vijf tegelijk, op de nieuwe standaardversie. Geen tussentijdse publicatie.
