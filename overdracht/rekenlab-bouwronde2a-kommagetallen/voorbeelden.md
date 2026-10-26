# Bouwronde 2a — steekproef van opgaven

Automatisch gemaakt met `node bronnen/rekenlab/bouwronde2a/voorbeelden.mjs` (seeds 1 en 2). Antwoorden staan hier wel; in de app gaan ze niet naar het scherm.

## rk.g.036 Decimale plaatswaarde

### Tier 1

*Eén decimaal: tienden (2,4). Samenstellen uit eenheden en tienden. 0,4 en 0,40 herkennen.*

| Variant | Opgave | Antwoord | Foutpatronen |
|---|---|---|---|
| cijferwaarde | Welke waarde heeft het cijfer 1 in 2,1? | 0,1 | digit-not-value, place-off-by-one, tenths-as-tens |
| cijferwaarde | Welke waarde heeft het cijfer 9 in 5,9? | 0,9 | digit-not-value, place-off-by-one, tenths-as-tens |
| samenstellen | Welk getal is 2 eenheden en 1 tiende? | 2,1 | — |
| samenstellen | Welk getal is 5 eenheden en 9 tienden? | 5,9 | — |
| gelijkwaardig | Welk getal is even groot als 2,2? — A: 0,22 · B: 2,02 · C: 22 · D: 2,20 | D: 2,20 | comma-shifted, zero-inserted, comma-ignored |
| gelijkwaardig | Welk getal is even groot als 5,3? — A: 5,30 · B: 5,03 · C: 53 · D: 0,53 | A: 5,30 | zero-inserted, comma-ignored, comma-shifted |

### Tier 2

*Twee decimalen: tienden en honderdsten, ook met 0 eenheden (0,57). Een lege tiendenplaats bij samenstellen (3,05). Geld als context.*

| Variant | Opgave | Antwoord | Foutpatronen |
|---|---|---|---|
| cijferwaarde | Welke waarde heeft het cijfer 9 in 2,19? | 0,09 | digit-not-value, place-off-by-one, place-off-by-one, tenths-as-tens |
| cijferwaarde | Welke waarde heeft het cijfer 8 in 5,98? | 0,08 | digit-not-value, place-off-by-one, place-off-by-one, tenths-as-tens |
| samenstellen | Welk getal is 1 eenheid, 9 tienden en 9 honderdsten? | 1,99 | — |
| samenstellen | Welk getal is 9 eenheden en 8 honderdsten? | 9,08 | zero-omitted |
| gelijkwaardig | Op een prijskaartje staat € 2,10. Welk bedrag is even groot? — A: 2,1 · B: 2,01 · C: 210 · D: 21 | A: 2,1 | zero-inserted, comma-ignored, comma-ignored |
| gelijkwaardig | Welk getal is even groot als 5,90? — A: 5,9 · B: 590 · C: 5,09 · D: 59 | A: 5,9 | comma-ignored, zero-inserted, comma-ignored |

### Tier 3

*Drie decimalen met een nul ertussen (4,072). Samenstellen met gaten en eenvoudig hergroeperen (1 tiende en 13 honderdsten). Eindnullen bij hele getallen (3 = 3,00).*

| Variant | Opgave | Antwoord | Foutpatronen |
|---|---|---|---|
| cijferwaarde | Welke waarde heeft het cijfer 1 in 2,109? | 0,1 | digit-not-value, place-off-by-one, tenths-as-tens |
| cijferwaarde | Welke waarde heeft het cijfer 6 in 5,906? | 0,006 | digit-not-value, place-off-by-one, place-off-by-one, tenths-as-tens |
| samenstellen | Welk getal is 1 tiende en 19 honderdsten? | 0,29 | no-regrouping |
| samenstellen | Welk getal is 8 eenheden, 6 tienden, 5 honderdsten en 9 duizendsten? | 8,659 | — |
| gelijkwaardig | Welk getal is even groot als 1,920? — A: 1,092 · B: 1,92 · C: 192 · D: 19,2 | B: 1,92 | zero-inserted, comma-ignored, comma-shifted |
| gelijkwaardig | Welk getal is even groot als 19? — A: 19,000 · B: 190 · C: 0,019 · D: 1,9 | A: 19,000 | comma-shifted, comma-shifted, comma-shifted |

### Tier 4

*Twee cijfers vóór de komma, drie erna (31,407). Delen in willekeurige volgorde. Een nul in het midden mag niet weg (1,050 = 1,05, niet 1,5).*

| Variant | Opgave | Antwoord | Foutpatronen |
|---|---|---|---|
| cijferwaarde | Welke waarde heeft het cijfer 1 in 29,109? | 0,1 | digit-not-value, place-off-by-one, tenths-as-tens |
| cijferwaarde | Welke waarde heeft het cijfer 6 in 57,906? | 0,006 | digit-not-value, place-off-by-one, place-off-by-one, tenths-as-tens |
| samenstellen | Welk getal is 1 eenheid en 19 tienden? | 2,9 | no-regrouping |
| samenstellen | Welk getal is 6 tienden, 9 duizendsten, 8 eenheden en 5 honderdsten? | 8,659 | order-as-given |
| gelijkwaardig | Welk getal is even groot als 5,010? — A: 5,01 · B: 5,1 · C: 5,001 · D: 50,1 | A: 5,01 | middle-zero-dropped, zero-inserted, comma-shifted |
| gelijkwaardig | Welk getal is even groot als 11,090? — A: 11,09 · B: 11,009 · C: 11,9 · D: 110,9 | A: 11,09 | zero-inserted, middle-zero-dropped, comma-shifted |

### Tier 5

*Hetzelfde cijfer op meerdere plaatsen (5,505): waarde per plaatsnaam. Hergroeperen over twee plaatsen. Aantallen in woorden (35 honderdsten = 0,35).*

| Variant | Opgave | Antwoord | Foutpatronen |
|---|---|---|---|
| cijferwaarde | Welke waarde heeft het cijfer op de plaats van de duizendsten in 1,222? | 0,002 | digit-not-value, place-off-by-one, place-off-by-one, tenths-as-tens |
| cijferwaarde | Welke waarde heeft het cijfer op de plaats van de duizendsten in 9,055? | 0,005 | digit-not-value, place-off-by-one, place-off-by-one, tenths-as-tens |
| samenstellen | Welk getal is 93 honderdsten? | 0,93 | — |
| samenstellen | Welk getal is 6 tienden, 9 duizendsten, 8 eenheden en 5 honderdsten? | 8,659 | order-as-given |
| gelijkwaardig | Welk getal is even groot als 936 duizendsten? — A: 9,36 · B: 0,0936 · C: 0,936 · D: 936 | C: 0,936 | place-off-by-one, place-off-by-one, unit-ignored |
| gelijkwaardig | Welk getal is even groot als 992 duizendsten? — A: 0,992 · B: 0,0992 · C: 9,92 · D: 992 | A: 0,992 | place-off-by-one, place-off-by-one, unit-ignored |

