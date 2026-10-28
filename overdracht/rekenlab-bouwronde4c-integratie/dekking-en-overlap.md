# Rekenlab 4C: dekking en overlap bij integratie

Integratiebranch van PR #246: `codex/issue-230-procentintegratie`.
Basis en bevroren 2.5.0-fixture: `b13870e8aaf70ce49d56935455955116973d41ac`.
Nieuwe reeksen gebruiken 2.6.0. Er zijn 47 actieve vaardigheden; `rk.v.008` blijft inactief.

| Doel | Zichtbaar bewijs | Vereiste structuren op het actuele niveau | Geen extra credit voor |
| --- | --- | --- | --- |
| rk.v.009 | De 100%-basis kiezen of honderdsten duiden, ook boven 100% | basis/duiden × verzameling/inhoud: vier sleutels | rk.v.001 |
| rk.v.010 | Een gelijkwaardig viertal kiezen of alle waarden invullen, inclusief de twee verhoudingstermen | viertal/aanvullen × deel-geheel/deel-overig: vier sleutels | rk.g.043, rk.v.001, rk.v.003 |
| rk.v.011 | De 100%-basis én het gevraagde procentdeel bepalen of de bijbehorende berekening beoordelen | rekenen en beoordelen: twee sleutels | b.quantity, rk.v.003 |
| rk.v.012 | De juiste basis én het percentage vaststellen of de berekening beoordelen | rekenen en beoordelen: twee sleutels | rk.v.001, rk.v.003 |
| rk.v.013 | Hoeveelheid bij 1% én het oorspronkelijke geheel reconstrueren of de berekening beoordelen | rekenen en beoordelen: twee sleutels | rk.v.007 |

Iedere policy vereist minstens zes verschillende inhoudelijke vragen. Aantal, geld en maat zijn bij .011–.013 contexten, geen zelfstandige denkhandelingen. De bestaande planner spreidt ontbrekende structuren voor .009/.010; de bestaande variantrotatie biedt rekenen/beoordelen voor .011–.013. Een contextwissel levert geen verzonnen nieuwe structuur op.

Alleen een eerste correct antwoord zonder hulp telt mee voor zelfstandig bewijs. Een verbetering vervangt het eerste antwoord niet. Lagere ondersteuningsopgaven, herhaalde inhoud en hints voldoen niet aan de beheersingseisen. Bestaande beheersing wordt niet naar de nieuwe doelen overgezet. Ieder nieuw vraagmodel vermeldt uitsluitend zijn primaire bewijs-ID. Het eerste beheersingsfeit blijft eenmalig, ook na terugval en herbeheersing.

## Correctie uit de inhoudelijke review

De oorspronkelijke .010-maker koos op tier 5 altijd een deel groter dan de referentie. Daardoor viel de tekst bij structuur `deel-overig` terug op `deel:geheel`, terwijl het model toch `deel-overig` registreerde. Dat was onterecht dekkingsbewijs.

Op tier 5 gebruikt de echte deel-overig-route nu een referentie van 40 eenheden en een deel van 9–15 eenheden. De twee groepen bestaan daadwerkelijk en de zichtbare verhouding is deel:overig. De deel-geheel-route behoudt een referentie van 8 en een deel van 9–15: boven één geheel. De beide varianten verbinden nog steeds alle vier representaties. Een nieuwe regressie leest de publieke tekst en eist voor iedere deel-overig-sleutel een echte positieve deel-overig-relatie. Bronmaker, .mjs-distributie en .js-distributie zijn samen bijgewerkt. Dit raakt geen historische productieversie: de procentmakers bestaan pas vanaf 2.6.0.

De aanvulvariant accepteert equivalente exacte getalnotaties in breuk- en decimaalvelden, overeenkomstig het bestaande makercontract. Dit is relatiebegrip, geen afzonderlijke schrijfwijzetoets. De viertalvariant toetst de herkenning van de verschillende schrijfwijzen.

## Grenzen

Dit is een technische integratiebeoordeling. Er is geen leerlingproef, psychometrische onafhankelijkheidsmeting of formele 1F/2F-validering uitgevoerd. De didactische open punten D01–D07 blijven open. Het historische acceptatiepakket van 40 doelen/2.4.0 is geen acceptatiebewijs voor 47 doelen. Het uiteindelijke technische GO/NO-GO staat in het testverslag.
