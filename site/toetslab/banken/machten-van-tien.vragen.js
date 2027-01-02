/* Vragenbank: Machten van 10
   Eigen vragen bij het lab. Velden: zie banken/LEESMIJ.txt.
   Geen hoofdstuknummers en geen tekst uit een methode. */
TOETSLAB.add({
 id:'machten-van-tien', soorten:true, vak:'wiskunde', titel:"Machten van 10", jaren:[1,2,3,4], niveaus:["vmbo-gt", "havo"],
 omschrijving:"Van atoom tot heelal: machten van 10, voorvoegsels en de wetenschappelijke notatie.",
 leerdoelen:[
  {id:'betekenis',t:"Je kunt een macht van 10 schrijven als gewoon getal en andersom.",lab:["../natuurkunde/schaallab/index.html", "Oefen dit in Machten van 10"]},
  {id:'voorvoegsel',t:"Je kunt voorvoegsels zoals kilo, micro en nano omzetten in machten van 10.",lab:["../natuurkunde/schaallab/index.html", "Oefen dit in Machten van 10"]},
  {id:'notatie',t:"Je kunt een getal in de wetenschappelijke notatie schrijven.",lab:["../natuurkunde/schaallab/index.html", "Oefen dit in Machten van 10"]},
  {id:'vergelijken',t:"Je kunt maten vergelijken met machten van 10.",lab:["../natuurkunde/schaallab/index.html", "Oefen dit in Machten van 10"]},
 ],
 vragen:[
 {id:'mt01',rtti:'T1',ld:'betekenis',type:'getal',q:"Schrijf 10³ als gewoon getal.",a:1000,tol:0,fouten:[[30, "10³ is 10 × 10 × 10, niet 10 × 3."]],p:1,uitleg:"10 × 10 × 10 = 1000. De exponent telt de nullen."},
 {id:'mt02',rtti:'R',ld:'betekenis',type:'getal',q:"Schrijf 10⁰ als gewoon getal.",a:1,tol:0,fouten:[[0, "Elke macht met exponent 0 is 1."]],p:1,uitleg:"10¹ = 10. Eén stap terug is delen door 10: 10⁰ = 1."},
 {id:'mt03',rtti:'T1',ld:'betekenis',type:'getal',q:"Schrijf 10⁻² als kommagetal.",a:0.01,tol:0,fouten:[[-100, "Een negatieve exponent geeft een klein getal, geen negatief getal."], [0.001, "Dit is 10⁻³."]],p:1,uitleg:"10⁻² = 1 : 100 = 0,01."},
 {id:'mt04',rtti:'T1',ld:'betekenis',type:'getal',q:"100 000 = 10 tot de macht … Welk getal hoort op de puntjes?",a:5,tol:0,fouten:[[6, "Tel de nullen nog een keer."]],p:2,uitleg:"Er staan vijf nullen: 10⁵."},
 {id:'mt05',rtti:'T1',ld:'betekenis',type:'getal',q:"0,0001 = 10 tot de macht … Welk getal hoort op de puntjes?",a:-4,tol:0,fouten:[[4, "Het getal is kleiner dan 1, dus de exponent is negatief."], [-3, "Tel de plaatsen achter de komma, ook die van de 1."]],p:2,uitleg:"De 1 staat op de vierde plaats achter de komma: 10⁻⁴."},
 {id:'mt06',rtti:'T1',ld:'betekenis',type:'mc',q:"Welk getal is het kleinst?",opts:["10⁻⁶", "10⁻³", "10⁰", "10²"],a:0,p:1,ftag:'begrip',uitleg:"Hoe verder onder nul de exponent, hoe kleiner het getal."},

 {id:'mt07',rtti:'R',ld:'voorvoegsel',type:'koppel',q:"Koppel de eenheid aan de macht van 10.",paren:[["1 km", "10³ m"], ["1 mm", "10⁻³ m"], ["1 µm", "10⁻⁶ m"], ["1 nm", "10⁻⁹ m"]],p:4,ftag:'verwisseling',uitleg:"Van km naar m, mm, µm en nm is elke stap een factor 1000."},
 {id:'mt08',rtti:'T1',ld:'voorvoegsel',type:'getal',q:"Hoeveel micrometer is 1 mm?",a:1000,tol:0,eenheid:"µm",fouten:[[100, "De stap van mm naar µm is een factor 1000."]],p:2,uitleg:"1 mm = 10⁻³ m en 1 µm = 10⁻⁶ m."},
 {id:'mt09',rtti:'T1',ld:'voorvoegsel',type:'mc',q:"Hoe schrijf je 8 µm in meter?",opts:["8 × 10⁻⁶ m", "8 × 10⁻³ m", "8 × 10⁶ m", "8 × 10⁻⁹ m"],a:0,p:1,ftag:'begrip',uitleg:"Micro betekent miljoenste: 10⁻⁶. Een rode bloedcel is ongeveer zo breed."},
 {id:'mt10',rtti:'T2',ld:'voorvoegsel',type:'getal',q:"Een rode bloedcel is 8 µm breed. Hoeveel rode bloedcellen passen er naast elkaar op 1 mm?",a:125,tol:0,fouten:[[12.5, "1 mm is 1000 µm, niet 100 µm."]],p:2,uitleg:"1000 : 8 = 125."},
 {id:'mt11',rtti:'T2',ld:'voorvoegsel',type:'mc',q:"Welke lengte is het grootst?",opts:["0,3 mm", "30 µm", "3000 nm", "3 × 10⁻⁵ m"],a:0,p:1,ftag:'begrip',uitleg:"In µm: 300, 30, 3 en 30."},

 {id:'mt12',rtti:'T1',ld:'notatie',type:'mc',q:"Welk getal staat goed in de wetenschappelijke notatie?",opts:["4,5 × 10⁶", "45 × 10⁵", "0,45 × 10⁷", "450 × 10⁴"],a:0,p:1,ftag:'begrip',uitleg:"Het getal voor de macht is minstens 1 en kleiner dan 10. Alle vier de getallen zijn even groot."},
 {id:'mt13',rtti:'T1',ld:'notatie',type:'mc',q:"Hoe schrijf je 330 m in de wetenschappelijke notatie?",opts:["3,3 × 10² m", "33 × 10¹ m", "3,3 × 10³ m", "0,33 × 10³ m"],a:0,p:1,ftag:'begrip',uitleg:"De komma schuift twee plaatsen: 330 = 3,3 × 100."},
 {id:'mt14',rtti:'T1',ld:'notatie',type:'mc',q:"Hoe schrijf je 0,0052 in de wetenschappelijke notatie?",opts:["5,2 × 10⁻³", "5,2 × 10³", "52 × 10⁻⁴", "5,2 × 10⁻²"],a:0,p:1,ftag:'begrip',uitleg:"De komma schuift drie plaatsen naar rechts. De exponent is dus −3."},
 {id:'mt15',rtti:'T1',ld:'notatie',type:'getal',q:"Schrijf 6,4 × 10³ als gewoon getal.",a:6400,tol:0,fouten:[[64000, "Schuif de komma drie plaatsen, niet vier."]],p:2,uitleg:"6,4 × 1000 = 6400."},
 {id:'mt16',rtti:'T1',ld:'notatie',type:'getal',q:"De afstand van de aarde naar de zon is 150 000 000 km. Dat is 1,5 × 10 tot de macht … km. Welk getal hoort op de puntjes?",a:8,tol:0,fouten:[[7, "Tel hoeveel plaatsen de komma schuift tot achter de 1."]],p:2,uitleg:"De komma schuift acht plaatsen: 1,5 × 10⁸ km."},

 {id:'mt17',rtti:'T1',ld:'vergelijken',type:'getal',q:"Iets van 10⁵ m is … keer zo lang als iets van 10² m.",a:1000,tol:0,fouten:[[3, "Dit is het verschil van de exponenten. De verhouding is 10³."]],p:2,uitleg:"10⁵ : 10² = 10³ = 1000."},
 {id:'mt18',rtti:'T2',ld:'vergelijken',type:'getal',q:"Een mier is 5 mm lang. Een voetbal is 22 cm breed. Hoeveel mieren passen er naast de bal?",a:44,tol:0,fouten:[[4.4, "Reken 22 cm eerst om naar mm: dat is 220 mm."]],p:2,uitleg:"220 : 5 = 44."},
 {id:'mt19',rtti:'T1',ld:'vergelijken',type:'volgorde',q:"Zet op volgorde van klein naar groot.",items:["een atoom: 10⁻¹⁰ m", "een bacterie: 10⁻⁶ m", "een mens: 10⁰ m", "de aarde: 10⁷ m", "de Melkweg: 10²¹ m"],p:2,ftag:'redenering',uitleg:"Je hoeft alleen de exponenten te vergelijken."},
 {id:'mt20',rtti:'T2',ld:'vergelijken',type:'getal',niv:['havo'],q:"Een planeet heeft een diameter van 1,2 × 10⁷ m. Een andere planeet heeft een diameter van 4,8 × 10⁷ m. Hoeveel keer zo groot is de diameter van de tweede?",a:4,tol:0,fouten:[[0.25, "Je deelde omgekeerd."]],p:2,uitleg:"De machten zijn gelijk: 4,8 : 1,2 = 4."},
 {id:'mt21',rtti:'T2',ld:'vergelijken',type:'open',q:"In een rijtje machten van 10 gaat de exponent steeds met 1 omhoog. Jos zegt: ‘Dan wordt het getal steeds 1 groter.’ Leg uit wat er fout is.",model:"Als de exponent 1 hoger wordt, wordt het getal 10 keer zo groot. Van 10² naar 10³ ga je van 100 naar 1000.",punten:[["Het getal wordt steeds 10 keer zo groot.", 1], ["Een goed voorbeeld, zoals 100 en 1000.", 1]],p:2,ftag:'redenering',uitleg:"Zo kom je in weinig stappen van een atoom bij een sterrenstelsel."},
 {id:'bij1',rtti:"T2",ld:"vergelijken",type:"mc",q:"Een haar is ongeveer 10⁻⁴ m dik en een bacterie is ongeveer 10⁻⁶ m lang. Hoeveel bacteriën passen er naast elkaar op de dikte van een haar?",opts:["100", "2", "10 000", "24"],a:0,uitleg:"10⁻⁴ : 10⁻⁶ = 10² = 100."},
 {id:'bij2',rtti:"I",ld:"betekenis",type:"mc",q:"Waarom is 10⁻³ geen negatief getal?",opts:["Het is 1 gedeeld door 1000, en dat is groter dan 0.", "Het is −1000, maar je laat de min weg.", "Een macht van 10 is altijd groter dan 1.", "Het is 0."],a:0,uitleg:"De min in de exponent zegt dat je deelt door 10³. 1 : 1000 = 0,001. Dat is klein, maar positief."},
 {id:'bij3',rtti:"I",ld:"vergelijken",type:"mc",q:"Een miljoen seconden is ongeveer 12 dagen. Hoe lang is een miljard seconden ongeveer?",opts:["32 jaar", "24 dagen", "4 maanden", "120 dagen"],a:0,uitleg:"Een miljard is 1000 keer een miljoen. 1000 × 12 dagen = 12 000 dagen, en dat is ongeveer 32 jaar."},
 {id:'bij4',rtti:"I",ld:"voorvoegsel",type:"mc",q:"Je zoomt steeds met een factor 10 in, van een tafel van 1 m naar een atoom van 10⁻¹⁰ m. Hoeveel stappen zijn dat?",opts:["10", "100", "9", "10 miljard"],a:0,uitleg:"Elke stap maakt de exponent 1 lager. Van 10⁰ naar 10⁻¹⁰ zijn dat 10 stappen, ook al is het atoom 10 miljard keer zo klein."},
 {id:'bij5',rtti:"I",ld:"notatie",type:"mc",q:"Twee getallen staan in de wetenschappelijke notatie: 9,9 × 10⁵ en 1,1 × 10⁶. Lisa zegt dat het eerste getal groter is, want 9,9 is meer dan 1,1. Wat zeg jij?",opts:["Kijk eerst naar de exponent: het tweede getal is groter.", "Lisa heeft gelijk.", "Ze zijn even groot.", "Dat kun je alleen zien als de exponenten gelijk zijn."],a:0,uitleg:"9,9 × 10⁵ = 990 000 en 1,1 × 10⁶ = 1 100 000. De macht van 10 bepaalt hoe groot het getal ongeveer is."},
 {id:'bij6',rtti:"I",ld:"vergelijken",type:"mc",q:"Je tekent de aarde (10⁷ m) als een knikker van 1 cm. Hoe groot teken je dan de zon (10⁹ m)?",opts:["ongeveer 1 m", "ongeveer 2 cm", "ongeveer 10 cm", "ongeveer 100 m"],a:0,uitleg:"De zon is 10⁹ : 10⁷ = 100 keer zo breed. 100 × 1 cm = 1 m."}
 ]
});
