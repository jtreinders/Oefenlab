# Vermogenselektronicalab

Sessie 8, cluster G van [werkplan #1290](https://github.com/jtreinders/Oefenlab/issues/1290), op `codex/vermogenselektronicalab`. De [leerlingingang](../../site/techniek/vermogenselektronicalab/) opent de diodeproef in **Vrij proberen**. Elk onderdeel biedt daarnaast stapsgewijze **Uitleg** met een bijpassende opstelling en drie **Oefenen**-opdrachten met hints en inhoudelijke feedback. De opdrachten toetsen ook ingestelde schakelingen en gemeten fasen. Vrije instellingen en voltooide opdrachten worden lokaal bewaard.

## Modules, modelgrenzen en toetsing

| Onderdeel en route | Gerealiseerd | Modelgrens en resterend risico | Gerichte toets |
| --- | --- | --- | --- |
| [Diode en enkelzijdige gelijkrichting](../../site/techniek/vermogenselektronicalab/#diode/vrij) | Omkeerbare diode, bronpiek, frequentie en belasting. Schemastroom, PN-doorsnede en gelijktijdige bron-, uitgangs- en diodespanning. | Vaste doorlaatspanning van 0,7 V. Het model toont de verarmingslaag schematisch en heeft geen geleidelijke I–V-karakteristiek, lekstroom, doorslag of warmte-effecten. | Beide polariteiten, spergebied, drempel, piek en halvering van de stroom bij verdubbelde weerstand. Browser controleert ompolen, een negatieve piek als getal en terugkeer naar de eerdere vrije instelling. |
| [Bruggelijkrichter en afvlakcondensator](../../site/techniek/vermogenselektronicalab/#brug/vrij) | Twee diodeparen, afvlakcondensator optioneel, stroom per tak, condensatordoorsnede, twee bronperioden en top-toprimpel. | Vaste diodedalingen, 1 Ω bronweerstand en een ideale condensator. Laadpieken en rimpel hangen in werkelijke voedingen ook van ESR, bronimpedantie en diodegedrag af. | Beide laadparen, stroomwet, lagere rimpel bij meer capaciteit en hogere frequentie en hogere rimpel bij zwaardere belasting. Browser controleert fasekeuze en scopetraces. |
| [Transistor en MOSFET](../../site/techniek/vermogenselektronicalab/#schakelaar/vrij) | NPN en N-kanaal-MOSFET als laagzijdige schakelaars. Stuurpuls, belastingsstroom, spanning en geleidingsverlies, plus doorsneden van basis en geïsoleerde gate. | NPN met vaste β en verzadigingsspanning. MOSFET met drempel en benaderde kanaalweerstand. Geen gatecapaciteit, schakelverliezen of thermiek. De getallen zijn illustratief en horen bij het onderwijsmodel. | NPN actief en verzadigd, MOSFET onder/boven drempel en dalende weerstand bij hogere gatespanning. Browser controleert beide typen via Uitleg. |
| [PWM en motorregeling](../../site/techniek/vermogenselektronicalab/#pwm/vrij) | Dutycycle, frequentie, inductantie, last en voeding. Vergelijkt commandopuls, werkelijke klemspanning, wikkelstroom en stationair toerental. Vrijloop en stroomnul apart. | R–L-wikkeling en gemiddelde koppelbalans. Ideale diode, constante snelheid binnen één periode, geen opwarm- of aanloopgrafiek. De grafiek van de commandopuls geeft 0 V tijdens uit-tijd, ook als de open motorklem de tegen-EMK toont. | D × U, lastafhankelijk toerental, afnemende stroomrimpel bij hogere frequentie, vrijloop en discontinuïteit. Browser meet 6 V bij 50%, schakelt een kanaal uit en zet de tijdwijzer met het toetsenbord. |
| [H-brug, remmen en vrijloop](../../site/techniek/vermogenselektronicalab/#h-brug/vrij) | Beide diagonalen, kortsluitrem en uitrollen. Vier schakelaars, parallelle bodydiodes, draaiende doorsnede en aparte tijdbasis rond het commando na 50 ms. | Ideale DC-bron kan kort energie opnemen. Geen busoverspanning, beveiliging, dode tijd of gelijktijdig sluiten van schakelaars in één tak. | Spanningsomkering vóór toerentalomkering, remstroom met 0 V klemspanning, tekenwisseling bij omgekeerde start en stroomloze uitloop. Browser selecteert het korte retourpad en daarna stroomloze uitloop. |
| [Buck- en boostconverter](../../site/techniek/vermogenselektronicalab/#converters/vrij) | Twee afzonderlijke topologieën, aan/uit/DCM, manipulatie van L, C, R, frequentie, dutycycle en bron. Magnetische/elektrische energie, rimpel, spoel- en condensatordoorsneden. | Open lus met ideale schakelaars, zuivere L en C. De continue formules vragen blijvende spoelstroom. ESR, verzadiging, regelkring en rendement ontbreken. | 4,8 V buck en circa 20 V boost bij 12 V en 40%, teken van de spoelspanning, energie en nulstroomfase met afwijkende DCM-uitgang. Browser controleert topologiewissel en beide doorsneden op mobiel. |
| [Frequentieregelaar](../../site/techniek/vermogenselektronicalab/#frequentieregelaar/vrij) | Virtuele eenfasige brug, regelbare tussenkringbuffer, driefasige sinus-PWM, zes actieve en twee nulvectoren, fasevolgorde, zwevende ster en draaiveld. Tijdvensters voor net, motor en draaggolf. | R–L-sterlast en ideale inverter. Het opgegeven toerental hoort bij het synchrone veld. Slip, mechanische last, schakelverliezen en netvervuiling zijn buiten scope. | Beide brugfasen, som van fasestromen, drie lijnspanningsniveaus, stroom tijdens nulvectoren, grondgolf en omgekeerd draaiveld. Browser controleert beide trappen, tijdbasis, nulvector en negatieve fasevolgorde. |

De werkvormen gebruiken dezelfde modellen en samples. Bewegende stippen volgen conventionele stroom. De pijlen tonen de richting, de gekleurde paden geven actieve takken aan. De stipafstand is illustratief. De oscilloscoop bemonstert de berekende golfvormen en bewaart de extremen bij uitzoomen. Verander de tijdbasis en zet de tijdwijzer stil voor korte schakelovergangen. De routes accepteren `/vrij`, `/uitleg` en `/oefen` achter het onderdeel in de hash.

## Hergebruik en aansluiting

- Schakelingenlab blijft de vrije schakelingbouwer voor gelijkstroom. De eindige componentenbibliotheek zit in de DOM- en solvergebonden bron van dat lab. De weerstands-, diode-, condensator- en NPN-symbolen hier zijn SVG-bewerkingen van die componenten. De nieuwe vaste topologieën hebben een eigen rekenkern.
- Elektromotorlab levert via zijn bestaande modelmodule de wikkelweerstand, motorkoppelconstante en synchrone toerentalfunctie. Het bestaande commutatormodel lost geen PWM-wikkelstroom op. De motormodellen hier voegen wikkelinductantie en tegen-EMK toe voor die schakelfasen.
- Elektriciteitsnetlab behandelt nettransport en vaste driefasenspanningen. Regeltechnieklab behandelt de terugkoppeling van een motor. Duurzame-energielab (PR #1301 bij inventarisatie) behandelt PV, bypassdiodes, MPPT en netuitvoer. Deze module bouwt de schakelfasen van een motoraandrijving en laat die aangrenzende leerdoelen bij hun labs.
- Vakbronnen staan in *Voor de docent*. All About Circuits behandelt diodebruggen. MIT OpenCourseWare 6.622 behandelt de omzettertopologieën, continue en discontinue geleiding en invertermodulatie.

## Registratievoorstel voor de integratie-PR

De catalogus, infrastructuur en beide centrale registers vallen buiten deze PR. De voorstellen hieronder kunnen tegelijk met de andere clusters worden verwerkt.

| Register | Voorgestelde status | Verwijzing |
| --- | --- | --- |
| T-094 | In ontwikkeling | Frequentieregelaar · `#frequentieregelaar/vrij` |
| T-095 | In ontwikkeling | Enkelzijdig · `#diode/vrij` en dubbelzijdig · `#brug/vrij` |
| T-096 | In ontwikkeling | H-brug · `#h-brug/vrij` |
| T-097 | In ontwikkeling | PWM-motorregeling · `#pwm/vrij` |
| T-098 | In ontwikkeling | Schakelende voeding · `#converters/vrij` |
| T-103 | Deels | Ingebouwde oscilloscoop in alle zeven proeven. Een eigen meetlab met bediening van bijvoorbeeld triggering blijft werk voor cluster O. |
| #1290 G | Koppel de PR | Transistor en MOSFET · `#schakelaar/vrij`. Het techniekregister heeft voor de losse module geen zelfstandig ID. |
| I-002 | Bestaand | Schakelingenlab blijft de geregistreerde ingang. Vermogenselektronicalab kan bij integratie als verwant onderdeel worden gekoppeld. |

Plaats bij Techniek → Mechatronica, in de buurt van Elektromotorlab en Regeltechnieklab. Kopieer de [kaartuitsnede](../../site/techniek/vermogenselektronicalab/tegel.jpg) naar `site/img/vermogenselektronicalab.jpg` of verwijs rechtstreeks naar het kaartbestand in de labmap. De kaart is een uitsnede van de brug tijdens laden.

```js
{
  vak: "techniek", onderwerp: "mechatronica",
  titel: "Vermogenselektronicalab",
  schooltype: "beide", hogeronderwijs: true, bouw: "geen",
  kwaliteitsstatus: "ontwikkeling", soort: "Lab",
  tekst: "Schakel met diodes, PWM en converters. Volg stroompaden en meet met een oscilloscoop.",
  zoektekst: "Gelijkrichting en rimpelspanning, transistor en MOSFET, PWM-motorregeling, H-brug, buck en boost, driefasige frequentieregelaar. Voor vmbo, mbo en hbo.",
  plaatje: "techniek/vermogenselektronicalab/tegel.jpg",
  bestand: "techniek/vermogenselektronicalab/"
}
```

Genereer na catalogusregistratie de sitemapregel en canonical samen met `python3 tools/vindbaarheid_site.py`. Draai daarna de bestaande catalogus- en broncontroles bij integratie. Voorstel openbaar logboek. ID `vermogenselektronicalab-nieuw`, vak `techniek`, lab `techniek/vermogenselektronicalab/`, type `nieuw`, status `concept`. Titel **Van diode tot frequentieregelaar**. Omschrijving **Laat een motor remmen of uitrollen. Volg hoe diodes, een H-brug en converters spanning en stroom sturen en lees de schakelgolven af op de oscilloscoop.** Bewijsbestanden `index.html`, `model.js`, `schema.js` en `lessen.js` in de labmap. Voeg de PR-nummers toe bij overname en bevestig de datum na vrijgave.

## Testcommando’s

```sh
node --test bronnen/vermogenselektronicalab/tests/model.test.mjs
python3 tools/controleer.py
python3 -m http.server 3000 --bind 0.0.0.0 --directory site
python3 bronnen/vermogenselektronicalab/tests/browser.py --chromium /usr/bin/chromium
```

Elf gerichte modeltests en de Chromium-proef op 1280, 390 en 320 px zijn geslaagd. De proef omvat alle zeven modules op desktop, representatieve opdrachten, bediening met toetsenbord en aanraking, verminderde beweging, pauze, lokale voortgang en geblokkeerde opslag. Axe meldde op de getoetste desktop- en mobiele weergaven geen WCAG-overtredingen. De sitecontrole rapporteert geen fouten en één bestaande waarschuwing voor Stereolab. Vakdocent, leerlingen, iOS/Safari en handmatige schermlezertests blijven beschikbaar voor praktijkvalidatie.
