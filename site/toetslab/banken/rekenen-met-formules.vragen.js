/* Vragenbank: Rekenen met formules
   Eigen vragen bij het lab. Velden: zie banken/LEESMIJ.txt.
   Geen hoofdstuknummers en geen tekst uit een methode. */
TOETSLAB.add({
 id:'rekenen-met-formules', vak:'natuurkunde', titel:"Rekenen met formules", jaren:[3,4], niveaus:["vmbo-bk", "vmbo-kgt", "havo"],
 omschrijving:"De vijf stappen: gegeven, gevraagd, formule, berekening en antwoord.",
 leerdoelen:[
  {id:'gegevens',t:"Je kunt uit een opgave halen wat gegeven is en wat gevraagd wordt.",lab:["../natuurkunde/rekenen-met-formules/index.html", "Oefen dit in Rekenen met formules"]},
  {id:'kiezen',t:"Je kunt een passende formule kiezen.",lab:["../natuurkunde/rekenen-met-formules/index.html", "Oefen dit in Rekenen met formules"]},
  {id:'omschrijven',t:"Je kunt een formule omschrijven.",lab:["../natuurkunde/rekenen-met-formules/index.html", "Oefen dit in Rekenen met formules"]},
  {id:'omrekenen',t:"Je kunt eenheden omrekenen voordat je de formule invult.",lab:["../natuurkunde/rekenen-met-formules/index.html", "Oefen dit in Rekenen met formules"]},
  {id:'uitrekenen',t:"Je kunt een berekening helemaal uitvoeren.",lab:["../natuurkunde/rekenen-met-formules/index.html", "Oefen dit in Rekenen met formules"]},
  {id:'controle',t:"Je kunt controleren of een antwoord klopt.",lab:["../natuurkunde/rekenen-met-formules/index.html", "Oefen dit in Rekenen met formules"]},
 ],
 vragen:[
 {id:'rf01',rtti:'R',ld:'gegevens',type:'volgorde',q:"Zet de stappen van een berekening in de goede volgorde.",items:["gegeven", "gevraagd", "formule", "berekening", "antwoord met eenheid"],p:2,ftag:'redenering',uitleg:"Met vaste stappen vergeet je minder snel iets."},
 {id:'rf02',rtti:'R',ld:'gegevens',type:'koppel',q:"Koppel de grootheid aan het symbool.",paren:[["snelheid", "v"], ["afstand", "s"], ["tijd", "t"], ["massa", "m"]],p:4,ftag:'verwisseling',uitleg:"Let op: de letter m is ook de eenheid meter."},
 {id:'rf03',rtti:'R',ld:'gegevens',type:'koppel',q:"Koppel de grootheid aan de eenheid.",paren:[["kracht", "N"], ["energie", "J"], ["vermogen", "W"], ["spanning", "V"]],p:4,ftag:'verwisseling',uitleg:"N is newton, J is joule, W is watt en V is volt."},
 {id:'rf04',rtti:'T1',ld:'gegevens',type:'mc',q:"Een fietser rijdt met 6 m/s gedurende 20 s. Hoe ver komt hij? Wat is gevraagd?",opts:["de afstand s", "de snelheid v", "de tijd t", "de massa m van de fiets en de fietser samen"],a:0,p:1,ftag:'begrip',uitleg:"‘Hoe ver’ vraagt naar een afstand. De snelheid en de tijd zijn gegeven."},
 {id:'rf05',rtti:'T1',ld:'gegevens',type:'mc',q:"Een lamp van 10 W brandt 2 uur op 230 V. Je wilt weten hoeveel energie de lamp gebruikt. Welk gegeven heb je niet nodig?",opts:["de spanning van 230 V", "het vermogen van 10 W", "de tijd van 2 uur, omgerekend naar seconden", "je hebt alles nodig"],a:0,p:1,ftag:'begrip',uitleg:"E = P × t. In een opgave staat soms een gegeven dat je niet gebruikt."},

 {id:'rf06',rtti:'R',ld:'kiezen',type:'koppel',q:"Koppel wat je wilt uitrekenen aan de formule.",paren:[["snelheid", "s : t"], ["zwaartekracht", "m × g"], ["elektrisch vermogen", "U × I"], ["energie", "P × t"]],p:4,ftag:'verwisseling',uitleg:"Zoek een formule waarin de gegeven én de gevraagde grootheid staan."},
 {id:'rf07',rtti:'T1',ld:'kiezen',type:'mc',q:"Van een blokje weet je de massa en het volume. Wat kun je daarmee uitrekenen?",opts:["de dichtheid", "de snelheid", "de temperatuur van het blokje", "de spanning"],a:0,p:1,ftag:'begrip',uitleg:"ρ = m : V."},
 {id:'rf08',rtti:'T1',ld:'kiezen',type:'mc',q:"Je weet de kracht op een vloer en de oppervlakte waarop die kracht werkt. Welke formule gebruik je voor de druk?",opts:["p = F : A", "p = F × A", "p = A : F", "p = m × g × A"],a:0,p:1,ftag:'begrip',uitleg:"Dezelfde kracht op een kleiner oppervlak geeft een grotere druk."},
 {id:'rf09',rtti:'T1',ld:'kiezen',type:'mc',q:"Je trekt een kist met een kracht van 50 N over 4 m. Welke formule geeft de arbeid?",opts:["W = F × s", "W = F : s", "W = s : F", "W = F × t"],a:0,p:1,ftag:'begrip',uitleg:"Arbeid is kracht keer afstand, als je in de richting van de beweging trekt."},
 {id:'rf10',rtti:'T2',ld:'kiezen',type:'mc',q:"Je wilt het vermogen van een waterkoker weten. Je kent de energie en de tijd. Welke formule past?",opts:["P = E : t", "P = E × t", "P = U : I", "P = t : E"],a:0,p:1,ftag:'begrip',uitleg:"Vermogen is de energie per seconde."},

 {id:'rf11',rtti:'T1',ld:'omschrijven',type:'mc',q:"v = s : t. Hoe reken je s uit?",opts:["s = v × t", "s = v : t", "s = t : v", "s = v + t"],a:0,p:1,ftag:'begrip',uitleg:"Vermenigvuldig links en rechts met t."},
 {id:'rf12',rtti:'T1',ld:'omschrijven',type:'mc',q:"v = s : t. Hoe reken je t uit?",opts:["t = s : v", "t = v : s", "t = s × v", "t = s − v"],a:0,p:1,ftag:'begrip',uitleg:"Controleer met getallen: 6 = 12 : 2, dus 2 = 12 : 6."},
 {id:'rf13',rtti:'T1',ld:'omschrijven',type:'mc',q:"P = U × I. Hoe reken je I uit?",opts:["I = P : U", "I = U : P", "I = P × U", "I = P − U"],a:0,p:1,ftag:'begrip',uitleg:"Deel links en rechts door U."},
 {id:'rf14',rtti:'T1',ld:'omschrijven',type:'mc',q:"ρ = m : V. Hoe reken je V uit?",opts:["V = m : ρ", "V = ρ : m", "V = m × ρ", "V = m − ρ"],a:0,p:1,ftag:'begrip',uitleg:"Eerst m = ρ × V. Daarna deel je door ρ."},
 {id:'rf15',rtti:'T2',ld:'omschrijven',type:'mc',niv:['havo'],q:"De bewegingsenergie is E = ½ · m · v². Hoe reken je v uit?",opts:["v = √(2 · E : m)", "v = 2 · E : m", "v = √(E : (2 · m))", "v = (2 · E : m)²"],a:0,p:1,ftag:'begrip',uitleg:"Eerst v² = 2 · E : m. Daarna neem je de wortel."},

 {id:'rf16',rtti:'T1',ld:'omrekenen',type:'getal',q:"Reken om: 72 km/h = … m/s",a:20,tol:0.01,eenheid:"m/s",fouten:[[259.2, "Je deed keer 3,6. Van km/h naar m/s deel je door 3,6."]],p:2,uitleg:"72 : 3,6 = 20 m/s."},
 {id:'rf17',rtti:'R',ld:'omrekenen',type:'getal',q:"Reken om: 5 minuten = … s",a:300,tol:0,eenheid:"s",p:1,uitleg:"5 × 60 = 300 s."},
 {id:'rf18',rtti:'R',ld:'omrekenen',type:'getal',q:"Reken om: 250 g = … kg",a:0.25,tol:0.0001,eenheid:"kg",fouten:[[2.5, "Deel door 1000, niet door 100."]],p:1,uitleg:"250 : 1000 = 0,25 kg."},
 {id:'rf19',rtti:'T1',ld:'omrekenen',type:'getal',q:"Reken om: 1,5 kW = … W",a:1500,tol:0,eenheid:"W",fouten:[[150, "Kilo betekent 1000, niet 100."]],p:2,uitleg:"1,5 × 1000 = 1500 W."},
 {id:'rf20',rtti:'T1',ld:'omrekenen',type:'getal',q:"Reken om: 40 cm² = … m²",a:0.004,tol:1e-06,eenheid:"m²",fouten:[[0.4, "Je deelde door 100. Bij oppervlakte deel je door 10.000."]],p:2,uitleg:"1 m² = 10.000 cm². 40 : 10.000 = 0,004 m²."},

 {id:'rf21',rtti:'T1',ld:'uitrekenen',type:'getal',q:"Een auto rijdt 300 m in 15 s. Bereken de gemiddelde snelheid.",a:20,tol:0.01,eenheid:"m/s",fouten:[[4500, "Je vermenigvuldigde. Deel de afstand door de tijd."]],p:2,uitleg:"v = s : t = 300 : 15 = 20 m/s."},
 {id:'rf22',rtti:'T1',ld:'uitrekenen',type:'getal',q:"Een tas heeft een massa van 8 kg. Bereken de zwaartekracht. Gebruik g = 10 N/kg.",a:80,tol:0,eenheid:"N",p:2,uitleg:"F = m × g = 8 × 10 = 80 N."},
 {id:'rf23',rtti:'T1',ld:'uitrekenen',type:'getal',q:"Een lamp werkt op 12 V. De stroomsterkte is 0,5 A. Bereken het vermogen.",a:6,tol:0,eenheid:"W",fouten:[[24, "Je deelde. Vermenigvuldig spanning en stroomsterkte."]],p:2,uitleg:"P = U × I = 12 × 0,5 = 6 W."},
 {id:'rf24',rtti:'T2',ld:'uitrekenen',type:'getal',q:"Een fietser rijdt 18 km/h gedurende 2 minuten. Hoeveel meter legt hij af?",a:600,tol:0,eenheid:"m",fouten:[[36, "Reken eerst om naar m/s en naar seconden."], [2160, "De snelheid staat nog in km/h. Reken om naar m/s."]],p:2,uitleg:"18 : 3,6 = 5 m/s en 2 min = 120 s. s = v × t = 5 × 120 = 600 m."},
 {id:'rf25',rtti:'T2',ld:'uitrekenen',type:'getal',q:"Een waterkoker van 2000 W staat 3 minuten aan. Hoeveel energie gebruikt hij, in kJ?",a:360,tol:0,eenheid:"kJ",fouten:[[6000, "Je rekende met minuten. Gebruik seconden."], [360000, "Dit is in J. De vraag is in kJ."]],p:2,uitleg:"E = P × t = 2000 × 180 = 360.000 J = 360 kJ."},
 {id:'rf26',rtti:'T2',ld:'uitrekenen',type:'getal',niv:['vmbo-kgt', 'vmbo-gt', 'havo'],q:"Een kist oefent een kracht van 600 N uit op een oppervlak van 0,20 m². Bereken de druk.",a:3000,tol:0,eenheid:"Pa",fouten:[[120, "Je vermenigvuldigde. Deel de kracht door de oppervlakte."]],p:2,uitleg:"p = F : A = 600 : 0,20 = 3000 Pa."},

 {id:'rf27',rtti:'T1',ld:'controle',type:'mc',q:"Iemand rekent uit dat een wandelaar met 15 m/s loopt. Wat denk je?",opts:["Dat kan niet, want dat is 54 km/h.", "Dat kan, want een wandelaar loopt snel.", "Dat kan, want m/s is altijd kleiner dan km/h.", "Dat kun je nooit zeggen zonder rekenmachine."],a:0,p:1,ftag:'begrip',uitleg:"Een wandelaar loopt ongeveer 1,4 m/s, dus 5 km/h."},
 {id:'rf28',rtti:'R',ld:'controle',type:'mc',q:"Wat hoort er altijd bij het antwoord van een natuurkundige berekening?",opts:["de eenheid", "de naam van degene die het bedacht", "het aantal stappen dat je hebt gebruikt", "een tekening"],a:0,p:1,ftag:'begrip',uitleg:"Zonder eenheid weet niemand wat het getal betekent."},
 {id:'rf29',rtti:'T1',ld:'controle',type:'mc',q:"Met een rekenmachine krijg je 4,666666667 m/s. De gegevens waren 14 m en 3,0 s. Welk antwoord schrijf je op?",opts:["4,7 m/s", "4,666666667 m/s", "5 km/h", "4,67 s"],a:0,p:1,ftag:'begrip',uitleg:"Je antwoord kan niet veel nauwkeuriger zijn dan de gegevens."},
 {id:'rf30',rtti:'T2',ld:'controle',type:'open',q:"Lisa rekent: t = 100 : 2000 = 0,05. Ze schrijft op: ‘De waterkoker staat 0,05 aan.’ Ze moest de tijd uitrekenen met E = 2000 J en P = 100 W. Noem twee fouten.",model:"Lisa heeft de getallen omgedraaid: t = E : P = 2000 : 100 = 20. Ook staat de eenheid seconde er niet bij.",punten:[["Ze heeft omgekeerd gedeeld: het moet E : P zijn.", 1], ["De eenheid (s) ontbreekt.", 1]],p:2,ftag:'redenering',uitleg:"Het goede antwoord is 20 s."},
 {id:'rf31',rtti:'T1',ld:'controle',type:'mc',q:"Je berekent de massa van een fiets en vindt 1500 kg. Wat doe je?",opts:["de berekening en de eenheden nakijken", "het antwoord opschrijven, want je rekende goed", "het antwoord afronden op 2000 kg", "de formule verwisselen voor een andere"],a:0,p:1,ftag:'begrip',uitleg:"Een fiets weegt ongeveer 15 tot 25 kg. Vraag je altijd af of een antwoord kan kloppen."},
 {id:'bij1',rtti:"T1",ld:"omschrijven",type:"mc",q:"F = m × a. Hoe reken je m uit?",opts:["m = F : a", "m = F × a", "m = a : F", "m = F − a"],a:0,uitleg:"Controleer met getallen: 6 = 2 × 3, dus 2 = 6 : 3."}
 ]
});
