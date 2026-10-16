# Ecosysteemlab — inclusief Weide en sloot

## App, doelgroep en versie
Biologie, voortgezet onderwijs; toegankelijk instapniveau met verdiepende stofstromen. In deze chat is geen exact leerjaar of formele koppeling aan één vmbo/vwo-hoofdstuk vastgesteld. Differentieer met de eenvoudige en complexe spelvorm; Weide en sloot is altijd complex. Laatste versie 15 oktober 2026, uitbreiding Weide en sloot; bestandsnamen van de eerdere _3-zips waren behouden. Sitebestand: `site/biologie/ecosysteemlab.html`.

## Besluiten die niet teruggedraaid moeten worden
De gebruiker wilde nadrukkelijk binnen de bestaande sitestijl blijven. Onderzoeksopdrachten onder **Oefenen**; de oorspronkelijke vrij instelbare simulatie onder **Vrij proberen**. **Uitleg** apart, uiteindelijk liefst een geanimeerde rondleiding door de gehele app, maar die is bewust uitgesteld. Dieravatars en/of een reagerend ecosysteembeeld gewenst; ook Noordzee moest een eigen passende uitwerking krijgen. Gebouwd zijn lokale soortillustraties en landschapsstroken die op berekende biomassa reageren, geen permanent bewegend decor. Bedieningskleur blijft biologie-groen, ook bij Noordzee.

De gebruiker vroeg expliciet **Weide en sloot**, mest als beïnvloeding van stikstof, verschillende reacties van producenten en doorwerking naar gespecialiseerde en algemene consumenten, met reiger als verbinding tussen land en water. Didactische uitwerking: raaigras profiteert van mest; pinksterbloem wordt via echte berekende licht-/ruimteconcurrentie geremd, niet via een onjuiste rechtstreekse stikstofvergiftigingsknop. Algen/kroos beïnvloeden ondergedoken hoornblad. Aparte bodem-/slootvoorraden, afspoeling, maaien/afvoeren, oeverstrook en gekoppelde C/N-boekhouding behouden.

## Af, tests en nog open
Bos, Noordzee en Weide en sloot; tien onderzoeken; soortillustraties; reagerende landschappen; vergelijkingsexperimenten en beheeruitdaging; opslag van spel en onderzoeken. Alle concrete uitkomsten en controles staan integraal hieronder. De laatste uitbreiding is in jsdom/modeltests en losse SVG-renders gecontroleerd, niet als volledige pagina in een echte browser.

De grote geanimeerde rondleiding blijft expliciet **later**. Nog te doen: klasgebruik beproeven, mobiele/digibord-/Safari-layout, canvas, focusvolgorde, netwerk/console en gedeelde teruglink controleren. Geen extra animaties of voorspellingen van echte ecologische aantallen toevoegen zonder expliciete modelkeuze.

## Zwakke plekken en bronnen/licenties
Dit is geen gekalibreerd ecosysteem-, landbouw- of waterkwaliteitsmodel. Startweide is geen exact evenwicht; ook zonder ingreep verandert ze op lange termijn. Vergelijk ingrepen met een controleproef. Zuurstof is een relatieve indicator; stikstofvormen, fosfaat, levensstadia en seizoenen zijn vereenvoudigd of ontbreken. Specialistdiëten gelden voor dit afgebakende model. De volledige beperkingen en onderzoeksdrempels staan hieronder, evenals WUR/Vlinderstichting/Vogelbescherming/OpenStax-bronnen. Bronnen onderbouwen mechanismen, niet de gekozen numerieke parameters.

Alle toegevoegde soort-/landschapsillustraties zijn eigen inline SVG; geen externe stockfoto's of modellen. De oorspronkelijke simulatiebron is door de gebruiker aangeleverd in ecosysteemlab-bron_3.zip. Daarvoor is geen afzonderlijke open-sourcelicentie vastgesteld. De uitbreidingen en teksten zijn projectwerk zonder expliciet vastgelegde distributielicentie. De aangehaalde publicaties worden niet als beeldassets heruitgegeven; hun eigen rechten blijven gelden. De bronzip is volledig uitgepakt meegeleverd, inclusief tests en build-script.

