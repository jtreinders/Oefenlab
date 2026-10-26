# Reproduceerbare docentvoorbeelden — bouwronde 4B

Alle 100 combinaties van vaardigheid, tier, variant en structuur. Antwoorden en hints zijn uitsluitend voor de docent. Tiers zijn voorlopig, geen PO-/vmbo-norm. Genereer opnieuw met `node bronnen/rekenlab/bouwronde4b/voorbeelden.mjs`.

## rk.v.005 — tier 1, beoordelen, vaste-verhouding

Reproductie: `generate({"skillId":"rk.v.005","tier":1,"variant":"beoordelen","structure":"vaste-verhouding","seed":187})`.

Leerdoel: Evenredig en niet-evenredig onderscheiden. Tier: dubbelpaar.

### Leerlingopgave

> Een verhuurder rekent prijzen voor uren huur. Elke eenheid kost 3 euro. Er zijn geen startkosten.
>
> Aantal eenheden | Prijs in euro
>
> 2 | 6
>
> 4 | 12
>
> Passen alle getoonde paren bij één recht evenredig verband?

- A: Nee
- B: Ja

Kies één antwoord.

### Docentinformatie

Antwoord: **Ja**.

1. Recht evenredig betekent: steeds dezelfde prijs per eenheid.
2. Deel elke prijs door het bijbehorende aantal. Alleen groei of een vast verschil is niet genoeg.
3. Vergelijk 6 : 2 met 12 : 4. Controleer ook de andere paren.

Uitleg: Ja, de prijs per eenheid blijft bij alle paren gelijk. De prijzen per eenheid zijn achtereenvolgens 3; 3 euro. Bij recht evenredig hoort bij nul eenheden ook nul euro.

Mogelijke misconcepties: evenredig-afgewezen: Bereken de prijs per eenheid voor elk paar. Gelijke uitkomsten wijzen op recht evenredig. groei-is-evenredig: Samen groter worden is niet genoeg. Vergelijk de prijs per eenheid. oorzaak-verwisseld: Controleer of er startkosten zijn of juist één afwijkend paar. Deel elke prijs door het aantal.

Afbakening: Classificeren en verklaren van een relatie; geen ontbrekend tabelvak zoals rk.v.003, geen eenheidswaarde als einddoel zoals rk.v.004.

## rk.v.005 — tier 1, beoordelen, startkosten

Reproductie: `generate({"skillId":"rk.v.005","tier":1,"variant":"beoordelen","structure":"startkosten","seed":188})`.

Leerdoel: Evenredig en niet-evenredig onderscheiden. Tier: dubbelpaar.

### Leerlingopgave

> Een winkel rekent prijzen voor aantallen verpakkingen. Je betaalt 2 euro startkosten en 5 euro per eenheid.
>
> Aantal eenheden | Prijs in euro
>
> 6 | 32
>
> 12 | 62
>
> Passen alle getoonde paren bij één recht evenredig verband?

- A: Ja
- B: Nee

Kies één antwoord.

### Docentinformatie

Antwoord: **Nee**.

1. Recht evenredig betekent: steeds dezelfde prijs per eenheid.
2. Deel elke prijs door het bijbehorende aantal. Alleen groei of een vast verschil is niet genoeg.
3. Vergelijk 32 : 6 met 62 : 12. Controleer ook de andere paren.

Uitleg: Nee, door de vaste startkosten verandert de prijs per eenheid. De prijzen per eenheid zijn achtereenvolgens 16/3; 31/6 euro. Bij recht evenredig hoort bij nul eenheden ook nul euro.

Mogelijke misconcepties: evenredig-afgewezen: Bereken de prijs per eenheid voor elk paar. Gelijke uitkomsten wijzen op recht evenredig. groei-is-evenredig: Samen groter worden is niet genoeg. Vergelijk de prijs per eenheid. oorzaak-verwisseld: Controleer of er startkosten zijn of juist één afwijkend paar. Deel elke prijs door het aantal.

Afbakening: Classificeren en verklaren van een relatie; geen ontbrekend tabelvak zoals rk.v.003, geen eenheidswaarde als einddoel zoals rk.v.004.

## rk.v.005 — tier 1, beoordelen, afwijkend-paar

Reproductie: `generate({"skillId":"rk.v.005","tier":1,"variant":"beoordelen","structure":"afwijkend-paar","seed":189})`.

Leerdoel: Evenredig en niet-evenredig onderscheiden. Tier: dubbelpaar.

### Leerlingopgave

> Een verhuurder rekent prijzen voor uren huur. De tabel geeft de volledige prijzen voor deze aantallen.
>
> Aantal eenheden | Prijs in euro
>
> 6 | 24
>
> 12 | 49
>
> Passen alle getoonde paren bij één recht evenredig verband?

- A: Nee
- B: Ja

Kies één antwoord.

### Docentinformatie

Antwoord: **Nee**.

1. Recht evenredig betekent: steeds dezelfde prijs per eenheid.
2. Deel elke prijs door het bijbehorende aantal. Alleen groei of een vast verschil is niet genoeg.
3. Vergelijk 24 : 6 met 49 : 12. Controleer ook de andere paren.

Uitleg: Nee, minstens één paar heeft een andere prijs per eenheid. De prijzen per eenheid zijn achtereenvolgens 4; 49/12 euro. Bij recht evenredig hoort bij nul eenheden ook nul euro.

Mogelijke misconcepties: evenredig-afgewezen: Bereken de prijs per eenheid voor elk paar. Gelijke uitkomsten wijzen op recht evenredig. groei-is-evenredig: Samen groter worden is niet genoeg. Vergelijk de prijs per eenheid. oorzaak-verwisseld: Controleer of er startkosten zijn of juist één afwijkend paar. Deel elke prijs door het aantal.

Afbakening: Classificeren en verklaren van een relatie; geen ontbrekend tabelvak zoals rk.v.003, geen eenheidswaarde als einddoel zoals rk.v.004.

## rk.v.005 — tier 1, verklaren, vaste-verhouding

Reproductie: `generate({"skillId":"rk.v.005","tier":1,"variant":"verklaren","structure":"vaste-verhouding","seed":190})`.

Leerdoel: Evenredig en niet-evenredig onderscheiden. Tier: dubbelpaar.

### Leerlingopgave

> Een winkel rekent prijzen voor aantallen verpakkingen. Elke eenheid kost 6 euro. Er zijn geen startkosten.
>
> Aantal eenheden | Prijs in euro
>
> 6 | 36
>
> 12 | 72
>
> Welke uitleg klopt?

- A: Nee, minstens één paar heeft een andere prijs per eenheid.
- B: Ja, want beide grootheden worden groter.
- C: Nee, door de vaste startkosten verandert de prijs per eenheid.
- D: Ja, de prijs per eenheid blijft bij alle paren gelijk.

Kies één antwoord.

### Docentinformatie

Antwoord: **Ja, de prijs per eenheid blijft bij alle paren gelijk.**.

1. Recht evenredig betekent: steeds dezelfde prijs per eenheid.
2. Deel elke prijs door het bijbehorende aantal. Alleen groei of een vast verschil is niet genoeg.
3. Vergelijk 36 : 6 met 72 : 12. Controleer ook de andere paren.

Uitleg: Ja, de prijs per eenheid blijft bij alle paren gelijk. De prijzen per eenheid zijn achtereenvolgens 6; 6 euro. Bij recht evenredig hoort bij nul eenheden ook nul euro.

Mogelijke misconcepties: evenredig-afgewezen: Bereken de prijs per eenheid voor elk paar. Gelijke uitkomsten wijzen op recht evenredig. groei-is-evenredig: Samen groter worden is niet genoeg. Vergelijk de prijs per eenheid. oorzaak-verwisseld: Controleer of er startkosten zijn of juist één afwijkend paar. Deel elke prijs door het aantal.

Afbakening: Classificeren en verklaren van een relatie; geen ontbrekend tabelvak zoals rk.v.003, geen eenheidswaarde als einddoel zoals rk.v.004.

## rk.v.005 — tier 1, verklaren, startkosten

Reproductie: `generate({"skillId":"rk.v.005","tier":1,"variant":"verklaren","structure":"startkosten","seed":191})`.

Leerdoel: Evenredig en niet-evenredig onderscheiden. Tier: dubbelpaar.

### Leerlingopgave

> Een verhuurder rekent prijzen voor uren huur. Je betaalt 3 euro startkosten en 4 euro per eenheid.
>
> Aantal eenheden | Prijs in euro
>
> 8 | 35
>
> 16 | 67
>
> Welke uitleg klopt?

- A: Ja, de prijs per eenheid blijft bij alle paren gelijk.
- B: Nee, door de vaste startkosten verandert de prijs per eenheid.
- C: Ja, want beide grootheden worden groter.
- D: Nee, minstens één paar heeft een andere prijs per eenheid.

Kies één antwoord.

### Docentinformatie

Antwoord: **Nee, door de vaste startkosten verandert de prijs per eenheid.**.

1. Recht evenredig betekent: steeds dezelfde prijs per eenheid.
2. Deel elke prijs door het bijbehorende aantal. Alleen groei of een vast verschil is niet genoeg.
3. Vergelijk 35 : 8 met 67 : 16. Controleer ook de andere paren.

Uitleg: Nee, door de vaste startkosten verandert de prijs per eenheid. De prijzen per eenheid zijn achtereenvolgens 35/8; 67/16 euro. Bij recht evenredig hoort bij nul eenheden ook nul euro.

Mogelijke misconcepties: evenredig-afgewezen: Bereken de prijs per eenheid voor elk paar. Gelijke uitkomsten wijzen op recht evenredig. groei-is-evenredig: Samen groter worden is niet genoeg. Vergelijk de prijs per eenheid. oorzaak-verwisseld: Controleer of er startkosten zijn of juist één afwijkend paar. Deel elke prijs door het aantal.

Afbakening: Classificeren en verklaren van een relatie; geen ontbrekend tabelvak zoals rk.v.003, geen eenheidswaarde als einddoel zoals rk.v.004.

## rk.v.005 — tier 1, verklaren, afwijkend-paar

Reproductie: `generate({"skillId":"rk.v.005","tier":1,"variant":"verklaren","structure":"afwijkend-paar","seed":192})`.

Leerdoel: Evenredig en niet-evenredig onderscheiden. Tier: dubbelpaar.

### Leerlingopgave

> Een winkel rekent prijzen voor aantallen verpakkingen. De tabel geeft de volledige prijzen voor deze aantallen.
>
> Aantal eenheden | Prijs in euro
>
> 8 | 40
>
> 16 | 81
>
> Welke uitleg klopt?

- A: Nee, minstens één paar heeft een andere prijs per eenheid.
- B: Ja, want beide grootheden worden groter.
- C: Nee, door de vaste startkosten verandert de prijs per eenheid.
- D: Ja, de prijs per eenheid blijft bij alle paren gelijk.

Kies één antwoord.

### Docentinformatie

Antwoord: **Nee, minstens één paar heeft een andere prijs per eenheid.**.

1. Recht evenredig betekent: steeds dezelfde prijs per eenheid.
2. Deel elke prijs door het bijbehorende aantal. Alleen groei of een vast verschil is niet genoeg.
3. Vergelijk 40 : 8 met 81 : 16. Controleer ook de andere paren.

Uitleg: Nee, minstens één paar heeft een andere prijs per eenheid. De prijzen per eenheid zijn achtereenvolgens 5; 81/16 euro. Bij recht evenredig hoort bij nul eenheden ook nul euro.

Mogelijke misconcepties: evenredig-afgewezen: Bereken de prijs per eenheid voor elk paar. Gelijke uitkomsten wijzen op recht evenredig. groei-is-evenredig: Samen groter worden is niet genoeg. Vergelijk de prijs per eenheid. oorzaak-verwisseld: Controleer of er startkosten zijn of juist één afwijkend paar. Deel elke prijs door het aantal.

Afbakening: Classificeren en verklaren van een relatie; geen ontbrekend tabelvak zoals rk.v.003, geen eenheidswaarde als einddoel zoals rk.v.004.

## rk.v.005 — tier 2, beoordelen, vaste-verhouding

Reproductie: `generate({"skillId":"rk.v.005","tier":2,"variant":"beoordelen","structure":"vaste-verhouding","seed":193})`.

Leerdoel: Evenredig en niet-evenredig onderscheiden. Tier: andere-aantallen.

### Leerlingopgave

> Een verhuurder rekent prijzen voor uren huur. Elke eenheid kost 4 euro. Er zijn geen startkosten.
>
> Aantal eenheden | Prijs in euro
>
> 8 | 32
>
> 11 | 44
>
> Passen alle getoonde paren bij één recht evenredig verband?

- A: Nee
- B: Ja

Kies één antwoord.

### Docentinformatie

Antwoord: **Ja**.

1. Recht evenredig betekent: steeds dezelfde prijs per eenheid.
2. Deel elke prijs door het bijbehorende aantal. Alleen groei of een vast verschil is niet genoeg.
3. Vergelijk 32 : 8 met 44 : 11. Controleer ook de andere paren.

Uitleg: Ja, de prijs per eenheid blijft bij alle paren gelijk. De prijzen per eenheid zijn achtereenvolgens 4; 4 euro. Bij recht evenredig hoort bij nul eenheden ook nul euro.

Mogelijke misconcepties: evenredig-afgewezen: Bereken de prijs per eenheid voor elk paar. Gelijke uitkomsten wijzen op recht evenredig. groei-is-evenredig: Samen groter worden is niet genoeg. Vergelijk de prijs per eenheid. oorzaak-verwisseld: Controleer of er startkosten zijn of juist één afwijkend paar. Deel elke prijs door het aantal.

Afbakening: Classificeren en verklaren van een relatie; geen ontbrekend tabelvak zoals rk.v.003, geen eenheidswaarde als einddoel zoals rk.v.004.

## rk.v.005 — tier 2, beoordelen, startkosten

Reproductie: `generate({"skillId":"rk.v.005","tier":2,"variant":"beoordelen","structure":"startkosten","seed":194})`.

Leerdoel: Evenredig en niet-evenredig onderscheiden. Tier: andere-aantallen.

### Leerlingopgave

> Een winkel rekent prijzen voor aantallen verpakkingen. Je betaalt 2 euro startkosten en 3 euro per eenheid.
>
> Aantal eenheden | Prijs in euro
>
> 8 | 26
>
> 11 | 35
>
> Passen alle getoonde paren bij één recht evenredig verband?

- A: Ja
- B: Nee

Kies één antwoord.

### Docentinformatie

Antwoord: **Nee**.

1. Recht evenredig betekent: steeds dezelfde prijs per eenheid.
2. Deel elke prijs door het bijbehorende aantal. Alleen groei of een vast verschil is niet genoeg.
3. Vergelijk 26 : 8 met 35 : 11. Controleer ook de andere paren.

Uitleg: Nee, door de vaste startkosten verandert de prijs per eenheid. De prijzen per eenheid zijn achtereenvolgens 13/4; 35/11 euro. Bij recht evenredig hoort bij nul eenheden ook nul euro.

Mogelijke misconcepties: evenredig-afgewezen: Bereken de prijs per eenheid voor elk paar. Gelijke uitkomsten wijzen op recht evenredig. groei-is-evenredig: Samen groter worden is niet genoeg. Vergelijk de prijs per eenheid. oorzaak-verwisseld: Controleer of er startkosten zijn of juist één afwijkend paar. Deel elke prijs door het aantal.

Afbakening: Classificeren en verklaren van een relatie; geen ontbrekend tabelvak zoals rk.v.003, geen eenheidswaarde als einddoel zoals rk.v.004.

## rk.v.005 — tier 2, beoordelen, afwijkend-paar

Reproductie: `generate({"skillId":"rk.v.005","tier":2,"variant":"beoordelen","structure":"afwijkend-paar","seed":195})`.

Leerdoel: Evenredig en niet-evenredig onderscheiden. Tier: andere-aantallen.

### Leerlingopgave

> Een verhuurder rekent prijzen voor uren huur. De tabel geeft de volledige prijzen voor deze aantallen.
>
> Aantal eenheden | Prijs in euro
>
> 5 | 40
>
> 8 | 65
>
> Passen alle getoonde paren bij één recht evenredig verband?

- A: Nee
- B: Ja

Kies één antwoord.

### Docentinformatie

Antwoord: **Nee**.

1. Recht evenredig betekent: steeds dezelfde prijs per eenheid.
2. Deel elke prijs door het bijbehorende aantal. Alleen groei of een vast verschil is niet genoeg.
3. Vergelijk 40 : 5 met 65 : 8. Controleer ook de andere paren.

Uitleg: Nee, minstens één paar heeft een andere prijs per eenheid. De prijzen per eenheid zijn achtereenvolgens 8; 65/8 euro. Bij recht evenredig hoort bij nul eenheden ook nul euro.

Mogelijke misconcepties: evenredig-afgewezen: Bereken de prijs per eenheid voor elk paar. Gelijke uitkomsten wijzen op recht evenredig. groei-is-evenredig: Samen groter worden is niet genoeg. Vergelijk de prijs per eenheid. oorzaak-verwisseld: Controleer of er startkosten zijn of juist één afwijkend paar. Deel elke prijs door het aantal.

Afbakening: Classificeren en verklaren van een relatie; geen ontbrekend tabelvak zoals rk.v.003, geen eenheidswaarde als einddoel zoals rk.v.004.

## rk.v.005 — tier 2, verklaren, vaste-verhouding

Reproductie: `generate({"skillId":"rk.v.005","tier":2,"variant":"verklaren","structure":"vaste-verhouding","seed":196})`.

Leerdoel: Evenredig en niet-evenredig onderscheiden. Tier: andere-aantallen.

### Leerlingopgave

> Een winkel rekent prijzen voor aantallen verpakkingen. Elke eenheid kost 4 euro. Er zijn geen startkosten.
>
> Aantal eenheden | Prijs in euro
>
> 8 | 32
>
> 11 | 44
>
> Welke uitleg klopt?

- A: Nee, door de vaste startkosten verandert de prijs per eenheid.
- B: Ja, de prijs per eenheid blijft bij alle paren gelijk.
- C: Nee, minstens één paar heeft een andere prijs per eenheid.
- D: Ja, want beide grootheden worden groter.

Kies één antwoord.

### Docentinformatie

Antwoord: **Ja, de prijs per eenheid blijft bij alle paren gelijk.**.

1. Recht evenredig betekent: steeds dezelfde prijs per eenheid.
2. Deel elke prijs door het bijbehorende aantal. Alleen groei of een vast verschil is niet genoeg.
3. Vergelijk 32 : 8 met 44 : 11. Controleer ook de andere paren.

