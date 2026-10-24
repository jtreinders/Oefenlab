# Integratie grafiekoefeningen — concept

Actuele status: zie [definitieve eindcontrole PR #150](kwadratische-eindcontrole-pr150.md).
Onderstaande tekst beschrijft de historische fase; openstaande integratietests
zijn waar vermeld door die eindcontrole vervangen.

Deze branch bouwt voort op `feat/kwadratische-integratie-exact` (PR #147). PR #144, #145 en #146 zijn niet aangepast.

## Gerealiseerd
- Grafiekberekeningen en zelfstandige grafiekoefening gekopieerd naar de leerlingapp, zonder externe afhankelijkheden.
- Een afzonderlijke werkvorm `Grafieken oefenen` toegevoegd; de bestaande Uitleg, Oefenen en Vrij proberen blijven behouden.
- Schuifregelaar verandert horizontale lijn, houdt assen vast en reset het antwoord. Snijpunten verschijnen pas na een correct antwoord.
- Hint geeft de paraboolrichting en hoogte van de top. Een fout antwoord laat een herkansing toe; een correct antwoord na een hint of fout telt als goed met hulp.

## Nog nodig vóór vrijgave
- Browser- en toegankelijkheidstests van de volledige integratie; niet uitgevoerd.
- Controleer de scoresemantiek: `Beoordeeld` betekent momenteel *correct afgerond*, niet alle eerste pogingen. Niet-afgeronde opgaven worden niet geteld.
- Grafiekopgaven hebben een afzonderlijke, lokaal opgeslagen voortgangsregistratie met zelfstandig goed, goed met hulp en beoordeeld. Er wordt eenmaal geteld na correcte afronding; niet-afgeronde opgaven tellen niet mee. Integratie met het algemene voortgangsoverzicht moet nog gebeuren.
- Grafiekverkenner en grafiekoefening inhoudelijk samenbrengen; nu nog twee verschillende schermen.
- Methodekeuze en overige leerdoelen integreren.
- CI daadwerkelijk laten draaien. Niet mergen of publiceren.

## Integratiecontrole PR #150
- De integratiebranch is gebaseerd op de head van PR #149; de gewijzigde invoer voor nul oplossingen en de exacte antwoordcontrole zijn behouden.
- Grafiekmodule, oefenmodule en methodekeuze uit PR #148 zijn toegevoegd zonder PR #149 te overschrijven.
- De vaste grafiekassen zijn gecorrigeerd voor neerwaartse parabolen en lijnhoogtes van −10 tot 10.
- Gerichte controles: 3.000 grafiekopgaven en 3.000 methodekeuzeopgaven, alle basisinvarianten geslaagd (geen volledige Node-/browsertests).
- Volledige integratie-, mobiele en toegankelijkheidstests staan nog open. Geen merge of publicatie.