## Tegel
- Vak: Biologie.
- Onderwerp: Ecologie, voedselwebben en kringlopen.
- Titel: Ecosysteemlab.
- Soort: Simulatie en onderzoeksopdrachten.
- Pad: biologie/ecosysteemlab.html.
- Leerlingtekst: Onderzoek het bos, de Noordzee of weide en sloot. Ontdek hoe voedselrelaties, mest en beheer doorwerken in soorten, biomassa en kringlopen.

## Overdracht en behoud
Deze overdracht is samengesteld op 16 oktober 2026 voor repository `jtreinders/Oefenlab`. De hieronder genoemde sitebestanden zijn de complete laatste chatlevering, ongewijzigd gekopieerd. De live site en repository zijn niet als bron voor deze export gebruikt. Geen nieuwe appfuncties of reparaties zijn uitgevoerd. Alle gedeelde stijlen, lettertypen en terugknoppen moeten uit de bestaande repository blijven komen. De eigen appbronnen en oorspronkelijke overdracht zijn meegeleverd. SHA256SUMS.txt maakt controle op ongewijzigde bestanden mogelijk.

De volledige oorspronkelijke wijzigingenlijst volgt hieronder integraal en is onderdeel van deze overdracht. Oudere secties beschrijven eerdere uitbreidingen; de nieuwste sectie is leidend. De daarin beschreven tests zijn historische uitgevoerde controles, geen nieuw uitgevoerde browsercontrole tijdens het verpakken.

---

## Integrale oorspronkelijke overdracht

# Ecosysteemlab — uitbreiding Weide en sloot

15 oktober 2026. Deze versie bevat alle eerdere verbeteringen plus een derde leefomgeving. Vervang opnieuw uitsluitend `biologie/ecosysteemlab.html`. De naam van de zip is behouden; de inhoud is bijgewerkt.

## Nieuw in deze versie

- **Weide en sloot** als derde keuzekaart, naast Bos en Noordzee. Deze omgeving gebruikt altijd de complexe spelvorm: mest en stoftransport vereisen de stoffenboekhouding.
- **Veertien soorten/modelgroepen plus reducenten:** Engels raaigras, pinksterbloem, slootalgen, klein kroos, grof hoornblad, veldmuis, rupsen van het oranjetipje, grasetende insecten, watervlooien, poelslak, regenwormen, driedoornige stekelbaars, groene kikker en blauwe reiger. Regenwormen hebben een eigen categorie Afvaleters, ook in het web en de biomassagrafiek.
- **Specialisten en generalisten:** de rups heeft binnen dit afgebakende model alleen pinksterbloem als waardplant; de veldmuis eet vooral gras en daarnaast kruiden. De reiger eet vis, kikkers, muizen en grote insecten en kan begrensd overschakelen.
- **Aparte voorraden voor bodem en sloot:** beschikbare stikstof, dood organisch materiaal met C en N, en reducerende biomassa. De algemene kringloopkaart toont de totale stoffenbalans én de twee beschikbare stikstofvoorraden afzonderlijk.
- **Dierlijke mest:** jaarlijkse instelbare gift met organische koolstof, organische stikstof en direct beschikbare stikstof. Modelkeuze per maximale gift: 400 kg C en 32 kg N per gezamenlijke modelhectare; 70% van de N komt in organisch materiaal, 30% direct beschikbaar. Deze verhouding en schaal zijn geen praktijkdoseringen of bemestingsadvies.
- **Werkelijke concurrentie in de berekening:** een dichter grasdek remt pinksterbloem door minder licht/groeiruimte. Algen en kroos remmen ondergedoken hoornblad; kroos remt ook onderliggende algen. Er is geen rechtstreekse negatieve stikstofknop op pinksterbloem.
- **Regen en oeverstrook:** overtollige beschikbare bodemstikstof gaat naar de sloot. Een onbemeste oeverstrook verlaagt de transportsnelheid bij dezelfde bodemvoorraad met 75%; achtergebleven N blijft op het land. Door verschillen in bodemvoorraad is het totale transport na meerdere jaren niet noodzakelijk precies 75% lager.
- **Maaien en afvoeren:** instelbare beheerintensiteit, met afvoer van C en N. Opent het grasdek maar raakt ook pinksterbloemen. Geoogste grasbiomassa wordt afzonderlijk opgeteld.
- **Vier gebeurtenissen:** extra mestgift, plensbuien, kroos verwijderen en hooien/afvoeren.
- **Leefomgeving:** getekende weide naast een slootdoorsnede, met bloemen, gras, kroos, hoornblad en klikbare reiger, kikker, veldmuis, rups, regenworm en vis. Begroeiing en zichtbaarheid volgen de berekende biomassa. Een optionele uitleglaag toont het werkelijk berekende stikstoftransport van land naar water.
- **Vier nieuwe onderzoeken:** 7 Mest laat gras groeien; 8 Bloemen en specialisten; 9 Bescherm de sloot; 10 Opbrengst én natuur. Totaal nu tien onderzoeken.
- **Echte vergelijkingsproef:** bij onderzoek 9 wordt een identiek tweede model zonder oeverstrook doorgerekend. Bij onderzoek 10 loopt een identiek model zonder mest, met hetzelfde maaibeheer en dezelfde oeverinstelling. Beide proefstanden worden bewaard en hervat na herladen.
- **Beheeruitdaging:** leerling kiest mest, maaibeheer en oeverstrook. Afronding vereist een juiste verklaring én alle vier beheerdoelen. Vrije conclusietekst wordt niet automatisch beoordeeld.

