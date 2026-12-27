(()=>{'use strict';
const $=id=>document.getElementById(id),fmt=n=>new Intl.NumberFormat('nl-NL',{maximumSignificantDigits:6}).format(n).replace(/\./g,'\u00a0'),parse=s=>{const t=String(s).trim().replace(/[−–]/g,'-').replace(/(\d)[ \u00a0\u202f](?=\d{3}(?:\D|$))/g,'$1');return /^[-+]?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(t)?Number(t.replace(',','.')):NaN;};
const pressure=(F,A)=>F/(A/10000),topics=['Kracht en oppervlakte','Rekenen met druk','Eenheden omrekenen','Druk in de praktijk','Examenopgaven'],goals=['Kracht en oppervlakte','Druk berekenen','Eenheden','Toepassen','Examen'];
const lessons=[
['Een kracht kan een materiaal vervormen. Hoe groot dat vervormend effect is, hangt af van twee dingen: de grootte van de kracht en de grootte van het oppervlak. Vergelijk steeds hetzelfde materiaal onder dezelfde omstandigheden.','De oranje pijl stelt de kracht voor. Bij dezelfde oppervlakte geeft een grotere kracht een grotere druk.','De blauwe lijn stelt het contactoppervlak voor. Dezelfde kracht over een groter oppervlak geeft een kleinere druk.','Druk combineert beide: p = F / A. Twee keer zoveel kracht én twee keer zoveel oppervlakte geven dezelfde druk.'],
['Druk is kracht per oppervlakte-eenheid. We gebruiken het symbool p.','Bereken druk met p = F / A. Bij 200 N op 100 cm² is p = 2 N/cm².','Zoek je de kracht? Gebruik F = p · A. Zoeken we de oppervlakte, dan is A = F / p.','Controleer de eenheden. N en cm² leveren N/cm². N en m² leveren Pa, want 1 Pa = 1 N/m².'],
['Een vierkante meter bevat 100 × 100 = 10 000 vierkante centimeter. Dus 1 m² = 10 000 cm².','Dezelfde oppervlakte geeft in m² een getal dat 10 000 keer kleiner is dan in cm². Bijvoorbeeld: 100 cm² = 0,01 m².','Daarom is het drukgetal in Pa 10 000 keer groter: 1 N/cm² = 10 000 Pa.','Van N/cm² naar Pa: × 10 000. Van Pa naar N/cm²: ÷ 10 000. Bijvoorbeeld 2 N/cm² = 20 000 Pa.'],
['Sneeuwschoenen verdelen dezelfde kracht over meer sneeuw. De gemiddelde druk wordt kleiner.','Een brede fundering verdeelt de kracht van een gebouw over een groter oppervlak. De druk op de grond wordt kleiner.','Een scherp mes of een smalle punt heeft een klein contactoppervlak. Bij dezelfde kracht is de druk groter.','Kijk altijd naar de totale contactoppervlakte én de kracht. Alleen een grotere massa vertelt nog niet welke situatie de grootste druk geeft.'],
['Examenopgaven hebben vaak meer stappen. Werk ze steeds in dezelfde volgorde uit.','Stap 1. Schrijf de gegevens op, met eenheid. Reken ton en kN om: 1 ton = 1 000 kg en 1 kN = 1 000 N.','Stap 2. Is een massa gegeven? Reken die om naar kracht: F = m · g, met g = 10 N/kg. Tel alle contactvlakken op: vier poten, twee voeten, twee rupsbanden.','Stap 3. Bereken p = F / A. Kijk welke eenheid je krijgt: N/cm² of Pa. Vergelijk daarna met een grens als die in de opgave staat.']];
const numeric=(q,g,a,u,h,sol)=>({q,g,answer:a,unit:u,h,sol});
const pick=(q,options,a,h,sol)=>({q,g:'Vergelijk onder gelijke omstandigheden.',choices:options,answer:a,h,sol});
const met=(ctx,t)=>(t.ctx=ctx,t);
const bank=[
[pick('De kracht wordt twee keer zo groot. De contactoppervlakte blijft gelijk. Wat gebeurt er met de druk?',['Twee keer zo groot','Twee keer zo klein','Gelijk'],0,'Gebruik p = F / A.','De teller verdubbelt: de druk wordt twee keer zo groot.'),
pick('De contactoppervlakte verdubbelt bij dezelfde kracht. Wat gebeurt er met de druk?',['Twee keer zo groot','Twee keer zo klein','Gelijk'],1,'Deel dezelfde kracht door een groter oppervlak.','De noemer verdubbelt: de druk halveert.'),
pick('Kracht én oppervlakte verdubbelen. Wat gebeurt er met de druk?',['Twee keer zo groot','Twee keer zo klein','Gelijk'],2,'Vervang F en A door 2F en 2A.','2F / 2A = F / A. De druk blijft gelijk.'),
pick('A: 200 N op 100 cm². B: 200 N op 200 cm². Waar is de druk groter?',['Bij A','Bij B','Even groot'],0,'Bereken voor beide de kracht per cm².','A: 2 N/cm². B: 1 N/cm². A heeft de grootste druk.'),
pick('A: 400 N op 200 cm². B: 200 N op 50 cm². Waar is de druk groter?',['Bij A','Bij B','Even groot'],1,'De grootste kracht hoeft niet de grootste druk te geven.','A: 2 N/cm². B: 4 N/cm². De druk bij B is groter.'),
pick('Wat bepaalt hoe groot het vervormend effect van een kracht is?',['Alleen de grootte van de kracht','De grootte van de kracht én de oppervlakte waarop hij werkt','Alleen de massa van het voorwerp'],1,'Denk aan p = F / A: er staan twee grootheden in.','Het vervormend effect hangt af van de kracht en van de oppervlakte. Samen bepalen ze de druk.'),
pick('Een kist van 400 N staat eerst op zijn grote zijvlak. Daarna zet je hem op zijn kleine zijvlak. Wanneer is de druk op de vloer het grootst?',['Op het grote zijvlak','Op het kleine zijvlak','Even groot'],1,'De kracht blijft 400 N. Wat verandert er?','De kracht is gelijk. Het kleine zijvlak heeft de kleinste oppervlakte, dus daar is de druk het grootst.'),
pick('Twee blokken hebben dezelfde massa en hetzelfde grondvlak. Blok 1 is hoger dan blok 2. Van welk blok is de druk op het tafelblad het grootst? (examen)',['Blok 1','Blok 2','Even groot'],2,'Wat zegt de massa over de kracht? En is het grondvlak verschillend?','Dezelfde massa geeft dezelfde kracht. Het grondvlak is ook gelijk. Dus de druk is even groot. De hoogte doet er niet toe.'),
pick('De kracht wordt drie keer zo groot. De oppervlakte wordt twee keer zo klein. Hoeveel keer zo groot wordt de druk?',['3 keer','6 keer','1,5 keer'],1,'Drie keer zoveel kracht geeft 3 ×. Half zoveel oppervlakte geeft nog eens 2 ×.','3 × 2 = 6. De druk wordt 6 keer zo groot.'),
pick('De oppervlakte wordt vier keer zo groot. De kracht blijft gelijk. Wat gebeurt er met de druk?',['Vier keer zo groot','Vier keer zo klein','Twee keer zo klein'],1,'Deel dezelfde kracht door vier keer zoveel oppervlakte.','De noemer wordt 4 keer zo groot. De druk wordt 4 keer zo klein.'),
pick('A: 50 N op 10 cm². B: 500 N op 100 cm². Waar is de druk groter?',['Bij A','Bij B','Even groot'],2,'Bereken voor beide p = F / A.','A: 50 / 10 = 5 N/cm². B: 500 / 100 = 5 N/cm². De druk is even groot.'),
met('snow',pick('Je loopt over dun ijs of zachte sneeuw en zakt weg. Wat maakt de druk op de ondergrond het kleinst?',['Op één been gaan staan','Op je hurken gaan zitten','Plat gaan liggen'],2,'Je gewicht blijft gelijk. Wanneer raak je de ondergrond met de grootste oppervlakte?','Als je plat ligt, is de contactoppervlakte het grootst. Bij dezelfde kracht is de druk dan het kleinst.'))],
[numeric('Bereken de druk.','F = 300 N; A = 150 cm²',2,'N/cm²','p = F / A','p = 300 / 150 = 2 N/cm².'),
numeric('Bereken de druk in pascal.','F = 600 N; A = 0,03 m²',20000,'Pa','1 Pa = 1 N/m²; p = F / A.','p = 600 / 0,03 = 20 000 Pa.'),
numeric('Bereken de kracht.','p = 4 N/cm²; A = 25 cm²',100,'N','F = p · A','F = 4 × 25 = 100 N.'),
numeric('Bereken de contactoppervlakte.','F = 800 N; p = 20 000 Pa',.04,'m²','A = F / p; Pa is N/m².','A = 800 / 20 000 = 0,04 m².'),
numeric('Een leerling staat stil op twee voeten. Bereken de druk.','m = 60 kg; g = 10 N/kg; per voet 150 cm²',2,'N/cm²','Bereken F = m · g en tel beide contactoppervlakken op.','F = 60 × 10 = 600 N. A = 2 × 150 = 300 cm². p = 600 / 300 = 2 N/cm².'),
numeric('Bereken de kracht op een ondergrond.','p = 30 000 Pa; A = 0,2 m²',6000,'N','F = p · A','F = 30 000 × 0,2 = 6 000 N.'),
numeric('Bereken de druk.','F = 450 N; A = 90 cm²',5,'N/cm²','p = F / A','p = 450 / 90 = 5 N/cm².'),
numeric('Bereken de druk in pascal.','F = 1 200 N; A = 0,4 m²',3000,'Pa','N en m² geven Pa.','p = 1 200 / 0,4 = 3 000 Pa.'),
met('blocks',numeric('Een doos staat op de vloer. Bereken de druk op de vloer.','m = 15 kg; g = 10 N/kg; A = 600 cm²',.25,'N/cm²','Reken eerst de massa om naar kracht: F = m · g.','F = 15 × 10 = 150 N. p = 150 / 600 = 0,25 N/cm².')),
numeric('Bereken de kracht.','p = 2,5 N/cm²; A = 80 cm²',200,'N','F = p · A','F = 2,5 × 80 = 200 N.'),
numeric('Bereken de contactoppervlakte.','F = 900 N; p = 3 N/cm²',300,'cm²','A = F / p','A = 900 / 3 = 300 cm².'),
numeric('Iemand zit op een stoel met vier poten. Bereken de druk onder de poten.','F = 800 N (persoon en stoel); per poot 4 cm²',50,'N/cm²','Tel de oppervlakte van alle vier poten op.','A = 4 × 4 = 16 cm². p = 800 / 16 = 50 N/cm².'),
numeric('Een auto staat op de weg. Bereken de druk in pascal.','m = 1 000 kg; g = 10 N/kg; vier banden samen 0,05 m²',200000,'Pa','F = m · g. Gebruik A in m², dan krijg je Pa.','F = 1 000 × 10 = 10 000 N. p = 10 000 / 0,05 = 200 000 Pa.')],
[numeric('Reken om naar pascal.','3 N/cm²',30000,'Pa','Van N/cm² naar Pa: × 10 000.','3 × 10 000 = 30 000 Pa.'),
numeric('Reken om naar N/cm².','45 000 Pa',4.5,'N/cm²','Van Pa naar N/cm²: ÷ 10 000.','45 000 / 10 000 = 4,5 N/cm².'),
numeric('Reken de oppervlakte om naar m².','250 cm²',.025,'m²','1 m² = 10 000 cm².','250 / 10 000 = 0,025 m².'),
numeric('Reken de oppervlakte om naar cm².','0,08 m²',800,'cm²','1 m² = 10 000 cm².','0,08 × 10 000 = 800 cm².'),
numeric('Reken om naar pascal.','0,12 N/cm²',1200,'Pa','Vermenigvuldig met 10 000.','0,12 × 10 000 = 1 200 Pa.'),
numeric('Bereken de druk in pascal.','F = 500 N; A = 250 cm²',20000,'Pa','Reken A om naar m², of reken N/cm² achteraf om.','250 cm² = 0,025 m². p = 500 / 0,025 = 20 000 Pa.'),
numeric('Reken om naar pascal.','0,5 N/cm²',5000,'Pa','Van N/cm² naar Pa: × 10 000.','0,5 × 10 000 = 5 000 Pa.'),
numeric('Reken om naar N/cm².','250 000 Pa',25,'N/cm²','Van Pa naar N/cm²: ÷ 10 000.','250 000 / 10 000 = 25 N/cm².'),
numeric('Reken de oppervlakte om naar m².','1 500 cm²',.15,'m²','Deel door 10 000.','1 500 / 10 000 = 0,15 m².'),
numeric('Reken de oppervlakte om naar cm².','0,0025 m²',25,'cm²','Vermenigvuldig met 10 000.','0,0025 × 10 000 = 25 cm².'),
numeric('De weerman noemt de luchtdruk in hectopascal. Reken om naar pascal.','1 013 hPa; 1 hPa = 100 Pa',101300,'Pa','Hecto betekent 100.','1 013 × 100 = 101 300 Pa.'),
numeric('Stoom in een turbine heeft een druk van 40 bar. Hoeveel pascal is dat? (examen)','40 bar; 1 bar = 100 000 Pa',4000000,'Pa','Vermenigvuldig met 100 000.','40 × 100 000 = 4 000 000 Pa.'),
met('bike',numeric('De banden van een racefiets worden opgepompt tot 8 bar. Reken om naar N/cm².','8 bar; 1 bar = 100 000 Pa',80,'N/cm²','Reken eerst om naar Pa. Deel daarna door 10 000.','8 × 100 000 = 800 000 Pa. 800 000 / 10 000 = 80 N/cm².')),
numeric('Bereken de druk in N/cm².','F = 2 000 N; A = 0,01 m²',20,'N/cm²','Reken A eerst om naar cm².','0,01 m² = 100 cm². p = 2 000 / 100 = 20 N/cm².')],
[met('snow',pick('Waarom helpen sneeuwschoenen tegen wegzakken?',['De kracht verdwijnt','Het contactoppervlak wordt groter','De massa wordt kleiner'],1,'Wat verandert er aan F en A?','Bij dezelfde kracht neemt het oppervlak toe, waardoor de druk afneemt.')),
met('foundation',pick('Waarom krijgt een gebouw een brede fundering?',['Om de druk op de grond te verkleinen','Om de zwaartekracht uit te schakelen','Om de druk te vergroten'],0,'Een brede fundering vergroot het contactoppervlak.','De kracht wordt over meer grond verdeeld. p = F / A wordt kleiner.')),
met('knife',pick('Waarom snijdt een scherp mes bij dezelfde kracht gemakkelijker?',['Het oppervlak is groter','De druk is kleiner','Het contactoppervlak is kleiner en de druk groter'],2,'Kijk naar het contactoppervlak van de snede.','Een kleiner snijvlak geeft bij dezelfde kracht een grotere druk.')),
met('dual',pick('Een voertuig krijgt extra banden. Totale kracht gelijk, totale contactoppervlakte groter. Wat gebeurt er?',['Gemiddelde druk neemt af','Gemiddelde druk neemt toe','Druk blijft altijd gelijk'],0,'Gebruik het totale contactoppervlak van alle banden.','Dezelfde kracht over een groter totaal oppervlak geeft een kleinere gemiddelde druk.')),
met('pin',numeric('Een punt wordt smaller. Bereken de nieuwe druk.','F = 20 N; nieuw contactoppervlak = 0,02 cm²',1000,'N/cm²','De druk op de punt is F / A.','p = 20 / 0,02 = 1 000 N/cm².')),
met('pin',pick('Je drukt een punaise met je duim in een prikbord. De punt gaat het bord in, maar de kop gaat niet in je duim. Hoe komt dat?',['De kracht op de punt is groter dan op de kop','De kracht is even groot, maar de punt heeft een veel kleinere oppervlakte','De kop is van zachter metaal'],1,'Je duim duwt op de kop. De punaise duwt met dezelfde kracht op het bord.','De kracht op kop en punt is even groot. De punt is veel kleiner, dus de druk op het bord is veel groter dan de druk op je duim.')),
met('pin',numeric('Je duwt met 20 N op de kop van een punaise. Bereken de druk op je duim.','F = 20 N; oppervlakte van de kop = 1 cm²',20,'N/cm²','p = F / A','p = 20 / 1 = 20 N/cm². Dat voel je, maar het doet geen pijn.')),
met('pin',numeric('Dezelfde punaise. Bereken nu de druk van de punt op het prikbord.','F = 20 N; oppervlakte van de punt = 0,01 cm²',2000,'N/cm²','Dezelfde kracht, een veel kleinere oppervlakte.','p = 20 / 0,01 = 2 000 N/cm². Dat is 100 keer zo groot als op je duim.')),
met('heel',numeric('Een vrouw loopt op naaldhakken. Bij elke stap staat ze even op één hak. Bereken de druk onder de hak.','m = 60 kg; g = 10 N/kg; oppervlakte hak = 1 cm²',600,'N/cm²','F = m · g. Ze staat op één hak.','F = 60 × 10 = 600 N. p = 600 / 1 = 600 N/cm².')),
met('heel',numeric('Een olifant staat op vier poten. Bereken de druk onder de poten.','m = 5 000 kg; g = 10 N/kg; per poot 1 000 cm²',12.5,'N/cm²','F = m · g. Tel de oppervlakte van de vier poten op.','F = 5 000 × 10 = 50 000 N. A = 4 × 1 000 = 4 000 cm². p = 50 000 / 4 000 = 12,5 N/cm².')),
met('heel',pick('In sommige musea mag je niet op naaldhakken lopen. Hoe komt dat?',['Naaldhakken zijn heel zwaar','De hak heeft een heel kleine oppervlakte. De druk is groot en maakt deukjes in de vloer.','Naaldhakken zijn glad'],1,'Vergelijk de druk onder een naaldhak met die onder een olifantenpoot.','De oppervlakte van de hak is heel klein. De druk is dan groter dan onder de poot van een olifant. Een zachte vloer krijgt deukjes.')),
met('bike',numeric('Een racefiets met fietser heeft een massa van 80 kg. De twee banden raken de weg samen met 10 cm². Bereken de druk op de weg.','m = 80 kg; g = 10 N/kg; A = 10 cm²',80,'N/cm²','F = m · g','F = 80 × 10 = 800 N. p = 800 / 10 = 80 N/cm².')),
met('bike',numeric('Een trekker heeft een massa van 6 000 kg. De vier banden raken de akker samen met 6 000 cm². Bereken de druk op de akker.','m = 6 000 kg; g = 10 N/kg; A = 6 000 cm²',10,'N/cm²','F = m · g','F = 6 000 × 10 = 60 000 N. p = 60 000 / 6 000 = 10 N/cm².')),
met('bike',pick('Een trekker heeft brede banden. Een racefiets heeft smalle banden. Waarom heeft de trekker brede banden?',['Zo blijft de druk op de zachte akker klein en zakt hij niet weg','Zo wordt de zwaartekracht op de trekker kleiner','Zo wordt de druk op de akker groter'],0,'De trekker rijdt op zachte grond. De racefiets rijdt op een harde weg.','Brede banden hebben een grote contactoppervlakte. De druk op de akker blijft klein, dus de trekker zakt niet weg. Op een harde weg maakt een grote druk niet uit.')),
met('dual',pick('Een boer zet dubbele banden onder zijn trekker. Wat gebeurt er met de druk op de akker?',['Kleiner: dezelfde kracht over een groter oppervlak','Groter: er zijn meer banden','Gelijk: de trekker is even zwaar'],0,'De trekker wordt bijna niet zwaarder. Wat gebeurt er met A?','De kracht blijft (bijna) gelijk. De contactoppervlakte wordt groter. De druk wordt kleiner.')),
met('dual',numeric('Met dubbele banden raakt dezelfde trekker de akker met 12 000 cm². Bereken de nieuwe druk.','F = 60 000 N; A = 12 000 cm²',5,'N/cm²','p = F / A','p = 60 000 / 12 000 = 5 N/cm². Twee keer zo klein als met enkele banden.')),
pick('Een zuignap blijft aan een raam zitten. Onder de zuignap zit bijna geen lucht meer. Wat drukt de zuignap tegen het raam?',['Lijm in het rubber','De lucht aan de buitenkant','De zwaartekracht'],1,'Aan de buitenkant drukt de lucht. Aan de binnenkant bijna niet.','De lucht buiten drukt op de zuignap. Onder de zuignap is bijna geen tegendruk. Daardoor wordt hij tegen het raam gedrukt.'),
numeric('Onder een zuignap zit bijna geen lucht meer. De lucht buiten drukt met 10 N/cm². Bereken de kracht waarmee de lucht de zuignap tegen het raam drukt.','p = 10 N/cm²; A = 20 cm²',200,'N','F = p · A','F = 10 × 20 = 200 N. Daarom kun je er een handdoek aan hangen.')],
[met('foundation',numeric('Een oude toren in Delft krijgt een nieuwe betonnen fundering. Toren en fundering wegen samen 2 800 kN. Bereken de druk op de ondergrond in pascal. (examen)','F = 2 800 kN; A = 64 m²; 1 kN = 1 000 N',43750,'Pa','Reken kN om naar N. N en m² geven Pa.','F = 2 800 × 1 000 = 2 800 000 N. p = 2 800 000 / 64 = 43 750 Pa.')),
met('blocks',numeric('Op een smalle stenen pilaar ligt een rotsblok van 800 ton. Het blok steunt op ongeveer 4 m². Bereken de druk op de pilaar in pascal. (examen)','m = 800 ton = 800 000 kg; g = 10 N/kg; A = 4 m²',2000000,'Pa','F = m · g. Gebruik A in m².','F = 800 000 × 10 = 8 000 000 N. p = 8 000 000 / 4 = 2 000 000 Pa.')),
met('blocks',pick('Bij de pilaar staat een bord: "de druk is 20 keer de luchtdruk". De luchtdruk is ongeveer 100 000 Pa. Klopt het bord? (examen)',['Ja: 20 × 100 000 Pa = 2 000 000 Pa','Nee: de druk is veel kleiner','Nee: de druk is veel groter'],0,'Je berekende 2 000 000 Pa. Deel door 100 000 Pa.','2 000 000 / 100 000 = 20. Het bord klopt.')),
met('blocks',numeric('Een bed van karton heeft een matras en een bovenplaat van samen 12,5 kg. De bovenplaat rust met 45 cm² op kartonnen stroken. Bereken de druk onder de bovenplaat. Rond af op twee decimalen. (examen)','m = 12,5 kg; g = 10 N/kg; A = 45 cm²',2.78,'N/cm²','F = m · g, daarna p = F / A.','F = 12,5 × 10 = 125 N. p = 125 / 45 ≈ 2,78 N/cm².')),
met('blocks',pick('De kartonnen stroken kunnen 180 N/cm² hebben. Iemand van 650 N gaat op het bed liggen. Houdt het bed het? (examen)',['Ja: de druk is ongeveer 17 N/cm², ver onder 180 N/cm²','Nee: de druk wordt groter dan 180 N/cm²','Dat kun je niet berekenen'],0,'Tel de kracht van persoon en bed op: 650 + 125 N. Deel door 45 cm².','F = 650 + 125 = 775 N. p = 775 / 45 ≈ 17 N/cm². Dat is veel minder dan 180 N/cm².')),
numeric('Een duiker zwemt op 35 m diepte. Het water drukt daar met 35 N/cm² op het glas van zijn duikbril. Bereken de kracht van het water op het glas. (examen)','p = 35 N/cm²; A = 150 cm²',5250,'N','F = p · A','F = 35 × 150 = 5 250 N. Het glas moet dus stevig zijn.'),
met('snow',pick('Iemand van 60 kg staat op twee schoenen van elk 150 cm². Daarna op twee sneeuwschoenen van elk 1 500 cm². Hoeveel keer zo klein is de druk op de sneeuwschoenen?',['5 keer','10 keer','100 keer'],1,'Vergelijk de oppervlaktes. De kracht blijft gelijk.','300 cm² wordt 3 000 cm²: 10 keer zo groot. De druk wordt 10 keer zo klein.')),
met('dual',numeric('Een graafmachine van 20 000 kg staat op twee rupsbanden. Elke rupsband raakt de grond met 2 m². Bereken de druk op de grond in pascal.','m = 20 000 kg; g = 10 N/kg; per rupsband 2 m²',50000,'Pa','F = m · g. Tel beide rupsbanden op.','F = 20 000 × 10 = 200 000 N. A = 2 × 2 = 4 m². p = 200 000 / 4 = 50 000 Pa.')),
met('knife',numeric('Een schaatser van 70 kg staat op één schaats. Het ijzer raakt het ijs met 2 cm². Bereken de druk op het ijs.','m = 70 kg; g = 10 N/kg; A = 2 cm²',350,'N/cm²','F = m · g','F = 70 × 10 = 700 N. p = 700 / 2 = 350 N/cm².'))]
];
let mode='explain',topic=0,index=[0,0,0,0,0],task,solved=false,assisted=false,step=0,lessonTimer=0,c={F1:200,F2:200,A1:100,A2:200},context='blocks',fraction=0,running=false,raf=0,last=0,dirty=false,history=[],inputMode='force',units={A:'cm2',B:'cm2'};
let stats=[0,0,0,0,0];try{const x=JSON.parse(localStorage.getItem('druk_progress'));if(Array.isArray(x)&&(x.length===4||x.length===5)&&x.every(n=>Number.isSafeInteger(n)&&n>=0))stats=x.concat([0]).slice(0,5);}catch{}
function feedback(s,kind='info'){$('feedback').className='ol-feedback is-'+kind;$('feedback').replaceChildren();const p=document.createElement('p');p.textContent=s;$('feedback').append(p);}
function stop(){window.OefenlabAnimatie.cancelFrame(raf);running=false;$('pause').disabled=true;$('pause').textContent='Pauze';}
function stopLesson(){window.OefenlabAnimatie.clear(lessonTimer);lessonTimer=0;$('play').textContent='Afspelen';}
function progress(){$('score').textContent=stats[topic]+' zelfstandig goed';$('progress').textContent='Zelfstandig goed zonder hint of eerdere fout: '+stats.reduce((a,b)=>a+b,0)+'. Opdrachten komen na één ronde terug.';}
/* ---------- tekeningen: elk voorbeeld een eigen, herkenbaar voorwerp en een eigen ondergrond (schematisch) ---------- */
const CTX={
 blocks:{naam:['Proef A','Proef B'],grond:'zand',vorm:['blok','blok'],waarden:[200,100,200,200],brede:true,note:'Vergelijk twee blokken op hetzelfde materiaal.'},
 snow:{naam:['Gewone schoenen','Sneeuwschoenen'],grond:'sneeuw',vorm:['schoen','sneeuwschoen'],waarden:[600,300,600,1200],brede:true,note:'Vergelijk de totale oppervlakte van twee schoenen met die van twee sneeuwschoenen.'},
 foundation:{naam:['Smalle fundering','Brede fundering'],grond:'aarde',vorm:['gebouw','gebouw'],waarden:[100000,10000,100000,40000],brede:true,note:'Vergelijk twee funderingen die dezelfde kracht over een andere oppervlakte verdelen.'},
 knife:{naam:['Stomp mes','Scherp mes'],grond:'kaas',vorm:['mes','mes'],waarden:[20,1,20,.02],punt:true,geenMassa:true,note:'Vergelijk twee contactvlakken onder dezelfde aangelegde kracht. De vorm is schematisch.'},
 pin:{naam:['Brede punt','Smalle punt'],grond:'kurk',vorm:['punaise','punaise'],waarden:[20,1,20,.02],punt:true,geenMassa:true,note:'Vergelijk twee contactvlakken onder dezelfde aangelegde kracht. Een punaise: de kop is breed, de punt is smal.'},
 heel:{naam:['Naaldhak','Olifantenpoot'],grond:'hout',vorm:['hak','olifant'],waarden:[600,1,50000,4000],klein:true,note:'Een vrouw van 60 kg staat even op één naaldhak. Een olifant van 5 000 kg staat op vier poten. Welke druk is groter?'},
 bike:{naam:['Racefiets','Trekker'],grond:'akker',vorm:['fietswiel','trekkerwiel'],waarden:[800,10,60000,6000],klein:true,note:'Fiets met fietser: 80 kg op twee smalle banden. Trekker: 6 000 kg op vier brede banden. A is steeds de totale oppervlakte van alle banden.'},
 dual:{naam:['Enkele banden','Dubbele banden'],grond:'akker',vorm:['band1','band2'],waarden:[60000,6000,60000,12000],brede:true,note:'Dezelfde trekker op enkele en op dubbele banden. Zo zakt hij minder diep weg in de akker.'}
};
const GROND={zand:['#e8dfcc','#cdbd9c','url(#pZand)'],sneeuw:['#e9f3fc','#ffffff','url(#pSneeuw)'],aarde:['#d9c3a0','#a9875c','url(#pAarde)'],kaas:['#f7df8f','#e2b94b','url(#pKaas)'],kurk:['#dcb98c','#b98c58','url(#pKurk)'],hout:['#e6c99c','#b98a52','url(#pHout)'],akker:['#cfb48a','#8a6a40','url(#pAkker)']};
const DONKER={zand:'#b9a47e',sneeuw:'#b9d4ea',aarde:'#8d6c43',kaas:'#c99b2c',kurk:'#9c7140',hout:'#a77a45',akker:'#7a5a33'};
const DRUK_ASSETS='druk-beeld/';
const DRUK_MATERIAAL=['zand','sneeuw','aarde','kaas','kurk','hout','akker','metaal'];
const DRUK_FOTO={
  schoen:['boot',174,105,.5],
  sneeuwschoen:['sneeuwschoen',258,103,.5],
  gebouw:['huis',143,124,.5],
  hak:['naaldhak',172,127,.1],
  olifant:['olifantenpoot',171,188,.5],
  fietswiel:['fietswiel',196,173,.5],
  trekkerwiel:['trekkerwiel',210,205,.5],
  band1:['band-enkel',148,189,.32],
  band2:['band-dubbel',230,189,.5]
};
const drukBeeldGeladen=new Map();
const svgNS='http://www.w3.org/2000/svg';
function laadDrukBeelden(){
  const bestanden=new Set([...DRUK_MATERIAAL,...Object.values(DRUK_FOTO).map(v=>v[0])]);
  const defs=$('scene').querySelector('defs');
  for(const naam of bestanden){
    const src=DRUK_ASSETS+naam+'.webp',foto=new Image();
    foto.onload=()=>{
      if(!foto.naturalWidth||!foto.naturalHeight)return;
      if(DRUK_MATERIAAL.includes(naam)){
        const isMetaal=naam==='metaal',w=isMetaal?192:400,h=isMetaal?120:105;
        const patroon=document.createElementNS(svgNS,'pattern');
        const attrs={id:'druk-textuur-'+naam,patternUnits:'userSpaceOnUse',width:w,height:h,y:isMetaal?0:295};
        for(const [k,v] of Object.entries(attrs))patroon.setAttribute(k,v);
        const raster=document.createElementNS(svgNS,'image');
        for(const [k,v] of Object.entries({href:src,x:isMetaal?0:22,y:0,width:isMetaal?w:356,height:h,preserveAspectRatio:'xMidYMid slice'}))raster.setAttribute(k,v);
        patroon.append(raster);defs.append(patroon);
      }
      drukBeeldGeladen.set(naam,{src,w:foto.naturalWidth,h:foto.naturalHeight});
      if(!running)draw();
    };
    foto.src=src;
  }
}
function drukMateriaal(naam,terugval){
  return drukBeeldGeladen.has(naam)?'url(#druk-textuur-'+naam+')':terugval;
}
function drukFotoVorm(vorm,x,y,cw,o){
  const cfg=DRUK_FOTO[vorm];
  if(!cfg)return o;
  const [naam,maxW,maxH,anchorX]=cfg,beeld=drukBeeldGeladen.get(naam);
  if(!beeld)return o;
  const factor=Math.min(maxW/beeld.w,maxH/beeld.h),w=beeld.w*factor,h=beeld.h*factor;
  const steunhoogte=vorm==='gebouw'?22:0,laag=y-steunhoogte;
  const foto=`<image href="${beeld.src}" x="${x-anchorX*w}" y="${laag-h}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet"${vorm==='hak'?` transform="rotate(-8 ${x} ${laag})"`:''} aria-hidden="true"/>`;
  const fundering=steunhoogte?`<rect x="${x-cw/2}" y="${laag}" width="${cw}" height="${steunhoogte}" fill="url(#gBeton)" stroke="#55647e" stroke-width="2"/><path d="M${x-cw/2+4} ${laag+4} H${x+cw/2-4}" stroke="#edf0f3" opacity=".8" fill="none"/>`:'';
  // De foto vervormt niet met de instelling. De contactmarkeringen blijven binnen de werkelijke steun.
  if(vorm==='band2'){
    const c=Math.min(cw/2,w*.33),a=x-w*.25,b=x+w*.25;
    return {s:fundering+foto,top:laag-h,contacten:[[a-c/2,a+c/2],[b-c/2,b+c/2]]};
  }
  const deel={schoen:.75,sneeuwschoen:.84,hak:.10,olifant:.68,fietswiel:.15,trekkerwiel:.72,band1:.60}[vorm];
  return {s:fundering+foto,top:laag-h,cw:deel?Math.min(cw,w*deel):cw};
}
function drukContacten(vorm,x,y,breedte){
  const vector=VORM[vorm](x,y,breedte);
  const object=drukFotoVorm(vorm,x,y,vector.cw??breedte,vector);
  const cw=object.cw??breedte;
  return {...object,contacten:object.contacten??[[x-cw/2,x+cw/2]]};
}
const VORM={
 blok(x,y,w){return {s:`<rect x="${x-w/2}" y="${y-70}" width="${w}" height="70" rx="6" fill="${drukMateriaal('metaal','url(#gBlok)')}" stroke="#55647e" stroke-width="2"/><path d="M${x-w/2+8} ${y-62} H${x+w/2-8}" stroke="#ffffff" stroke-opacity=".7" stroke-width="3" stroke-linecap="round"/>`,top:y-70};},
 schoen(x,y,w){const l=Math.max(70,w),a=x-l/2,b=x+l/2;return {s:`<path d="M${a} ${y} H${b} V${y-10} H${a} Z" fill="#3b2c22"/><path d="M${a+2} ${y-10} V${y-58} Q${a+2} ${y-70} ${a+16} ${y-70} H${a+l*.42} Q${a+l*.5} ${y-44} ${b-18} ${y-36} Q${b} ${y-32} ${b} ${y-10} Z" fill="#8a5a3c" stroke="#5b3a26" stroke-width="2"/><path d="M${a+l*.44} ${y-58} l14 6 M${a+l*.48} ${y-50} l14 6 M${a+l*.53} ${y-43} l14 5" stroke="#f3e6d4" stroke-width="2.5" stroke-linecap="round"/>`,top:y-70};},
 sneeuwschoen(x,y,w){const sch=VORM.schoen(x,y-10,Math.min(120,w*.55));let lijnen='';for(let k=1;k<6;k++)lijnen+=`<line x1="${x-w/2+k*w/6}" y1="${y-9}" x2="${x-w/2+k*w/6}" y2="${y-1}" stroke="#d8ecf6" stroke-width="1.5"/>`;return {s:`<rect x="${x-w/2}" y="${y-10}" width="${w}" height="10" rx="5" fill="#2f6f8f" stroke="#1f4c63" stroke-width="2"/>${lijnen}`+sch.s,top:sch.top};},
 gebouw(x,y,w){const r=y-22;return {s:`<rect x="${x-w/2}" y="${r}" width="${w}" height="22" fill="url(#gBeton)" stroke="#55647e" stroke-width="2"/><rect x="${x-50}" y="${r-80}" width="100" height="80" fill="#c98166" stroke="#8c4f3a" stroke-width="2"/><path d="M${x-60} ${r-80} L${x} ${r-118} L${x+60} ${r-80} Z" fill="#6b4a3f" stroke="#4a322a" stroke-width="2"/><rect x="${x-38}" y="${r-64}" width="22" height="22" fill="#dcebf7" stroke="#8c4f3a"/><rect x="${x+16}" y="${r-64}" width="22" height="22" fill="#dcebf7" stroke="#8c4f3a"/><rect x="${x+14}" y="${r-34}" width="22" height="34" fill="#7d4a35"/>`,top:r-118,pijl:[r-150,r-84]};},
 mes(x,y,w){const cw=w/4;return {s:`<rect x="${x-26}" y="${y-160}" width="52" height="44" rx="8" fill="#6b4a3f" stroke="#4a322a" stroke-width="2"/><circle cx="${x-10}" cy="${y-138}" r="3" fill="#d9c7a8"/><circle cx="${x+10}" cy="${y-138}" r="3" fill="#d9c7a8"/><path d="M${x-30} ${y-116} H${x+30} L${x+cw/2} ${y} H${x-cw/2} Z" fill="${drukMateriaal('metaal','url(#gMetaal)')}" stroke="#55647e" stroke-width="2"/><path d="M${x-22} ${y-108} L${x-cw/2+2} ${y-6}" stroke="#ffffff" stroke-opacity=".75" stroke-width="2"/>`,top:y-160,cw};},
 punaise(x,y,w){const cw=w/4,sw=Math.max(10,cw);return {s:`<path d="M${x-sw/2} ${y-70} V${y-34} L${x-cw/2} ${y} H${x+cw/2} L${x+sw/2} ${y-34} V${y-70} Z" fill="${drukMateriaal('metaal','url(#gMetaal)')}" stroke="#55647e" stroke-width="2"/><path d="M${x-48} ${y-70} Q${x-48} ${y-104} ${x} ${y-106} Q${x+48} ${y-104} ${x+48} ${y-70} Z" fill="#d03a3a" stroke="#8c1f1f" stroke-width="2"/><path d="M${x-30} ${y-86} Q${x-22} ${y-98} ${x-4} ${y-100}" stroke="#ffffff" stroke-opacity=".7" stroke-width="4" fill="none" stroke-linecap="round"/>`,top:y-106,cw};},
 hak(x,y,cw){return {s:`<path d="M${x-cw/2} ${y} H${x+cw/2} L${x+8} ${y-76} H${x-8} Z" fill="#2b1b22"/><path d="M${x-10} ${y-76} L${x-14} ${y-112} Q${x-4} ${y-118} ${x+12} ${y-112} Q${x+40} ${y-96} ${x+78} ${y-66} Q${x+110} ${y-42} ${x+148} ${y-38} Q${x+160} ${y-32} ${x+150} ${y-26} L${x+108} ${y-24} Q${x+60} ${y-36} ${x+12} ${y-74} Z" fill="#b3263a" stroke="#6e1422" stroke-width="2"/><path d="M${x+4} ${y-108} Q${x+40} ${y-88} ${x+80} ${y-60}" stroke="#ffffff" stroke-opacity=".5" stroke-width="3" fill="none"/>`,top:y-118,cw};},
 olifant(x,y,cw){const w=Math.max(60,cw),t=w*.9,L=x-t/2,R=x+t/2;let nagels='';for(const k of [-1,0,1])nagels+=`<path d="M${x+k*w*.3-10} ${y-1} Q${x+k*w*.3} ${y-16} ${x+k*w*.3+10} ${y-1}" fill="#f1ead8" stroke="#8a8478" stroke-width="1.5"/>`;const lijf=`M${L} ${y-104} C${L-8} ${y-168} ${x+10} ${y-204} ${x+178} ${y-200} V${y-118} Q${x+130} ${y-100} ${R} ${y-112}`;return {s:`<path d="M${L} ${y-140} Q${L+4} ${y-50} ${x-w/2} ${y} H${x+w/2} Q${R-4} ${y-50} ${R} ${y-140} Z" fill="url(#gHuid)" stroke="#5f5f6b" stroke-width="2"/><path d="${lijf} L${R} ${y-104} H${L} Z" fill="url(#gHuid)"/><path d="${lijf}" fill="none" stroke="#5f5f6b" stroke-width="2"/><path d="M${L+8} ${y-80} q${t/4} 8 ${t/2} 0 M${L+12} ${y-56} q${t/4} 8 ${t/2} 0 M${L+6} ${y-32} q${t/4} 8 ${t/2} 0" stroke="#6f6f7b" stroke-width="1.5" fill="none"/>${nagels}`,top:y-200,cw,pijl:[y-246,y-196]};},
 fietswiel(x,y,cw){const r=60,cy=y-r+1;let spaken='';for(let k=0;k<12;k++){const a=k*Math.PI/6;spaken+=`<line x1="${x}" y1="${cy}" x2="${x+Math.cos(a)*(r-6)}" y2="${cy+Math.sin(a)*(r-6)}" stroke="#8a95a6" stroke-width="1.2"/>`;}return {s:`<circle cx="${x}" cy="${cy}" r="${r}" fill="none" stroke="#1f2328" stroke-width="5"/><circle cx="${x}" cy="${cy}" r="${r-5}" fill="none" stroke="#b8c4d6" stroke-width="3"/>${spaken}<circle cx="${x}" cy="${cy}" r="6" fill="#55647e"/><path d="M${x} ${cy} L${x-14} ${cy-84} M${x-14} ${cy-78} L${x+150} ${cy-70} M${x-10} ${cy-62} L${x+130} ${cy-4}" stroke="#2563c9" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M${x-14} ${cy-84} L${x-18} ${cy-98} Q${x-40} ${cy-104} ${x-44} ${cy-88} Q${x-46} ${cy-76} ${x-34} ${cy-74}" stroke="#1f2328" stroke-width="5" fill="none" stroke-linecap="round"/>`,top:cy-86,cw,pijl:[cy-120,y-8]};},
 trekkerwiel(x,y,cw){const r=88,cy=y-r+4;let nokken='';for(let k=0;k<18;k++){const a=k*Math.PI/9,c=Math.cos(a),s=Math.sin(a);nokken+=`<line x1="${x+c*(r-4)}" y1="${cy+s*(r-4)}" x2="${x+c*(r+4)}" y2="${cy+s*(r+4)}" stroke="#1b1d20" stroke-width="12"/>`;}const sb=r+16,a1=Math.PI*1.08,a2=Math.PI*1.92;return {s:`<path d="M${x+Math.cos(a1)*sb} ${cy+Math.sin(a1)*sb} A${sb} ${sb} 0 0 1 ${x+Math.cos(a2)*sb} ${cy+Math.sin(a2)*sb}" stroke="#3c8d40" stroke-width="12" fill="none" stroke-linecap="round"/>${nokken}<circle cx="${x}" cy="${cy}" r="${r-12}" fill="none" stroke="#2b2e33" stroke-width="26"/><circle cx="${x}" cy="${cy}" r="${r-26}" fill="#f2c230" stroke="#b58a12" stroke-width="2"/><circle cx="${x}" cy="${cy}" r="20" fill="#d9a514" stroke="#b58a12" stroke-width="2"/><circle cx="${x}" cy="${cy}" r="6" fill="#55647e"/>`,top:cy-r-22,cw,pijl:[cy-r-50,y-8]};},
 band1(x,y,w){return VORM.banden(x,y,w,1);},
 band2(x,y,w){return VORM.banden(x,y,w,2);},
 banden(x,y,w,n){const gap=n>1?8:0,bw=(w-gap)/n;let s=`<rect x="${x-w/2-14}" y="${y-92}" width="${w+28}" height="12" rx="3" fill="#55647e"/>`;for(let k=0;k<n;k++){const bx=x-w/2+k*(bw+gap);let profiel='';for(let r=y-140;r<y-4;r+=14)profiel+=`<path d="M${bx+6} ${r} L${bx+bw/2} ${r+7} L${bx+bw-6} ${r}" stroke="#4a4e55" stroke-width="3" fill="none"/>`;s+=`<rect x="${bx}" y="${y-150}" width="${bw}" height="150" rx="16" fill="#2b2e33" stroke="#15171a" stroke-width="2"/>${profiel}`;}s+=`<rect x="${x-14}" y="${y-168}" width="28" height="20" fill="#55647e"/><path d="M${x-70} ${y-212} H${x+70} V${y-168} H${x-70} Z" fill="#3c8d40" stroke="#25602a" stroke-width="2"/><rect x="${x-50}" y="${y-204}" width="100" height="10" rx="3" fill="#2c6b30"/>`;const contacten=Array.from({length:n},(_,k)=>{const a=x-w/2+k*(bw+gap);return [a,a+bw];});return {s,top:y-212,pijl:[y-262,y-216],contacten};}
};
function draw(){$('stepText').hidden=mode!=='explain';const mask=mode==='practice',focus=mode==='explain'?step:-1,ctx=mask&&task&&CTX[task.ctx]?task.ctx:context,C=CTX[ctx]||CTX.blocks,cc=mask&&task&&task.ctx&&CTX[task.ctx]?{F1:C.waarden[0],A1:C.waarden[1],F2:C.waarden[2],A2:C.waarden[3]}:c,g=GROND[C.grond];let s='';
[1,2].forEach((n,i)=>{const x=200+i*400,F=cc['F'+n],A=cc['A'+n],p=pressure(F,A),r=Math.sqrt(A/Math.max(cc.A1,cc.A2)),w=80+150*r,kl=4+146*r,d=fraction*44*Math.min(1,Math.log10(1+p/1000)/4.5),y=295+d,vorm=C.vorm[i],o=drukContacten(vorm,x,y,C.klein?kl:w),pijl=o.pijl||[Math.max(64,Math.min(120,o.top-70)),o.top-8];
s+=`<text x="${x}" y="32" text-anchor="middle" class="label">${mask&&!task?.ctx?'Proef '+(i?'B':'A'):C.naam[i]}</text>`;
s+=`<rect x="${i*400+22}" y="295" width="356" height="105" rx="4" fill="${g[0]}"/><rect x="${i*400+22}" y="295" width="356" height="105" rx="4" fill="${drukMateriaal(C.grond,g[2])}"/><line x1="${i*400+22}" y1="295" x2="${i*400+378}" y2="295" stroke="${g[1]}" stroke-width="3"/>`;
for(const [a,b] of o.contacten)if(d>0)s+=`<path d="M${a-3} 295 Q${a} ${295+d*.2} ${a} ${y} H${b} Q${b} ${295+d*.2} ${b+3} 295 Z" fill="${DONKER[C.grond]}"/>`;
s+=o.s;
s+=`<line x1="${x}" y1="${pijl[0]}" x2="${x}" y2="${pijl[1]}" stroke="#ffffff" stroke-width="${focus===1?11:8}" stroke-linecap="round" opacity=".85"/><line x1="${x}" y1="${pijl[0]}" x2="${x}" y2="${pijl[1]}" stroke="#c2410c" stroke-width="${focus===1?7:4}" marker-end="url(#forceArrow)"/><text x="${x+12}" y="${pijl[0]+16}" class="forceLabel" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">F = ${mask?'?':fmt(F)+' N'}</text>`;
for(const [a,b] of o.contacten)s+=`<line x1="${a}" y1="${y}" x2="${b}" y2="${y}" stroke="#1d4fd8" stroke-width="${focus===2?8:5}" stroke-linecap="${b-a<12?'round':'butt'}"/>`;s+=`<text x="${x}" y="365" text-anchor="middle" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">A = ${mask?'?':fmt(A)+' cm²'}</text><text x="${x}" y="425" text-anchor="middle">${mask?'Gebruik de opdrachtgegevens':'p = '+fmt(p/10000)+' N/cm²'}</text>`;
});$('drawing').innerHTML=s;$('scene').setAttribute('aria-label',mask?'Schematische illustratie: '+C.naam.join(' en ')+'. Gebruik de gegevens in de opdracht.':`${C.naam[0]}: ${fmt(c.F1)} newton op ${fmt(c.A1)} vierkante centimeter. ${C.naam[1]}: ${fmt(c.F2)} newton op ${fmt(c.A2)} vierkante centimeter.`);$('caption').textContent=mask?'De tekening is alleen een illustratie; de getallen staan in de opdracht.':'Oranje pijl: kracht. Blauwe markering: contact met de ondergrond. De getallen geven de totale contactoppervlakte; de tekening is niet op schaal.';$('readout').textContent=mask?'Kies de juiste formule en gebruik passende eenheden.':`A: ${fmt(pressure(c.F1,c.A1))} Pa · B: ${fmt(pressure(c.F2,c.A2))} Pa`;$('conversion').hidden=topic!==2||mask;$('conversion').innerHTML='1 m² = <b>10 000 cm²</b><br>1 N/cm² = <b>10 000 Pa</b>';$('animate').disabled=mask||dirty;$('saveTrial').disabled=dirty;}
function lesson(){ $('theory').innerHTML='<p>'+lessons[topic][0]+'</p>';$('stepText').textContent=`${step+1}/4 — ${lessons[topic][step]}`;if(window.OefenlabUitleg)OefenlabUitleg.wissel($('drawing'),draw,topic+'/'+step);else draw();}
function newTask(){task=bank[topic][index[topic]%bank[topic].length];solved=false;assisted=$('level').value==='help';$('question').textContent=task.q;$('given').textContent=task.g;$('scaffold').textContent=assisted?task.h:'Werk zelfstandig. Je mag een rekenmachine gebruiken.';$('answer').value='';$('answer').hidden=!!task.choices;$('choice').hidden=!task.choices;$('answerLabel').hidden=!!task.choices;$('answerLabel').textContent='Antwoord in '+(task.unit||'')+' (zonder eenheid)';$('choice').replaceChildren(new Option('Kies een antwoord',''));if(task.choices)task.choices.forEach((v,i)=>$('choice').add(new Option(v,String(i))));$('check').disabled=false;feedback('Lees de opdracht. Gebruik bij decimalen een komma of punt; geen duizendtalscheiding.');draw();progress();}
function setMode(m){stop();stopLesson();mode=m;fraction=0;['practice','free','explain'].forEach(x=>{$('panel-'+x).hidden=x!==m;$('tab-'+x).setAttribute('aria-selected',String(x===m));$('tab-'+x).tabIndex=x===m?0:-1;});$('historyBox').hidden=m!=='free'||!history.length;if(m==='practice')newTask();else if(m==='explain'){step=0;lesson();feedback('Speel de vier uitlegstappen af of ga zelf stap voor stap.');}else{feedback('Verander een instelling en kies Pas proef toe.');draw();}progress();}
function select(t){topic=t;stop();stopLesson();fraction=0;step=0;$('sceneTitle').textContent=topics[t];$('goal').textContent=goals[t];document.querySelectorAll('.topic').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===t)));if(mode==='practice')newTask();else lesson();progress();}
function markDirty(){dirty=true;stop();stopLesson();draw();feedback('Je instellingen zijn gewijzigd. Kies Pas proef toe om de berekening en tekening bij te werken.');}
function apply(){const mult=inputMode==='mass'?10:1,F1=parse($('forceA').value)*mult,F2=$('sameForce').checked?F1:parse($('forceB').value)*mult,A1=parse($('areaA').value)*(units.A==='m2'?10000:1),A2=parse($('areaB').value)*(units.B==='m2'?10000:1);if(![F1,F2,A1,A2].every(Number.isFinite)||F1<0||F2<0||F1>1e8||F2>1e8||A1<1e-6||A2<1e-6||A1>1e8||A2>1e8){feedback('Gebruik geldige getallen: kracht 0–100 000 000 N en oppervlakte 0,000001–100 000 000 cm². Typ grote getallen zonder punt, bijvoorbeeld 20000 of 20 000.','bad');return false;}c={F1,F2,A1,A2};$('forceB').value=String(F2/mult).replace('.',',');dirty=false;fraction=0;stop();draw();feedback('Proef bijgewerkt. Vergelijk de druk en bekijk het schematische indrukken.','good');return true;}
function frame(t){if(!running)return;fraction=Math.min(1,fraction+(t-last)/4000);last=t;draw();if(fraction<1)raf=window.OefenlabAnimatie.frame(frame);else stop();}
function animate(){if(dirty||mode==='practice')return;stop();fraction=0;if(matchMedia('(prefers-reduced-motion: reduce)').matches){fraction=1;draw();return;}running=true;last=window.OefenlabAnimatie.now();$('pause').disabled=false;raf=window.OefenlabAnimatie.frame(frame);}
function historyRender(){$('history').innerHTML=history.map((v,i)=>`<tr><th>${i+1}</th><td>${fmt(v.F1)} / ${fmt(v.F2)} N</td><td>${fmt(v.A1)} / ${fmt(v.A2)} cm²</td><td>${fmt(pressure(v.F1,v.A1))} / ${fmt(pressure(v.F2,v.A2))} Pa</td></tr>`).join('');$('historyBox').hidden=mode!=='free'||!history.length;}
$('topics').innerHTML=topics.map((t,i)=>`<button class="topic" aria-pressed="${i===0}" data-topic="${i}"><b>${i+1}</b><span>${t}</span></button>`).join('');document.querySelectorAll('[data-topic]').forEach(b=>b.onclick=()=>select(Number(b.dataset.topic)));const tabs=[...document.querySelectorAll('[data-tab]')];tabs.forEach((b,i)=>{b.onclick=()=>setMode(b.dataset.tab);b.onkeydown=e=>{let j=i;if(e.key==='ArrowRight')j=(i+1)%3;else if(e.key==='ArrowLeft')j=(i+2)%3;else if(e.key==='Home')j=0;else if(e.key==='End')j=2;else return;e.preventDefault();tabs[j].click();tabs[j].focus();};});
$('check').onclick=()=>{if(solved)return;const val=task.choices?($('choice').value===''?NaN:Number($('choice').value)):parse($('answer').value);if(!Number.isFinite(val)){feedback('Vul eerst een geldig antwoord in.','bad');return;}const marge=task.choices||topic===2?.001:.05,ruw=String($('answer').value).trim(),punt=!task.choices&&/^[1-9]\d{0,2}\.\d{3}$/.test(ruw)&&Math.abs(Number(ruw.replace('.',''))-task.answer)<=Math.abs(task.answer)*.05;if(!task.choices&&val===0&&task.answer!==0||Math.abs(val-task.answer)>Math.max(1e-9,Math.abs(task.answer)*marge)){assisted=true;feedback(punt?'Nog niet goed. Een punt lezen we als komma: '+ruw+' is '+ruw.replace('.',',')+'. Typ '+ruw.replace('.','')+'.':'Nog niet goed. Controleer de formule, totale oppervlakte en eenheden.','bad');return;}solved=true;$('check').disabled=true;if(!assisted){stats[topic]++;try{localStorage.setItem('druk_progress',JSON.stringify(stats));}catch{}}feedback('Goed! '+task.sol,'good');progress();};$('answer').onkeydown=e=>{if(e.key==='Enter')$('check').click();};$('hint').onclick=()=>{assisted=true;feedback(task.h);};$('solution').onclick=()=>{assisted=true;solved=true;$('check').disabled=true;feedback(task.sol);};$('next').onclick=()=>{index[topic]++;newTask();};$('level').onchange=()=>{assisted=true;$('scaffold').textContent=$('level').value==='help'?task.h:'Kies Volgende voor een nieuwe zelfstandige opdracht.';};
$('step').onclick=()=>{stopLesson();step=Math.min(3,step+1);lesson();};$('restart').onclick=()=>{stopLesson();step=0;lesson();};$('play').onclick=()=>{if(lessonTimer){stopLesson();return;}if(step===3)step=0;lesson();$('play').textContent='Pauze uitleg';lessonTimer=window.OefenlabAnimatie.interval(()=>{step++;lesson();if(step===3)stopLesson();},6500);};
$('animate').onclick=animate;$('pause').onclick=()=>{if(running){window.OefenlabAnimatie.cancelFrame(raf);running=false;$('pause').textContent='Verder';}else{running=true;last=window.OefenlabAnimatie.now();$('pause').textContent='Pauze';raf=window.OefenlabAnimatie.frame(frame);}};$('reset').onclick=()=>{stop();fraction=0;draw();};$('apply').onclick=apply;
['forceA','forceB','areaA','areaB'].forEach(id=>$(id).oninput=markDirty);$('sameForce').onchange=()=>{$('forceB').disabled=$('sameForce').checked;markDirty();};
['A','B'].forEach(k=>$('unit'+k).onchange=()=>{const val=parse($('area'+k).value),next=$('unit'+k).value;if(Number.isFinite(val))$('area'+k).value=String(val*(units[k]==='cm2'&&next==='m2'?.0001:units[k]==='m2'&&next==='cm2'?10000:1));units[k]=next;markDirty();});
$('inputMode').onchange=()=>{const next=$('inputMode').value;['A','B'].forEach(k=>{const v=parse($('force'+k).value);if(Number.isFinite(v))$('force'+k).value=String(v*(inputMode===next?1:next==='mass'?.1:10));$('forceLabel'+k).textContent=next==='mass'?'Massa (kg)':'Kracht (N)';});inputMode=next;markDirty();};
$('context').onchange=()=>{context=$('context').value;const C=CTX[context]||CTX.blocks,pointed=!!C.geenMassa;if(pointed&&inputMode==='mass'){$('inputMode').value='force';$('inputMode').onchange();}$('inputMode').disabled=pointed;$('contextNote').textContent=C.note;const v=C.waarden,zelfde=v[0]===v[2];$('sameForce').checked=zelfde;$('forceB').disabled=zelfde;['A','B'].forEach((k,i)=>{$('force'+k).value=String(v[i*2]/(inputMode==='mass'?10:1)).replace('.',',');$('area'+k).value=String(v[i*2+1]).replace('.',',');$('unit'+k).value='cm2';units[k]='cm2';});apply();};
$('saveTrial').onclick=()=>{if(dirty)return;history.push({...c});if(history.length>5)history.shift();historyRender();feedback('Vergelijking toegevoegd aan de tabel.');};$('clearTrials').onclick=()=>{history=[];historyRender();feedback('De vergelijkingstabel is leeg.');};
document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();stopLesson();}});
/* ---------- leerpad: één ronde = alle opgaven van een onderwerp, hulp past zich aan (LABSTIJL §5) ----------
   Een laag om de bestaande oefeningen heen. Zonder ronde (en in de tests) werkt alles zoals voorheen. */
