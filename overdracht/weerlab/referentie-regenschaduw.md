# Referentieberekening regenschaduw

Doel: laten zien dat het luchtpakketjemodel uit [deel 3](03-simulatiemodel.md) verdedigbare getallen geeft, en een vaste set **verwachte uitkomsten** vastleggen. De rekenkern in fase 1 moet deze waarden binnen 0,2 °C en 0,05 g/kg terugvinden (automatische test).

Berekend met de formules uit §3.2, stap 1 m, op 23 oktober 2026, met een los rekenscript (geen onderdeel van de app).

## A. Berghoogte verandert, lucht boven zee 15 °C en 80 % RV

Neerslagefficiëntie 1,0 (al het wolkenwater valt als regen).

| Berghoogte | Wolkenbasis | Regen loefzijde (g per kg lucht) | Temperatuur op de top | Temperatuur lijzijde, zeeniveau | RV lijzijde |
|---:|---:|---:|---:|---:|---:|
| 0 m | geen wolk | 0 | 15,0 °C | 15,0 °C | 80 % |
| 500 m | 420 m | 0,15 | 10,5 °C | 15,4 °C | 77 % |
| 1000 m | 420 m | 1,07 | 7,9 °C | 17,6 °C | 59 % |
| 1500 m | 420 m | 1,96 | 5,2 °C | 19,8 °C | 45 % |
| 2000 m | 420 m | 2,81 | 2,4 °C | 21,9 °C | 34 % |
| 3000 m | 420 m | 4,37 | −3,6 °C | 25,7 °C | 20 % |

Lucht boven zee bevat 8,5 g waterdamp per kg. Bij 3000 m valt ruim de helft daarvan aan de loefzijde uit.

Met neerslagefficiëntie 0,5 (de helft blijft als wolk en verdampt weer bij het dalen) is het föhn-effect kleiner: bij 1500 m wordt het aan de lijzijde 17,4 °C met 60 % RV.

## B. Luchtvochtigheid verandert, berg 2000 m, 15 °C

| RV boven zee | Wolkenbasis | Regen loefzijde | Temperatuur lijzijde | RV lijzijde |
|---:|---:|---:|---:|---:|
| 40 % | 1640 m | 0,51 g/kg | 16,2 °C | 33 % |
| 60 % | 950 m | 1,71 g/kg | 19,2 °C | 34 % |
| 80 % | 420 m | 2,81 g/kg | 21,9 °C | 34 % |
| 95 % | 100 m | 3,57 g/kg | 23,8 °C | 35 % |

Opvallend en didactisch bruikbaar: de RV aan de lijzijde is bijna gelijk, hoe vochtig de lucht ook begon. De top "knijpt" de lucht uit tot dezelfde dampwaarde.

## C. Vwo-opgave ter controle

Lucht van 20 °C, dauwpunt 12 °C (RV 60 %), berg 2000 m.

| Grootheid | Model | Met schoolvuistregels (1,0 en 0,5 °C per 100 m, wolkenbasis 125 m per °C verschil) |
|---|---:|---:|
| Wolkenbasis | 990 m | 1000 m |
| Temperatuur op de top | 5,1 °C | 5,0 °C |
| Temperatuur lijzijde, zeeniveau | 24,6 °C | 25,0 °C |

De vuistregels geven hier bijna hetzelfde. Bij koude lucht wijken ze meer af: natadiabatisch is dan ± 0,65 °C per 100 m. B4 is besloten: teksten gebruiken de schoolwaarde 0,5 °C per 100 m, het model rekent de echte waarde.

## D. Controles die de rekenkern altijd moet doorstaan

- Water verdwijnt niet: damp + wolkenwater + gevallen regen = damp aan het begin (afwijking < 0,001 g/kg).
- RV komt nooit boven 100 %.
- Hogere berg → nooit minder regen aan de loefzijde, nooit koeler aan de lijzijde.
- Droge lucht die de berg niet verzadigd bereikt → geen regen, en aan de lijzijde precies dezelfde temperatuur als aan de loefzijde.
- Aflandige wind → geen zeevocht op het land.
- Uitkomst verandert minder dan 0,1 °C als de stapgrootte van 10 m naar 1 m gaat.
