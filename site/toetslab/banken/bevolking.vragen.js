/* Vragenbank: Bevolking (aardrijkskunde)
   Eigen vragen bij het Bevolkingslab (aardrijkskunde/bevolkingslab/): de bevolkingspiramide aflezen,
   natuurlijke groei, migratiesaldo, totale groei, vergrijzing en ontgroening, cohorten en prognoses.
   Fictieve cijfers. Velden: zie banken/LEESMIJ.txt. Geen tekst uit een methode. */
(function(){
const LAB=['../aardrijkskunde/bevolkingslab/index.html?tab=uitleg','Oefen dit in het Bevolkingslab'];

TOETSLAB.add({
 id:'bevolking', soorten:true, vak:'aardrijkskunde', titel:'Bevolking', jaren:[2,3], niveaus:['vmbo-gt','havo','vwo'],
 omschrijving:'De bevolkingspiramide, natuurlijke groei, migratie, vergrijzing en ontgroening, cohorten en bevolkingsprognoses.',
 foutsoorten:{
  teken:{t:'Je haalt plus en min door elkaar',tip:'Natuurlijke groei = geboorte − sterfte. Migratiesaldo = immigratie − emigratie. Een afname krijgt een minteken.'},
  aandeel:{t:'Je haalt aantal en aandeel door elkaar',tip:'Een aandeel is een deel van het totaal (in %). Het aantal kan stijgen terwijl het aandeel daalt.'},
 },
 leerdoelen:[
  {id:'piramide',t:'Je kunt een bevolkingspiramide aflezen: mannen links, vrouwen rechts, jongsten onderaan.',lab:LAB},
  {id:'natuurlijk',t:'Je kunt de natuurlijke groei berekenen: geboorten min sterfgevallen.',lab:LAB},
  {id:'migratie',t:'Je kunt het migratiesaldo berekenen: immigratie min emigratie.',lab:LAB},
  {id:'groei',t:'Je kunt de totale bevolkingsgroei berekenen met alle vier de stromen.',lab:LAB},
  {id:'vergrijzing',t:'Je kunt uitleggen wat vergrijzing en ontgroening zijn, en het verschil tussen aantal en aandeel.',lab:LAB},
  {id:'cohort',t:'Je kunt een cohort volgen: dezelfde mensen worden elk jaar één jaar ouder.',lab:LAB},
  {id:'voorspellen',t:'Je kunt voorspellen hoe de piramide verandert bij meer geboorten, sterfte of migratie, en uitleggen waarom een prognose onzeker is.',lab:LAB},
 ],
 vragen:[
 /* ---------- piramide ---------- */
 {id:'bv01',rtti:'R',ld:'piramide',type:'mc',q:'Waar staan in een bevolkingspiramide de jongste inwoners?',opts:['onderaan','bovenaan','links','rechts'],a:0,uitleg:'Onderaan staan de jongsten (0–4 jaar), bovenaan de oudsten.'},
 {id:'bv02',rtti:'R',ld:'piramide',type:'mc',q:'Wat staat er links en rechts in een bevolkingspiramide?',opts:['Links de mannen, rechts de vrouwen.','Links de jongeren, rechts de ouderen.','Links de geboorten, rechts de sterfgevallen.','Links het begin, rechts het eind van het jaar.'],a:0,uitleg:'Links staan de mannen en rechts de vrouwen, per leeftijdsgroep.'},
 {id:'bv03',rtti:'T1',ld:'piramide',type:'getal',q:'In de groep 15–19 jaar wonen 2400 mannen en 2300 vrouwen. Hoeveel inwoners zijn er in die groep?',a:4700,tol:0,eenheid:'inwoners',uitleg:'Tel links en rechts op: 2400 + 2300 = 4700.'},
 {id:'bv04',rtti:'T2',ld:'piramide',type:'getal',q:'Een plaats heeft 40 000 inwoners. De groep 65–69 jaar telt 1000 mannen en 1000 vrouwen. Welk percentage van de inwoners is 65–69 jaar?',a:5,tol:0.05,eenheid:'%',ftag:'aandeel',uitleg:'1000 + 1000 = 2000. 2000 : 40 000 × 100 = 5%.'},

 /* ---------- natuurlijke groei ---------- */
 {id:'bv05',rtti:'R',ld:'natuurlijk',type:'mc',q:'Wat is natuurlijke groei?',opts:['Geboorten min sterfgevallen.','Immigratie min emigratie.','Geboorten plus immigratie.','Het aantal inwoners op 1 januari.'],a:0,uitleg:'Natuurlijke groei = geboorten − sterfgevallen.'},
 {id:'bv06',rtti:'T1',ld:'natuurlijk',type:'getal',q:'Er worden 520 kinderen geboren en er overlijden 430 mensen. Hoe groot is de natuurlijke groei?',a:90,tol:0,eenheid:'inwoners',fouten:[[-90,'Andersom: geboorte min sterfte.']],ftag:'teken',uitleg:'520 − 430 = 90.'},
 {id:'bv07',rtti:'T2',ld:'natuurlijk',type:'getal',q:'Er worden 300 kinderen geboren en er overlijden 410 mensen. Hoe groot is de natuurlijke groei? Gebruik een minteken bij afname.',a:-110,tol:0,eenheid:'inwoners',fouten:[[110,'Er overlijden meer mensen dan er geboren worden: de groei is negatief.']],ftag:'teken',uitleg:'300 − 410 = −110. Er is een sterfteoverschot.'},
 {id:'bv08',rtti:'R',ld:'natuurlijk',type:'mc',q:'Hoe heet het als er meer mensen overlijden dan er geboren worden?',opts:['een sterfteoverschot','een geboorteoverschot','een migratieoverschot','vergrijzing'],a:0,uitleg:'Meer sterfte dan geboorte heet een sterfteoverschot.'},

 /* ---------- migratie ---------- */
 {id:'bv09',rtti:'R',ld:'migratie',type:'koppel',q:'Koppel het begrip aan de betekenis.',paren:[['immigratie','mensen die in het gebied komen wonen'],['emigratie','mensen die uit het gebied vertrekken'],['migratiesaldo','immigratie min emigratie']],p:2,uitleg:'Im- = naar binnen, e- = naar buiten. Het saldo is het verschil.'},
 {id:'bv10',rtti:'T1',ld:'migratie',type:'getal',q:'Er komen 800 mensen wonen en er vertrekken 650 mensen. Hoe groot is het migratiesaldo?',a:150,tol:0,eenheid:'inwoners',ftag:'teken',uitleg:'800 − 650 = 150.'},
 {id:'bv11',rtti:'T2',ld:'migratie',type:'getal',q:'Er komen 200 mensen wonen en er vertrekken 340 mensen. Hoe groot is het migratiesaldo? Gebruik een minteken bij afname.',a:-140,tol:0,eenheid:'inwoners',fouten:[[140,'Er vertrekken meer mensen dan er komen: het saldo is negatief.']],ftag:'teken',uitleg:'200 − 340 = −140.'},
 {id:'bv12',rtti:'R',ld:'migratie',type:'mc',q:'Er komen vooral jongvolwassenen een stad wonen. Welk deel van de piramide wordt breder?',opts:['het midden, rond 20–35 jaar','alleen de onderste balk','de bovenste balken','de hele piramide evenveel'],a:0,uitleg:'Immigranten zijn vaak jongvolwassenen. Dan worden de middelste balken langer.'},

 /* ---------- totale groei ---------- */
 {id:'bv13',rtti:'T1',ld:'groei',type:'getal',q:'De natuurlijke groei is 20 en het migratiesaldo is −10. Hoeveel groeit de bevolking?',a:10,tol:0,eenheid:'inwoners',ftag:'teken',uitleg:'Totale groei = natuurlijke groei + migratiesaldo = 20 + (−10) = 10.'},
 {id:'bv14',rtti:'T2',ld:'groei',type:'getal',q:'In een jaar: 400 geboorten, 350 sterfgevallen, 600 immigranten en 500 emigranten. Hoeveel groeit de bevolking?',a:150,tol:0,eenheid:'inwoners',ftag:'teken',uitleg:'(400 − 350) + (600 − 500) = 50 + 100 = 150.'},
 {id:'bv15',rtti:'T2',ld:'groei',type:'getal',q:'Een plaats heeft op 1 januari 12 000 inwoners. In dat jaar is de natuurlijke groei −40 en het migratiesaldo 90. Hoeveel inwoners zijn er een jaar later?',a:12050,tol:0,eenheid:'inwoners',uitleg:'12 000 − 40 + 90 = 12 050.'},
 {id:'bv16',rtti:'I',ld:'groei',type:'mc',q:'Er overlijden meer mensen dan er geboren worden. Toch groeit de bevolking. Hoe kan dat?',opts:['Er komen meer mensen wonen dan er vertrekken.','Er vertrekken meer mensen dan er komen.','De mensen worden ouder.','Dat kan niet.'],a:0,uitleg:'Een positief migratiesaldo kan een sterfteoverschot goedmaken.'},

 /* ---------- vergrijzing ---------- */
 {id:'bv17',rtti:'R',ld:'vergrijzing',type:'mc',q:'Wat is vergrijzing?',opts:['Het aandeel ouderen in de bevolking stijgt.','Het aantal kinderen stijgt.','De bevolking krimpt.','Er vertrekken veel ouderen.'],a:0,uitleg:'Vergrijzing: het aandeel ouderen (65+) wordt groter.'},
 {id:'bv18',rtti:'R',ld:'vergrijzing',type:'mc',q:'Wat is ontgroening?',opts:['Het aandeel jongeren in de bevolking daalt.','Er worden minder bomen geplant.','Het aandeel ouderen daalt.','Jongeren verhuizen naar het platteland.'],a:0,uitleg:'Ontgroening: het aandeel jongeren wordt kleiner.'},
 {id:'bv19',rtti:'T1',ld:'vergrijzing',type:'getal',q:'Een dorp heeft 5000 inwoners. Daarvan zijn er 1250 65 jaar of ouder. Hoe groot is het aandeel 65-plussers?',a:25,tol:0.05,eenheid:'%',ftag:'aandeel',uitleg:'1250 : 5000 × 100 = 25%.'},
 {id:'bv20',rtti:'R',ld:'vergrijzing',type:'mc',q:'Het aantal jongeren in een stad stijgt van 20 000 naar 21 000. Toch is er ontgroening. Hoe kan dat?',opts:['De totale bevolking groeit sneller, dus het aandeel jongeren daalt.','Dat kan niet: meer jongeren is geen ontgroening.','Er worden minder kinderen geboren.','De jongeren worden ouder.'],a:0,ftag:{1:'aandeel'},uitleg:'Ontgroening gaat over het aandeel. Dat kan dalen terwijl het aantal stijgt.'},

 /* ---------- cohort ---------- */
 {id:'bv21',rtti:'R',ld:'cohort',type:'mc',q:'Wat is een cohort?',opts:['Een groep mensen die in dezelfde periode geboren is.','Alle inwoners van een stad.','De mensen die in één jaar overlijden.','Een groep immigranten.'],a:0,uitleg:'Een cohort is een groep uit dezelfde geboortetijd.'},
 {id:'bv22',rtti:'R',ld:'cohort',type:'mc',q:'Je volgt de inwoners die nu 10–14 jaar zijn. In welke groep zitten zij over vijf jaar?',opts:['15–19 jaar','10–14 jaar','5–9 jaar','20–24 jaar'],a:0,uitleg:'Ze worden elk jaar één jaar ouder. Na vijf jaar schuiven ze één groep op.'},
 {id:'bv23',rtti:'R',ld:'cohort',type:'mc',q:'Waardoor wordt een cohort kleiner?',opts:['door sterfte en vertrek','door geboorten','doordat het cohort ouder wordt','door immigratie'],a:0,uitleg:'Sterfte en emigratie halen mensen uit het cohort. Nieuwe immigranten horen niet bij het gevolgde cohort.'},
 {id:'bv24',rtti:'T2',ld:'cohort',type:'mc',q:'Rond 1950 werden veel kinderen geboren. Waar zie je die groep in een piramide van 2025?',opts:['als brede balken rond 70–79 jaar','als brede balken onderaan','als brede balken rond 20–29 jaar','nergens meer'],a:0,uitleg:'Wie rond 1950 geboren is, is in 2025 ongeveer 75 jaar.'},

 /* ---------- voorspellen ---------- */
 {id:'bv25',rtti:'R',ld:'voorspellen',type:'mc',q:'Het gemiddeld aantal kinderen per vrouw stijgt. Welke balk wordt het eerst langer?',opts:['0–4 jaar','20–24 jaar','65–69 jaar','alle balken tegelijk'],a:0,uitleg:'Extra geboorten komen eerst in de onderste groep.'},
 {id:'bv26',rtti:'T2',ld:'voorspellen',type:'mc',q:'De sterftekansen worden lager, bijvoorbeeld door betere zorg. Wat zie je na een aantal jaren?',opts:['De bovenste balken worden langer.','De onderste balk wordt korter.','De piramide wordt smaller in het midden.','Er verandert niets.'],a:0,uitleg:'Meer mensen worden oud. De bovenkant van de piramide wordt breder: vergrijzing.'},
 {id:'bv27',rtti:'R',ld:'voorspellen',type:'mc',q:'Waarom is een bevolkingsprognose onzeker?',opts:['Geboorten, sterfte en migratie kunnen in de toekomst anders worden dan aangenomen.','Omdat je de huidige bevolking niet kunt tellen.','Omdat een piramide altijd hetzelfde blijft.','Omdat sterfte niet meetelt.'],a:0,uitleg:'Een prognose rekent met aannames. Als de stromen veranderen, verandert de uitkomst.'},
 {id:'bv28',rtti:'R',ld:'voorspellen',type:'mc',q:'Twee scenario’s beginnen met dezelfde bevolking. Alleen de emigratie verschilt. Wat kun je vergelijken?',opts:['Welk effect alleen de emigratie heeft op de piramide.','Welk scenario echt gaat gebeuren.','Hoeveel kinderen er geboren worden.','Niets, want ze zijn gelijk.'],a:0,uitleg:'Als je maar één ding verandert, zie je het effect van precies dat ene ding.'},
 {id:'bij1',rtti:"T2",ld:"piramide",type:"mc",q:"Een bevolkingspiramide heeft een heel brede onderkant en een smalle top. Wat weet je van dit land?",opts:["Er zijn veel kinderen en weinig ouderen.", "Er zijn veel ouderen en weinig kinderen.", "Er wonen meer vrouwen dan mannen.", "Er vertrekken veel mensen."],a:0,uitleg:"Onderaan staan de jongsten. Een brede onderkant betekent veel kinderen."},
 {id:'bij2',rtti:"T2",ld:"natuurlijk",type:"getal",q:"In een stad is de natuurlijke groei 150. Er overleden 700 mensen. Hoeveel kinderen werden er geboren?",reken:true,a:850,tol:8.5,eenheid:"kinderen",uitleg:"Natuurlijke groei = geboorten − sterfgevallen. Dus geboorten = 150 + 700 = 850."},
 {id:'bij3',rtti:"T1",ld:"migratie",type:"mc",q:"Het migratiesaldo van een dorp is negatief. Wat betekent dat?",opts:["Er vertrekken meer mensen dan er komen wonen.", "Er komen meer mensen wonen dan er vertrekken.", "Er overlijden meer mensen dan er geboren worden.", "Er verhuist niemand."],a:0,uitleg:"Migratiesaldo = immigratie − emigratie. Onder nul is het vertrek groter."},
 {id:'bij4',rtti:"T2",ld:"groei",type:"getal",q:"Een plaats groeit in een jaar met 90 inwoners. De natuurlijke groei is −30. Hoe groot is het migratiesaldo?",reken:true,a:120,tol:1.2,eenheid:"",uitleg:"Totale groei = natuurlijke groei + migratiesaldo. Dus 90 = −30 + 120. Het migratiesaldo is 120."},
 {id:'bij5',rtti:"I",ld:"vergrijzing",type:"mc",q:"Het aantal ouderen in een land blijft gelijk. Er worden steeds minder kinderen geboren. Wat gebeurt er met het aandeel ouderen?",opts:["Dat wordt groter.", "Dat wordt kleiner.", "Dat blijft gelijk.", "Dat wordt nul."],a:0,uitleg:"De totale bevolking wordt kleiner. Hetzelfde aantal ouderen is dan een groter deel. Zo versterkt ontgroening de vergrijzing."},
 {id:'bij6',rtti:"T2",ld:"cohort",type:"getal",q:"Iemand is in 2025 in de groep 20–24 jaar. In welk jaar zit deze persoon precies in de groep 65–69 jaar, 45 jaar later?",reken:true,a:2070,tol:0.00207,eenheid:"",uitleg:"65 − 20 = 45 jaar later. 2025 + 45 = 2070."},
 {id:'bij7',rtti:"I",ld:"voorspellen",type:"mc",q:"In een dorp vertrekken veel mensen van 20 tot 30 jaar. Wat verwacht je daarna ook in de piramide?",opts:["Er worden minder kinderen geboren.", "Er worden meer kinderen geboren.", "De groep ouderen wordt meteen kleiner.", "Er verandert verder niets."],a:0,uitleg:"Wie tussen de 20 en 30 is, krijgt vaak later kinderen. Die worden dan ergens anders geboren."},
 {id:'bij8',rtti:"I",ld:"piramide",type:"mc",q:"In de piramide van een stad is de balk 20–24 jaar veel langer dan de balken eronder en erboven. Dat is over tien jaar nog steeds zo. Wat past hierbij?",opts:["een stad met een grote universiteit", "een stad met een geboortegolf", "een stad met veel verpleeghuizen"],a:0,uitleg:"Een geboortegolf zou na tien jaar bij 30–34 jaar staan. Hier komen steeds nieuwe jongeren, en vertrekken ze later weer."},
 {id:'bij9',rtti:"I",ld:"natuurlijk",type:"mc",q:"In een land krijgen vrouwen al jaren gemiddeld minder dan 2 kinderen. Toch worden er meer mensen geboren dan er sterven. Hoe kan dat?",opts:["Er zijn nu veel mensen in de leeftijd om kinderen te krijgen.", "Er komen elk jaar meer ouderen bij dan er kinderen zijn.", "Er verhuizen elk jaar evenveel mensen naar het land als eruit."],a:0,uitleg:"Was de vorige generatie groot, dan zijn er veel ouders. Ook met weinig kinderen per gezin zijn dat samen veel geboorten."},
 {id:'bij10',rtti:"I",ld:"voorspellen",type:"open",q:"Een prognose uit 2000 zat er in 2025 flink naast bij het aantal kinderen, maar klopte bijna voor het aantal 70-plussers. Leg uit waarom het aantal 70-plussers makkelijker te voorspellen was.",model:"Iedereen die in 2025 boven de 70 is, leefde in 2000 al en was toen 45 of ouder. Je hoeft alleen sterfte en verhuizen te schatten. De kinderen van 2025 waren in 2000 nog niet geboren.",punten:[["De 70-plussers van 2025 leefden al in 2000.", 1], ["De kinderen waren nog niet geboren, dus hun aantal moest je gokken.", 1]],p:2,uitleg:"Hoe meer er al vastligt, hoe zekerder de voorspelling."},
 {id:'bij11',rtti:"I",ld:"vergrijzing",type:"mc",q:"Een land haalt veel werknemers van 30 jaar uit het buitenland om de vergrijzing te stoppen. Wat is op lange termijn het probleem?",opts:["Deze mensen worden zelf ook ouder.", "Deze mensen vallen niet onder de bevolking.", "Deze mensen maken het land meteen grijzer."],a:0,uitleg:"Volg het cohort: na 35 jaar horen zij bij de 65-plussers. Het helpt dus vooral tijdelijk."}
 ]
});
})();
