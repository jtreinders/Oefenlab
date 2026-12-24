/* Vragenbank: Kaarten lezen (aardrijkskunde, onderbouw)
   Eigen vragen bij het lab Kaarten lezen. Velden: zie banken/LEESMIJ.txt.
   Geen hoofdstuknummers en geen tekst uit een methode. */
(function(){
const LAB=['../aardrijkskunde/kaarten-lezen/index.html',"Oefen dit in Kaarten lezen"];

TOETSLAB.add({
 id:'kaarten-lezen', vak:'aardrijkskunde', titel:"Kaarten lezen", jaren:[1,2], niveaus:['vmbo-gt','havo'],
 omschrijving:"Hoogtelijnen, doorsnedes, schaal en de keuze voor de goede kaart.",
 leerdoelen:[
  {id:'hoogte',t:"Je kunt met hoogtelijnen bepalen hoe hoog een plek ligt en waar het steil is.",lab:LAB},
  {id:'doorsnede',t:"Je kunt een doorsnede bij een hoogtekaart herkennen en uitleggen hoe je er een maakt.",lab:LAB},
  {id:'schaal',t:"Je kunt rekenen met de schaal van een kaart.",lab:LAB},
  {id:'kiezen',t:"Je kunt grootschalige en kleinschalige kaarten onderscheiden en een passende kaart kiezen.",lab:LAB},
 ],
 vragen:[
 /* ---------- hoogte ---------- */
 {id:'kl01',rtti:'R',ld:'hoogte',type:'mc',q:"Wat verbindt een hoogtelijn?",opts:["plekken die even hoog liggen", "plekken die even ver van zee liggen", "de hoogste toppen van een gebied", "plekken met dezelfde bodem"],a:0,ftag:'begrip',uitleg:"Op één hoogtelijn is de hoogte overal gelijk."},
 {id:'kl02',rtti:'T1',ld:'hoogte',type:'mc',q:"Op een kaart staan hoogtelijnen van 40, 50 en 60 meter. Een boerderij ligt tussen de lijnen van 40 en 50. Hoe hoog kan de boerderij liggen?",opts:["46 meter", "38 meter", "54 meter", "60 meter"],a:0,ftag:'aflezen',uitleg:"Tussen twee lijnen ligt de hoogte tussen die twee getallen in."},
 {id:'kl03',rtti:'T1',ld:'hoogte',type:'jo',q:"Juist of onjuist?",rij:[["Liggen hoogtelijnen dicht bij elkaar, dan is het steil.", true], ["Loop je precies langs een hoogtelijn, dan ga je omhoog.", false], ["Een gebied met bijna geen hoogtelijnen is meestal vlak.", true], ["NAP is het hoogste punt van Nederland.", false]],p:2,ftag:'aflezen',uitleg:"NAP is het nulpunt voor hoogtes in Nederland. Langs een hoogtelijn blijf je even hoog."},
 {id:'kl04',rtti:'T2',ld:'hoogte',type:'mc',q:"Twee wandelroutes gaan naar dezelfde top. Route A kruist zes hoogtelijnen in 300 meter. Route B kruist dezelfde zes lijnen in 1500 meter. Welke route is het zwaarst om te lopen?",opts:["route A, want die is steiler", "route B, want die gaat hoger", "route B, want die kruist meer lijnen", "ze zijn even steil"],a:0,ftag:'redenering',uitleg:"Op route A stijg je evenveel in een veel kortere afstand."},
 /* ---------- doorsnede ---------- */
 {id:'kl05',rtti:'R',ld:'doorsnede',type:'mc',q:"Wat zie je op een doorsnede van een landschap?",opts:["het land van opzij, langs een lijn", "het land recht van boven", "alle wegen in een gebied", "de hoogte van alleen de top"],a:0,ftag:'begrip',uitleg:"Je snijdt het land in gedachten door en bekijkt het van opzij."},
 {id:'kl06',rtti:'T1',ld:'doorsnede',type:'volgorde',q:"Zet de stappen in de goede volgorde: een doorsnede tekenen.",items:["Trek op de kaart een lijn van A naar B.", "Kijk waar de lijn de hoogtelijnen kruist.", "Zet bij elke kruising een punt op de goede hoogte.", "Verbind de punten met een vloeiende lijn."],ftag:'redenering',uitleg:"Eerst de lijn, dan de kruisingen, dan de punten en als laatste de verbinding."},
 {id:'kl07',rtti:'T1',ld:'doorsnede',type:'mc',q:"Van A naar B kruis je de hoogtelijnen 20, 40, 60, 40 en 20. Welke vorm heeft de doorsnede?",opts:["een heuvel", "een dal", "een helling die alleen omhoog gaat", "een vlakte"],a:0,ftag:'aflezen',uitleg:"De hoogte gaat eerst omhoog tot 60 en daarna weer omlaag."},
 {id:'kl08',rtti:'I',ld:'doorsnede',type:'open',q:"In een doorsnede van Zuid-Limburg lijkt een helling zo steil als een muur. In het echt fietst iedereen er gewoon omhoog. Leg uit hoe dat kan.",model:"In een doorsnede is de hoogte vaak uitvergroot ten opzichte van de afstand. Daardoor lijkt een helling veel steiler dan in het echt.",punten:[["De hoogte is in de tekening groter gemaakt dan de afstand.", 1], ["Daardoor lijkt de helling steiler dan hij is.", 1]],p:2,uitleg:"Kijk altijd naar de getallen langs beide assen."},
 /* ---------- schaal ---------- */
 {id:'kl09',rtti:'T1',ld:'schaal',type:'getal',q:"Een kaart heeft schaal 1 : 50 000. Twee dorpen liggen op de kaart 6 cm uit elkaar. Hoeveel kilometer is dat in het echt?",a:3,tol:0.001,eenheid:"km",fouten:[[300000, "Dit is de afstand in centimeters. Deel door 100 000."], [30, "Je hebt een nul te veel. Deel centimeters door 100 000."], [300, "Je hebt gedeeld door 1000. Van centimeter naar kilometer deel je door 100 000."]],uitleg:"6 × 50 000 = 300 000 cm. Dat is 3 km."},
 {id:'kl10',rtti:'T1',ld:'schaal',type:'getal',q:"Een fietspad is in het echt 2 km lang. Hoeveel centimeter is dat op een kaart met schaal 1 : 25 000?",a:8,tol:0.001,eenheid:"cm",fouten:[[80, "Reken 2 km eerst om: dat is 200 000 cm."], [0.8, "Reken 2 km eerst om: dat is 200 000 cm."]],uitleg:"2 km = 200 000 cm. 200 000 : 25 000 = 8 cm."},
 {id:'kl11',rtti:'R',ld:'schaal',type:'mc',q:"Wat betekent schaal 1 : 10 000?",opts:["1 cm op de kaart is 10 000 cm in het echt", "1 cm op de kaart is 10 000 km in het echt", "10 000 cm op de kaart is 1 cm in het echt", "de kaart is 10 000 cm breed"],a:0,ftag:'begrip',uitleg:"10 000 cm is 100 meter."},
 {id:'kl12',rtti:'T2',ld:'schaal',type:'mc',q:"Je hebt twee kaarten die even groot zijn. Kaart P heeft schaal 1 : 10 000 en kaart Q heeft schaal 1 : 1 000 000. Op welke kaart staat heel Nederland waarschijnlijk?",opts:["op kaart Q", "op kaart P", "op allebei", "op geen van beide"],a:0,ftag:'aflezen',uitleg:"Op Q is elke centimeter 10 km. Zo past een heel land op één blad."},
 /* ---------- kiezen ---------- */
 {id:'kl13',rtti:'T1',ld:'kiezen',type:'koppel',q:"Koppel het doel aan de beste schaal.",paren:[["de weg zoeken in een stadswijk", "1 : 10 000"], ["een fietstocht van dertig kilometer maken", "1 : 50 000"], ["zien welke landen aan Duitsland grenzen", "1 : 10 000 000"]],p:3,ftag:'verwisseling',uitleg:"Hoe groter het gebied, hoe groter het getal achter de dubbele punt."},
 {id:'kl14',rtti:'R',ld:'kiezen',type:'mc',q:"Wat is een grootschalige kaart?",opts:["een kaart van een klein gebied met veel details", "een kaart van een groot gebied met weinig details", "een kaart op heel groot papier", "een kaart van de hele wereld"],a:0,ftag:'verwisseling',uitleg:"Op een grootschalige kaart zijn dingen groot getekend. Je ziet dus een klein gebied."},
 {id:'kl15',rtti:'T2',ld:'kiezen',type:'mc',q:"Op een kaart van Europa staat jouw dorp niet. Wat is de beste verklaring?",opts:["De kaartmaker laat kleine dingen weg, anders wordt de kaart te vol.", "Het dorp bestond nog niet toen de kaart werd gemaakt.", "De kaart is fout.", "Het dorp ligt te laag."],a:0,ftag:'redenering',uitleg:"Weglaten en vereenvoudigen hoort bij het maken van een kaart."},
 {id:'kl16',rtti:'T1',ld:'kiezen',type:'mm',q:"Je zoomt uit op een digitale kaart. Wat gebeurt er? Kies alle goede antwoorden.",opts:["Je ziet een groter gebied.", "Je ziet minder details.", "Het getal achter de dubbele punt van de schaal wordt kleiner.", "Je ziet meer straatnamen."],a:[0, 1],p:2,ftag:'verwisseling',uitleg:"Bij uitzoomen wordt het gebied groter, met minder details. Het schaalgetal wordt groter."},
 ]
});
})();