Uitleg: Ja, de prijs per eenheid blijft bij alle paren gelijk. De prijzen per eenheid zijn achtereenvolgens 4; 4 euro. Bij recht evenredig hoort bij nul eenheden ook nul euro.

Mogelijke misconcepties: evenredig-afgewezen: Bereken de prijs per eenheid voor elk paar. Gelijke uitkomsten wijzen op recht evenredig. groei-is-evenredig: Samen groter worden is niet genoeg. Vergelijk de prijs per eenheid. oorzaak-verwisseld: Controleer of er startkosten zijn of juist één afwijkend paar. Deel elke prijs door het aantal.

Afbakening: Classificeren en verklaren van een relatie; geen ontbrekend tabelvak zoals rk.v.003, geen eenheidswaarde als einddoel zoals rk.v.004.

## rk.v.005 — tier 2, verklaren, startkosten

Reproductie: `generate({"skillId":"rk.v.005","tier":2,"variant":"verklaren","structure":"startkosten","seed":197})`.

Leerdoel: Evenredig en niet-evenredig onderscheiden. Tier: andere-aantallen.

### Leerlingopgave

> Een verhuurder rekent prijzen voor uren huur. Je betaalt 4 euro startkosten en 7 euro per eenheid.
>
> Aantal eenheden | Prijs in euro
>
> 6 | 46
>
> 9 | 67
>
> Welke uitleg klopt?

- A: Nee, door de vaste startkosten verandert de prijs per eenheid.
- B: Ja, de prijs per eenheid blijft bij alle paren gelijk.
- C: Ja, want beide grootheden worden groter.
- D: Nee, minstens één paar heeft een andere prijs per eenheid.

Kies één antwoord.

### Docentinformatie

Antwoord: **Nee, door de vaste startkosten verandert de prijs per eenheid.**.

1. Recht evenredig betekent: steeds dezelfde prijs per eenheid.
2. Deel elke prijs door het bijbehorende aantal. Alleen groei of een vast verschil is niet genoeg.
3. Vergelijk 46 : 6 met 67 : 9. Controleer ook de andere paren.

Uitleg: Nee, door de vaste startkosten verandert de prijs per eenheid. De prijzen per eenheid zijn achtereenvolgens 23/3; 67/9 euro. Bij recht evenredig hoort bij nul eenheden ook nul euro.

Mogelijke misconcepties: evenredig-afgewezen: Bereken de prijs per eenheid voor elk paar. Gelijke uitkomsten wijzen op recht evenredig. groei-is-evenredig: Samen groter worden is niet genoeg. Vergelijk de prijs per eenheid. oorzaak-verwisseld: Controleer of er startkosten zijn of juist één afwijkend paar. Deel elke prijs door het aantal.

Afbakening: Classificeren en verklaren van een relatie; geen ontbrekend tabelvak zoals rk.v.003, geen eenheidswaarde als einddoel zoals rk.v.004.

## rk.v.005 — tier 2, verklaren, afwijkend-paar

Reproductie: `generate({"skillId":"rk.v.005","tier":2,"variant":"verklaren","structure":"afwijkend-paar","seed":198})`.

Leerdoel: Evenredig en niet-evenredig onderscheiden. Tier: andere-aantallen.

### Leerlingopgave

> Een winkel rekent prijzen voor aantallen verpakkingen. De tabel geeft de volledige prijzen voor deze aantallen.
>
> Aantal eenheden | Prijs in euro
>
> 7 | 35
>
> 10 | 51
>
> Welke uitleg klopt?

- A: Nee, minstens één paar heeft een andere prijs per eenheid.
- B: Ja, want beide grootheden worden groter.
- C: Ja, de prijs per eenheid blijft bij alle paren gelijk.
- D: Nee, door de vaste startkosten verandert de prijs per eenheid.

Kies één antwoord.

### Docentinformatie

Antwoord: **Nee, minstens één paar heeft een andere prijs per eenheid.**.

1. Recht evenredig betekent: steeds dezelfde prijs per eenheid.
2. Deel elke prijs door het bijbehorende aantal. Alleen groei of een vast verschil is niet genoeg.
3. Vergelijk 35 : 7 met 51 : 10. Controleer ook de andere paren.

Uitleg: Nee, minstens één paar heeft een andere prijs per eenheid. De prijzen per eenheid zijn achtereenvolgens 5; 51/10 euro. Bij recht evenredig hoort bij nul eenheden ook nul euro.

Mogelijke misconcepties: evenredig-afgewezen: Bereken de prijs per eenheid voor elk paar. Gelijke uitkomsten wijzen op recht evenredig. groei-is-evenredig: Samen groter worden is niet genoeg. Vergelijk de prijs per eenheid. oorzaak-verwisseld: Controleer of er startkosten zijn of juist één afwijkend paar. Deel elke prijs door het aantal.

Afbakening: Classificeren en verklaren van een relatie; geen ontbrekend tabelvak zoals rk.v.003, geen eenheidswaarde als einddoel zoals rk.v.004.

## rk.v.005 — tier 3, beoordelen, vaste-verhouding

Reproductie: `generate({"skillId":"rk.v.005","tier":3,"variant":"beoordelen","structure":"vaste-verhouding","seed":199})`.

Leerdoel: Evenredig en niet-evenredig onderscheiden. Tier: derde-paar.

### Leerlingopgave

> Een verhuurder rekent prijzen voor uren huur. Elke eenheid kost 8 euro. Er zijn geen startkosten.
>
> Aantal eenheden | Prijs in euro
>
> 5 | 40
>
> 7 | 56
>
> 10 | 80
>
> Passen alle getoonde paren bij één recht evenredig verband?

- A: Ja
- B: Nee

Kies één antwoord.

### Docentinformatie

Antwoord: **Ja**.

1. Recht evenredig betekent: steeds dezelfde prijs per eenheid.
2. Deel elke prijs door het bijbehorende aantal. Alleen groei of een vast verschil is niet genoeg.
3. Vergelijk 40 : 5 met 80 : 10. Controleer ook de andere paren.

Uitleg: Ja, de prijs per eenheid blijft bij alle paren gelijk. De prijzen per eenheid zijn achtereenvolgens 8; 8; 8 euro. Bij recht evenredig hoort bij nul eenheden ook nul euro.

Mogelijke misconcepties: evenredig-afgewezen: Bereken de prijs per eenheid voor elk paar. Gelijke uitkomsten wijzen op recht evenredig. groei-is-evenredig: Samen groter worden is niet genoeg. Vergelijk de prijs per eenheid. oorzaak-verwisseld: Controleer of er startkosten zijn of juist één afwijkend paar. Deel elke prijs door het aantal.

Afbakening: Classificeren en verklaren van een relatie; geen ontbrekend tabelvak zoals rk.v.003, geen eenheidswaarde als einddoel zoals rk.v.004.

## rk.v.005 — tier 3, beoordelen, startkosten

Reproductie: `generate({"skillId":"rk.v.005","tier":3,"variant":"beoordelen","structure":"startkosten","seed":200})`.

Leerdoel: Evenredig en niet-evenredig onderscheiden. Tier: derde-paar.

### Leerlingopgave

> Een winkel rekent prijzen voor aantallen verpakkingen. Je betaalt 2 euro startkosten en 6 euro per eenheid.
>
> Aantal eenheden | Prijs in euro
>
> 5 | 32
>
> 7 | 44
>
> 10 | 62
>
> Passen alle getoonde paren bij één recht evenredig verband?

- A: Nee
- B: Ja

Kies één antwoord.

### Docentinformatie

Antwoord: **Nee**.

1. Recht evenredig betekent: steeds dezelfde prijs per eenheid.
2. Deel elke prijs door het bijbehorende aantal. Alleen groei of een vast verschil is niet genoeg.
3. Vergelijk 32 : 5 met 62 : 10. Controleer ook de andere paren.

Uitleg: Nee, door de vaste startkosten verandert de prijs per eenheid. De prijzen per eenheid zijn achtereenvolgens 32/5; 44/7; 31/5 euro. Bij recht evenredig hoort bij nul eenheden ook nul euro.

Mogelijke misconcepties: evenredig-afgewezen: Bereken de prijs per eenheid voor elk paar. Gelijke uitkomsten wijzen op recht evenredig. groei-is-evenredig: Samen groter worden is niet genoeg. Vergelijk de prijs per eenheid. oorzaak-verwisseld: Controleer of er startkosten zijn of juist één afwijkend paar. Deel elke prijs door het aantal.

Afbakening: Classificeren en verklaren van een relatie; geen ontbrekend tabelvak zoals rk.v.003, geen eenheidswaarde als einddoel zoals rk.v.004.

## rk.v.005 — tier 3, beoordelen, afwijkend-paar

Reproductie: `generate({"skillId":"rk.v.005","tier":3,"variant":"beoordelen","structure":"afwijkend-paar","seed":201})`.

Leerdoel: Evenredig en niet-evenredig onderscheiden. Tier: derde-paar.

### Leerlingopgave

> Een verhuurder rekent prijzen voor uren huur. De tabel geeft de volledige prijzen voor deze aantallen.
>
> Aantal eenheden | Prijs in euro
>
> 5 | 35
>
> 7 | 49
>
> 10 | 71
>
> Passen alle getoonde paren bij één recht evenredig verband?

- A: Ja
- B: Nee

Kies één antwoord.

### Docentinformatie

Antwoord: **Nee**.

1. Recht evenredig betekent: steeds dezelfde prijs per eenheid.
2. Deel elke prijs door het bijbehorende aantal. Alleen groei of een vast verschil is niet genoeg.
3. Vergelijk 35 : 5 met 71 : 10. Controleer ook de andere paren.

Uitleg: Nee, minstens één paar heeft een andere prijs per eenheid. De prijzen per eenheid zijn achtereenvolgens 7; 7; 71/10 euro. Bij recht evenredig hoort bij nul eenheden ook nul euro.

Mogelijke misconcepties: evenredig-afgewezen: Bereken de prijs per eenheid voor elk paar. Gelijke uitkomsten wijzen op recht evenredig. groei-is-evenredig: Samen groter worden is niet genoeg. Vergelijk de prijs per eenheid. oorzaak-verwisseld: Controleer of er startkosten zijn of juist één afwijkend paar. Deel elke prijs door het aantal.

Afbakening: Classificeren en verklaren van een relatie; geen ontbrekend tabelvak zoals rk.v.003, geen eenheidswaarde als einddoel zoals rk.v.004.

## rk.v.005 — tier 3, verklaren, vaste-verhouding

Reproductie: `generate({"skillId":"rk.v.005","tier":3,"variant":"verklaren","structure":"vaste-verhouding","seed":202})`.

Leerdoel: Evenredig en niet-evenredig onderscheiden. Tier: derde-paar.

### Leerlingopgave

> Een winkel rekent prijzen voor aantallen verpakkingen. Elke eenheid kost 4 euro. Er zijn geen startkosten.
>
> Aantal eenheden | Prijs in euro
>
> 2 | 8
>
> 4 | 16
>
> 7 | 28
>
> Welke uitleg klopt?

- A: Ja, de prijs per eenheid blijft bij alle paren gelijk.
- B: Ja, want beide grootheden worden groter.
- C: Nee, minstens één paar heeft een andere prijs per eenheid.
- D: Nee, door de vaste startkosten verandert de prijs per eenheid.

Kies één antwoord.

### Docentinformatie

Antwoord: **Ja, de prijs per eenheid blijft bij alle paren gelijk.**.

1. Recht evenredig betekent: steeds dezelfde prijs per eenheid.
2. Deel elke prijs door het bijbehorende aantal. Alleen groei of een vast verschil is niet genoeg.
3. Vergelijk 8 : 2 met 28 : 7. Controleer ook de andere paren.

Uitleg: Ja, de prijs per eenheid blijft bij alle paren gelijk. De prijzen per eenheid zijn achtereenvolgens 4; 4; 4 euro. Bij recht evenredig hoort bij nul eenheden ook nul euro.

Mogelijke misconcepties: evenredig-afgewezen: Bereken de prijs per eenheid voor elk paar. Gelijke uitkomsten wijzen op recht evenredig. groei-is-evenredig: Samen groter worden is niet genoeg. Vergelijk de prijs per eenheid. oorzaak-verwisseld: Controleer of er startkosten zijn of juist één afwijkend paar. Deel elke prijs door het aantal.

Afbakening: Classificeren en verklaren van een relatie; geen ontbrekend tabelvak zoals rk.v.003, geen eenheidswaarde als einddoel zoals rk.v.004.

## rk.v.005 — tier 3, verklaren, startkosten

Reproductie: `generate({"skillId":"rk.v.005","tier":3,"variant":"verklaren","structure":"startkosten","seed":203})`.

Leerdoel: Evenredig en niet-evenredig onderscheiden. Tier: derde-paar.

### Leerlingopgave

> Een verhuurder rekent prijzen voor uren huur. Je betaalt 4 euro startkosten en 7 euro per eenheid.
>
> Aantal eenheden | Prijs in euro
>
> 5 | 39
>
> 7 | 53
>
> 10 | 74
>
> Welke uitleg klopt?

- A: Ja, want beide grootheden worden groter.
- B: Ja, de prijs per eenheid blijft bij alle paren gelijk.
- C: Nee, minstens één paar heeft een andere prijs per eenheid.
- D: Nee, door de vaste startkosten verandert de prijs per eenheid.

Kies één antwoord.

### Docentinformatie

Antwoord: **Nee, door de vaste startkosten verandert de prijs per eenheid.**.

1. Recht evenredig betekent: steeds dezelfde prijs per eenheid.
2. Deel elke prijs door het bijbehorende aantal. Alleen groei of een vast verschil is niet genoeg.
3. Vergelijk 39 : 5 met 74 : 10. Controleer ook de andere paren.

Uitleg: Nee, door de vaste startkosten verandert de prijs per eenheid. De prijzen per eenheid zijn achtereenvolgens 39/5; 53/7; 37/5 euro. Bij recht evenredig hoort bij nul eenheden ook nul euro.

Mogelijke misconcepties: evenredig-afgewezen: Bereken de prijs per eenheid voor elk paar. Gelijke uitkomsten wijzen op recht evenredig. groei-is-evenredig: Samen groter worden is niet genoeg. Vergelijk de prijs per eenheid. oorzaak-verwisseld: Controleer of er startkosten zijn of juist één afwijkend paar. Deel elke prijs door het aantal.

Afbakening: Classificeren en verklaren van een relatie; geen ontbrekend tabelvak zoals rk.v.003, geen eenheidswaarde als einddoel zoals rk.v.004.

## rk.v.005 — tier 3, verklaren, afwijkend-paar

Reproductie: `generate({"skillId":"rk.v.005","tier":3,"variant":"verklaren","structure":"afwijkend-paar","seed":204})`.

Leerdoel: Evenredig en niet-evenredig onderscheiden. Tier: derde-paar.

### Leerlingopgave

> Een winkel rekent prijzen voor aantallen verpakkingen. De tabel geeft de volledige prijzen voor deze aantallen.
>
> Aantal eenheden | Prijs in euro
>
> 5 | 15
>
> 7 | 21
>
> 10 | 31
>
> Welke uitleg klopt?

- A: Ja, de prijs per eenheid blijft bij alle paren gelijk.
- B: Ja, want beide grootheden worden groter.
- C: Nee, minstens één paar heeft een andere prijs per eenheid.
- D: Nee, door de vaste startkosten verandert de prijs per eenheid.

Kies één antwoord.

### Docentinformatie

Antwoord: **Nee, minstens één paar heeft een andere prijs per eenheid.**.

1. Recht evenredig betekent: steeds dezelfde prijs per eenheid.
2. Deel elke prijs door het bijbehorende aantal. Alleen groei of een vast verschil is niet genoeg.
3. Vergelijk 15 : 5 met 31 : 10. Controleer ook de andere paren.

Uitleg: Nee, minstens één paar heeft een andere prijs per eenheid. De prijzen per eenheid zijn achtereenvolgens 3; 3; 31/10 euro. Bij recht evenredig hoort bij nul eenheden ook nul euro.

Mogelijke misconcepties: evenredig-afgewezen: Bereken de prijs per eenheid voor elk paar. Gelijke uitkomsten wijzen op recht evenredig. groei-is-evenredig: Samen groter worden is niet genoeg. Vergelijk de prijs per eenheid. oorzaak-verwisseld: Controleer of er startkosten zijn of juist één afwijkend paar. Deel elke prijs door het aantal.

Afbakening: Classificeren en verklaren van een relatie; geen ontbrekend tabelvak zoals rk.v.003, geen eenheidswaarde als einddoel zoals rk.v.004.

## rk.v.005 — tier 4, beoordelen, vaste-verhouding

Reproductie: `generate({"skillId":"rk.v.005","tier":4,"variant":"beoordelen","structure":"vaste-verhouding","seed":205})`.

Leerdoel: Evenredig en niet-evenredig onderscheiden. Tier: halve-eenheidsprijs.

### Leerlingopgave

> Een verhuurder rekent prijzen voor uren huur. Elke eenheid kost 13/2 euro. Er zijn geen startkosten.
>
> Aantal eenheden | Prijs in euro
>
> 2 | 13
>
> 4 | 26
>
> 7 | 91/2
>
> Passen alle getoonde paren bij één recht evenredig verband?

- A: Ja
- B: Nee

Kies één antwoord.

### Docentinformatie

Antwoord: **Ja**.

1. Recht evenredig betekent: steeds dezelfde prijs per eenheid.
2. Deel elke prijs door het bijbehorende aantal. Alleen groei of een vast verschil is niet genoeg.
3. Vergelijk 13 : 2 met 91/2 : 7. Controleer ook de andere paren.

Uitleg: Ja, de prijs per eenheid blijft bij alle paren gelijk. De prijzen per eenheid zijn achtereenvolgens 13/2; 13/2; 13/2 euro. Bij recht evenredig hoort bij nul eenheden ook nul euro.

Mogelijke misconcepties: evenredig-afgewezen: Bereken de prijs per eenheid voor elk paar. Gelijke uitkomsten wijzen op recht evenredig. groei-is-evenredig: Samen groter worden is niet genoeg. Vergelijk de prijs per eenheid. oorzaak-verwisseld: Controleer of er startkosten zijn of juist één afwijkend paar. Deel elke prijs door het aantal.

Afbakening: Classificeren en verklaren van een relatie; geen ontbrekend tabelvak zoals rk.v.003, geen eenheidswaarde als einddoel zoals rk.v.004.

## rk.v.005 — tier 4, beoordelen, startkosten

Reproductie: `generate({"skillId":"rk.v.005","tier":4,"variant":"beoordelen","structure":"startkosten","seed":206})`.