**Voorbeeld hints en uitleg (tier 3, cijferwaarde):** Welke waarde heeft het cijfer 4 in 8,804?

1. Na de komma komen eerst de tienden, dan de honderdsten, dan de duizendsten.
2. Op welke plaats na de komma staat de 4?
3. Schrijf het cijfer op die plaats en zet op de andere plaatsen een 0. Bijvoorbeeld: 3 tienden is 0,3.

Uitleg: De 4 staat op de plaats van de duizendsten. De waarde is 4 duizendsten = 0,004.

## rk.g.037 Kommagetallen vergelijken en plaatsen

### Tier 1

*Eén decimaal (0,3 en 0,7; 2,1 en 1,9). Lijn van 0 tot 1 in stappen van 0,1 met 0,5 als extra label.*

| Variant | Opgave | Antwoord | Foutpatronen |
|---|---|---|---|
| vergelijken | Vul <, = of > in: 1,9 … 1,8 | >: > | symbol-direction |
| vergelijken | Vul <, = of > in: 10,4 … 9,8 | >: > | symbol-direction |
| kiezen | Welk getal is het kleinst? Kies een antwoord. — A: 0,3 · B: 0,1 · C: 0,4 | B: 0,1 | direction-confusion |
| kiezen | Welk getal is het grootst? Kies een antwoord. — A: 3,7 · B: 3,5 · C: 3,1 | A: 3,7 | direction-confusion |
| aflezen | Welk getal hoort bij de pijl? — lijn: 10 intervallen, labels 0→0, 5→0,5, 10→1, pijl bij 9 | 0,9 | interval-off-by-one, interval-off-by-one |
| aflezen | Welk getal hoort bij de pijl? — lijn: 10 intervallen, labels 0→8, 5→8,5, 10→9, pijl bij 7 | 8,7 | interval-off-by-one, interval-off-by-one |
| stap | Hoe groot is één stap tussen twee streepjes naast elkaar? — lijn: 10 intervallen, labels 0→0, 10→1 | 0,1 | difference-not-divided |
| stap | Hoe groot is één stap tussen twee streepjes naast elkaar? — lijn: 10 intervallen, labels 0→8, 10→9 | 0,1 | difference-not-divided |
| plaatsen | Bij welke letter hoort 0,9? Kies een letter. — A: A · B: B · C: C · D: D — lijn: 10 intervallen, labels 0→0, 5→0,5, 10→1, letters A@1 B@3 C@8 D@9 | D: D | interval-off-by-one |
| plaatsen | Bij welke letter hoort 8,7? Kies een letter. — A: A · B: B · C: C · D: D — lijn: 10 intervallen, labels 0→8, 5→8,5, 10→9, letters A@3 B@6 C@7 D@8 | C: C | interval-off-by-one, interval-off-by-one |

### Tier 2

*Eén tegen twee decimalen: 0,7 en 0,65, 0,4 en 0,40, 0,05 en 0,5. Lijn met stap 0,1, 0,2 of 0,05, niet altijd vanaf 0.*

| Variant | Opgave | Antwoord | Foutpatronen |
|---|---|---|---|
| vergelijken | Vul <, = of > in: 1,9 … 1,89 | >: > | decimal-part-as-whole |
| vergelijken | Vul <, = of > in: 9,08 … 9,8 | <: < | decimal-part-as-whole |
| kiezen | Welk getal is het kleinst? Kies een antwoord. — A: 0,145 · B: 0,84 · C: 0,2 | A: 0,145 | direction-confusion, decimal-part-as-whole |
| kiezen | Welk getal is het grootst? Kies een antwoord. — A: 3,873 · B: 3,53 · C: 3,9 | C: 3,9 | decimal-part-as-whole, direction-confusion |
| aflezen | Welk getal hoort bij de pijl? — lijn: 10 intervallen, labels 0→1, 5→1,5, 10→2, pijl bij 9 | 1,9 | interval-off-by-one, interval-off-by-one |
| aflezen | Welk getal hoort bij de pijl? — lijn: 5 intervallen, labels 0→0,8, 5→1,8, pijl bij 4 | 1,6 | interval-off-by-one, interval-off-by-one, assumed-step-tenth |
| stap | Hoe groot is één stap tussen twee streepjes naast elkaar? — lijn: 10 intervallen, labels 0→1, 10→2 | 0,1 | difference-not-divided |
| stap | Hoe groot is één stap tussen twee streepjes naast elkaar? — lijn: 5 intervallen, labels 0→0,8, 5→1,8 | 0,2 | difference-not-divided, assumed-unit-step |
| plaatsen | Bij welke letter hoort 1,9? Kies een letter. — A: A · B: B · C: C · D: D — lijn: 10 intervallen, labels 0→1, 5→1,5, 10→2, letters A@1 B@3 C@8 D@9 | D: D | interval-off-by-one |
| plaatsen | Bij welke letter hoort 1,6? Kies een letter. — A: A · B: B · C: C — lijn: 5 intervallen, labels 0→0,8, 5→1,8, letters A@2 B@3 C@4 | C: C | interval-off-by-one |

### Tier 3

*Tot drie decimalen met nullen (0,305 en 0,35). Lijn binnen één tiende, stap 0,01, 0,02 of 0,05.*

