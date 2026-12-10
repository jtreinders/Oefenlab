import {bank} from '../machines/gegevens.js';

export const questions = bank(
`
Waar stroomt vloeistof de waaier binnen?|Bij het waaieroog|Bij de persopening|Aan de hoogste buitenradius|De zuigopening brengt vloeistof axiaal naar het centrum.
Welk onderdeel voert het koppel van de motor naar de waaier?|Aandrijfas|Pomphuis|Zuigleiding|De aandrijfas koppelt motor en waaier.
Volg een vloeistofdeeltje in de waaier. Welke kant gaat het op?|Van het centrum naar de omtrek|Van de omtrek naar het centrum|Alleen langs de aandrijfas|De waaier geeft energie aan de vloeistof terwijl deze naar buiten stroomt.
Het pomphuis wordt naar de persopening breder. Wat kan er met statische druk gebeuren?|De statische druk stijgt als de gemiddelde snelheid afneemt|De statische druk blijft overal nul|De statische druk volgt altijd de snelheid in dezelfde richting|Door vertraging kan een deel van de bewegingsenergie drukenergie worden.
Zet het toerental op nul. Wat lees je voor door de pomp geleverde opvoerhoogte?|0 m|26 m|Dezelfde waarde als op 1500 omw/min|Bij stilstand levert deze pomp geen energie aan het water.
Reken met een drukverschil van 180 kPa en een debiet van 0,003 m³/s. Hoe groot is het hydraulisch vermogen?|540 W|60 W|54 kW|Vermenigvuldig 180 000 Pa met 0,003 m³/s.
De dichtheid stijgt van 900 naar 1100 kg/m³ bij gelijk debiet en gelijke opvoerhoogte. Wat doet Δp?|Δp neemt toe|Δp neemt af|Δp blijft gelijk|Uit Δp = ρgH volgt dat een hogere dichtheid bij dezelfde hoogte een groter drukverschil geeft.
Waarom verhoogt 20 kPa extra zuigdruk in dit model de berekende persdruk met 20 kPa?|De pomp voegt dezelfde Δp toe bij hetzelfde werkpunt|De vloeistof wordt 20% dichter|De leidingweerstand verdubbelt|De absolute persdruk is zuigdruk plus pompdrukverschil zolang cavitatie buiten beschouwing blijft.
`,
`
Welke twee onderdelen grijpen in elkaar?|De tandwielen|De aansluitflenzen|De lagers|De tanden raken elkaar in de centrale doorgang.
Volg de vloeistof tussen inlaat en uitlaat. Waar stroomt ze?|Langs de buitenkant tussen tand en huis|Dwars door het contactvlak middenin|Door de aandrijfas|Tandkamers dragen de vloeistof via twee buitenroutes.
Wat gebeurt er met de tandkamers aan de zuigzijde?|Ze komen vrij als de tanden uit elkaar gaan|Ze verdwijnen als de tanden elkaar raken|Ze blijven onder persdruk afgesloten|Aan de zuigkant vullen de vrijgekomen ruimtes zich.
Een pomp verdringt 10 cm³ per omwenteling bij 1200 omw/min. Wat is het theoretische debiet?|12 L/min|1,2 L/min|120 L/min|1200 × 10 cm³/min is 12 liter per minuut.
Verhoog de tegendruk terwijl de lekcoëfficiënt gelijk blijft. Wat verandert?|De teruglek neemt toe|De theoretische verdringing neemt toe|De tandwielen draaien sneller|Een groter drukverschil drijft meer vloeistof door de spelingen.
Kies een geschikte toepassing voor deze tandwielpomp.|Transport van schone smeerolie|Transport van stenen in hoogwater|Afzuigen van stoom uit een condensor|Smeerolie kan passen bij kleine spelingen en de verplaatsing per omwenteling.
De theoretische stroom is 18 L/min en er lekt 1,8 L/min intern terug. Wat is het volumetrisch rendement?|90%|10%|110%|Het nuttige debiet is 16,2 L/min. Deel door 18.
Wat ontbreekt om bij hetzelfde debiet het werkelijke asvermogen te berekenen?|De mechanische en overige hydraulische verliezen|Alleen de kleur van de olie|Een omrekening van bar naar graden Celsius|Tijdens het aandrijven gaat extra vermogen verloren aan onder andere wrijving.
`,
`
Welk onderdeel beweegt binnen de cilinder?|De zuiger|Het pomphuis|De zuigleiding|De zuiger schuift door de cilinder.
Wat gebeurt er bij de zuigslag?|Het pompkamervolume neemt toe|Het kamervolume neemt af|De persklep laat vloeistof terugstromen|Het grotere volume verlaagt de druk en opent de zuigklep.
Wat houdt vloeistof tegen tijdens de persslag?|De zuigklep blokkeert terugstromen naar de inlaat|De persklep blokkeert elke uitvoer|De drijfstang sluit de zuigleiding af|De druk in de pompkamer drukt de zuigklep dicht.
Bekijk de pulsatiegrafiek. Wanneer is het persdebiet nul?|Tijdens de zuigslag|Gedurende de gehele persslag|Op het moment met maximale perssnelheid|In de zuigslag vult de kamer zich aan de inlaat.
Hoe verandert slagvolume als de diameter verdubbelt bij gelijke slag?|Het wordt vier keer zo groot|Het verdubbelt|Het wordt twee keer zo klein|Het zuigeroppervlak is evenredig met het kwadraat van de diameter.
Een pomp verplaatst 0,08 L per slag. Bereken het gemiddelde bij 100 slagen/min.|8 L/min|0,8 L/min|80 L/min|Het gemiddelde is slagvolume maal slagfrequentie.
Hoe kun je pulsaties verminderen terwijl zuigers dezelfde slag behouden?|Meerdere zuigers in verschillende fasen laten persen|Alle zuigers tegelijk laten persen|De terugslagkleppen verwijderen|Gespreide persslagen vullen de dalen in de totale volumestroom op.
Waarom stijgt het vereiste vermogen met tegendruk terwijl het modeldebiet gelijk blijft?|Per liter moet de pomp een groter drukverschil overwinnen|Hogere tegendruk maakt het slagvolume groter|Tegendruk maakt de vloeistof minder dicht|Bij ideaal gelijk debiet is het hydraulisch vermogen evenredig met Δp.
`,
`
Welk onderdeel scheidt de vloeistof van de drijfstang?|Het membraan|De persleiding|Het kruklager|De flexibele scheiding vormt een wand van de pompkamer.
Welke klep opent als het membraan de kamer groter maakt?|De zuigklep|De persklep|Beide volledig|Bij een lagere kamerdruk kan vloeistof door de zuigklep naar binnen.
Welke toepassing profiteert van een afgesloten vloeistofkamer?|Doseren van een chemische vloeistof|Aandrijven van een tandwielkast met lucht|Constante aandrijving van een propeller|De aandrijving kan buiten de chemische vloeistof blijven.
Selecteer corrosieve vloeistof. Welke eigenschap moet je eerst controleren?|Bestendigheid van alle natte onderdelen|Alleen de diameter van het motorlager|De buitenkleur van de pomp|Membraan, kleppen en pomphuis raken allemaal de vloeistof.
Waarom verschilt het effectieve slagvolume van een vlakke zuiger met dezelfde diameter en centrale slag?|De membraanrand verplaatst minder dan het midden|Het membraan laat per slag lucht door|De stang verandert de dichtheid van de vloeistof|De volume­verandering volgt uit de verplaatsing van het hele membraanoppervlak.
Kies een pomp voor een slijtende suspensie als de kleppen ruime doorgangen hebben.|Membraanpomp|Tandwielpomp met minimale speling|Droge schroefcompressor|Slijtende deeltjes vragen geschikte materialen en ruime doorlaten.
Wat bevordert een continue stroom bij weinig tegendruk uit een groot schoonwaterreservoir?|Een goed gekozen centrifugaalpomp|Een kleine enkelwerkende doseerpomp|Een afgesloten doseerventiel zonder pomp|Een centrifugaalpomp kan een groot continu debiet leveren zonder losse persslagen.
Het membraan geeft 20 mL per slag bij 120 slagen/min. Hoe lang duurt 12 L doseren in het ideale model?|5 min|0,5 min|50 min|Het debiet is 2,4 L/min. Deel 12 L door dat debiet.
`,
`
Wat zit er in een cavitatiebel?|Damp van de vloeistof|Lucht uit een lek in de zuigslang|Olie van de lagering|Door lokale drukverlaging verdampt een deel van het water.
Waar ontstaan bij deze pomp de eerste bellen?|Bij het waaieroog|In de motor|Pas aan het eind van de persleiding|Bij het waaieroog kan de druk plaatselijk zeer laag worden.
Waar imploderen de dampbellen?|Waar de vloeistofdruk weer stijgt|In het gebied met de laagste druk|Buiten de vloeistof in droge lucht|Bij voldoende druk condenseert de damp.
Waarom kan hetzelfde water bij een hogere temperatuur sneller caviteren?|De dampdruk stijgt|De dampdruk daalt|De omgevingsdruk verdubbelt|Bij hoge temperatuur is minder drukdaling tot de dampdruk nodig.
Wat helpt tegen drukval vóór de pomp bij gelijk nodig debiet?|Een grotere zuigleidingdiameter|Een extra smoorklep in de zuigleiding|Een smaller aanzuigfilter|Bij gelijk debiet neemt weerstand gewoonlijk af bij een ruimere leiding.
Je ziet putjes aan de perszijde van de waaierbladen. Welk verschijnsel past hierbij?|Implosies dicht bij het oppervlak|Het binnendringen van damp bij constante hoge druk|Statische elektrische lading zonder stroming|Implosies kunnen drukgolven en microstralen tegen het materiaal geven.
NPSH beschikbaar is 3,2 m en de vereiste drempel is 2,7 m. Hoeveel vrije marge is er?|0,5 m|5,9 m|−0,5 m|Trek de vereiste hoogte af van de beschikbare hoogte.
Wat betekent NPSH₃ op een fabriekscurve?|De NPSH waarbij de opvoerhoogte 3% is afgenomen|De gegarandeerde grens waaronder geen bellen ontstaan|Drie meter absolute zuigdruk voor alle pompen|De meetdefinitie gebruikt een 3% daling en bevat geen garantie op afwezigheid van cavitatie.
`,
`
Welke twee lijnen vormen samen het werkpunt?|Pompkarakteristiek en systeemkarakteristiek|Vermogenslijn en rendementsmaximum|Zuigdruklijn en dampdruklijn|Bij het snijpunt levert de pomp precies de hoogte die het systeem vraagt.
Wat staat op de horizontale as van de pompkarakteristiek?|Debiet in m³/h|Druk in bar|Rendement in procent|Het debiet is de onafhankelijke grootheid op deze grafiek.
Wat voor lijn verwacht je voor de leiding die weerstand geeft?|Stijgend bij groter debiet|Dalend bij groter debiet|Altijd horizontaal|Bij grotere volumestroom neemt stromingsverlies toe.
Vergroot de leidingweerstand. In welke richting beweegt het werkpunt op de debietas?|Naar links|Naar rechts|Het behoudt exact zijn x-waarde|Met grotere weerstand daalt het werkpuntdebiet.
Bij twee gelijke pompen in serie vergelijk je op hetzelfde debiet. Wat telt dan op?|De opvoerhoogte|Het debiet per pomp|De dichtheid|Door elke pomp loopt dezelfde volumestroom. Hun opvoerhoogten tellen op.
Bij twee gelijke pompen parallel vergelijk je bij dezelfde opvoerhoogte. Wat telt dan op?|De debieten per tak|De opvoerhoogten per pomp|De snelheid van elke aandrijfas|De twee takken ondervinden dezelfde opvoerhoogte en leveren samen het totaal.
Verdubbel het toerental van 750 naar 1500 omw/min bij gelijke geometrie. Hoe verandert de afsluitopvoerhoogte?|Ze verviervoudigt|Ze verdubbelt|Ze halveert|De afsluitopvoerhoogte schaalt met het kwadraat van het toerental.
Het hydraulisch vermogen is 900 W bij rendement 75%. Welk asvermogen vraagt dit?|1200 W|675 W|975 W|Deel het hydraulische vermogen door 0,75.
`);
