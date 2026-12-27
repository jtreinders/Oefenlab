// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Vakuitleg voor de vaardigheden van Meten en meetkunde.
// Sleutel = runtime-ID uit skills.js. Zie LEESMIJ-onderdelen.md voor de velden.
export default {
 'rk.m.003': {
  titel: 'Lengtematen omrekenen',
  voorkennis: 'De lengtematen op volgorde: km, hm, dam, m, dm, cm, mm. Tussen twee buren zit steeds × 10.',
  uitleg: 'Ga je naar een kleinere maat? Dan vermenigvuldig je: het getal wordt groter. Ga je naar een grotere maat? Dan deel je: het getal wordt kleiner. Tel hoeveel stappen je zet. Elke stap is × 10 of : 10. Reken eerst alles om naar dezelfde maat voordat je optelt of vergelijkt.',
  voorbeeld: 'Vergelijk 16 dm met 80 cm. Hoeveel cm is de eerste maat langer?',
  stappen: [
   'Van dm naar cm is één stap naar een kleinere maat. In 1 dm passen 10 cm. Dus × 10.',
   '16 dm = 16 × 10 = 160 cm.',
   'Nu staan beide maten in cm. 160 cm − 80 cm = 80 cm.'
  ],
  valkuil: 'Krijg je 1,6 cm? Dan heb je gedeeld in plaats van vermenigvuldigd. Een kleinere maat geeft een groter getal.',
  oefenen: 'Je vergelijkt twee maten of telt ze op en geeft het antwoord in de gevraagde maat. Soms verbeter je het antwoord van een leerling. Op hogere niveaus reken je van m naar km.',
  toepassen: 'Een plank van 2,4 m zaag je in stukken van 30 cm. 2,4 m = 240 cm, en 240 : 30 = 8 stukken.',
  herhalen: 'Meet morgen je tafel in cm en schrijf de lengte ook in m en in mm.'
 },
 'rk.m.004': {
  titel: 'Massamaten omrekenen',
  voorkennis: '1 ton = 1000 kg, 1 kg = 1000 g en 1 g = 1000 mg.',
  uitleg: 'Bij massa zit tussen ton, kg, g en mg steeds × 1000. Naar een kleinere maat vermenigvuldig je met 1000. Naar een grotere maat deel je door 1000. Maak de maten eerst gelijk voordat je rekent.',
  voorbeeld: 'Vergelijk 16 g met 8000 mg. Hoeveel mg is de eerste maat zwaarder?',
  stappen: [
   'Van g naar mg is × 1000. In 1 gram zitten 10 keer 100 mg.',
   '16 g = 16 × 1000 = 16 000 mg.',
   '16 000 mg − 8000 mg = 8000 mg.'
  ],
  valkuil: 'Bij massa is de stap 1000, niet 10. En naar een kleinere maat wordt het getal groter. 0,016 mg is dus fout.',
  oefenen: 'Je vergelijkt of telt massa\'s op in de gevraagde maat, of je verbetert een fout antwoord. Op hogere niveaus reken je met ton.',
  toepassen: 'Een pak suiker van 1 kg verdeel je in zakjes van 250 g. Dat zijn 1000 : 250 = 4 zakjes.',
  herhalen: 'Zoek morgen drie verpakkingen in de keuken en schrijf hun gewicht in kg en in g.'
 },
 'rk.m.005': {
  titel: 'Litermaten omrekenen',
  voorkennis: 'De inhoudsmaten op volgorde: kl, hl, dal, l, dl, cl, ml. Tussen twee buren zit steeds × 10.',
  uitleg: 'Naar een kleinere maat vermenigvuldig je met 10 per stap. Naar een grotere maat deel je door 10 per stap. Maak beide maten gelijk voordat je optelt of vergelijkt.',
  voorbeeld: 'Tel 5,3 dl en 0,3975 l op. Hoeveel liter is dat?',
  stappen: [
   'Van dl naar l is één stap naar een grotere maat. In 1 liter passen 10 dl. Dus : 10.',
   '5,3 dl = 0,53 l. Dat is iets meer dan een halve liter.',
   'Schenk ze bij elkaar: 0,53 l + 0,3975 l = 0,9275 l.'
  ],
  valkuil: '5,3 dl is geen 53 l. Een deciliter is kleiner dan een liter, dus in liters wordt het getal kleiner.',
  oefenen: 'Je vergelijkt of telt hoeveelheden op in de gevraagde maat, of je verbetert een fout antwoord.',
  toepassen: 'Een fles van 1,5 l vult 6 glazen van 25 cl, want 1,5 l = 150 cl.',
  herhalen: 'Schrijf morgen 1 l, 1 dl en 1 cl allemaal in ml.'
 },
 'rk.m.006': {
  titel: 'Oppervlaktematen omrekenen',
  voorkennis: '1 m² is een vierkant van 10 dm bij 10 dm. Daar passen 10 × 10 = 100 dm² in.',
  uitleg: 'Bij oppervlaktematen zit tussen twee buren steeds × 100, niet × 10. Dat komt doordat je in twee richtingen rekent. Naar een kleinere maat vermenigvuldig je met 100 per stap. Een hectare (ha) is 10 000 m².',
  voorbeeld: 'Vergelijk 16 dm² met 800 cm². Hoeveel cm² is de eerste maat groter?',
  stappen: [
   'In 1 dm² passen 10 rijen van 10 vierkantjes. Van dm² naar cm² is dus × 100.',
   '16 dm² = 16 × 100 = 1600 cm².',
   '1600 cm² − 800 cm² = 800 cm².'
  ],
  valkuil: 'Gebruik geen × 10 bij vierkante maten. 16 dm² is niet 160 cm².',
  oefenen: 'Je vergelijkt of telt oppervlaktes op in de gevraagde maat, of je verbetert een fout antwoord. Op hogere niveaus reken je met hectare.',
  toepassen: 'Een voetbalveld is ongeveer 7000 m². Dat is 0,7 ha.',
  herhalen: 'Teken morgen een vierkant van 1 dm². Hoeveel vierkantjes van 1 cm² passen erin?'
 },
 'rk.m.007': {
  titel: 'Kubieke maten en liters verbinden',
  voorkennis: '1 dm³ is een kubus van 10 cm bij 10 cm bij 10 cm. Daar past precies 1 liter in.',
  uitleg: 'Onthoud drie bruggen: 1 dm³ = 1 l, 1 cm³ = 1 ml en 1 m³ = 1000 l. Tussen twee kubieke maten zit × 1000, want je rekent in drie richtingen.',
  voorbeeld: 'Vergelijk 16 cm³ met 8 ml. Hoeveel ml is de eerste maat meer?',
  stappen: [
   'Een blokje van 1 cm³ gevuld met water is precies 1 ml.',
   'Giet de 16 blokjes in een maatglas: 16 cm³ = 16 ml.',
   'Vergelijk: 16 ml − 8 ml = 8 ml. Het verschil is 8 ml.'
  ],
  valkuil: 'Een kubieke centimeter is geen liter. 5,3 cm³ is 5,3 ml = 0,0053 l, en geen 5300 l.',
  oefenen: 'Je vergelijkt of telt hoeveelheden in kubieke maten en liters op, of je verbetert een fout antwoord.',
  toepassen: 'Een aquarium van 50 cm × 30 cm × 40 cm heeft 60 000 cm³ = 60 dm³ = 60 l water.',
  herhalen: 'Schrijf morgen 2 m³, 2 dm³ en 2 cm³ allemaal in liters.'
 },
 'rk.m.010': {
  titel: 'Meetprecisie en meetfouten',
  voorkennis: 'De kleinste schaalstap is de afstand tussen twee streepjes naast elkaar.',
  uitleg: 'Lees eerst af hoe groot één schaalstap is. Een aflezing is afgerond op die stap. De echte waarde kan dus een halve stap lager of hoger liggen. Heeft het meetinstrument zelf ook een fout? Dan tel je die er nog bij.',
  voorbeeld: 'Een weegschaal heeft stappen van 0,5 g. Je leest 13 g af. Het instrument zelf kan 0,3 g afwijken. Tussen welke waarden ligt het echte gewicht?',
  stappen: [
   'Kijk hoe groot één stap van de schaal is: 0,5 g.',
   'De weegschaal kiest het dichtstbijzijnde streepje. De echte waarde kan dus een halve stap lager of hoger zijn: 0,5 : 2 = 0,25 g.',
   'Door het afronden ligt de waarde tussen 12,75 g en 13,25 g.',
   'Het instrument zelf kan ook nog 0,3 g afwijken. Dat komt er aan beide kanten bij.',
   '12,75 − 0,3 = 12,45 en 13,25 + 0,3 = 13,55. Het echte gewicht ligt tussen 12,45 g en 13,55 g.'
  ],
  valkuil: 'De afrondfout is een halve stap, geen hele stap. En vergeet de aparte instrumentfout niet.',
  oefenen: 'Je bepaalt de schaalstap en leest een waarde af. Op hogere niveaus bereken je de grenzen van de echte waarde, of hoe groot de fouten samen mogen zijn.',
  toepassen: 'Een liniaal met millimeterstreepjes meet tot op een halve millimeter nauwkeurig.',
  herhalen: 'Bekijk morgen een maatbeker. Hoe groot is één stap? Hoe nauwkeurig kun je ermee meten?'
 },
 'rk.m.011': {
  titel: 'Omtrek berekenen',
  voorkennis: 'De omtrek is de lengte van de hele rand van een figuur.',
  uitleg: 'Tel alle zijden van de rand op. Bij een rechthoek is dat 2 × lengte + 2 × breedte. Bij een vierkant is het 4 × zijde. Ken je de omtrek en één zijde? Deel de omtrek door 2 en trek de bekende zijde eraf.',
  voorbeeld: 'Een rechthoek heeft een omtrek van 38 cm. Eén zijde is 11 cm. Hoe lang is de andere zijde?',
  stappen: [
   'Eén lengte en één breedte zijn samen de helft van de omtrek: 38 : 2 = 19 cm.',
   'Haal de bekende zijde eraf: 19 − 11 = 8 cm.',
   'Controle: loop de hele rand langs. 11 + 8 + 11 + 8 = 38 cm.'
  ],
  valkuil: 'Bereken niet de oppervlakte. Omtrek is optellen langs de rand, in cm. Oppervlakte is in cm².',
  oefenen: 'Je berekent de omtrek van een vierkant, een rechthoek of een figuur met hoeken. Soms kies je eerst de randstukken. Op hogere niveaus zoek je een onbekende zijde.',
  toepassen: 'Om een tuin van 12 m bij 10 m wil je een hek. Je hebt 2 × 12 + 2 × 10 = 44 m hek nodig.',
  herhalen: 'Meet morgen een boek en bereken de omtrek van de kaft.'
 },
 'rk.m.012': {
  titel: 'Oppervlakte van rechthoeken',
  voorkennis: 'Een vierkant van 1 cm bij 1 cm heeft een oppervlakte van 1 cm².',
  uitleg: 'Oppervlakte zegt hoeveel vierkantjes in een figuur passen. Bij een rechthoek is dat lengte × breedte. Lengte en breedte moeten in dezelfde maat staan. Het antwoord krijgt een vierkante maat, zoals cm².',
  voorbeeld: 'Een rechthoek is 7 cm lang en 5 cm breed. Wat is de oppervlakte? Hoeveel gaat eraf als de breedte 2 cm kleiner wordt?',
  stappen: [
   'Leg rijen van 7 vierkantjes. Er passen 5 rijen in: 7 × 5 = 35 cm².',
   'De breedte wordt 5 − 2 = 3 cm. Er blijven 3 rijen over: 7 × 3 = 21 cm².',
   'Er gaat 35 − 21 = 14 cm² af. Dat zijn 2 hele rijen van 7 vakjes.'
  ],
  valkuil: 'Tel lengte en breedte niet op. 7 + 5 = 12 is geen oppervlakte.',
  oefenen: 'Je telt vakjes, leest lengte en breedte af of berekent de oppervlakte. Op hogere niveaus verdeel je een vlak in twee rechthoeken.',
  toepassen: 'Een kamer van 4 m bij 3 m heeft 12 m² vloer.',
  herhalen: 'Bereken morgen de oppervlakte van je bureau.'
 },
 'rk.m.013': {
  titel: 'Oppervlakte van driehoek en parallellogram',
  voorkennis: 'Een hoogte staat loodrecht op de grondlijn. Loodrecht betekent: in een hoek van 90°.',
  uitleg: 'Parallellogram: grondlijn × hoogte. Driehoek: grondlijn × hoogte : 2. Een driehoek is namelijk de helft van een parallellogram. Gebruik de hoogte die loodrecht op de grondlijn staat, niet de schuine zijde.',
  voorbeeld: 'Een driehoek heeft een grondlijn van 8 cm en een loodrechte hoogte van 5 cm. Wat is de oppervlakte?',
  stappen: [
   'Leg een tweede, gelijke driehoek ertegenaan. Samen zijn ze een parallellogram.',
   'Knip links een stuk af en schuif het naar rechts. Je krijgt een rechthoek: 8 × 5 = 40 cm².',
   'Eén driehoek is de helft: 40 : 2 = 20 cm².'
  ],
  valkuil: 'Gebruik de schuine zijde niet als hoogte. Zoek de lijn die een rechte hoek maakt met de grondlijn.',
  oefenen: 'Je kiest eerst de lijn die de loodrechte hoogte is. Daarna bereken je de oppervlakte van een driehoek of een parallellogram.',
  toepassen: 'Een driehoekig zeil met een grondlijn van 3 m en een hoogte van 4 m heeft 6 m² stof.',
  herhalen: 'Teken morgen een parallellogram en knip het in twee gelijke driehoeken.'
 },
 'rk.m.014': {
  titel: 'Oppervlakte van samengestelde figuren',
  voorkennis: 'Een L-vormige figuur kun je opdelen in rechthoeken.',
  uitleg: 'Er zijn twee manieren. Ontleden: verdeel de figuur in rechthoeken die niet overlappen en tel de oppervlaktes op. Aanvullen: maak de figuur in gedachten af tot één grote rechthoek en trek het stuk dat ontbreekt eraf.',
  voorbeeld: 'Een L-vorm past in een rechthoek van 8 cm breed en 6 cm hoog. Rechtsboven ontbreekt een stuk van 3 cm breed en 2 cm hoog. Wat is de oppervlakte?',
  stappen: [
   'Aanvullen: de hele rechthoek is 8 × 6 = 48 cm². Het ontbrekende stuk is 3 × 2 = 6 cm².',
   'Haal dat stuk eraf: 48 − 6 = 42 cm².',
   'Controle met ontleden: onderste deel 8 × 4 = 32 cm², bovenste deel 5 × 2 = 10 cm². Samen 42 cm².'
  ],
  valkuil: 'Tel een stuk niet twee keer. Bij ontleden mogen de delen niet overlappen en moeten ze samen de hele figuur bedekken.',
  oefenen: 'Je kiest een goede indeling en berekent de delen en het totaal. Of je vult aan tot een rechthoek en trekt het ontbrekende deel af.',
  toepassen: 'Een L-vormige woonkamer meet je in twee rechthoeken op als je laminaat koopt.',
  herhalen: 'Bereken morgen een L-vorm op twee manieren. Krijg je hetzelfde?'
 },
 'rk.m.017': {
  titel: 'Inhoud van balk en kubus',
  voorkennis: 'Een blokje van 1 cm bij 1 cm bij 1 cm heeft een inhoud van 1 cm³.',
  uitleg: 'De inhoud van een balk is lengte × breedte × hoogte. Je telt eigenlijk hoeveel blokjes erin passen: blokjes per laag × aantal lagen. Ken je de inhoud en twee maten? Deel dan de inhoud door die twee maten.',
  voorbeeld: 'Een balk heeft een inhoud van 10 L. Hij is 2,5 dm lang en 2 dm hoog. Hoe breed is hij?',
  stappen: [
   'Zet liters om: 1 L = 1 dm³. Dus 10 L = 10 dm³.',
   'Reken de voorkant uit: lengte × hoogte = 2,5 × 2 = 5 dm².',
   'Een schijf van 1 dm diep heeft een inhoud van 5 dm³. Er passen 10 : 5 = 2 schijven in. De balk is 2 dm breed.'
  ],
  valkuil: 'Gebruik dezelfde maat voor alle drie de zijden. Reken liters eerst om: 1 L = 1 dm³.',
  oefenen: 'Je telt blokjes en leest de drie maten af, of je berekent de inhoud uit de maten. Op hogere niveaus zoek je een ontbrekende maat.',
  toepassen: 'Een doos van 30 cm × 20 cm × 10 cm heeft 6000 cm³ = 6 L inhoud.',
  herhalen: 'Meet morgen een doos in huis en bereken de inhoud in liters.'
 },
 'rk.m.018': {
  titel: 'Inhoud van prisma en samengestelde lichamen',
  voorkennis: 'Bij een prisma is de doorsnede over de hele lengte hetzelfde.',
  uitleg: 'Inhoud van een prisma = oppervlakte van de doorsnede × lengte. Bestaat een lichaam uit losse blokken die niet overlappen? Bereken dan elk blok apart en tel op.',
  voorbeeld: 'De doorsnede van een prisma is een driehoek met grondlijn 5 cm en hoogte 3 cm. Het prisma is 6 cm lang. Wat is de inhoud?',
  stappen: [
   'Oppervlakte van de driehoek: 5 × 3 : 2 = 7,5 cm².',
   'Snijd er een plak van 1 cm dik af. Die heeft een inhoud van 7,5 cm³.',
   'Het prisma is 6 cm lang. Dat zijn 6 plakken: 6 × 7,5 = 45 cm³.',
   'Bestaat een lichaam uit losse blokken? Reken elk blok apart uit. Blok A is 140 cm³ en blok B is 18 cm³. Samen 158 cm³.'
  ],
  valkuil: 'Vergeet bij een driehoekige doorsnede niet te delen door 2.',
  oefenen: 'Je berekent de inhoud van een prisma met een driehoek of parallellogram als doorsnede, of van twee blokken op elkaar.',
  toepassen: 'Een tent in de vorm van een driehoekig prisma: doorsnede 2 m breed en 1,5 m hoog, 3 m lang. Inhoud 2 × 1,5 : 2 × 3 = 4,5 m³.',
  herhalen: 'Bedenk morgen een prisma met een rechthoek als doorsnede. Wat valt je op aan de formule?'
 },
 'rk.m.020': {
  titel: 'Kloktijd lezen en noteren',
  voorkennis: 'Een dag heeft 24 uur. In de 24-uursnotatie loopt de tijd van 00:00 tot 23:59.',
  uitleg: 'De kleine wijzer wijst de uren aan, de grote wijzer de minuten. Elk getal op de klok staat voor 5 minuten. Is het na één uur \'s middags? Tel dan 12 op bij het uur op de klok. Tussen 12 en 1 uur \'s middags schrijf je 12, tussen middernacht en 1 uur \'s nachts 00.',
  voorbeeld: 'De klok wijst kwart over drie aan. Het is middag. Hoe schrijf je dat?',
  stappen: [
   'De kleine wijzer staat net voorbij de 3. De grote wijzer staat op 3 keer 5 minuten. Het is 3 uur en 15 minuten.',
   'Het is middag. De dag is al over de helft: 3 + 12 = 15.',
   'Je schrijft 15:15.'
  ],
  valkuil: 'Verwissel de wijzers niet. En \'s nachts kort na twaalven schrijf je 00:20, niet 12:20.',
  oefenen: 'Je leest een wijzerklok af en schrijft de tijd digitaal, of je zet de wijzers op een gegeven tijd.',
  toepassen: 'Een film begint om tien over half acht \'s avonds. Dat is 19:40.',
  herhalen: 'Schrijf morgen bij vijf momenten van je dag de tijd op in de 24-uursnotatie.'
 },
 'rk.m.021': {
  titel: 'Tijdseenheden en tijdsduur',
  voorkennis: '1 uur = 60 minuten. Een tijd is geen kommagetal: 1:30 is anderhalf uur, geen 1,3 uur.',
  uitleg: 'Bereken een tijdsduur in sprongen. Spring eerst naar het volgende hele uur, dan in hele uren, en dan naar de eindtijd. Tel de sprongen op. Voor een eindtijd tel je de duur in dezelfde sprongen op bij de begintijd.',
  voorbeeld: 'Start 12:41, einde 15:14. Hoeveel minuten duurt dit?',
  stappen: [
   'Spring naar het volgende hele uur. Van 12:41 naar 13:00 is 19 minuten.',
   'Spring in hele uren. Van 13:00 naar 15:00 is 2 uur = 120 minuten.',
   'Spring naar de eindtijd. Van 15:00 naar 15:14 is 14 minuten.',
   'Tel op: 19 + 120 + 14 = 153 minuten.'
  ],
  valkuil: 'Trek de tijden niet af als kommagetallen. 15,14 − 12,41 = 2,73 klopt niet, want een uur heeft 60 minuten.',
  oefenen: 'Je berekent een tijdsduur, of je kiest de eindtijd bij een begintijd en een duur. Soms gaat het over middernacht heen.',
  toepassen: 'Van 23:45 tot 00:22 is 15 + 22 = 37 minuten.',
  herhalen: 'Bereken morgen hoe lang je schooldag duurt in minuten.'
 },
 'rk.m.022': {
  titel: 'Kalender en dienstregeling gebruiken',
  voorkennis: 'Een week heeft 7 dagen. Februari heeft 28 dagen, in een schrikkeljaar 29.',
  uitleg: 'Tel bij de kalender de dagen één voor één door en let op het einde van de maand. Bij een dienstregeling kies je de eerste rit die vertrekt nadat jij klaar bent, en die op tijd aankomt.',
  voorbeeld: 'Vandaag is het zondag 27 februari 2028. Welke datum en weekdag is het over 5 dagen?',
  stappen: [
   '2028 is een schrikkeljaar. Februari heeft dan 29 dagen. Na 28 februari komt dus nog een dag.',
   'Tel 5 dagen door: 28 feb, 29 feb, 1 maart, 2 maart, 3 maart.',
   'Over 5 dagen is het 3 maart. Kijk boven de kolom: het is een vrijdag.'
  ],
  valkuil: 'Vergeet niet hoeveel dagen een maand heeft. Na 28 februari komt in een schrikkeljaar nog 29 februari.',
  oefenen: 'Je zoekt een weekdag of datum op de kalender, of je kiest de eerste passende rit uit een dienstregeling.',
  toepassen: 'Je bent om 14:15 bij de halte en moet om 15:03 aankomen. Een bus om 14:10 is al weg. Kies de eerste bus na 14:15 die vóór 15:03 aankomt.',
  herhalen: 'Zoek morgen op welke weekdag je volgende verjaardag valt.'
 },
 'rk.m.023': {
  titel: 'Betalen en wisselgeld berekenen',
  voorkennis: '1 euro = 100 cent.',
  uitleg: 'Wisselgeld bereken je met aanvullen: tel vanaf de prijs door tot het bedrag dat je betaalt. Spring eerst naar een rond bedrag. Gepast betalen betekent dat je precies het bedrag geeft.',
  voorbeeld: 'Iets kost € 7,35. Je betaalt met € 11,00. Hoeveel krijg je terug?',
  stappen: [
   'Spring eerst naar een rond bedrag. Van € 7,35 naar € 7,40 is 5 cent. Van € 7,40 naar € 8,00 is 60 cent.',
   'Van € 8,00 naar € 11,00 is € 3,00.',
   'Samen: € 0,05 + € 0,60 + € 3,00 = € 3,65.',
   'Controleer: 7,35 + 3,65 = 11,00.'
  ],
  valkuil: 'Reken met centen goed door. 11,00 − 7,35 is geen 4,35. Controleer: 7,35 + 3,65 = 11,00.',
  oefenen: 'Je geeft hoeveel hele euro en losse cent je gepast betaalt, of je berekent het wisselgeld.',
  toepassen: 'Bij de kantine kost een broodje € 2,85. Je betaalt met € 5. Je krijgt € 2,15 terug.',
  herhalen: 'Bedenk morgen drie prijzen en bereken het wisselgeld als je met € 20 betaalt.'
 },
 'rk.m.025': {
  titel: 'Vlakke figuren classificeren',
  voorkennis: 'Een driehoek heeft 3 hoeken, een vierhoek 4 en een vijfhoek 5.',
  uitleg: 'Tel de hoekpunten voor de soort veelhoek. Bij vierhoeken kijk je naar evenwijdige zijden, gelijke zijden en rechte hoeken. Een figuur kan meer namen hebben. Een vierkant is ook een rechthoek, een ruit, een parallellogram en een trapezium.',
  voorbeeld: 'Welke namen horen bij een vierkant?',
  stappen: [
   'Tel de hoekpunten. Het zijn er 4, dus het is een vierhoek.',
   'Kijk naar evenwijdige zijden. Er zijn twee paar. Dan is het ook een trapezium en een parallellogram.',
   'Alle hoeken zijn recht. Dan is het ook een rechthoek.',
   'Alle zijden zijn even lang. Dan is het ook een ruit.',
   'Rechte hoeken én gelijke zijden: een vierkant. Alle zes de namen kloppen.'
  ],
  valkuil: 'Kies niet alleen de meest bekende naam. Bij "selecteer alle namen" horen ook de algemene namen erbij.',
  oefenen: 'Je telt hoekpunten en kiest de naam, of je selecteert alle figuren van een soort. Op hogere niveaus selecteer je alle namen die passen.',
  toepassen: 'Een deur is een rechthoek. Een verkeersbord "voorrangsweg" is een vierkant op zijn punt.',
  herhalen: 'Teken morgen een trapezium dat geen parallellogram is.'
 },
 'rk.m.026': {
  titel: 'Lijnen en hoeken herkennen',
  voorkennis: 'Een rechte hoek is 90°. Je herkent hem aan het hoekje in de vorm van een vierkantje.',
  uitleg: 'Evenwijdige lijnen snijden elkaar nooit. Loodrechte lijnen snijden elkaar in een rechte hoek. Hoeken: scherp is kleiner dan 90°, recht is 90°, stomp ligt tussen 90° en 180°, gestrekt is 180°.',
  voorbeeld: 'Een hoek van 120° wordt door een lijn verdeeld in 80° en 40°. Benoem de drie hoeken.',
  stappen: [
   'Vergelijk met een rechte hoek. 120° gaat voorbij de 90°, maar is minder dan 180°: stomp.',
   '80° komt net niet tot de 90°: scherp.',
   '40° is ook kleiner dan 90°: scherp.'
  ],
  valkuil: 'Lijnen die nu niet snijden, zijn niet altijd evenwijdig. Verleng ze in gedachten. Komen ze ergens samen? Dan zijn ze niet evenwijdig.',
  oefenen: 'Je bepaalt of lijnen evenwijdig of loodrecht zijn, of je benoemt het type hoek. Op hogere niveaus is een hoek verdeeld.',
  toepassen: 'Treinrails zijn evenwijdig. Een muur staat loodrecht op de vloer.',
  herhalen: 'Zoek morgen in je klas een scherpe, een rechte en een stompe hoek.'
 },
 'rk.m.030': {
  titel: 'Ruimtelijke vormen herkennen',
  voorkennis: 'Een ruimtelijke vorm heeft lengte, breedte en hoogte.',
  uitleg: 'Kijk naar de vlakken. Kubus: 6 gelijke vierkanten. Balk: 6 rechthoeken. Prisma: twee gelijke grondvlakken met rechthoeken ertussen. Piramide: een grondvlak en driehoeken die in een punt samenkomen. Cilinder: 2 cirkels en 1 gebogen vlak. Kegel: 1 cirkel en 1 gebogen vlak. Bol: alleen een gebogen vlak.',
  voorbeeld: 'Een lichaam heeft 2 cirkels als grondvlakken en daartussen een gebogen vlak. Welke naam past?',
  stappen: [
   'Zoek de platte vlakken. Het zijn er 2: de cirkels.',
   'Zoek de gebogen vlakken. Het is er 1: de zijkant. Uitgerold is het een rechthoek.',
   '2 cirkels en 1 gebogen vlak: dat is een cilinder.'
  ],
  valkuil: 'Een kubus is ook een balk. Kies bij "het preciesst" de naam die het meest zegt.',
  oefenen: 'Je kiest de naam van een lichaam, of je telt de vlakke en gebogen oppervlakken. Je kunt het lichaam draaien.',
  toepassen: 'Een blikje is een cilinder. Een dak kan de vorm hebben van een prisma of een piramide.',
  herhalen: 'Zoek morgen in huis een voorbeeld van elk lichaam.'
 },
 'rk.m.031': {
  titel: 'Aanzichten en kijklijnen',
  voorkennis: 'In een bouwplan staat bij elk vakje hoe hoog de stapel blokjes is.',
  uitleg: 'Bij een aanzicht zie je alleen de hoogste stapel in elke rij die je ziet. Van voren kijk je langs de kolommen: per kolom zie je de hoogste stapel. Van opzij kijk je langs de rijen. Bij een kijklijn zie je het eerste blokje dat op die lijn staat.',
  voorbeeld: 'Een bouwplan heeft van voren gezien twee kolommen. De eerste kolom heeft stapels van 1 en 3 hoog. De tweede kolom heeft stapels van 2 en 0 hoog. Hoe ziet het vooraanzicht eruit?',
  stappen: [
   'Kijk naar kolom 1. Daar staan stapels van 1 en 3. De hoogste is 3, dus die zie je.',
   'Kijk naar kolom 2. Daar staan stapels van 2 en 0. De hoogste is 2.',
   'Het vooraanzicht is een stapel van 3 hoog naast een stapel van 2 hoog.'
  ],
  valkuil: 'Tel de stapels in één kolom niet op. Je ziet alleen de hoogste, want de andere staan erachter.',
  oefenen: 'Je kiest het aanzicht van voren of van opzij bij een bouwplan, of je bepaalt welk blokje je als eerste ziet op een kijklijn.',
  toepassen: 'Een huizenrij van voren laat alleen de hoogste gevels zien. Lagere huizen erachter zie je niet.',
  herhalen: 'Bouw morgen met blokjes of dozen een klein bouwwerk en teken het vooraanzicht.'
 },
 'rk.m.032': {
  titel: 'Uitslagen en ruimtelijk bouwen',
  voorkennis: 'Een uitslag is een ruimtelijke vorm die je open hebt geknipt en plat hebt gelegd.',
  uitleg: 'Een kubusuitslag heeft 6 vierkanten. Vouw in gedachten één vierkant als bodem en klap de andere omhoog. Er mogen geen twee vierkanten op dezelfde plek terechtkomen. Bij bouwen met een plan zet je op elk vakje zoveel blokjes als het getal zegt.',
  voorbeeld: 'Vouwt een rij van 4 vierkanten met boven en onder het tweede vierkant nog één vierkant tot een kubus?',
  stappen: [
   'Neem het tweede vierkant als bodem.',
   'Klap de rij omhoog. Vierkant 1 en 3 worden zijkanten. Vierkant 4 wordt straks het deksel.',
   'Klap ook de twee losse vierkanten omhoog. Zij worden de voorkant en de achterkant.',
   'Doe het deksel dicht. Er is niets dubbel en niets open. Dit is dus een kubusuitslag.'
  ],
  valkuil: 'Zes vierkanten is niet genoeg. Vier vierkanten in een blok van 2 bij 2 vouwen nooit tot een kubus.',
  oefenen: 'Je kiest welke uitslag tot een kubus vouwt, of je bouwt een stapeling volgens een plan. Een 0 betekent dat er niets staat.',
  toepassen: 'Een melkpak of een schoenendoos kun je openknippen tot een uitslag.',
  herhalen: 'Teken morgen twee verschillende kubusuitslagen en knip ze uit om te testen.'
 },
 'rk.m.033': {
  titel: 'Routes en plaatsbepaling',
  voorkennis: 'Op een kaart is noord boven, zuid onder, oost rechts en west links.',
  uitleg: 'Volg een route stap voor stap vanaf het beginpunt. Tel de vakken die je in elke richting gaat. Vermenigvuldig het aantal vakken met de lengte van één vak. Dan heb je de afstand.',
  voorbeeld: 'Je start bij School. Ga 3 vakken zuid, dan 2 vakken oost. Eén vak is 100 m. Hoe ver loop je?',
  stappen: [
   'Ga vanaf School 3 vakken naar beneden.',
   'Ga daarna 2 vakken naar rechts.',
   'Samen 3 + 2 = 5 vakken. 5 × 100 = 500 m.'
  ],
  valkuil: 'Verwissel oost en west niet. Oost is rechts op de kaart.',
  oefenen: 'Je volgt een route en zegt waar je uitkomt en hoeveel meter je loopt. Of je kiest de kortste route en berekent de afstand.',
  toepassen: 'In een stad met rechte straten loop je vaak "zoveel blokken naar het noorden en dan naar het oosten".',
  herhalen: 'Beschrijf morgen je route van de voordeur naar je kamer met richtingen en stappen.'
 }
};
