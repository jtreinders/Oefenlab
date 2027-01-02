/* Vragenbank: Titreren (scheikunde, bovenbouw)
   Eigen vragen bij het Titreerlab (scheikunde/titreerlab.html): indicatoren en omslagtrajecten (Binas tabel 36,
   waarden zoals in het lab), een indicator kiezen, de uitvoering, berekenen en verdunnen.
   Zoutzuur met natronloog (H⁺ + OH⁻ → H₂O). Velden: zie banken/LEESMIJ.txt. */
(function(){
const LAB=['../scheikunde/titreerlab.html?tab=uitleg','Oefen dit in het Titreerlab'];

TOETSLAB.add({
 id:'titreren', soorten:true, vak:'scheikunde', titel:'Titreren', jaren:[3,4,5], niveaus:['vmbo-gt','havo','vwo'],
 omschrijving:'Indicatoren en omslagtrajecten, een geschikte indicator kiezen, nauwkeurig titreren, de concentratie berekenen en verdunnen.',
 foutsoorten:{
  eenheid:{t:'Je rekent niet goed met mmol, mL en mol/L',tip:'mmol = mol/L × mL. Concentratie (mol/L) = mmol : mL.'},
  verdund:{t:'Je vergeet de verdunning terug te rekenen',tip:'Je titreert de verdunde oplossing. Vermenigvuldig met de verdunningsfactor om de concentratie in de fles te krijgen.'},
 },
 leerdoelen:[
  {id:'omslag',t:'Je kunt in Binas tabel 36 het omslagtraject en de kleur van een indicator bij een pH aflezen.',lab:LAB},
  {id:'kiezen',t:'Je kunt een indicator kiezen waarvan het omslagtraject in de pH-sprong rond het equivalentiepunt ligt.',lab:LAB},
  {id:'uitvoeren',t:'Je kunt een titratie nauwkeurig uitvoeren: pipet, buret aflezen en het eindpunt herkennen.',lab:LAB},
  {id:'berekenen',t:'Je kunt uit het verbruik de concentratie van het zuur berekenen.',lab:LAB},
  {id:'verdunnen',t:'Je kunt een verdunning kiezen en de concentratie in de fles terugrekenen.',lab:LAB},
 ],
 vragen:[
 /* ---------- omslag ---------- */
 {id:'ti01',rtti:'R',ld:'omslag',type:'mc',q:'Wat is het omslagtraject van een indicator?',opts:['Het pH-gebied waarin de kleur geleidelijk van de ene naar de andere kleur gaat.','De pH waarbij de oplossing neutraal is.','Het volume waarbij het eindpunt bereikt is.','De kleur van de indicator in water.'],a:0,uitleg:'Binnen het omslagtraject zie je een mengkleur. Daarbuiten zie je de zure of de basische kleur.'},
 {id:'ti02',rtti:'T1',ld:'omslag',type:'mc',q:'Broomthymolblauw heeft een omslagtraject van pH 6,0 tot 7,6 (geel → blauw). Welke kleur zie je bij pH 9?',opts:['blauw','geel','groen','kleurloos'],a:0,uitleg:'pH 9 ligt boven het omslagtraject: je ziet de basische kleur, blauw.'},
 {id:'ti03',rtti:'T1',ld:'omslag',type:'mc',q:'Fenolftaleïne heeft een omslagtraject van pH 8,2 tot 10,0 (kleurloos → paars). Welke kleur heeft het in zoutzuur?',opts:['kleurloos','paars','rood','geel'],a:0,uitleg:'Zoutzuur heeft een lage pH, onder 8,2. Dan is fenolftaleïne kleurloos.'},
 {id:'ti04',rtti:'T2',ld:'omslag',type:'mc',q:'Thymolblauw heeft twee omslagtrajecten: 1,2–2,8 (rood → geel) en 8,0–9,6 (geel → blauw). Welke kleur zie je bij pH 5?',opts:['geel','rood','blauw','groen'],a:0,uitleg:'pH 5 ligt tussen de twee omslagtrajecten in. Daar is thymolblauw geel.'},

 /* ---------- kiezen ---------- */
 {id:'ti05',rtti:'R',ld:'kiezen',type:'mc',q:'Bij de titratie van zoutzuur met natronloog springt de pH rond het equivalentiepunt van ongeveer 4 naar ongeveer 10. Welke indicator is geschikt?',opts:['een indicator met een omslagtraject tussen pH 4 en 10','een indicator met een omslagtraject onder pH 3','een indicator met een omslagtraject boven pH 11','elke indicator is even geschikt'],a:0,uitleg:'De indicator moet omslaan in de sprong. Dan slaat hij om bij één druppel.'},
 {id:'ti06',rtti:'R',ld:'kiezen',type:'mm',q:'Welke indicatoren zijn geschikt voor de titratie van zoutzuur met natronloog? Kies alle goede antwoorden.',opts:['broomthymolblauw (6,0–7,6)','fenolftaleïne (8,2–10,0)','methylrood (4,8–6,0)','dimethylgeel (2,9–4,0)'],a:[0,1,2],uitleg:'Alle drie hebben een omslagtraject in de sprong tussen pH 4 en 10. Dimethylgeel slaat al om vóór de sprong.'},
 {id:'ti07',rtti:'T2',ld:'kiezen',type:'mc',q:'Waarom is rodekoolsap geen handige indicator voor een titratie?',opts:['Het heeft veel omslagen, dus bij het eindpunt is de kleurverandering moeilijk te zien.','Het slaat nooit om.','Het reageert met natronloog.','Het is giftig.'],a:0,uitleg:'Kies liever een indicator met één duidelijk omslagtraject in de sprong.'},
 {id:'ti08',rtti:'R',ld:'kiezen',type:'mc',q:'Je titreert met thymolblauw. Aan het begin verandert de kleur al van rood naar geel. Is dat het eindpunt?',opts:['Nee, dat is de eerste omslag (pH 1,2–2,8); het eindpunt is de tweede omslag.','Ja, je moet direct stoppen.','Ja, want de kleur is veranderd.','Nee, thymolblauw slaat nooit om bij het eindpunt.'],a:0,uitleg:'De eerste omslag zie je al in het zure gebied. Titreer door tot de omslag naar blauw.'},

 /* ---------- uitvoeren ---------- */
 {id:'ti09',rtti:'R',ld:'uitvoeren',type:'mc',q:'Hoe lees je een buret af?',opts:['Bij de onderkant van de meniscus, in twee decimalen.','Bij de bovenkant van de meniscus, in hele mL.','Van bovenaf, schuin kijkend.','Het maakt niet uit waar.'],a:0,uitleg:'Lees op ooghoogte af, bij de onderkant van de meniscus, bijvoorbeeld 12,35 mL.'},
 {id:'ti10',rtti:'R',ld:'uitvoeren',type:'mc',q:'Je doet 20 mL water bij de 10,00 mL zoutzuur in de erlenmeyer. Verandert dat het verbruik aan natronloog?',opts:['Nee, de hoeveelheid H⁺ blijft gelijk.','Ja, je hebt meer natronloog nodig.','Ja, je hebt minder natronloog nodig.','Ja, het eindpunt verdwijnt.'],a:0,uitleg:'Water verandert het aantal mmol H⁺ niet. Alleen de concentratie in de erlenmeyer wordt lager.'},
 {id:'ti11',rtti:'R',ld:'uitvoeren',type:'mc',q:'Wanneer heb je het eindpunt bereikt?',opts:['Als de kleur na één druppel blijft, ook na zwenken.','Als je ergens even een andere kleur ziet.','Als de buret leeg is.','Na precies 10 mL.'],a:0,uitleg:'Een kleur die na zwenken weer verdwijnt, is nog geen eindpunt.'},
 {id:'ti12',rtti:'T2',ld:'uitvoeren',type:'mc',q:'Waarom voeg je de laatste milliliter druppel voor druppel toe?',opts:['Zodat je niet voorbij het eindpunt gaat; één druppel kan al genoeg zijn.','Om de buret te sparen.','Omdat de reactie anders niet verloopt.','Om de indicator te verdunnen.'],a:0,uitleg:'Rond het equivalentiepunt springt de pH bij één druppel. Ga je te ver, dan is je verbruik te groot.'},

 /* ---------- berekenen ---------- */
 {id:'ti13',rtti:'T1',ld:'berekenen',type:'getal',q:'Je verbruikt 12,40 mL natronloog van 0,100 mol/L. Hoeveel mmol OH⁻ is dat?',a:1.24,tol:0.005,eenheid:'mmol',ftag:'eenheid',uitleg:'0,100 mol/L × 12,40 mL = 1,24 mmol.'},
 {id:'ti14',rtti:'T1',ld:'berekenen',type:'getal',q:'Er reageert 1,24 mmol OH⁻ met het zoutzuur (H⁺ + OH⁻ → H₂O). Je had 10,00 mL zoutzuur gepipetteerd. Bereken de concentratie van het zoutzuur.',a:0.124,tol:0.0005,eenheid:'mol/L',ftag:'eenheid',uitleg:'1,24 mmol H⁺ : 10,00 mL = 0,124 mol/L.'},
 {id:'ti15',rtti:'T2',ld:'berekenen',type:'getal',q:'Je titreert 10,00 mL zoutzuur met natronloog van 0,100 mol/L. Het verbruik is 8,55 mL. Bereken de concentratie van het zoutzuur.',a:0.0855,tol:0.0003,eenheid:'mol/L',ftag:'eenheid',uitleg:'0,100 × 8,55 = 0,855 mmol. 0,855 : 10,00 = 0,0855 mol/L.'},
 {id:'ti16',rtti:'R',ld:'berekenen',type:'mc',q:'Waarom is het aantal mmol H⁺ gelijk aan het aantal mmol OH⁻ bij het equivalentiepunt?',opts:['Ze reageren 1 : 1 volgens H⁺ + OH⁻ → H₂O.','Omdat de volumes gelijk zijn.','Omdat de indicator dat aangeeft.','Omdat de concentraties gelijk zijn.'],a:0,uitleg:'De molverhouding in de reactievergelijking is 1 : 1.'},

 /* ---------- verdunnen ---------- */
 {id:'ti17',rtti:'T1',ld:'verdunnen',type:'getal',q:'Je pipetteert 10 mL zoutzuur in een maatkolf van 250 mL en vult aan tot de streep. Hoe groot is de verdunningsfactor?',a:25,tol:0,uitleg:'Verdunningsfactor = volume maatkolf : volume pipet = 250 : 10 = 25.'},
 {id:'ti18',rtti:'T2',ld:'verdunnen',type:'getal',q:'De verdunde oplossing heeft een concentratie van 0,0640 mol/L. De verdunningsfactor is 25. Bereken de concentratie in de fles.',a:1.6,tol:0.005,eenheid:'mol/L',ftag:'verdund',uitleg:'0,0640 × 25 = 1,60 mol/L.'},
 {id:'ti19',rtti:'I',ld:'verdunnen',type:'mc',q:'Waarom verdun je het zoutzuur uit de fles eerst?',opts:['Het is veel sterker dan de natronloog; zonder verdunnen raakt de buret leeg voor het eindpunt.','Omdat geconcentreerd zuur niet reageert.','Om de indicator te laten werken.','Om water te besparen.'],a:0,uitleg:'Het zuur kan tot ongeveer 20 keer zo sterk zijn als de natronloog.'},
 {id:'ti20',rtti:'I',ld:'verdunnen',type:'mc',q:'Je verbruik is maar 2,1 mL. Wat is het beste om te doen?',opts:['Minder verdunnen of een grotere pipet nemen, zodat het verbruik tussen 10 en 40 mL komt.','Nog meer verdunnen.','Het resultaat zo gebruiken; dat is het nauwkeurigst.','Een andere indicator kiezen.'],a:0,uitleg:'Bij een klein verbruik is de afleesfout relatief groot. Een verbruik van 10 tot 40 mL is ideaal.'},
 {id:'bij1',rtti:"T2",ld:"omslag",type:"mc",q:"Methylrood slaat om tussen pH 4,2 en 6,3 (rood → geel). Je ziet een oranje kleur. Wat weet je over de pH?",opts:["Die ligt tussen 4,2 en 6,3.", "Die is precies 7.", "Die is lager dan 4,2.", "Die is hoger dan 6,3."],a:0,uitleg:"In het omslagtraject zie je een mengkleur."},
 {id:'bij2',rtti:"T2",ld:"kiezen",type:"mc",q:"Bij een titratie ligt het equivalentiepunt bij pH 8,7. Welke indicator kies je?",opts:["fenolftaleïne (8,2–10,0)", "methyloranje (3,2–4,4)", "methylrood (4,2–6,3)", "broomthymolblauw (6,0–7,6)"],a:0,uitleg:"Het omslagtraject moet rond de pH van het equivalentiepunt liggen."},
 {id:'bij3',rtti:"R",ld:"uitvoeren",type:"volgorde",q:"Zet de stappen van een titratie in de goede volgorde.",items:["De buret spoelen en vullen.", "Een vast volume in de erlenmeyer pipetteren.", "Een paar druppels indicator toevoegen.", "Natronloog toevoegen tot de kleur blijft.", "De eindstand aflezen."],p:2,uitleg:"Je leest ook de beginstand af, vóór je begint."},
 {id:'bij4',rtti:"T2",ld:"berekenen",type:"getal",q:"Je titreert 25,00 mL zoutzuur met 20,00 mL natronloog van 0,150 mol/L. Bereken de concentratie van het zoutzuur in mol/L.",a:0.12,tol:0.0012,eenheid:"mol/L",fouten:[[0.1875, "Je draaide de volumes om."]],uitleg:"20,00 × 0,150 = 3,00 mmol. 3,00 / 25,00 = 0,120 mol/L."},
 {id:'bij5',rtti:"T2",ld:"verdunnen",type:"getal",q:"Je verdunt 5,00 mL schoonmaakmiddel tot 100 mL. In de verdunde oplossing is de concentratie 0,052 mol/L. Bereken de concentratie in de fles.",a:1.04,tol:0.0104,eenheid:"mol/L",fouten:[[0.0026, "De oplossing in de fles is sterker, dus vermenigvuldig je."]],uitleg:"De verdunningsfactor is 100 / 5,00 = 20. 20 × 0,052 = 1,04 mol/L."},
 {id:'bij6',rtti:"I",ld:"uitvoeren",type:"mc",q:"In de punt van de buret zit een luchtbel. Tijdens het titreren van zoutzuur schiet de bel eruit. Wat merk je daarvan in je uitkomst?",opts:["De berekende concentratie van het zuur is te hoog.", "De berekende concentratie van het zuur is te laag.", "Niets, want lucht reageert niet met zuur.", "Niets, want de indicator slaat op hetzelfde moment om."],a:0,uitleg:"De natronloog vult eerst de plek van de bel. Je leest dus meer verbruik af dan er echt in de erlenmeyer kwam."},
 {id:'bij7',rtti:"I",ld:"uitvoeren",type:"open",q:"Er zit nog een beetje water in de erlenmeyer. Dat is niet erg. Zit er nog water in de pipet, dan is dat wel een probleem. Leg het verschil uit.",model:"Water in de erlenmeyer verandert de hoeveelheid zuur niet. Water in de pipet verdunt het zuur. Dan zit er minder zuur in de 10,00 mL die je afmeet.",punten:[["In de erlenmeyer blijft de hoeveelheid zuur gelijk.", 1], ["In de pipet wordt het zuur verdund, zodat je minder zuur afmeet.", 1]],p:2,uitleg:"Spoel een pipet daarom eerst met de oplossing die je gaat afmeten."},
 {id:'bij8',rtti:"I",ld:"kiezen",type:"mc",q:"Je titreert azijnzuur met natronloog. Het equivalentiepunt ligt bij pH 8,7. Je gebruikt per ongeluk methylrood (omslag 4,8–6,0). Wat gebeurt er?",opts:["De kleur slaat te vroeg om, dus je vindt een te laag verbruik.", "De kleur slaat te laat om, dus je vindt een te hoog verbruik.", "De kleur slaat helemaal niet om.", "De kleur slaat op het goede moment om, want het verschil is klein."],a:0,uitleg:"De pH stijgt tijdens de titratie. Hij komt eerst langs 4,8–6,0 en pas later bij 8,7."}
 ]
});
})();
