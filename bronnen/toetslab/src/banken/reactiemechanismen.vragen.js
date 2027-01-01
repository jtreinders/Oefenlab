/* Vragenbank: Reactiemechanismen (hoger onderwijs, eerste jaar)
   Eigen vragen bij het lab Reactiemechanismen (hoger-onderwijs/reactiemechanismen/): SN1, SN2, E1 en E2.
   Het substraat, nucleofiel of base, het mechanisme kiezen, de snelheidsvergelijking en het product
   met stereochemie. Velden: zie banken/LEESMIJ.txt. */
(function(){
const LAB=['../hoger-onderwijs/reactiemechanismen/#uitleg','Oefen dit in het lab Reactiemechanismen'];

TOETSLAB.add({
 id:'reactiemechanismen', vak:'hoger-onderwijs', titel:'Reactiemechanismen', jaren:[6], niveaus:['vwo'],
 omschrijving:'SN1, SN2, E1 en E2 bij alkylhalogeniden: substraat, nucleofiel of base, mechanisme, snelheidsvergelijking, product en stereochemie.',
 foutsoorten:{
  orde:{t:'Je haalt de eerste en de tweede orde door elkaar',tip:'Bij SN1 en E1 is de langzame stap het vormen van het carbokation: alleen [RX] telt. Bij SN2 en E2 doen RX en het reagens samen mee: snelheid = k[RX][reagens].'},
  substraat:{t:'Je kijkt niet goed naar het substraat',tip:'Tel de C-atomen aan het C met het halogeen. Tertiair: geen SN2, wel een stabiel carbokation. Primair: geen carbokation, wel SN2.'},
 },
 leerdoelen:[
  {id:'substraat',t:'Je kunt een alkylhalogenide primair, secundair of tertiair noemen en de stabiliteit van carbokationen vergelijken.',lab:LAB},
  {id:'reagens',t:'Je kunt een reagens beoordelen: sterk of zwak nucleofiel, sterke base, gehinderd of niet.',lab:LAB},
  {id:'mechanisme',t:'Je kunt bij een substraat, reagens en oplosmiddel voorspellen of SN1, SN2, E1 of E2 de hoofdroute is.',lab:LAB},
  {id:'snelheid',t:'Je kunt de snelheidsvergelijking bij elk mechanisme geven en gebruiken.',lab:LAB},
  {id:'product',t:'Je kunt het product en de stereochemie voorspellen: inversie, racemisatie en de regel van Zaitsev.',lab:LAB},
 ],
 vragen:[
 /* ---------- substraat ---------- */
 {id:'rm01',rtti:'R',ld:'substraat',type:'koppel',q:'Koppel het alkylhalogenide aan het soort.',paren:[['CH₃CH₂CH₂Br','primair'],['CH₃CHBrCH₃','secundair'],['(CH₃)₃CBr','tertiair'],['CH₃Br','methyl']],p:2,ftag:'substraat',uitleg:'Tel de C-atomen aan het C met het broomatoom: 1 = primair, 2 = secundair, 3 = tertiair.'},
 {id:'rm02',rtti:'R',ld:'substraat',type:'mc',q:'Welk carbokation is het stabielst?',opts:['(CH₃)₃C⁺','(CH₃)₂CH⁺','CH₃CH₂⁺','CH₃⁺'],a:0,uitleg:'Alkylgroepen stabiliseren de positieve lading (hyperconjugatie en inductief effect). Tertiair is het stabielst.'},
 {id:'rm03',rtti:'T1',ld:'substraat',type:'mc',q:'Waarom reageert (CH₃)₃CBr niet via SN2?',opts:['De drie CH₃-groepen schermen het C-atoom af: het nucleofiel kan niet van de achterkant aanvallen.','Het carbokation is te instabiel.','Br is een slechte vertrekkende groep.','Tertiaire halogeniden reageren helemaal niet.'],a:0,ftag:'substraat',uitleg:'SN2 vraagt een aanval van de achterkant. Bij een tertiair C zit daar te veel in de weg (sterische hindering).'},
 {id:'rm04',rtti:'T2',ld:'substraat',type:'mc',q:'Waarom reageert een primair alkylhalogenide vrijwel nooit via SN1?',opts:['Een primair carbokation is te instabiel om te ontstaan.','Het nucleofiel kan er niet bij.','Primaire halogeniden hebben geen vertrekkende groep.','SN1 werkt alleen in water.'],a:0,ftag:'substraat',uitleg:'SN1 begint met het vormen van een carbokation. Een primair carbokation kost veel te veel energie.'},

 /* ---------- reagens ---------- */
 {id:'rm05',rtti:'R',ld:'reagens',type:'koppel',q:'Koppel het reagens aan de beste beschrijving.',paren:[['OH⁻','sterk nucleofiel én sterke base'],['H₂O','zwak nucleofiel, zwakke base'],['I⁻','sterk nucleofiel, zwakke base'],['(CH₃)₃CO⁻','sterke, gehinderde base']],p:2,uitleg:'Geladen deeltjes zijn sterker dan neutrale. Een grote, gehinderde base is een slecht nucleofiel.'},
 {id:'rm06',rtti:'T1',ld:'reagens',type:'mc',q:'Waarom geeft kalium-tert-butoxide met een secundair halogenide vooral eliminatie?',opts:['Het is een sterke base, maar te groot om als nucleofiel het C-atoom te bereiken.','Het is een zwakke base.','Het maakt een stabiel carbokation.','Het is een goed vertrekkende groep.'],a:0,uitleg:'Een gehinderde base pakt makkelijker een H aan de buitenkant dan dat hij het C-atoom aanvalt.'},
 {id:'rm07',rtti:'T1',ld:'reagens',type:'mc',q:'Welk oplosmiddel helpt een SN1-reactie het meest?',opts:['een polair protisch oplosmiddel, zoals water of ethanol','een apolair oplosmiddel, zoals hexaan','een polair aprotisch oplosmiddel, zoals aceton','geen oplosmiddel'],a:0,uitleg:'Een polair protisch oplosmiddel stabiliseert het carbokation en de vertrekkende groep.'},
 {id:'rm08',rtti:'T2',ld:'reagens',type:'mc',q:'Waarom gaat SN2 sneller in aceton dan in water?',opts:['In water omringen H-bruggen het nucleofiel, zodat het minder reactief is.','Aceton maakt een carbokation.','Water is apolair.','In aceton is er meer vertrekkende groep.'],a:0,uitleg:'Een polair aprotisch oplosmiddel solvateert het anion slecht. Het nucleofiel blijft "naakt" en reactief.'},

 /* ---------- mechanisme ---------- */
 {id:'rm09',rtti:'T1',ld:'mechanisme',type:'mc',q:'CH₃CH₂Br met NaOH in aceton. Welk mechanisme is de hoofdroute?',opts:['SN2','SN1','E1','E2'],a:0,uitleg:'Primair, sterk nucleofiel, polair aprotisch oplosmiddel: SN2.'},
 {id:'rm10',rtti:'T1',ld:'mechanisme',type:'mc',q:'(CH₃)₃CBr in water, zonder sterke base. Welk mechanisme is de hoofdroute?',opts:['SN1','SN2','E2','geen reactie'],a:0,ftag:{1:'substraat'},uitleg:'Tertiair, zwak nucleofiel, polair protisch: het carbokation vormt zich en water valt aan. SN1 (met wat E1).'},
 {id:'rm11',rtti:'T1',ld:'mechanisme',type:'mc',q:'(CH₃)₃CBr met NaOCH₂CH₃ (een sterke base) in ethanol. Welk mechanisme is de hoofdroute?',opts:['E2','SN2','SN1','E1'],a:0,ftag:{1:'substraat'},uitleg:'Tertiair kan geen SN2. Een sterke base trekt een H weg terwijl Br vertrekt: E2.'},
 {id:'rm12',rtti:'T2',ld:'mechanisme',type:'mc',q:'Je verhoogt de temperatuur bij een reactie die SN1 en E1 naast elkaar geeft. Wat gebeurt er?',opts:['Er ontstaat meer eliminatieproduct.','Er ontstaat meer substitutieproduct.','De verhouding blijft gelijk.','Er ontstaat alleen SN2-product.'],a:0,uitleg:'Bij eliminatie ontstaan meer deeltjes (entropie neemt toe). Een hogere temperatuur bevoordeelt eliminatie.'},

 /* ---------- snelheid ---------- */
 {id:'rm13',rtti:'R',ld:'snelheid',type:'koppel',q:'Koppel het mechanisme aan de snelheidsvergelijking.',paren:[['SN2','s = k[RX][Nu⁻]'],['SN1','s = k[RX]']],ftag:'orde',uitleg:'SN2 is één stap waarin beide deeltjes meedoen. Bij SN1 bepaalt alleen het vormen van het carbokation de snelheid.'},
 {id:'rm14',rtti:'T1',ld:'snelheid',type:'getal',q:'Een SN2-reactie. Je maakt de concentratie van het nucleofiel 3 keer zo groot. Hoeveel keer zo snel gaat de reactie?',a:3,tol:0.01,ftag:'orde',fouten:[[1,'Dat geldt voor SN1. Bij SN2 staat [Nu⁻] in de snelheidsvergelijking.'],[9,'De orde in het nucleofiel is 1, niet 2.']],uitleg:'s = k[RX][Nu⁻]: 3 × [Nu⁻] geeft 3 × de snelheid.'},
 {id:'rm15',rtti:'T1',ld:'snelheid',type:'getal',q:'Een SN1-reactie. Je maakt de concentratie van het nucleofiel 2 keer zo groot. Hoeveel keer zo snel gaat de reactie?',a:1,tol:0.01,ftag:'orde',fouten:[[2,'Bij SN1 doet het nucleofiel niet mee in de langzame stap.']],uitleg:'s = k[RX]. Het nucleofiel komt pas na de snelheidsbepalende stap: de snelheid blijft gelijk.'},
 {id:'rm16',rtti:'T2',ld:'snelheid',type:'mc',q:'Wat is de snelheidsbepalende stap bij SN1 en E1?',opts:['Het vertrekken van de vertrekkende groep, waarbij het carbokation ontstaat.','De aanval van het nucleofiel.','Het weghalen van een H door de base.','Het oplossen van het zout.'],a:0,ftag:{1:'orde',2:'orde'},uitleg:'De eerste stap is langzaam en kost veel energie. Daarna gaat alles snel.'},

 /* ---------- product ---------- */
 {id:'rm17',rtti:'R',ld:'product',type:'mc',q:'(R)-2-broombutaan reageert via SN2 met OH⁻. Welk product ontstaat?',opts:['(S)-butaan-2-ol','(R)-butaan-2-ol','een racemisch mengsel van butaan-2-ol','but-2-een'],a:0,uitleg:'SN2 geeft inversie (Walden-omkering). Hier blijven de prioriteiten gelijk, dus wordt R → S.'},
 {id:'rm18',rtti:'T1',ld:'product',type:'mc',q:'Een chiraal tertiair halogenide reageert via SN1. Wat geldt voor het product?',opts:['Er ontstaat een (bijna) racemisch mengsel.','Alleen inversie.','Alleen retentie.','Er ontstaat geen chiraal product.'],a:0,uitleg:'Het carbokation is vlak. Het nucleofiel kan van beide kanten aanvallen.'},
 {id:'rm19',rtti:'T1',ld:'product',type:'mc',q:'2-broombutaan reageert via E2 met ethoxide. Welk alkeen is het hoofdproduct?',opts:['but-2-een','but-1-een','butaan','2-methylpropeen'],a:0,uitleg:'Regel van Zaitsev: het meest gesubstitueerde, stabielste alkeen ontstaat het meest.'},
 {id:'rm20',rtti:'T2',ld:'product',type:'mc',q:'Wat moet bij een E2-reactie gelden voor de H en de vertrekkende groep?',opts:['Ze staan anti-periplanair: in één vlak, aan tegenovergestelde kanten.','Ze staan aan dezelfde kant (syn).','Ze zitten aan hetzelfde C-atoom.','Hun stand maakt niet uit.'],a:0,uitleg:'In één stap vormt zich de dubbele binding. Dat gaat het best als H en X anti-periplanair staan.'},
 {id:'rm21',rtti:'T2',ld:'product',type:'mc',q:'2-broom-2-methylbutaan met kalium-tert-butoxide. Welk alkeen ontstaat het meest?',opts:['2-methylbut-1-een (Hofmann)','2-methylbut-2-een (Zaitsev)','3-methylbut-1-een','2-methylbutaan'],a:0,uitleg:'Een grote, gehinderde base pakt makkelijker een H van de CH₃ aan de buitenkant. Dan ontstaat het minder gesubstitueerde alkeen.'},
 {id:'bij1',rtti:"T1",ld:"substraat",type:"mc",q:"Welk halogenide reageert het snelst via SN2?",opts:["CH₃Br", "(CH₃)₂CHBr", "(CH₃)₃CBr", "CH₃CH₂Br"],a:0,uitleg:"Hoe minder groepen om het C-atoom, hoe makkelijker het nucleofiel erbij kan."},
 {id:'bij2',rtti:"T1",ld:"reagens",type:"mc",q:"Welk deeltje is een goed nucleofiel, maar een zwakke base?",opts:["I⁻", "OH⁻", "CH₃CH₂O⁻", "(CH₃)₃CO⁻"],a:0,uitleg:"HI is een heel sterk zuur, dus I⁻ is een zwakke base. Het is groot en goed vervormbaar en valt daarom goed aan."},
 {id:'bij3',rtti:"T2",ld:"mechanisme",type:"mc",q:"CH₃CHBrCH₃ met NaI in aceton. Welk mechanisme is de hoofdroute?",opts:["SN2", "E2", "SN1", "E1"],a:0,uitleg:"Een goed nucleofiel dat een zwakke base is, met een aprotisch oplosmiddel: SN2, ook bij een secundair halogenide."},
 {id:'bij4',rtti:"T2",ld:"snelheid",type:"mc",q:"Bij een reactie verdubbel je de concentratie van de base. De snelheid blijft gelijk. Bij een verdubbeling van het halogenide wordt de snelheid 2 keer zo groot. Welke mechanismen passen daarbij?",opts:["SN1 en E1", "SN2 en E2", "alleen SN2", "alleen E2"],a:0,uitleg:"De snelheid hangt alleen van het halogenide af: v = k[RX]. De langzame stap is de vorming van het carbokation."}
 ]
});
})();
