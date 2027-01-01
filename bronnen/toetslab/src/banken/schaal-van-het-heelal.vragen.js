/* Vragenbank: Schaal van het heelal
   Eigen vragen bij het lab. Velden: zie banken/LEESMIJ.txt.
   Geen hoofdstuknummers en geen tekst uit een methode. */
TOETSLAB.add({
 id:'schaal-van-het-heelal', vak:'natuurkunde', titel:"Schaal van het heelal", jaren:[1,2,3,4], niveaus:["vmbo-bk", "vmbo-kgt", "havo"],
 omschrijving:"Hoe groot is alles? Van atomen tot sterrenstelsels, met lichttijd en schaalmodellen.",
 leerdoelen:[
  {id:'volgorde',t:"Je kunt voorwerpen in het heelal op volgorde van grootte zetten.",lab:["../natuurkunde/schaal-universum/index.html#uitleg", "Bekijk dit in Schaal van het universum"]},
  {id:'licht',t:"Je kunt uitleggen wat een lichtjaar en de lichttijd zijn.",lab:["../natuurkunde/schaal-universum/index.html#uitleg", "Bekijk dit in Schaal van het universum"]},
  {id:'schaal',t:"Je kunt rekenen met een schaalmodel.",lab:["../natuurkunde/schaal-universum/index.html#uitleg", "Bekijk dit in Schaal van het universum"]},
 ],
 vragen:[
 {id:'su01',rtti:'R',ld:'volgorde',type:'volgorde',q:"Zet op volgorde van klein naar groot.",items:["de maan", "de aarde", "Jupiter", "de zon", "het zonnestelsel", "de Melkweg"],p:2,ftag:'redenering',uitleg:"De Melkweg heeft honderden miljarden sterren. De zon is er één van."},
 {id:'su02',rtti:'R',ld:'volgorde',type:'volgorde',q:"Zet op volgorde van klein naar groot.",items:["een elektron of quark", "een atoomkern", "een atoom", "een cel", "een mier"],p:2,ftag:'redenering',uitleg:"Een atoom is ongeveer 100 000 keer zo groot als zijn kern."},
 {id:'su03',rtti:'R',ld:'volgorde',type:'mc',q:"Wat is de Melkweg?",opts:["het sterrenstelsel waar onze zon bij hoort", "een andere naam voor ons zonnestelsel", "de baan van de maan om de aarde", "een wolk van melkachtig gas om de zon heen"],a:0,p:1,ftag:'begrip',uitleg:"Alle sterren die je met het blote oog ziet, horen bij de Melkweg."},
 {id:'su04',rtti:'T1',ld:'volgorde',type:'jo',q:"Juist of onjuist?",rij:[["De zon is een ster.", true], ["Jupiter is groter dan de aarde.", true], ["De maan is groter dan de aarde.", false], ["De Melkweg is een planeet.", false]],p:4,ftag:'verwisseling',uitleg:"Andere sterren lijken alleen klein omdat ze zo ver weg staan."},
 {id:'su05',rtti:'T1',ld:'volgorde',type:'mc',q:"Wat is het verschil tussen een planeet en een ster?",opts:["Een ster geeft zelf licht, een planeet kaatst licht terug.", "Een planeet geeft zelf licht, een ster kaatst licht terug.", "Een ster draait om een planeet, een planeet draait nooit.", "Een ster is altijd kleiner dan een planeet."],a:0,p:1,ftag:'begrip',uitleg:"Planeten draaien om een ster. De aarde draait om de zon."},

 {id:'su06',rtti:'R',ld:'licht',type:'mc',q:"Wat is een lichtjaar?",opts:["de afstand die licht in één jaar aflegt", "de tijd die licht nodig heeft om de zon te bereiken", "een jaar met extra veel zonlicht op aarde", "de leeftijd van een ster"],a:0,p:1,ftag:'begrip',uitleg:"Het is dus een afstand en geen tijd: ongeveer 9,5 biljoen km."},
 {id:'su07',rtti:'R',ld:'licht',type:'mc',q:"Hoe lang doet zonlicht ongeveer over de reis naar de aarde?",opts:["8 minuten", "1 seconde", "1 dag", "1 jaar"],a:0,p:1,ftag:'begrip',uitleg:"De afstand is ongeveer 150 miljoen km. Licht legt 300 000 km per seconde af."},
 {id:'su08',rtti:'T1',ld:'licht',type:'getal',q:"De maan staat ongeveer 384 000 km van de aarde. Licht legt 300 000 km per seconde af. Hoeveel seconden doet licht erover? Rond af op één decimaal.",a:1.3,tol:0.03,eenheid:"s",fouten:[[0.8, "Je deelde omgekeerd. Deel de afstand door de snelheid."]],p:2,uitleg:"384 000 : 300 000 = 1,28 ≈ 1,3 s."},
 {id:'su09',rtti:'T1',ld:'licht',type:'mc',q:"Een ster staat op 100 lichtjaar. Je kijkt er vanavond naar. Wat zie je?",opts:["hoe de ster 100 jaar geleden was", "hoe de ster er op dit moment uitziet", "hoe de ster er over 100 jaar uitziet", "hoe de ster 100 dagen geleden was"],a:0,p:1,ftag:'begrip',uitleg:"Het licht is 100 jaar onderweg geweest."},
 {id:'su10',rtti:'T2',ld:'licht',type:'open',q:"Een sterrenkundige zegt: ‘Ver weg kijken is terugkijken in de tijd.’ Leg dit uit.",model:"Licht heeft tijd nodig om ons te bereiken. Hoe verder iets weg staat, hoe langer geleden het licht is vertrokken. Je ziet dus hoe het vroeger was.",punten:[["Licht heeft tijd nodig om hier te komen.", 1], ["Je ziet het voorwerp zoals het was toen het licht vertrok.", 1]],p:2,ftag:'redenering',uitleg:"Van verre sterrenstelsels zien we licht van miljarden jaren geleden."},

 {id:'su11',rtti:'T1',ld:'schaal',type:'getal',q:"Je zoomt steeds tien keer verder uit. Je begint met een beeld van 1 m breed. Hoe breed is het beeld na drie stappen?",a:1000,tol:0,eenheid:"m",fouten:[[30, "Elke stap is keer tien, niet plus tien."]],p:2,uitleg:"1 × 10 × 10 × 10 = 1000 m."},
 {id:'su12',rtti:'T1',ld:'schaal',type:'getal',q:"In een model is de aarde een knikker van 1 cm. De zon is in het echt ongeveer 109 keer zo breed als de aarde. Hoe breed is de zon in het model?",a:109,tol:1,eenheid:"cm",p:2,uitleg:"Alles wordt evenveel keer verkleind. De zon is dan ruim een meter breed."},
 {id:'su13',rtti:'T2',ld:'schaal',type:'getal',q:"In hetzelfde soort model is de aarde 1 cm breed. De afstand tot de zon is ongeveer 11 700 keer de breedte van de aarde. Hoeveel meter is dat in het model?",a:117,tol:1,eenheid:"m",fouten:[[11700, "Dit is in cm. Deel door 100."]],p:2,uitleg:"11 700 cm = 117 m. De ruimte is dus vooral leeg."},
 {id:'su14',rtti:'T1',ld:'schaal',type:'mc',q:"In een boek staan alle planeten dicht naast elkaar op één bladzijde. Wat klopt er niet aan zo’n tekening?",opts:["De afstanden zijn veel te klein getekend.", "De planeten staan in de verkeerde volgorde.", "De zon hoort niet bij het zonnestelsel.", "De planeten hebben in het echt geen kleur."],a:0,p:1,ftag:'begrip',uitleg:"Zou je afstand en grootte allebei goed tekenen, dan zijn de planeten bijna onzichtbaar."},
 {id:'su15',rtti:'T2',ld:'schaal',type:'getal',niv:['vmbo-kgt', 'vmbo-gt', 'havo'],q:"Een ruimtesonde vliegt met 17 km/s. Hoeveel km legt hij in één uur af?",a:61200,tol:0,eenheid:"km",fouten:[[1020, "Dit is in één minuut. Doe nog keer 60."]],p:2,uitleg:"17 × 3600 = 61 200 km."},
 {id:'bij1',rtti:"T1",ld:"schaal",type:"getal",q:"Op een poster is 1 cm in het echt 1 000 000 km. De zon is op de poster 1,4 cm breed. Hoeveel km is de zon in het echt?",a:1400000,tol:14000,eenheid:"km",uitleg:"1,4 × 1 000 000 = 1 400 000 km."}
 ]
});