| Variant | Opgave | Antwoord | Foutpatronen |
|---|---|---|---|
| vergelijken | Vul <, = of > in: 1,92 … 1,920 | =: = | trailing-zero-larger |
| vergelijken | Vul <, = of > in: 9,08 … 9,8 | <: < | decimal-part-as-whole |
| kiezen | Welk getal is het kleinst? Kies een antwoord. — A: 0,145 · B: 0,5 · C: 0,84 · D: 0,2 | A: 0,145 | direction-confusion, decimal-part-as-whole |
| kiezen | Welk getal is het grootst? Kies een antwoord. — A: 3,53 · B: 3,873 · C: 3,51 · D: 3,9 | D: 3,9 | decimal-part-as-whole, direction-confusion |
| aflezen | Welk getal hoort bij de pijl? — lijn: 10 intervallen, labels 0→0,6, 10→0,7, pijl bij 9 | 0,69 | interval-off-by-one, interval-off-by-one, assumed-step-tenth |
| aflezen | Welk getal hoort bij de pijl? — lijn: 5 intervallen, labels 0→4,9, 5→5, pijl bij 4 | 4,98 | interval-off-by-one, interval-off-by-one, assumed-step-tenth, assumed-unit-step |
| stap | Hoe groot is één stap tussen twee streepjes naast elkaar? — lijn: 10 intervallen, labels 2→0,62, 8→0,68 | 0,01 | difference-not-divided |
| stap | Hoe groot is één stap tussen twee streepjes naast elkaar? — lijn: 5 intervallen, labels 0→4,9, 5→5 | 0,02 | difference-not-divided, assumed-unit-step |
| plaatsen | Bij welke letter hoort 0,69? Kies een letter. — A: A · B: B · C: C · D: D — lijn: 10 intervallen, labels 0→0,6, 10→0,7, letters A@1 B@2 C@8 D@9 | D: D | interval-off-by-one |
| plaatsen | Bij welke letter hoort 4,98? Kies een letter. — A: A · B: B · C: C · D: D — lijn: 5 intervallen, labels 0→4,9, 5→5, letters A@1 B@2 C@3 D@4 | D: D | interval-off-by-one |

### Tier 4

*Twee cijfers vóór de komma en gelijk begin (12,48 en 12,479). Lijn met stap 0,25, 0,025 of 0,005 en alleen de eindpunten als label.*

| Variant | Opgave | Antwoord | Foutpatronen |
|---|---|---|---|
| vergelijken | Vul <, = of > in: 19,92 … 19,920 | =: = | trailing-zero-larger |
| vergelijken | Vul <, = of > in: 99,08 … 99,8 | <: < | decimal-part-as-whole |
| kiezen | Welk getal is het kleinst? Kies een antwoord. — A: 10,145 · B: 10,5 · C: 10,84 · D: 10,2 | A: 10,145 | direction-confusion, decimal-part-as-whole |
| kiezen | Welk getal is het grootst? Kies een antwoord. — A: 13,53 · B: 13,873 · C: 13,51 · D: 13,9 | D: 13,9 | decimal-part-as-whole, direction-confusion |
| aflezen | Welk getal hoort bij de pijl? — lijn: 4 intervallen, labels 0→5,75, 4→6,75, pijl bij 3 | 6,5 | interval-off-by-one, interval-off-by-one, assumed-step-tenth, assumed-unit-step |
| aflezen | Welk getal hoort bij de pijl? — lijn: 8 intervallen, labels 0→2,825, 8→3,025, pijl bij 4 | 2,925 | interval-off-by-one, interval-off-by-one, assumed-step-tenth, assumed-unit-step |
| stap | Hoe groot is één stap tussen twee streepjes naast elkaar? — lijn: 4 intervallen, labels 0→5,75, 4→6,75 | 0,25 | difference-not-divided, assumed-unit-step, interval-off-by-one |
| stap | Hoe groot is één stap tussen twee streepjes naast elkaar? — lijn: 8 intervallen, labels 2→2,875, 6→2,975 | 0,025 | difference-not-divided, assumed-unit-step, interval-off-by-one |
| plaatsen | Bij welke letter hoort 2,6? Kies een letter. — A: A · B: B · C: C — lijn: 4 intervallen, labels 0→2,55, 4→2,65, letters A@1 B@2 C@3 | B: B | interval-off-by-one, interval-off-by-one |
| plaatsen | Bij welke letter hoort 2,925? Kies een letter. — A: A · B: B · C: C · D: D — lijn: 8 intervallen, labels 0→2,825, 8→3,025, letters A@1 B@3 C@4 D@5 | C: C | interval-off-by-one, interval-off-by-one, assumed-step-tenth |

### Tier 5

*Contexten met maten en geld; vijf getallen kiezen. Lijn met stap 0,001 tot 0,005 over een heel getal heen (1,996 tot 2,004).*

| Variant | Opgave | Antwoord | Foutpatronen |
|---|---|---|---|
| vergelijken | Vul <, = of > in: 92,918 … 92,92 | <: < | decimal-part-as-whole |
| vergelijken | Pak A weegt 8,681 kg en pak B weegt 8,686 kg. Vul <, = of > in: pak A … pak B. | <: < | symbol-direction |
| kiezen | Welk getal is het kleinst? Kies een antwoord. — A: 10,84 · B: 10,2 · C: 10,6 · D: 10,5 · E: 10,145 | E: 10,145 | direction-confusion, decimal-part-as-whole |
| kiezen | Welk getal is het grootst? Kies een antwoord. — A: 13,873 · B: 13,9 · C: 13,51 · D: 13,53 · E: 13,4 | B: 13,9 | decimal-part-as-whole, direction-confusion |
| aflezen | Welk getal hoort bij de pijl? — lijn: 4 intervallen, labels 0→8,998, 4→9,002, pijl bij 3 | 9,001 | interval-off-by-one, interval-off-by-one, assumed-step-tenth |
| aflezen | Welk getal hoort bij de pijl? — lijn: 10 intervallen, labels 0→7,99, 10→8,01, pijl bij 7 | 8,004 | interval-off-by-one, interval-off-by-one, assumed-step-tenth, assumed-unit-step |
| stap | Hoe groot is één stap tussen twee streepjes naast elkaar? — lijn: 4 intervallen, labels 0→8,998, 4→9,002 | 0,001 | difference-not-divided |
| stap | Hoe groot is één stap tussen twee streepjes naast elkaar? — lijn: 10 intervallen, labels 2→7,994, 8→8,006 | 0,002 | difference-not-divided, assumed-unit-step |
| plaatsen | Bij welke letter hoort 4,001? Kies een letter. — A: A · B: B · C: C · D: D — lijn: 8 intervallen, labels 0→3,996, 8→4,004, letters A@1 B@3 C@5 D@6 | C: C | interval-off-by-one |
| plaatsen | Bij welke letter hoort 8,004? Kies een letter. — A: A · B: B · C: C · D: D — lijn: 10 intervallen, labels 0→7,99, 10→8,01, letters A@3 B@6 C@7 D@8 | C: C | interval-off-by-one, interval-off-by-one |

**Voorbeeld hints en uitleg (tier 3, vergelijken):** Vul <, = of > in: 8,519 … 8,523

1. Vergelijk eerst de hele getallen vóór de komma.
2. Zijn die gelijk? Vergelijk dan de tienden, daarna de honderdsten. Meer cijfers na de komma betekent niet groter.
3. Maak de getallen even lang door nullen achteraan toe te voegen. Bijvoorbeeld 0,7 = 0,70.

Uitleg: Maak ze even lang: 8,519 en 8,523. Vergelijk plaats voor plaats. Dus 8,519 < 8,523.