## Beheerdoelen en gecontroleerde modeluitkomsten

De drempels zijn speldoelen, geen ecologische normen: na zes rondes minstens 10% meer geoogst gras dan in de vergelijkingsproef zonder mest; pinksterbloem minstens 50% en hoornblad minstens 70% van de beginbiomassa; zuurstof nooit onder 50%.

| Controle | Uitkomst |
|---|---|
| Onderzoek 7: mest op 60%, drie rondes | Gras circa 183% van beginbiomassa |
| Onderzoek 8: mest op 60%, zes rondes | Pinksterbloemen sterk achteruit; rupsen lokaal verdwenen |
| Onderzoek 9: mest 60%, regen 150%, zes rondes | Met oeverstrook circa 16,35 kg N/ha naar de sloot; zonder circa 43,01 kg N/ha |
| Onderzoek 9: hoornblad met oeverstrook | Circa 60% van beginbiomassa; de strook vermindert schade maar garandeert geen volledig behoud |
| Haalbaar beheer: mest 10%, maaien 20%, oeverstrook aan | Circa 16% meer geoogst gras; pinksterbloem circa 88%; ook hoornblad- en zuurstofdoel gehaald |
| Hoge mestgift in de beheeruitdaging | Juiste verklaring alleen is onvoldoende: niet gehaalde natuurdoelen blokkeren afronding |

## Modelgrenzen

