export const vragen={
transportband:`
Wat zorgt dat de band beweegt?|De aangedreven rol|De fotocel|Het product zelf|De motor drijft een rol aan die de band via wrijving meeneemt.
Hoe merkt een fotocel dat er een doos is?|De doos onderbreekt de lichtbundel|De doos verhoogt de ingestelde aanvoer|De doos draait de aandrijfrol|De ontvanger merkt dat het licht geblokkeerd wordt.
Wat zie je als de aanvoer langdurig groter is dan de doorvoer?|Een groeiende wachtrij|Een lager aantal aangeboden producten|Steeds meer ruimte tussen alle wachtenden|Producten die niet op de band kunnen wachten op een plek.
Een band loopt 1 m/s met 0,5 m hartafstand. Hoeveel stuks per minuut maximaal?|#120|stuks per minuut|0.1|Er passen 2 stuks per seconde door een vast punt.
Wat gebeurt met de ritduur op een band van 4 m bij 0,5 m/s?|De rit duurt 8 s|De rit duurt 2 s|De rit duurt 4,5 s|Tijd is afstand gedeeld door snelheid.
Waarom levert sneller draaien soms geen grotere invoer op?|De aanvoergrens blijft gelijk|De band wordt vanzelf langer|De fotocel verkort de producten|De kleinste grens bepaalt de effectieve invoer.
Waarvoor is grotere hartafstand bij een sensor nuttig?|De sensor kan twee opeenvolgende producten onderscheiden|De motor wordt altijd zuiniger|De bandcapaciteit stijgt bij gelijk tempo|Een vrije strook geeft de sensor tijd om weer vrij te melden.
Hoe onderscheid je langzaam vervoer van lage productie?|Meet ritduur én uitvoer per minuut|Meet alleen bandlengte|Tel alleen de fotocellen|Een lange rit kan samengaan met veel producten tegelijk op de band.
`,
sorteermachine:`
Welk onderdeel stuurt het product fysiek naar een zijbaan?|Actuator|Kleurlezer|Teller|De actuator zet het stuursignaal om in beweging.
Welke sensor past bij sorteren op massa?|Weegcel|Kleurlezer|Snelheidsregelaar|Een weegcel meet de belasting door het product.
Kies kleur en oranje. Wat gaat naar de zijbaan?|Oranje producten|Alle zware producten|Alle kleine producten|Alleen de gekozen meetwaarde activeert deze regel.
Waarom moet je het product na de meting blijven volgen?|De actuator moet het juiste product op het juiste moment raken|De regel moet van kleur veranderen|De meting moet elke millimeter worden herhaald|Tussen meetpunt en afbuigpunt verstrijkt tijd.
De afstand van sensor tot actuator is 1,2 m bij 0,6 m/s. Wat is de vervoerstijd?|#2|seconden|0.05|Deel de afstand door de bandsnelheid.
Wat verandert bij dezelfde producten als je op massa in plaats van materiaal sorteert?|De indeling in groepen kan veranderen|De productmassa wordt lager|De gevoeligheid van de kleurlezer bepaalt beide|Een zwaar product hoeft niet van metaal te zijn.
Wat verwacht je van een vertraagde uitstoter bij een constante hoge bandsnelheid?|De uitstoter raakt mogelijk het volgende product|De meting wordt automatisch nauwkeuriger|Er is altijd minder sorteerfout|Een vaste vertraging hoort bij de afstand en de bandsnelheid.
Welke meting geeft inzicht in de kwaliteit van de sorteerregel?|Vergelijk beide uitvoergroepen met de gewenste indeling|Tel alleen alle producten samen|Meet alleen de spanning van de motor|Een gelijk totaalaantal kan nog veel verkeerd gesorteerde producten verbergen.
`,
'pick-and-place':`
Welk onderdeel maakt rechtstreeks contact met het opgepakte product?|Grijper|Onderstel|Draaitafel|De grijper houdt een doos vast met zuiging of mechanische steun.
Welke grijper past vaak bij een glad en luchtdicht oppervlak?|Vacuümgrijper|Fotocel|Walsrol|Een zuignap kan op een dicht oppervlak onderdruk houden.
Wanneer mag de robot loslaten?|Bij de afzetpositie|Direct na het oppakken|Tijdens de horizontale beweging|Loslaten na neerzetten voorkomt vallen of verschuiven.
Welke volgorde voorkomt dat de doos over de band sleept?|Grijpen, heffen, verplaatsen, zakken, loslaten|Grijpen, verplaatsen, heffen, loslaten|Heffen, loslaten, grijpen, zakken|Hef eerst vrij van de steun voordat je horizontaal verplaatst.
Een robot doet 6 s over een cyclus. Wat is de theoretische uitvoer?|#10|stuks per minuut|0.1|Deel 60 s door 6 s per stuk.
Wat verandert als je rechts naar links kiest?|Aanvoer- en afzetkant wisselen|De arm maakt elk product zwaarder|De cyclustijd verdubbelt altijd|Dezelfde bewegingsfasen worden gespiegeld.
Waarom kan werkelijk 10 stuks per minuut te hoog zijn?|Wachten op aanvoer of een afzetplek verlengt de cyclus|Een motor kan nooit 6 s bewegen|De route heeft altijd exact nul wachttijd|Theoretische capaciteit telt alleen de herhaalde standaardcyclus.
Wanneer kan een krachtbegrensde klem zinvol zijn?|Bij een poreus deel met sterke grijpranden|Bij elk product zonder randen|Wanneer het product helemaal niet aangeraakt mag worden|Een poreus oppervlak kan lekken onder vacuüm, waar een klem nog grip kan geven.
`,
verpakkingslijn:`
Welk station bepaalt hoeveel inhoud een verpakking krijgt?|Doseerstation|Etiketteerstation|Afvoerstation|Doseren betekent een afgemeten hoeveelheid toevoegen.
Welke stap brengt productinformatie op de verpakking aan?|Etiketteren|Sluiten|Doseren|Een etiket draagt bijvoorbeeld een naam of barcode.
Wat volgt in de demo op sluiten?|Etiketteren|Opnieuw vullen|Productbron|De gesloten verpakking gaat naar het etiketstation.
Waarom zet je controle na het etiketstation?|Dan kun je het aangebrachte etiket controleren|Dan hoeft de verpakking niet gesloten te worden|Dan verandert kwaliteit in inspuitdruk|Een eindcontrole ziet het reeds uitgevoerde werk.
Waar hoopt zich werk op bij stilstand van het etiketteerstation?|Bij de aanvoerzijde vóór dat station|Alleen bij de uitvoer|Pas na alle goede producten|Zonder afvoer kunnen achterliggende plaatsen hun producten niet doorgeven.
Een station verwerkt elke 2,5 s één verpakking. Wat is maximaal mogelijk?|#24|stuks per minuut|0.1|Deel 60 door 2,5.
Waarom kan de laatste machine bij een vroege storing wachten?|Er komen tijdelijk geen verpakkingen meer bij haar aan|Haar capaciteit is door de storing permanent verdubbeld|Zij is altijd het mechanische knelpunt|Een verstoring kan stroomafwaarts leiden tot gebrek aan aanvoer.
Hoe vergelijk je twee storingsscenario's eerlijk?|Houd meetduur, aanvoer en de overige instellingen gelijk|Begin elke proef met willekeurig meer voorraad|Vergelijk uitsluitend verschillende meetduren zonder normaliseren|Dan kun je het effect van de gekozen storing isoleren.
`,
assemblagelijn:`
Welke activiteit stelt onderdelen samen?|Montage|Afvoer|Bufferen|Montage voegt losse onderdelen samen tot een product.
Wat bewaart een buffer?|Wachtende tussenproducten|Alleen afgekeurde eindproducten|Ongebruikte snijkanten|Een buffer houdt tijdelijk producten tussen twee stappen.
Wat doen twee parallelle montagestations?|Dezelfde stap aan verschillende producten uitvoeren|Samen om de beurt één verplichte handeling uitvoeren|Alleen de uitvoer tellen|De twee stations kunnen tegelijkertijd verschillende producten verwerken.
Wat zie je bij een volle buffer als montage na de buffer te langzaam blijft?|Het voorafgaande station kan blokkeren|De buffercapaciteit groeit vanzelf|Het eindstation krijgt altijd meer producten|Een station kan geen product afgeven zonder vrije plek.
Twee parallelle stations doen elk 6 s per product. Wat is samen theoretisch mogelijk?|#20|stuks per minuut|0.1|Elk station levert maximaal 60/6 per minuut.
Waarom kan extra bufferplaats de doorlooptijd verhogen?|Producten krijgen ruimte om langer in de lijn te wachten|Montage wordt automatisch sneller|Elk product bezoekt minder stations|Extra tussenvoorraad kan wachttijd verplaatsen van vóór de lijn naar in de lijn.
Wat betekent het als inspectie afkeur vindt?|Het aantal goede producten is lager dan het totale aantal gecontroleerde producten|De montage heeft niets uitgevoerd|De geplande tijd daalt automatisch|Een afgekeurd product telt wel bij controle maar niet bij goede uitvoer.
Wanneer helpt een tweede parallel station nauwelijks?|Als de bron of controle de aanvoer al begrenst|Als beide stations dezelfde taak hebben|Als geen station stilstaat|De totale productie kan nooit boven de beperkendste stap uitkomen.
`,
lijnbouwer:`
Welk onderdeel maakt nieuwe modelproducten?|Productbron|Buffer|Kwaliteitscontrole|De bron introduceert producten met een instelbaar interval.
Wat kies je om onderdelen aan elkaar te koppelen?|Een uitgang en een volgende ingang|Een keuringsuitslag en een kleur|Twee losse afstanden|Een verbinding legt de route van een product tussen twee onderdelen vast.
Welk onderdeel kan naar twee richtingen sturen?|Sorteerder|Productbron|Verpakkingsstation|De sorteerregel bepaalt welke verbinding een product volgt.
Wat moet er minimaal aan het einde van een route zitten?|Een productuitvoer|Nog een bron|Een teruglus naar de bron|Uitvoer geeft afgewerkte producten een bestemming.
Hoe maak je een wachtrij zichtbaar tussen twee bewerkingsstappen?|Plaats een buffer voor een langzamer station|Versnel elk station tot dezelfde tijd|Verwijder de verbinding tussen alle stations|Meer aanvoer dan verwerking vult de buffer.
Bron elke 2 s, verwerking elke 5 s. Welke stap begrenst de lijn?|Verwerking|Bron|Uitvoer zonder cyclustijd|Verwerking kan maximaal 12/min verwerken, terwijl de bron 30/min aanbiedt.
Waarom kan een product een station niet onmiddellijk verlaten als het klaar is?|De volgende plek kan bezet zijn|Elke stationstijd wordt bij vertrek verdubbeld|De simulator verwijdert elk wachtend product|Het model geeft een product pas door als de bestemming plek heeft.
Welke proef laat het verschil tussen buffer en capaciteit zien?|Wijzig alleen buffergrootte en vergelijk uitvoer en voorraad|Wijzig bron, snelheid en buffer tegelijk|Tel alleen de beschikbare componenten|Zo zie je wat extra wachtruimte doet bij gelijk blijvende bewerkingstijden.
`,
knelpunten:`
Wat is een bottleneck?|De stap die de totale productie begrenst|Het grootste product in de fabriek|De snelste machine in de rij|Een bottleneck beperkt hoeveel er per tijdseenheid door het hele systeem kan.
Waar zie je vaak een groeiende wachtrij?|Vóór een trage stap|Vóór een altijd lege uitvoer|Achter een bron zonder producten|Producten bereiken de trage stap sneller dan ze verwerkt worden.
Welke meetwaarde telt alleen bruikbare producten?|Goede uitvoer|Bewerkingsvermogen|Totale wachtrij|Afkeur telt apart en zit niet in goede uitvoer.
Wat gebeurt vaak als alleen een snelle voorganger wordt versneld?|De voorraad kan toenemen terwijl de goede uitvoer bijna gelijk blijft|De beperkende machine verdubbelt meteen in capaciteit|De wachtrij verdwijnt zeker|De beperkende stap kan nog steeds niet meer producten doorgeven.
Station A duurt 2 s, B duurt 5 s. Wat is de theoretische limiet zonder overige begrenzingen?|12 st./min|30 st./min|42 st./min|B is het traagste station en haalt 60/5 stuks per minuut.
Waarom vergelijk je bezetting en stilstand afzonderlijk?|Een station kan ook leeg zijn door gebrek aan aanvoer|Een station dat leeg is ligt altijd technisch stil|Bezetting meet alleen afkeur|Een gebrek aan werk is iets anders dan ongeplande stilstand.
Waarom kan na verbetering een ander knelpunt ontstaan?|De volgorde van de capaciteiten verandert|De bron maakt altijd precies de helft van de gewenste producten|Afkeur en productie hebben dezelfde eenheid als tijd|Zodra een stap sneller is dan een andere stap kan die andere stap de grens worden.
Welke proef helpt onderscheiden tussen aanvoergebrek en een traag station?|Verhoog de aanvoer bij gelijke bewerkingstijden en meet de uitvoer|Vervang alle machines tegelijk|Meet alleen een eindvoorraad zonder tijd|Stijgt de uitvoer eerst en bereikt zij daarna een grens, dan zie je waar de aanvoer niet meer bepalend is.
`,
oee:`
Welke factor daalt door ongeplande machinestilstand?|Beschikbaarheid|Kwaliteit|Ideale snelheid|Beschikbaarheid is bedrijfstijd gedeeld door geplande tijd.
Welke factor daalt door meer afkeur bij dezelfde totale aantallen?|Kwaliteit|Geplande tijd|Beschikbaarheid|Kwaliteit is het aandeel goede producten.
Wat laat een controlekaart zien?|Meetwaarden in tijdsvolgorde met controlegrenzen|Alleen de ideale productiesnelheid|Een tekening van een machinevoet|Je kijkt zowel naar individuele punten als naar patronen over tijd.
Bij 100 min gepland en 20 min stilstand, wat is beschikbaarheid?|80%|20%|120%|Er blijft 80 min bedrijfstijd over van 100 min gepland.
Bereken de OEE bij 80% beschikbaarheid, 90% prestatie en 95% kwaliteit.|#68.4|procent|0.1|Vermenigvuldig 0,80 × 0,90 × 0,95.
Wat betekent prestatieverlies bij een machine die blijft draaien?|Het werkelijke tempo ligt onder het ideale tempo|De geplande tijd telt niet meer mee|Elk product is afgekeurd|Bedrijfstijd kan minder productie leveren door lagere snelheid.
Waarom is een controlegrens iets anders dan een tolerantielimiet?|De ene komt uit procesgedrag, de andere uit de producteis|Beide zijn altijd gelijk aan de gemiddelde maat|Toleranties veranderen elke seconde met de machine|Een stabiel proces kan nog steeds buiten een productspecificatie produceren.
Wat kan een lang stijgend patroon betekenen, ook als alle punten binnen de grenzen vallen?|Een geleidelijke procesverschuiving|Bewijs dat de maat exact constant is|Een onmiddellijke verdubbeling van de productie|Trends kunnen veranderen door bijvoorbeeld gereedschapsslijtage of temperatuur.
`
};