## rk.g.038 Kommagetallen afronden

### Tier 1

*Twee decimalen naar één decimaal (3,47 → 3,5). Het beslissende cijfer is nooit 5; er schuift niets door.*

| Variant | Opgave | Antwoord | Foutpatronen |
|---|---|---|---|
| afronden | Rond 9,83 af op één decimaal. | 9,8 | always-up, wrong-place |
| afronden | Rond 6,59 af op één decimaal. | 6,6 | truncate, wrong-place |
| grensgeval | Rond 9,84 af op één decimaal. | 9,8 | always-up, wrong-place |
| grensgeval | Rond 6,56 af op één decimaal. | 6,6 | truncate, wrong-place |
| beoordelen | Daan rondt 9,83 af op één decimaal. Het antwoord is 9,9. Klopt dat? — A: Ja, dat klopt. · B: Nee, het moet 9,8 zijn. · C: Nee, het moet 10 zijn. · D: Nee, het moet 9,83 zijn. | B: Nee, het moet 9,8 zijn. | error-not-noticed, wrong-place, wrong-place |
| beoordelen | Milan rondt 6,59 af op één decimaal. Het antwoord is 6,5. Klopt dat? — A: Nee, het moet 7 zijn. · B: Nee, het moet 6,59 zijn. · C: Nee, het moet 6,6 zijn. · D: Ja, dat klopt. | C: Nee, het moet 6,6 zijn. | wrong-place, wrong-place, error-not-noticed |
| grens | Welk getal met twee decimalen is het kleinste getal dat afgerond op één decimaal 2,1 wordt? | 2,05 | boundary-exclusive, target-itself, below-boundary |
| grens | Welk getal met twee decimalen is het kleinste getal dat afgerond op één decimaal 5,9 wordt? | 5,85 | boundary-exclusive, target-itself, below-boundary |

### Tier 2

*Ook naar een heel getal (6,8 → 7). Precies een 5 als beslissend cijfer (2,45 → 2,5).*

| Variant | Opgave | Antwoord | Foutpatronen |
|---|---|---|---|
| afronden | Rond 8,9 af op een heel getal. | 9 | truncate |
| afronden | Rond 8,65 af op één decimaal. | 8,7 | five-down, wrong-place |
| grensgeval | Rond 8,5 af op een heel getal. | 9 | five-down |
| grensgeval | Rond 8,65 af op één decimaal. | 8,7 | five-down, wrong-place |
| beoordelen | Jesse rondt 8,9 af op een heel getal. Het antwoord is 8. Klopt dat? — A: Nee, het moet 9 zijn. · B: Nee, het moet 8,9 zijn. · C: Nee, het moet 10 zijn. · D: Ja, dat klopt. | A: Nee, het moet 9 zijn. | wrong-place, error-not-noticed |
| beoordelen | Milan rondt 8,65 af op één decimaal. Het antwoord is 8,6. Klopt dat? — A: Ja, dat klopt. · B: Nee, het moet 9 zijn. · C: Nee, het moet 8,7 zijn. · D: Nee, het moet 8,65 zijn. | C: Nee, het moet 8,7 zijn. | error-not-noticed, wrong-place, wrong-place |
| grens | Welk getal met twee decimalen is het kleinste getal dat afgerond op één decimaal 2,1 wordt? | 2,05 | boundary-exclusive, target-itself, below-boundary |
| grens | Welk getal met twee decimalen is het kleinste getal dat afgerond op één decimaal 5,9 wordt? | 5,85 | boundary-exclusive, target-itself, below-boundary |

### Tier 3

*Drie decimalen naar één of twee. Doorschuiven over een 9 (3,996 → 4,00). Stapjesvalkuil (2,349 → 2,3, niet 2,4).*

| Variant | Opgave | Antwoord | Foutpatronen |
|---|---|---|---|
| afronden | Rond 9,846 af op één decimaal. | 9,8 | chain-rounding, wrong-place, wrong-place |
| afronden | Rond 3,159 af op één decimaal. | 3,2 | five-down, wrong-place, wrong-place |
| grensgeval | Rond 9,805 af op twee decimalen. | 9,81 | five-down |
| grensgeval | Rond 6,599 af op twee decimalen. | 6,60 | truncate, carry-dropped |
| beoordelen | Daan rondt 9,846 af op één decimaal. Het antwoord is 9,9. Klopt dat? — A: Ja, dat klopt. · B: Nee, het moet 9,8 zijn. · C: Nee, het moet 10 zijn. · D: Nee, het moet 9,85 zijn. | B: Nee, het moet 9,8 zijn. | error-not-noticed, wrong-place, wrong-place |
| beoordelen | Lotte rondt 3,159 af op één decimaal. Het antwoord is 3,1. Klopt dat? — A: Ja, dat klopt. · B: Nee, het moet 3,2 zijn. · C: Nee, het moet 3 zijn. · D: Nee, het moet 3,16 zijn. | B: Nee, het moet 3,2 zijn. | error-not-noticed, wrong-place, wrong-place |
| grens | Welk getal met twee decimalen is het kleinste getal dat afgerond op één decimaal 1,9 wordt? | 1,85 | boundary-exclusive, target-itself, below-boundary |
| grens | Welk getal met drie decimalen is het kleinste getal dat afgerond op twee decimalen 9,82 wordt? | 9,815 | boundary-exclusive, target-itself, below-boundary |

### Tier 4

*Geheel deel tot 99. Precies halve gevallen op twee decimalen (1,005 → 1,01). Grenzen met vier decimalen.*

| Variant | Opgave | Antwoord | Foutpatronen |
|---|---|---|---|
| afronden | Rond 92,846 af op één decimaal. | 92,8 | chain-rounding, wrong-place, wrong-place |
| afronden | Rond 65,5995 af op twee decimalen. | 65,60 | truncate, carry-dropped |
| grensgeval | Rond 92,805 af op twee decimalen. | 92,81 | five-down |
| grensgeval | Rond 65,5995 af op twee decimalen. | 65,60 | truncate, carry-dropped |
| beoordelen | Daan rondt 92,846 af op één decimaal. Het antwoord is 92,9. Klopt dat? — A: Ja, dat klopt. · B: Nee, het moet 92,8 zijn. · C: Nee, het moet 93 zijn. · D: Nee, het moet 92,85 zijn. | B: Nee, het moet 92,8 zijn. | error-not-noticed, wrong-place, wrong-place |
| beoordelen | Ayla rondt 65,5995 af op twee decimalen. Het antwoord is 65,59. Klopt dat? — A: Nee, het moet 65,50 zijn. · B: Nee, het moet 65,61 zijn. · C: Nee, het moet 65,60 zijn. · D: Ja, dat klopt. | C: Nee, het moet 65,60 zijn. | carry-dropped, error-not-noticed |
| grens | Welk getal met drie decimalen is het kleinste getal dat afgerond op één decimaal 19,9 wordt? | 19,850 | boundary-exclusive, target-itself, below-boundary |
| grens | Welk getal met vier decimalen is het kleinste getal dat afgerond op twee decimalen 99,82 wordt? | 99,8150 | boundary-exclusive, target-itself, below-boundary |