Leerdoel: Evenredig en niet-evenredig onderscheiden. Tier: halve-eenheidsprijs.

### Leerlingopgave

> Een winkel rekent prijzen voor aantallen verpakkingen. Je betaalt 5 euro startkosten en 11/2 euro per eenheid.
>
> Aantal eenheden | Prijs in euro
>
> 2 | 16
>
> 4 | 27
>
> 7 | 87/2
>
> Passen alle getoonde paren bij één recht evenredig verband?

- A: Ja
- B: Nee

Kies één antwoord.

### Docentinformatie

Antwoord: **Nee**.

1. Recht evenredig betekent: steeds dezelfde prijs per eenheid.
2. Deel elke prijs door het bijbehorende aantal. Alleen groei of een vast verschil is niet genoeg.
3. Vergelijk 16 : 2 met 87/2 : 7. Controleer ook de andere paren.

Uitleg: Nee, door de vaste startkosten verandert de prijs per eenheid. De prijzen per eenheid zijn achtereenvolgens 8; 27/4; 87/14 euro. Bij recht evenredig hoort bij nul eenheden ook nul euro.

Mogelijke misconcepties: evenredig-afgewezen: Bereken de prijs per eenheid voor elk paar. Gelijke uitkomsten wijzen op recht evenredig. groei-is-evenredig: Samen groter worden is niet genoeg. Vergelijk de prijs per eenheid. oorzaak-verwisseld: Controleer of er startkosten zijn of juist één afwijkend paar. Deel elke prijs door het aantal.

Afbakening: Classificeren en verklaren van een relatie; geen ontbrekend tabelvak zoals rk.v.003, geen eenheidswaarde als einddoel zoals rk.v.004.

## rk.v.005 — tier 4, beoordelen, afwijkend-paar

Reproductie: `generate({"skillId":"rk.v.005","tier":4,"variant":"beoordelen","structure":"afwijkend-paar","seed":207})`.

Leerdoel: Evenredig en niet-evenredig onderscheiden. Tier: halve-eenheidsprijs.

### Leerlingopgave

> Een verhuurder rekent prijzen voor uren huur. De tabel geeft de volledige prijzen voor deze aantallen.
>
> Aantal eenheden | Prijs in euro
>
> 6 | 21
>
> 8 | 28
>
> 11 | 79/2
>
> Passen alle getoonde paren bij één recht evenredig verband?

- A: Ja
- B: Nee

Kies één antwoord.

### Docentinformatie

Antwoord: **Nee**.

1. Recht evenredig betekent: steeds dezelfde prijs per eenheid.
2. Deel elke prijs door het bijbehorende aantal. Alleen groei of een vast verschil is niet genoeg.
3. Vergelijk 21 : 6 met 79/2 : 11. Controleer ook de andere paren.

Uitleg: Nee, minstens één paar heeft een andere prijs per eenheid. De prijzen per eenheid zijn achtereenvolgens 7/2; 7/2; 79/22 euro. Bij recht evenredig hoort bij nul eenheden ook nul euro.

Mogelijke misconcepties: evenredig-afgewezen: Bereken de prijs per eenheid voor elk paar. Gelijke uitkomsten wijzen op recht evenredig. groei-is-evenredig: Samen groter worden is niet genoeg. Vergelijk de prijs per eenheid. oorzaak-verwisseld: Controleer of er startkosten zijn of juist één afwijkend paar. Deel elke prijs door het aantal.

Afbakening: Classificeren en verklaren van een relatie; geen ontbrekend tabelvak zoals rk.v.003, geen eenheidswaarde als einddoel zoals rk.v.004.

## rk.v.005 — tier 4, verklaren, vaste-verhouding

Reproductie: `generate({"skillId":"rk.v.005","tier":4,"variant":"verklaren","structure":"vaste-verhouding","seed":208})`.

Leerdoel: Evenredig en niet-evenredig onderscheiden. Tier: halve-eenheidsprijs.

### Leerlingopgave

> Een winkel rekent prijzen voor aantallen verpakkingen. Elke eenheid kost 11/2 euro. Er zijn geen startkosten.
>
> Aantal eenheden | Prijs in euro
>
> 2 | 11
>
> 4 | 22
>
> 7 | 77/2
>
> Welke uitleg klopt?

- A: Ja, de prijs per eenheid blijft bij alle paren gelijk.
- B: Ja, want beide grootheden worden groter.
- C: Nee, minstens één paar heeft een andere prijs per eenheid.
- D: Nee, door de vaste startkosten verandert de prijs per eenheid.

Kies één antwoord.

### Docentinformatie

Antwoord: **Ja, de prijs per eenheid blijft bij alle paren gelijk.**.

1. Recht evenredig betekent: steeds dezelfde prijs per eenheid.
2. Deel elke prijs door het bijbehorende aantal. Alleen groei of een vast verschil is niet genoeg.
3. Vergelijk 11 : 2 met 77/2 : 7. Controleer ook de andere paren.

Uitleg: Ja, de prijs per eenheid blijft bij alle paren gelijk. De prijzen per eenheid zijn achtereenvolgens 11/2; 11/2; 11/2 euro. Bij recht evenredig hoort bij nul eenheden ook nul euro.

Mogelijke misconcepties: evenredig-afgewezen: Bereken de prijs per eenheid voor elk paar. Gelijke uitkomsten wijzen op recht evenredig. groei-is-evenredig: Samen groter worden is niet genoeg. Vergelijk de prijs per eenheid. oorzaak-verwisseld: Controleer of er startkosten zijn of juist één afwijkend paar. Deel elke prijs door het aantal.

Afbakening: Classificeren en verklaren van een relatie; geen ontbrekend tabelvak zoals rk.v.003, geen eenheidswaarde als einddoel zoals rk.v.004.

## rk.v.005 — tier 4, verklaren, startkosten

Reproductie: `generate({"skillId":"rk.v.005","tier":4,"variant":"verklaren","structure":"startkosten","seed":209})`.

Leerdoel: Evenredig en niet-evenredig onderscheiden. Tier: halve-eenheidsprijs.

### Leerlingopgave

> Een verhuurder rekent prijzen voor uren huur. Je betaalt 4 euro startkosten en 13/2 euro per eenheid.
>
> Aantal eenheden | Prijs in euro
>
> 8 | 56
>
> 10 | 69
>
> 13 | 177/2
>
> Welke uitleg klopt?

- A: Ja, want beide grootheden worden groter.
- B: Ja, de prijs per eenheid blijft bij alle paren gelijk.
- C: Nee, minstens één paar heeft een andere prijs per eenheid.
- D: Nee, door de vaste startkosten verandert de prijs per eenheid.

Kies één antwoord.

### Docentinformatie

Antwoord: **Nee, door de vaste startkosten verandert de prijs per eenheid.**.

1. Recht evenredig betekent: steeds dezelfde prijs per eenheid.
2. Deel elke prijs door het bijbehorende aantal. Alleen groei of een vast verschil is niet genoeg.
3. Vergelijk 56 : 8 met 177/2 : 13. Controleer ook de andere paren.

Uitleg: Nee, door de vaste startkosten verandert de prijs per eenheid. De prijzen per eenheid zijn achtereenvolgens 7; 69/10; 177/26 euro. Bij recht evenredig hoort bij nul eenheden ook nul euro.

Mogelijke misconcepties: evenredig-afgewezen: Bereken de prijs per eenheid voor elk paar. Gelijke uitkomsten wijzen op recht evenredig. groei-is-evenredig: Samen groter worden is niet genoeg. Vergelijk de prijs per eenheid. oorzaak-verwisseld: Controleer of er startkosten zijn of juist één afwijkend paar. Deel elke prijs door het aantal.

Afbakening: Classificeren en verklaren van een relatie; geen ontbrekend tabelvak zoals rk.v.003, geen eenheidswaarde als einddoel zoals rk.v.004.

## rk.v.005 — tier 4, verklaren, afwijkend-paar

Reproductie: `generate({"skillId":"rk.v.005","tier":4,"variant":"verklaren","structure":"afwijkend-paar","seed":210})`.

Leerdoel: Evenredig en niet-evenredig onderscheiden. Tier: halve-eenheidsprijs.

### Leerlingopgave

> Een winkel rekent prijzen voor aantallen verpakkingen. De tabel geeft de volledige prijzen voor deze aantallen.
>
> Aantal eenheden | Prijs in euro
>
> 3 | 45/2
>
> 5 | 75/2
>
> 8 | 61
>
> Welke uitleg klopt?

- A: Ja, de prijs per eenheid blijft bij alle paren gelijk.
- B: Nee, door de vaste startkosten verandert de prijs per eenheid.
- C: Ja, want beide grootheden worden groter.
- D: Nee, minstens één paar heeft een andere prijs per eenheid.

Kies één antwoord.

### Docentinformatie

Antwoord: **Nee, minstens één paar heeft een andere prijs per eenheid.**.

1. Recht evenredig betekent: steeds dezelfde prijs per eenheid.
2. Deel elke prijs door het bijbehorende aantal. Alleen groei of een vast verschil is niet genoeg.
3. Vergelijk 45/2 : 3 met 61 : 8. Controleer ook de andere paren.

Uitleg: Nee, minstens één paar heeft een andere prijs per eenheid. De prijzen per eenheid zijn achtereenvolgens 15/2; 15/2; 61/8 euro. Bij recht evenredig hoort bij nul eenheden ook nul euro.

Mogelijke misconcepties: evenredig-afgewezen: Bereken de prijs per eenheid voor elk paar. Gelijke uitkomsten wijzen op recht evenredig. groei-is-evenredig: Samen groter worden is niet genoeg. Vergelijk de prijs per eenheid. oorzaak-verwisseld: Controleer of er startkosten zijn of juist één afwijkend paar. Deel elke prijs door het aantal.

Afbakening: Classificeren en verklaren van een relatie; geen ontbrekend tabelvak zoals rk.v.003, geen eenheidswaarde als einddoel zoals rk.v.004.

## rk.v.005 — tier 5, beoordelen, vaste-verhouding

Reproductie: `generate({"skillId":"rk.v.005","tier":5,"variant":"beoordelen","structure":"vaste-verhouding","seed":211})`.

Leerdoel: Evenredig en niet-evenredig onderscheiden. Tier: rationale-eenheidsprijs.

### Leerlingopgave

> Een verhuurder rekent prijzen voor uren huur. Elke eenheid kost 21/4 euro. Er zijn geen startkosten.
>
> Aantal eenheden | Prijs in euro
>
> 6 | 63/2
>
> 8 | 42
>
> 11 | 231/4
>
> Passen alle getoonde paren bij één recht evenredig verband?

- A: Nee
- B: Ja

Kies één antwoord.

### Docentinformatie

Antwoord: **Ja**.

1. Recht evenredig betekent: steeds dezelfde prijs per eenheid.
2. Deel elke prijs door het bijbehorende aantal. Alleen groei of een vast verschil is niet genoeg.
3. Vergelijk 63/2 : 6 met 231/4 : 11. Controleer ook de andere paren.

Uitleg: Ja, de prijs per eenheid blijft bij alle paren gelijk. De prijzen per eenheid zijn achtereenvolgens 21/4; 21/4; 21/4 euro. Bij recht evenredig hoort bij nul eenheden ook nul euro.

Mogelijke misconcepties: evenredig-afgewezen: Bereken de prijs per eenheid voor elk paar. Gelijke uitkomsten wijzen op recht evenredig. groei-is-evenredig: Samen groter worden is niet genoeg. Vergelijk de prijs per eenheid. oorzaak-verwisseld: Controleer of er startkosten zijn of juist één afwijkend paar. Deel elke prijs door het aantal.

Afbakening: Classificeren en verklaren van een relatie; geen ontbrekend tabelvak zoals rk.v.003, geen eenheidswaarde als einddoel zoals rk.v.004.

## rk.v.005 — tier 5, beoordelen, startkosten

Reproductie: `generate({"skillId":"rk.v.005","tier":5,"variant":"beoordelen","structure":"startkosten","seed":212})`.

Leerdoel: Evenredig en niet-evenredig onderscheiden. Tier: rationale-eenheidsprijs.

### Leerlingopgave

> Een winkel rekent prijzen voor aantallen verpakkingen. Je betaalt 5 euro startkosten en 13/4 euro per eenheid.
>
> Aantal eenheden | Prijs in euro
>
> 6 | 49/2
>
> 8 | 31
>
> 11 | 163/4
>
> Passen alle getoonde paren bij één recht evenredig verband?

- A: Nee
- B: Ja

Kies één antwoord.

### Docentinformatie

Antwoord: **Nee**.

1. Recht evenredig betekent: steeds dezelfde prijs per eenheid.
2. Deel elke prijs door het bijbehorende aantal. Alleen groei of een vast verschil is niet genoeg.
3. Vergelijk 49/2 : 6 met 163/4 : 11. Controleer ook de andere paren.

Uitleg: Nee, door de vaste startkosten verandert de prijs per eenheid. De prijzen per eenheid zijn achtereenvolgens 49/12; 31/8; 163/44 euro. Bij recht evenredig hoort bij nul eenheden ook nul euro.

Mogelijke misconcepties: evenredig-afgewezen: Bereken de prijs per eenheid voor elk paar. Gelijke uitkomsten wijzen op recht evenredig. groei-is-evenredig: Samen groter worden is niet genoeg. Vergelijk de prijs per eenheid. oorzaak-verwisseld: Controleer of er startkosten zijn of juist één afwijkend paar. Deel elke prijs door het aantal.

Afbakening: Classificeren en verklaren van een relatie; geen ontbrekend tabelvak zoals rk.v.003, geen eenheidswaarde als einddoel zoals rk.v.004.

## rk.v.005 — tier 5, beoordelen, afwijkend-paar

Reproductie: `generate({"skillId":"rk.v.005","tier":5,"variant":"beoordelen","structure":"afwijkend-paar","seed":213})`.

Leerdoel: Evenredig en niet-evenredig onderscheiden. Tier: rationale-eenheidsprijs.

### Leerlingopgave

> Een verhuurder rekent prijzen voor uren huur. De tabel geeft de volledige prijzen voor deze aantallen.
>
> Aantal eenheden | Prijs in euro
>
> 8 | 34
>
> 10 | 85/2
>
> 13 | 225/4
>
> Passen alle getoonde paren bij één recht evenredig verband?

- A: Ja
- B: Nee

Kies één antwoord.

### Docentinformatie

Antwoord: **Nee**.

1. Recht evenredig betekent: steeds dezelfde prijs per eenheid.
2. Deel elke prijs door het bijbehorende aantal. Alleen groei of een vast verschil is niet genoeg.
3. Vergelijk 34 : 8 met 225/4 : 13. Controleer ook de andere paren.

Uitleg: Nee, minstens één paar heeft een andere prijs per eenheid. De prijzen per eenheid zijn achtereenvolgens 17/4; 17/4; 225/52 euro. Bij recht evenredig hoort bij nul eenheden ook nul euro.

Mogelijke misconcepties: evenredig-afgewezen: Bereken de prijs per eenheid voor elk paar. Gelijke uitkomsten wijzen op recht evenredig. groei-is-evenredig: Samen groter worden is niet genoeg. Vergelijk de prijs per eenheid. oorzaak-verwisseld: Controleer of er startkosten zijn of juist één afwijkend paar. Deel elke prijs door het aantal.

Afbakening: Classificeren en verklaren van een relatie; geen ontbrekend tabelvak zoals rk.v.003, geen eenheidswaarde als einddoel zoals rk.v.004.

## rk.v.005 — tier 5, verklaren, vaste-verhouding

Reproductie: `generate({"skillId":"rk.v.005","tier":5,"variant":"verklaren","structure":"vaste-verhouding","seed":214})`.

Leerdoel: Evenredig en niet-evenredig onderscheiden. Tier: rationale-eenheidsprijs.

### Leerlingopgave

> Een winkel rekent prijzen voor aantallen verpakkingen. Elke eenheid kost 21/4 euro. Er zijn geen startkosten.
>
> Aantal eenheden | Prijs in euro
>
> 4 | 21
>
> 6 | 63/2
>
> 9 | 189/4
>
> Welke uitleg klopt?

- A: Ja, want beide grootheden worden groter.
- B: Nee, minstens één paar heeft een andere prijs per eenheid.
- C: Nee, door de vaste startkosten verandert de prijs per eenheid.
- D: Ja, de prijs per eenheid blijft bij alle paren gelijk.

Kies één antwoord.

### Docentinformatie

Antwoord: **Ja, de prijs per eenheid blijft bij alle paren gelijk.**.

1. Recht evenredig betekent: steeds dezelfde prijs per eenheid.
2. Deel elke prijs door het bijbehorende aantal. Alleen groei of een vast verschil is niet genoeg.
3. Vergelijk 21 : 4 met 189/4 : 9. Controleer ook de andere paren.

Uitleg: Ja, de prijs per eenheid blijft bij alle paren gelijk. De prijzen per eenheid zijn achtereenvolgens 21/4; 21/4; 21/4 euro. Bij recht evenredig hoort bij nul eenheden ook nul euro.

Mogelijke misconcepties: evenredig-afgewezen: Bereken de prijs per eenheid voor elk paar. Gelijke uitkomsten wijzen op recht evenredig. groei-is-evenredig: Samen groter worden is niet genoeg. Vergelijk de prijs per eenheid. oorzaak-verwisseld: Controleer of er startkosten zijn of juist één afwijkend paar. Deel elke prijs door het aantal.

Afbakening: Classificeren en verklaren van een relatie; geen ontbrekend tabelvak zoals rk.v.003, geen eenheidswaarde als einddoel zoals rk.v.004.

## rk.v.005 — tier 5, verklaren, startkosten

Reproductie: `generate({"skillId":"rk.v.005","tier":5,"variant":"verklaren","structure":"startkosten","seed":215})`.

Leerdoel: Evenredig en niet-evenredig onderscheiden. Tier: rationale-eenheidsprijs.

### Leerlingopgave

> Een verhuurder rekent prijzen voor uren huur. Je betaalt 3 euro startkosten en 17/4 euro per eenheid.
>
> Aantal eenheden | Prijs in euro
>
> 2 | 23/2
>
> 4 | 20
>
> 7 | 131/4
>
> Welke uitleg klopt?

- A: Ja, want beide grootheden worden groter.
- B: Nee, door de vaste startkosten verandert de prijs per eenheid.
- C: Ja, de prijs per eenheid blijft bij alle paren gelijk.
- D: Nee, minstens één paar heeft een andere prijs per eenheid.

Kies één antwoord.

### Docentinformatie

Antwoord: **Nee, door de vaste startkosten verandert de prijs per eenheid.**.

