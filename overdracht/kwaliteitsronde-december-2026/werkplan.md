# Vervolg per kwaliteitsronde

## K0 · Technische vrijgave

1. Controleer diff, basiscontrole, betrokken modeltests en de browserproef tegen het productieprofiel van de server. Een falende import moet een begrijpelijke status in de pagina geven. [#1290](https://github.com/jtreinders/Oefenlab/issues/1290)
2. Volg na merge de bestaande automatische publicatierun. Noteer de werkelijk geleverde commit. Controleer op jtreinders.nl per nieuwe of gewijzigde ingang de HTML en de hele JavaScript-importketen, inclusief de getijdenworker. Vergelijk werkelijke hashes met het nieuwe manifest. [Publicatieafspraak](../eenvoudige-sftp-publicatie/README.md)
3. Herhaal de steekproef van lege menu’s en statische menu’s zonder bediening met beide engines, schone en bestaande opslag en een werkelijk bediende niet-standaardmodule. Controleer ook oude gecachete HTML met een normale herlaadactie. Laat de catalogusbeheerder beslissen over tijdelijk verbergen wanneer een blokkade online blijft. [#1290](https://github.com/jtreinders/Oefenlab/issues/1290)

## K1 · Vakinhoud en lesgedrag

- Laat een docent per vak de rijen in [applicaties.csv](applicaties.csv) en [modules.csv](modules.csv) nalopen. Gebruik minimaal één normale taak en één grensgeval per module. Leg modelaannames, eenheden, opties, juiste en onjuiste feedback, niveaus en bewaren van toestand vast.
- Geschiedenis vraagt beoordeling van brongebruik, kaartcontouren, de fictieve stad en historische perspectieven. [#946](https://github.com/jtreinders/Oefenlab/issues/946) · [#949](https://github.com/jtreinders/Oefenlab/issues/949) · [#950](https://github.com/jtreinders/Oefenlab/issues/950)
- Biologie vraagt docentcontrole van warmtebalans, ademhaling vwo, watertransport en beperkende factoren. Scheikunde vraagt tien afzonderlijke docentbeoordelingen en aansluiting op de gebruikte BINAS-editie. [#685](https://github.com/jtreinders/Oefenlab/issues/685) · [#687](https://github.com/jtreinders/Oefenlab/issues/687) · [#549](https://github.com/jtreinders/Oefenlab/issues/549) · [#982](https://github.com/jtreinders/Oefenlab/issues/982)
- Laat per techniekmodule de meetgrafiek, eenheid en vereenvoudiging beoordelen. Gebruik in de sportonderdelen taken voor opnemen, meten of ontwerpen en toets de terugkeer naar eerder werk. [#1290](https://github.com/jtreinders/Oefenlab/issues/1290)
- Beoordeel de nagekomen taal-, schaal- en meetroutes per module. Controleer opname met en zonder toestemming, Arabische taalsteun, touchzoom, de getijdenworker en de dertien meetproeven. [#1341](https://github.com/jtreinders/Oefenlab/pull/1341) · [#1314](https://github.com/jtreinders/Oefenlab/pull/1314) · [#1342](https://github.com/jtreinders/Oefenlab/pull/1342)

## K2 · Beeld en toegankelijkheid

- Kies uit [beeldinventaris.csv](beeldinventaris.csv) eerst representatieve technische doorsneden en grafieken die een leerhandeling ondersteunen. Leg vooraf per vervanging de afbeelding, licentie, bron en noodzakelijke interactieve laag vast.
- Meet contrast, tekstafbreking, aanraakdoelen, focusvolgorde, verminderde beweging en schermlezeruitvoer per werkvorm. Test ook grafieken en animaties met alleen toetsenbordbediening.
- Laat de beoogde referentiebeelden en 3D-voorstellen beoordelen voordat beeldbestanden of bestaande animaties grootschalig worden vervangen. [#1290](https://github.com/jtreinders/Oefenlab/issues/1290)

## K3 · Consistentie en praktijkvalidatie

- Voer één zichtbare naamgeving door op homepage, zoekresultaat, H1, titel, routeverwijzing en verwante onderdelen. Behoud de bestaande URL’s. Controleer per vak het niveau, de juiste kwaliteitstekst, het startgedrag en de plaats van de hulp.
- Voer een korte praktijkproef op school uit. Laat een leerling de app vinden, een proef bedienen, feedback verwerken en terugkeren. Laat de opdrachtgever daarna per onderdeel beslissen of het label In ontwikkeling kan vervallen. [Kwaliteitsstatus](../KWALITEITSSTATUS-ONDERDELEN.md)