### Tier 5

*Afronden op 0 tot 3 decimalen. Doorschuiven over het hele getal heen (9,995 → 10,00; 19,96 → 20,0).*

| Variant | Opgave | Antwoord | Foutpatronen |
|---|---|---|---|
| afronden | Rond 92,493 af op een heel getal. | 92 | chain-rounding, wrong-place |
| afronden | Rond 51,2646 af op twee decimalen. | 51,26 | chain-rounding, wrong-place, wrong-place |
| grensgeval | Rond 92,805 af op twee decimalen. | 92,81 | five-down |
| grensgeval | Rond 69,9996 af op drie decimalen. | 70,000 | truncate, carry-dropped |
| beoordelen | Daan rondt 92,493 af op een heel getal. Het antwoord is 93. Klopt dat? — A: Ja, dat klopt. · B: Nee, het moet 92 zijn. · C: Nee, het moet 91 zijn. · D: Nee, het moet 92,5 zijn. | B: Nee, het moet 92 zijn. | error-not-noticed, wrong-place |
| beoordelen | Daan rondt 51,2646 af op twee decimalen. Het antwoord is 51,26. Klopt dat? — A: Ja, dat klopt. · B: Nee, het moet 51,265 zijn. · C: Nee, het moet 51,27 zijn. · D: Nee, het moet 51,3 zijn. | A: Ja, dat klopt. | correct-rejected, correct-rejected, correct-rejected |
| grens | Welk getal met drie decimalen is het kleinste getal dat afgerond op één decimaal 19,9 wordt? | 19,850 | boundary-exclusive, target-itself, below-boundary |
| grens | Welk getal met vier decimalen is het kleinste getal dat afgerond op twee decimalen 99,82 wordt? | 99,8150 | boundary-exclusive, target-itself, below-boundary |

**Voorbeeld hints en uitleg (tier 3, afronden):** Rond 4,575 af op twee decimalen.

1. Zoek de laatste plaats die je mag houden: de honderdsten.
2. Kijk alleen naar het cijfer direct rechts daarvan. Is het vijf of meer, dan rond je naar boven af. Rond niet in stapjes af.
3. Alle cijfers rechts daarvan vallen weg. Wordt een negen een tien? Dan schuift er één door naar links.

Uitleg: Bij afronden op twee decimalen kijk je naar het cijfer direct rechts daarvan: 5. Dat is 5 of meer, dus naar boven. 4,575 wordt 4,58.

## rk.g.039 Kommagetallen optellen en aftrekken

### Tier 1

*Eén decimaal, zonder over een heel getal te gaan (2,5 + 1,3; 4,8 − 2,3).*

| Variant | Opgave | Antwoord | Foutpatronen |
|---|---|---|---|
| optellen | 4,4 + 3,3 = … | 7,7 | — |
| optellen | 5,8 + 2,1 = … | 7,9 | — |
| aftrekken | 3,8 − 1,4 = … | 2,4 | difference-as-sum |
| aftrekken | 9,5 − 8,4 = … | 1,1 | difference-as-sum |
| ontbrekend | 4,3 − … = 2,1 | 2,2 | wrong-inverse |
| ontbrekend | 2,5 + … = 5,7 | 3,2 | operation-swap |
| handig | Reken handig. Vul in: 17,3 − 8,9 = 17,3 − 9 + … | 0,1 | rounded-number, full-difference, part-already-used |
| handig | Reken handig. Vul in: 7,7 + 6,2 = 8 + 6,2 − … | 0,3 | rounded-number, full-sum, part-already-used |
| context | Je hebt € 4,30. Je koopt een tijdschrift van € 2,20. Hoeveel euro houd je over? | 2,10 | difference-as-sum |
| context | Een broodje kost € 2,50 en een drankje € 3,20. Hoeveel euro kost dat samen? | 5,70 | — |

### Tier 2

*Eén decimaal over een heel getal heen (0,8 + 0,7; 2,3 − 0,6). Geld met twee decimalen.*

| Variant | Opgave | Antwoord | Foutpatronen |
|---|---|---|---|
| optellen | 9,26 + 2,01 = … | 11,27 | carry-forgotten |
| optellen | 6,5 + 8,9 = … | 15,4 | decimal-part-as-whole, carry-forgotten |
| aftrekken | 8,3 − 3,6 = … | 4,7 | smaller-from-larger, borrow-not-reduced, difference-as-sum |
| aftrekken | 9,7 − 5,9 = … | 3,8 | smaller-from-larger, borrow-not-reduced, difference-as-sum |
| ontbrekend | … − 8,75 = 0,59 | 9,34 | wrong-inverse, carry-forgotten |
| ontbrekend | 5,9 + … = 12,7 | 6,8 | operation-swap |
| handig | Reken handig. Vul in: 17,3 − 8,9 = 17,3 − 9 + … | 0,1 | rounded-number, full-difference, part-already-used |
| handig | Reken handig. Vul in: 7,7 + 6,2 = 8 + 6,2 − … | 0,3 | rounded-number, full-sum, part-already-used |
| context | Je hebt € 9,34. Je koopt een tijdschrift van € 8,75. Hoeveel euro houd je over? | 0,59 | smaller-from-larger, borrow-not-reduced, difference-as-sum |
| context | Je fietst eerst 5,9 kilometer en daarna nog 6,8 kilometer. Hoeveel kilometer fiets je in totaal? | 12,7 | decimal-part-as-whole, carry-forgotten |

### Tier 3

*Ongelijk aantal decimalen (2,5 + 0,37; 3,4 − 1,25) en van een heel getal af (1 − 0,01). Gelijke lengte met onthouden (2,65 + 0,48).*