- Dit is een didactisch model, geen gekalibreerd landbouw- of waterkwaliteitsmodel. Alle hoeveelheden zijn per **gezamenlijke modelhectare weide en sloot**, niet per losse hectare water of land.
- Beschikbare stikstof groepeert ammonium en nitraat. Fosfaat is niet afzonderlijk opgenomen en wordt voldoende beschikbaar verondersteld. Verzuring, nitrificatie, ammoniakvervluchtiging, bodem-pH, seizoen, maaitijdstip en levensstadia worden niet volledig beschreven.
- De start van Weide en sloot is geen exact evenwicht. Zonder ingreep zijn de eerste jaren relatief rustig, maar over tientallen rondes verschuiven soorten en voorraden door interne voedsel- en stofstromen. Bijvoorbeeld hoornblad circa 49% na vijftig ongewijzigde rondes. Vergelijk daarom ingrepen met een gelijke proef zonder ingreep, zoals in onderzoeken 9 en 10.
- Gras/pinksterbloem en algen/kroos/hoornblad hebben vereenvoudigde lichtconcurrentie. Die mechanismen worden wel daadwerkelijk berekend; de gekozen effectsterktes zijn niet uit veldmetingen afgeleid.
- Dieren zijn modelgroepen met vereenvoudigde diëten. Oranjetipjes gebruiken buiten dit gebied ook andere kruisbloemigen; kikkervisjes en de volwassen vlinder worden niet apart gemodelleerd. De poelslak heeft in werkelijkheid een breder dieet dan de twee planten in deze versie.
- Oeverstrookwerking is één vaste modelfactor. Opgenomen of vastgehouden stikstof blijft in het landcompartiment; deze wordt niet uit de balans verwijderd.
- Zuurstof is een relatieve modelindicator. Reductie van zuurstofuitwisseling bij kroos en verbruik bij afbraak in de sloot zijn meegenomen; geen volledig zuurstofbudget met alle respiratie- en fotosynthesestromen.
- De oude prestaties blijven beschikbaar bij Bos en Noordzee. Ze worden in Weide en sloot niet getoond; daar vormen de nieuwe onderzoeken en beheerdoelen de spelopdrachten.

## Bestanden voor Claude

- `biologie/ecosysteemlab.html` — bijgewerkt, één zelfstandig appbestand met alle code en illustraties; gebruikt daarnaast de bestaande gedeelde site-CSS en teruglink.
- `bron/meadow-data.js` — nieuw, derde leefomgeving en voedselrelaties.
- `bron/meadow-engine.js` — nieuw, apart gekoppeld C/N-model; oorspronkelijke berekeningen voor Bos en Noordzee blijven behouden.
- `bron/meadow-view.js` — nieuw, aanvullende illustraties, leefomgeving, meetpaneel en vier onderzoeken.
- `bron/test-meadow.cjs` — nieuw, uitvoerbare modeltests via `node bron/test-meadow.cjs` (geen extra packages nodig).
- `bron/engine.js` — aangepast zodat de parameteropbouw afvaleters kan verwerken.
- `bron/ui.js`, `bron/app.js`, `bron/art.js`, `bron/shell.html`, `bron/extra.css`, `bron/build.py` — bijgewerkt voor derde habitat, bediening, vergelijkingsproeven en opslag.
- Bouw lokaal met `python3 bron/build.py`; de uitvoer staat in `bron/dist/biologie/ecosysteemlab.html`. Geen bouwstap nodig op de server.

## Tests van deze uitbreiding

- Alle tien onderzoeken volledig doorlopen in jsdom, inclusief lege/onjuiste/juiste antwoorden en de vier doelen van onderzoek 10.
- Vergelijkingsproef halverwege opgeslagen, herladen en voortgezet: beide modellen lopen vanaf dezelfde ronde verder.
- Niet-gehaalde beheerdoelen worden afgekeurd ondanks een juiste inhoudelijke verklaring.
- Vrij spel blijft afzonderlijk behouden bij tabwisselen; opgeslagen voortgang en geblokkeerde opslag getest.
- De zes bestaande onderzoeken geven dezelfde uitkomsten als voorheen; hongermelding bij evenwicht blijft gecorrigeerd.
- C- en N-balans en niet-negatieve voorraden gecontroleerd bij meerdere beheercombinaties, vijftig rondes met extreme instellingen, en herhaald toepassen van alle vier nieuwe gebeurtenissen. Relatieve afwijking van de totale C/N-balans bleef onder 10^-9.
- Negen combinaties van mest en maaibeheer doorgerekend om te verifiëren dat meerdere beheerplannen haalbaar zijn.
- Landschapstekening van Weide en sloot afzonderlijk als SVG gerenderd en visueel bekeken. Toetsenbordselectie via de tekening en behoud van focus getest in de DOM.
- Geen echte browserweergave getest voor deze uitbreiding. De eerder gemelde beperking blijft gelden: controleer op 390/1280/1920 px, op het digibord, de volledige Tab-volgorde, canvasweergave, netwerk/console en teruglink vóór gebruik in de les. DOM-tests vervangen deze visuele controle niet.