const SUPPORT=['full','medium','none'],SUP_LABEL={full:'Met hulp',medium:'Minder hulp',none:'Zelfstandig'};
const PAD_DESC=['Wat gebeurt er met de druk als kracht of oppervlakte verandert?','Bereken p = F / A, F = p · A en A = F / p.','Van N/cm² naar Pa en terug, en hPa en bar.','Punaise, naaldhak en olifant, racefiets en trekker, zuignap.','Opgaven met meer stappen, deels uit echte examens.'];
const PAD_EX=['twee keer zoveel kracht: twee keer zoveel druk','p = F / A','1 N/cm² = 10 000 Pa','druk klein houden of juist groot maken','gegevens → F = m · g → p = F / A'];
let ronde=null,pad={},vrijOef=false;
try{const p=JSON.parse(localStorage.getItem('druk-voortgang')||'{}');if(p&&typeof p==='object')pad=p;}catch{}
const bewaarPad=()=>{try{localStorage.setItem('druk-voortgang',JSON.stringify(pad));}catch{}};
const esc=t=>String(t).replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
const info=(label,html)=>'<details class="info"><summary aria-label="'+esc(label)+'"><span aria-hidden="true">?</span></summary><div>'+html+'</div></details>';
const rondeLen=t=>Math.min(6,bank[t].length),beheerst=t=>rondeLen(t)-1;
const inRonde=()=>mode==='practice'&&ronde&&!ronde.klaar,inVrij=()=>mode==='practice'&&!ronde&&vrijOef;
function oefStaat(){
 const oef=mode==='practice',leeg=oef&&(!ronde||ronde.klaar)&&!inVrij();
 $('leerpad').hidden=!leeg;$('taakblok').hidden=leeg;$('rondekop').hidden=!(inRonde()||inVrij());$('topics').hidden=oef&&!inVrij();document.body.classList.toggle('leerpad-actief',leeg);
 ['level'].forEach(id=>$(id).hidden=!!inRonde());document.querySelector('label[for="level"]').hidden=!!inRonde();
 $('hint').hidden=false;
 if(leeg)(ronde?renderResultaat:renderLeerpad)();else if(inRonde())rondeUI();
 else if(inVrij()){$('rondekop').innerHTML='<span>Vrij oefenen · zonder ronde en zonder leerpad</span><span class="grow"></span><button type="button" class="link" id="stop">Naar het leerpad</button>';$('stop').onclick=()=>{vrijOef=false;oefStaat();};$('next').textContent='Volgende';$('next').className='ol-btn-ghost';}
}
function renderLeerpad(){
 const next=topics.find((t,i)=>!(pad[i]&&pad[i].mastered))||topics[topics.length-1];
 $('leerpad').innerHTML='<div class="kop"><h2>Leerpad</h2>'+info('Hoe werkt de hulp?','<p>Je begint <b>Met hulp</b>: de hint staat bij de opgave.</p><p>Gaat het goed, dan krijg je <b>Minder hulp</b> (de hint zit achter een knop) en daarna ga je <b>Zelfstandig</b> verder. Maak je een fout, dan krijg je weer meer hulp.</p><p>Kom je er niet uit? Kies <b>Bekijk uitwerking</b>. Die opgave telt dan niet als foutloos.</p>')+'</div>'+
  '<p class="leerpadzin">Werk van boven naar beneden. Je begint met veel hulp. Gaat het goed, dan wordt de hulp minder. Maak je een fout, dan krijg je weer meer hulp.</p>'+
  '<ol class="path">'+topics.map((t,i)=>{const p=pad[i]||{};return '<li class="'+(p.mastered?'mastered ':'')+(t===next?'next':'')+'"><span class="lvnum">'+(p.mastered?'✓':i+1)+'</span><div class="lvtxt"><strong>'+t+'</strong><span class="small">'+PAD_DESC[i]+'</span><span class="ex">'+PAD_EX[i]+'</span></div><div class="lvact"><button type="button" class="btn sec" data-start="'+i+'" aria-label="Start '+esc(t)+'">Start</button><span class="small">'+(p.mastered?'beheerst':p.best?'beste: '+p.best+' van '+rondeLen(i):'nog niet gedaan')+'</span></div></li>';}).join('')+'</ol>'+
  '<p class="small">Een ronde is 6 opgaven. Heb je er 5 in één keer goed, dan beheers je het onderwerp. Een volgende ronde gaat verder met nieuwe opgaven. Je voortgang blijft bewaard in deze browser.</p>'+
  '<p class="small">Liever zelf kiezen? <button type="button" class="link" id="vrijOefenen">Oefen vrij, zonder ronde</button>: je kiest zelf het onderwerp en de hulp.</p>';
 $('vrijOefenen').onclick=()=>vrijOefenen();
 $('leerpad').querySelectorAll('[data-start]').forEach(b=>b.onclick=()=>startRonde(+b.dataset.start));
}
function vrijOefenen(){ronde=null;vrijOef=true;if(mode!=='practice')setMode('practice');else newTask();oefStaat();}
function startRonde(t){
 vrijOef=false;if(pad[t]&&Number.isInteger(pad[t].volgende))index[t]=pad[t].volgende%bank[t].length;ronde={level:t,i:0,goed:0,fout:0,hints:0,support:'full',streak:0,res:[],af:false,gepoogd:false,start:index[t]};
 if(mode!=='practice')setMode('practice');select(t);
 try{window.history.replaceState(null,'','#niveau'+(t+1));}catch{}
}
function supportDots(){const i=SUPPORT.indexOf(ronde.support);return '<span class="sup" title="Hoeveel hulp je krijgt">'+[0,1,2].map(k=>'<i class="'+(k<=2-i?'on':'')+'"></i>').join('')+' '+SUP_LABEL[ronde.support]+'</span>';}
function rondeUI(){
 const n=rondeLen(ronde.level);
 $('rondekop').innerHTML='<span>'+(ronde.level+1)+'. '+topics[ronde.level]+' · opgave '+(ronde.i+1)+' van '+n+'</span>'+supportDots()+'<span class="grow"></span><span class="score">'+ronde.goed+' van '+(ronde.i+(ronde.af?1:0))+' foutloos</span><button type="button" class="link" id="stop">Stoppen</button>';
 $('stop').onclick=()=>{ronde=null;try{window.history.replaceState(null,'',location.pathname+location.search);}catch{}oefStaat();};
 $('hint').hidden=ronde.support==='none';
 $('next').textContent=ronde.af?(ronde.i===n-1?'Bekijk je resultaat':'Volgende opgave →'):'Volgende';$('next').className=ronde.af?'ol-btn':'ol-btn-ghost';
}
function adapt(schoon){
 const i=SUPPORT.indexOf(ronde.support);
 if(schoon){ronde.streak++;const nodig=ronde.support==='full'?2:3;if(i<2&&ronde.streak>=nodig){ronde.support=SUPPORT[i+1];ronde.streak=0;return '<div class="fb good">Goed bezig! Bij de volgende opgave krijg je minder hulp: <b>'+SUP_LABEL[ronde.support]+'</b>.</div>';}}
 else{ronde.streak=0;if(i>0){ronde.support=SUPPORT[i-1];return '<div class="fb info">Bij de volgende opgave krijg je weer meer hulp: <b>'+SUP_LABEL[ronde.support]+'</b>.</div>';}}
 return '';
}
function rondeAf(schoon){
 if(!inRonde()||ronde.af)return;
 ronde.af=true;ronde.res.push({ok:schoon,t:task.q});schoon?ronde.goed++:ronde.fout++;
 const melding=adapt(schoon);if(melding)$('feedback').insertAdjacentHTML('afterend','<div id="rondeMelding">'+melding+'</div>');
 rondeUI();
}
function renderResultaat(){
 const t=ronde.level,n=rondeLen(t),m=beheerst(t);
 $('leerpad').innerHTML='<h2>Resultaat: '+topics[t]+'</h2><div class="sumgrid"><div><b>'+ronde.goed+'</b>goed</div><div><b>'+ronde.fout+'</b>met een fout</div><div><b>'+ronde.hints+'</b>hints</div></div>'+
  (ronde.goed>=m?'<div class="fb good"><b>Onderwerp beheerst.</b> Ga verder met het volgende onderwerp.</div>':'<div class="fb bad"><b>Nog niet gehaald.</b> Je hebt '+m+' van de '+n+' opgaven foutloos nodig. Oefen dit onderwerp nog een keer.</div>')+
  '<ul class="reslist">'+ronde.res.map(r=>'<li><span class="mk '+(r.ok?'ok':'no')+'">'+(r.ok?'✓':'✗')+'</span>'+esc(r.t)+'</li>').join('')+'</ul>'+
  '<div class="actions"><button type="button" class="btn" id="naarPad">Naar het leerpad</button><button type="button" class="btn sec" id="nogeens">Nog een keer</button></div>';
 $('naarPad').onclick=()=>{ronde=null;oefStaat();};$('nogeens').onclick=()=>startRonde(ronde.level);
}
/* bestaande functies aanvullen */
{
 const _newTask=newTask;newTask=function(){
  if(inRonde())$('level').value=ronde.support==='full'?'help':'independent';
  _newTask();
  document.getElementById('rondeMelding')?.remove();
  if(inRonde()){
   if(ronde.af&&ronde.taak===task){solved=true;$('check').disabled=true;feedback('Deze opgave heb je al gedaan. Kies Volgende opgave.');}
   else{ronde.taak=task;ronde.af=false;ronde.gepoogd=false;}
   oefStaat();
  }
 };
 const _setMode=setMode;setMode=function(m){
  _setMode(m);
  if(m==='practice'&&inRonde()&&topic!==ronde.level){select(ronde.level);}
  oefStaat();
 };
 document.querySelectorAll('[data-tab]').forEach(b=>{b.onclick=()=>setMode(b.dataset.tab);});
 const _check=$('check').onclick;$('check').onclick=()=>{const voor=solved;_check();
  if(!inRonde()||voor)return;
  if(solved)rondeAf(!ronde.gepoogd);else if(/Nog niet goed/.test($('feedback').textContent))ronde.gepoogd=true;};
 const _hint=$('hint').onclick;$('hint').onclick=()=>{if(inRonde())ronde.hints++;_hint();};
 const _sol=$('solution').onclick;$('solution').onclick=()=>{const voor=solved;_sol();if(inRonde()&&!voor)rondeAf(false);};
 const _next=$('next').onclick;$('next').onclick=()=>{
  if(inRonde()){
   if(!ronde.af){feedback('Maak eerst deze opgave af. Kom je er niet uit? Kies Bekijk uitwerking.');return;}
   ronde.i++;
   if(ronde.i>=rondeLen(ronde.level)){ronde.klaar=true;const p=pad[ronde.level]||{};p.best=Math.max(p.best||0,ronde.goed);p.volgende=(index[ronde.level]+1)%bank[ronde.level].length;if(ronde.goed>=beheerst(ronde.level))p.mastered=true;pad[ronde.level]=p;bewaarPad();document.getElementById('rondeMelding')?.remove();try{window.history.replaceState(null,'',location.pathname+location.search);}catch{}oefStaat();window.scrollTo?.({top:0});return;}
  }
  _next();
 };
}

window.Druk={start:startRonde,vrijOefenen,aantallen:bank.map(b=>b.length),ronde:()=>ronde,model:{pressure,parse},select,mode:setMode,getState:()=>JSON.parse(JSON.stringify({topic,mode,c,task,solved,assisted,stats,fraction,running,dirty,history}))};select(0);setMode('free');{const m=/^#niveau([1-5])$/.exec(location.hash||'');if(m)startRonde(+m[1]-1);}
OefenlabAnimatie.restart=()=>{$('reset').click();if(mode==='explain')$('restart').click();};
laadDrukBeelden();
})();
