/* Vragenbank: Relativiteit (natuurkunde, vwo bovenbouw)
   Eigen vragen bij het lab Relativiteit (natuurkunde/relativiteit/), één leerdoel per onderdeel van Oefenen.
   Velden: zie banken/LEESMIJ.txt. */
(function(){
const L=['../natuurkunde/relativiteit/index.html?tab=uitleg','Oefen dit bij Relativiteit'];
TOETSLAB.add({
 id:'relativiteit', vak:'natuurkunde', titel:'Relativiteit', jaren:[6], niveaus:['vwo'],
 omschrijving:'Relativiteitsbeginsel en galilei, de lichtsnelheid, gammafactor, tijdrek en lengtekrimp, ruimtetijd en lorentztransformatie, relativistische massa en energie.',
 leerdoelen:[
  {id:'klassiek',t:'Je kunt het relativiteitsbeginsel uitleggen en de galileitransformatie gebruiken.',lab:L},
  {id:'licht',t:'Je kunt uitleggen waarom de lichtsnelheid voor elke waarnemer gelijk is en welke postulaten Einstein koos.',lab:L},
  {id:'gamma',t:'Je kunt de gammafactor berekenen, v uit γ bepalen en uitleggen waarom γ ≥ 1.',lab:L},
  {id:'tijdrek',t:'Je kunt rekenen met tijdrek en lengtekrimp, ook bij muonen.',lab:L},
  {id:'ruimtetijd',t:'Je kunt een ruimtetijddiagram lezen, uitleggen dat gelijktijdigheid relatief is en de lorentztransformatie gebruiken.',lab:L},
  {id:'energie',t:'Je kunt rekenen met relativistische massa en energie en uitleggen waarom deeltjes met massa c niet halen.',lab:L},
 ],
 vragen:[
 {id:'rl01',rtti:'T1',ld:'klassiek',type:'getal',q:'Een Audi (30 m/s) en een Bentley (20 m/s) rijden op t = 0 s naast elkaar langs een agent. Na 4,0 s is de Audi volgens de agent op 120 m. Waar is de Audi volgens de Bentley?',a:40,tol:0.01,eenheid:'m',uitleg:'x\' = x − u·t = 120 − 20 × 4,0 = 40 m.'},
 {id:'rl02',rtti:'R',ld:'klassiek',type:'mc',q:'Welke grootheid kun je in een trein met afgeplakte ramen wél merken?',opts:['een versnelling','een constante snelheid','de afgelegde afstand','je snelheid ten opzichte van het perron'],a:0,uitleg:'Een constante snelheid merk je niet (relativiteitsbeginsel); een versnelling voel je wel.'},
 {id:'rl03',rtti:'T1',ld:'klassiek',type:'getal',q:'Een trein rijdt met 30 m/s. Iemand in de trein gooit een bal met 5,0 m/s naar voren. Hoe snel gaat de bal volgens iemand op het perron (klassiek)?',a:35,tol:0.01,eenheid:'m/s',uitleg:'Galilei: 30 + 5,0 = 35 m/s.'},
 {id:'rl04',rtti:'R',ld:'licht',type:'mc',q:'Een ruimteschip vliegt met 0,5·c naar de aarde en zendt een lichtflits naar voren. Welke snelheid meet iemand op aarde?',opts:['c','1,5·c','0,5·c','dat hangt af van de ether'],a:0,uitleg:'De lichtsnelheid is voor elke waarnemer gelijk, wat de bron ook doet.'},
 {id:'rl05',rtti:'T1',ld:'licht',type:'mc',q:'Wat vonden Michelson en Morley toen ze hun opstelling draaiden?',opts:['geen verschuiving van het interferentiepatroon','een grote verschuiving','een verschuiving die met de seizoenen meeging','dat het patroon verdween'],a:0,uitleg:'Er bleek geen etherwind te zijn. Einstein schafte de ether daarna af.'},
 {id:'rl06',rtti:'T2',ld:'licht',type:'getal',q:'Een vliegtuig vliegt met 200 m/s door stilstaande lucht en maakt een knal. Het geluid gaat met 343 m/s door de lucht. Hoe snel gaat het geluid vóór het vliegtuig volgens de piloot?',a:143,tol:0.01,eenheid:'m/s',uitleg:'343 − 200 = 143 m/s. Voor geluid hangt de gemeten snelheid af van je beweging door de lucht; voor licht niet.'},
 {id:'rl07',rtti:'T1',ld:'gamma',type:'getal',q:'Bereken de gammafactor bij v = 0,80·c.',a:1.667,tol:0.01,eenheid:'',uitleg:'γ = 1/√(1 − 0,80²) = 1/0,60 = 1,67.'},
 {id:'rl08',rtti:'T2',ld:'gamma',type:'getal',q:'Bij een deeltje is γ = 2,0. Hoe snel beweegt het, als deel van c?',a:0.866,tol:0.01,eenheid:'× c',uitleg:'v/c = √(1 − 1/γ²) = √(1 − 0,25) = 0,87.'},
 {id:'rl09',rtti:'T2',ld:'gamma',type:'mc',q:'Kan de gammafactor kleiner zijn dan 1?',opts:['Nee: √(1 − v²/c²) is hoogstens 1, dus γ is minstens 1.','Ja, bij heel grote snelheden.','Ja, als v groter is dan c.','Ja, als het voorwerp stilstaat.'],a:0,uitleg:'Een bewegende klok loopt dus nooit sneller en een bewegende lat is nooit langer.'},
 {id:'rl10',rtti:'T1',ld:'tijdrek',type:'getal',q:'In een raket die met 0,60·c langs de aarde vliegt, duurt iets 8,0 minuten op de klok van de raket. Hoe lang duurt het volgens iemand op de aarde?',a:10,tol:0.01,eenheid:'min',uitleg:'γ = 1,25. Δt\' = γ·Δt = 1,25 × 8,0 = 10 min.'},
 {id:'rl11',rtti:'T1',ld:'tijdrek',type:'getal',q:'Een ruimteschip is in rust 100 m lang. Het vliegt met 0,80·c langs de aarde. Hoe lang is het volgens iemand op de aarde?',a:60,tol:0.01,eenheid:'m',uitleg:'γ = 1,67. L\' = L/γ = 100 × 0,60 = 60 m.'},
 {id:'rl12',rtti:'T2',ld:'tijdrek',type:'getal',q:'Muonen hebben een halveringstijd van 2,2 μs en bewegen met 0,98·c. Welke afstand leggen ze in één halveringstijd af als je tijdrek niet meerekent (c = 3,00 × 10⁸ m/s)?',a:647,tol:0.02,eenheid:'m',uitleg:'s = v·t = 0,98 × 3,00 × 10⁸ × 2,2 × 10⁻⁶ = 6,5 × 10² m. Toch halen veel muonen de grond van 10 km hoogte: door tijdrek.'},
 {id:'rl13',rtti:'I',ld:'ruimtetijd',type:'getal',q:'Waarnemer A ziet een gebeurtenis op x = 3,0 ls en t = 2,0 s. B beweegt met 0,50·c ten opzichte van A. Bereken t\' volgens B met t\' = γ(t − β·x) (c = 1, γ = 1,155).',a:0.577,tol:0.02,eenheid:'s',uitleg:'t\' = 1,155 × (2,0 − 0,50 × 3,0) = 1,155 × 0,50 = 0,58 s.'},
 {id:'rl14',rtti:'T2',ld:'ruimtetijd',type:'mc',q:'Twee gebeurtenissen zijn voor waarnemer A gelijktijdig, maar vinden op verschillende plaatsen plaats. Wat geldt voor waarnemer B die ten opzichte van A beweegt?',opts:['Voor B zijn ze niet gelijktijdig.','Voor B zijn ze ook gelijktijdig.','Voor B vinden ze op dezelfde plaats plaats.','Voor B gebeuren ze niet.'],a:0,uitleg:'t\' = γ(t − β·x): bij een andere x hoort een andere t\'. Gelijktijdigheid is relatief.'},
 {id:'rl15',rtti:'T1',ld:'ruimtetijd',type:'mc',q:'In een ruimtetijddiagram van Einstein kantelt de t\'-as van B. Wat doet de x\'-as?',opts:['Die kantelt over dezelfde hoek naar de lichtlijn toe.','Die blijft langs de x-as liggen.','Die kantelt de andere kant op, van de lichtlijn af.','Die verdwijnt.'],a:0,uitleg:'Zo blijft de lichtlijn voor B midden tussen zijn assen liggen: dezelfde lichtsnelheid.'},
 {id:'rl16',rtti:'T1',ld:'energie',type:'getal',q:'Een voorwerp met een rustmassa van 2,0 kg beweegt met 0,60·c. Welke massa neem je waar?',a:2.5,tol:0.01,eenheid:'kg',uitleg:'m\' = γ·m = 1,25 × 2,0 = 2,5 kg.'},
 {id:'rl17',rtti:'T2',ld:'energie',type:'mc',q:'Waarom kan een proton nooit de lichtsnelheid bereiken?',opts:['Daarvoor zou een oneindige hoeveelheid energie nodig zijn.','Protonen zijn te zwaar voor een versneller.','De lading remt het proton af.','Dat kan wel, in de LHC.'],a:0,uitleg:'E = γ·m·c², en γ wordt oneindig als v naar c gaat.'},
 {id:'rl18',rtti:'T2',ld:'energie',type:'getal',q:'Bereken de kinetische energie van een deeltje dat met 0,60·c beweegt, uitgedrukt in m·c². (E<sub>k</sub> = (γ − 1)·m·c²)',a:0.25,tol:0.01,eenheid:'× m·c²',uitleg:'γ = 1,25, dus E<sub>k</sub> = 0,25·m·c². Klassiek zou ½·0,60² = 0,18·m·c² geven.'},
 {id:'rl19',rtti:'I',ld:'energie',type:'mc',q:'Een elektron beweegt naast een stroomdraad mee met de elektronen in de draad. In zijn eigen stelsel staat het stil, dus is er geen lorentzkracht. Waarom wordt het toch naar de draad getrokken?',opts:['In zijn stelsel is het positieve rooster door lengtekrimp dichter op elkaar: de draad is positief.','De zwaartekracht van de draad trekt het aan.','Het magneetveld is in elk stelsel even sterk.','Het wordt helemaal niet aangetrokken.'],a:0,uitleg:'Wat voor de ene waarnemer een magnetische kracht is, is voor de andere een elektrische kracht.'},
 ]
});
})();