1. Recht evenredig betekent: steeds dezelfde prijs per eenheid.
2. Deel elke prijs door het bijbehorende aantal. Alleen groei of een vast verschil is niet genoeg.
3. Vergelijk 23/2 : 2 met 131/4 : 7. Controleer ook de andere paren.

Uitleg: Nee, door de vaste startkosten verandert de prijs per eenheid. De prijzen per eenheid zijn achtereenvolgens 23/4; 5; 131/28 euro. Bij recht evenredig hoort bij nul eenheden ook nul euro.

Mogelijke misconcepties: evenredig-afgewezen: Bereken de prijs per eenheid voor elk paar. Gelijke uitkomsten wijzen op recht evenredig. groei-is-evenredig: Samen groter worden is niet genoeg. Vergelijk de prijs per eenheid. oorzaak-verwisseld: Controleer of er startkosten zijn of juist één afwijkend paar. Deel elke prijs door het aantal.

Afbakening: Classificeren en verklaren van een relatie; geen ontbrekend tabelvak zoals rk.v.003, geen eenheidswaarde als einddoel zoals rk.v.004.

## rk.v.005 — tier 5, verklaren, afwijkend-paar

Reproductie: `generate({"skillId":"rk.v.005","tier":5,"variant":"verklaren","structure":"afwijkend-paar","seed":216})`.

Leerdoel: Evenredig en niet-evenredig onderscheiden. Tier: rationale-eenheidsprijs.

### Leerlingopgave

> Een winkel rekent prijzen voor aantallen verpakkingen. De tabel geeft de volledige prijzen voor deze aantallen.
>
> Aantal eenheden | Prijs in euro
>
> 5 | 145/4
>
> 7 | 203/4
>
> 10 | 147/2
>
> Welke uitleg klopt?

- A: Ja, want beide grootheden worden groter.
- B: Ja, de prijs per eenheid blijft bij alle paren gelijk.
- C: Nee, door de vaste startkosten verandert de prijs per eenheid.
- D: Nee, minstens één paar heeft een andere prijs per eenheid.

Kies één antwoord.

### Docentinformatie

Antwoord: **Nee, minstens één paar heeft een andere prijs per eenheid.**.

1. Recht evenredig betekent: steeds dezelfde prijs per eenheid.
2. Deel elke prijs door het bijbehorende aantal. Alleen groei of een vast verschil is niet genoeg.
3. Vergelijk 145/4 : 5 met 147/2 : 10. Controleer ook de andere paren.

Uitleg: Nee, minstens één paar heeft een andere prijs per eenheid. De prijzen per eenheid zijn achtereenvolgens 29/4; 29/4; 147/20 euro. Bij recht evenredig hoort bij nul eenheden ook nul euro.

Mogelijke misconcepties: evenredig-afgewezen: Bereken de prijs per eenheid voor elk paar. Gelijke uitkomsten wijzen op recht evenredig. groei-is-evenredig: Samen groter worden is niet genoeg. Vergelijk de prijs per eenheid. oorzaak-verwisseld: Controleer of er startkosten zijn of juist één afwijkend paar. Deel elke prijs door het aantal.

Afbakening: Classificeren en verklaren van een relatie; geen ontbrekend tabelvak zoals rk.v.003, geen eenheidswaarde als einddoel zoals rk.v.004.

## rk.v.007 — tier 1, geheel, aantal

Reproductie: `generate({"skillId":"rk.v.007","tier":1,"variant":"geheel","structure":"aantal","seed":217})`.

Leerdoel: Het geheel uit een breukdeel bepalen. Tier: eenheidsbreuk.

### Leerlingopgave

> Van een verzameling fiches is 1/2 deel bekend. Dat deel is 18 fiches. Hoe groot is het oorspronkelijke geheel in fiches?

Geef één exacte waarde. Een breuk of kommagetal mag.

### Docentinformatie

Antwoord: **36**.

1. Het gegeven getal is een deel. Het oorspronkelijke geheel is nog onbekend.
2. De breuk 1/2 beschrijft 1 van 2 gelijke delen. Deel de gegeven hoeveelheid eerst door 1.
3. Vermenigvuldig die uitkomst met 2 voor het geheel.

Uitleg: Eén van de 2 gelijke delen is 18 : 1 = 18 fiches. Het geheel is 18 × 2 = 36 fiches. Controle: 1/2 × 36 = 18.

Mogelijke misconcepties: deel-als-geheel: Je gebruikt het bekende deel als geheel. Zoek hoeveel alle gelijke delen samen zijn. vooruit-in-plaats-van-terug: Je berekent opnieuw een deel. Reken terug: deel door de teller en vermenigvuldig met de noemer. teller-overgeslagen: Het bekende deel bestaat uit meer dan één gelijk deel. Deel eerst door de teller.

Afbakening: Het deel is gegeven en het oorspronkelijke geheel onbekend. Bij b.quantity is juist het geheel gegeven.

## rk.v.007 — tier 1, geheel, geld

Reproductie: `generate({"skillId":"rk.v.007","tier":1,"variant":"geheel","structure":"geld","seed":218})`.

Leerdoel: Het geheel uit een breukdeel bepalen. Tier: eenheidsbreuk.

### Leerlingopgave

> Van een budget is 1/3 deel bekend. Dat deel is 18 euro. Hoe groot is het oorspronkelijke geheel in euro?

Geef één exacte waarde. Een breuk of kommagetal mag.

### Docentinformatie

Antwoord: **54**.

1. Het gegeven getal is een deel. Het oorspronkelijke geheel is nog onbekend.
2. De breuk 1/3 beschrijft 1 van 3 gelijke delen. Deel de gegeven hoeveelheid eerst door 1.
3. Vermenigvuldig die uitkomst met 3 voor het geheel.

Uitleg: Eén van de 3 gelijke delen is 18 : 1 = 18 euro. Het geheel is 18 × 3 = 54 euro. Controle: 1/3 × 54 = 18.

Mogelijke misconcepties: deel-als-geheel: Je gebruikt het bekende deel als geheel. Zoek hoeveel alle gelijke delen samen zijn. vooruit-in-plaats-van-terug: Je berekent opnieuw een deel. Reken terug: deel door de teller en vermenigvuldig met de noemer. teller-overgeslagen: Het bekende deel bestaat uit meer dan één gelijk deel. Deel eerst door de teller.

Afbakening: Het deel is gegeven en het oorspronkelijke geheel onbekend. Bij b.quantity is juist het geheel gegeven.

## rk.v.007 — tier 1, geheel, maat

Reproductie: `generate({"skillId":"rk.v.007","tier":1,"variant":"geheel","structure":"maat","seed":219})`.

Leerdoel: Het geheel uit een breukdeel bepalen. Tier: eenheidsbreuk.

### Leerlingopgave

> Van een lint is 1/4 deel bekend. Dat deel is 18 meter. Hoe groot is het oorspronkelijke geheel in meter?

Geef één exacte waarde. Een breuk of kommagetal mag.

### Docentinformatie

Antwoord: **72**.

1. Het gegeven getal is een deel. Het oorspronkelijke geheel is nog onbekend.
2. De breuk 1/4 beschrijft 1 van 4 gelijke delen. Deel de gegeven hoeveelheid eerst door 1.
3. Vermenigvuldig die uitkomst met 4 voor het geheel.

Uitleg: Eén van de 4 gelijke delen is 18 : 1 = 18 meter. Het geheel is 18 × 4 = 72 meter. Controle: 1/4 × 72 = 18.

Mogelijke misconcepties: deel-als-geheel: Je gebruikt het bekende deel als geheel. Zoek hoeveel alle gelijke delen samen zijn. vooruit-in-plaats-van-terug: Je berekent opnieuw een deel. Reken terug: deel door de teller en vermenigvuldig met de noemer. teller-overgeslagen: Het bekende deel bestaat uit meer dan één gelijk deel. Deel eerst door de teller.

Afbakening: Het deel is gegeven en het oorspronkelijke geheel onbekend. Bij b.quantity is juist het geheel gegeven.

## rk.v.007 — tier 1, aanvullen, aantal

Reproductie: `generate({"skillId":"rk.v.007","tier":1,"variant":"aanvullen","structure":"aantal","seed":220})`.

Leerdoel: Het geheel uit een breukdeel bepalen. Tier: eenheidsbreuk.

### Leerlingopgave

> Van een verzameling knikkers is 1/5 deel bekend. Dat deel is 6 knikkers. Geef eerst het oorspronkelijke geheel in knikkers. Hoeveel knikkers moet je daarna nog toevoegen aan het bekende deel om dat geheel te krijgen?

Geef twee exacte waarden: geheel; nog toe te voegen. Gebruik een puntkomma.

### Docentinformatie

Antwoord: **30; 24**.

1. Het gegeven getal is een deel. Het oorspronkelijke geheel is nog onbekend.
2. De breuk 1/5 beschrijft 1 van 5 gelijke delen. Deel de gegeven hoeveelheid eerst door 1.
3. Vermenigvuldig die uitkomst met 5 voor het geheel. Trek daarna het bekende deel van het geheel af.

Uitleg: Eén van de 5 gelijke delen is 6 : 1 = 6 knikkers. Het geheel is 6 × 5 = 30 knikkers. Controle: 1/5 × 30 = 6. Nog nodig: 30 − 6 = 24 knikkers.

Mogelijke misconcepties: deel-als-geheel: Je gebruikt het bekende deel als geheel. Zoek hoeveel alle gelijke delen samen zijn. vooruit-in-plaats-van-terug: Je berekent opnieuw een deel. Reken terug: deel door de teller en vermenigvuldig met de noemer. teller-overgeslagen: Het bekende deel bestaat uit meer dan één gelijk deel. Deel eerst door de teller.

Afbakening: Het deel is gegeven en het oorspronkelijke geheel onbekend. Bij b.quantity is juist het geheel gegeven.

## rk.v.007 — tier 1, aanvullen, geld

Reproductie: `generate({"skillId":"rk.v.007","tier":1,"variant":"aanvullen","structure":"geld","seed":221})`.

Leerdoel: Het geheel uit een breukdeel bepalen. Tier: eenheidsbreuk.

### Leerlingopgave

> Van een spaarbedrag is 1/5 deel bekend. Dat deel is 14 euro. Geef eerst het oorspronkelijke geheel in euro. Hoeveel euro moet je daarna nog toevoegen aan het bekende deel om dat geheel te krijgen?

Geef twee exacte waarden: geheel; nog toe te voegen. Gebruik een puntkomma.

### Docentinformatie

Antwoord: **70; 56**.

1. Het gegeven getal is een deel. Het oorspronkelijke geheel is nog onbekend.
2. De breuk 1/5 beschrijft 1 van 5 gelijke delen. Deel de gegeven hoeveelheid eerst door 1.
3. Vermenigvuldig die uitkomst met 5 voor het geheel. Trek daarna het bekende deel van het geheel af.

Uitleg: Eén van de 5 gelijke delen is 14 : 1 = 14 euro. Het geheel is 14 × 5 = 70 euro. Controle: 1/5 × 70 = 14. Nog nodig: 70 − 14 = 56 euro.

Mogelijke misconcepties: deel-als-geheel: Je gebruikt het bekende deel als geheel. Zoek hoeveel alle gelijke delen samen zijn. vooruit-in-plaats-van-terug: Je berekent opnieuw een deel. Reken terug: deel door de teller en vermenigvuldig met de noemer. teller-overgeslagen: Het bekende deel bestaat uit meer dan één gelijk deel. Deel eerst door de teller.

Afbakening: Het deel is gegeven en het oorspronkelijke geheel onbekend. Bij b.quantity is juist het geheel gegeven.

## rk.v.007 — tier 1, aanvullen, maat

Reproductie: `generate({"skillId":"rk.v.007","tier":1,"variant":"aanvullen","structure":"maat","seed":222})`.

Leerdoel: Het geheel uit een breukdeel bepalen. Tier: eenheidsbreuk.

### Leerlingopgave

> Van een voorraad water is 1/5 deel bekend. Dat deel is 5 liter. Geef eerst het oorspronkelijke geheel in liter. Hoeveel liter moet je daarna nog toevoegen aan het bekende deel om dat geheel te krijgen?

Geef twee exacte waarden: geheel; nog toe te voegen. Gebruik een puntkomma.

### Docentinformatie

Antwoord: **25; 20**.

1. Het gegeven getal is een deel. Het oorspronkelijke geheel is nog onbekend.
2. De breuk 1/5 beschrijft 1 van 5 gelijke delen. Deel de gegeven hoeveelheid eerst door 1.
3. Vermenigvuldig die uitkomst met 5 voor het geheel. Trek daarna het bekende deel van het geheel af.

Uitleg: Eén van de 5 gelijke delen is 5 : 1 = 5 liter. Het geheel is 5 × 5 = 25 liter. Controle: 1/5 × 25 = 5. Nog nodig: 25 − 5 = 20 liter.

Mogelijke misconcepties: deel-als-geheel: Je gebruikt het bekende deel als geheel. Zoek hoeveel alle gelijke delen samen zijn. vooruit-in-plaats-van-terug: Je berekent opnieuw een deel. Reken terug: deel door de teller en vermenigvuldig met de noemer. teller-overgeslagen: Het bekende deel bestaat uit meer dan één gelijk deel. Deel eerst door de teller.

Afbakening: Het deel is gegeven en het oorspronkelijke geheel onbekend. Bij b.quantity is juist het geheel gegeven.

## rk.v.007 — tier 2, geheel, aantal

Reproductie: `generate({"skillId":"rk.v.007","tier":2,"variant":"geheel","structure":"aantal","seed":223})`.

Leerdoel: Het geheel uit een breukdeel bepalen. Tier: niet-eenheidsbreuk.

### Leerlingopgave

> Van een verzameling fiches is 3/4 deel bekend. Dat deel is 15 fiches. Hoe groot is het oorspronkelijke geheel in fiches?

Geef één exacte waarde. Een breuk of kommagetal mag.

### Docentinformatie

Antwoord: **20**.

1. Het gegeven getal is een deel. Het oorspronkelijke geheel is nog onbekend.
2. De breuk 3/4 beschrijft 3 van 4 gelijke delen. Deel de gegeven hoeveelheid eerst door 3.
3. Vermenigvuldig die uitkomst met 4 voor het geheel.

Uitleg: Eén van de 4 gelijke delen is 15 : 3 = 5 fiches. Het geheel is 5 × 4 = 20 fiches. Controle: 3/4 × 20 = 15.

Mogelijke misconcepties: deel-als-geheel: Je gebruikt het bekende deel als geheel. Zoek hoeveel alle gelijke delen samen zijn. vooruit-in-plaats-van-terug: Je berekent opnieuw een deel. Reken terug: deel door de teller en vermenigvuldig met de noemer. teller-overgeslagen: Het bekende deel bestaat uit meer dan één gelijk deel. Deel eerst door de teller.

Afbakening: Het deel is gegeven en het oorspronkelijke geheel onbekend. Bij b.quantity is juist het geheel gegeven.

## rk.v.007 — tier 2, geheel, geld

Reproductie: `generate({"skillId":"rk.v.007","tier":2,"variant":"geheel","structure":"geld","seed":224})`.

Leerdoel: Het geheel uit een breukdeel bepalen. Tier: niet-eenheidsbreuk.

### Leerlingopgave

> Van een budget is 5/6 deel bekend. Dat deel is 80 euro. Hoe groot is het oorspronkelijke geheel in euro?

Geef één exacte waarde. Een breuk of kommagetal mag.

### Docentinformatie

Antwoord: **96**.

1. Het gegeven getal is een deel. Het oorspronkelijke geheel is nog onbekend.
2. De breuk 5/6 beschrijft 5 van 6 gelijke delen. Deel de gegeven hoeveelheid eerst door 5.
3. Vermenigvuldig die uitkomst met 6 voor het geheel.

Uitleg: Eén van de 6 gelijke delen is 80 : 5 = 16 euro. Het geheel is 16 × 6 = 96 euro. Controle: 5/6 × 96 = 80.

Mogelijke misconcepties: deel-als-geheel: Je gebruikt het bekende deel als geheel. Zoek hoeveel alle gelijke delen samen zijn. vooruit-in-plaats-van-terug: Je berekent opnieuw een deel. Reken terug: deel door de teller en vermenigvuldig met de noemer. teller-overgeslagen: Het bekende deel bestaat uit meer dan één gelijk deel. Deel eerst door de teller.

Afbakening: Het deel is gegeven en het oorspronkelijke geheel onbekend. Bij b.quantity is juist het geheel gegeven.

## rk.v.007 — tier 2, geheel, maat

Reproductie: `generate({"skillId":"rk.v.007","tier":2,"variant":"geheel","structure":"maat","seed":225})`.

Leerdoel: Het geheel uit een breukdeel bepalen. Tier: niet-eenheidsbreuk.

### Leerlingopgave

> Van een lint is 2/5 deel bekend. Dat deel is 10 meter. Hoe groot is het oorspronkelijke geheel in meter?

Geef één exacte waarde. Een breuk of kommagetal mag.

### Docentinformatie

Antwoord: **25**.

1. Het gegeven getal is een deel. Het oorspronkelijke geheel is nog onbekend.
2. De breuk 2/5 beschrijft 2 van 5 gelijke delen. Deel de gegeven hoeveelheid eerst door 2.
3. Vermenigvuldig die uitkomst met 5 voor het geheel.

Uitleg: Eén van de 5 gelijke delen is 10 : 2 = 5 meter. Het geheel is 5 × 5 = 25 meter. Controle: 2/5 × 25 = 10.

Mogelijke misconcepties: deel-als-geheel: Je gebruikt het bekende deel als geheel. Zoek hoeveel alle gelijke delen samen zijn. vooruit-in-plaats-van-terug: Je berekent opnieuw een deel. Reken terug: deel door de teller en vermenigvuldig met de noemer. teller-overgeslagen: Het bekende deel bestaat uit meer dan één gelijk deel. Deel eerst door de teller.

Afbakening: Het deel is gegeven en het oorspronkelijke geheel onbekend. Bij b.quantity is juist het geheel gegeven.

## rk.v.007 — tier 2, aanvullen, aantal

Reproductie: `generate({"skillId":"rk.v.007","tier":2,"variant":"aanvullen","structure":"aantal","seed":226})`.

Leerdoel: Het geheel uit een breukdeel bepalen. Tier: niet-eenheidsbreuk.

### Leerlingopgave

> Van een verzameling knikkers is 2/5 deel bekend. Dat deel is 8 knikkers. Geef eerst het oorspronkelijke geheel in knikkers. Hoeveel knikkers moet je daarna nog toevoegen aan het bekende deel om dat geheel te krijgen?

