# A4e — onafhankelijke modeltests

`node --test bronnen/weerlab/tests/a4e-eigenschappen.mjs`

Twee nieuwe eigenschapstests plus een aanvullende invoercontractregressie, daadwerkelijk groen. Vastgelegde seed 20261106,
alle acht profielen/vijf regio's, drie beginsituaties, elk 366 expliciete dagen:
**8.784 dagstappen**, naast herhalingen en maandherstarts. Geen willekeurige test
zonder reproduceerbare seed. Beginvoorraden: profiel, helemaal leeg, verzadigd met
oppervlakte-/grondwater en sneeuw. Temperatuur −50/0/+45 °C en tussenwaarden;
90 dagen droogte, 30 dagen extreme regen 100 mm/dag, variabele vraag en bedekking.

De tests controleren externe toevoer/uitvoer rechtstreeks tegen alle vier
voorraden, los van het door de kern gerapporteerde residu. Dagbalansen,
30-daagse vensters en 366-daagse balans sluiten binnen 1e-8 mm. ET blijft onder
vraag en beschikbaar aanbod, smelt onder beschikbare sneeuw, geen negatieve of
niet-eindige voorraad; bodem blijft onder capaciteit. Invoer blijft gelijk,
herhalen geeft identieke resultaten, doorgaan per maand geeft exact dezelfde
uitkomst als één traject. Herhaalde wisseling tussen alle profielen lekt geen
modeltoestand. Dit zijn expliciete parameterovergangen, geen gekalibreerd jaar.

Alle vijftien bestaande Node-testbestanden zijn ook geslaagd. De eerste eigenschappen toonden geen nieuwe massafout aan. De aanvullende
invoeraudit vond daarna wel een stilzwijgend ingevuld ontbrekend dagobject;
zie [de afzonderlijke correctie](MODELCORRECTIE.md). Geen ongefundeerde regionale herkalibratie.
De browsermatrix controleert de zichtbare dagwaarden tegen opnieuw berekende
kernuitkomsten, met maximaal 0,0051 mm verschil vanwege twee decimalen.