| Variant | Opgave | Antwoord | Foutpatronen |
|---|---|---|---|
| optellen | 0,91 + 2,1 = … | 3,01 | misaligned, decimal-part-as-whole, carry-forgotten |
| optellen | 0,82 + 9,9 = … | 10,72 | misaligned, decimal-part-as-whole, carry-forgotten |
| aftrekken | 9 − 8,36 = … | 0,64 | digit-brought-down, borrow-not-reduced, difference-as-sum |
| aftrekken | 9,93 − 8,34 = … | 1,59 | smaller-from-larger, borrow-not-reduced, difference-as-sum |
| ontbrekend | 9,4 − … = 1,61 | 7,79 | wrong-inverse, digit-brought-down, smaller-from-larger, borrow-not-reduced |
| ontbrekend | … + 8,39 = 14,95 | 6,56 | operation-swap, smaller-from-larger |
| handig | Reken handig. Vul in: 17,31 − 8,99 = 17,31 − 9 + … | 0,01 | rounded-number, full-difference, part-already-used |
| handig | Reken handig. Vul in: 7,95 + 5,91 = 8 + 5,91 − … | 0,05 | rounded-number, full-sum, part-already-used |
| context | Een plank is 9,4 meter lang. Je zaagt er 7,79 meter af. Hoeveel meter blijft er over? | 1,61 | digit-brought-down, smaller-from-larger, borrow-not-reduced, difference-as-sum |
| context | Een broodje kost € 6,56 en een drankje € 8,39. Hoeveel euro kost dat samen? | 14,95 | carry-forgotten |

### Tier 4

*Twee en drie decimalen met nullen en meerdere keren onthouden of lenen (4,08 + 2,975; 10 − 3,047).*

| Variant | Opgave | Antwoord | Foutpatronen |
|---|---|---|---|
| optellen | 9,265 + 1,995 = … | 11,26 | decimal-part-as-whole, carry-forgotten |
| optellen | 6,871 + 9,08 = … | 15,951 | misaligned, carry-forgotten |
| aftrekken | 19 − 17,725 = … | 1,275 | digit-brought-down, borrow-not-reduced, difference-as-sum |
| aftrekken | 9,086 − 5,368 = … | 3,718 | smaller-from-larger, borrow-not-reduced, difference-as-sum |
| ontbrekend | 9,08 − … = 5,539 | 3,541 | wrong-inverse, digit-brought-down, smaller-from-larger, borrow-not-reduced |
| ontbrekend | … + 8,06 = 13,922 | 5,862 | operation-swap |
| handig | Reken handig. Vul in: 17,314 − 8,999 = 17,314 − 9 + … | 0,001 | rounded-number, full-difference, part-already-used |
| handig | Reken handig. Vul in: 7,991 + 5,875 = 8 + 5,875 − … | 0,009 | rounded-number, full-sum, part-already-used |
| context | Een plank is 9,08 meter lang. Je zaagt er 3,541 meter af. Hoeveel meter blijft er over? | 5,539 | digit-brought-down, smaller-from-larger, borrow-not-reduced, difference-as-sum |
| context | Je fietst eerst 5,862 kilometer en daarna nog 8,06 kilometer. Hoeveel kilometer fiets je in totaal? | 13,922 | misaligned, carry-forgotten |

### Tier 5

*Grotere getallen en lange leenketens (12,005 − 3,99; 20 − 0,125). Handig rekenen met drie termen (2,75 + 3,8 + 0,25).*

| Variant | Opgave | Antwoord | Foutpatronen |
|---|---|---|---|
| optellen | 1,194 + 11,651 = … | 12,845 | carry-forgotten |
| optellen | 9,917 + 27,069 = … | 36,986 | carry-forgotten |
| aftrekken | 92,009 − 74,55 = … | 17,459 | smaller-from-larger, borrow-not-reduced, zero-skipped, difference-as-sum |
| aftrekken | 99,008 − 64,939 = … | 34,069 | smaller-from-larger, borrow-not-reduced, zero-skipped, difference-as-sum |
| ontbrekend | 93,08 − … = 63,125 | 29,955 | wrong-inverse, digit-brought-down, smaller-from-larger, borrow-not-reduced |
| ontbrekend | … + 49,592 = 57,828 | 8,236 | operation-swap, smaller-from-larger, borrow-not-reduced |
| handig | Reken handig. Vul in: 12,37 − 8,91 = 12,37 − 9 + … | 0,09 | rounded-number, full-difference, part-already-used |
| handig | Reken handig. Vul in: 8,16 + 5,69 + 0,84 = … + 5,69 | 9 | full-sum, carry-forgotten |
| context | Een wandelroute is 93,08 kilometer lang. Je hebt al 29,955 kilometer gelopen. Hoeveel kilometer moet je nog? | 63,125 | digit-brought-down, smaller-from-larger, borrow-not-reduced, difference-as-sum |
| context | Een vrachtwagen laadt 8,236 ton zand en daarna 49,592 ton grind. Hoeveel ton is dat samen? | 57,828 | carry-forgotten |

**Voorbeeld hints en uitleg (tier 3, optellen):** 8,27 + 4,76 = …

1. Zet de getallen onder elkaar met de komma recht onder de komma.
2. Vul lege plaatsen aan met een 0, zodat beide getallen evenveel decimalen hebben.
3. Tel per plaats op, van rechts naar links. Bij 10 of meer gaat er 1 naar links.

Uitleg: Onder elkaar met de komma's recht: 8,27 en 4,76. 8,27 + 4,76 = 13,03. Controle: 13,03 − 4,76 = 8,27.

## rk.g.042 Vermenigvuldigen en delen door 10, 100 en 1000

### Tier 1

*Maal en gedeeld door 10 met één decimaal (3,7 × 10 = 37; 45 : 10 = 4,5).*

| Variant | Opgave | Antwoord | Foutpatronen |
|---|---|---|---|
| maal | 9,2 × 10 = … | 92 | zeros-appended, wrong-direction, wrong-count |
| maal | 9,9 × 10 = … | 99 | zeros-appended, wrong-direction, wrong-count |
| delen | 919 : 10 = … | 91,9 | wrong-direction, wrong-count |
| delen | 991 : 10 = … | 99,1 | wrong-direction, wrong-count |
| ontbrekend | 919 : … = 91,9 | 10 | count-off-by-one |
| ontbrekend | 8,4 × … = 84 | 10 | count-off-by-one |
| plaatswaarde | In 0,92 staat de 2 op de plaats van de honderdsten. Je rekent 0,92 : 10. Op welke plaats staat de 2 dan? — A: honderdsten · B: tienden · C: duizendsten · D: tienduizendsten | C: duizendsten | digit-stays, wrong-direction, count-off-by-one |
| plaatswaarde | In 0,84 staat de 4 op de plaats van de honderdsten. Je rekent 0,84 × 10. Op welke plaats staat de 4 dan? — A: tienden · B: honderdsten · C: eenheden · D: duizendsten | A: tienden | digit-stays, count-off-by-one, wrong-direction |

