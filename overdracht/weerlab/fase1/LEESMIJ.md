# Weerlab — fase 1: rekenkern

Status: **Ter controle**. Branch `weerlab/fase1-rekenkern`, bovenop het goedgekeurde ontwerp (PR #124). 23 oktober 2026.
Er staat nog niets online en niets in `site/`.

## Wat er is

- **De rekenkern** in `bronnen/weerlab/kern/`: een luchtpakketje dat met de wind van zee over de berg gaat (of bij aflandige wind van land naar zee). Hij rekent temperatuur, luchtvochtigheid, wolkenbasis en regen langs de hele doorsnede. Uitleg per bestand: [BOUWEN.md](../../../bronnen/weerlab/BOUWEN.md).
- **Tests** in `bronnen/weerlab/tests/model.mjs`: 1241 controles.
- **Uitkomsten om na te kijken**: [resultaten.md](resultaten.md) (tabellen) en [profiel.svg](profiel.svg) (grafiek langs de doorsnede bij drie berghoogtes).

## Wat JT kan nakijken (± 10 minuten)

1. Open [profiel.svg](profiel.svg). Klopt het beeld met wat je in de klas vertelt? Lucht koelt af bij stijgen, wordt verzadigd vanaf de wolkenbasis, regent uit aan de loefzijde, en komt warm en droog aan de lijzijde.
2. Kijk in [resultaten.md](resultaten.md) bij de vwo-opgave: lucht van 20 °C met dauwpunt 12 °C over 2000 m. Het model geeft een wolkenbasis van 990 m en 24,6 °C aan de lijzijde. De schoolvuistregels geven 1000 m en 25 °C.

## Wat de tests controleren

- **Natuurkunde tegen bekende waarden:** verzadigingsdampdruk bij 0, 10, 20 en 30 °C; droogadiabatisch 9,8 °C per km; natadiabatisch bij 0–30 °C; dauwpunt.
- **Alle referentiewaarden** uit het ontwerp (tabellen A, B en C): binnen 0,2 °C, 0,05 g/kg en 15 m.
- **Water verdwijnt niet:** damp + wolkenwater + regen blijft gelijk, in 216 combinaties van temperatuur, luchtvochtigheid, berghoogte, windrichting en efficiëntie.
- **Grenzen:** luchtvochtigheid nooit boven 100 %, geen negatieve waarden, geen regen boven zee.
- **Logica:** hogere berg → nooit minder regen en nooit koeler aan de lijzijde; vochtiger lucht → meer regen; droge lucht zonder wolk → geen regen en geen föhn.
- **Windrichting:** bij aflandige wind geen regen tussen kust en berg; minder regen dan bij aanlandige wind; met dezelfde lucht precies het spiegelbeeld.
- **Rekenstap:** grof of fijn rekenen verschilt minder dan 0,1 °C.
- **Snelheid:** één berekening duurt een paar milliseconden, dus de app kan bij elke schuifbeweging opnieuw rekenen.

## Wat me opviel (eerlijk)

- **De föhn is maximaal.** Met neerslagefficiëntie 1 valt al het wolkenwater als regen. Dat is het klassieke schoolvoorbeeld, maar het geeft de grootst mogelijke opwarming. Bij 30 °C wordt het aan de lijzijde 39 °C. In werkelijkheid is het effect meestal kleiner. Verdieping kan dit laten onderzoeken met de efficiëntie-schuif.
- **Geen ijs.** Bij koude lucht (start 0 °C, top −16 °C) zou er sneeuw vallen. De kern rekent zonder ijsfase. Het verschil in temperatuur is klein, maar de app mag dan niet "regen" zeggen. Voorstel voor fase 2: boven de 0 °C-lijn "sneeuw" tekenen en noemen; de kern blijft gelijk.
- **Klif bij de kust verwijderd.** Een eerste versie van het terrein had bij een hoge berg een steile rand van ± 30 m bij de kust. Daardoor viel er een beetje regen "boven zee". Een test ving dit; de berg begint nu precies op 0 m bij de kust.
- De wolkenbasis ligt bij 15 °C en 80 % op 423 m. In het ontwerp staat afgerond 420 m.

## Wat niet getest is

- Er is nog geen scherm. Browser- en toegankelijkheidstests komen in fase 2.
- `tools/browsertest.py` niet gedraaid: er is geen pagina veranderd.

## Volgende stap

Fase 2: het landschap en het tabblad Uitleg op niveau Basis, met een tegel en kaartplaatje. Dat komt wel online, maar pas na jouw akkoord.
