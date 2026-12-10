import {bank} from '../machines/gegevens.js';
export const questions=bank(
`
Welk onderdeel verandert het volume in de zuigercompressor?|De zuiger|De aandrijfas alleen|De persluchtleiding|De zuiger beweegt heen en weer in de cilinder.
Wat gebeurt er met opgesloten lucht tijdens compressie?|Het volume wordt kleiner|De hoeveelheid lucht verdwijnt|De druk daalt meteen|Dezelfde hoeveelheid moleculen bevindt zich in een kleinere ruimte.
Volg de schroefcompressor. Welke onderdelen sluiten lucht op?|Twee schroefrotoren en het huis|De twee manometers|Een kruk en één terugslagklep|De rotoren vormen samen met het huis verplaatsende kamers.
Hoe verschilt deze compressor van een waterpomp?|De dichtheid van lucht verandert sterk bij compressie|Water is veel beter samendrukbaar|In een pomp kan geen druk stijgen|Lucht neemt bij hoge druk veel minder volume in dan bij omgevingsdruk.
Een manometer wijst 6 bar overdruk aan. Hoe groot is de absolute druk ongeveer?|7 bar|6 bar|5 bar|Tel ongeveer 1 bar omgevingsdruk op bij de overdruk.
Lees de gastemperatuur af tijdens snelle compressie. Welke trend past?|De temperatuur stijgt|De temperatuur daalt altijd|De temperatuur blijft gelijk zolang er geen brandstof is|De arbeid aan het gas vergroot de interne energie.
Waarom heeft de zuigercompressor meer restgas bij hogere persdruk?|Gas in de dode ruimte moet verder expanderen vóór de inlaat opent|De aandrijfas stopt bij elke omwenteling|De zuiger wordt kleiner bij druk|Door verdere expansie begint het aanzuigen later in de slag.
Bij gelijke temperatuur halveert het gasvolume. Wat gebeurt bij ideaal gas met de absolute druk?|Die verdubbelt|Die halveert|Die verviervoudigt|Bij dezelfde gasmassa en temperatuur is pV constant.
`,
`
Welk onderdeel verwijdert vaste stofdeeltjes?|Het luchtfilter|Het reservoir|De drukmeter|Een filter houdt deeltjes tegen in een poreus element.
Waar wordt perslucht tijdelijk opgeslagen?|In het reservoir|In de drukregelaar|In de waterafscheider|Het reservoir buffert tijdelijke verschillen tussen aanbod en vraag.
Welk onderdeel verlaagt het gehalte aan waterdamp?|De luchtdroger|De eindstandsensor|De zuigerstang|Een afscheider verwijdert druppels. Een droger vermindert waterdamp.
Verhoog het verbruik met een sterk vervuild filter. Wat merk je bij de verbruiker?|De beschikbare druk daalt|De druk stijgt boven de regelaarinstelling|Vocht verdwijnt zonder droger|Bij meer stroming geeft een vervuild filter meer drukverlies.
Kan een drukregelaar van 4 bar aan de inlaat 6 bar maken?|Nee, de uitlaat blijft maximaal 4 bar|Ja, zolang het reservoir leeg is|Ja, bij voldoende vocht|Een regelaar smoort en verlaagt druk. Een compressor kan druk verhogen.
Voor welke leiding kan een olienevelaar functioneel zijn?|Voor een motor die volgens de fabrikant nevelsmering vraagt|Voor elke verfspuitlijn|Altijd vóór een olievrije meetopstelling|Gebruik olie alleen waar de apparatuur en toepassing het vragen.
Vraag 310 L/min en voeg een lek van 70 L/min toe. Hoeveel moet de bron leveren?|380 L/min|240 L/min|310 L/min|Verbruiker en lek vragen samen lucht van de bron.
Waarom nemen twee reservoirs met hetzelfde volume bij verschillende druk verschillende hoeveelheden lucht op?|Bij hogere absolute druk is de luchtdichtheid groter|Het reservoir rekt altijd in dezelfde verhouding uit|De moleculen hebben bij hoge druk geen massa|In hetzelfde volume bevinden zich bij hogere druk meer moleculen.
`,
`
Wat brengt een enkelwerkende cilinder terug in rust?|Een veer|Perslucht in een tweede kamer|De drukregelaar|De veer levert de teruggaande kracht na het ontluchten.
Welk onderdeel komt uit het cilinderhuis naar buiten?|De zuigerstang|Het cilinderhuis|De toevoerpoort|De zuigerstang brengt de kracht naar de belasting over.
Waarom krijgt een cilinder einddemping?|Om bij de eindstand zachter af te remmen|Om tijdens de hele slag sneller te bewegen|Om de cilinder langer te maken|Beperkte uitstroom vlak voor het einde doet de snelheid afnemen.
Welke kant levert bij gelijke druk de grootste pneumatische kracht?|De volle bodemzijde|De ringzijde met zuigerstang|Beide altijd evenveel|De ringzijde heeft minder werkzaam oppervlak.
Een kracht van 420 N werkt tegen een cilinder met beschikbare kracht 400 N. Wat zie je?|De cilinder komt niet vooruit|De cilinder versnelt|De cilinder schuift precies een halve slag|De luchtkracht moet de tegenwerkende belasting overwinnen.
Houd de kamervolumestroom gelijk. Bij welk oppervlak is de snelheid hoger?|Het kleinere oppervlak|Het grotere oppervlak|Snelheid hangt dan alleen van druk af|Q = A × v. Een kleiner oppervlak geeft bij gelijk debiet meer snelheid.
Bereken de beschikbare kracht bij 5 bar overdruk en 20 cm² werkzaam oppervlak.|1000 N|100 N|10 000 N|Een bar op één cm² geeft 10 N. Gebruik dus 5 × 20 × 10.
Waarvoor is het belangrijk om vrije-luchtdebiet en kamerdebiet te onderscheiden?|Voor omzetting van luchtverbruik naar zuigersnelheid|Alleen voor kleurcodering van slangen|Voor het bepalen van de diameter van een lege stang|Dezelfde luchtmassa neemt onder druk minder volume in.
`,
`
Wat betekent 5/2 bij een richtingsventiel?|Vijf poorten en twee standen|Vijf standen en twee uitlaten|Vijf bar en twee cilinders|Het eerste getal telt poorten. Het tweede telt standen.
Welke poort krijgt de toevoer?|1|3|5|In gangbare nummering is 1 de voedingspoort.
Welke poorten zijn bij een 5/2-ventiel de werkaansluitingen?|2 en 4|1 en 5|3 en 5|Aansluitingen 2 en 4 leiden naar de cilinderkamers.
Zet een normaal gesloten 3/2-ventiel in rust. Waar kan lucht uit poort 2 heen?|Naar uitlaat 3|Naar voeding 1|Alleen naar poort 4|In rust sluit de toevoer en staat de werkaansluiting in verbinding met de uitlaat.
Wat betekent een afgesloten streepje aan een poort in een standvak?|De poort is daar geblokkeerd|De poort heeft vrije uitlaat|De poort heeft een vaste druk van 1 bar|Het afgesloten uiteinde geeft geen doorlopende verbinding.
Keer het drukverschil over een terugslagventiel om. Wat gebeurt met de doorgang?|Ze sluit in de verkeerde richting|Ze opent juist verder in beide richtingen|De poorten wisselen van nummer|De druk drukt het sluitdeel bij omgekeerde stroming op de zitting.
Hoe regelt een smoor-terugslagventiel één bewegingsrichting?|De terugslagbypass opent alleen tegen de smoorstroom in|Beide richtingen worden even sterk gesmoord|Beide werkpoorten worden bij iedere beweging afgesloten|In één richting loopt de lucht door de smoring. Terug kan ze door de bypass.
Wat gebeurt in de gesloten middenstand van het getoonde 5/3-ventiel?|Alle poorten zijn afgesloten|Beide kamers lopen meteen leeg|Alle poorten krijgen voeding|Er is in het midden geen ontworpen doorgang. Werkelijke lekkage kan opgesloten druk langzaam veranderen.
`,
`
Waar komt de houdkracht van de nap vandaan?|Uit het drukverschil met de rondom aanwezige lucht|Uit de massa van de luchtslang|Uit een magneet in elke nap|Omgevingslucht drukt het werkstuk tegen de nap.
Welk onderdeel gebruikt perslucht om lucht weg te zuigen?|De venturi-ejector|Het werkstuk|De eindstandsensor|De snelle hoofdstroom neemt lucht uit de zijpoort mee.
Wat veroorzaakt poreus karton bij een verder gelijke instelling?|Extra lekkage naar de nap|Een hoger vacuüm zonder groter luchtverbruik|Een betere afdichting dan glas|Via de poriën kan de buitenlucht blijven instromen.
Bij 40 kPa drukverschil en 25 cm² oppervlakte, wat is de theoretische kracht?|100 N|10 N|1000 N|40 000 Pa × 0,0025 m² is 100 N.
Verdubbel de napdiameter tijdens grijpen van glas. Hoe verandert de theoretische kracht bij hetzelfde drukverschil?|Vier keer zo groot|Twee keer zo groot|Half zo groot|De oppervlakte van de nap is evenredig met het kwadraat van de diameter.
Welke proef laat de invloed van lekkage zien?|Varieer de lekfactor bij gelijke nap en toevoer|Verdubbel napdiameter en druk tegelijk|Wissel tegelijkertijd voorwerp, nap en voeding|Houd overige grootheden constant zodat de verandering bij het lek hoort.
Waarom hanteert het model een lagere grens dan de theoretische houdkracht?|De nap kan lekken, vervormen en scheef belast worden|De absolute druk mag negatief worden|De zwaartekracht wordt altijd twee keer groter door een ejector|Werkelijke grijpkracht hangt af van contact en belasting. Een vaste factor is slechts een eenvoudig model.
Bij omgevingsdruk 101 kPa meet je 25 kPa absoluut in de nap. Wat is het drukverschil?|76 kPa|25 kPa|126 kPa|De buitenlucht is 76 kPa hoger dan de druk in de nap.
`,
`
Waar sluit je de bron aan op het richtingsventiel?|Poort 1|Poort 3|Poort 5|Poort 1 is de voedingspoort.
Welk onderdeel lees je af om de werkdruk te meten?|Drukmeter|Terugslagventiel|Eindstandsensor|De meter wordt op een drukpunt aangesloten.
Wat geeft het signaal van de eindstandsensor aan?|De cilinder heeft zijn eindstand bereikt|De leiding is automatisch drukloos|De voeding staat altijd maximaal|De sensor reageert op positie.
Hoe maak je een cilinder met twee kamers omkeerbaar?|Verbind beide kamers met de twee werkpoorten van 5/2|Verbind beide kamers blijvend met een tweede voedingsbron|Sluit alleen poort 5 op kamer A aan|Het ventiel geeft de ene kamer voeding en laat de andere naar uitlaat stromen.
Wat laat een directe lijn naar de uitlaat in de test zien?|Een kortsluiting van voeding naar omgeving|Een perfecte tegenstroomregeling|Een extra buffer voor de cilinder|De perslucht kan dan rechtstreeks wegstromen.
Hoe voeg je een meetpunt toe zonder de route naar het ventiel te onderbreken?|Verbind de drukmeter als zijtak op hetzelfde drukknooppunt|Vervang het ventiel door de drukmeter|Verbind de meter met beide uitlaten tegelijk|Een drukmeter hoeft geen doorgaande luchtstroom te voeren.
Wat kies je om de snelheid bij uitschuiven te verlagen via de stangkant?|Smoor de uitgaande lucht uit die kamer|Verbind kamer B blijvend met de bron|Ontkoppel kamer A van de voeding|Afvoer smoren geeft tegendruk en remt de beweging.
Meten bij de bron geeft 6 bar en na de regelaar 4 bar. Wat verklaart het verschil?|De regelaar verlaagt de druk vóór het verbruikspunt|Het ventiel verwisselt bar met liter|De eindstandsensor neemt druk op|De regelaar stelt de benedenstroomse druk lager in.
`,
`
Welke meting doe je om de luchttoevoer te beoordelen?|Meet toevoerdruk vóór het ventiel|Lees alleen de eindstandsensor af|Meet alleen de zuigerdiameter|De voeding kan al te weinig druk hebben voordat die bij het ventiel komt.
Welke waarneming past bij een sensorprobleem?|De cilinder is volledig uit en de sensor blijft uit|De cilinder beweegt sneller en de sensor meldt eindstand|De druk is laag aan de bron|Vergelijk de werkelijke stand met het elektrische signaal.
Wat kun je gebruiken om lekkage vast te stellen?|Een onverwacht hoge luchtvraag terwijl de druk laag blijft|Alleen de kleur van de leiding|Een langere ingestelde slag zonder meting|Een lek voert lucht af en kan de nuttige kamerdruk verlagen.
Voeding 6 bar, kamerdruk 0 bar, cilinder blijft in. Welke storing past het best?|Een geblokkeerd ventiel|Een defecte eindstandsensor|Een mechanische blokkade met volle kamerdruk|De voeding bereikt de cilinder niet, terwijl de bron wel druk levert.
Voeding 1,4 bar en kamerdruk 1,3 bar. Waar richt je je eerst op?|De toevoer|De eindstandsensor|Het mechanische eindpunt|De druk is al laag vóór het bedienventiel.
De cilinder bereikt pas na acht seconden zijn eindstand bij normale druk. Wat past?|De volumestroom is te sterk gesmoord|Hij is permanent mechanisch geblokkeerd|De sensor geeft altijd een defect signaal|Weinig volumestroom maakt een beweging traag terwijl genoeg kracht beschikbaar blijft.
De cilinder blijft halfweg bij 5,8 bar in de kamer en bijna nul debiet. Welke oorzaak past?|Mechanische blokkade|Groot lek in de toevoerleiding|Te weinig druk vóór het ventiel|Er bouwt druk op zonder aanhoudende luchtstroom. Dat past bij een vastgelopen aandrijving.
Welke tweede meting onderscheidt bij lage snelheid een lek van een smoring?|Meet luchtvraag naast de kamerdruk|Meet alleen de afmetingen van de stang|Maak de slang korter vóór elke test|Een lek vraagt vaak veel lucht, terwijl een sterke smoring de volumestroom juist beperkt.
`);
