/* Vragenbank: De stad (aardrijkskunde, onderbouw)
   Eigen vragen bij het lab De stad. Velden: zie banken/LEESMIJ.txt.
   Geen hoofdstuknummers en geen tekst uit een methode. */
(function(){
const LAB=['../aardrijkskunde/de-stad/index.html',"Oefen dit in De stad"];

TOETSLAB.add({
 id:'de-stad', vak:'aardrijkskunde', titel:"De stad", jaren:[1,2], niveaus:['vmbo-gt','havo'],
 omschrijving:"Hoe steden groeien, wijken herkennen, verstedelijking in de wereld en gentrificatie.",
 leerdoelen:[
  {id:'opbouw',t:"Je kunt wijken in een Nederlandse stad herkennen en vertellen uit welke tijd ze komen.",lab:LAB},
  {id:'groei',t:"Je kunt uitleggen hoe en waarom steden groeien.",lab:LAB},
  {id:'wereld',t:"Je kunt verstedelijkingsgraad, verstedelijkingstempo en primate city gebruiken om landen te vergelijken.",lab:LAB},
  {id:'wonen',t:"Je kunt uitleggen hoe zelfbouwwijken en gentrificatie ontstaan en voor wie ze gevolgen hebben.",lab:LAB},
 ],
 vragen:[
 /* ---------- opbouw ---------- */
 {id:'ds01',rtti:'R',ld:'opbouw',type:'volgorde',q:"Zet de wijken in volgorde van oud naar nieuw.",items:["binnenstad met grachten", "arbeiderswijk van rond 1900", "flatwijk uit de jaren zestig", "wijk met woonerven uit de jaren tachtig"],ftag:'redenering',uitleg:"Zo ligt de volgorde vaak ook van het centrum naar de rand."},
 {id:'ds02',rtti:'T1',ld:'opbouw',type:'koppel',q:"Koppel het kenmerk aan de wijk.",paren:[["smalle, kromme straten", "oude binnenstad"], ["lange flats met gras ertussen", "wijk uit de jaren zestig"], ["bochtige straatjes om te spelen", "woonerf"], ["grote hallen bij de snelweg", "bedrijventerrein"]],p:4,ftag:'verwisseling',uitleg:"Aan straten, gebouwen en groen kun je zien uit welke tijd een wijk komt."},
 {id:'ds03',rtti:'T2',ld:'opbouw',type:'mc',q:"In een wijk staan 250 gebouwen. Daarvan zijn er 240 tussen 1960 en 1980 gebouwd. Welke vraag kun je met deze gegevens níet beantwoorden?",opts:["Zijn de bewoners tevreden met hun wijk?", "Is de wijk na de oorlog gebouwd?", "Is er weinig bijgebouwd na 1980?", "Is de wijk in korte tijd gebouwd?"],a:0,ftag:'aflezen',uitleg:"Bouwjaren vertellen iets over gebouwen, niet over wat bewoners vinden."},
 /* ---------- groei ---------- */
 {id:'ds04',rtti:'R',ld:'groei',type:'mc',q:"Waarom werden er rond 1900 veel arbeiderswijken gebouwd?",opts:["Er kwamen veel mensen naar de stad om te werken.", "Er kwamen veel toeristen naar de stad.", "Boeren wilden dichter bij hun land wonen.", "De stadsmuren moesten worden versterkt."],a:0,ftag:'redenering',uitleg:"Fabrieken en havens hadden veel arbeiders nodig. Die moesten ergens wonen."},
 {id:'ds05',rtti:'T1',ld:'groei',type:'jo',q:"Juist of onjuist?",rij:[["Steden groeien vaak van het centrum naar buiten.", true], ["Na de Tweede Wereldoorlog was er een tekort aan woningen.", true], ["Een kaart met gebouwen van nu laat ook alle gesloopte huizen zien.", false]],p:2,ftag:'begrip',uitleg:"Gesloopte huizen staan niet op zo’n kaart. Er stonden vroeger dus ook huizen die je op de kaart niet ziet."},
 {id:'ds06',rtti:'T2',ld:'groei',type:'mc',q:"Een gemeente kan 1000 woningen bouwen in de stad of in een weiland aan de rand. Wat is een goed argument voor bouwen in de stad?",opts:["Er blijft meer natuur en landbouwgrond over.", "Er is in de stad altijd meer ruimte.", "Bewoners in de stad vinden drukte nooit erg.", "Bouwen in de stad is altijd goedkoper."],a:0,ftag:'redenering',uitleg:"Bouwen in de stad spaart grond. Het kan wel lastiger en duurder zijn."},
 /* ---------- wereld ---------- */
 {id:'ds07',rtti:'R',ld:'wereld',type:'koppel',q:"Koppel het begrip aan de betekenis.",paren:[["verstedelijkingsgraad", "deel van de mensen dat in een stad woont"], ["verstedelijkingstempo", "hoe snel dat deel groeit"], ["primate city", "stad die veel groter is dan alle andere in het land"]],p:3,ftag:'verwisseling',uitleg:"Graad gaat over hoeveel, tempo over hoe snel."},
 {id:'ds08',rtti:'T1',ld:'wereld',type:'getal',q:"In een land wonen 50 miljoen mensen. Daarvan wonen er 20 miljoen in een stad. Wat is de verstedelijkingsgraad?",a:40,tol:0.001,eenheid:"%",fouten:[[20, "Dit is het aantal miljoenen. Deel het door het hele aantal inwoners."], [250, "Je hebt andersom gedeeld."]],uitleg:"20 : 50 × 100 = 40%."},
 {id:'ds09',rtti:'T1',ld:'wereld',type:'mc',q:"Land A: 60% in 1960 en 96% in 2025. Land B: 14% in 1960 en 64% in 2025. Wat klopt?",opts:["A heeft de hoogste graad en B het hoogste tempo.", "A heeft de hoogste graad en het hoogste tempo.", "B heeft de hoogste graad en A het hoogste tempo.", "A en B hebben hetzelfde tempo."],a:0,ftag:'aflezen',uitleg:"A: 36 procentpunt erbij. B: 50 procentpunt erbij."},
 /* ---------- wonen ---------- */
 {id:'ds10',rtti:'T1',ld:'wonen',type:'volgorde',q:"Zet in de goede volgorde: hoe een zelfbouwwijk ontstaat en beter wordt.",items:["Mensen trekken naar de stad voor werk.", "Er zijn te weinig betaalbare woningen.", "Mensen bouwen zelf een huis op vrije grond.", "De stad legt later water, riolering en wegen aan."],ftag:'redenering',uitleg:"Een zelfbouwwijk ontstaat uit een tekort aan woningen en kan daarna steeds beter worden."},
 {id:'ds11',rtti:'T1',ld:'wonen',type:'mc',q:"In een oude wijk komen dure koffiezaken en worden huizen opgeknapt. De huren stijgen. Wie vertrekt waarschijnlijk het eerst?",opts:["huurders met een laag inkomen", "eigenaren van een café", "mensen die net een duur huis hebben gekocht", "de gemeente"],a:0,ftag:'redenering',uitleg:"Zij kunnen de hogere huur niet betalen."},
 {id:'ds12',rtti:'I',ld:'wonen',type:'open',q:"Een gemeente wil een oude wijk opknappen. Een bewoner is bang dat hij weg moet. Een winkelier is juist blij. Leg van allebei uit waarom.",model:"De bewoner is bang dat de huur stijgt en dat hij die niet meer kan betalen. De winkelier verwacht nieuwe klanten met meer geld.",punten:[["De bewoner vreest een hogere huur of gedwongen verhuizing.", 1], ["De winkelier verwacht meer of rijkere klanten.", 1]],p:2,uitleg:"Een verandering in een wijk is voor iedereen anders. Dat hangt af van iemands belang."},
 ]
});
})();
