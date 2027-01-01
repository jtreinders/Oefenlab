/* Vragenbank: Energie en vermogen (natuurkunde/NaSk1, vmbo bovenbouw)
   Eigen vragen bij het lab Energie en vermogen (natuurkunde/energielab/): energie omzetten, vermogen, E = P × t,
   kWh en kosten, P = U × I en groepen, rendement. Prijzen staan in de vraag en zijn voorbeelden.
   Velden: zie banken/LEESMIJ.txt. */
(function(){
const LAB=n=>[`../natuurkunde/energielab/index.html?tab=uitleg${n?'&stap='+n:''}`,'Bekijk dit bij Energie en vermogen'];
const KT=['vmbo-kgt','vmbo-gt'];

TOETSLAB.add({
 id:'energie-en-vermogen', vak:'natuurkunde', titel:'Energie en vermogen', jaren:[3,4], niveaus:['vmbo-bk','vmbo-kgt','vmbo-gt'],
 niveauNamen:{'vmbo-bk':'vmbo BB','vmbo-kgt':'vmbo KB','vmbo-gt':'vmbo TL'},
 omschrijving:'Energie omzetten, vermogen in watt en kilowatt, energiegebruik in joule en kilowattuur, energiekosten, P = U × I en rendement.',
 foutsoorten:{
  tijd:{t:'Je gebruikt de verkeerde eenheid van tijd',tip:'Voor kWh reken je met kW en uur. Voor joule reken je met W en seconde. 1 uur = 60 minuten = 3600 s.'},
  kilo:{t:'Je vergeet watt naar kilowatt om te rekenen',tip:'1 kW = 1000 W. Van W naar kW: deel door 1000.'},
  rendement:{t:'Je draait nuttig en totaal om',tip:'Rendement = nuttige energie : totale energie × 100%. Er komt nooit meer dan 100% uit.'},
 },
 leerdoelen:[
  {id:'omzetten',t:'Je kunt bij een apparaat zeggen welke energie erin gaat en welke eruit komt.',lab:LAB(1)},
  {id:'vermogen',t:'Je kunt uitleggen wat vermogen is en W en kW omrekenen.',lab:LAB(3)},
  {id:'energie',rekenminimum:true,t:'Je kunt het energiegebruik berekenen met E = P × t.',lab:LAB(4)},
  {id:'kosten',t:'Je kunt de energiekosten van een apparaat berekenen.',lab:LAB()},
  {id:'pui',rekenminimum:true,t:'Je kunt rekenen met P = U × I en nagaan of een groep overbelast raakt.',lab:LAB()},
  {id:'rendement',t:'Je kunt uitleggen wat rendement is en het berekenen.',lab:LAB()},
 ],
 vragen:[
 /* ---------- omzetten ---------- */
 {id:'ev01',rtti:'R',ld:'omzetten',type:'koppel',q:'Koppel elk apparaat aan de nuttige energie die het maakt.',paren:[['ventilator','bewegingsenergie'],['broodrooster','warmte'],['bureaulamp','licht']],extra:['chemische energie'],p:3,uitleg:'Alle drie krijgen elektrische energie. De ventilator maakt beweging, de broodrooster warmte en de lamp licht.'},
 {id:'ev02',rtti:'T1',ld:'omzetten',type:'mc',q:'Welke energieomzetting hoort bij een zonnepaneel?',opts:['licht → elektrische energie','elektrische energie → licht','warmte → chemische energie','bewegingsenergie → elektrische energie'],a:0,uitleg:'Er valt licht op het zonnepaneel. Een deel van die energie wordt elektrische energie.'},
 {id:'ev03',rtti:'T1',ld:'omzetten',type:'mc',q:'Een laptop wordt warm als je hem gebruikt. Wat is die warmte?',opts:['energie die niet nuttig is gebruikt','energie die verdwenen is','extra energie die de laptop zelf maakt','kou die uit de laptop gaat'],a:0,uitleg:'Energie verdwijnt niet en ontstaat niet. Een deel van de elektrische energie wordt warmte die je niet nodig hebt.'},
 {id:'ev04',rtti:'T2',ld:'omzetten',type:'volgorde',q:'In een gascentrale wordt elektriciteit gemaakt. Zet de soorten energie in de goede volgorde.',items:['chemische energie in het gas','warmte in de stoom','bewegingsenergie van de turbine','elektrische energie uit de generator'],uitleg:'Het gas verbrandt en maakt water tot stoom. De stoom laat de turbine draaien. De generator maakt er elektrische energie van.'},
 /* ---------- vermogen ---------- */
 {id:'ev05',rtti:'R',ld:'vermogen',type:'mc',q:'Op een apparaat staat 60 W. Wat betekent dat?',opts:['Het gebruikt elke seconde 60 J energie.','Het gebruikt elk uur 60 J energie.','Het gaat 60 uur mee.','Het werkt op 60 V.'],a:0,uitleg:'Watt is joule per seconde. 60 W is dus 60 J in elke seconde.'},
 {id:'ev06',rtti:'R',ld:'vermogen',type:'getal',q:'Een föhn heeft een vermogen van 1800 W. Hoeveel kW is dat?',a:1.8,tol:0.001,eenheid:'kW',ftag:'kilo',fouten:[[1800000,'Je deed keer 1000. Van W naar kW deel je door 1000.'],[18,'Deel door 1000, niet door 100.']],uitleg:'1800 : 1000 = 1,8 kW.'},
 {id:'ev07',rtti:'T1',ld:'vermogen',type:'volgorde',q:'Zet de apparaten in volgorde van klein naar groot vermogen.',items:['ledlamp van 7 W','televisie van 90 W','stofzuiger van 0,7 kW','oven van 2,5 kW'],ftag:'kilo',uitleg:'0,7 kW = 700 W en 2,5 kW = 2500 W. De volgorde is dus 7, 90, 700 en 2500 W.'},
 {id:'ev08',rtti:'T1',ld:'vermogen',type:'mc',q:'Een ledlamp van 8 W geeft evenveel licht als een oude gloeilamp van 60 W. Wat klopt?',opts:['De ledlamp gebruikt minder energie per seconde.','De ledlamp gebruikt meer energie per seconde.','Beide lampen gebruiken evenveel energie, want ze geven evenveel licht.'],a:0,uitleg:'Het vermogen is de energie per seconde. De gloeilamp maakt veel meer warmte.'},
 /* ---------- energie ---------- */
 {id:'ev09',rtti:'R',ld:'energie',type:'getal',q:'Een elektrische kachel van 2 kW staat 3 uur aan. Bereken hoeveel energie hij gebruikt.',a:6,tol:0.01,eenheid:'kWh',fouten:[[0.67,'Je hebt gedeeld. E = P × t.']],uitleg:'E = 2 × 3 = 6 kWh.'},
 {id:'ev10',rtti:'T1',ld:'energie',type:'getal',q:'Een televisie van 100 W staat 5 uur aan. Hoeveel kWh gebruikt hij?',a:0.5,tol:0.001,eenheid:'kWh',ftag:'kilo',fouten:[[500,'Je rekende met watt. Zet 100 W eerst om: 0,1 kW.']],uitleg:'100 W = 0,1 kW. E = 0,1 × 5 = 0,5 kWh.'},
 {id:'ev11',rtti:'T1',ld:'energie',type:'getal',q:'Een magnetron van 1,2 kW staat 15 minuten aan. Hoeveel kWh gebruikt hij?',a:0.3,tol:0.001,eenheid:'kWh',ftag:'tijd',fouten:[[18,'Je rekende met minuten. 15 minuten is 0,25 uur.']],uitleg:'15 : 60 = 0,25 uur. E = 1,2 × 0,25 = 0,3 kWh.'},
 {id:'ev12',rtti:'T1',ld:'energie',type:'getal',niv:KT,q:'Een mixer van 400 W draait 2 minuten. Hoeveel joule gebruikt hij?',a:48000,tol:50,eenheid:'J',ftag:'tijd',fouten:[[800,'Je rekende met minuten. Voor joule heb je seconden nodig: 2 minuten = 120 s.']],uitleg:'t = 2 × 60 = 120 s. E = 400 × 120 = 48 000 J.'},
 {id:'ev13',rtti:'T2',ld:'energie',type:'getal',niv:KT,q:'Een accu bevat 0,5 kWh energie. Hoeveel joule is dat? (1 kWh = 3 600 000 J)',a:1800000,tol:1000,eenheid:'J',uitleg:'0,5 × 3 600 000 = 1 800 000 J.'},
 {id:'ev14',rtti:'T2',ld:'energie',type:'getal',niv:['vmbo-gt'],q:'Een accu van 0,4 kWh voedt een lamp van 20 W. Hoeveel uur kan de lamp branden?',a:20,tol:0.1,eenheid:'uur',ftag:'kilo',fouten:[[0.02,'Je hebt kWh door W gedeeld. Zet 20 W om naar 0,02 kW.']],uitleg:'t = E : P = 0,4 : 0,02 = 20 uur.'},
 /* ---------- kosten ---------- */
 {id:'ev15',rtti:'R',ld:'kosten',type:'getal',q:'Een wasmachine gebruikt 0,8 kWh per wasbeurt. Een kWh kost € 0,25. Wat kost één wasbeurt, in euro?',a:0.2,tol:0.001,eenheid:'euro',uitleg:'0,8 × 0,25 = € 0,20.'},
 {id:'ev16',rtti:'T1',ld:'kosten',type:'getal',q:'De elektriciteitsmeter stond op 4210 kWh. Een maand later staat hij op 4460 kWh. Een kWh kost € 0,30. Hoeveel euro kost die maand?',a:75,tol:0.01,eenheid:'euro',fouten:[[1338,'Je nam de hele meterstand. Trek eerst de oude stand eraf.']],p:2,uitleg:'Gebruikt: 4460 − 4210 = 250 kWh. Kosten: 250 × 0,30 = € 75.'},
 {id:'ev17',rtti:'T2',ld:'kosten',type:'getal',q:'Een modem van 10 W staat het hele jaar aan (8760 uur). Een kWh kost € 0,30. Hoeveel euro kost dat per jaar? Rond af op hele euro’s.',a:26,tol:0.4,eenheid:'euro',ftag:'kilo',fouten:[[26280,'Je rekende met watt. Zet 10 W om naar 0,01 kW.']],p:2,uitleg:'E = 0,01 × 8760 = 87,6 kWh. Kosten: 87,6 × 0,30 = € 26,28, dus ongeveer € 26.'},
 {id:'ev18',rtti:'T1',ld:'kosten',type:'mc',q:'Welk apparaat kost per dag het meest?',opts:['een elektrische kachel van 2 kW die 4 uur aanstaat','een waterkoker van 2 kW die 0,2 uur aanstaat','een koelkast die 0,5 kWh per dag gebruikt','een lamp van 10 W die 24 uur brandt'],a:0,uitleg:'De kachel gebruikt 2 × 4 = 8 kWh. De waterkoker 0,4 kWh, de koelkast 0,5 kWh en de lamp 0,24 kWh.'},
 /* ---------- P = U × I ---------- */
 {id:'ev19',rtti:'R',ld:'pui',type:'getal',q:'Een autolamp werkt op 12 V. De stroomsterkte is 5 A. Bereken het vermogen.',a:60,tol:0.1,eenheid:'W',fouten:[[2.4,'Je hebt gedeeld. P = U × I.']],uitleg:'P = 12 × 5 = 60 W.'},
 {id:'ev20',rtti:'T1',ld:'pui',type:'getal',q:'Een kookplaat werkt op 230 V. De stroomsterkte is 10 A. Hoeveel watt is het vermogen?',a:2300,tol:1,eenheid:'W',fouten:[[23,'Je hebt gedeeld. P = U × I.']],uitleg:'P = 230 × 10 = 2300 W.'},
 {id:'ev21',rtti:'T1',ld:'pui',type:'getal',niv:KT,q:'Een straalkachel van 1150 W werkt op 230 V. Hoe groot is de stroomsterkte in ampère?',a:5,tol:0.05,eenheid:'A',fouten:[[0.2,'Je hebt U : P gedaan. I = P : U.'],[264500,'Je hebt vermenigvuldigd. I = P : U.']],uitleg:'I = P : U = 1150 : 230 = 5 A.'},
 {id:'ev22',rtti:'T2',ld:'pui',type:'mc',q:'Een groep is beveiligd met 16 A bij 230 V. Er kan dus hoogstens 3680 W op. De wasmachine (2000 W) en de droger (2500 W) gaan tegelijk aan. Wat gebeurt er?',opts:['De groep is overbelast en de beveiliging schakelt uit.','Er gebeurt niets, want elk apparaat blijft onder 3680 W.','De spanning wordt twee keer zo groot.','De apparaten krijgen elk 8 A.'],a:0,uitleg:'Samen is het 4500 W. Dat is meer dan 3680 W, dus de stroom wordt te groot.'},
 /* ---------- rendement ---------- */
 {id:'ev23',rtti:'R',ld:'rendement',type:'mc',q:'Een elektromotor heeft een rendement van 90%. Wat betekent dat?',opts:['90% van de energie wordt nuttig gebruikt.','90% van de energie gaat verloren.','De motor werkt 90% van de tijd.','De motor maakt 90% extra energie.'],a:0,ftag:'rendement',uitleg:'Van elke 100 J wordt 90 J nuttig gebruikt. De andere 10 J wordt vooral warmte.'},
 {id:'ev24',rtti:'T1',ld:'rendement',type:'getal',q:'Een lamp krijgt 40 J elektrische energie en geeft 12 J licht. Hoeveel procent is het rendement?',a:30,tol:0.1,eenheid:'%',ftag:'rendement',fouten:[[333,'Je draaide nuttig en totaal om.'],[70,'Dat is het deel dat niet nuttig is.'],[28,'Dat is het verlies in joule. Deel 12 door 40.']],uitleg:'12 : 40 × 100% = 30%.'},
 {id:'ev25',rtti:'T1',ld:'rendement',type:'getal',q:'Een waterkoker heeft een rendement van 80%. Hij gebruikt 200 000 J. Hoeveel joule gaat er naar het water?',a:160000,tol:100,eenheid:'J',ftag:'rendement',fouten:[[250000,'Er kan niet meer uit komen dan erin gaat. Neem 80% van 200 000 J.'],[40000,'Dat is het verlies.']],uitleg:'0,80 × 200 000 = 160 000 J.'},
 {id:'ev26',rtti:'T2',ld:'rendement',type:'getal',niv:['vmbo-gt'],q:'Een hijskraan geeft een last 45 kJ energie. Het rendement van de kraan is 60%. Hoeveel kJ elektrische energie gebruikt de kraan?',a:75,tol:0.3,eenheid:'kJ',ftag:'rendement',fouten:[[27,'Je nam 60% van 45. Maar 45 kJ is het nuttige deel, dus het totaal is groter.']],p:2,uitleg:'60% is 45 kJ, dus 1% is 0,75 kJ en 100% is 75 kJ.'},
 {id:'ev27',rtti:'T1',ld:'rendement',type:'mc',q:'Een gloeilamp en een spaarlamp geven evenveel licht. De spaarlamp heeft minder vermogen. Wat klopt?',opts:['De spaarlamp heeft een hoger rendement.','De gloeilamp heeft een hoger rendement.','De spaarlamp maakt meer warmte.','De lampen gebruiken evenveel energie.'],a:0,uitleg:'De spaarlamp geeft hetzelfde nuttige licht met minder energie. Het rendement is dus hoger.'},
 {id:'bij1',rtti:"T1",ld:"omzetten",type:"mc",q:"Welke energieomzetting hoort bij een batterij die een zaklamp laat branden?",opts:["in de batterij: van chemische energie naar elektrische energie", "in de batterij: van licht naar elektrische energie", "in de lamp: van licht naar elektrische energie", "in de lamp: van warmte naar bewegingsenergie"],a:0,uitleg:"In de lamp wordt de elektrische energie omgezet in licht en warmte."},
 {id:'bij2',rtti:"T1",ld:"vermogen",type:"getal",reken:true,q:"Een elektrische oven heeft een vermogen van 2,4 kW. Hoeveel watt is dat?",a:2400,tol:24,eenheid:"W",fouten:[[240, "kilo betekent 1000, niet 100."], [0.0024, "Je deelde door 1000. Van kW naar W vermenigvuldig je."]],uitleg:"2,4 × 1000 = 2400 W."},
 {id:'bij3',rtti:"T1",ld:"energie",type:"getal",reken:true,q:"Een stofzuiger van 800 W staat 30 minuten aan. Hoeveel kWh gebruikt hij?",a:0.4,tol:0.004,eenheid:"kWh",fouten:[[400, "Je rekende met watt. Zet 800 W om naar kW."], [24, "Je rekende met minuten. Zet 30 minuten om naar uren."]],uitleg:"800 W = 0,8 kW en 30 min = 0,5 uur. E = 0,8 × 0,5 = 0,4 kWh."},
 {id:'bij4',rtti:"T1",ld:"energie",type:"mc",q:"Apparaat A is 2000 W en staat 1 uur aan. Apparaat B is 100 W en staat 24 uur aan. Welk apparaat gebruikt de meeste energie?",opts:["B, want 0,1 × 24 = 2,4 kWh", "A, want het vermogen is groter", "ze gebruiken evenveel", "dat kun je niet berekenen"],a:0,uitleg:"A gebruikt 2 × 1 = 2 kWh en B 2,4 kWh. Het vermogen én de tijd tellen mee."},
 {id:'bij5',rtti:"T1",ld:"kosten",type:"getal",reken:true,q:"Een föhn van 2 kW staat per week in totaal 1,5 uur aan. Een kWh kost € 0,30. Hoeveel euro kost dat per week?",a:0.9,tol:0.009,eenheid:"euro",fouten:[[3, "Dat is het aantal kWh. Vermenigvuldig nog met de prijs."]],uitleg:"E = 2 × 1,5 = 3 kWh. 3 × 0,30 = € 0,90."},
 {id:'bij6',rtti:"T1",ld:"pui",type:"getal",reken:true,q:"Een lader levert 5 V en 2 A. Bereken het vermogen.",a:10,tol:0.1,eenheid:"W",fouten:[[2.5, "Je deelde. Gebruik P = U × I."]],uitleg:"P = U × I = 5 × 2 = 10 W."},
 {id:'bij7',rtti:"T2",ld:"pui",type:"mc",q:"Op één groep mag hoogstens 3680 W. Er staan een waterkoker van 2200 W en een oven van 2000 W aan. Wat gebeurt er?",opts:["De groep is overbelast en de automaat schakelt uit.", "Niets, want elk apparaat is minder dan 3680 W.", "De oven gaat op halve kracht werken.", "De spanning stijgt naar 460 V."],a:0,uitleg:"2200 + 2000 = 4200 W. Dat is meer dan 3680 W."},
 {id:'bij8',rtti:"T1",ld:"rendement",type:"getal",reken:true,q:"Een motor gebruikt 500 J elektrische energie en levert 400 J bewegingsenergie. Hoeveel procent is het rendement?",a:80,tol:0.8,eenheid:"%",fouten:[[125, "Je deelde andersom. Het rendement is nooit hoger dan 100 %."], [20, "Dat is het deel dat verloren gaat als warmte."]],uitleg:"400 : 500 × 100 % = 80 %."}
 ]
});
})();
