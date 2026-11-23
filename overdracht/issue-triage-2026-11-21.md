# Triage open issues — 21 november 2026

Bron: GitHub-zoekopdracht `repo:jtreinders/Oefenlab is:issue is:open` (55 issues). Deze indeling is geen bewijs van implementatie of afgeronde tests. Geen issues sluiten zonder verificatie van actuele main, PR's en tests.

## Categorieën
A: JT-besluit vastgelegd; agent kan uitvoeren/verifiëren.
B: uitgesteld; geen aanvullende werkzaamheden starten, bestaande verplichtingen blijven gelden.
C: reguliere technische/redactionele uitvoering of controle; doorgaans geen nieuw JT-besluit nodig.
D: expliciete menselijke acceptatie, beoordeling of input ontbreekt.
Afgerond: **0 geverifieerd** bij deze triage; open issues zijn niet automatisch onafgemaakt, maar ook niet automatisch klaar.

## A — Besluit vastgelegd; uitvoering/verificatie open (20)
- [#619](https://github.com/jtreinders/Oefenlab/issues/619)
- [#617](https://github.com/jtreinders/Oefenlab/issues/617)
- [#610](https://github.com/jtreinders/Oefenlab/issues/610)
- [#603](https://github.com/jtreinders/Oefenlab/issues/603)
- [#599](https://github.com/jtreinders/Oefenlab/issues/599)
- [#597](https://github.com/jtreinders/Oefenlab/issues/597)
- [#596](https://github.com/jtreinders/Oefenlab/issues/596)
- [#564](https://github.com/jtreinders/Oefenlab/issues/564)
- [#563](https://github.com/jtreinders/Oefenlab/issues/563)
- [#561](https://github.com/jtreinders/Oefenlab/issues/561)
- [#549](https://github.com/jtreinders/Oefenlab/issues/549)
- [#548](https://github.com/jtreinders/Oefenlab/issues/548)
- [#547](https://github.com/jtreinders/Oefenlab/issues/547)
- [#546](https://github.com/jtreinders/Oefenlab/issues/546)
- [#545](https://github.com/jtreinders/Oefenlab/issues/545)
- [#541](https://github.com/jtreinders/Oefenlab/issues/541)
- [#537](https://github.com/jtreinders/Oefenlab/issues/537)
- [#536](https://github.com/jtreinders/Oefenlab/issues/536)
- [#534](https://github.com/jtreinders/Oefenlab/issues/534)
- [#306](https://github.com/jtreinders/Oefenlab/issues/306)

## B — Uitgesteld of niet wijzigen (4)
- [#591](https://github.com/jtreinders/Oefenlab/issues/591)
- [#550](https://github.com/jtreinders/Oefenlab/issues/550)
- [#543](https://github.com/jtreinders/Oefenlab/issues/543)
- [#100](https://github.com/jtreinders/Oefenlab/issues/100)

## C — Reguliere uitvoering/technische controle (25)
- [#625](https://github.com/jtreinders/Oefenlab/issues/625)
- [#622](https://github.com/jtreinders/Oefenlab/issues/622)
- [#616](https://github.com/jtreinders/Oefenlab/issues/616)
- [#615](https://github.com/jtreinders/Oefenlab/issues/615)
- [#614](https://github.com/jtreinders/Oefenlab/issues/614)
- [#604](https://github.com/jtreinders/Oefenlab/issues/604)
- [#593](https://github.com/jtreinders/Oefenlab/issues/593)
- [#592](https://github.com/jtreinders/Oefenlab/issues/592)
- [#585](https://github.com/jtreinders/Oefenlab/issues/585)
- [#584](https://github.com/jtreinders/Oefenlab/issues/584)
- [#583](https://github.com/jtreinders/Oefenlab/issues/583)
- [#581](https://github.com/jtreinders/Oefenlab/issues/581)
- [#580](https://github.com/jtreinders/Oefenlab/issues/580)
- [#576](https://github.com/jtreinders/Oefenlab/issues/576)
- [#574](https://github.com/jtreinders/Oefenlab/issues/574)
- [#565](https://github.com/jtreinders/Oefenlab/issues/565)
- [#560](https://github.com/jtreinders/Oefenlab/issues/560)
- [#559](https://github.com/jtreinders/Oefenlab/issues/559)
- [#554](https://github.com/jtreinders/Oefenlab/issues/554)
- [#542](https://github.com/jtreinders/Oefenlab/issues/542)
- [#540](https://github.com/jtreinders/Oefenlab/issues/540)
- [#539](https://github.com/jtreinders/Oefenlab/issues/539)
- [#538](https://github.com/jtreinders/Oefenlab/issues/538)
- [#533](https://github.com/jtreinders/Oefenlab/issues/533)
- [#304](https://github.com/jtreinders/Oefenlab/issues/304)

## D — Menselijke acceptatie of input nodig (6)
- [#609](https://github.com/jtreinders/Oefenlab/issues/609)
- [#575](https://github.com/jtreinders/Oefenlab/issues/575)
- [#568](https://github.com/jtreinders/Oefenlab/issues/568)
- [#544](https://github.com/jtreinders/Oefenlab/issues/544)
- [#513](https://github.com/jtreinders/Oefenlab/issues/513)
- [#99](https://github.com/jtreinders/Oefenlab/issues/99)

## Afhankelijkheden en grenzen
- #609: JT doet de visuele livekeuring van Quantummechanicalab; agents doen inhoudelijke controle. #625 afstemmen om dubbele keuring te voorkomen.
- #306/#304: eerst kwaliteit bestaande Weerlab-scènes en visuele acceptatie, daarna nieuwe regio's.
- #597: geen zelfstandig Isotopenlab. #599 en #596 afstemmen op bestaande atoombouwlabs en Orbitallab.
- #550/#591: aanvullende toegankelijkheidsrondes uitgesteld; bestaande verplichte controles blijven gelden.
- #543: licentierisico 3D-organenmodel is niet opgelost.
- #100: PR-gebaseerde versienummering blijft; geen SemVer.
- #568: eerst actuele code en PR's auditen; geen aanname over Stereolab-status.
- #575: fotosessie door stagiair is voorbereidende opdracht, geen bevestigde toewijzing.
- #99: geen impliciete toestemming tot publicatie.

## Vervolg
Verifieer per issue actuele implementatie en tests, koppel PR/commit en sluit pas daarna. Werk via aparte PR's; publiceer niet automatisch.
