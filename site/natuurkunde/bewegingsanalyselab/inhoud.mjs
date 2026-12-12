export const modules = [
  {
    id:'lopen',name:'Hardlooptechniek',
    intro:'Meet één pascyclus van het voorste been. Stel paslengte en pasfrequentie in en bekijk hoe de gewrichten bewegen.',
    help:'Een pas is de afstand van de ene voetplaatsing tot de volgende voetplaatsing van de andere voet. Een cyclus van hetzelfde been telt twee passen.',
    task:'Bewaar een referentie. Verhoog alleen de pasfrequentie. Vergelijk de gemiddelde snelheid en het moment waarop de knie van het kijkbeen het verst buigt.',
    steps:[
      ['Bekijk het eerste contact','Bij het begin van de steunfase raakt de voet de grond. De positie van knie en heup verandert als het lichaam over de voet beweegt.',0],
      ['Volg de steunfase','In de eerste helft vangt het been op. In de tweede helft eindigt de steun met afzet van de voet.',.28],
      ['Volg de zwaaifase','Na de afzet verlaat de voet de grond. De knie buigt en de voet gaat naar voren voor het volgende contact.',.65],
      ['Koppel bouw en tempo','Snelheid = paslengte × passen per seconde. De pascyclus van één been duurt twee passen.',.92]],
    questions:[
      ['Welke eenheid hoort bij pasfrequentie?', 'Passen per minuut', 'Meter per pas', 'Seconden per meter', 'Frequentie telt gebeurtenissen per tijdseenheid.', 'Een frequentie geeft hier aan hoeveel passen je in één minuut zet.'],
      ['Wat gebeurt tijdens de zwaaifase?', 'De voet van het gevolgde been is los van de grond', 'Die voet blijft de hele fase op dezelfde plek op de grond', 'Het been staat stil', 'Volg één voet vanaf het afzetmoment.', 'Na de afzet beweegt de voet naar het volgende contact.'],
      ['Wat is de snelheid bij 1,2 m per pas en 150 passen per minuut?', '3,0 m/s', '1,8 m/s', '180 m/s', '150 per minuut is 2,5 per seconde.', '1,2 × (150 ÷ 60) = 3,0 m/s.'],
      ['Hoeveel passen telt één cyclus van hetzelfde been?', 'Twee', 'Eén', 'Vier', 'Na de eerste plaatsing landt eerst de andere voet.', 'Een cyclus loopt van grondcontact tot het volgende grondcontact van dezelfde voet.'],
      ['Wat betekent een kleinere binnenhoek in de knie?', 'Meer buiging', 'Meer strekking', 'Een grotere pasfrequentie per definitie', 'Een gestrekt been zit dicht bij 180°.', 'Hoe verder het been buigt, hoe kleiner de getoonde binnenhoek.'],
      ['Wat gebeurt met de snelheid bij gelijke paslengte en meer passen per seconde?', 'De snelheid stijgt', 'De snelheid daalt', 'De snelheid blijft altijd gelijk', 'Gebruik lengte × frequentie.', 'Per seconde komt er meer afgelegde afstand bij.']]
  },
  {
    id:'springen',name:'Springen',
    intro:'Volg afzet, zweeffase en landing. Vergelijk de zwaartekracht met de verticale grondreactiekracht.',
    help:'De verticale grondreactiekracht is de opwaartse kracht van de vloer op de springer. De pijlen tonen de richting. De meetwaarden geven de grootte.',
    task:'Vergelijk twee landingen met dezelfde spronghoogte en massa. Verander alleen de tijd waarin het lichaam tot stilstand komt. Lees de grondreactie tijdens de landing en verklaar het verschil.',
    steps:[
      ['Zet af tegen de vloer','De vloer duwt sterker omhoog dan de zwaartekracht omlaag trekt. De snelheid van het zwaartepunt loopt op.',.09],
      ['Volg het zwaartepunt in de lucht','Tijdens de zweeffase is er geen grondreactie. Het zwaartepunt beweegt omhoog, vertraagt en keert om.',.41],
      ['Rem bij de landing','Bij contact moet de neerwaartse snelheid afnemen. De verticale grondreactie wordt in dit lesmodel tijdelijk groter dan het gewicht.',.81],
      ['Vergelijk kracht en tijd','Bij dezelfde landingssnelheid geeft langer afremmen een kleinere gemiddelde grondreactie. In werkelijkheid wisselt de kracht tijdens contact.',.86]],
    questions:[
      ['Welke kracht ontbreekt in de zweeffase?', 'Grondreactiekracht', 'Zwaartekracht', 'De resulterende verticale kracht', 'Is er contact met de vloer?', 'Zonder contact oefent de vloer geen kracht op de springer uit.'],
      ['Wat doet de verticale snelheid op het hoogste punt?', 'Ze is even nul', 'Ze is daar maximaal omhoog', 'Ze is daar maximaal omlaag', 'De springer keert precies op dat punt om.', 'De snelheid is nul, terwijl de zwaartekracht blijft werken.'],
      ['Welke kant op werkt zwaartekracht?', 'Naar beneden', 'Altijd in de bewegingsrichting', 'Omhoog tijdens de afzet', 'Denk aan de richting naar het aardoppervlak.', 'Zwaartekracht wijst tijdens de hele sprong omlaag.'],
      ['Wat maakt dezelfde landing minder abrupt in het model?', 'Dezelfde snelheidsverandering over meer tijd', 'Een kortere afremtijd', 'Een hogere massa bij gelijke tijd', 'Denk aan versnelling als snelheidsverschil per seconde.', 'Meer tijd geeft bij dezelfde snelheidsverandering minder versnelling en dus minder netto kracht.'],
      ['Wat betekent een grondreactie groter dan het gewicht?', 'De netto verticale kracht is omhoog', 'De netto verticale kracht is nul', 'De grondreactie is omlaag gericht', 'Trek de neerwaartse kracht af van de opwaartse.', 'Een opwaartse nettokracht kan een neerwaartse beweging afremmen.'],
      ['Wat verandert als een sporter hoger komt bij gelijke afzethoogte?', 'Het zwaartepunt heeft een grotere opwaartse afzetsnelheid', 'De zwaartekracht verdwijnt even', 'De zweeftijd wordt altijd korter', 'Vergelijk de snelheid die nodig is om verder omhoog te komen.', 'Er is meer verticale afzetsnelheid nodig voor een grotere stijging.']]
  },
  {
    id:'werpen',name:'Werpen',
    intro:'Volg het werpgebaar en daarna de baan van de bal. Onderzoek afwerphoek, snelheid en luchtweerstand.',
    help:'De afwerphoek meet je tussen de beginsnelheid van de bal en de horizontaal. De werphouding is schematisch. De ingevulde hoek bepaalt de baan.',
    task:'Zet de luchtweerstand op nul. Vergelijk 30°, 45° en 60° bij dezelfde snelheid. Voeg daarna luchtweerstand toe. Noteer de horizontale afstand vanaf de hand tot de landing.',
    steps:[
      ['Bouw het werpgebaar op','De sporter brengt de werparm naar achteren. Bij de afworp bepaalt de snelheid van de bal de eerste richting van zijn baan.',.10],
      ['Ontbind de snelheid','Een grotere hoek geeft bij dezelfde snelheid een grotere verticale component en een kleinere horizontale component.',.29],
      ['Volg de baan','Zwaartekracht maakt de snelheid steeds meer naar beneden gericht. In het model remt luchtweerstand steeds tegengesteld aan de snelheid.',.65],
      ['Vergelijk het bereik','Loslaathoogte en luchtweerstand verschuiven de beste hoek voor afstand. Test de uitkomst met meerdere hoeken.',.98]],
    questions:[
      ['Tussen welke richtingen ligt de afwerphoek?', 'Beginsnelheid en horizontaal', 'Zwaartekracht en verticaal', 'Onderarm en schouder', 'Kijk naar de pijl die de bal bij loslaten volgt.', 'De hoek beschrijft de startrichting van de snelheid.'],
      ['Wat gebeurt met de verticale beginsnelheid bij een grotere hoek en gelijke snelheid?', 'Ze wordt groter', 'Ze wordt kleiner', 'Ze blijft altijd nul', 'Een steilere pijl wijst sterker omhoog.', 'De verticale component is v × sin(hoek).'],
      ['Welke kracht kromt de baan zonder luchtweerstand?', 'Zwaartekracht', 'De handkracht na loslaten', 'De grondreactie tijdens de vlucht', 'De bal heeft na loslaten geen contact meer met de hand.', 'Zwaartekracht versnelt de bal naar beneden.'],
      ['Welke kant wijst luchtweerstand bij stijgen naar rechts?', 'Naar links en omlaag', 'Naar rechts en omhoog', 'Recht naar rechts', 'Weerstand werkt tegengesteld aan de snelheid.', 'De bal beweegt naar rechts en omhoog, dus de weerstand heeft twee tegengestelde componenten.'],
      ['Welke instelling houd je gelijk om alleen de hoek te testen?', 'Snelheid en luchtweerstand', 'De hoek zelf', 'Alleen de kleur van de bal', 'Verander één variabele tegelijk.', 'Dan kun je het verschil in de baan aan de hoek toeschrijven.'],
      ['Wanneer is 45° het theoretische afstandsmaximum?', 'Bij gelijke start- en landingshoogte zonder luchtweerstand', 'Bij elke worp met luchtweerstand', 'Bij iedere loslaathoogte', 'Denk aan de voorwaarden van de ideale baan.', 'Loslaathoogte en weerstand kunnen de hoek voor het grootste bereik veranderen.']]
  },
  {
    id:'kracht',name:'Krachttraining',
    intro:'Vergelijk squat, deadlift en uitvalpas. Meet binnenhoeken en de momentarm van een fictieve last.',
    help:'De momentarm is de kortste afstand van een gewricht tot de werklijn van de kracht. Alleen het externe moment van de getoonde last telt mee.',
    task:'Vergelijk squat en deadlift bij dezelfde last. Zet beide stil in de diepste stand. Meet welke beweging de grootste externe momentarm rond de heup heeft. Herhaal met een andere diepte.',
    steps:[
      ['Lees de gewrichtshoek','De binnenhoek in een rechte knie is ongeveer 180°. Buigen verkleint die hoek.',0],
      ['Teken de werklijn','Zwaartekracht op de last gaat omlaag. De gestippelde lijn loopt in de richting van die kracht.',.26],
      ['Meet de momentarm','Meet loodrecht op de werklijn van de last. Omdat de werklijn verticaal loopt, is deze afstand horizontaal.',.5],
      ['Bereken het externe moment','Moment = kracht × momentarm. Dezelfde last kan bij een andere houding een ander extern moment rond heup of knie geven.',.76]],
    questions:[
      ['Wat is een momentarm?', 'De loodrechte afstand tot de werklijn', 'De hele lengte van het been', 'De grootste afstand tot de vloer', 'Zoek de kortste afstand van gewricht tot lijn.', 'De momentarm bepaalt samen met de kracht hoe groot het moment is.'],
      ['Wat is de eenheid van moment?', 'Nm', 'N/m', 'kg/m', 'Vermenigvuldig newton met meter.', 'Een kracht maal een lengte krijgt de eenheid newtonmeter.'],
      ['Wat gebeurt bij dezelfde kracht en dubbele momentarm?', 'Het moment verdubbelt', 'Het moment halveert', 'Het moment wordt nul', 'M = F × r.', 'Bij dezelfde kracht is het moment recht evenredig met de arm.'],
      ['Wat lees je bij een gestrekte knie ongeveer af?', '180°', '90°', '0°', 'De segmenten wijzen vanaf de knie in tegengestelde richtingen.', 'Een gestrekt been maakt een vrijwel rechte lijn.'],
      ['Waarom staat de momentarm van de last hier horizontaal?', 'De werklijn van de zwaartekracht is verticaal', 'De last weegt niets', 'De camera kijkt van boven', 'Een loodrechte afstand maakt 90° met de lijn.', 'Horizontaal staat loodrecht op verticaal.'],
      ['Welke bijdrage blijft buiten deze momentberekening?', 'De kracht van de spieren', 'Het gewicht van de externe last', 'De horizontale afstand tot de werklijn', 'Het lesmodel rekent alleen de last.', 'Voor een netto gewrichtsmoment zijn meer krachten en beweging nodig.']]
  },
  {
    id:'balans',name:'Balans en stabiliteit',
    intro:'Onderzoek hoe lichaamspositie en voetplaatsing de relatie tussen zwaartepunt en steunvlak veranderen.',
    help:'Het steunvlak is het gebied tussen en onder de steunpunten. In dit zijaanzicht zie je alleen de voor-achtergrenzen.',
    task:'Zoek bij twee voetstanden de grens waarbij de projectie buiten de steunrand komt. Verander daarna de armpositie bij dezelfde lichaamsverplaatsing en vergelijk de marge.',
    steps:[
      ['Bekijk de steunpunten','Met twee voeten op de grond vormt de ruimte onder en tussen de voeten het steunvlak. Je ziet een zijaanzicht.',0],
      ['Volg het zwaartepunt','Het zwaartepunt is het gemiddelde aangrijpingspunt van het gewicht. De stippellijn toont de verticale projectie.',.36],
      ['Verplaats de projectie','Als de projectie naar een rand beweegt, neemt de statische marge tot die rand af.',.74],
      ['Vergelijk de grens','Buiten het steunvlak heb je een aanpassing nodig, zoals een stap, om in een statisch evenwicht te komen.',1]],
    questions:[
      ['Welk deel van het steunvlak zie je hier?', 'De voor-achtergrenzen', 'Het volledige oppervlak van boven', 'Alleen de vloerhoogte', 'Het model toont een zijaanzicht.', 'Voor links-rechtsgrenzen zou je ook een boven- of vooraanzicht gebruiken.'],
      ['Wat is de projectie van het zwaartepunt?', 'De plek recht onder het zwaartepunt op de vloer', 'Een punt altijd tussen de schouders', 'Het hoogste punt van het lichaam', 'Trek een verticale lijn omlaag.', 'De projectie laat zien waar die lijn de vloer raakt.'],
      ['Wat helpt statische stabiliteit in het model?', 'Projectie met marge binnen het steunvlak', 'Projectie ver voorbij de steunrand', 'Alleen een hogere snelheid', 'Kijk naar de afstand tot de dichtstbijzijnde rand.', 'Meer marge geeft ruimte voor een kleine verandering in houding.'],
      ['Hoe kan een stap helpen bij balansverlies?', 'Het steunvlak komt op een nieuwe plek', 'Het gewicht wordt nul', 'De vloer verdwijnt', 'Wat verandert als je de voet elders neerzet?', 'Een nieuw steunpunt kan weer onder de projectie komen.'],
      ['Wat doet iets naar voren leunen vaak met de projectie?', 'De projectie schuift naar voren', 'De projectie stijgt door de vloer', 'De steunrand beweegt vanzelf mee', 'Kijk naar hoe de massa van de romp verplaatst.', 'De lichaamspositie verschuift het gewogen gemiddelde van de segmenten.'],
      ['Waarom kun je met dit model geen dynamische landing beoordelen?', 'Het gebruikt een statische projectie in één vlak', 'Het model heeft twee voeten', 'De vloer heeft vaste afmetingen', 'Bij landen tellen snelheid en remkrachten mee.', 'Dynamische balans vraagt ook informatie over beweging en grondreacties.']]
  },
  {
    id:'practicum',name:'Virtueel practicum',
    intro:'Vergelijk afgelegde weg en snelheid in drie bewegingsproeven. Iedere proef heeft een eigen tijdnul.',
    help:'Afstand is hier afgelegde weg langs het traject. Bij de sprong telt de weg omhoog én omlaag. Tijd nul is de start van het lopen, het loslaten van de bal of het begin van de zweeffase.',
    task:'Kies eerst Hardlopen en Springen. Zoek op beide grafieken het hoogste punt van de sprong. Leg uit waarom snelheid even nul wordt terwijl de afstand steeds groter wordt. Herhaal met de balworp.',
    steps:[
      ['Lees dezelfde tijd','De verticale lijn wijst bij beide proeven hetzelfde tijdstip na het begin aan. De lijnen lopen tot het einde van hun eigen meting.','afstand',0],
      ['Lees de helling','De stijging van de afstandsgrafiek per seconde geeft snelheid. Bij lopen is die stijging constant.','afstand',.35],
      ['Bekijk de omkeer','Op het hoogste punt van de sprong raakt de snelheid kort nul. De afgelegde weg telt na de omkeer verder omhoog op.','snelheid',.16],
      ['Vergelijk bewegingen','Een bal heeft boven in zijn baan vaak nog horizontale snelheid. Een verticale sprong heeft die component in dit model niet.','snelheid',.36]],
    questions:[
      ['Wat geeft de helling van een afgelegde weg-tijdgrafiek?', 'Snelheid langs het traject', 'Massa', 'Hoogte boven de vloer', 'De helling heeft eenheid meter per seconde.', 'Afgelegde weg per tijdseenheid is snelheid.'],
      ['Wat gebeurt met afgelegde weg tijdens het dalen van de sprong?', 'De afgelegde weg loopt verder op', 'De afgelegde weg daalt', 'De afgelegde weg gaat terug naar nul', 'Tel ieder stukje beweging mee.', 'Hoogte daalt, maar de afstand langs het traject groeit.'],
      ['Welke proef levert een rechte, stijgende afstandsgrafiek?', 'Lopen met constante snelheid', 'Een verticale sprong', 'Een worp met luchtweerstand', 'Een rechte lijn heeft een constante helling.', 'Bij gelijke snelheid komt per seconde dezelfde afstand bij.'],
      ['Wat is de snelheid bovenaan een verticale sprong?', '0 m/s', '9,81 m/s', 'De afzetsnelheid omhoog', 'De richting verandert op het hoogste punt.', 'De grootte van de snelheid is daar even nul.'],
      ['Waarom kan de bal bovenaan zijn baan nog snelheid hebben?', 'Er is nog een horizontale snelheidscomponent', 'De versnelling is dan nul', 'De bal raakt daar de grond', 'Een schuine worp heeft twee componenten.', 'De verticale snelheid is even nul, maar horizontaal beweegt de bal door.'],
      ['Waarom stopt de spronglijn eerder dan de looplijn?', 'De meting omvat alleen de zweeffase', 'Er is aan het eind geen afgelegde weg meer', 'De afstand wordt gemeten in minuten', 'Controleer begin en einde van de meting.', 'De zweeffase stopt bij landing. De loopmeting duurt drie seconden.']]
  }
];