Geef twee exacte waarden: geheel; nog toe te voegen. Gebruik een puntkomma.

### Docentinformatie

Antwoord: **20; 12**.

1. Het gegeven getal is een deel. Het oorspronkelijke geheel is nog onbekend.
2. De breuk 2/5 beschrijft 2 van 5 gelijke delen. Deel de gegeven hoeveelheid eerst door 2.
3. Vermenigvuldig die uitkomst met 5 voor het geheel. Trek daarna het bekende deel van het geheel af.

Uitleg: Eén van de 5 gelijke delen is 8 : 2 = 4 knikkers. Het geheel is 4 × 5 = 20 knikkers. Controle: 2/5 × 20 = 8. Nog nodig: 20 − 8 = 12 knikkers.

Mogelijke misconcepties: deel-als-geheel: Je gebruikt het bekende deel als geheel. Zoek hoeveel alle gelijke delen samen zijn. vooruit-in-plaats-van-terug: Je berekent opnieuw een deel. Reken terug: deel door de teller en vermenigvuldig met de noemer. teller-overgeslagen: Het bekende deel bestaat uit meer dan één gelijk deel. Deel eerst door de teller.

Afbakening: Het deel is gegeven en het oorspronkelijke geheel onbekend. Bij b.quantity is juist het geheel gegeven.

## rk.v.007 — tier 2, aanvullen, geld

Reproductie: `generate({"skillId":"rk.v.007","tier":2,"variant":"aanvullen","structure":"geld","seed":227})`.

Leerdoel: Het geheel uit een breukdeel bepalen. Tier: niet-eenheidsbreuk.

### Leerlingopgave

> Van een spaarbedrag is 2/5 deel bekend. Dat deel is 8 euro. Geef eerst het oorspronkelijke geheel in euro. Hoeveel euro moet je daarna nog toevoegen aan het bekende deel om dat geheel te krijgen?

Geef twee exacte waarden: geheel; nog toe te voegen. Gebruik een puntkomma.

### Docentinformatie

Antwoord: **20; 12**.

1. Het gegeven getal is een deel. Het oorspronkelijke geheel is nog onbekend.
2. De breuk 2/5 beschrijft 2 van 5 gelijke delen. Deel de gegeven hoeveelheid eerst door 2.
3. Vermenigvuldig die uitkomst met 5 voor het geheel. Trek daarna het bekende deel van het geheel af.

Uitleg: Eén van de 5 gelijke delen is 8 : 2 = 4 euro. Het geheel is 4 × 5 = 20 euro. Controle: 2/5 × 20 = 8. Nog nodig: 20 − 8 = 12 euro.

Mogelijke misconcepties: deel-als-geheel: Je gebruikt het bekende deel als geheel. Zoek hoeveel alle gelijke delen samen zijn. vooruit-in-plaats-van-terug: Je berekent opnieuw een deel. Reken terug: deel door de teller en vermenigvuldig met de noemer. teller-overgeslagen: Het bekende deel bestaat uit meer dan één gelijk deel. Deel eerst door de teller.

Afbakening: Het deel is gegeven en het oorspronkelijke geheel onbekend. Bij b.quantity is juist het geheel gegeven.

## rk.v.007 — tier 2, aanvullen, maat

Reproductie: `generate({"skillId":"rk.v.007","tier":2,"variant":"aanvullen","structure":"maat","seed":228})`.

Leerdoel: Het geheel uit een breukdeel bepalen. Tier: niet-eenheidsbreuk.

### Leerlingopgave

> Van een voorraad water is 3/4 deel bekend. Dat deel is 24 liter. Geef eerst het oorspronkelijke geheel in liter. Hoeveel liter moet je daarna nog toevoegen aan het bekende deel om dat geheel te krijgen?

Geef twee exacte waarden: geheel; nog toe te voegen. Gebruik een puntkomma.

### Docentinformatie

Antwoord: **32; 8**.

1. Het gegeven getal is een deel. Het oorspronkelijke geheel is nog onbekend.
2. De breuk 3/4 beschrijft 3 van 4 gelijke delen. Deel de gegeven hoeveelheid eerst door 3.
3. Vermenigvuldig die uitkomst met 4 voor het geheel. Trek daarna het bekende deel van het geheel af.

Uitleg: Eén van de 4 gelijke delen is 24 : 3 = 8 liter. Het geheel is 8 × 4 = 32 liter. Controle: 3/4 × 32 = 24. Nog nodig: 32 − 24 = 8 liter.

Mogelijke misconcepties: deel-als-geheel: Je gebruikt het bekende deel als geheel. Zoek hoeveel alle gelijke delen samen zijn. vooruit-in-plaats-van-terug: Je berekent opnieuw een deel. Reken terug: deel door de teller en vermenigvuldig met de noemer. teller-overgeslagen: Het bekende deel bestaat uit meer dan één gelijk deel. Deel eerst door de teller.

Afbakening: Het deel is gegeven en het oorspronkelijke geheel onbekend. Bij b.quantity is juist het geheel gegeven.

## rk.v.007 — tier 3, geheel, aantal

Reproductie: `generate({"skillId":"rk.v.007","tier":3,"variant":"geheel","structure":"aantal","seed":229})`.

Leerdoel: Het geheel uit een breukdeel bepalen. Tier: terug-via-een-deel.

### Leerlingopgave

> Van een verzameling fiches is 5/7 deel bekend. Dat deel is 50 fiches. Hoe groot is het oorspronkelijke geheel in fiches?

Geef één exacte waarde. Een breuk of kommagetal mag.

### Docentinformatie

Antwoord: **70**.

1. Het gegeven getal is een deel. Het oorspronkelijke geheel is nog onbekend.
2. De breuk 5/7 beschrijft 5 van 7 gelijke delen. Deel de gegeven hoeveelheid eerst door 5.
3. Vermenigvuldig die uitkomst met 7 voor het geheel.

Uitleg: Eén van de 7 gelijke delen is 50 : 5 = 10 fiches. Het geheel is 10 × 7 = 70 fiches. Controle: 5/7 × 70 = 50.

Mogelijke misconcepties: deel-als-geheel: Je gebruikt het bekende deel als geheel. Zoek hoeveel alle gelijke delen samen zijn. vooruit-in-plaats-van-terug: Je berekent opnieuw een deel. Reken terug: deel door de teller en vermenigvuldig met de noemer. teller-overgeslagen: Het bekende deel bestaat uit meer dan één gelijk deel. Deel eerst door de teller.

Afbakening: Het deel is gegeven en het oorspronkelijke geheel onbekend. Bij b.quantity is juist het geheel gegeven.

## rk.v.007 — tier 3, geheel, geld

Reproductie: `generate({"skillId":"rk.v.007","tier":3,"variant":"geheel","structure":"geld","seed":230})`.

Leerdoel: Het geheel uit een breukdeel bepalen. Tier: terug-via-een-deel.

### Leerlingopgave

> Van een budget is 5/6 deel bekend. Dat deel is 85 euro. Hoe groot is het oorspronkelijke geheel in euro?

Geef één exacte waarde. Een breuk of kommagetal mag.

### Docentinformatie

Antwoord: **102**.

1. Het gegeven getal is een deel. Het oorspronkelijke geheel is nog onbekend.
2. De breuk 5/6 beschrijft 5 van 6 gelijke delen. Deel de gegeven hoeveelheid eerst door 5.
3. Vermenigvuldig die uitkomst met 6 voor het geheel.

Uitleg: Eén van de 6 gelijke delen is 85 : 5 = 17 euro. Het geheel is 17 × 6 = 102 euro. Controle: 5/6 × 102 = 85.

Mogelijke misconcepties: deel-als-geheel: Je gebruikt het bekende deel als geheel. Zoek hoeveel alle gelijke delen samen zijn. vooruit-in-plaats-van-terug: Je berekent opnieuw een deel. Reken terug: deel door de teller en vermenigvuldig met de noemer. teller-overgeslagen: Het bekende deel bestaat uit meer dan één gelijk deel. Deel eerst door de teller.

Afbakening: Het deel is gegeven en het oorspronkelijke geheel onbekend. Bij b.quantity is juist het geheel gegeven.

## rk.v.007 — tier 3, geheel, maat

Reproductie: `generate({"skillId":"rk.v.007","tier":3,"variant":"geheel","structure":"maat","seed":231})`.

Leerdoel: Het geheel uit een breukdeel bepalen. Tier: terug-via-een-deel.

### Leerlingopgave

> Van een lint is 7/9 deel bekend. Dat deel is 98 meter. Hoe groot is het oorspronkelijke geheel in meter?

Geef één exacte waarde. Een breuk of kommagetal mag.

### Docentinformatie

Antwoord: **126**.

1. Het gegeven getal is een deel. Het oorspronkelijke geheel is nog onbekend.
2. De breuk 7/9 beschrijft 7 van 9 gelijke delen. Deel de gegeven hoeveelheid eerst door 7.
3. Vermenigvuldig die uitkomst met 9 voor het geheel.

Uitleg: Eén van de 9 gelijke delen is 98 : 7 = 14 meter. Het geheel is 14 × 9 = 126 meter. Controle: 7/9 × 126 = 98.

Mogelijke misconcepties: deel-als-geheel: Je gebruikt het bekende deel als geheel. Zoek hoeveel alle gelijke delen samen zijn. vooruit-in-plaats-van-terug: Je berekent opnieuw een deel. Reken terug: deel door de teller en vermenigvuldig met de noemer. teller-overgeslagen: Het bekende deel bestaat uit meer dan één gelijk deel. Deel eerst door de teller.

Afbakening: Het deel is gegeven en het oorspronkelijke geheel onbekend. Bij b.quantity is juist het geheel gegeven.

## rk.v.007 — tier 3, aanvullen, aantal

Reproductie: `generate({"skillId":"rk.v.007","tier":3,"variant":"aanvullen","structure":"aantal","seed":232})`.

Leerdoel: Het geheel uit een breukdeel bepalen. Tier: terug-via-een-deel.

### Leerlingopgave

> Van een verzameling knikkers is 3/5 deel bekend. Dat deel is 54 knikkers. Geef eerst het oorspronkelijke geheel in knikkers. Hoeveel knikkers moet je daarna nog toevoegen aan het bekende deel om dat geheel te krijgen?

Geef twee exacte waarden: geheel; nog toe te voegen. Gebruik een puntkomma.

### Docentinformatie

Antwoord: **90; 36**.

1. Het gegeven getal is een deel. Het oorspronkelijke geheel is nog onbekend.
2. De breuk 3/5 beschrijft 3 van 5 gelijke delen. Deel de gegeven hoeveelheid eerst door 3.
3. Vermenigvuldig die uitkomst met 5 voor het geheel. Trek daarna het bekende deel van het geheel af.

Uitleg: Eén van de 5 gelijke delen is 54 : 3 = 18 knikkers. Het geheel is 18 × 5 = 90 knikkers. Controle: 3/5 × 90 = 54. Nog nodig: 90 − 54 = 36 knikkers.

Mogelijke misconcepties: deel-als-geheel: Je gebruikt het bekende deel als geheel. Zoek hoeveel alle gelijke delen samen zijn. vooruit-in-plaats-van-terug: Je berekent opnieuw een deel. Reken terug: deel door de teller en vermenigvuldig met de noemer. teller-overgeslagen: Het bekende deel bestaat uit meer dan één gelijk deel. Deel eerst door de teller.

Afbakening: Het deel is gegeven en het oorspronkelijke geheel onbekend. Bij b.quantity is juist het geheel gegeven.

## rk.v.007 — tier 3, aanvullen, geld

Reproductie: `generate({"skillId":"rk.v.007","tier":3,"variant":"aanvullen","structure":"geld","seed":233})`.

Leerdoel: Het geheel uit een breukdeel bepalen. Tier: terug-via-een-deel.

### Leerlingopgave

> Van een spaarbedrag is 5/6 deel bekend. Dat deel is 95 euro. Geef eerst het oorspronkelijke geheel in euro. Hoeveel euro moet je daarna nog toevoegen aan het bekende deel om dat geheel te krijgen?

Geef twee exacte waarden: geheel; nog toe te voegen. Gebruik een puntkomma.

### Docentinformatie

Antwoord: **114; 19**.

1. Het gegeven getal is een deel. Het oorspronkelijke geheel is nog onbekend.
2. De breuk 5/6 beschrijft 5 van 6 gelijke delen. Deel de gegeven hoeveelheid eerst door 5.
3. Vermenigvuldig die uitkomst met 6 voor het geheel. Trek daarna het bekende deel van het geheel af.

Uitleg: Eén van de 6 gelijke delen is 95 : 5 = 19 euro. Het geheel is 19 × 6 = 114 euro. Controle: 5/6 × 114 = 95. Nog nodig: 114 − 95 = 19 euro.

Mogelijke misconcepties: deel-als-geheel: Je gebruikt het bekende deel als geheel. Zoek hoeveel alle gelijke delen samen zijn. vooruit-in-plaats-van-terug: Je berekent opnieuw een deel. Reken terug: deel door de teller en vermenigvuldig met de noemer. teller-overgeslagen: Het bekende deel bestaat uit meer dan één gelijk deel. Deel eerst door de teller.

Afbakening: Het deel is gegeven en het oorspronkelijke geheel onbekend. Bij b.quantity is juist het geheel gegeven.

## rk.v.007 — tier 3, aanvullen, maat

Reproductie: `generate({"skillId":"rk.v.007","tier":3,"variant":"aanvullen","structure":"maat","seed":234})`.

Leerdoel: Het geheel uit een breukdeel bepalen. Tier: terug-via-een-deel.

### Leerlingopgave

> Van een voorraad water is 2/5 deel bekend. Dat deel is 28 liter. Geef eerst het oorspronkelijke geheel in liter. Hoeveel liter moet je daarna nog toevoegen aan het bekende deel om dat geheel te krijgen?

Geef twee exacte waarden: geheel; nog toe te voegen. Gebruik een puntkomma.

### Docentinformatie

Antwoord: **70; 42**.

1. Het gegeven getal is een deel. Het oorspronkelijke geheel is nog onbekend.
2. De breuk 2/5 beschrijft 2 van 5 gelijke delen. Deel de gegeven hoeveelheid eerst door 2.
3. Vermenigvuldig die uitkomst met 5 voor het geheel. Trek daarna het bekende deel van het geheel af.

Uitleg: Eén van de 5 gelijke delen is 28 : 2 = 14 liter. Het geheel is 14 × 5 = 70 liter. Controle: 2/5 × 70 = 28. Nog nodig: 70 − 28 = 42 liter.

Mogelijke misconcepties: deel-als-geheel: Je gebruikt het bekende deel als geheel. Zoek hoeveel alle gelijke delen samen zijn. vooruit-in-plaats-van-terug: Je berekent opnieuw een deel. Reken terug: deel door de teller en vermenigvuldig met de noemer. teller-overgeslagen: Het bekende deel bestaat uit meer dan één gelijk deel. Deel eerst door de teller.

Afbakening: Het deel is gegeven en het oorspronkelijke geheel onbekend. Bij b.quantity is juist het geheel gegeven.

## rk.v.007 — tier 4, geheel, aantal

Reproductie: `generate({"skillId":"rk.v.007","tier":4,"variant":"geheel","structure":"aantal","seed":235})`.

Leerdoel: Het geheel uit een breukdeel bepalen. Tier: gebroken-bekend-deel.

### Leerlingopgave

> Van een verzameling fiches is 3/7 deel bekend. Dat deel is 18 fiches. Hoe groot is het oorspronkelijke geheel in fiches?

Geef één exacte waarde. Een breuk of kommagetal mag.

### Docentinformatie

Antwoord: **42**.

1. Het gegeven getal is een deel. Het oorspronkelijke geheel is nog onbekend.
2. De breuk 3/7 beschrijft 3 van 7 gelijke delen. Deel de gegeven hoeveelheid eerst door 3.
3. Vermenigvuldig die uitkomst met 7 voor het geheel.

Uitleg: Eén van de 7 gelijke delen is 18 : 3 = 6 fiches. Het geheel is 6 × 7 = 42 fiches. Controle: 3/7 × 42 = 18.

Mogelijke misconcepties: deel-als-geheel: Je gebruikt het bekende deel als geheel. Zoek hoeveel alle gelijke delen samen zijn. vooruit-in-plaats-van-terug: Je berekent opnieuw een deel. Reken terug: deel door de teller en vermenigvuldig met de noemer. teller-overgeslagen: Het bekende deel bestaat uit meer dan één gelijk deel. Deel eerst door de teller.

Afbakening: Het deel is gegeven en het oorspronkelijke geheel onbekend. Bij b.quantity is juist het geheel gegeven.

## rk.v.007 — tier 4, geheel, geld

Reproductie: `generate({"skillId":"rk.v.007","tier":4,"variant":"geheel","structure":"geld","seed":236})`.

Leerdoel: Het geheel uit een breukdeel bepalen. Tier: gebroken-bekend-deel.

### Leerlingopgave

> Van een budget is 5/6 deel bekend. Dat deel is 2 euro. Hoe groot is het oorspronkelijke geheel in euro?

Geef één exacte waarde. Een breuk of kommagetal mag.

### Docentinformatie

Antwoord: **12/5**.

1. Het gegeven getal is een deel. Het oorspronkelijke geheel is nog onbekend.
2. De breuk 5/6 beschrijft 5 van 6 gelijke delen. Deel de gegeven hoeveelheid eerst door 5.
3. Vermenigvuldig die uitkomst met 6 voor het geheel.

Uitleg: Eén van de 6 gelijke delen is 2 : 5 = 2/5 euro. Het geheel is 2/5 × 6 = 12/5 euro. Controle: 5/6 × 12/5 = 2.

Mogelijke misconcepties: deel-als-geheel: Je gebruikt het bekende deel als geheel. Zoek hoeveel alle gelijke delen samen zijn. vooruit-in-plaats-van-terug: Je berekent opnieuw een deel. Reken terug: deel door de teller en vermenigvuldig met de noemer. teller-overgeslagen: Het bekende deel bestaat uit meer dan één gelijk deel. Deel eerst door de teller.

Afbakening: Het deel is gegeven en het oorspronkelijke geheel onbekend. Bij b.quantity is juist het geheel gegeven.

## rk.v.007 — tier 4, geheel, maat

Reproductie: `generate({"skillId":"rk.v.007","tier":4,"variant":"geheel","structure":"maat","seed":237})`.

Leerdoel: Het geheel uit een breukdeel bepalen. Tier: gebroken-bekend-deel.

### Leerlingopgave

> Van een lint is 4/5 deel bekend. Dat deel is 37/2 meter. Hoe groot is het oorspronkelijke geheel in meter?

