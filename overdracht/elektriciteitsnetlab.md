# Elektriciteitsnetlab

Werkpakket F van [#1290](https://github.com/jtreinders/Oefenlab/issues/1290). De leerlingpagina staat in [site/natuurkunde/elektriciteitsnetlab/](../site/natuurkunde/elektriciteitsnetlab/). Het lab gebruikt gewone HTML, Canvas en ES-modules. Een bouwstap is overbodig.

## Modules en registratie

Alle routes ondersteunen `/vrij`, `/uitleg` en `/oefenen` na het onderdeel in de hash. De startpagina opent de Transformator in Vrij proberen. Elk onderdeel heeft twee uitgewerkte voorbeelden en een ronde van zes opgaven per niveau (vmbo, mbo, hbo). Oefenresultaten blijven lokaal. De instellingen en antwoorden van de actieve sessie blijven behouden bij werkvorm- en onderdeelwissels.

| Register | Onderdeel | Status | Route |
| --- | --- | --- | --- |
| T-088 | Transformator onder belasting | In ontwikkeling | [Transformator](../site/natuurkunde/elektriciteitsnetlab/#transformator/vrij) |
| #1290 F | Elektriciteitstransport | In ontwikkeling | [Elektriciteitstransport](../site/natuurkunde/elektriciteitsnetlab/#transport/vrij) |
| T-089 | Driefasennet | In ontwikkeling | [Driefasennet](../site/natuurkunde/elektriciteitsnetlab/#driefasen/vrij) |
| T-090 | Laadpaal | In ontwikkeling | [Laadpalen](../site/natuurkunde/elektriciteitsnetlab/#laadpalen/vrij) |
| T-091 | Netbalancering | In ontwikkeling | [Netbalancering](../site/natuurkunde/elektriciteitsnetlab/#netbalancering/vrij) |
| #1290 F | Netcongestie | In ontwikkeling | [Netcongestie](../site/natuurkunde/elektriciteitsnetlab/#netcongestie/vrij) |

Koppel de vier bestaande T-ID's bij integratie aan deze routes en de PR bij #1290. Elektriciteitstransport en netcongestie zijn uitbreidingen uit de opdracht bij cluster F zonder oorspronkelijk T-ID. T-093 hoort bij de motorschakeling. Het bestaande Elektromotorlab blijft daarvoor de route.

Voorstel voor één tegel in `site/onderdelen.js`, direct na *Energie en vermogen*. Kopieer het [kaartbeeld](../site/natuurkunde/elektriciteitsnetlab/kaart.jpg) bij integratie naar `site/img/elektriciteitsnetlab.jpg`.

```js
{
  vak: "natuurkunde", onderwerp: "elektriciteit",
  titel: "Elektriciteitsnetlab", schooltype: "beide", bouw: "bovenbouw",
  kwaliteitsstatus: "ontwikkeling", soort: "Lab",
  tekst: "Volg elektriciteit van centrale tot wijk. Onderzoek hoogspanning, laadpalen en een volle wijkkabel.",
  zoektekst: "Onderzoek transformatoren, transportverlies, driefasenspanning in ster en driehoek, laadvermogen, netbalancering en netcongestie.",
  plaatje: "img/elektriciteitsnetlab.jpg",
  bestand: "natuurkunde/elektriciteitsnetlab/"
}
```

Openbaar logboek voor de integratie-PR. Gebruik ID `elektriciteitsnetlab`, type `nieuw`, vak `natuurkunde`, lab `natuurkunde/elektriciteitsnetlab/` en status `concept`. Titel **Van centrale tot laadpaal**. Tekst **Onderzoek waarom hoogspanning verlies beperkt. Verdeel het laadvermogen en ontdek wanneer een wijk meer stroom vraagt of teruglevert dan de kabel aankan.** Bewijsbestand `site/natuurkunde/elektriciteitsnetlab/index.html`. Voeg het nummer van deze PR en van de integratie-PR toe bij registratie.

## Samenhang met bestaande lessen

[Schakelingenlab](schakelingenlab.md) blijft de ingang voor meten en bouwen met gelijkstroom. Het Magnetismelab behandelt al inductie, de ideale transformator en de reden voor hoogspanning. Dit lab hergebruikt de functies voor wikkelverhouding en gereflecteerde stroom uit de magnetismekern. Het voegt een regelbare ohmse belasting, koper- en kernverlies, piekflux en een kwantitatief lijnmodel toe. Het Elektromotorlab behandelt draaiveld, motorstroom en omschakeling bij het starten. De nieuwe driefasenmodule vergelijkt drie gelijke weerstanden in ster en driehoek. Energie en vermogen behandelt W, kW, kWh en rendement in huis. Die grootheden komen hier terug in laden, transportverlies en vermogensbalans.

Bij de inventarisatie staan er geen concurrerende PR’s voor dit cluster. De open PR’s voor Rekenlab, Rekenhuis, Actions en Schaallab leveren geen afhankelijkheid op.

## Model en aannames

De rekenkern staat in `model.mjs`, de instellingen en uitleg in `modules.mjs`, de opgaven in `questions.mjs` en het schema en de grafieken in `visuals.mjs`. De uitlegscenario’s gebruiken dezelfde modellen als Vrij proberen.

- **Transformator.** Ideale fluxkoppeling met serieverliezen aan beide kanten en een onafhankelijke kernverliestak. De piekflux volgt uit de effectieve geïnduceerde primaire spanning bij 50 Hz. De blauwe ladingmarkeringen keren lokaal om in de twee gescheiden kringen. De gestreepte lijn in het ijzer toont richting van de magnetische flux. Het aantal getekende windingen is schematisch.
- **Transport.** Gevraagde afname, ontvangstspanning en arbeidsfactor liggen vast. De zendspanning volgt uit het zendvermogen en dezelfde lijnstroom met (Q) aan beide uiteinden gelijk. Alleen de serieweerstand van de hoogspanningslijn veroorzaakt verlies. Na het onderstation zijn de middel- en laagspanningswaarden illustratief. De pijlen tonen de gemiddelde energierichting.
- **Driefasennet.** De grafiek toont drie fase-nulspanningen met 120° verschil. De gekozen lijnspanning is een effectieve waarde. Het schema toont de drie ohmse takken. In ster is de stroom per tak gelijk aan de lijnstroom. In driehoek is de lijnstroom √3 maal de takstroom.
- **Laadpalen.** Alle eenfasige auto’s gebruiken dezelfde fase. Een eenvoudige lastverdeler geeft identieke auto’s een gelijk deel van de beschikbare stroom. De laadtijd gebruikt het accuvermogen na omzettingsverlies.
- **Netbalancering.** Per kwartier probeert opslag een instelbare fractie van vraag min productie op te vangen. Vermogen en energie-inhoud begrenzen de opslag. Import of export vangt het resterende verschil binnen de grens van de interconnectie op. De restwaarde bewaart het teken van tekort en overschot. Elke wijziging rekent de dag deterministisch opnieuw door.
- **Netcongestie.** De wijkdag start om 12.00 uur. De auto’s zijn aanwezig van 17.00 tot 07.00 uur en vragen elk 24 kWh aan de laadpaal. Slim laden vult de beschikbare importmarge zonder toekomstvoorspelling. Lokale opslag vult bij netto teruglevering en levert boven de importgrens. Een kabeleis telt import en teruglevering met dezelfde absolute grens. De regelaar berekent ook hoeveel laadenergie om 07.00 uur nog ontbreekt. PV, warmtepompen en opslag zijn samengevat in vermogen en energie.

## Controles en modelgrenzen

```sh
node --test bronnen/elektriciteitsnetlab/tests/model.test.mjs
python3 tools/controleer.py
python3 -m http.server 3000 --bind 0.0.0.0 --directory site
python3 bronnen/elektriciteitsnetlab/tests/browser.py --chromium /usr/bin/chromium
```

De modeltests toetsen referentiewaarden, behoud van energie, stroom- en vermogensgrenzen, twee richtingen van transport, een onhaalbare laaddeadline en de gegenereerde opgaven. De browsertest controleert de zes onderdelen, alle werkvormen, gewijzigde invoer, het tekstalternatief van de grafiek, lokale voortgang, toetsenbordbediening, minder beweging en schermbreedtes van 1280, 390 en 320 px.

De negen gerichte modeltests en de Chromium-proeven op alle drie breedtes zijn geslaagd. Axe gaf geen meldingen op de vier representatieve schermen. Voor praktijkvalidatie zijn echte leerlingen, mobiele hardware en ondersteuning met schermlezers nog te toetsen. Kwartiergemiddelden verhullen kortere pieken. De modellen hebben geen frequentieregeling, fasenonbalans, spanningsval in de wijk of beveiligingscoördinatie. De uitkomsten zijn bedoeld voor lesproeven.
