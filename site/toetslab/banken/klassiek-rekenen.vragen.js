/* Vragenbank: Klassiek rekenen
   Eigen vragen bij het lab. Velden: zie banken/LEESMIJ.txt.
   Geen hoofdstuknummers en geen tekst uit een methode. */
TOETSLAB.add({
 id:'klassiek-rekenen', vak:'wiskunde', titel:"Klassiek rekenen", jaren:[1,2], niveaus:["vmbo-bk", "vmbo-gt", "havo"],
 omschrijving:"Cijferen, staartdelen, breuken, priemgetallen, de negenproef en worteltrekken op papier.",
 leerdoelen:[
  {id:'cijfer',t:"Je kunt op papier optellen, aftrekken en vermenigvuldigen.",lab:["../rekenen/klassiek-cijferen.html", "Oefen dit bij Cijferen op ruitjespapier"]},
  {id:'staart',t:"Je kunt een staartdeling maken.",lab:["../rekenen/staartdelen.html?tab=uitleg", "Oefen dit bij Staartdelen"]},
  {id:'breuk',t:"Je kunt met breuken rekenen.",lab:["../rekenen/klassieke-breuken.html", "Oefen dit bij Breuken, klassiek"]},
  {id:'priem',t:"Je kunt getallen ontbinden in priemfactoren.",lab:["../rekenen/priemgetallen.html?tab=uitleg", "Oefen dit bij Priemgetallen en ontbinden"]},
  {id:'proef',t:"Je kunt een antwoord controleren met de negenproef en de elfproef.",lab:["../rekenen/getalproeven.html", "Oefen dit bij Negenproef en elfproef"]},
  {id:'wortel',t:"Je kunt een wortel benaderen zonder rekenmachine.",lab:["../rekenen/worteltrekken.html", "Oefen dit bij Worteltrekken"]},
 ],
 vragen:[
 {id:'kr01',rtti:'R',ld:'cijfer',type:'getal',q:"Reken uit op papier: 486 + 357.",a:843,tol:0,fouten:[[733, "Je vergat de tientallen en honderdtallen te onthouden."]],p:1,uitleg:"6 + 7 = 13: 3 opschrijven, 1 onthouden. 8 + 5 + 1 = 14. 4 + 3 + 1 = 8."},
 {id:'kr02',rtti:'T1',ld:'cijfer',type:'getal',q:"Reken uit op papier: 5003 − 1467.",a:3536,tol:0,fouten:[[4464, "Je trok steeds het kleinste cijfer van het grootste af. Je moet lenen."]],p:2,uitleg:"Je leent bij de 5, over de nullen heen. Controle: 3536 + 1467 = 5003."},
 {id:'kr03',rtti:'T1',ld:'cijfer',type:'getal',q:"Reken uit op papier: 47 × 36.",a:1692,tol:0,fouten:[[423, "Je vergat de nul bij het tweede deelproduct."]],p:2,uitleg:"47 × 6 = 282 en 47 × 30 = 1410. Samen 1692."},
 {id:'kr04',rtti:'T1',ld:'cijfer',type:'mc',q:"Bij 47 × 36 reken je eerst 47 × 6. Waarom schuif je bij de volgende regel één plaats op?",opts:["De 3 betekent 30, dus je rekent 47 × 30.", "Anders past het antwoord niet op het ruitjespapier.", "Elke regel moet één cijfer langer zijn dan de vorige.", "De 3 is een oneven getal en de 6 is even."],a:0,p:1,ftag:'begrip',uitleg:"Veel mensen zetten daar eerst een nul neer."},
 {id:'kr05',rtti:'T2',ld:'cijfer',type:'getal',niv:['vmbo-kgt', 'vmbo-gt', 'havo'],q:"Reken uit op papier: 208 × 305.",a:63440,tol:0,fouten:[[7280, "Je zette het tweede deelproduct niet ver genoeg naar links."]],p:2,uitleg:"208 × 5 = 1040 en 208 × 300 = 62 400. Samen 63 440."},

 {id:'kr06',rtti:'R',ld:'staart',type:'getal',q:"Maak een staartdeling: 84 : 6.",a:14,tol:0,p:1,uitleg:"6 past 1 keer in 8, rest 2. Haal de 4 bij: 24 : 6 = 4."},
 {id:'kr07',rtti:'T1',ld:'staart',type:'getal',q:"Maak een staartdeling: 1236 : 4.",a:309,tol:0,fouten:[[39, "Je vergat de nul. 4 past 0 keer in 3."]],p:2,uitleg:"12 : 4 = 3. Haal 3 bij: past 0 keer. Haal 6 bij: 36 : 4 = 9."},
 {id:'kr08',rtti:'T1',ld:'staart',type:'getal',q:"Je deelt 100 door 7. Wat is de rest?",a:2,tol:0,fouten:[[14, "Dit is de uitkomst. De rest is wat overblijft."]],p:2,uitleg:"7 × 14 = 98. 100 − 98 = 2."},
 {id:'kr09',rtti:'T1',ld:'staart',type:'getal',q:"Maak een staartdeling: 27 : 4. Geef het antwoord als kommagetal.",a:6.75,tol:0,fouten:[[6.3, "De rest 3 is geen decimaal. Haal een nul bij en deel verder."]],p:2,uitleg:"27 : 4 = 6 rest 3. 30 : 4 = 7 rest 2. 20 : 4 = 5. Dus 6,75."},
 {id:'kr10',rtti:'T1',ld:'staart',type:'volgorde',q:"Welke stappen herhaal je steeds bij een staartdeling? Zet op volgorde.",items:["kijken hoe vaak de deler past", "vermenigvuldigen", "aftrekken", "het volgende cijfer bijhalen"],p:2,ftag:'redenering',uitleg:"Je gaat door tot er geen cijfers meer zijn."},

 {id:'kr11',rtti:'R',ld:'breuk',type:'mc',q:"Reken uit: 1/2 + 1/3.",opts:["5/6", "2/5", "2/6", "1/5"],a:0,p:1,ftag:'begrip',uitleg:"Maak gelijknamig: 3/6 + 2/6 = 5/6. Je telt noemers nooit op."},
 {id:'kr12',rtti:'T1',ld:'breuk',type:'mc',q:"Reken uit: 3/4 × 2/5.",opts:["3/10", "5/9", "15/8", "5/20"],a:0,p:1,ftag:'begrip',uitleg:"Teller × teller en noemer × noemer: 6/20 = 3/10."},
 {id:'kr13',rtti:'T1',ld:'breuk',type:'mc',q:"Reken uit: 2/3 : 4/5.",opts:["5/6", "8/15", "6/5", "1/2"],a:0,p:1,ftag:'begrip',uitleg:"Delen is vermenigvuldigen met het omgekeerde: 2/3 × 5/4 = 10/12 = 5/6."},
 {id:'kr14',rtti:'T1',ld:'breuk',type:'getal',q:"Drie schriften kosten samen € 4,50. Ze zijn allemaal even duur. Hoeveel euro kosten zeven schriften?",a:10.5,tol:0,eenheid:"euro",fouten:[[1.5, "Dit is de prijs van één schrift."]],p:2,uitleg:"Eén schrift kost 4,50 : 3 = € 1,50. Zeven schriften kosten € 10,50. Dit heet de regel van drieën."},
 {id:'kr15',rtti:'T2',ld:'breuk',type:'mc',q:"Welke breuk is het grootst?",opts:["5/7", "2/3", "7/10", "1/2"],a:0,p:1,ftag:'begrip',uitleg:"5/7 ≈ 0,714, 7/10 = 0,7 en 2/3 ≈ 0,667."},

 {id:'kr16',rtti:'R',ld:'priem',type:'mc',q:"Welk getal is een priemgetal?",opts:["23", "21", "27", "1"],a:0,p:1,ftag:'begrip',uitleg:"23 heeft precies twee delers: 1 en 23. Het getal 1 heeft maar één deler."},
 {id:'kr17',rtti:'R',ld:'priem',type:'mc',q:"Hoe zie je snel dat 531 deelbaar is door 3?",opts:["De som van de cijfers is 9 en die is deelbaar door 3.", "Het laatste cijfer is een 1 en dat is oneven.", "Het getal heeft drie cijfers, dus het past door 3.", "Het eerste cijfer is groter dan het laatste."],a:0,p:1,ftag:'begrip',uitleg:"5 + 3 + 1 = 9. Ook 531 is deelbaar door 9."},
 {id:'kr18',rtti:'T1',ld:'priem',type:'mc',q:"Ontbind 60 in priemfactoren.",opts:["2 × 2 × 3 × 5", "2 × 3 × 10", "4 × 3 × 5", "2 × 2 × 15"],a:0,p:1,ftag:'begrip',uitleg:"4, 10 en 15 zijn geen priemgetallen."},
 {id:'kr19',rtti:'T1',ld:'priem',type:'getal',niv:['vmbo-kgt', 'vmbo-gt', 'havo'],q:"Wat is de grootste gemene deler van 24 en 36?",a:12,tol:0,fouten:[[72, "Dit is het kleinste gemene veelvoud."], [6, "6 is een deler, maar er is een grotere."]],p:2,uitleg:"24 = 2·2·2·3 en 36 = 2·2·3·3. Samen: 2·2·3 = 12."},
 {id:'kr20',rtti:'T1',ld:'priem',type:'getal',niv:['vmbo-kgt', 'vmbo-gt', 'havo'],q:"Wat is het kleinste gemene veelvoud van 6 en 8?",a:24,tol:0,fouten:[[48, "Dit is wel een veelvoud, maar niet het kleinste."], [2, "Dit is de grootste gemene deler."]],p:2,uitleg:"Veelvouden van 8: 8, 16, 24. 24 is ook deelbaar door 6."},

 {id:'kr21',rtti:'R',ld:'proef',type:'getal',q:"Tel de cijfers van 4758 op, net zo lang tot je één cijfer overhoudt. Welk cijfer krijg je?",a:6,tol:0,fouten:[[24, "Tel nog een keer op: 2 + 4."]],p:1,uitleg:"4 + 7 + 5 + 8 = 24 en 2 + 4 = 6."},
 {id:'kr22',rtti:'T1',ld:'proef',type:'mc',q:"Iemand rekent 34 × 52 = 1758. Wat zegt de negenproef?",opts:["Het antwoord is zeker fout.", "Het antwoord is zeker goed.", "Het antwoord kan goed zijn.", "De negenproef kan dit niet testen."],a:0,p:1,ftag:'begrip',uitleg:"34 geeft 7 en 52 geeft 7. 7 × 7 = 49 geeft 4. Maar 1758 geeft 3. Het goede antwoord is 1768."},
 {id:'kr23',rtti:'T2',ld:'proef',type:'mc',q:"Iemand schrijft 1786 op in plaats van 1768. Vindt de negenproef deze fout?",opts:["Nee, want de som van de cijfers blijft gelijk.", "Ja, want de cijfers staan in een andere volgorde.", "Ja, want het getal is nu groter dan het moet zijn.", "Nee, want de negenproef werkt alleen bij optellen."],a:0,p:1,ftag:'begrip',uitleg:"Bij verwisselde cijfers helpt de elfproef wel."},
 {id:'kr24',rtti:'T1',ld:'proef',type:'mc',niv:['vmbo-kgt', 'vmbo-gt', 'havo'],q:"Hoe test je of 2728 deelbaar is door 11?",opts:["Van rechts om en om optellen en aftrekken: 8 − 2 + 7 − 2 = 11.", "Alle cijfers optellen: 2 + 7 + 2 + 8 = 19, en dat is oneven.", "Kijken of het laatste cijfer 1 is, want 11 eindigt op een 1.", "Het getal eerst halveren: 2728 : 2 = 1364, en dat is even."],a:0,p:1,ftag:'begrip',uitleg:"De uitkomst 11 is deelbaar door 11, dus 2728 ook: 2728 = 11 × 248."},
 {id:'kr25',rtti:'T1',ld:'proef',type:'mc',q:"De negenproef klopt bij jouw som. Wat weet je nu?",opts:["Het antwoord kan goed zijn, maar zeker is het niet.", "Het antwoord is zeker goed, je bent klaar.", "Het antwoord is zeker fout, je moet opnieuw beginnen.", "Het antwoord is deelbaar door 9."],a:0,p:1,ftag:'begrip',uitleg:"Een fout van precies 9 of een veelvoud daarvan vindt de proef niet."},

 {id:'kr26',rtti:'R',ld:'wortel',type:'getal',niv:['vmbo-kgt', 'vmbo-gt', 'havo'],q:"Hoeveel is √144?",a:12,tol:0,fouten:[[72, "Je nam de helft. Zoek het getal dat keer zichzelf 144 is."]],p:1,uitleg:"12 × 12 = 144."},
 {id:'kr27',rtti:'T1',ld:'wortel',type:'mc',niv:['vmbo-kgt', 'vmbo-gt', 'havo'],q:"Tussen welke twee hele getallen ligt √50?",opts:["tussen 7 en 8", "tussen 5 en 6", "tussen 24 en 26", "tussen 6 en 7"],a:0,p:1,ftag:'begrip',uitleg:"7² = 49 en 8² = 64. √50 ligt net boven 7."},
 {id:'kr28',rtti:'T1',ld:'wortel',type:'getal',niv:['vmbo-kgt', 'vmbo-gt', 'havo'],q:"Hoeveel is √2025?",a:45,tol:0,p:2,uitleg:"40² = 1600 en 50² = 2500. Het antwoord eindigt op 5: 45 × 45 = 2025."},
 {id:'kr29',rtti:'T1',ld:'wortel',type:'mc',niv:['vmbo-kgt', 'vmbo-gt', 'havo'],q:"Je trekt op papier de wortel uit 54756. Hoe verdeel je de cijfers?",opts:["5 | 47 | 56", "54 | 75 | 6", "547 | 56", "5 | 4 | 7 | 5 | 6"],a:0,p:1,ftag:'begrip',uitleg:"Je maakt van rechts af paren. Het eerste groepje mag één cijfer hebben. De uitkomst is 234."},
 {id:'kr30',rtti:'T2',ld:'wortel',type:'getal',niv:['vmbo-kgt', 'vmbo-gt', 'havo'],q:"Een vierkant tuintje heeft een oppervlakte van 196 m². Hoe lang is één zijde?",a:14,tol:0,eenheid:"m",fouten:[[49, "Je deelde door 4. Zoek het getal dat keer zichzelf 196 is."], [98, "Je nam de helft."]],p:2,uitleg:"√196 = 14, want 14 × 14 = 196."},
 {id:'bij1',rtti:"T1",ld:"cijfer",type:"getal",q:"Reken uit op papier: 604 − 268.",reken:true,a:336,tol:0.000336,eenheid:"",uitleg:"604 − 268 = 336. Controle: 336 + 268 = 604."},
 {id:'bij2',rtti:"T1",ld:"priem",type:"getal",q:"Het getal 30 is het product van drie verschillende priemgetallen. Wat is het grootste priemgetal?",reken:true,a:5,tol:5e-06,eenheid:"",uitleg:"30 = 2 · 3 · 5. Het grootste is 5."},
 {id:'bij3',rtti:"T1",ld:"priem",type:"mc",q:"Precies één van deze getallen is een priemgetal. Welk getal is dat?",opts:["23", "21", "27", "39"],a:0,uitleg:"21 = 3 · 7, 27 = 3 · 9 en 39 = 3 · 13. Alleen 23 heeft precies twee delers."},
 {id:'bij4',rtti:"T2",ld:"proef",type:"mc",q:"Je rekent uit: 34 × 12 = 418. De negenproef: 34 geeft 7, 12 geeft 3, en 7 · 3 = 21 geeft 3. Wat zegt de proef over 418?",opts:["418 geeft 4, dus het antwoord is fout.", "418 geeft 3, dus het antwoord kan goed zijn.", "418 geeft 4, dus het antwoord is goed.", "De proef zegt niets."],a:0,uitleg:"4 + 1 + 8 = 13 en 1 + 3 = 4. Dat is geen 3. Het goede antwoord is 408."}
 ]
});