Geef één exacte waarde. Een breuk of kommagetal mag.

### Docentinformatie

Antwoord: **185/8**.

1. Het gegeven getal is een deel. Het oorspronkelijke geheel is nog onbekend.
2. De breuk 4/5 beschrijft 4 van 5 gelijke delen. Deel de gegeven hoeveelheid eerst door 4.
3. Vermenigvuldig die uitkomst met 5 voor het geheel.

Uitleg: Eén van de 5 gelijke delen is 37/2 : 4 = 37/8 meter. Het geheel is 37/8 × 5 = 185/8 meter. Controle: 4/5 × 185/8 = 37/2.

Mogelijke misconcepties: deel-als-geheel: Je gebruikt het bekende deel als geheel. Zoek hoeveel alle gelijke delen samen zijn. vooruit-in-plaats-van-terug: Je berekent opnieuw een deel. Reken terug: deel door de teller en vermenigvuldig met de noemer. teller-overgeslagen: Het bekende deel bestaat uit meer dan één gelijk deel. Deel eerst door de teller.

Afbakening: Het deel is gegeven en het oorspronkelijke geheel onbekend. Bij b.quantity is juist het geheel gegeven.

## rk.v.007 — tier 4, aanvullen, aantal

Reproductie: `generate({"skillId":"rk.v.007","tier":4,"variant":"aanvullen","structure":"aantal","seed":238})`.

Leerdoel: Het geheel uit een breukdeel bepalen. Tier: gebroken-bekend-deel.

### Leerlingopgave

> Van een verzameling knikkers is 7/8 deel bekend. Dat deel is 91 knikkers. Geef eerst het oorspronkelijke geheel in knikkers. Hoeveel knikkers moet je daarna nog toevoegen aan het bekende deel om dat geheel te krijgen?

Geef twee exacte waarden: geheel; nog toe te voegen. Gebruik een puntkomma.

### Docentinformatie

Antwoord: **104; 13**.

1. Het gegeven getal is een deel. Het oorspronkelijke geheel is nog onbekend.
2. De breuk 7/8 beschrijft 7 van 8 gelijke delen. Deel de gegeven hoeveelheid eerst door 7.
3. Vermenigvuldig die uitkomst met 8 voor het geheel. Trek daarna het bekende deel van het geheel af.

Uitleg: Eén van de 8 gelijke delen is 91 : 7 = 13 knikkers. Het geheel is 13 × 8 = 104 knikkers. Controle: 7/8 × 104 = 91. Nog nodig: 104 − 91 = 13 knikkers.

Mogelijke misconcepties: deel-als-geheel: Je gebruikt het bekende deel als geheel. Zoek hoeveel alle gelijke delen samen zijn. vooruit-in-plaats-van-terug: Je berekent opnieuw een deel. Reken terug: deel door de teller en vermenigvuldig met de noemer. teller-overgeslagen: Het bekende deel bestaat uit meer dan één gelijk deel. Deel eerst door de teller.

Afbakening: Het deel is gegeven en het oorspronkelijke geheel onbekend. Bij b.quantity is juist het geheel gegeven.

## rk.v.007 — tier 4, aanvullen, geld

Reproductie: `generate({"skillId":"rk.v.007","tier":4,"variant":"aanvullen","structure":"geld","seed":239})`.

Leerdoel: Het geheel uit een breukdeel bepalen. Tier: gebroken-bekend-deel.

### Leerlingopgave

> Van een spaarbedrag is 5/8 deel bekend. Dat deel is 7/2 euro. Geef eerst het oorspronkelijke geheel in euro. Hoeveel euro moet je daarna nog toevoegen aan het bekende deel om dat geheel te krijgen?

Geef twee exacte waarden: geheel; nog toe te voegen. Gebruik een puntkomma.

### Docentinformatie

Antwoord: **28/5; 21/10**.

1. Het gegeven getal is een deel. Het oorspronkelijke geheel is nog onbekend.
2. De breuk 5/8 beschrijft 5 van 8 gelijke delen. Deel de gegeven hoeveelheid eerst door 5.
3. Vermenigvuldig die uitkomst met 8 voor het geheel. Trek daarna het bekende deel van het geheel af.

Uitleg: Eén van de 8 gelijke delen is 7/2 : 5 = 7/10 euro. Het geheel is 7/10 × 8 = 28/5 euro. Controle: 5/8 × 28/5 = 7/2. Nog nodig: 28/5 − 7/2 = 21/10 euro.

Mogelijke misconcepties: deel-als-geheel: Je gebruikt het bekende deel als geheel. Zoek hoeveel alle gelijke delen samen zijn. vooruit-in-plaats-van-terug: Je berekent opnieuw een deel. Reken terug: deel door de teller en vermenigvuldig met de noemer. teller-overgeslagen: Het bekende deel bestaat uit meer dan één gelijk deel. Deel eerst door de teller.

Afbakening: Het deel is gegeven en het oorspronkelijke geheel onbekend. Bij b.quantity is juist het geheel gegeven.

## rk.v.007 — tier 4, aanvullen, maat

Reproductie: `generate({"skillId":"rk.v.007","tier":4,"variant":"aanvullen","structure":"maat","seed":240})`.

Leerdoel: Het geheel uit een breukdeel bepalen. Tier: gebroken-bekend-deel.

### Leerlingopgave

> Van een voorraad water is 5/6 deel bekend. Dat deel is 13/2 liter. Geef eerst het oorspronkelijke geheel in liter. Hoeveel liter moet je daarna nog toevoegen aan het bekende deel om dat geheel te krijgen?

Geef twee exacte waarden: geheel; nog toe te voegen. Gebruik een puntkomma.

### Docentinformatie

Antwoord: **39/5; 13/10**.

1. Het gegeven getal is een deel. Het oorspronkelijke geheel is nog onbekend.
2. De breuk 5/6 beschrijft 5 van 6 gelijke delen. Deel de gegeven hoeveelheid eerst door 5.
3. Vermenigvuldig die uitkomst met 6 voor het geheel. Trek daarna het bekende deel van het geheel af.

Uitleg: Eén van de 6 gelijke delen is 13/2 : 5 = 13/10 liter. Het geheel is 13/10 × 6 = 39/5 liter. Controle: 5/6 × 39/5 = 13/2. Nog nodig: 39/5 − 13/2 = 13/10 liter.

Mogelijke misconcepties: deel-als-geheel: Je gebruikt het bekende deel als geheel. Zoek hoeveel alle gelijke delen samen zijn. vooruit-in-plaats-van-terug: Je berekent opnieuw een deel. Reken terug: deel door de teller en vermenigvuldig met de noemer. teller-overgeslagen: Het bekende deel bestaat uit meer dan één gelijk deel. Deel eerst door de teller.

Afbakening: Het deel is gegeven en het oorspronkelijke geheel onbekend. Bij b.quantity is juist het geheel gegeven.

## rk.v.007 — tier 5, geheel, aantal

Reproductie: `generate({"skillId":"rk.v.007","tier":5,"variant":"geheel","structure":"aantal","seed":241})`.

Leerdoel: Het geheel uit een breukdeel bepalen. Tier: rationaal-geheel.

### Leerlingopgave

> Van een verzameling fiches is 3/4 deel bekend. Dat deel is 90 fiches. Hoe groot is het oorspronkelijke geheel in fiches?

Geef één exacte waarde. Een breuk of kommagetal mag.

### Docentinformatie

Antwoord: **120**.

1. Het gegeven getal is een deel. Het oorspronkelijke geheel is nog onbekend.
2. De breuk 3/4 beschrijft 3 van 4 gelijke delen. Deel de gegeven hoeveelheid eerst door 3.
3. Vermenigvuldig die uitkomst met 4 voor het geheel.

Uitleg: Eén van de 4 gelijke delen is 90 : 3 = 30 fiches. Het geheel is 30 × 4 = 120 fiches. Controle: 3/4 × 120 = 90.

Mogelijke misconcepties: deel-als-geheel: Je gebruikt het bekende deel als geheel. Zoek hoeveel alle gelijke delen samen zijn. vooruit-in-plaats-van-terug: Je berekent opnieuw een deel. Reken terug: deel door de teller en vermenigvuldig met de noemer. teller-overgeslagen: Het bekende deel bestaat uit meer dan één gelijk deel. Deel eerst door de teller.

Afbakening: Het deel is gegeven en het oorspronkelijke geheel onbekend. Bij b.quantity is juist het geheel gegeven.

## rk.v.007 — tier 5, geheel, geld

Reproductie: `generate({"skillId":"rk.v.007","tier":5,"variant":"geheel","structure":"geld","seed":242})`.

Leerdoel: Het geheel uit een breukdeel bepalen. Tier: rationaal-geheel.

### Leerlingopgave

> Van een budget is 5/7 deel bekend. Dat deel is 1/5 euro. Hoe groot is het oorspronkelijke geheel in euro?

Geef één exacte waarde. Een breuk of kommagetal mag.

### Docentinformatie

Antwoord: **7/25**.

1. Het gegeven getal is een deel. Het oorspronkelijke geheel is nog onbekend.
2. De breuk 5/7 beschrijft 5 van 7 gelijke delen. Deel de gegeven hoeveelheid eerst door 5.
3. Vermenigvuldig die uitkomst met 7 voor het geheel.

Uitleg: Eén van de 7 gelijke delen is 1/5 : 5 = 1/25 euro. Het geheel is 1/25 × 7 = 7/25 euro. Controle: 5/7 × 7/25 = 1/5.

Mogelijke misconcepties: deel-als-geheel: Je gebruikt het bekende deel als geheel. Zoek hoeveel alle gelijke delen samen zijn. vooruit-in-plaats-van-terug: Je berekent opnieuw een deel. Reken terug: deel door de teller en vermenigvuldig met de noemer. teller-overgeslagen: Het bekende deel bestaat uit meer dan één gelijk deel. Deel eerst door de teller.

Afbakening: Het deel is gegeven en het oorspronkelijke geheel onbekend. Bij b.quantity is juist het geheel gegeven.

## rk.v.007 — tier 5, geheel, maat

Reproductie: `generate({"skillId":"rk.v.007","tier":5,"variant":"geheel","structure":"maat","seed":243})`.

Leerdoel: Het geheel uit een breukdeel bepalen. Tier: rationaal-geheel.

### Leerlingopgave

> Van een lint is 2/9 deel bekend. Dat deel is 52/3 meter. Hoe groot is het oorspronkelijke geheel in meter?

Geef één exacte waarde. Een breuk of kommagetal mag.

### Docentinformatie

Antwoord: **78**.

1. Het gegeven getal is een deel. Het oorspronkelijke geheel is nog onbekend.
2. De breuk 2/9 beschrijft 2 van 9 gelijke delen. Deel de gegeven hoeveelheid eerst door 2.
3. Vermenigvuldig die uitkomst met 9 voor het geheel.

Uitleg: Eén van de 9 gelijke delen is 52/3 : 2 = 26/3 meter. Het geheel is 26/3 × 9 = 78 meter. Controle: 2/9 × 78 = 52/3.

Mogelijke misconcepties: deel-als-geheel: Je gebruikt het bekende deel als geheel. Zoek hoeveel alle gelijke delen samen zijn. vooruit-in-plaats-van-terug: Je berekent opnieuw een deel. Reken terug: deel door de teller en vermenigvuldig met de noemer. teller-overgeslagen: Het bekende deel bestaat uit meer dan één gelijk deel. Deel eerst door de teller.

Afbakening: Het deel is gegeven en het oorspronkelijke geheel onbekend. Bij b.quantity is juist het geheel gegeven.

## rk.v.007 — tier 5, aanvullen, aantal

Reproductie: `generate({"skillId":"rk.v.007","tier":5,"variant":"aanvullen","structure":"aantal","seed":244})`.

Leerdoel: Het geheel uit een breukdeel bepalen. Tier: rationaal-geheel.

### Leerlingopgave

> Van een verzameling knikkers is 5/6 deel bekend. Dat deel is 60 knikkers. Geef eerst het oorspronkelijke geheel in knikkers. Hoeveel knikkers moet je daarna nog toevoegen aan het bekende deel om dat geheel te krijgen?

Geef twee exacte waarden: geheel; nog toe te voegen. Gebruik een puntkomma.

### Docentinformatie

Antwoord: **72; 12**.

1. Het gegeven getal is een deel. Het oorspronkelijke geheel is nog onbekend.
2. De breuk 5/6 beschrijft 5 van 6 gelijke delen. Deel de gegeven hoeveelheid eerst door 5.
3. Vermenigvuldig die uitkomst met 6 voor het geheel. Trek daarna het bekende deel van het geheel af.

Uitleg: Eén van de 6 gelijke delen is 60 : 5 = 12 knikkers. Het geheel is 12 × 6 = 72 knikkers. Controle: 5/6 × 72 = 60. Nog nodig: 72 − 60 = 12 knikkers.

Mogelijke misconcepties: deel-als-geheel: Je gebruikt het bekende deel als geheel. Zoek hoeveel alle gelijke delen samen zijn. vooruit-in-plaats-van-terug: Je berekent opnieuw een deel. Reken terug: deel door de teller en vermenigvuldig met de noemer. teller-overgeslagen: Het bekende deel bestaat uit meer dan één gelijk deel. Deel eerst door de teller.

Afbakening: Het deel is gegeven en het oorspronkelijke geheel onbekend. Bij b.quantity is juist het geheel gegeven.

## rk.v.007 — tier 5, aanvullen, geld

Reproductie: `generate({"skillId":"rk.v.007","tier":5,"variant":"aanvullen","structure":"geld","seed":245})`.

Leerdoel: Het geheel uit een breukdeel bepalen. Tier: rationaal-geheel.

### Leerlingopgave

> Van een spaarbedrag is 4/5 deel bekend. Dat deel is 1/5 euro. Geef eerst het oorspronkelijke geheel in euro. Hoeveel euro moet je daarna nog toevoegen aan het bekende deel om dat geheel te krijgen?

Geef twee exacte waarden: geheel; nog toe te voegen. Gebruik een puntkomma.

### Docentinformatie

Antwoord: **1/4; 1/20**.

1. Het gegeven getal is een deel. Het oorspronkelijke geheel is nog onbekend.
2. De breuk 4/5 beschrijft 4 van 5 gelijke delen. Deel de gegeven hoeveelheid eerst door 4.
3. Vermenigvuldig die uitkomst met 5 voor het geheel. Trek daarna het bekende deel van het geheel af.

Uitleg: Eén van de 5 gelijke delen is 1/5 : 4 = 1/20 euro. Het geheel is 1/20 × 5 = 1/4 euro. Controle: 4/5 × 1/4 = 1/5. Nog nodig: 1/4 − 1/5 = 1/20 euro.

Mogelijke misconcepties: deel-als-geheel: Je gebruikt het bekende deel als geheel. Zoek hoeveel alle gelijke delen samen zijn. vooruit-in-plaats-van-terug: Je berekent opnieuw een deel. Reken terug: deel door de teller en vermenigvuldig met de noemer. teller-overgeslagen: Het bekende deel bestaat uit meer dan één gelijk deel. Deel eerst door de teller.

Afbakening: Het deel is gegeven en het oorspronkelijke geheel onbekend. Bij b.quantity is juist het geheel gegeven.

## rk.v.007 — tier 5, aanvullen, maat

Reproductie: `generate({"skillId":"rk.v.007","tier":5,"variant":"aanvullen","structure":"maat","seed":246})`.

Leerdoel: Het geheel uit een breukdeel bepalen. Tier: rationaal-geheel.

### Leerlingopgave

> Van een voorraad water is 5/9 deel bekend. Dat deel is 25/3 liter. Geef eerst het oorspronkelijke geheel in liter. Hoeveel liter moet je daarna nog toevoegen aan het bekende deel om dat geheel te krijgen?

Geef twee exacte waarden: geheel; nog toe te voegen. Gebruik een puntkomma.

### Docentinformatie

Antwoord: **15; 20/3**.

1. Het gegeven getal is een deel. Het oorspronkelijke geheel is nog onbekend.
2. De breuk 5/9 beschrijft 5 van 9 gelijke delen. Deel de gegeven hoeveelheid eerst door 5.
3. Vermenigvuldig die uitkomst met 9 voor het geheel. Trek daarna het bekende deel van het geheel af.

Uitleg: Eén van de 9 gelijke delen is 25/3 : 5 = 5/3 liter. Het geheel is 5/3 × 9 = 15 liter. Controle: 5/9 × 15 = 25/3. Nog nodig: 15 − 25/3 = 20/3 liter.

Mogelijke misconcepties: deel-als-geheel: Je gebruikt het bekende deel als geheel. Zoek hoeveel alle gelijke delen samen zijn. vooruit-in-plaats-van-terug: Je berekent opnieuw een deel. Reken terug: deel door de teller en vermenigvuldig met de noemer. teller-overgeslagen: Het bekende deel bestaat uit meer dan één gelijk deel. Deel eerst door de teller.

Afbakening: Het deel is gegeven en het oorspronkelijke geheel onbekend. Bij b.quantity is juist het geheel gegeven.

## rk.v.008 — tier 1, eind, verkleinen

Reproductie: `generate({"skillId":"rk.v.008","tier":1,"variant":"eind","structure":"verkleinen","seed":247})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: halve-of-dubbele.

### Leerlingopgave

> Je verandert de lengte van een lint. Beginhoeveelheid: 36 meter. Schaalfactor: 1/2. Geef de eindhoeveelheid en daarna de verandering (eind min begin). Een afname schrijf je met een minteken.

Geef twee exacte waarden: eind; verandering. Gebruik een puntkomma.

### Docentinformatie

Antwoord: **18; -18**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Vermenigvuldig 36 met 1/2. Tel de factor niet bij de hoeveelheid op.

Uitleg: De eindhoeveelheid is 36 × 1/2 = 18 meter. De verandering is eind min begin: -18 meter. De hoeveelheid wordt kleiner.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 1, eind, vergroten

Reproductie: `generate({"skillId":"rk.v.008","tier":1,"variant":"eind","structure":"vergroten","seed":248})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: halve-of-dubbele.

### Leerlingopgave

> Je verandert de hoeveelheid water. Beginhoeveelheid: 12 liter. Schaalfactor: 2. Geef de eindhoeveelheid en daarna de verandering (eind min begin). Een afname schrijf je met een minteken.

Geef twee exacte waarden: eind; verandering. Gebruik een puntkomma.

### Docentinformatie

Antwoord: **24; 12**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Vermenigvuldig 12 met 2. Tel de factor niet bij de hoeveelheid op.

