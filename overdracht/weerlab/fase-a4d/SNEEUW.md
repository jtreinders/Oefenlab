# A4d — doorlopende winter-dooiproef

Canada en Groenland krijgen een afzonderlijk uitklapbaar onderzoek. De leerling
verschuift de eerste dooidag (1–30). Winter blijft de bestaande wintertemperatuur
gebruiken; Dooi gebruikt dezelfde temperatuur tot de gekozen dag en daarna
opgelegd +5 °C. Beide beginnen met exact dezelfde wintervoorraad en neerslag.
De overgang is een onderwijskeuze, geen afgeleid voorjaar of klimaatvoorspelling.

`waterTraject` rekent een expliciete rij dagparameters; alle vier voorraden gaan
onveranderd door naar de volgende beginstand. De bestaande `waterReeks` gebruikt
dezelfde functie voor constante invoer. Er is geen reset bij de dooidag.
Sneeuw kan eerst toenemen en pas bij dooi smelten en afvoer voeden. Grafieken van
sneeuw, smelt, bodemwater en afvoer komen rechtstreeks uit dezelfde dagkern.

De bestaande sneeuwfractie en graaddagenmethode blijven behouden (Hock 2003;
zie de audit). Geen smelt onder/bij nul of zonder sneeuwvoorraad; maximaal de
beschikbare sneeuw kan smelten. Het model onderscheidt geen laagtemperatuur,
herbevriezing, smeltenergie, bodemvorst, sublimatie of sneeuwonderschepping.
De daggemiddelde overgang naar +5 °C is bewust abrupt en wordt niet als echt
weer voorgesteld. Verdampingsvraag blijft opgelegd.

Groenland: seizoenssneeuw → vloeibare oppervlaktevoorraad → afvoer richting zee.
Bestaand landijs is een vaste modelgrens, zonder berekende massa of smelt.
Afvoer heeft geen berekende route/reistijd naar de kust. Het model kan dus
geen percentage ijskapverlies of langetermijnzeespiegelbijdrage tonen.
Bij dezelfde lege sneeuwvoorraad kan geen extra ijswater verschijnen.

Regressies: winter/dooi voor beide regio's met dooidag 1/16/30, alle
voorraadoverdrachten, sneeuwopbouw zonder smelt, smelt-/afvoerreactie op de eerste
warme dag, massa per dag/reeks en geen bodem/grondwater op de ijskap. Een aparte
extremenreeks gebruikt −50/0/45 °C, 0/100 mm neerslag, droge/natte pulsen,
uitputting, ongeldige invoer en reproduceerbaarheid. De browsercontrole behoudt
de bestaande seizoensbediening en gewone Canadese maandroute.