### Tier 2

*Ook 100: 0,37 × 100 = 37; 4,5 × 100 = 450 (nullen aanvullen); 370 : 100 = 3,7.*

| Variant | Opgave | Antwoord | Foutpatronen |
|---|---|---|---|
| maal | 9,2 × 10 = … | 92 | zeros-appended, wrong-direction, wrong-count |
| maal | 8,4 × 100 = … | 840 | zeros-appended, wrong-direction, wrong-count, wrong-count |
| delen | 9,3 : 10 = … | 0,93 | wrong-direction, wrong-count |
| delen | 839 : 100 = … | 8,39 | wrong-direction, wrong-count, wrong-count |
| ontbrekend | 5,9 : … = 0,59 | 10 | count-off-by-one |
| ontbrekend | 6,9 × … = 690 | 100 | count-off-by-one, count-off-by-one |
| plaatswaarde | In 0,92 staat de 2 op de plaats van de honderdsten. Je rekent 0,92 : 10. Op welke plaats staat de 2 dan? — A: honderdsten · B: tienden · C: duizendsten · D: tienduizendsten | C: duizendsten | digit-stays, wrong-direction, count-off-by-one |
| plaatswaarde | In 0,84 staat de 4 op de plaats van de honderdsten. Je rekent 0,84 × 100. Op welke plaats staat de 4 dan? — A: eenheden · B: honderdsten · C: tienden · D: tienduizendsten | A: eenheden | digit-stays, count-off-by-one, wrong-direction |

### Tier 3

*Ook 1000 en nullen na de komma: 37 : 1000 = 0,037; 2,5 × 1000 = 2500; 0,04 × 100 = 4.*

| Variant | Opgave | Antwoord | Foutpatronen |
|---|---|---|---|
| maal | 0,936 × 10 = … | 9,36 | zeros-appended, wrong-direction, wrong-count |
| maal | 8,4 × 100 = … | 840 | zeros-appended, wrong-direction, wrong-count, wrong-count |
| delen | 936 : 10 = … | 93,6 | wrong-direction, wrong-count |
| delen | 8,4 : 100 = … | 0,084 | wrong-direction, wrong-count, wrong-count |
| ontbrekend | 91 : … = 9,1 | 10 | count-off-by-one |
| ontbrekend | … × 1 000 = 586 | 0,586 | wrong-inverse, wrong-count, wrong-count |
| plaatswaarde | In 0,926 staat de 6 op de plaats van de duizendsten. Je rekent 0,926 : 10. Op welke plaats staat de 6 dan? — A: duizendsten · B: tienduizendsten · C: honderdsten | B: tienduizendsten | digit-stays, wrong-direction |
| plaatswaarde | In 0,839 staat de 3 op de plaats van de honderdsten. Je rekent 0,839 × 1 000. Op welke plaats staat de 3 dan? — A: tientallen · B: eenheden · C: honderdsten | A: tientallen | count-off-by-one, digit-stays |

### Tier 4

*Nullen aan beide kanten: 0,006 × 1000 = 6; 0,305 × 100 = 30,5; 5 : 1000 = 0,005; 60,2 : 100 = 0,602.*

| Variant | Opgave | Antwoord | Foutpatronen |
|---|---|---|---|
| maal | 0,08 × 100 = … | 8 | zeros-appended, wrong-direction, wrong-count, wrong-count |
| maal | 0,806 × 1 000 = … | 806 | zeros-appended, wrong-direction, wrong-count, wrong-count |
| delen | 8,03 : 100 = … | 0,0803 | wrong-direction, wrong-count, wrong-count |
| delen | 83,6 : 1 000 = … | 0,0836 | wrong-direction, wrong-count, wrong-count |
| ontbrekend | 479,7 : … = 4,797 | 100 | count-off-by-one, count-off-by-one |
| ontbrekend | 0,605 × … = 605 | 1000 | count-off-by-one |
| plaatswaarde | In 0,827 staat de 8 op de plaats van de tienden. Je rekent 0,827 : 100. Op welke plaats staat de 8 dan? — A: duizendsten · B: tientallen · C: honderdsten · D: tienden | A: duizendsten | wrong-direction, count-off-by-one, digit-stays |
| plaatswaarde | In 0,839 staat de 3 op de plaats van de honderdsten. Je rekent 0,839 × 1 000. Op welke plaats staat de 3 dan? — A: tientallen · B: eenheden · C: honderdsten | A: tientallen | count-off-by-one, digit-stays |

### Tier 5

*Twee stappen achter elkaar (4,2 × 100 : 1000 = 0,42) en ontbrekende factoren met kleine kommagetallen.*

| Variant | Opgave | Antwoord | Foutpatronen |
|---|---|---|---|
| maal | 9,3 × 10 : 1 000 = … | 0,093 | one-step-only, both-multiply, both-divide |
| maal | 0,605 × 1 000 = … | 605 | zeros-appended, wrong-direction, wrong-count, wrong-count |
| delen | 9,3 : 10 × 1 000 = … | 930 | one-step-only, both-divide, both-multiply |
| delen | 68,5 : 1 000 = … | 0,0685 | wrong-direction, wrong-count, wrong-count |
| ontbrekend | 479,7 : … = 47,97 | 10 | count-off-by-one |
| ontbrekend | 0,605 × … = 605 | 1000 | count-off-by-one |
| plaatswaarde | In 0,926 staat de 6 op de plaats van de duizendsten. Je rekent 0,926 : 10. Op welke plaats staat de 6 dan? — A: duizendsten · B: tienduizendsten · C: honderdsten | B: tienduizendsten | digit-stays, wrong-direction |
| plaatswaarde | In 0,839 staat de 3 op de plaats van de honderdsten. Je rekent 0,839 × 1 000. Op welke plaats staat de 3 dan? — A: tientallen · B: eenheden · C: honderdsten | A: tientallen | count-off-by-one, digit-stays |

**Voorbeeld hints en uitleg (tier 3, maal):** 5,2 × 1 000 = …

1. Bij maal 1 000 wordt elk cijfer 1 000 keer zoveel waard.
2. Elk cijfer schuift drie plaatsen naar links ten opzichte van de komma.
3. Vul lege plaatsen aan met een 0. Nullen helemaal achteraan na de komma mogen weg.

Uitleg: 5,2 × 1 000 = 5200. Elk cijfer schuift 3 plaatsen naar links.

## Feedbackteksten per foutpatroon