Uitleg: De eindhoeveelheid is 12 × 2 = 24 liter. De verandering is eind min begin: 12 liter. De hoeveelheid wordt groter.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 1, factor, verkleinen

Reproductie: `generate({"skillId":"rk.v.008","tier":1,"variant":"factor","structure":"verkleinen","seed":249})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: halve-of-dubbele.

### Leerlingopgave

> Je verandert de lengte van een lint. Beginhoeveelheid: 28 meter. Eindhoeveelheid: 14 meter. Welke schaalfactor verandert begin in eind?

Geef de exacte vermenigvuldigingsfactor. Een breuk of kommagetal mag.

### Docentinformatie

Antwoord: **1/2**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Deel 14 door 28.

Uitleg: De factor is eind : begin = 14 : 28 = 1/2. Terugcontrole: 28 × 1/2 = 14. De hoeveelheid wordt kleiner.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 1, factor, vergroten

Reproductie: `generate({"skillId":"rk.v.008","tier":1,"variant":"factor","structure":"vergroten","seed":250})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: halve-of-dubbele.

### Leerlingopgave

> Je verandert de hoeveelheid water. Beginhoeveelheid: 20 liter. Eindhoeveelheid: 40 liter. Welke schaalfactor verandert begin in eind?

Geef de exacte vermenigvuldigingsfactor. Een breuk of kommagetal mag.

### Docentinformatie

Antwoord: **2**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Deel 40 door 20.

Uitleg: De factor is eind : begin = 40 : 20 = 2. Terugcontrole: 20 × 2 = 40. De hoeveelheid wordt groter.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 1, vergelijken, verkleinen

Reproductie: `generate({"skillId":"rk.v.008","tier":1,"variant":"vergelijken","structure":"verkleinen","seed":251})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: halve-of-dubbele.

### Leerlingopgave

> Je verandert de lengte van een lint. Beginhoeveelheid: 28 meter. Schaalfactor: 1/2. Welke uitspraak over de verandering klopt?

- A: De hoeveelheid blijft gelijk, want de eenheid verandert niet.
- B: De hoeveelheid wordt groter, want de factor is een breuk.
- C: De hoeveelheid wordt kleiner, want de factor is kleiner dan 1.

Kies één antwoord.

### Docentinformatie

Antwoord: **De hoeveelheid wordt kleiner, want de factor is kleiner dan 1.**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Vermenigvuldig 28 met 1/2. Tel de factor niet bij de hoeveelheid op.

Uitleg: De hoeveelheid wordt kleiner, want de factor is kleiner dan 1. Begin × factor = 28 × 1/2 = 14 meter. Een factor is geen hoeveelheid die je erbij telt.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 1, vergelijken, vergroten

Reproductie: `generate({"skillId":"rk.v.008","tier":1,"variant":"vergelijken","structure":"vergroten","seed":252})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: halve-of-dubbele.

### Leerlingopgave

> Je verandert de hoeveelheid water. Beginhoeveelheid: 36 liter. Schaalfactor: 2. Welke uitspraak over de verandering klopt?

- A: De hoeveelheid wordt groter, want de factor is groter dan 1.
- B: De hoeveelheid blijft gelijk, want de eenheid verandert niet.
- C: De hoeveelheid wordt kleiner, want de factor is een breuk.

Kies één antwoord.

### Docentinformatie

Antwoord: **De hoeveelheid wordt groter, want de factor is groter dan 1.**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Vermenigvuldig 36 met 2. Tel de factor niet bij de hoeveelheid op.

Uitleg: De hoeveelheid wordt groter, want de factor is groter dan 1. Begin × factor = 36 × 2 = 72 liter. Een factor is geen hoeveelheid die je erbij telt.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 1, fout, verkleinen

Reproductie: `generate({"skillId":"rk.v.008","tier":1,"variant":"fout","structure":"verkleinen","seed":253})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: halve-of-dubbele.

### Leerlingopgave

> Je verandert de lengte van een lint. Beginhoeveelheid: 22 meter. Schaalfactor: 1/2. Sam zegt: ik tel 1/2 bij de beginhoeveelheid op en krijg 45/2 meter. Welke beoordeling klopt?

- A: De optelling klopt. De eindhoeveelheid is 45/2 meter.
- B: De optelling klopt niet. Je moet vermenigvuldigen; de eindhoeveelheid is 11 meter.
- C: Je moet door de factor delen; de eindhoeveelheid is 44 meter.

Kies één antwoord.

### Docentinformatie

Antwoord: **De optelling klopt niet. Je moet vermenigvuldigen; de eindhoeveelheid is 11 meter.**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Vermenigvuldig 22 met 1/2. Tel de factor niet bij de hoeveelheid op.

Uitleg: De optelling klopt niet. Je moet vermenigvuldigen; de eindhoeveelheid is 11 meter. Begin × factor = 22 × 1/2 = 11 meter. Een factor is geen hoeveelheid die je erbij telt.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 1, fout, vergroten

Reproductie: `generate({"skillId":"rk.v.008","tier":1,"variant":"fout","structure":"vergroten","seed":254})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: halve-of-dubbele.

### Leerlingopgave

> Je verandert de hoeveelheid water. Beginhoeveelheid: 20 liter. Schaalfactor: 2. Sam zegt: ik tel 2 bij de beginhoeveelheid op en krijg 22 liter. Welke beoordeling klopt?

- A: De optelling klopt niet. Je moet vermenigvuldigen; de eindhoeveelheid is 40 liter.
- B: De optelling klopt. De eindhoeveelheid is 22 liter.
- C: Je moet door de factor delen; de eindhoeveelheid is 10 liter.

Kies één antwoord.

### Docentinformatie

Antwoord: **De optelling klopt niet. Je moet vermenigvuldigen; de eindhoeveelheid is 40 liter.**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Vermenigvuldig 20 met 2. Tel de factor niet bij de hoeveelheid op.

Uitleg: De optelling klopt niet. Je moet vermenigvuldigen; de eindhoeveelheid is 40 liter. Begin × factor = 20 × 2 = 40 liter. Een factor is geen hoeveelheid die je erbij telt.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 2, eind, verkleinen

Reproductie: `generate({"skillId":"rk.v.008","tier":2,"variant":"eind","structure":"verkleinen","seed":255})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: eenvoudige-breukfactor.

### Leerlingopgave

> Je verandert de lengte van een lint. Beginhoeveelheid: 48 meter. Schaalfactor: 2/3. Geef de eindhoeveelheid en daarna de verandering (eind min begin). Een afname schrijf je met een minteken.

Geef twee exacte waarden: eind; verandering. Gebruik een puntkomma.

### Docentinformatie

Antwoord: **32; -16**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Vermenigvuldig 48 met 2/3. Tel de factor niet bij de hoeveelheid op.

Uitleg: De eindhoeveelheid is 48 × 2/3 = 32 meter. De verandering is eind min begin: -16 meter. De hoeveelheid wordt kleiner.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 2, eind, vergroten

Reproductie: `generate({"skillId":"rk.v.008","tier":2,"variant":"eind","structure":"vergroten","seed":256})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: eenvoudige-breukfactor.

### Leerlingopgave

> Je verandert de hoeveelheid water. Beginhoeveelheid: 51 liter. Schaalfactor: 3/2. Geef de eindhoeveelheid en daarna de verandering (eind min begin). Een afname schrijf je met een minteken.

Geef twee exacte waarden: eind; verandering. Gebruik een puntkomma.

### Docentinformatie

Antwoord: **153/2; 51/2**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Vermenigvuldig 51 met 3/2. Tel de factor niet bij de hoeveelheid op.

Uitleg: De eindhoeveelheid is 51 × 3/2 = 153/2 liter. De verandering is eind min begin: 51/2 liter. De hoeveelheid wordt groter.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 2, factor, verkleinen

Reproductie: `generate({"skillId":"rk.v.008","tier":2,"variant":"factor","structure":"verkleinen","seed":257})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: eenvoudige-breukfactor.

### Leerlingopgave

> Je verandert de lengte van een lint. Beginhoeveelheid: 39 meter. Eindhoeveelheid: 26 meter. Welke schaalfactor verandert begin in eind?

Geef de exacte vermenigvuldigingsfactor. Een breuk of kommagetal mag.

### Docentinformatie

Antwoord: **2/3**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Deel 26 door 39.

Uitleg: De factor is eind : begin = 26 : 39 = 2/3. Terugcontrole: 39 × 2/3 = 26. De hoeveelheid wordt kleiner.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 2, factor, vergroten

Reproductie: `generate({"skillId":"rk.v.008","tier":2,"variant":"factor","structure":"vergroten","seed":258})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: eenvoudige-breukfactor.

### Leerlingopgave

> Je verandert de hoeveelheid water. Beginhoeveelheid: 48 liter. Eindhoeveelheid: 72 liter. Welke schaalfactor verandert begin in eind?

Geef de exacte vermenigvuldigingsfactor. Een breuk of kommagetal mag.

### Docentinformatie

Antwoord: **3/2**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Deel 72 door 48.

Uitleg: De factor is eind : begin = 72 : 48 = 3/2. Terugcontrole: 48 × 3/2 = 72. De hoeveelheid wordt groter.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 2, vergelijken, verkleinen

Reproductie: `generate({"skillId":"rk.v.008","tier":2,"variant":"vergelijken","structure":"verkleinen","seed":259})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: eenvoudige-breukfactor.

### Leerlingopgave

> Je verandert de lengte van een lint. Beginhoeveelheid: 18 meter. Schaalfactor: 2/3. Welke uitspraak over de verandering klopt?

- A: De hoeveelheid blijft gelijk, want de eenheid verandert niet.
- B: De hoeveelheid wordt kleiner, want de factor is kleiner dan 1.
- C: De hoeveelheid wordt groter, want de factor is een breuk.

Kies één antwoord.

### Docentinformatie

Antwoord: **De hoeveelheid wordt kleiner, want de factor is kleiner dan 1.**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Vermenigvuldig 18 met 2/3. Tel de factor niet bij de hoeveelheid op.

Uitleg: De hoeveelheid wordt kleiner, want de factor is kleiner dan 1. Begin × factor = 18 × 2/3 = 12 meter. Een factor is geen hoeveelheid die je erbij telt.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 2, vergelijken, vergroten

Reproductie: `generate({"skillId":"rk.v.008","tier":2,"variant":"vergelijken","structure":"vergroten","seed":260})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: eenvoudige-breukfactor.

### Leerlingopgave

> Je verandert de hoeveelheid water. Beginhoeveelheid: 36 liter. Schaalfactor: 3/2. Welke uitspraak over de verandering klopt?

- A: De hoeveelheid wordt kleiner, want de factor is een breuk.
- B: De hoeveelheid blijft gelijk, want de eenheid verandert niet.
- C: De hoeveelheid wordt groter, want de factor is groter dan 1.

Kies één antwoord.

### Docentinformatie

Antwoord: **De hoeveelheid wordt groter, want de factor is groter dan 1.**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Vermenigvuldig 36 met 3/2. Tel de factor niet bij de hoeveelheid op.

Uitleg: De hoeveelheid wordt groter, want de factor is groter dan 1. Begin × factor = 36 × 3/2 = 54 liter. Een factor is geen hoeveelheid die je erbij telt.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 2, fout, verkleinen

Reproductie: `generate({"skillId":"rk.v.008","tier":2,"variant":"fout","structure":"verkleinen","seed":261})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: eenvoudige-breukfactor.

### Leerlingopgave

> Je verandert de lengte van een lint. Beginhoeveelheid: 18 meter. Schaalfactor: 2/3. Sam zegt: ik tel 2/3 bij de beginhoeveelheid op en krijg 56/3 meter. Welke beoordeling klopt?

- A: De optelling klopt. De eindhoeveelheid is 56/3 meter.
- B: Je moet door de factor delen; de eindhoeveelheid is 27 meter.
- C: De optelling klopt niet. Je moet vermenigvuldigen; de eindhoeveelheid is 12 meter.

Kies één antwoord.

### Docentinformatie

Antwoord: **De optelling klopt niet. Je moet vermenigvuldigen; de eindhoeveelheid is 12 meter.**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Vermenigvuldig 18 met 2/3. Tel de factor niet bij de hoeveelheid op.

Uitleg: De optelling klopt niet. Je moet vermenigvuldigen; de eindhoeveelheid is 12 meter. Begin × factor = 18 × 2/3 = 12 meter. Een factor is geen hoeveelheid die je erbij telt.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 2, fout, vergroten

Reproductie: `generate({"skillId":"rk.v.008","tier":2,"variant":"fout","structure":"vergroten","seed":262})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: eenvoudige-breukfactor.

### Leerlingopgave

> Je verandert de hoeveelheid water. Beginhoeveelheid: 15 liter. Schaalfactor: 3/2. Sam zegt: ik tel 3/2 bij de beginhoeveelheid op en krijg 33/2 liter. Welke beoordeling klopt?

- A: Je moet door de factor delen; de eindhoeveelheid is 10 liter.
- B: De optelling klopt. De eindhoeveelheid is 33/2 liter.
- C: De optelling klopt niet. Je moet vermenigvuldigen; de eindhoeveelheid is 45/2 liter.

Kies één antwoord.

### Docentinformatie

Antwoord: **De optelling klopt niet. Je moet vermenigvuldigen; de eindhoeveelheid is 45/2 liter.**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Vermenigvuldig 15 met 3/2. Tel de factor niet bij de hoeveelheid op.

Uitleg: De optelling klopt niet. Je moet vermenigvuldigen; de eindhoeveelheid is 45/2 liter. Begin × factor = 15 × 3/2 = 45/2 liter. Een factor is geen hoeveelheid die je erbij telt.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 3, eind, verkleinen

Reproductie: `generate({"skillId":"rk.v.008","tier":3,"variant":"eind","structure":"verkleinen","seed":263})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: niet-eenheidsfactor.

### Leerlingopgave

> Je verandert de lengte van een lint. Beginhoeveelheid: 20 meter. Schaalfactor: 3/5. Geef de eindhoeveelheid en daarna de verandering (eind min begin). Een afname schrijf je met een minteken.

Geef twee exacte waarden: eind; verandering. Gebruik een puntkomma.

### Docentinformatie

Antwoord: **12; -8**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Vermenigvuldig 20 met 3/5. Tel de factor niet bij de hoeveelheid op.

Uitleg: De eindhoeveelheid is 20 × 3/5 = 12 meter. De verandering is eind min begin: -8 meter. De hoeveelheid wordt kleiner.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 3, eind, vergroten

Reproductie: `generate({"skillId":"rk.v.008","tier":3,"variant":"eind","structure":"vergroten","seed":264})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: niet-eenheidsfactor.

### Leerlingopgave

> Je verandert de hoeveelheid water. Beginhoeveelheid: 15 liter. Schaalfactor: 5/3. Geef de eindhoeveelheid en daarna de verandering (eind min begin). Een afname schrijf je met een minteken.

Geef twee exacte waarden: eind; verandering. Gebruik een puntkomma.

### Docentinformatie

Antwoord: **25; 10**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Vermenigvuldig 15 met 5/3. Tel de factor niet bij de hoeveelheid op.

Uitleg: De eindhoeveelheid is 15 × 5/3 = 25 liter. De verandering is eind min begin: 10 liter. De hoeveelheid wordt groter.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 3, factor, verkleinen

Reproductie: `generate({"skillId":"rk.v.008","tier":3,"variant":"factor","structure":"verkleinen","seed":265})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: niet-eenheidsfactor.

### Leerlingopgave

> Je verandert de lengte van een lint. Beginhoeveelheid: 55 meter. Eindhoeveelheid: 33 meter. Welke schaalfactor verandert begin in eind?

Geef de exacte vermenigvuldigingsfactor. Een breuk of kommagetal mag.

### Docentinformatie

Antwoord: **3/5**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Deel 33 door 55.

Uitleg: De factor is eind : begin = 33 : 55 = 3/5. Terugcontrole: 55 × 3/5 = 33. De hoeveelheid wordt kleiner.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 3, factor, vergroten

Reproductie: `generate({"skillId":"rk.v.008","tier":3,"variant":"factor","structure":"vergroten","seed":266})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: niet-eenheidsfactor.

### Leerlingopgave

> Je verandert de hoeveelheid water. Beginhoeveelheid: 15 liter. Eindhoeveelheid: 25 liter. Welke schaalfactor verandert begin in eind?

Geef de exacte vermenigvuldigingsfactor. Een breuk of kommagetal mag.

### Docentinformatie

Antwoord: **5/3**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Deel 25 door 15.

Uitleg: De factor is eind : begin = 25 : 15 = 5/3. Terugcontrole: 15 × 5/3 = 25. De hoeveelheid wordt groter.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 3, vergelijken, verkleinen

Reproductie: `generate({"skillId":"rk.v.008","tier":3,"variant":"vergelijken","structure":"verkleinen","seed":267})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: niet-eenheidsfactor.

### Leerlingopgave

> Je verandert de lengte van een lint. Beginhoeveelheid: 65 meter. Schaalfactor: 3/5. Welke uitspraak over de verandering klopt?

- A: De hoeveelheid wordt kleiner, want de factor is kleiner dan 1.
- B: De hoeveelheid wordt groter, want de factor is een breuk.
- C: De hoeveelheid blijft gelijk, want de eenheid verandert niet.

Kies één antwoord.

### Docentinformatie

Antwoord: **De hoeveelheid wordt kleiner, want de factor is kleiner dan 1.**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Vermenigvuldig 65 met 3/5. Tel de factor niet bij de hoeveelheid op.

Uitleg: De hoeveelheid wordt kleiner, want de factor is kleiner dan 1. Begin × factor = 65 × 3/5 = 39 meter. Een factor is geen hoeveelheid die je erbij telt.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 3, vergelijken, vergroten

Reproductie: `generate({"skillId":"rk.v.008","tier":3,"variant":"vergelijken","structure":"vergroten","seed":268})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: niet-eenheidsfactor.

### Leerlingopgave

> Je verandert de hoeveelheid water. Beginhoeveelheid: 55 liter. Schaalfactor: 5/3. Welke uitspraak over de verandering klopt?

- A: De hoeveelheid blijft gelijk, want de eenheid verandert niet.
- B: De hoeveelheid wordt groter, want de factor is groter dan 1.
- C: De hoeveelheid wordt kleiner, want de factor is een breuk.

Kies één antwoord.

### Docentinformatie

Antwoord: **De hoeveelheid wordt groter, want de factor is groter dan 1.**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Vermenigvuldig 55 met 5/3. Tel de factor niet bij de hoeveelheid op.

Uitleg: De hoeveelheid wordt groter, want de factor is groter dan 1. Begin × factor = 55 × 5/3 = 275/3 liter. Een factor is geen hoeveelheid die je erbij telt.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 3, fout, verkleinen

