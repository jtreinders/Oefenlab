// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Vakuitleg voor de vaardigheden van Verbanden (tabellen, grafieken, statistiek en kans).
// Sleutel = runtime-ID uit skills.js. Zie LEESMIJ-onderdelen.md voor de velden.
export default {
 'rk.b.001': {
  titel: 'Een waarde uit een tabel lezen',
  voorkennis: 'Een tabel heeft rijen (horizontaal) en kolommen (verticaal). Bovenaan staat in de kop wat er in de kolom staat.',
  uitleg: 'Zoek eerst de juiste rij, bijvoorbeeld het tijdstip. Zoek daarna de juiste kolom. Waar ze elkaar kruisen, staat de waarde. De eenheid staat meestal in de kop van de kolom.',
  voorbeeld: 'In een weertabel staat de kolom "temperatuur (°C)". Wat is de temperatuur om 09:35?',
  stappen: [
   'Zoek de rij van 09:35.',
   'Ga in die rij naar de kolom temperatuur.',
   'Waar ze elkaar kruisen, staat 14. De eenheid staat in de kop: 14 °C.'
  ],
  valkuil: 'Lees niet in de rij erboven of eronder. Leg zo nodig een liniaal onder de rij.',
  oefenen: 'Je leest een waarde af met eenheid, of je zoekt terug bij welk tijdstip een waarde hoort.',
  toepassen: 'In een treintabel zoek je je station (rij) en de trein die je wilt (kolom).',
  herhalen: 'Zoek morgen een tabel in de krant of op een site en lees er drie waarden uit af.'
 },
 'rk.b.002': {
  titel: 'Tabelgegevens vergelijken',
  voorkennis: 'Het verschil tussen twee getallen is groot − klein.',
  uitleg: 'Lees eerst beide waarden af. Voor het verschil trek je de kleinste van de grootste af. Voor het grootste of kleinste aantal loop je alle waarden langs en onthoud je steeds de grootste of kleinste.',
  voorbeeld: 'Op dinsdag zijn er 128 bezoekers en op vrijdag 213. Hoe groot is het verschil?',
  stappen: [
   'Lees af: dinsdag 128, vrijdag 213.',
   'Leg ze naast elkaar. Verschil is groot − klein: 213 − 128.',
   'Vul aan. Van 128 naar 200 is 72, van 200 naar 213 is 13. Het verschil is 85 bezoekers.'
  ],
  valkuil: 'Geef bij het grootste of kleinste aantal zowel de dag als het aantal. En sla geen rij over.',
  oefenen: 'Je berekent het verschil tussen twee dagen, of je zoekt de dag met het grootste of kleinste aantal.',
  toepassen: 'Bij temperaturen van een week zoek je de warmste dag en hoeveel warmer die was dan de koudste.',
  herhalen: 'Noteer morgen een week lang hoeveel minuten je leest. Zoek het maximum en het minimum.'
 },
 'rk.b.003': {
  titel: 'Gegevens ordenen en tabelleren',
  voorkennis: 'Met turven zet je een streepje per antwoord. Het vijfde streepje gaat schuin door de eerste vier.',
  uitleg: 'Maak per antwoord een categorie. Loop de antwoorden één voor één langs en zet een turfstreepje bij de goede categorie. Tel per categorie. Tel daarna alle aantallen op. Het totaal moet gelijk zijn aan het aantal antwoorden.',
  voorbeeld: 'Vijf leerlingen kiezen fruit: appel, peer, appel, banaan, peer. Maak de tabel.',
  stappen: [
   'Welke antwoorden zijn er? Appel, banaan en peer. Maak voor elk een rij.',
   'Loop de antwoorden één voor één langs. Zet bij elk antwoord één streepje in de goede rij.',
   'Tel per rij: appel 2, banaan 1, peer 2. Samen 5. Dat zijn alle vijf antwoorden.'
  ],
  valkuil: 'Controleer altijd het totaal. Komt het niet uit, dan heb je een antwoord overgeslagen of dubbel geteld.',
  oefenen: 'Je vult een tabel in met turven, aantallen en een totaal, of je verbetert een tabel met fouten. Op hogere niveaus zet je de categorieën op alfabet.',
  toepassen: 'Bij een klassenpeiling over het schoolreisje maak je zo snel een overzicht.',
  herhalen: 'Turf morgen de kleuren van de auto\'s die je ziet op weg naar school.'
 },
 'c.fill': {
  titel: 'Tabel aanvullen met een regel',
  voorkennis: 'Bij een gelijke stap in x verandert y steeds met hetzelfde getal.',
  uitleg: 'Zoek hoeveel y verandert bij één stap in x. Doe dat bij twee waarden naast elkaar. Gebruik dezelfde verandering voor de lege plek. De verandering kan ook negatief zijn.',
  voorbeeld: 'x: 1, 2, 3, 4. y: 2, −3, −8, ?. Welke waarde ontbreekt?',
  stappen: [
   'Van 2 naar −3 is − 5. Van −3 naar −8 is ook − 5.',
   'De stap is steeds − 5.',
   'Doe dezelfde stap nog een keer: −8 − 5 = −13.'
  ],
  valkuil: 'Kijk of de stap omhoog of omlaag gaat. Bij een dalende rij trek je af.',
  oefenen: 'Je vult de volgende waarde of een gat in de tabel in. Op hogere niveaus zijn de waarden negatief.',
  toepassen: 'Een kaars van 20 cm brandt 3 cm per uur. Na 1, 2, 3 uur is hij 17, 14 en 11 cm.',
  herhalen: 'Maak morgen een tabel waarin y steeds 4 minder wordt.'
 },
 'rk.b.005': {
  titel: 'Assen en schaalverdeling',
  voorkennis: 'Op een as staan de streepjes op gelijke afstand.',
  uitleg: 'Bepaal per as wat je meet en in welke eenheid. Neem daarna twee labels op dezelfde as. Deel hun verschil door het aantal ruimtes ertussen. Dat is de stapgrootte. Ligt een punt halverwege? Tel een halve stap op bij het onderste label.',
  voorbeeld: 'De verticale as begint bij 0 en heeft 7 streepjes. Het hoogste gegeven is 120. Welke stap kies je?',
  stappen: [
   'Tel de ruimtes tussen de streepjes. 7 streepjes geven 6 stappen.',
   'Die 6 stappen moeten samen minstens 120 zijn: 120 : 6 = 20.',
   'Een stap van 20 is handig en past precies: 0, 20, 40 … 120.'
  ],
  valkuil: 'Tijd in seconden op de horizontale as en inhoud in milliliter op de verticale as? Dan is 30 verticaal 30 mL. Als de labels 20 en 40 zijn, staat 30 halverwege. Drie vakjes betekenen alleen 3 eenheden bij een stap van 1.',
  oefenen: 'Je bepaalt grootheid, eenheid en stap per as. Je leest een meetpunt tussen twee labels af of kiest een schaal waar alle waarden op passen.',
  toepassen: 'Met hetzelfde beginlabel ligt 30 mL lager in het rooster bij een stap van 20 mL dan bij een stap van 10 mL. De meting blijft 30 mL.',
  herhalen: 'Teken morgen een as voor waarden tot 300. Welke stap kies je?'
 },
 'rk.b.006': {
  titel: 'Coördinaten aflezen',
  voorkennis: 'Een assenstelsel heeft een x-as (horizontaal) en een y-as (verticaal). Ze snijden in de oorsprong (0; 0).',
  uitleg: 'Een punt schrijf je als (x; y). Lees eerst x: hoe ver naar rechts of links ligt het punt? Lees daarna y: hoe ver omhoog of omlaag? Eerst horizontaal, dan verticaal.',
  voorbeeld: 'Punt P ligt 4 stappen rechts van de oorsprong en 2 stappen omhoog. Wat zijn de coördinaten?',
  stappen: [
   'Lees eerst x. Van de oorsprong naar P ga je 4 stappen naar rechts. x is 4.',
   'Lees dan y. Je gaat 2 stappen omhoog. y is 2.',
   'Schrijf eerst x, dan y: P = (4; 2).'
  ],
  valkuil: 'Verwissel x en y niet. (4; 2) en (2; 4) zijn verschillende punten.',
  oefenen: 'Je leest de coördinaten van een punt af, of je kiest het goede paar en leest een tweede punt af.',
  toepassen: 'Bij zeeslag noem je eerst de kolom en dan de rij. Dat is hetzelfde idee.',
  herhalen: 'Teken morgen vijf punten en schrijf hun coördinaten erbij.'
 },
 'c.point': {
  titel: 'Punten plaatsen',
  voorkennis: 'In (3; 2) is 3 de x-coördinaat en 2 de y-coördinaat.',
  uitleg: 'Begin in de oorsprong. Ga eerst het x-getal naar rechts, of naar links bij een negatief getal. Ga daarna het y-getal omhoog, of omlaag bij een negatief getal. Zet daar het punt.',
  voorbeeld: 'Plaats (5; 3).',
  stappen: [
   'Start in de oorsprong: (0; 0).',
   'Ga 5 stappen naar rechts.',
   'Ga 3 stappen omhoog en zet het punt.'
  ],
  valkuil: 'Begin niet met omhoog. Eerst langs de x-as, dan langs de y-as.',
  oefenen: 'Je plaatst één of twee punten in het assenstelsel.',
  toepassen: 'Op een plattegrond met vakjes geef je zo een plek aan.',
  herhalen: 'Plaats morgen (1; 1), (4; 1), (4; 3) en (1; 3). Welke figuur krijg je?'
 },
 'rk.b.008': {
  titel: 'Een formule invullen',
  voorkennis: 'In y = 2,5 × x − 6 staat x voor een getal dat je zelf invult.',
  uitleg: 'Vervang x door het gegeven getal. Reken daarna uit in de goede volgorde: eerst machten (zoals x²), dan keer en delen, dan plus en min.',
  voorbeeld: 'Gebruik y = 2,5 × x² − 6. Wat is y bij x = 4?',
  stappen: [
   'Zet 4 op de plek van x: y = 2,5 × 4² − 6.',
   'Eerst de macht: 4² = 4 × 4 = 16.',
   'Dan keer: 2,5 × 16 is twee en een half vierkant. 16 + 16 + 8 = 40.',
   'Dan min: haal er 6 af.',
   '40 − 6 = 34. Dus y = 34.'
  ],
  valkuil: 'Reken niet eerst 2,5 × 4 en daarna het kwadraat. Het kwadraat hoort alleen bij x.',
  oefenen: 'Je vult een getal in bij een lineaire formule of bij een formule met x².',
  toepassen: 'Een taxi rekent kosten = 2,5 × km + 4. Voor 10 km betaal je 2,5 × 10 + 4 = 29 euro.',
  herhalen: 'Vul morgen x = 0, 1, 2 en 3 in bij y = 3 × x + 1 en maak een tabel.'
 },
 'rk.b.009': {
  titel: 'Een lineaire regel opstellen',
  voorkennis: 'Bij y = a × x + b is a de verandering per stap van x. b is de waarde van y bij x = 0.',
  uitleg: 'Neem twee paren. Deel de verandering van y door de verandering van x. Dat is a. Vul daarna één paar in om b te vinden: b = y − a × x.',
  voorbeeld: 'Voor 4 uur huur betaal je 20 euro. Voor 8 uur betaal je 36 euro. Schrijf de regel.',
  stappen: [
   'Zet de twee paren als punten in een grafiek: (4; 20) en (8; 36).',
   'Kijk naar de verandering. Er komt 8 − 4 = 4 uur bij en 36 − 20 = 16 euro.',
   'Verdeel de 16 euro over die 4 uur: 16 : 4 = 4 euro per uur. Dat is a.',
   'Loop met dezelfde stappen terug naar 0 uur. 20 − 4 × 4 = 4 euro. Dat zijn de vaste kosten: b.',
   'De regel is y = 4 × x + 4. Controle bij 8 uur: 4 × 8 + 4 = 36.'
  ],
  valkuil: 'a is niet 20 : 4 = 5. Dan vergeet je de vaste kosten. Gebruik de verandering tussen twee paren.',
  oefenen: 'Je geeft a en b bij een tabel of bij een verhaal met vaste kosten en een prijs per eenheid.',
  toepassen: 'Een telefoonabonnement met een vast bedrag per maand en een prijs per GB is een lineaire regel.',
  herhalen: 'Stel morgen de regel op bij: 2 uur kost 15 euro, 5 uur kost 30 euro.'
 },
 'c.graph': {
  titel: 'Een lineaire grafiek tekenen',
  voorkennis: 'Bij een lineaire regel liggen alle punten op een rechte lijn.',
  uitleg: 'Maak eerst een tabel: vul een paar x-waarden in de regel in. Kies een schaal waarop alle waarden passen. Zet de punten in het assenstelsel. Trek een rechte lijn door de punten.',
  voorbeeld: 'Teken y = 3 × x + 4 voor x = 2, 3, 5 en 8.',
  stappen: [
   'Maak eerst de tabel. Bij x = 2 is y = 10, bij 3 is y = 13, bij 5 is y = 19 en bij 8 is y = 28.',
   'Kijk naar de grootste y: 28. Teken de y-as tot 30, met stappen van 5.',
   'Zet het eerste punt. Ga 2 opzij en dan 10 omhoog.',
   'Doe hetzelfde met de andere drie punten.',
   'Trek een rechte lijn door de punten. Ligt een punt ernaast? Dan zit er een rekenfout in de tabel.'
  ],
  valkuil: 'Liggen de punten niet op één rechte lijn? Dan heb je een rekenfout in de tabel. Controleer de punten die afwijken.',
  oefenen: 'Je berekent een tabel, kiest een schaal, plaatst de punten en kiest twee punten voor de lijn. Op hogere niveaus is a negatief.',
  toepassen: 'Met een grafiek van de huurprijs zie je in één oogopslag wat 6 uur kost.',
  herhalen: 'Teken morgen y = 2 × x − 1 voor x van 0 tot en met 5.'
 },
 'rk.b.011': {
  titel: 'Grafiekwaarden en extrema lezen',
  voorkennis: 'Bij elke x-waarde hoort op de grafiek één y-waarde.',
  uitleg: 'Zoek de x-waarde op de x-as. Ga recht omhoog tot de grafiek. Ga dan recht opzij naar de y-as en lees af. Voor de grootste waarde in een gebied zoek je het hoogste punt van de grafiek tussen de twee grenzen.',
  voorbeeld: 'Wat is de grootste y-waarde tussen x = 8 en x = 20?',
  stappen: [
   'Kijk alleen naar het stuk van de grafiek tussen x = 8 en x = 20.',
   'Zoek het hoogste punt in dat stuk. De top bij x = 4 is hoger, maar ligt erbuiten.',
   'Lees de y-waarde van dat punt af op de y-as. Hier is dat 7.'
  ],
  valkuil: 'Neem niet het hoogste punt van de hele grafiek. Het gaat alleen om het gevraagde gebied, en de grenzen tellen mee.',
  oefenen: 'Je leest y af bij een gegeven x, of je zoekt de grootste waarde in een gebied.',
  toepassen: 'In een temperatuurgrafiek van een dag zoek je de warmste temperatuur tussen 12:00 en 18:00.',
  herhalen: 'Zoek morgen een grafiek in het nieuws. Wat is de hoogste waarde?'
 },
 'rk.b.012': {
  titel: 'Grafiekverloop en perioden',
  voorkennis: 'Een grafiek kan stijgen, dalen of gelijk blijven.',
  uitleg: 'Lees van links naar rechts. Gaat de lijn omhoog? Dan stijgt de grafiek. Omlaag: dalend. Horizontaal: constant. Herhaalt een patroon zich? Meet dan de afstand op de x-as tot hetzelfde punt in het volgende patroon. Dat is de periode.',
  voorbeeld: 'Een grafiek heeft een top bij x = 2, een top bij x = 6 en een top bij x = 10. Wat is de periode?',
  stappen: [
   'Lees van links naar rechts. De lijn stijgt en daalt om de beurt.',
   'Hetzelfde komt steeds terug. De toppen liggen bij x = 2, x = 6 en x = 10.',
   'Meet van top tot top. Van 2 tot 6 is 4, van 6 tot 10 ook. De periode is 4.'
  ],
  valkuil: 'Lees altijd van links naar rechts. Van rechts naar links lijkt stijgen op dalen.',
  oefenen: 'Je beschrijft hoe de grafiek verloopt in een gebied, of je bepaalt na hoeveel eenheden een patroon opnieuw begint.',
  toepassen: 'De waterhoogte bij eb en vloed herhaalt zich ongeveer elke 12,5 uur.',
  herhalen: 'Schets morgen de grafiek van de temperatuur op een dag: waar stijgt en daalt hij?'
 },
 'rk.b.013': {
  titel: 'Verandering over een interval',
  voorkennis: 'Een interval is een stuk van de x-as, bijvoorbeeld van x = 12 tot x = 20.',
  uitleg: 'Lees y af aan het begin en aan het eind. Verandering = y aan het eind − y aan het begin. Een min betekent een daling. Voor de gemiddelde verandering per eenheid deel je de verandering door de lengte van het interval.',
  voorbeeld: 'Bij x = 12 is y = 30. Bij x = 20 is y = 18. Bereken de verandering en de gemiddelde verandering per x-eenheid.',
  stappen: [
   'Verandering is eind − begin: 18 − 30 = −12. De grafiek daalt.',
   'Lengte van het interval: 20 − 12 = 8.',
   'Verdeel de daling over die 8 stapjes: −12 : 8 = −1,5 per x-eenheid.'
  ],
  valkuil: 'Doe niet begin − eind. Dan krijg je +12, maar de grafiek daalt.',
  oefenen: 'Je berekent de verandering met teken, en soms ook de gemiddelde verandering per eenheid. Een breuk mag.',
  toepassen: 'Je fietst in 3 uur 45 km. Gemiddeld is dat 15 km per uur.',
  herhalen: 'Bereken morgen de gemiddelde verandering bij een grafiek uit je NaSk-boek.'
 },
 'rk.b.020': {
  titel: 'Een beelddiagram lezen',
  voorkennis: 'In een beelddiagram staat een plaatje voor een vast aantal, bijvoorbeeld 1 broodje-plaatje = 5 broodjes.',
  uitleg: 'Kijk eerst in de legenda hoeveel één plaatje waard is. Tel de plaatjes in de rij. Vermenigvuldig. Een half plaatje is de helft waard.',
  voorbeeld: 'Eén plaatje = 5 broodjes. Op donderdag staan 7 plaatjes, op dinsdag 8. Hoeveel broodjes zijn het samen?',
  stappen: [
   'Kijk in de legenda: één plaatje is 5 broodjes. Donderdag: 7 × 5 = 35 broodjes.',
   'Dinsdag: 8 × 5 = 40 broodjes.',
   'Samen 35 + 40 = 75 broodjes.'
  ],
  valkuil: 'Tel de plaatjes niet als losse broodjes. Kijk altijd eerst in de legenda.',
  oefenen: 'Je rekent plaatjes om naar aantallen, telt rijen op of berekent het verschil.',
  toepassen: 'In een folder staat een poppetje voor 1000 bezoekers. 4,5 poppetjes zijn 4500 bezoekers.',
  herhalen: 'Maak morgen een beelddiagram van je schermtijd per dag, met één plaatje voor 30 minuten.'
 },
 'rk.b.021': {
  titel: 'Een staafdiagram lezen en maken',
  voorkennis: 'In een staafdiagram is de hoogte van een staaf het aantal.',
  uitleg: 'Lees bij de top van de staaf opzij af op de as. Let op de stap van de as. Maak je zelf een staafdiagram? Laat de as bij 0 beginnen. Alleen dan laten de lengtes van de staven de echte verhouding zien.',
  voorbeeld: 'Twee diagrammen tonen dezelfde telling. In diagram A begint de as bij 40, in diagram B bij 0. Welk diagram laat de verhouding goed zien?',
  stappen: [
   'In A lijkt de staaf van 50 vijf keer zo lang als die van 42. Maar 50 is lang niet vijf keer 42.',
   'In B begint de as bij 0. Nu zie je de staven in hun geheel.',
   'De staven verschillen maar een beetje, net als de getallen. Diagram B laat de verhouding goed zien.'
  ],
  valkuil: 'Een as die niet bij 0 begint, overdrijft de verschillen. Kijk altijd waar de as begint.',
  oefenen: 'Je leest een staaf af, kiest het diagram dat de verhouding eerlijk laat zien, of je stelt de hoogtes van staven in.',
  toepassen: 'In reclames zie je soms een as die niet bij 0 begint. Dan lijkt een klein verschil groot.',
  herhalen: 'Maak morgen een staafdiagram van de favoriete sporten in je klas.'
 },
 'rk.b.026': {
  titel: 'Gemiddelde berekenen',
  voorkennis: 'Het gemiddelde is wat iedereen krijgt als je alles eerlijk verdeelt.',
  uitleg: 'Tel alle waarden op en deel door het aantal waarden. Laat ongeldige metingen weg. Ken je het gemiddelde en ontbreekt er één waarde? Reken dan het totaal uit met gemiddelde × aantal, en trek de bekende waarden eraf.',
  voorbeeld: 'Op 5 dagen zijn gemiddeld 9 appels per dag verkocht. Op vier dagen waren het er 10, 7, 11 en 9. Hoeveel op de vijfde dag?',
  stappen: [
   'Gemiddeld 9 op 5 dagen. Dan is het totaal 5 × 9 = 45 appels.',
   'Tel de bekende dagen op: 10 + 7 + 11 + 9 = 37.',
   'Vijfde dag: 45 − 37 = 8 appels.',
   'Controleer. Schuif wat boven de 9 zit naar de lage dagen. Alle dagen komen op 9.'
  ],
  valkuil: 'Deel door het aantal waarden, niet door het grootste getal. En tel een ongeldige meting niet mee.',
  oefenen: 'Je berekent het gemiddelde en zegt wat het betekent. Op hogere niveaus laat je een ongeldige meting weg, of zoek je een ontbrekende waarde.',
  toepassen: 'Je cijfers zijn 6, 7 en 8. Je gemiddelde is 21 : 3 = 7.',
  herhalen: 'Bereken morgen het gemiddelde van je laatste vijf cijfers.'
 },
 'rk.b.028': {
  titel: 'Mediaan en modus bepalen',
  voorkennis: 'Zet de getallen eerst op volgorde van klein naar groot.',
  uitleg: 'De mediaan is de middelste waarde. Bij een even aantal waarden neem je het gemiddelde van de twee middelste. De modus is de waarde die het vaakst voorkomt. Komt elke waarde even vaak voor? Dan is er geen modus.',
  voorbeeld: 'Bepaal de mediaan van 3, 8, 5, 10, 7 en 4.',
  stappen: [
   'Zet de getallen op volgorde: 3, 4, 5, 7, 8, 10.',
   'Er zijn 6 getallen. Links en rechts vallen er 2 af. De twee middelste zijn 5 en 7.',
   'De mediaan ligt daar precies tussenin: (5 + 7) : 2 = 6.'
  ],
  valkuil: 'Neem niet het middelste getal van de lijst zoals hij gegeven is. Zet de getallen eerst op volgorde.',
  oefenen: 'Je geeft de middelste waarde(n) en de mediaan, of je bepaalt de modus.',
  toepassen: 'Bij huizenprijzen gebruik je vaak de mediaan. Eén villa maakt het gemiddelde veel hoger, maar de mediaan niet.',
  herhalen: 'Bepaal morgen de mediaan en de modus van de schoenmaten in je gezin.'
 },
 'rk.b.030': {
  titel: 'Kans in woorden en getallen',
  voorkennis: 'Een kans ligt tussen 0 (onmogelijk) en 1 (zeker).',
  uitleg: 'Kans = aantal gunstige uitkomsten : aantal mogelijke uitkomsten. Je kunt een kans schrijven als breuk, kommagetal of percentage. In woorden: onmogelijk, kleine kans, even grote kans (1/2), grote kans, zeker.',
  voorbeeld: 'In een zak zitten 12 fiches. Er zijn 3 sterren. Je trekt blind één fiche. Wat is de kans op een ster?',
  stappen: [
   'Tel de gunstige fiches: 3 sterren. Tel alle fiches: 12.',
   'Kans = 3/12. Van elke 4 fiches is er 1 een ster, dus 3/12 = 1/4.',
   '1/4 = 0,25 = 25%. Dat is een kleine kans.'
  ],
  valkuil: 'Schrijf een kans nooit groter dan 1 of 100%. Deel het gunstige aantal door het totale aantal, niet door het aantal andere fiches.',
  oefenen: 'Je beschrijft een kans in woorden of vergelijkt twee kansen. Of je noteert de kans als breuk, kommagetal of percentage.',
  toepassen: 'De kans op regen is 80%. Dat is een grote kans, maar niet zeker.',
  herhalen: 'Bedenk morgen een gebeurtenis die onmogelijk is, één die zeker is en één met een kans van 1/2.'
 },
 'rk.b.031': {
  titel: 'Eenvoudige kansen uit uitkomsten',
  voorkennis: 'Een eerlijke dobbelsteen heeft 6 uitkomsten die even waarschijnlijk zijn.',
  uitleg: 'Schrijf alle mogelijke uitkomsten op. Tel hoeveel ervan gunstig zijn. Kans = gunstig : mogelijk. Bij twee dobbelstenen zijn er 6 × 6 = 36 uitkomsten.',
  voorbeeld: 'Je gooit met twee dobbelstenen. Wat is de kans dat de som 8 is?',
  stappen: [
   'Zet alle worpen in een rooster. De ene dobbelsteen boven, de andere opzij. Dat zijn 6 × 6 = 36 uitkomsten.',
   'Zoek de vakjes met som 8: (2,6), (3,5), (4,4), (5,3) en (6,2). Dat zijn er 5.',
   'Kans = 5/36.'
  ],
  valkuil: '(2,6) en (6,2) zijn twee verschillende uitkomsten. De ene dobbelsteen is niet de andere.',
  oefenen: 'Je berekent kansen bij één of twee dobbelstenen, of bij kaartjes met kleuren en nummers.',
  toepassen: 'De kans op een even aantal ogen bij één dobbelsteen is 3/6 = 1/2.',
  herhalen: 'Schrijf morgen alle uitkomsten op van twee munten tegelijk. Wat is de kans op twee keer kop?'
 },
 'rk.b.032': {
  titel: 'Verwachte aantallen en opbrengst',
  voorkennis: 'Een kans van 3/4 betekent: op de lange duur gebeurt het in 3 van de 4 keer.',
  uitleg: 'Verwacht aantal = kans × aantal keer. Voor de gemiddelde opbrengst per keer vermenigvuldig je elke opbrengst met zijn kans. Die bijdragen tel je daarna op.',
  voorbeeld: 'Een rad heeft 4 gelijke vakken: 0, 0, 2 en 10 euro. Wat is de gemiddelde opbrengst per draai?',
  stappen: [
   'Het rad heeft 4 gelijke vakken. Elk vak heeft kans 1/4.',
   'Stel dat je 4 keer draait en elk vak één keer raakt. Dan krijg je 0 + 0 + 2 + 10 = 12 euro.',
   'Verdeel dat over de 4 draaien: 12 : 4 = 3 euro per draai. Met kansen is het hetzelfde: 2 × 1/4 + 10 × 1/4 = 0,50 + 2,50 = 3.'
  ],
  valkuil: 'Een verwacht aantal is een gemiddelde. Bij 24 keer draaien met kans 3/4 verwacht je 18 keer blauw, maar het kan ook 17 of 20 worden.',
  oefenen: 'Je berekent hoe vaak je een uitkomst verwacht, of de gemiddelde opbrengst per draai via gewogen bijdragen.',
  toepassen: 'Kost een draai 4 euro en is de gemiddelde opbrengst 3 euro? Dan verlies je op de lange duur 1 euro per draai.',
  herhalen: 'Gooi morgen 30 keer met een dobbelsteen. Hoe vaak verwacht je een 6? Hoe vaak gooi je echt een 6?'
 },
 'rk.b.039': {
  titel: 'Dataverzameling en conclusies beoordelen',
  voorkennis: 'Een tabel laat alleen zien wat er bij die groep mensen gevraagd is.',
  uitleg: 'Kijk eerst wie er gevraagd is, wanneer en hoeveel antwoorden er zijn. Een conclusie mag alleen over die groep gaan. Hebben mensen zich vrijwillig gemeld? Dan zijn het misschien vooral liefhebbers. Dan geldt de uitkomst niet voor iedereen.',
  voorbeeld: 'Een leerling vroeg op maandag aan klas 1A hoe ze naar school komen. 18 van de 25 komen op de fiets. Welke conclusie mag je trekken?',
  stappen: [
   'Kijk eerst wie er gevraagd is: klas 1A, op maandag, 25 antwoorden.',
   'Wel: “Op maandag kwamen 18 van de 25 leerlingen van 1A op de fiets.”',
   'Niet: “De meeste leerlingen van de school fietsen altijd.” Aan de rest van de school is niets gevraagd.'
  ],
  valkuil: 'Maak de conclusie niet groter dan de groep die gevraagd is.',
  oefenen: 'Je zegt wie er in de tabel staan en hoeveel antwoorden er zijn, of je kiest de conclusie die rechtstreeks uit de tabel volgt.',
  toepassen: 'Een online peiling waar iedereen mag stemmen, zegt weinig over heel Nederland.',
  herhalen: 'Zoek morgen een peiling in het nieuws. Wie zijn er gevraagd?'
 }
};
