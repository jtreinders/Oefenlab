/* Vragenbank: Chemisch rekenen (scheikunde, havo/vwo bovenbouw)
   Eigen vragen bij het lab Chemisch rekenen (havo/vwo): mol, molaire massa, deeltjes, dichtheid, significante cijfers,
   gehaltes, molariteit, rekenen aan reacties en overmaat. Velden: zie banken/LEESMIJ.txt. Geen tekst uit een methode. */
(function(){
const L=['../scheikunde/chemisch-rekenlab/vwo.html','Oefen dit bij Chemisch rekenen (havo/vwo)'];

TOETSLAB.add({
 foutsoorten:{
  omgekeerd:{t:'Je vermenigvuldigt waar je moet delen (of andersom)',tip:'Schrijf de eenheden erbij. g : g mol⁻¹ geeft mol; mol × g mol⁻¹ geeft g.'},
  molverhouding:{t:'Je vergeet de molverhouding of draait hem om',tip:'Reken eerst om naar mol. Gebruik dan de coëfficiënten: gevraagd/gegeven × n(gegeven).'},
  eenheid:{t:'Je rekent niet eerst om naar dezelfde eenheid',tip:'mL naar L: delen door 1000. mg naar kg: delen door 10⁶.'},
  significant:{t:'Je rondt af op het verkeerde aantal significante cijfers',tip:'Vermenigvuldigen en delen: het kleinste aantal significante cijfers van de meetwaarden.'},
 },
 id:'chemisch-rekenen-vwo', soorten:true, vak:'scheikunde', titel:'Chemisch rekenen (havo/vwo)', jaren:[4], niveaus:['havo'], niveauNamen:{'havo':'havo/vwo'},
 omschrijving:'Rekenen met de mol: molaire massa, aantal deeltjes, dichtheid, significante cijfers, gehaltes, molariteit en rekenen aan reacties.',
 leerdoelen:[
  {id:'mol',t:'Je kunt rekenen met de molaire massa en het getal van Avogadro.',lab:L},
  {id:'dichtheid',t:'Je kunt met de dichtheid een volume omrekenen naar massa en chemische hoeveelheid.',lab:L},
  {id:'significant',t:'Je kunt significante cijfers tellen en een uitkomst goed afronden.',lab:L},
  {id:'gehalte',t:'Je kunt rekenen aan gehaltes: massa- en volumepercentage, ppm, ppb en molariteit.',lab:L},
  {id:'reactie',t:'Je kunt met de molverhouding en het stappenplan rekenen aan reacties.',lab:L},
  {id:'overmaat',t:'Je kunt bepalen welke stof in overmaat is en hoeveel er overblijft.',lab:L},
 ],
 vragen:[
 /* ---------- mol ---------- */
 {id:'crv01',rtti:'R',ld:'mol',type:'mc',q:'Wat betekent 1,00 mol water?',opts:['6,02·10²³ watermoleculen','18,0 gram watermoleculen per liter','1,00 gram water','het aantal atomen in 1,00 L water'],a:0,uitleg:'Een mol is een aantal: 6,02·10²³ deeltjes. Het zegt niets over de massa.'},
 {id:'crv02',rtti:'T1',ld:'mol',type:'getal',q:'Bereken de molaire massa van glucose, C₆H₁₂O₆. Gebruik H 1,008 u, C 12,01 u en O 16,00 u.',a:180.16,tol:.05,eenheid:'g mol⁻¹',fouten:[[29.02,'Vermenigvuldig elke atoommassa met het aantal atomen.']],uitleg:'6 × 12,01 + 12 × 1,008 + 6 × 16,00 = 180,16 g mol⁻¹.'},
 {id:'crv03',rtti:'T1',ld:'mol',type:'getal',q:'Hoeveel mol is 25,0 g calciumcarbonaat, CaCO₃ (M = 100,09 g mol⁻¹)?',a:.250,tol:.001,eenheid:'mol',fouten:[[2502,'Je hebt vermenigvuldigd. n = m : M.']],ftag:'omgekeerd',uitleg:'n = 25,0 : 100,09 = 0,250 mol.'},
 {id:'crv04',rtti:'T1',ld:'mol',type:'getal',q:'Hoeveel gram is 0,250 mol natriumchloride (M = 58,44 g mol⁻¹)?',a:14.6,tol:.05,eenheid:'g',fouten:[[.004278,'Je hebt gedeeld. m = n × M.']],ftag:'omgekeerd',uitleg:'m = 0,250 × 58,44 = 14,6 g.'},
 {id:'crv05',rtti:'T2',ld:'mol',type:'mc',q:'Hoeveel H-atomen zitten er in 3,0 mol water? Nₐ = 6,02·10²³ mol⁻¹.',opts:['3,6·10²⁴','1,8·10²⁴','5,4·10²⁴','6,0'],a:0,uitleg:'3,0 × 6,02·10²³ = 1,8·10²⁴ moleculen; elk molecuul heeft 2 H-atomen: 3,6·10²⁴.'},

 /* ---------- dichtheid ---------- */
 {id:'crv06',rtti:'T1',ld:'dichtheid',type:'getal',q:'Hoeveel mol is 50,0 mL methanol? ρ = 0,79 g mL⁻¹, M = 32,04 g mol⁻¹.',a:1.23,tol:.04,eenheid:'mol',fouten:[[1.56,'Je hebt het volume als massa gebruikt. Reken eerst met ρ om naar gram.']],uitleg:'m = 0,79 × 50,0 = 39,5 g; n = 39,5 : 32,04 = 1,23 mol; in twee significante cijfers 1,2 mol.'},
 {id:'crv07',rtti:'R',ld:'dichtheid',type:'koppel',q:'Koppel de stap in het rekenschema aan de bewerking.',paren:[['volume → massa','× ρ'],['massa → chemische hoeveelheid',': M'],['chemische hoeveelheid → aantal deeltjes','× Nₐ'],['chemische hoeveelheid → molariteit',': V(oplossing)']],uitleg:'Terug ga je met de omgekeerde bewerking.'},

 {id:'crv24',rtti:'T1',ld:'dichtheid',type:'getal',q:'Hoeveel mL ethanol moet je afmeten voor 0,50 mol ethanol? M = 46,07 g mol⁻¹, ρ = 0,80 g mL⁻¹.',a:28.8,tol:.5,eenheid:'mL',fouten:[[18.4,'Delen door ρ, niet vermenigvuldigen: V = m : ρ.']],ftag:'omgekeerd',uitleg:'m = 0,50 × 46,07 = 23,0 g; V = 23,0 : 0,80 = 29 mL.'},

 /* ---------- significante cijfers ---------- */
 {id:'crv08',rtti:'R',ld:'significant',type:'koppel',q:'Koppel elke meetwaarde aan het aantal significante cijfers.',paren:[['0,002 30 m','3'],['50,00 mL','4'],['6,0·10²³','2'],['0,5 g','1']],ftag:'significant',uitleg:'Tel vanaf het eerste cijfer dat geen 0 is; nullen aan het eind tellen mee.'},
 {id:'crv09',rtti:'T1',ld:'significant',type:'mc',q:'3,34 m × 5,026 m = 16,786 84 m². Hoe schrijf je de uitkomst?',opts:['16,8 m²','16,79 m²','16,786 84 m²','17 m²'],a:0,ftag:{1:'significant',2:'significant',3:'significant'},uitleg:'3,34 heeft drie significante cijfers: de uitkomst ook.'},
 {id:'crv10',rtti:'T1',ld:'significant',type:'mc',q:'1,003 m + 0,5 m = 1,503 m. Hoe schrijf je de uitkomst?',opts:['1,5 m','1,50 m','1,503 m','2 m'],a:0,ftag:{1:'significant',2:'significant'},uitleg:'Bij optellen rond je af op het kleinste aantal decimalen: 0,5 heeft er één.'},
 {id:'crv11',rtti:'R',ld:'significant',type:'mc',q:'Je berekent 115,17 mL, en de minst nauwkeurige meetwaarde heeft twee significante cijfers. Wat schrijf je op?',opts:['1,2·10² mL','120 mL','115 mL','1,15·10² mL'],a:0,ftag:{1:'significant',2:'significant',3:'significant'},uitleg:'120 mL heeft drie significante cijfers. Met de wetenschappelijke notatie laat je er precies twee zien.'},

 /* ---------- gehaltes en molariteit ---------- */
 {id:'crv12',rtti:'T1',ld:'gehalte',type:'getal',q:'In 4,0 kg grond zit 2,5 mg lood. Bereken het gehalte lood in massa-ppm.',a:.625,tol:.02,eenheid:'ppm',fouten:[[625,'Reken beide massa’s eerst om naar dezelfde eenheid.'],[.000625,'1 mg per kg is 1 ppm.']],ftag:'eenheid',uitleg:'2,5 mg = 2,5·10⁻⁶ kg; 2,5·10⁻⁶ : 4,0 × 10⁶ = 0,63 ppm.'},
 {id:'crv13',rtti:'T1',ld:'gehalte',type:'getal',q:'9,0 g glucose (M = 180,16 g mol⁻¹) wordt opgelost tot 250,0 mL oplossing. Bereken de molariteit van glucose.',a:.20,tol:.005,eenheid:'M',fouten:[[2e-4,'Reken het volume om naar liter.']],ftag:'eenheid',uitleg:'n = 9,0 : 180,16 = 0,0500 mol; [glucose] = 0,0500 : 0,2500 = 0,20 M.'},
 {id:'crv14',rtti:'T2',ld:'gehalte',type:'mc',q:'Hoeveel gram ethanol zit er in 330 mL bier met 6,0 volume% ethanol? ρ(ethanol) = 0,80 g mL⁻¹.',opts:['16 g','20 g','25 g','1,6 g'],a:0,uitleg:'V(ethanol) = 0,060 × 330 = 19,8 mL; m = 0,80 × 19,8 = 16 g.'},
 {id:'crv15',rtti:'R',ld:'gehalte',type:'mc',q:'Wat betekent [NaCl] = 0,50 M?',opts:['Er zit 0,50 mol NaCl in 1 liter oplossing.','Er zit 0,50 g NaCl in 1 liter oplossing.','Er zit 0,50 mol NaCl in 1 liter water.','0,50 % van de oplossing is NaCl.'],a:0,uitleg:'M is mol per liter oplossing (niet per liter oplosmiddel).'},

 /* ---------- rekenen aan reacties ---------- */
 {id:'crv16',rtti:'R',ld:'reactie',type:'mc',q:'C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O. Hoeveel mol O₂ is nodig voor 2,0 mol glucose?',opts:['12 mol','6,0 mol','2,0 mol','3,0 mol'],a:0,ftag:{1:'molverhouding',2:'molverhouding'},uitleg:'Molverhouding glucose : O₂ = 1 : 6.'},
 {id:'crv17',rtti:'T1',ld:'reactie',type:'getal',q:'CH₄ + 2 O₂ → CO₂ + 2 H₂O. Hoeveel gram CO₂ ontstaat bij de verbranding van 32,0 g methaan? M(CH₄) = 16,04 g mol⁻¹, M(CO₂) = 44,01 g mol⁻¹.',a:87.8,tol:.3,eenheid:'g',fouten:[[32,'Een massa blijft niet gelijk: reken via mol.'],[43.9,'Kijk nog eens naar de molverhouding.']],ftag:'molverhouding',uitleg:'n(CH₄) = 32,0 : 16,04 = 1,995 mol = n(CO₂); m = 1,995 × 44,01 = 87,8 g.'},
 {id:'crv18',rtti:'T1',ld:'reactie',type:'getal',q:'CaCO₃ → CaO + CO₂. Hoeveel kg CaO ontstaat uit 1,00 kg CaCO₃? M(CaCO₃) = 100,09 g mol⁻¹, M(CaO) = 56,08 g mol⁻¹.',a:.560,tol:.003,eenheid:'kg',uitleg:'n = 1000 : 100,09 = 9,991 mol; m(CaO) = 9,991 × 56,08 = 560 g = 0,560 kg.'},
 {id:'crv19',rtti:'R',ld:'reactie',type:'mc',q:'Uit 53,4 g water ontstaat bij elektrolyse 5,97 g waterstof. Hoeveel gram zuurstof ontstaat er?',opts:['47,4 g','59,4 g','5,97 g','26,7 g'],a:0,uitleg:'Wet van behoud van massa: 53,4 − 5,97 = 47,4 g.'},
 {id:'crv20',rtti:'R',ld:'reactie',type:'jo',q:'Juist of onjuist? Stappenplan voor rekenen aan reacties:',rij:[['Je begint met een kloppende reactievergelijking.',true],['Je past de molverhouding toe op de massa’s.',false],['Je rondt tussenantwoorden af op het juiste aantal cijfers.',false],['Je rekent de gevraagde stof eerst in mol uit.',true]],ftag:'molverhouding',uitleg:'De molverhouding geldt voor mol, niet voor gram. Rond alleen het eindantwoord af.'},

 /* ---------- overmaat ---------- */
 {id:'crv21',rtti:'T2',ld:'overmaat',type:'mc',q:'2 Mg + O₂ → 2 MgO. Je laat 12,0 g Mg (M = 24,31) reageren met 12,0 g O₂ (M = 32,00). Welke stof is in overmaat?',opts:['O₂','Mg','Geen van beide: de massa’s zijn gelijk.','MgO'],a:0,ftag:{1:'molverhouding',2:'molverhouding'},uitleg:'0,494 mol Mg heeft 0,247 mol O₂ nodig. Er is 0,375 mol O₂: zuurstof is in overmaat.'},
 {id:'crv22',rtti:'T2',ld:'overmaat',type:'getal',q:'2 Mg + O₂ → 2 MgO. Je laat 12,0 g Mg (M = 24,31 g mol⁻¹) reageren met 12,0 g O₂ (M = 32,00 g mol⁻¹). Al het magnesium reageert. Hoeveel gram zuurstof blijft over?',a:4.10,tol:.05,eenheid:'g',uitleg:'12,0 : 24,31 = 0,494 mol Mg. Nodig: 0,247 mol O₂ = 7,90 g. Over: 12,0 − 7,90 = 4,10 g.'},
 {id:'crv23',rtti:'I',ld:'overmaat',type:'mc',q:'Waarom doet een fabriek vaak een goedkope beginstof in overmaat?',opts:['Dan reageert de dure beginstof zo volledig mogelijk.','Dan ontstaat er meer product dan de molverhouding toelaat.','Dan is er geen reactievergelijking nodig.','Dan verloopt de reactie zonder energie.'],a:0,uitleg:'De stof in ondermaat bepaalt hoeveel product ontstaat. Die wil je helemaal laten reageren.'},
 {id:'bij1',rtti:"T1",ld:"dichtheid",type:"getal",q:"Hoeveel gram weegt 25,0 mL aceton? ρ = 0,79 g mL⁻¹.",a:19.75,tol:0.3,eenheid:"g",fouten:[[31.6, "Je deelde. Gebruik m = ρ·V."]],uitleg:"m = ρ·V = 0,79 × 25,0 = 19,75 g, afgerond 20 g."},
 {id:'bij2',rtti:"T2",ld:"dichtheid",type:"getal",q:"Je hebt 0,250 mol broom nodig. M(Br₂) = 159,8 g mol⁻¹, ρ = 3,1 g mL⁻¹. Hoeveel mL is dat?",a:12.8871,tol:0.2,eenheid:"mL",fouten:[[123.8, "Je vermenigvuldigde met de dichtheid. Gebruik V = m/ρ."]],uitleg:"m = 0,250 × 159,8 = 39,95 g. V = 39,95 / 3,1 = 12,9 mL."},
 {id:'bij3',rtti:"T1",ld:"significant",type:"mc",q:"Hoeveel significante cijfers heeft 0,0450 g?",opts:["3", "2", "4", "5"],a:0,uitleg:"Nullen vooraan tellen niet mee. De nul achteraan telt wel mee."},
 {id:'bij4',rtti:"T2",ld:"gehalte",type:"getal",q:"Een oplossing bevat 2,0 mmol Ca²⁺ per liter. M(Ca) = 40,08 g mol⁻¹. Bereken het gehalte in mg L⁻¹.",a:80.16,tol:1,eenheid:"mg L⁻¹",uitleg:"2,0 mmol × 40,08 mg mmol⁻¹ = 80 mg per liter."},
 {id:'bij5',rtti:"T2",ld:"overmaat",type:"getal",q:"N₂ + 3 H₂ → 2 NH₃. Je hebt 2,0 mol N₂ en 4,5 mol H₂. Hoeveel mol NH₃ kan er hoogstens ontstaan?",a:3,tol:0.03,eenheid:"mol",fouten:[[4, "Je rekende met N₂, maar H₂ raakt eerder op."]],uitleg:"Voor 2,0 mol N₂ is 6,0 mol H₂ nodig, dus H₂ is beperkend. 4,5 × 2/3 = 3,0 mol."},
 {id:'bij6',rtti:"T1",ld:"overmaat",type:"mc",q:"CaCO₃ + 2 HCl → CaCl₂ + H₂O + CO₂. Je hebt 0,10 mol CaCO₃ en 0,15 mol HCl. Welke stof blijft over?",opts:["CaCO₃, 0,025 mol", "HCl, 0,05 mol", "CaCO₃, 0,05 mol", "er blijft niets over"],a:0,uitleg:"0,15 mol HCl reageert met 0,075 mol CaCO₃. Er blijft 0,10 − 0,075 = 0,025 mol over."},
 {id:'bij7',rtti:"I",ld:"reactie",type:"mc",q:"Een carbonaat ontleedt: XCO₃ → XO + CO₂. Uit 10,0 g XCO₃ ontstaat 4,40 g CO₂ (M = 44,0 g mol⁻¹). Welk metaal is X? Mg = 24,3, Ca = 40,1, Fe = 55,8, Ba = 137,3 g mol⁻¹.",opts:["calcium", "magnesium", "ijzer", "barium"],a:0,uitleg:"4,40 g CO₂ is 0,100 mol, dus er was 0,100 mol XCO₃. M = 10,0 : 0,100 = 100 g mol⁻¹. Min CO₃ (60,0) blijft 40 over: calcium."},
 {id:'bij8',rtti:"I",ld:"reactie",type:"mc",q:"Een leerling maakt een neerslag, filtreert en weegt. Het rendement komt uit op 108%. De reactie en de berekening kloppen. Wat is de waarschijnlijkste oorzaak?",opts:["Het neerslag was nog nat.", "Er is een deel in het filter blijven zitten.", "De reactie was nog niet afgelopen.", "Er was te weinig van een van de beginstoffen."],a:0,uitleg:"Je kunt niet meer product krijgen dan theoretisch kan. Er is dus iets anders meegewogen. De andere oorzaken geven juist een te laag rendement."},
 {id:'bij9',rtti:"I",ld:"gehalte",type:"mc",q:"Voor een oplossing van 1,00 mol NaCl per liter doet een leerling 58,44 g NaCl in precies 1,00 L water. Waarom klopt de molariteit niet helemaal?",opts:["De oplossing heeft een ander volume dan het water.", "Een deel van het zout verdampt tijdens het oplossen.", "Het zout valt in ionen uiteen, dus er is 2,00 mol NaCl.", "De molaire massa van NaCl verandert in water."],a:0,uitleg:"De molariteit is het aantal mol per liter oplossing. Los het zout daarom op in minder water en vul aan tot 1,00 L in een maatkolf."},
 {id:'bij10',rtti:"I",ld:"significant",type:"mc",q:"Je weegt 2,1 g zout af, lost het op en vult aan tot 250,0 mL. Hoe krijg je de molariteit in meer significante cijfers?",opts:["met een nauwkeurigere balans", "met een nauwkeurigere maatkolf", "met een rekenmachine die meer cijfers geeft", "met een groter volume water"],a:0,uitleg:"De massa heeft maar twee significante cijfers en bepaalt dus de uitkomst. Het volume heeft er al vier."},
 {id:'bij11',rtti:"I",ld:"dichtheid",type:"mc",q:"Je mengt 50,0 mL water met 50,0 mL ethanol. Het mengsel heeft een volume van ongeveer 96 mL. Wat volgt daaruit?",opts:["De dichtheid van het mengsel is groter dan het gemiddelde van de twee.", "Er is 4 mL vloeistof verdwenen, dus de massa is kleiner geworden.", "De chemische hoeveelheid ethanol is kleiner geworden.", "De dichtheid van het mengsel is precies het gemiddelde van de twee."],a:0,uitleg:"De massa blijft gelijk, want er verdwijnen geen moleculen. Dezelfde massa in een kleiner volume geeft een grotere dichtheid. De moleculen passen beter tussen elkaar."}
 ],
});
})();