## Inhoudelijke bronnen bij het ontwerp

- Vlinderstichting, waardplanten van het oranjetipje: https://nieuw.vlinderstichting.nl/vlinder/oranjetipje/
- Vogelbescherming, voedsel van de blauwe reiger: https://www.vogelbescherming.nl/ontdek-vogels/kennis-over-vogels/vogelgids/vogel/blauwe-reiger
- WUR, kruidenrijk grasland en beheer: https://edepot.wur.nl/661749
- WUR, kroosoogst en waterkwaliteit: https://edepot.wur.nl/142216

Deze bronnen ondersteunen de gekozen relaties en mechanismen; de modelparameters zijn eigen didactische keuzes.

---

## Eerdere uitbreiding, behouden in deze versie

### Oorspronkelijke overdracht (14 oktober)

14 oktober 2026. Bestaande app uitgebreid; geen wijzigingen aan de rest van Oefenlab.

## Plaatsing

Vervang alleen `biologie/ecosysteemlab.html`. De sitezip bevat die pagina en dit wijzigingsoverzicht als `WIJZIGINGEN.md`. De pagina gebruikt de bestaande `../gedeeld/oefenlab.css` en `../terug.js`. Alle illustraties en appcode staan in de HTML; geen extra afbeeldingen, CDN, server, accounts of framework nodig. De bronzip bevat de bewerkbare bronbestanden. `python3 bron/build.py` bouwt lokaal `bron/dist/biologie/ecosysteemlab.html`. Op de webserver is geen bouwstap nodig.

## Wat is veranderd

- **Oefenen / Vrij proberen / Uitleg** met dezelfde groene biologie-accentkleur en gedeelde Oefenlab-variabelen. Noordzee krijgt geen afwijkende blauwe bedieningskleur meer.
- **Oefenen:** zes onderzoeken, drie per leefgebied. Voorspelling vastleggen → één ronde tegelijk uitvoeren → waarneming vergelijken → verklaring kiezen → feedback en optionele eigen conclusie. De vrije spelstand blijft apart bewaard. De proefinstellingen liggen vast om één ingreep te onderzoeken. Een onjuiste voorspelling is geen fout antwoord; de verklaring wordt beoordeeld. Vrije tekst wordt niet automatisch beoordeeld.
- **Vrij proberen:** oorspronkelijke gebeurtenissen, schuifjes, voedselweb, grafieken, logboek, prestaties en kringlopen behouden.
- **Uitleg:** aparte pagina in dezelfde app, met kort uitgewerkt voedselketenvoorbeeld, illustraties en de gecorrigeerde bestaande toelichting. Nog geen geanimeerde rondleiding door alle bedieningsonderdelen.
- **Soortillustraties:** 32 lokale SVG-pictogrammen voor de soorten/groepen van bos en Noordzee. In het voedselweb, de informatiekaart en de mobiele soortenlijst. Schematisch, met kenmerkende vormen en kleuren; geen anatomische determinatieplaten.
- **Bosstrook:** boomkronen en lage begroeiing volgen biomassa; representatieve dieren en planten zijn klikbaar. Verdwenen soorten worden niet meer getoond. Lagere biomassa vermindert de zichtbaarheid van de betreffende soort.
- **Noordzeestrook:** doorsnede met zandplaat, zeehond, rotgans, vissen en bodemleven. Vergroot planktonvenster; water wordt groener bij hoge algenbiomassa, zeegras en wier volgen hun berekende biomassa. Zuurstoftekort krijgt een meetlabel, geen fictieve zichtbare stof. Verzuring en microplastics worden niet als zichtbare vervuiling getekend.
- **Overgangen:** korte overgang van 0,35 seconde bij een nieuwe ronde, uitschakelbaar; `prefers-reduced-motion` wordt gerespecteerd. Geen eindeloos bewegende dieren. De stroken zijn inklapbaar, op smalle schermen standaard ingeklapt.
- **Mobiel:** compacte soortenlijst met dezelfde selectie als in het voedselweb. Het complete pijlenweb is optioneel uitklapbaar en behoudt intern horizontaal scrollen voor leesbare namen.
- **Grafiek toegankelijker:** een tabel met de laatste tien meetmomenten. Bij een gekozen soort toont deze de gekozen soort; anders alle vijftien soorten.
- **Bewaren:** vrije spelstand, onderzoeksstand, voorspellingen, conclusie en afgeronde onderzoeken lokaal in `ecosysteemlab_v2`. Opslagfouten worden opgevangen. Geen gegevensverzending.

