/* Vragenbank: Voetafdruk en verborgen water (aardrijkskunde, onderbouw)
   Eigen vragen bij het lab Voetafdruk en verborgen water. Velden: zie banken/LEESMIJ.txt.
   Geen hoofdstuknummers en geen tekst uit een methode. */
(function(){
const LAB=['../aardrijkskunde/voetafdruk/index.html',"Oefen dit in Voetafdruk en verborgen water"];

TOETSLAB.add({
 id:'voetafdruk', vak:'aardrijkskunde', titel:"Voetafdruk en verborgen water", jaren:[1,2], niveaus:['vmbo-gt','havo'],
 omschrijving:"Hoeveel ruimte en water ons leven kost, hier en in andere landen.",
 leerdoelen:[
  {id:'begrippen',t:"Je kunt ecologische voetafdruk, biocapaciteit en draagkracht uitleggen.",lab:LAB},
  {id:'vergelijken',t:"Je kunt de voetafdruk van landen vergelijken, per persoon en in totaal.",lab:LAB},
  {id:'water',t:"Je kunt uitleggen wat verborgen water is en waarom de plek ertoe doet.",lab:LAB},
  {id:'kiezen',t:"Je kunt keuzes voor een kleinere voetafdruk beoordelen.",lab:LAB},
 ],
 vragen:[
 /* ---------- begrippen ---------- */
 {id:'vv01',rtti:'R',ld:'begrippen',type:'koppel',q:"Koppel het begrip aan de betekenis.",paren:[["ecologische voetafdruk", "ruimte die mensen gebruiken"], ["biocapaciteit", "wat de natuur in een jaar kan leveren"], ["watervoetafdruk", "al het water dat nodig is voor wat je gebruikt"]],p:3,ftag:'verwisseling',uitleg:"De voetafdruk is de vraag. De biocapaciteit is het aanbod."},
 {id:'vv02',rtti:'T1',ld:'begrippen',type:'mc',q:"Een meer levert elk jaar 100 ton nieuwe vis. Vissers vangen elk jaar 130 ton. Wat klopt?",opts:["De draagkracht van het meer wordt overschreden.", "De vangst is duurzaam.", "Er komt elk jaar 30 ton vis bij.", "Het meer heeft een reserve."],a:0,ftag:'redenering',uitleg:"Er gaat elk jaar 30 ton meer uit dan erbij komt."},
 {id:'vv03',rtti:'T1',ld:'begrippen',type:'jo',q:"Juist of onjuist?",rij:[["CO₂-uitstoot telt mee in de ecologische voetafdruk.", true], ["Een globale hectare is een maat voor water.", false], ["Ook ruimte in andere landen telt mee in jouw voetafdruk.", true]],p:2,ftag:'begrip',uitleg:"Een globale hectare is een maat voor ruimte. Je gebruikt ook grond in landen waar je eten en kleren vandaan komen."},
 /* ---------- vergelijken ---------- */
 {id:'vv04',rtti:'T1',ld:'vergelijken',type:'getal',q:"Er is 1,5 globale hectare per persoon beschikbaar. In een land gebruikt iedereen gemiddeld 4,5. Hoeveel aardes zijn er nodig als iedereen zo leeft?",a:3,tol:0.01,eenheid:"aardes",fouten:[[6.75, "Je hebt vermenigvuldigd. Deel wat men gebruikt door wat er is."], [0.33, "Je hebt andersom gedeeld."]],uitleg:"4,5 : 1,5 = 3 aardes."},
 {id:'vv05',rtti:'T1',ld:'vergelijken',type:'getal',q:"Een land heeft 20 miljoen inwoners en een voetafdruk van 3 globale hectare per persoon. Hoe groot is de totale voetafdruk in miljoen globale hectare?",a:60,tol:0.001,eenheid:"miljoen gha",fouten:[[23, "Je hebt opgeteld. Vermenigvuldig het aantal inwoners met de voetafdruk per persoon."], [6.67, "Je hebt gedeeld. Vermenigvuldig."]],uitleg:"20 miljoen × 3 = 60 miljoen globale hectare."},
 {id:'vv06',rtti:'T2',ld:'vergelijken',type:'mc',q:"Land A: voetafdruk 5 en biocapaciteit 12 per persoon. Land B: voetafdruk 5 en biocapaciteit 1. Wat is het verschil?",opts:["A houdt natuur over en B gebruikt meer dan het zelf heeft.", "B houdt natuur over en A heeft een tekort.", "Mensen in A leven zuiniger dan in B.", "In A wonen zeker meer mensen."],a:0,ftag:'aflezen',uitleg:"De mensen gebruiken evenveel. Alleen heeft land A veel meer natuur per persoon."},
 /* ---------- water ---------- */
 {id:'vv07',rtti:'R',ld:'water',type:'mc',q:"Voor een kilo rundvlees is veel meer water nodig dan voor een kilo aardappelen. Waar gaat het meeste water bij rundvlees naartoe?",opts:["naar het voer van de koe", "naar het schoonmaken van de stal", "naar het drinken van de koe", "naar het verpakken van het vlees"],a:0,ftag:'redenering',uitleg:"Een koe eet jarenlang gras en ander voer. Dat moet allemaal groeien."},
 {id:'vv08',rtti:'T1',ld:'water',type:'getal',q:"Voor een kop koffie is ongeveer 130 liter water nodig. Iemand drinkt 3 koppen per dag. Hoeveel liter verborgen water is dat in 10 dagen?",a:3900,tol:0.001,eenheid:"liter",fouten:[[390, "Dit is voor één dag. Vermenigvuldig nog met 10."], [1300, "Dit is voor één kop per dag. Reken met 3 koppen."]],uitleg:"130 × 3 × 10 = 3900 liter."},
 {id:'vv09',rtti:'T2',ld:'water',type:'mc',q:"Katoen uit land A groeit op regen. Katoen uit het droge land B krijgt water uit een rivier. Voor allebei is evenveel water nodig. Welke katoen geeft de meeste kans op watertekort?",opts:["de katoen uit land B", "de katoen uit land A", "allebei evenveel", "geen van beide"],a:0,ftag:'redenering',uitleg:"In B is het rivierwater ook nodig voor mensen, andere boeren en natuur."},
 /* ---------- kiezen ---------- */
 {id:'vv10',rtti:'T1',ld:'kiezen',type:'mm',q:"Welke keuzes maken je voetafdruk meestal kleiner? Kies alle goede antwoorden.",opts:["Een telefoon een paar jaar langer gebruiken.", "Vaker bonen eten in plaats van rundvlees.", "Elke maand nieuwe kleren kopen en oude weggooien.", "Minder eten weggooien."],a:[0, 1, 3],p:2,ftag:'begrip',uitleg:"Spullen langer gebruiken en minder verspillen spaart grond, water en energie."},
 {id:'vv11',rtti:'T2',ld:'kiezen',type:'mc',q:"In een arm land is de voetafdruk heel klein. Een politicus zegt: ‘Zo moet iedereen leven.’ Wat is een goede kritische vraag?",opts:["Hebben mensen daar wel genoeg eten, zorg en een goed huis?", "Hoe groot is het land precies?", "Welke taal spreken ze daar?", "Regent het er vaak?"],a:0,ftag:'redenering',uitleg:"Een kleine voetafdruk kan ook armoede betekenen. Een goed leven telt ook."},
 {id:'vv12',rtti:'I',ld:'kiezen',type:'open',q:"Een klasgenoot zegt: ‘Als ik minder vlees eet, maakt dat voor de wereld niets uit.’ Geef één argument dat hem gelijk geeft en één argument dat hem ongelijk geeft.",model:"Gelijk: één persoon heeft maar heel weinig invloed, bedrijven en regeringen kunnen veel meer veranderen. Ongelijk: als veel mensen het doen, is er samen veel minder land en water nodig.",punten:[["Argument voor: het effect van één persoon is klein.", 1], ["Argument tegen: veel mensen samen maken wel verschil.", 1]],p:2,uitleg:"Persoonlijke keuzes en regels van de overheid kunnen elkaar versterken."},
 /* ---------- duurzame ontwikkeling ---------- */
 {id:'vv13',rtti:'R',ld:'kiezen',type:'mc',q:"Wat betekent duurzame ontwikkeling?",opts:["nu goed leven, zonder dat mensen later tekortkomen", "nu zo snel mogelijk rijker worden", "alle natuur met rust laten, ook als mensen honger hebben", "alleen producten uit eigen land kopen"],a:0,ftag:'begrip',uitleg:"Het gaat om mensen nu en om mensen later."},
 {id:'vv14',rtti:'T2',ld:'kiezen',type:'mc',q:"Per persoon is er 1,5 globale hectare. Land A heeft een voetafdruk van 6 en mensen leven er lang en welvarend. Land B heeft een voetafdruk van 1 en veel kinderen gaan er niet naar school. Wat past bij duurzame ontwikkeling?",opts:["A gebruikt minder, B krijgt beter onderwijs en betere zorg.", "A en B gebruiken allebei minder.", "B gaat precies zo leven als A.", "A gaat precies zo leven als B."],a:0,ftag:'redenering',uitleg:"Goed leven en binnen één aarde blijven: elk land heeft een andere opgave."},
 ]
});
})();
