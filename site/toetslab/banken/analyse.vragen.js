/* Vragenbank: Analysetechnieken (scheikunde, havo/vwo bovenbouw)
   Eigen vragen bij het lab Analysetechnieken: massaspectrometrie, IR,
   ijklijn, gehaltebepaling met een titratie en chromatografie.
   Velden: zie banken/LEESMIJ.txt. Geen tekst uit een methode. */
(function(){
const L=['../scheikunde/analyse/','Oefen dit bij Analysetechnieken'];

TOETSLAB.add({
 foutsoorten:{
  basispiek:{t:'Je verwart de basispiek met de molecuulpiek',tip:'De molecuulpiek is de zwaarste piek; de basispiek is de hoogste.'},
  verhouding:{t:'Je vergeet de molverhouding',tip:'Gebruik de coëfficiënten uit de reactievergelijking.'},
 },
 id:'analyse', vak:'scheikunde', titel:'Analysetechnieken', jaren:[5,6], niveaus:['havo'], niveauNamen:{'havo':'havo/vwo'},
 omschrijving:'Massaspectrometrie, infraroodspectroscopie, ijklijn, gehaltebepaling en chromatografie.',
 leerdoelen:[
  {id:'ms',t:'Je kunt een massaspectrum van een molecuul gebruiken: molecuulpiek, fragmenten, isotopen.',lab:L},
  {id:'ir',t:'Je kunt karakteristieke groepen herkennen in een IR-spectrum.',lab:L},
  {id:'ijk',t:'Je kunt een concentratie bepalen met een ijklijn.',lab:L},
  {id:'tit',t:'Je kunt een gehalte berekenen uit een titratie.',lab:L},
  {id:'chrom',t:'Je kunt stoffen herkennen met chromatografie: Rf-waarde, retentietijd en piekoppervlak.',lab:L},
 ],
 vragen:[
 {id:'an01',rtti:'R',ld:'ms',type:'mc',q:'Wat is de molecuulpiek in een massaspectrum?',opts:['de piek van het hele molecuul min één elektron','de hoogste piek','de piek van het lichtste fragment','de piek van het eerste elektron'],a:0,ftag:{1:'basispiek'},uitleg:'De molecuulpiek geeft de molecuulmassa; de hoogste piek heet de basispiek.'},
 {id:'an02',rtti:'T1',ld:'ms',type:'getal',q:'Propanon (CH₃COCH₃, 58 u) geeft een sterke piek bij m/z = 43. Hoeveel u is er afgesplitst?',a:15,tol:0,uitleg:'58 − 43 = 15: een CH₃-groep. Over blijft CH₃CO⁺.'},
 {id:'an03',rtti:'T2',ld:'ms',type:'mc',q:'Propaan-1-ol en propaan-2-ol hebben allebei een molecuulpiek bij 60. Propaan-1-ol heeft een basispiek bij 31, propaan-2-ol bij 45. Welk ion geeft de piek bij 31?',opts:['CH₂OH⁺','C₂H₅O⁺','C₃H₇⁺','CHO⁺'],a:0,uitleg:'CH₂OH⁺: 12 + 2 + 16 + 1 = 31. Dat ontstaat alleen als de OH aan het eind van de keten zit.'},
 {id:'an04',rtti:'T2',ld:'ms',type:'mc',q:'Een spectrum heeft twee pieken van bijna gelijke hoogte bij m/z = 108 en 110. Wat zit er in het molecuul?',opts:['één broomatoom','één chlooratoom','twee chlooratomen','geen halogeen'],a:0,uitleg:'⁷⁹Br en ⁸¹Br komen ongeveer even vaak voor: twee pieken 1 : 1, 2 uit elkaar.'},
 {id:'an05',rtti:'R',ld:'ir',type:'mc',q:'Welke binding geeft een smal, diep dal rond 1715 cm⁻¹?',opts:['C=O','O–H','C–H','C=C'],a:0,uitleg:'C=O absorbeert tussen ongeveer 1680 en 1750 cm⁻¹.'},
 {id:'an06',rtti:'T1',ld:'ir',type:'mc',q:'Een IR-spectrum heeft een brede band rond 3350 cm⁻¹ en géén band rond 1700 cm⁻¹. Welke stof past daarbij?',opts:['ethanol','propanon','ethaanzuur','ethylethanoaat'],a:0,uitleg:'O–H zonder C=O: een alcohol.'},
 {id:'an07',rtti:'T2',ld:'ir',type:'mc',q:'Hoe onderscheid je met IR ethaanzuur van ethylethanoaat?',opts:['Alleen ethaanzuur heeft een heel brede O–H-band','Alleen ethylethanoaat heeft een C=O-band','Alleen ethaanzuur heeft C–H-banden','Dat kan niet met IR'],a:0,uitleg:'Beide hebben C=O; het carbonzuur heeft daarnaast een brede O–H.'},
 {id:'an08',rtti:'R',ld:'ijk',type:'mc',q:'Waarom is een ijklijn bij colorimetrie een rechte lijn door de oorsprong?',opts:['De extinctie is evenredig met de concentratie','De kleur verandert met de concentratie','Het monster is altijd verdund','De golflengte is constant'],a:0,uitleg:'Wet van Lambert-Beer: E = ε · c · l.'},
 {id:'an09',rtti:'T1',ld:'ijk',type:'getal',q:'Voor een ijklijn geldt E = 0,16 × c (c in mg/L). Een monster heeft E = 0,36. Wat is c in mg/L (twee decimalen)?',a:2.25,tol:0.01,uitleg:'c = 0,36 / 0,16 = 2,25 mg/L.'},
 {id:'an10',rtti:'T2',ld:'ijk',type:'getal',q:'Een monster wordt 10 keer verdund. In de verdunde oplossing lees je 0,42 g/L af. Wat is de concentratie in het oorspronkelijke monster in g/L (één decimaal)?',a:4.2,tol:0.05,uitleg:'0,42 × 10 = 4,2 g/L.'},
 {id:'an11',rtti:'T1',ld:'tit',type:'getal',q:'10,00 mL azijn wordt getitreerd met 0,100 M natronloog: 15,20 mL. CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O. Hoeveel mmol ethaanzuur zat er in het monster (drie decimalen)?',a:1.52,tol:0.002,uitleg:'0,100 × 15,20 = 1,520 mmol OH⁻ = 1,520 mmol ethaanzuur (1 : 1).'},
 {id:'an12',rtti:'T2',ld:'tit',type:'getal',q:'Een maagtablet wordt getitreerd: 18,00 mL 0,500 M zoutzuur. CaCO₃ + 2 H₃O⁺ → Ca²⁺ + CO₂ + 3 H₂O. Hoeveel mg CaCO₃ (100,09 g/mol) zat er in de tablet (één decimaal)?',a:450.4,tol:0.3,ftag:'verhouding',uitleg:'9,000 mmol H₃O⁺ / 2 = 4,500 mmol CaCO₃ × 100,09 = 450,4 mg.'},
 {id:'an13',rtti:'I',ld:'tit',type:'mc',q:'Waarom gebruik je bij een maagtablet vaak een terugtitratie?',opts:['Calciumcarbonaat lost slecht op en reageert traag','Er is geen indicator','Zoutzuur is te zwak','Het tablet bevat geen calcium'],a:0,uitleg:'Je voegt een bekende overmaat zuur toe en titreert wat over is.'},
 {id:'an14',rtti:'R',ld:'chrom',type:'mc',q:'Wat is de retentietijd bij gaschromatografie?',opts:['de tijd die een stof nodig heeft om door de kolom te gaan','de tijd waarin het hele mengsel verdampt','de breedte van een piek in minuten','de tijd tussen twee pieken'],a:0,uitleg:'Elke stof komt na een eigen tijd uit de kolom. Door die tijd te vergelijken met die van een zuivere stof herken je de stof.'},
 {id:'an15',rtti:'T1',ld:'chrom',type:'getal',q:'Op een papierchromatogram staat een vlek 5,4 cm boven de startlijn. Het loopmiddelfront staat 7,5 cm boven de startlijn. Bereken de Rf-waarde (twee decimalen).',a:0.72,tol:0.005,uitleg:'Rf = afstand van de vlek / afstand van het front = 5,4 / 7,5 = 0,72. Een Rf-waarde is nooit groter dan 1.'},
 {id:'an16',rtti:'T1',ld:'chrom',type:'getal',q:'Een kleurstof heeft een Rf-waarde van 0,45. Het loopmiddelfront staat 8,0 cm boven de startlijn. Hoeveel cm boven de startlijn verwacht je de vlek (één decimaal)?',a:3.6,tol:0.05,uitleg:'Afstand van de vlek = Rf × afstand van het front = 0,45 × 8,0 = 3,6 cm.'},
 {id:'an17',rtti:'T2',ld:'chrom',type:'mc',q:'Een mengsel geeft twee vlekken, op 2,4 cm en 5,6 cm. Het front staat op 8,0 cm. Bij hetzelfde loopmiddel geldt: Rf(P) = 0,30, Rf(Q) = 0,56 en Rf(S) = 0,70. Welke stoffen kunnen in het mengsel zitten?',opts:['P en S','P en Q','Q en S','P, Q en S'],a:0,uitleg:'2,4 / 8,0 = 0,30 (P) en 5,6 / 8,0 = 0,70 (S). Bij 0,56 is geen vlek te zien.'},
 {id:'an18',rtti:'T2',ld:'chrom',type:'getal',q:'Een gaschromatogram heeft drie pieken met oppervlak 360, 90 en 150. Elke stof geeft per gram even veel oppervlak. Wat is het massapercentage van de stof met piekoppervlak 90 (heel getal)?',a:15,tol:0.5,uitleg:'Totaal oppervlak = 360 + 90 + 150 = 600. Dus 90 / 600 × 100 % = 15 %.'},
 {id:'an19',rtti:'I',ld:'chrom',type:'mc',q:'Een leerling herhaalt een papierchromatogram met een ander loopmiddel. Dezelfde kleurstof heeft nu een andere Rf-waarde. Hoe komt dat?',opts:['De kleurstof verdeelt zich anders over het papier en het loopmiddel','De kleurstof heeft een andere molecuulmassa gekregen','Het front is verder gelopen, dus de Rf-waarde wordt altijd groter','De Rf-waarde hangt af van de hoeveelheid kleurstof'],a:0,uitleg:'Hoe beter een stof oplost in het loopmiddel en hoe minder hij aan het papier hecht, hoe verder hij komt. Vergelijk Rf-waarden dus alleen bij hetzelfde loopmiddel.'},
 {id:'bij1',rtti:"T1",ld:"ms",type:"getal",q:"De molecuulpiek van een alkanol ligt bij m/z = 46. Er is een fragmentpiek bij 31. Hoeveel u is er afgesplitst?",a:15,tol:1.5e-05,eenheid:"u",uitleg:"46 − 31 = 15 u. Dat past bij een CH₃-groep."},
 {id:'bij2',rtti:"T1",ld:"ir",type:"mc",q:"In een IR-spectrum zie je een sterk dal rond 1720 cm⁻¹, maar geen brede band boven 3000 cm⁻¹ van een OH-groep. Welke stof kan het zijn?",opts:["propanon", "propaan-1-ol", "propaanzuur", "propaan"],a:0,uitleg:"Het dal hoort bij C=O. Zonder OH-groep blijft propanon over."},
 {id:'bij3',rtti:"T2",ld:"ir",type:"mc",q:"Je oxideert propaan-2-ol tot propanon. Hoe zie je met IR dat de reactie klaar is?",opts:["De brede OH-band is weg en er is een C=O-band.", "De C=O-band is weg en er is een OH-band.", "Het hele spectrum is verdwenen.", "De C–H-banden zijn weg."],a:0,uitleg:"Propanon heeft nog wel C–H-bindingen."},
 {id:'bij4',rtti:"T1",ld:"ijk",type:"getal",q:"Een standaard van 5,0 mg/L heeft een extinctie van 0,40. Een monster heeft 0,28. De ijklijn gaat door de oorsprong. Bereken de concentratie in mg/L.",a:3.5,tol:0.035,eenheid:"mg/L",fouten:[[7.14, "Je draaide de verhouding om."]],uitleg:"c = 0,28 / 0,40 × 5,0 = 3,5 mg/L."},
 {id:'bij5',rtti:"T2",ld:"ijk",type:"mc",q:"Een monster heeft een extinctie die hoger is dan die van alle standaarden. Wat doe je?",opts:["het monster verdunnen en opnieuw meten", "de ijklijn gewoon heel ver doortrekken", "de hoogste standaard als antwoord nemen", "een langere cuvet gebruiken"],a:0,uitleg:"Buiten de ijklijn weet je niet zeker of het verband nog recht is."},
 {id:'bij6',rtti:"T1",ld:"tit",type:"getal",q:"Voor een titratie is 12,50 mL 0,200 M natronloog nodig. Hoeveel mmol OH⁻ is dat?",a:2.5,tol:0.025,eenheid:"mmol",fouten:[[62.5, "Je deelde. Vermenigvuldig volume en molariteit."]],uitleg:"12,50 × 0,200 = 2,50 mmol."},
 {id:'bij7',rtti:"T2",ld:"tit",type:"getal",q:"20,0 mL zwavelzuur (H₂SO₄) wordt getitreerd met 16,0 mL 0,100 M natronloog. Beide H⁺ reageren. Bereken [H₂SO₄] in mol/L.",a:0.04,tol:0.0004,eenheid:"mol/L",fouten:[[0.08, "H₂SO₄ staat twee H⁺ af. Deel door 2."]],uitleg:"16,0 × 0,100 = 1,60 mmol OH⁻. Dat is 0,80 mmol H₂SO₄. 0,80 / 20,0 = 0,040 mol/L."}
 ]
});
})();
