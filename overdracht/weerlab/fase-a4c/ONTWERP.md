# Regionale waterbalans — technisch ontwerp vóór implementatie

## Afzonderlijke kern en betekenis

`kern/regionaal-water.mjs` wordt een zuiver, deterministisch voorraadmodel met
één stap van één dag, per eenheid horizontaal gebiedsoppervlak. Geen vervanging
van `pakketje.mjs`, geen berekening van lokaal klimaat uit atlasjaargemiddelden.
De eerste profielen zijn Amazone en Sahara. Alle profielgetallen zijn expliciete
onderwijskeuzes, geen lokale metingen of gekalibreerde voorspellingen.

Eenheid voor voorraden en daghoeveelheden: mm water over het hele modelgebied
(1 mm = 1 liter/m²). Doorlatendheid en potentiële verdamping: mm/dag. Bedekking
en openwateraandeel: dimensieloze fracties. Temperatuur: °C. Geen onbenoemde
mengeling van debiet, lokale waterdiepte en gebiedsgemiddelde opslag.

Voorraden: oppervlaktewater, bodemwater, grondwater, sneeuw (waterequivalent).
Per dag: neerslag in regen/sneeuw verdelen met de bestaande expliciete
onderwijsdrempels −2/4 °C; graaddagensmelt (3 mm/°C/dag) begrensd door voorraad;
openwaterverdamping; infiltratie begrensd door aanbod, dagdoorlatendheid en
bodemruimte; bodemverdamping/transpiratie delen één beschikbare watervoorraad;
percolatie van water boven 60% bodemcapaciteit naar grondwater; oppervlakkige
afvoer en grondwaterafvoer als vaste fracties van hun eigen voorraden.

Elke overdracht verlaat de ene voorraad en komt volledig in de andere. Alleen
neerslag is externe toevoer. Alleen actuele evapotranspiratie en beide
uitstromen zijn externe verliezen. Per stap en gehele reeks geldt:

P = E(open water + bodem + planten) + Q(oppervlak + grondwater) + ΔS(alle vier).

De potentiële verdamping wordt **opgelegd**, niet uit temperatuur berekend:
zonder straling, wind en aerodynamische/vegetatieweerstanden is zo'n berekening
niet verantwoord. Een droge Sahara kan dus hoge vraag en weinig echte
verdamping hebben. Condensatie/wolken zijn expliciet schematische uitleg;
geen atmosferische voorraad, luchttransport of vochtterugkoppeling berekend.
Geen interceptie, capillaire opstijging, sublimatie, diepe aquifer, regionale
rivieraanvoer, irrigatie, grondwateronttrekking, ijsstroming of smeltenergie.
Sneeuw ondersteunt later Canada; Groenlands landijs is geen bodemreservoir.

## Eerste werkende doorsnede

Eerst model + massabalans-/grenswaardetests; daarna een expliciete proefmodus
`wereld.html?proef=waterbalans#regio=amazone` (ook Sahara). Het landschap blijft
statisch en decoratief. Een aparte SVG-proceslaag leest dagfluxen, heeft
categorie- en processchakelaars, pauze en reduced motion. Pijlen geven richting,
geen snelheid/schaal. Nulflux geeft geen procespijl. Wolken zijn schematisch.

Onderzoek start steeds met dezelfde regio-onderwijswaarden. Verander één
variabele (neerslag, begroeiing, doorlatendheid) ten opzichte van de standaard.
Bij keuze van een andere variabele vervalt de eerdere afwijking expliciet.
Herstelknop; oorspronkelijke en gewijzigde 30-daagse reeks naast elkaar;
instellingen per regio in de bestaande atlas-opslag, ook bij werkvormwissels.
Alleen geldige eindige invoer, strikte grenzen, geen stilzwijgende coercie.

Vervolgstappen: inhoudelijke opdrachten voor drie niveaus; vervolgens
seizoensprofielen en sneeuw/ijsafbakening; daarna vergelijking. De normale
atlas en de bestaande Canada-jaarweergave blijven buiten de proef intact.
