/* Vragenbank: Meetkundig construeren (wiskunde)
   Eigen vragen bij het lab Meetkundig construeren (wiskunde/construeren/): afstand van een punt tot een lijn,
   middelloodlijn en omgeschreven cirkel, bissectrice en ingeschreven cirkel, zwaartelijn en hoogtelijn,
   en meetkundige plaatsen. Construeren = met passer en liniaal (en geodriehoek voor loodlijnen),
   zonder hoeken te meten. Velden: zie banken/LEESMIJ.txt. */
(function(){
const LAB=['../wiskunde/construeren/#uitleg','Oefen dit in het lab Meetkundig construeren'];

TOETSLAB.add({
 id:'construeren', vak:'wiskunde', titel:'Meetkundig construeren', jaren:[2,3], niveaus:['vmbo-gt','havo','vwo'],
 omschrijving:'Construeren met passer en liniaal: afstand tot een lijn, middelloodlijn, bissectrice, omgeschreven en ingeschreven cirkel, zwaartelijn, hoogtelijn en meetkundige plaatsen.',
 foutsoorten:{
  lijnen:{t:'Je haalt de bijzondere lijnen door elkaar',tip:'Middelloodlijn: loodrecht door het midden van een zijde. Bissectrice: deelt een hoek in tweeën. Zwaartelijn: van een hoekpunt naar het midden van de overstaande zijde. Hoogtelijn: van een hoekpunt loodrecht op de overstaande zijde.'},
 },
 leerdoelen:[
  {id:'afstand',t:'Je kunt de afstand van een punt tot een lijn construeren en uitleggen waarom die loodrecht is.',lab:LAB},
  {id:'middelloodlijn',t:'Je kunt een middelloodlijn construeren en de omgeschreven cirkel van een driehoek vinden.',lab:LAB},
  {id:'bissectrice',t:'Je kunt een bissectrice construeren en de ingeschreven cirkel van een driehoek vinden.',lab:LAB},
  {id:'zwaartehoogte',t:'Je kunt een zwaartelijn en een hoogtelijn construeren en ze van elkaar onderscheiden.',lab:LAB},
  {id:'plaatsen',t:'Je kunt een meetkundige plaats beschrijven: alle punten met dezelfde eigenschap.',lab:LAB},
 ],
 vragen:[
 /* ---------- afstand ---------- */
 {id:'co01',rtti:'R',ld:'afstand',type:'mc',q:'Wat is de afstand van een punt P tot een lijn ℓ?',opts:['De lengte van het lijnstuk van P loodrecht op ℓ.','De lengte van elk lijnstuk van P naar ℓ.','De afstand van P tot het begin van de lijn.','De lengte van ℓ.'],a:0,uitleg:'Van alle lijnstukken van P naar ℓ is het loodrechte het kortst. Dat is de afstand.'},
 {id:'co02',rtti:'T1',ld:'afstand',type:'mc',q:'Je construeert de loodlijn van P op ℓ met een passer. Wat is de eerste stap?',opts:['Zet de passer in P en teken een boog die ℓ in twee punten snijdt.','Meet met de geodriehoek een hoek van 90°.','Trek een lijn van P naar een willekeurig punt van ℓ.','Zet de passer op ℓ en teken een cirkel door P.'],a:0,uitleg:'De twee snijpunten liggen even ver van P. De middelloodlijn ervan gaat door P en staat loodrecht op ℓ.'},
 {id:'co03',rtti:'T2',ld:'afstand',type:'mc',q:'Punt P ligt op 4 cm van lijn ℓ. Welke bewering is waar?',opts:['Elk ander lijnstuk van P naar ℓ is langer dan 4 cm.','Er zijn precies twee lijnstukken van 4 cm van P naar ℓ.','Alle lijnstukken van P naar ℓ zijn 4 cm.','Een schuin lijnstuk kan korter zijn dan 4 cm.'],a:0,uitleg:'Het loodrechte lijnstuk is de kortste verbinding. Een schuin lijnstuk is de schuine zijde van een rechthoekige driehoek, dus langer.'},

 /* ---------- middelloodlijn ---------- */
 {id:'co04',rtti:'R',ld:'middelloodlijn',type:'mc',q:'Wat is de middelloodlijn van lijnstuk AB?',opts:['De lijn die loodrecht op AB staat en door het midden van AB gaat.','De lijn die hoek A in tweeën deelt.','De lijn van A naar het midden van de overstaande zijde.','Elke lijn loodrecht op AB.'],a:0,ftag:'lijnen',uitleg:'Elk punt op de middelloodlijn ligt even ver van A als van B.'},
 {id:'co05',rtti:'T1',ld:'middelloodlijn',type:'mc',q:'Je construeert de middelloodlijn van AB. Wat moet gelden voor de opening van de passer?',opts:['Groter dan de helft van AB, en gelijk vanuit A en vanuit B.','Precies AB.','Kleiner dan de helft van AB.','Vanuit A anders dan vanuit B.'],a:0,uitleg:'Met dezelfde opening vanuit A en B krijg je twee snijpunten die elk even ver van A als van B liggen.'},
 {id:'co06',rtti:'T1',ld:'middelloodlijn',type:'mc',q:'Hoe vind je het middelpunt van de omgeschreven cirkel van een driehoek?',opts:['Het snijpunt van de middelloodlijnen van de zijden.','Het snijpunt van de bissectrices.','Het snijpunt van de zwaartelijnen.','Het midden van de langste zijde, altijd.'],a:0,ftag:'lijnen',uitleg:'Dat punt ligt even ver van alle drie de hoekpunten. Die afstand is de straal.'},
 {id:'co07',rtti:'T2',ld:'middelloodlijn',type:'mc',q:'Waar ligt het middelpunt van de omgeschreven cirkel van een rechthoekige driehoek?',opts:['Op het midden van de schuine zijde.','Binnen de driehoek, bij de rechte hoek.','Buiten de driehoek.','Op het hoekpunt van de rechte hoek.'],a:0,uitleg:'De schuine zijde is dan een middellijn van de cirkel (stelling van Thales).'},

 /* ---------- bissectrice ---------- */
 {id:'co08',rtti:'R',ld:'bissectrice',type:'mc',q:'Wat is een bissectrice?',opts:['Een lijn die een hoek in twee gelijke hoeken verdeelt.','Een lijn loodrecht door het midden van een zijde.','Een lijn van een hoekpunt naar het midden van de overstaande zijde.','Een lijn evenwijdig aan een zijde.'],a:0,ftag:'lijnen',uitleg:'Elk punt op de bissectrice ligt even ver van de twee benen van de hoek.'},
 {id:'co09',rtti:'T1',ld:'bissectrice',type:'mc',q:'Hoe vind je het middelpunt van de ingeschreven cirkel van een driehoek?',opts:['Het snijpunt van de bissectrices.','Het snijpunt van de middelloodlijnen.','Het snijpunt van de hoogtelijnen.','Het snijpunt van de zwaartelijnen.'],a:0,ftag:'lijnen',uitleg:'Dat punt ligt even ver van alle drie de zijden. De straal is de afstand tot een zijde.'},
 {id:'co10',rtti:'T2',ld:'bissectrice',type:'mc',q:'Je hebt het middelpunt M van de ingeschreven cirkel. Hoe vind je de straal?',opts:['Construeer de afstand van M tot een van de zijden (loodrecht).','Meet de afstand van M tot een hoekpunt.','Neem de helft van de kortste zijde.','Meet de afstand van M tot het midden van een zijde.'],a:0,uitleg:'De cirkel raakt de zijden. De straal is dus de loodrechte afstand van M tot een zijde.'},

 /* ---------- zwaartehoogte ---------- */
 {id:'co11',rtti:'R',ld:'zwaartehoogte',type:'koppel',q:'Koppel de lijn in driehoek ABC aan de beschrijving.',paren:[['zwaartelijn uit A','van A naar het midden van BC'],['hoogtelijn uit A','van A loodrecht op (het verlengde van) BC'],['middelloodlijn van BC','loodrecht door het midden van BC'],['bissectrice van hoek A','deelt hoek A in tweeën']],p:2,ftag:'lijnen',uitleg:'Let op waar de lijn begint en of hij loodrecht staat of door een midden gaat.'},
 {id:'co12',rtti:'T1',ld:'zwaartehoogte',type:'mc',q:'Wat construeer je eerst als je de zwaartelijn uit A wilt tekenen?',opts:['Het midden van BC, met de middelloodlijn van BC.','De loodlijn uit A op BC.','De bissectrice van hoek A.','De omgeschreven cirkel.'],a:0,uitleg:'De zwaartelijn gaat naar het midden van de overstaande zijde. Dat midden vind je met de middelloodlijn.'},
 {id:'co13',rtti:'T2',ld:'zwaartehoogte',type:'mc',q:'In een stompe driehoek ABC is hoek B stomp. Waar ligt de hoogtelijn uit A?',opts:['Buiten de driehoek: hij valt op het verlengde van BC.','Altijd binnen de driehoek.','Op zijde AB.','Hij bestaat niet.'],a:0,uitleg:'Bij een stompe hoek valt de loodlijn uit A naast zijde BC. Verleng BC dan eerst.'},
 {id:'co14',rtti:'I',ld:'zwaartehoogte',type:'mc',q:'In welke driehoek vallen de zwaartelijn, de hoogtelijn en de bissectrice uit de top samen?',opts:['in een gelijkbenige driehoek (uit de top)','in elke driehoek','in een rechthoekige driehoek','in een stompe driehoek'],a:0,uitleg:'In een gelijkbenige driehoek is de lijn uit de top een symmetrieas. Die is tegelijk zwaartelijn, hoogtelijn en bissectrice.'},

 /* ---------- plaatsen ---------- */
 {id:'co15',rtti:'R',ld:'plaatsen',type:'koppel',q:'Koppel de meetkundige plaats aan de figuur.',paren:[['alle punten op 3 cm van punt P','een cirkel om P met straal 3 cm'],['alle punten even ver van A als van B','de middelloodlijn van AB'],['alle punten even ver van de benen van een hoek','de bissectrice van die hoek'],['alle punten op 2 cm van lijn ℓ','twee lijnen evenwijdig aan ℓ, op 2 cm']],p:2,uitleg:'Een meetkundige plaats is de verzameling van alle punten met één eigenschap.'},
 {id:'co16',rtti:'T1',ld:'plaatsen',type:'mc',q:'Een schat ligt even ver van boom A als van boom B, en op 5 m van boom A. Hoeveel plekken zijn er (als AB korter is dan 10 m)?',opts:['twee','één','geen','oneindig veel'],a:0,uitleg:'De middelloodlijn van AB snijdt de cirkel om A met straal 5 m in twee punten.'},
 {id:'co17',rtti:'T2',ld:'plaatsen',type:'mc',q:'Een zendmast moet even ver van drie dorpen A, B en C komen te staan. Waar zet je hem?',opts:['In het middelpunt van de omgeschreven cirkel van driehoek ABC.','In het middelpunt van de ingeschreven cirkel.','In het snijpunt van de zwaartelijnen.','Op het midden van AB.'],a:0,ftag:'lijnen',uitleg:'Even ver van A en B: middelloodlijn van AB. Ook even ver van C: het snijpunt van de middelloodlijnen.'},
 {id:'bij1',rtti:"T2",ld:"afstand",type:"mc",q:"Van punt P naar lijn ℓ zijn drie lijnstukken getekend: 6 cm, 4,5 cm en 5 cm. Het lijnstuk van 4,5 cm staat loodrecht op ℓ. Wat is de afstand van P tot ℓ?",opts:["4,5 cm", "5 cm", "6 cm", "5,2 cm"],a:0,uitleg:"De afstand is het kortste lijnstuk, en dat staat loodrecht op de lijn."},
 {id:'bij2',rtti:"T2",ld:"afstand",type:"mc",q:"Je cirkelt om P een boog die ℓ in A en B snijdt. Hoe vind je daarna de loodlijn door P?",opts:["Teken vanuit A en B twee gelijke bogen en verbind hun snijpunt met P.", "Verbind P met A.", "Teken een lijn evenwijdig aan AB door P.", "Meet de lengte van AB en deel door 3."],a:0,uitleg:"P en het snijpunt liggen allebei even ver van A als van B. De lijn erdoor staat dus loodrecht op ℓ."},
 {id:'bij3',rtti:"T2",ld:"middelloodlijn",type:"mc",q:"Punt Q ligt op de middelloodlijn van AB. QA is 7 cm. Hoe lang is QB?",opts:["7 cm", "3,5 cm", "14 cm", "dat kun je niet weten"],a:0,uitleg:"Elk punt op de middelloodlijn ligt even ver van A als van B."},
 {id:'bij4',rtti:"T1",ld:"bissectrice",type:"mc",q:"Een hoek van 68° wordt verdeeld door zijn bissectrice. Hoe groot zijn de twee hoeken?",opts:["elk 34°", "elk 68°", "45° en 23°", "elk 22°"],a:0,uitleg:"68 : 2 = 34."},
 {id:'bij5',rtti:"T1",ld:"bissectrice",type:"mc",q:"Je construeert een bissectrice van hoek A. Wat is de eerste stap?",opts:["Teken vanuit A een boog die beide benen snijdt.", "Teken een boog vanuit het midden van één been.", "Teken een lijn loodrecht op een been.", "Meet de hoek en deel door 3."],a:0,uitleg:"Vanuit de twee snijpunten teken je daarna gelijke bogen. Het snijpunt daarvan ligt op de bissectrice."},
 {id:'bij6',rtti:"T1",ld:"zwaartehoogte",type:"mc",q:"In welke verhouding verdeelt het zwaartepunt elke zwaartelijn, gerekend vanaf het hoekpunt?",opts:["2 : 1", "1 : 1", "3 : 1", "1 : 2"],a:0,uitleg:"Het stuk bij het hoekpunt is twee keer zo lang als het stuk bij de zijde."},
 {id:'bij7',rtti:"T1",ld:"plaatsen",type:"mc",q:"Een hond zit vast aan een paal met een touw van 4 m. Welk gebied kan hij bereiken?",opts:["een cirkel met straal 4 m en alles erbinnen", "een vierkant van 4 bij 4 m", "alleen de rand van een cirkel", "een cirkel met diameter 4 m"],a:0,uitleg:"Alle punten op hoogstens 4 m van de paal vormen een cirkelschijf."},
 {id:'bij8',rtti:"T2",ld:"plaatsen",type:"mc",q:"Welke punten liggen even ver van twee snijdende lijnen?",opts:["de punten op de bissectrices van de hoeken tussen de lijnen", "de punten op een cirkel om het snijpunt", "alleen het snijpunt", "de punten op de middelloodlijn"],a:0,uitleg:"Een punt op een bissectrice heeft gelijke loodrechte afstanden tot beide benen."}
 ]
});
})();