## Inhoud en model

1. Hongerfeedback hersteld: de informatiekaart gebruikt nu dezelfde verzadigingsreferentie (0,3) als het rekenmodel. Een ongewijzigd ecosysteem geeft normaal voedsel aan.
2. De groepsgrafiek telt nu biomassa op per groep, in plaats van een ongewogen gemiddelde van soortpercentages.
3. Eenheden verduidelijkt naar kg C/ha en kg N/ha. Biomassa is niet automatisch het aantal dieren of het totale lichaamsgewicht.
4. De 10%-regel is beschreven als een vuistregel voor energieoverdracht tussen voedselniveaus. De vaste omzettingen van 4% en 10% in het model zijn expliciet modelkeuzes. Het oude diagram dat grammen voedsel met CO₂ en warmte vermengde is vervangen.
5. De koolstofvastlegging bij planten wordt als netto groei benoemd; plantenademhaling wordt niet als afzonderlijke stroom berekend. Het model is daardoor geen volledige fotosynthese-/ademhalingssimulatie.
6. Bosbes: directe groeiremming door stikstof wordt niet meer voorgesteld als berekende concurrentie met gras.
7. De informatiekaart houdt bij de voedselverdeling rekening met de beschikbaarheidsfactor voor prooi uit het laatste rondemodel.
8. Logboekverklaringen zijn als waarschijnlijke verklaringen gepresenteerd. De app bewijst geen oorzakelijk verband door enkel twee veranderingen tegelijk te constateren.
9. Prestatie ‘Trofische cascade’ heet nu ‘Voedselweb verschuift’; de tekst claimt geen niet-gecontroleerde causaliteit. De bestaande drempels blijven behouden.
10. ‘Echte Ranger’ vraagt naast vijftien rondes zonder uitsterven minstens één gebeurtenis met vijf volgende rondes zonder uitsterven. Alleen doorklikken zonder ingreep is niet meer genoeg.
11. Lokaal uitsterven en de modeldrempels zijn uitgelegd; terugkeer van buitenaf wordt niet gemodelleerd. Bestaande extinctiedrempels zijn behouden.

Bron bij de biologische uitleg: OpenStax, Biology 2e, §46.2:
https://openstax.org/books/biology-2e/pages/46-2-energy-flow-through-ecosystems

## Onderzoeken en gecontroleerde uitkomsten

Percentages zijn ten opzichte van de beginbiomassa. Dit zijn uitkomsten van het didactische model, geen ecologische voorspellingen.

| Onderzoek | Ingreep | Meetmoment | Uitkomst |
|---|---|---|---|
| Een droog bos | Neerslag 30% | Ronde 3 | Grassen/kruiden 72% |
| Boskap werkt door | Eén keer boskap | Ronde 3 | Koolmees 49% |
| Een rupsenplaag | Eén keer rupsenplaag | Ronde 2 | Struikgewas 61% |
| Een jaar overbevissing | Eén keer overbevissing | Ronde 1 | Haring 81% |
| Algen en zuurstof | Eén keer eutrofiëring, complex | Algen in ronde 1; volgen t/m 3 | Algen 189% in ronde 1; zuurstofminimum circa 13% in ronde 3 |
| Minder zonlicht | Zonlicht 30%, complex | Ronde 3 | Fytoplankton 29% |

