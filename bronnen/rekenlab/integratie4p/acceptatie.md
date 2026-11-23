# Rekenlab 4P · meetkunde in de leerlingroute

## Afronding in 4R

`rk.m.025` heeft inhoudelijk GO voor de leerlingroute onder **Meten en maten**
op generator 2.16.0. [Issue #631](https://github.com/jtreinders/Oefenlab/issues/631)
legt de conventie voor Rekenlab vast. Een trapezium is een vierhoek met
minstens één paar evenwijdige overstaande zijden. Een vierkant is zowel
rechthoek als ruit. Rechthoeken en ruiten zijn parallellogrammen en
parallellogrammen zijn trapezia.

| Handeling | Voorbeeld van zelfstandig bewijs |
| --- | --- |
| Herkennen | Alle getoonde driehoeken of trapezia selecteren. |
| Eigenschap bepalen | Aantal rechte hoeken, evenwijdige paren of de ontbrekende eigenschap van een tegenvoorbeeld aangeven. |
| Classificeren | De figuurnaam, passende namen of de gevraagde rechthoekclassificatie invullen. |
| Meerdere categorieën herkennen | Alle passende categorieën selecteren wanneer er minstens twee kloppen. |

Bij het combineren van eigenschappen in tier 5 beoordeelt Rekenlab de selectie
van passende figuren. Voor beheersing tellen afzonderlijke eigenschaps- en
classificatiesignalen uit opgaven waarin die handelingen expliciet gevraagd zijn.
Draaien en spiegelen behouden de meetkundige eigenschappen. De tekstweergave
geeft exacte of afgeronde meetgegevens waarmee leerlingen zelf kunnen
classificeren. Het openen ervan registreert hulp. Een verbeterpoging bewaart
het oorspronkelijke eerste resultaat. Het resultaatcontract blijft 1.0.

De classificatieproef vergelijkt alle vijf tiers en beide vormen met een
onafhankelijk orakel dat zijlengtes, hoeken en richtingen uit de punten afleidt.
Daaronder vallen de daadwerkelijk getekende vormen in Chromium en WebKit.
Het [ijkpunt uit 2.15.0](../historie/v215-baseline.json) legt 61.120
vraagmodellen en beoordelingen en 85 opgeslagen reeksen vast.

## Eerdere integratie in 2.14.0

De drie vrijgegeven vaardigheden gebruiken generator 2.14.0 en de module
**Meten en maten**. De [bronacceptatiematrix](../bouwronde4p/acceptatiematrix.md)
beschrijft alle veertig vormen. De productieproef bestrijkt de dertig vormen
van de drie geregistreerde vaardigheden.

| Vaardigheid | Inhoudelijk besluit | Zelfstandig bewijs |
| --- | --- | --- |
| rk.m.011 Omtrek | GO | Het getal onderbouwt berekenen. De twee selectietaken vereisen de volledige buitenrand en sluiten de binnenlijn uit. |
| rk.m.012 Rechthoekoppervlakte | GO | Een oppervlak berekenen en de relatie tussen eenheidsvierkanten, dimensies en rand of vlak herkennen hebben afzonderlijke signalen. Redenkeuzes zijn herkenning. |
| rk.m.025 Vlakke figuren | NO-GO voor activering | De bron past overal «minstens één paar evenwijdige overstaande zijden» toe. De leerlingconventie staat bij [#631](https://github.com/jtreinders/Oefenlab/issues/631). |
| rk.m.026 Lijnen en hoeken | GO | Lijnrelaties en hoektypes hebben afzonderlijke signalen. Draaien en spiegelen verhelderen de figuur. |

De inclusieve trapeziumdefinitie sluit aan bij het ontwerpdoel om categorieën
inclusief te benoemen. Leerlingen kunnen dan een vierkant, rechthoek en ruit
ook via de eigenschappen van een parallellogram classificeren. De oudere
leerlingpagina's voor vlakke figuren bevatten daarnaast een beslisroute met
precies één paar. De Rekenlab-bron toont de conventie waar die bepalend is.

Maatopgaven geven in de tekst dezelfde zichtbare maten en beschrijven het
rooster rij voor rij. Voor lijn- en hoekherkenning bevat de tekst extra
meetgegevens. De leerling leest vóór het openen dat zo'n poging met hulp telt.
Zo blijven opgaven oefenbaar zonder beeld. Selecties, getallen en eenheden
hebben aparte velden. De eerste poging bepaalt het resultaat en de bestaande
bewijspoorten. Alle opgaven blijven drie hints hebben.

De [historische fixture](../historie/v213-baseline.json) is vastgelegd uit
`159af34c7e745d8f2a1b60409a518c83ce152236`. De controle vergelijkt 56.640
volledige modellen en beoordelingen met beide generatorversies. Ook hervat
zij 78 sessies met een eerdere verbetering en actieve hint tot en met het
resultaatcontract.