| Code | Feedback |
|---|---|
| `digit-not-value` | Je noemt het cijfer. Gevraagd is de waarde: het cijfer op zijn plaats, bijvoorbeeld 0,07. |
| `place-off-by-one` | Tel de plaatsen na de komma opnieuw: tienden, honderdsten, duizendsten. |
| `tenths-as-tens` | Tienden zijn geen tientallen. Na de komma wordt elke plaats tien keer zo klein. |
| `zero-omitted` | Een plaats zonder aantal krijgt een 0. Anders schuiven de cijfers naar een verkeerde plaats. |
| `order-as-given` | Zet elk deel op zijn eigen plaats, niet in de volgorde van de zin. |
| `no-regrouping` | Op één plaats past maar één cijfer. Wissel 10 honderdsten om voor 1 tiende. |
| `zero-inserted` | Een 0 direct na de komma of tussen cijfers verandert de waarde. |
| `comma-ignored` | Let op de komma. Zonder komma is het getal veel groter. |
| `comma-shifted` | De komma staat op een andere plaats. Dan is het getal 10, 100 of 1000 keer zo groot of zo klein. |
| `middle-zero-dropped` | Alleen een 0 helemaal achteraan mag weg. Een 0 in het midden houdt de andere cijfers op hun plaats. |
| `unit-ignored` | Let op het woord: honderdsten of duizendsten. Dat bepaalt waar de komma komt. |
| `decimal-part-as-whole` | De cijfers na de komma zijn geen los heel getal. 0,8 + 0,7 is 8 tienden + 7 tienden = 15 tienden = 1,5. |
| `longer-is-larger` | Meer cijfers na de komma betekent niet dat het getal groter is. Vergelijk eerst de tienden. |
| `trailing-zero-larger` | Een 0 achteraan na de komma verandert de waarde niet. De getallen zijn even groot. |
| `symbol-direction` | Controleer het teken. De open kant wijst naar het grootste getal. |
| `direction-confusion` | Lees de vraag nog eens: zoek je het grootste of het kleinste getal? |
| `interval-off-by-one` | Tel de intervallen, dus de ruimtes tussen de streepjes, niet de streepjes zelf. |
| `assumed-step-tenth` | Eén stap is hier niet 0,1. Bereken de stap: verschil gedeeld door het aantal intervallen. |
| `assumed-unit-step` | Eén stap is niet vanzelf één tiende, honderdste of duizendste. Deel het verschil door het aantal intervallen. |
| `difference-not-divided` | Dat is het verschil tussen de twee getallen. Deel dat nog door het aantal intervallen. |
| `truncate` | Je hebt de cijfers alleen weggelaten. Kijk naar het cijfer direct rechts van de laatste plaats: bij 5 of meer rond je naar boven af. |
| `five-down` | Bij een 5 als beslissend cijfer rond je naar boven af. |
| `always-up` | Bij 0, 1, 2, 3 of 4 als beslissend cijfer rond je naar beneden af. |
| `chain-rounding` | Je hebt in stapjes afgerond. Kijk alleen naar het cijfer direct rechts van de gevraagde plaats. |
| `carry-dropped` | Een 9 die naar boven afrondt wordt 0, en de plaats links ervan wordt 1 groter. |
| `wrong-place` | Controleer op hoeveel decimalen je moet afronden. |
| `error-not-noticed` | Rond eerst zelf af. Het antwoord in de vraag klopt niet. |
| `correct-rejected` | Rond eerst zelf af. Het antwoord in de vraag was wel goed. |
| `boundary-exclusive` | Een getal precies halverwege rond je naar boven af. Dat getal hoort er dus al bij. |
| `target-itself` | Dat is het afgeronde getal zelf. Er zijn ook kleinere of grotere getallen die zo afronden. |
| `below-boundary` | Rond je antwoord zelf af. Het wordt dan kleiner dan het gevraagde getal. |
| `five-included` | Een 5 rond je naar boven af. Dat getal hoort al bij het volgende afgeronde getal. |
| `same-leading-digits` | Niet alle getallen met hetzelfde begin ronden hetzelfde af. Kijk naar het cijfer rechts van de afrondplaats. |
| `misaligned` | Zet de komma's recht onder elkaar, niet de laatste cijfers. Vul lege plaatsen aan met een 0. |
| `carry-forgotten` | Bij 10 of meer op één plaats gaat er 1 naar de plaats links ervan, ook over de komma heen. |
| `digit-brought-down` | Een lege plaats boven is een 0. Schrijf 3,4 als 3,40 en haal dan af. |
| `smaller-from-larger` | Je haalt per plaats het kleine cijfer van het grote af. Het onderste getal gaat van het bovenste af; wissel als het niet past. |
| `borrow-not-reduced` | Je hebt gewisseld, maar de plaats links ervan niet 1 kleiner gemaakt. |
| `zero-skipped` | Bij wisselen over een 0 wordt die 0 een 9. Sla de nul niet over. |
| `difference-as-sum` | Je hebt opgeteld. Gevraagd is wat er overblijft of het verschil. |
| `operation-swap` | Je hebt alles opgeteld. Je zoekt het getal op de puntjes. Controleer door het in te vullen. |
| `wrong-inverse` | Je hebt dezelfde bewerking nog eens gedaan. Doe het omgekeerde om het begingetal te vinden. |
| `full-sum` | Je rekende de hele som uit. Gevraagd is alleen het getal op de puntjes. |
| `full-difference` | Je rekende de hele som uit. Gevraagd is alleen het getal op de puntjes. |
| `rounded-number` | Dat is het ronde getal. Gevraagd is hoeveel je te veel hebt gerekend. |
| `part-already-used` | Dat getal staat al in de som. Gevraagd is het stukje op de puntjes. |
| `zeros-appended` | Nullen achter de laatste decimaal veranderen niets. Schuif de cijfers naar links ten opzichte van de komma. |
| `wrong-direction` | Je hebt de verkeerde kant op geschoven. Bij maal wordt het getal groter, bij gedeeld door kleiner. |
| `wrong-count` | Je hebt de cijfers een verkeerd aantal plaatsen geschoven. Tel de nullen van 10, 100 of 1000. |
| `count-off-by-one` | Tel nog eens hoeveel plaatsen de cijfers zijn opgeschoven. |
| `one-step-only` | Je hebt maar één stap gedaan. Reken ook de tweede stap uit. |
| `both-multiply` | Je hebt twee keer vermenigvuldigd. Kijk goed naar de tekens: één stap is delen. |
| `both-divide` | Je hebt twee keer gedeeld. Kijk goed naar de tekens: één stap is vermenigvuldigen. |
| `digit-stays` | Het cijfer blijft niet op dezelfde plaats. Bij maal of gedeeld door 10, 100 of 1000 verandert de waarde van elk cijfer. |