Reproductie: `generate({"skillId":"rk.v.008","tier":3,"variant":"fout","structure":"verkleinen","seed":269})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: niet-eenheidsfactor.

### Leerlingopgave

> Je verandert de lengte van een lint. Beginhoeveelheid: 30 meter. Schaalfactor: 3/5. Sam zegt: ik tel 3/5 bij de beginhoeveelheid op en krijg 153/5 meter. Welke beoordeling klopt?

- A: De optelling klopt. De eindhoeveelheid is 153/5 meter.
- B: Je moet door de factor delen; de eindhoeveelheid is 50 meter.
- C: De optelling klopt niet. Je moet vermenigvuldigen; de eindhoeveelheid is 18 meter.

Kies één antwoord.

### Docentinformatie

Antwoord: **De optelling klopt niet. Je moet vermenigvuldigen; de eindhoeveelheid is 18 meter.**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Vermenigvuldig 30 met 3/5. Tel de factor niet bij de hoeveelheid op.

Uitleg: De optelling klopt niet. Je moet vermenigvuldigen; de eindhoeveelheid is 18 meter. Begin × factor = 30 × 3/5 = 18 meter. Een factor is geen hoeveelheid die je erbij telt.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 3, fout, vergroten

Reproductie: `generate({"skillId":"rk.v.008","tier":3,"variant":"fout","structure":"vergroten","seed":270})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: niet-eenheidsfactor.

### Leerlingopgave

> Je verandert de hoeveelheid water. Beginhoeveelheid: 65 liter. Schaalfactor: 5/3. Sam zegt: ik tel 5/3 bij de beginhoeveelheid op en krijg 200/3 liter. Welke beoordeling klopt?

- A: Je moet door de factor delen; de eindhoeveelheid is 39 liter.
- B: De optelling klopt niet. Je moet vermenigvuldigen; de eindhoeveelheid is 325/3 liter.
- C: De optelling klopt. De eindhoeveelheid is 200/3 liter.

Kies één antwoord.

### Docentinformatie

Antwoord: **De optelling klopt niet. Je moet vermenigvuldigen; de eindhoeveelheid is 325/3 liter.**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Vermenigvuldig 65 met 5/3. Tel de factor niet bij de hoeveelheid op.

Uitleg: De optelling klopt niet. Je moet vermenigvuldigen; de eindhoeveelheid is 325/3 liter. Begin × factor = 65 × 5/3 = 325/3 liter. Een factor is geen hoeveelheid die je erbij telt.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 4, eind, verkleinen

Reproductie: `generate({"skillId":"rk.v.008","tier":4,"variant":"eind","structure":"verkleinen","seed":271})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: decimale-beginwaarde.

### Leerlingopgave

> Je verandert de lengte van een lint. Beginhoeveelheid: 17/2 meter. Schaalfactor: 3/4. Geef de eindhoeveelheid en daarna de verandering (eind min begin). Een afname schrijf je met een minteken.

Geef twee exacte waarden: eind; verandering. Gebruik een puntkomma.

### Docentinformatie

Antwoord: **51/8; -17/8**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Vermenigvuldig 17/2 met 3/4. Tel de factor niet bij de hoeveelheid op.

Uitleg: De eindhoeveelheid is 17/2 × 3/4 = 51/8 meter. De verandering is eind min begin: -17/8 meter. De hoeveelheid wordt kleiner.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 4, eind, vergroten

Reproductie: `generate({"skillId":"rk.v.008","tier":4,"variant":"eind","structure":"vergroten","seed":272})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: decimale-beginwaarde.

### Leerlingopgave

> Je verandert de hoeveelheid water. Beginhoeveelheid: 7/2 liter. Schaalfactor: 4/3. Geef de eindhoeveelheid en daarna de verandering (eind min begin). Een afname schrijf je met een minteken.

Geef twee exacte waarden: eind; verandering. Gebruik een puntkomma.

### Docentinformatie

Antwoord: **14/3; 7/6**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Vermenigvuldig 7/2 met 4/3. Tel de factor niet bij de hoeveelheid op.

Uitleg: De eindhoeveelheid is 7/2 × 4/3 = 14/3 liter. De verandering is eind min begin: 7/6 liter. De hoeveelheid wordt groter.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 4, factor, verkleinen

Reproductie: `generate({"skillId":"rk.v.008","tier":4,"variant":"factor","structure":"verkleinen","seed":273})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: decimale-beginwaarde.

### Leerlingopgave

> Je verandert de lengte van een lint. Beginhoeveelheid: 11/2 meter. Eindhoeveelheid: 33/8 meter. Welke schaalfactor verandert begin in eind?

Geef de exacte vermenigvuldigingsfactor. Een breuk of kommagetal mag.

### Docentinformatie

Antwoord: **3/4**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Deel 33/8 door 11/2.

Uitleg: De factor is eind : begin = 33/8 : 11/2 = 3/4. Terugcontrole: 11/2 × 3/4 = 33/8. De hoeveelheid wordt kleiner.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 4, factor, vergroten

Reproductie: `generate({"skillId":"rk.v.008","tier":4,"variant":"factor","structure":"vergroten","seed":274})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: decimale-beginwaarde.

### Leerlingopgave

> Je verandert de hoeveelheid water. Beginhoeveelheid: 11/2 liter. Eindhoeveelheid: 22/3 liter. Welke schaalfactor verandert begin in eind?

Geef de exacte vermenigvuldigingsfactor. Een breuk of kommagetal mag.

### Docentinformatie

Antwoord: **4/3**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Deel 22/3 door 11/2.

Uitleg: De factor is eind : begin = 22/3 : 11/2 = 4/3. Terugcontrole: 11/2 × 4/3 = 22/3. De hoeveelheid wordt groter.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 4, vergelijken, verkleinen

Reproductie: `generate({"skillId":"rk.v.008","tier":4,"variant":"vergelijken","structure":"verkleinen","seed":275})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: decimale-beginwaarde.

### Leerlingopgave

> Je verandert de lengte van een lint. Beginhoeveelheid: 25/2 meter. Schaalfactor: 3/4. Welke uitspraak over de verandering klopt?

- A: De hoeveelheid blijft gelijk, want de eenheid verandert niet.
- B: De hoeveelheid wordt groter, want de factor is een breuk.
- C: De hoeveelheid wordt kleiner, want de factor is kleiner dan 1.

Kies één antwoord.

### Docentinformatie

Antwoord: **De hoeveelheid wordt kleiner, want de factor is kleiner dan 1.**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Vermenigvuldig 25/2 met 3/4. Tel de factor niet bij de hoeveelheid op.

Uitleg: De hoeveelheid wordt kleiner, want de factor is kleiner dan 1. Begin × factor = 25/2 × 3/4 = 75/8 meter. Een factor is geen hoeveelheid die je erbij telt.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 4, vergelijken, vergroten

Reproductie: `generate({"skillId":"rk.v.008","tier":4,"variant":"vergelijken","structure":"vergroten","seed":276})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: decimale-beginwaarde.

### Leerlingopgave

> Je verandert de hoeveelheid water. Beginhoeveelheid: 21/2 liter. Schaalfactor: 4/3. Welke uitspraak over de verandering klopt?

- A: De hoeveelheid blijft gelijk, want de eenheid verandert niet.
- B: De hoeveelheid wordt groter, want de factor is groter dan 1.
- C: De hoeveelheid wordt kleiner, want de factor is een breuk.

Kies één antwoord.

### Docentinformatie

Antwoord: **De hoeveelheid wordt groter, want de factor is groter dan 1.**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Vermenigvuldig 21/2 met 4/3. Tel de factor niet bij de hoeveelheid op.

Uitleg: De hoeveelheid wordt groter, want de factor is groter dan 1. Begin × factor = 21/2 × 4/3 = 14 liter. Een factor is geen hoeveelheid die je erbij telt.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 4, fout, verkleinen

Reproductie: `generate({"skillId":"rk.v.008","tier":4,"variant":"fout","structure":"verkleinen","seed":277})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: decimale-beginwaarde.

### Leerlingopgave

> Je verandert de lengte van een lint. Beginhoeveelheid: 35/2 meter. Schaalfactor: 3/4. Sam zegt: ik tel 3/4 bij de beginhoeveelheid op en krijg 73/4 meter. Welke beoordeling klopt?

- A: De optelling klopt. De eindhoeveelheid is 73/4 meter.
- B: Je moet door de factor delen; de eindhoeveelheid is 70/3 meter.
- C: De optelling klopt niet. Je moet vermenigvuldigen; de eindhoeveelheid is 105/8 meter.

Kies één antwoord.

### Docentinformatie

Antwoord: **De optelling klopt niet. Je moet vermenigvuldigen; de eindhoeveelheid is 105/8 meter.**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Vermenigvuldig 35/2 met 3/4. Tel de factor niet bij de hoeveelheid op.

Uitleg: De optelling klopt niet. Je moet vermenigvuldigen; de eindhoeveelheid is 105/8 meter. Begin × factor = 35/2 × 3/4 = 105/8 meter. Een factor is geen hoeveelheid die je erbij telt.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 4, fout, vergroten

Reproductie: `generate({"skillId":"rk.v.008","tier":4,"variant":"fout","structure":"vergroten","seed":278})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: decimale-beginwaarde.

### Leerlingopgave

> Je verandert de hoeveelheid water. Beginhoeveelheid: 13/2 liter. Schaalfactor: 4/3. Sam zegt: ik tel 4/3 bij de beginhoeveelheid op en krijg 47/6 liter. Welke beoordeling klopt?

- A: De optelling klopt. De eindhoeveelheid is 47/6 liter.
- B: Je moet door de factor delen; de eindhoeveelheid is 39/8 liter.
- C: De optelling klopt niet. Je moet vermenigvuldigen; de eindhoeveelheid is 26/3 liter.

Kies één antwoord.

### Docentinformatie

Antwoord: **De optelling klopt niet. Je moet vermenigvuldigen; de eindhoeveelheid is 26/3 liter.**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Vermenigvuldig 13/2 met 4/3. Tel de factor niet bij de hoeveelheid op.

Uitleg: De optelling klopt niet. Je moet vermenigvuldigen; de eindhoeveelheid is 26/3 liter. Begin × factor = 13/2 × 4/3 = 26/3 liter. Een factor is geen hoeveelheid die je erbij telt.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 5, eind, verkleinen

Reproductie: `generate({"skillId":"rk.v.008","tier":5,"variant":"eind","structure":"verkleinen","seed":279})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: rationale-transformatie.

### Leerlingopgave

> Je verandert de lengte van een lint. Beginhoeveelheid: 16/3 meter. Schaalfactor: 4/7. Geef de eindhoeveelheid en daarna de verandering (eind min begin). Een afname schrijf je met een minteken.

Geef twee exacte waarden: eind; verandering. Gebruik een puntkomma.

### Docentinformatie

Antwoord: **64/21; -16/7**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Vermenigvuldig 16/3 met 4/7. Tel de factor niet bij de hoeveelheid op.

Uitleg: De eindhoeveelheid is 16/3 × 4/7 = 64/21 meter. De verandering is eind min begin: -16/7 meter. De hoeveelheid wordt kleiner.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 5, eind, vergroten

Reproductie: `generate({"skillId":"rk.v.008","tier":5,"variant":"eind","structure":"vergroten","seed":280})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: rationale-transformatie.

### Leerlingopgave

> Je verandert de hoeveelheid water. Beginhoeveelheid: 52/3 liter. Schaalfactor: 7/4. Geef de eindhoeveelheid en daarna de verandering (eind min begin). Een afname schrijf je met een minteken.

Geef twee exacte waarden: eind; verandering. Gebruik een puntkomma.

### Docentinformatie

Antwoord: **91/3; 13**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Vermenigvuldig 52/3 met 7/4. Tel de factor niet bij de hoeveelheid op.

Uitleg: De eindhoeveelheid is 52/3 × 7/4 = 91/3 liter. De verandering is eind min begin: 13 liter. De hoeveelheid wordt groter.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 5, factor, verkleinen

Reproductie: `generate({"skillId":"rk.v.008","tier":5,"variant":"factor","structure":"verkleinen","seed":281})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: rationale-transformatie.

### Leerlingopgave

> Je verandert de lengte van een lint. Beginhoeveelheid: 34/3 meter. Eindhoeveelheid: 136/21 meter. Welke schaalfactor verandert begin in eind?

Geef de exacte vermenigvuldigingsfactor. Een breuk of kommagetal mag.

### Docentinformatie

Antwoord: **4/7**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Deel 136/21 door 34/3.

Uitleg: De factor is eind : begin = 136/21 : 34/3 = 4/7. Terugcontrole: 34/3 × 4/7 = 136/21. De hoeveelheid wordt kleiner.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 5, factor, vergroten

Reproductie: `generate({"skillId":"rk.v.008","tier":5,"variant":"factor","structure":"vergroten","seed":282})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: rationale-transformatie.

### Leerlingopgave

> Je verandert de hoeveelheid water. Beginhoeveelheid: 16/3 liter. Eindhoeveelheid: 28/3 liter. Welke schaalfactor verandert begin in eind?

Geef de exacte vermenigvuldigingsfactor. Een breuk of kommagetal mag.

### Docentinformatie

Antwoord: **7/4**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Deel 28/3 door 16/3.

Uitleg: De factor is eind : begin = 28/3 : 16/3 = 7/4. Terugcontrole: 16/3 × 7/4 = 28/3. De hoeveelheid wordt groter.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 5, vergelijken, verkleinen

Reproductie: `generate({"skillId":"rk.v.008","tier":5,"variant":"vergelijken","structure":"verkleinen","seed":283})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: rationale-transformatie.

### Leerlingopgave

> Je verandert de lengte van een lint. Beginhoeveelheid: 40/3 meter. Schaalfactor: 4/7. Welke uitspraak over de verandering klopt?

- A: De hoeveelheid wordt groter, want de factor is een breuk.
- B: De hoeveelheid wordt kleiner, want de factor is kleiner dan 1.
- C: De hoeveelheid blijft gelijk, want de eenheid verandert niet.

Kies één antwoord.

### Docentinformatie

Antwoord: **De hoeveelheid wordt kleiner, want de factor is kleiner dan 1.**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Vermenigvuldig 40/3 met 4/7. Tel de factor niet bij de hoeveelheid op.

Uitleg: De hoeveelheid wordt kleiner, want de factor is kleiner dan 1. Begin × factor = 40/3 × 4/7 = 160/21 meter. Een factor is geen hoeveelheid die je erbij telt.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 5, vergelijken, vergroten

Reproductie: `generate({"skillId":"rk.v.008","tier":5,"variant":"vergelijken","structure":"vergroten","seed":284})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: rationale-transformatie.

### Leerlingopgave

> Je verandert de hoeveelheid water. Beginhoeveelheid: 43/3 liter. Schaalfactor: 7/4. Welke uitspraak over de verandering klopt?

- A: De hoeveelheid wordt groter, want de factor is groter dan 1.
- B: De hoeveelheid blijft gelijk, want de eenheid verandert niet.
- C: De hoeveelheid wordt kleiner, want de factor is een breuk.

Kies één antwoord.

### Docentinformatie

Antwoord: **De hoeveelheid wordt groter, want de factor is groter dan 1.**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Vermenigvuldig 43/3 met 7/4. Tel de factor niet bij de hoeveelheid op.

Uitleg: De hoeveelheid wordt groter, want de factor is groter dan 1. Begin × factor = 43/3 × 7/4 = 301/12 liter. Een factor is geen hoeveelheid die je erbij telt.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 5, fout, verkleinen

Reproductie: `generate({"skillId":"rk.v.008","tier":5,"variant":"fout","structure":"verkleinen","seed":285})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: rationale-transformatie.

### Leerlingopgave

> Je verandert de lengte van een lint. Beginhoeveelheid: 52/3 meter. Schaalfactor: 4/7. Sam zegt: ik tel 4/7 bij de beginhoeveelheid op en krijg 376/21 meter. Welke beoordeling klopt?

- A: De optelling klopt. De eindhoeveelheid is 376/21 meter.
- B: Je moet door de factor delen; de eindhoeveelheid is 91/3 meter.
- C: De optelling klopt niet. Je moet vermenigvuldigen; de eindhoeveelheid is 208/21 meter.

Kies één antwoord.

### Docentinformatie

Antwoord: **De optelling klopt niet. Je moet vermenigvuldigen; de eindhoeveelheid is 208/21 meter.**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Vermenigvuldig 52/3 met 4/7. Tel de factor niet bij de hoeveelheid op.

Uitleg: De optelling klopt niet. Je moet vermenigvuldigen; de eindhoeveelheid is 208/21 meter. Begin × factor = 52/3 × 4/7 = 208/21 meter. Een factor is geen hoeveelheid die je erbij telt.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.

## rk.v.008 — tier 5, fout, vergroten

Reproductie: `generate({"skillId":"rk.v.008","tier":5,"variant":"fout","structure":"vergroten","seed":286})`.

Leerdoel: Hoeveelheden schalen met een breukfactor. Tier: rationale-transformatie.

### Leerlingopgave

> Je verandert de hoeveelheid water. Beginhoeveelheid: 13/3 liter. Schaalfactor: 7/4. Sam zegt: ik tel 7/4 bij de beginhoeveelheid op en krijg 73/12 liter. Welke beoordeling klopt?

- A: De optelling klopt. De eindhoeveelheid is 73/12 liter.
- B: De optelling klopt niet. Je moet vermenigvuldigen; de eindhoeveelheid is 91/12 liter.
- C: Je moet door de factor delen; de eindhoeveelheid is 52/21 liter.

Kies één antwoord.

### Docentinformatie

Antwoord: **De optelling klopt niet. Je moet vermenigvuldigen; de eindhoeveelheid is 91/12 liter.**.

1. Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.
2. Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.
3. Vergelijk begin en eind. Vermenigvuldig 13/3 met 7/4. Tel de factor niet bij de hoeveelheid op.

Uitleg: De optelling klopt niet. Je moet vermenigvuldigen; de eindhoeveelheid is 91/12 liter. Begin × factor = 13/3 × 7/4 = 91/12 liter. Een factor is geen hoeveelheid die je erbij telt.

Mogelijke misconcepties: factor-opgeteld: Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid. factor-omgekeerd: Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor. verschil-als-factor: Het verschil is een hoeveelheid. De factor is eind gedeeld door begin. verandering-als-eind: Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin. breuk-altijd-kleiner: Een breuk kan groter zijn dan 1. Vergelijk teller en noemer. eenheid-is-hoeveelheid: De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.

Afbakening: De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.