De vangst of een andere gebeurtenis wordt aan het begin van de ronde toegepast; groei, predatie en sterfte in de rest van het jaar verklaren waarom de eindwaarde niet gelijk is aan alleen het directe schadepercentage.

## Gewijzigde / nieuwe bronbestanden

- `shell.html` — gewijzigd: tabindeling, opdracht- en landschapscontainers, uitleg en toegankelijkheidsopties.
- `ui.js` — gewijzigd: referentiewaarde, eenheden, grafieksommen, illustraties en koppeling aan tab- en opslaglogica.
- `engine.js` — gewijzigd: consistente referentiewaarde, eerlijkere verklaringen en aangepaste prestaties. De populatiedynamiek en massastromen zijn behouden.
- `data.js` — gewijzigd: bosbestekst en commentaar over modelpercentages.
- `build.py` — gewijzigd: voegt de nieuwe bronnen samen tot één sitebestand; verwijzingen naar externe Google Fonts uit de oude artifactbouw verwijderd.
- `art.js` — nieuw: alle lokale SVG-soortillustraties.
- `app.js` — nieuw: tabbladen, onderzoeken, landschappen, lokale opslag en mobiel soortenoverzicht.
- `extra.css` — nieuw: aansluitende vormgeving en responsieve aanvullingen.
- Bestaande rekentests in de bronzip behouden.

## Getest

- JavaScript-syntaxis en uitvoering in een gesimuleerde DOM (jsdom), met canvas-interface als teststub.
- Alle zes onderzoeken van voorspelling tot afronding; lege, onjuiste en juiste verklaringen; eindknop en voortgang.
- Allebei de ecosystemen, simpel en complex, vijftig rondes zonder ingrepen: evenwicht behouden.
- De tien beschikbare gebeurtenissen in beide spelvormen, vijftien rondes per scenario. Koolstof- en stikstofbalans blijven in de complexe stand gelijk binnen de getoonde rekennauwkeurigheid.
- Hongerfeedback bij evenwicht geeft ‘normaal voedsel’.
- Scheiding van vrije spelstand en onderzoeksstand bij tabwisselen.
- Herladen met opgeslagen spel/onderzoeksresultaten; geblokkeerde localStorage zonder blokkade van het spelen.
- Selectie van soorten uit de leefomgeving met Enter; focus wordt na verversen hersteld.
- SVG-portretten en beide landschapstekeningen als losse afbeeldingen gerenderd en visueel bekeken.
- Statische controle van lokale resourcepaden; geen extern geladen afbeeldingen, lettertypen of scripts in de gebouwde sitepagina.

## Nog controleren in een echte browser

De beschikbare Sites-werkwijze stond in deze beurt geen alternatieve browserautomatisering toe zonder de bijbehorende browservoorziening. Daarom is de **nieuwe versie niet visueel in een echte browser getest**. De eerdere browsertest betrof de oorspronkelijke versie en telt hier niet als verificatie van de uitbreiding.

Claude / docent: open de pagina via een lokale HTTP-server op 390, 1280 en 1920 px; controleer regelafbreking, horizontale pagina-overloop, canvasgrafiek, landschapovergangen, de volledige Tab-volgorde, teruglink, console en netwerk (geen 404/externe verzoeken). Test daarnaast op het digibord en in Safari/iOS indien die worden gebruikt. Geen volledige WCAG-audit uitgevoerd.

De vereenvoudigde soortillustraties en landschapstroken zijn functioneel; exacte herkenning van sterk gelijkende vissoorten vereist gedetailleerdere afbeeldingen. De strook is geen animatie van echte populatieaantallen en geen wetenschappelijk gekalibreerd landschapsmodel.

## Rest van de site

Geen aanpassingen nodig aan startpagina, onderdelen.js of gedeelde bestanden: bestaand pad en bestaande app blijven behouden. De uitgebreide geanimeerde rondleiding wordt later ontworpen, nadat de indeling in de klas is beproefd.
