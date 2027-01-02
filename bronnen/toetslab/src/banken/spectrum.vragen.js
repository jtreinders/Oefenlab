/* Vragenbank: Spectrum van waterstof (natuurkunde, vwo bovenbouw)
   Eigen vragen bij het Spectrumlab (natuurkunde/spectrumlab/): energieniveaus van waterstof (model van Bohr),
   fotonen bij emissie en absorptie, E = h·f, c = λ·f, de gebieden van het spectrum en de reeksen.
   Constanten zoals in het lab: h = 6,63·10⁻³⁴ J s, c = 3,00·10⁸ m/s, 1 eV = 1,60·10⁻¹⁹ J. Velden: zie banken/LEESMIJ.txt. */
(function(){
const LAB=['../natuurkunde/spectrumlab/#uitleg','Oefen dit in het Spectrumlab'];

TOETSLAB.add({
 id:'spectrum', soorten:true, vak:'natuurkunde', titel:'Spectrum van waterstof', jaren:[5,6], niveaus:['vwo'],
 omschrijving:'Energieniveaus van het waterstofatoom, fotonen bij emissie en absorptie, E = h·f en c = λ·f, en de reeksen van Lyman, Balmer en Paschen.',
 foutsoorten:{
  teken:{t:'Je rekent met een negatief foton',tip:'Een foton heeft altijd een positieve energie: ΔE = E(hoog) − E(laag).'},
  eenheid:{t:'Je haalt eV en J of nm en m door elkaar',tip:'1 eV = 1,60·10⁻¹⁹ J en 1 nm = 10⁻⁹ m. Reken eerst om, dan pas invullen.'},
 },
 leerdoelen:[
  {id:'niveaus',t:'Je kunt met E = −13,6 eV / n² de energie van een niveau van waterstof berekenen en uitleggen waarom die negatief is.',lab:LAB},
  {id:'foton',t:'Je kunt uitleggen dat bij een sprong een foton wordt uitgezonden of opgenomen met ΔE = h · f.',lab:LAB},
  {id:'golflengte',t:'Je kunt met E = h · f en c = λ · f de frequentie en de golflengte van een foton berekenen.',lab:LAB},
  {id:'gebied',t:'Je kunt bij een golflengte het gebied (uv, zichtbaar, infrarood) en de kleur noemen.',lab:LAB},
  {id:'reeksen',t:'Je kunt de reeksen van Lyman, Balmer en Paschen herkennen aan het laagste niveau.',lab:LAB},
  {id:'absorptie',t:'Je kunt het verschil tussen een emissie- en een absorptiespectrum uitleggen en toepassen.',lab:LAB},
  {id:'eenheden',t:'Je kunt rekenen met elektronvolt, joule en nanometer.',lab:LAB},
 ],
 vragen:[
 /* ---------- niveaus ---------- */
 {id:'sp01',rtti:'R',ld:'niveaus',type:'mc',q:'Hoe groot is de energie van waterstof in de grondtoestand (n = 1)?',opts:['−13,6 eV','+13,6 eV','0 eV','−3,40 eV'],a:0,uitleg:'E = −13,6 / 1² = −13,6 eV. Het elektron zit het sterkst gebonden.'},
 {id:'sp02',rtti:'T1',ld:'niveaus',type:'getal',q:'Bereken de energie van het niveau n = 3 van waterstof in eV. Rond af op twee decimalen.',a:-1.51,tol:0.011,eenheid:'eV',uitleg:'E = −13,6 / 3² = −13,6 / 9 = −1,51 eV.'},
 {id:'sp03',rtti:'T2',ld:'niveaus',type:'mc',q:'Waarom zijn de energieën van de niveaus negatief?',opts:['Het elektron is gebonden: je moet energie toevoegen om het los te maken tot E = 0.','Het elektron heeft een negatieve lading.','Het atoom verliest energie door straling.','Dat is een afspraak zonder betekenis.'],a:0,uitleg:'E = 0 hoort bij een los elektron (n = ∞). Een gebonden elektron heeft minder energie dan dat.'},
 {id:'sp04',rtti:'T1',ld:'niveaus',type:'getal',q:'Hoeveel energie (in eV) is nodig om een waterstofatoom in de grondtoestand te ioniseren?',a:13.6,tol:0.051,eenheid:'eV',uitleg:'Van −13,6 eV naar 0 eV: 13,6 eV.'},

 /* ---------- foton ---------- */
 {id:'sp05',rtti:'R',ld:'foton',type:'mc',q:'Wat gebeurt er als een elektron van n = 3 naar n = 2 springt?',opts:['Het atoom zendt een foton uit.','Het atoom neemt een foton op.','Het atoom wordt een ion.','Er gebeurt niets met licht.'],a:0,uitleg:'Van hoog naar laag: het atoom verliest energie. Die gaat weg als foton (emissie).'},
 {id:'sp06',rtti:'T1',ld:'foton',type:'getal',q:'Een elektron springt van n = 4 naar n = 2. Bereken de energie van het foton in eV. Rond af op twee decimalen.',a:2.55,tol:0.011,eenheid:'eV',ftag:'teken',uitleg:'E₄ = −0,85 eV en E₂ = −3,40 eV. ΔE = −0,85 − (−3,40) = 2,55 eV.'},
 {id:'sp07',rtti:'T2',ld:'foton',type:'mc',q:'Welke sprong geeft het foton met de grootste energie?',opts:['n = 2 → n = 1','n = 6 → n = 2','n = 4 → n = 3','n = 3 → n = 2'],a:0,uitleg:'De niveaus liggen onderaan het verst uit elkaar. 2 → 1 geeft 10,2 eV; de andere minder dan 3,1 eV.'},
 {id:'sp08',rtti:'T1',ld:'foton',type:'jo',q:'Juist of onjuist?',rij:[['Hoe groter de sprong in energie, hoe groter de frequentie van het foton.',true],['Een foton met meer energie heeft een grotere golflengte.',false],['Een atoom kan alleen fotonen met precies passende energie opnemen.',true]],p:2,uitleg:'E = h · f: meer energie, hogere frequentie, kleinere golflengte. Alleen passende fotonen worden opgenomen.'},

 /* ---------- golflengte ---------- */
 {id:'sp09',rtti:'R',ld:'golflengte',type:'mc',q:'Welke formule verbindt de golflengte en de frequentie van licht?',opts:['c = λ · f','E = m · c²','λ = f / c','c = f / λ'],a:0,uitleg:'De lichtsnelheid is golflengte maal frequentie.'},
 {id:'sp10',rtti:'T1',ld:'golflengte',type:'getal',q:'Een foton heeft een energie van 3,03·10⁻¹⁹ J. Bereken de frequentie in eenheden van 10¹⁴ Hz (dus: hoeveel keer 10¹⁴ Hz). Rond af op twee decimalen.',a:4.57,tol:0.021,eenheid:'× 10¹⁴ Hz',uitleg:'f = E / h = 3,03·10⁻¹⁹ / 6,63·10⁻³⁴ = 4,57·10¹⁴ Hz.'},
 {id:'sp11',rtti:'T1',ld:'golflengte',type:'getal',q:'Licht heeft een frequentie van 6,17·10¹⁴ Hz. Bereken de golflengte in nm. Rond af op een heel getal.',a:486,tol:1.5,eenheid:'nm',ftag:'eenheid',uitleg:'λ = c / f = 3,00·10⁸ / 6,17·10¹⁴ = 4,86·10⁻⁷ m = 486 nm.'},
 {id:'sp12',rtti:'T2',ld:'golflengte',type:'getal',q:'Een foton heeft een energie van 1,89 eV. Bereken de golflengte in nm. Rond af op een heel getal.',a:658,tol:3,eenheid:'nm',ftag:'eenheid',uitleg:'E = 1,89 × 1,60·10⁻¹⁹ = 3,02·10⁻¹⁹ J. λ = h·c / E = 6,63·10⁻³⁴ × 3,00·10⁸ / 3,02·10⁻¹⁹ ≈ 6,58·10⁻⁷ m ≈ 658 nm.'},

 /* ---------- gebied ---------- */
 {id:'sp13',rtti:'R',ld:'gebied',type:'mc',q:'Tussen welke golflengtes ligt zichtbaar licht ongeveer?',opts:['380 nm en 750 nm','10 nm en 100 nm','1 µm en 1 mm','750 nm en 2000 nm'],a:0,uitleg:'Korter dan ongeveer 380 nm is ultraviolet, langer dan ongeveer 750 nm infrarood.'},
 {id:'sp14',rtti:'T1',ld:'gebied',type:'koppel',q:'Koppel de golflengte aan het gebied.',paren:[['122 nm','ultraviolet'],['486 nm','zichtbaar (blauwgroen)'],['1875 nm','infrarood']],p:3,uitleg:'Lyman-α (122 nm) is uv, Hβ (486 nm) blauwgroen, Paschen-α (1875 nm) infrarood.'},
 {id:'sp15',rtti:'T1',ld:'gebied',type:'mc',q:'Welke kleur heeft de waterstoflijn van 656 nm?',opts:['rood','blauw','groen','violet'],a:0,uitleg:'656 nm is de rode H-alfalijn van de Balmerreeks.'},

 /* ---------- reeksen ---------- */
 {id:'sp16',rtti:'R',ld:'reeksen',type:'mc',q:'Naar welk niveau springt het elektron bij de Balmerreeks?',opts:['n = 2','n = 1','n = 3','n = 4'],a:0,uitleg:'Balmer: eindigt op n = 2. Lyman op n = 1, Paschen op n = 3.'},
 {id:'sp17',rtti:'T1',ld:'reeksen',type:'mc',q:'Waarom liggen alle lijnen van de Lymanreeks in het ultraviolet?',opts:['De sprong naar n = 1 is altijd minstens 10,2 eV: te veel energie voor zichtbaar licht.','Omdat het elektron dan uit het atoom vliegt.','Omdat n = 1 het hoogste niveau is.','Omdat ultraviolet de kleinste energie heeft.'],a:0,uitleg:'Zichtbaar licht heeft ongeveer 1,6 tot 3,3 eV. Lyman-fotonen hebben 10,2 eV of meer.'},
 {id:'sp18',rtti:'I',ld:'reeksen',type:'getal',q:'Een elektron zit op n = 4. Het kan in één of meer sprongen naar n = 1 vallen. Hoeveel verschillende spectraallijnen kunnen er zo ontstaan?',a:6,tol:0,eenheid:'lijnen',uitleg:'4→3, 4→2, 4→1, 3→2, 3→1 en 2→1: zes lijnen.'},

 /* ---------- absorptie ---------- */
 {id:'sp19',rtti:'R',ld:'absorptie',type:'mc',q:'Hoe ziet een absorptiespectrum eruit?',opts:['Een regenboog met donkere lijnen.','Lichte lijnen op een zwarte achtergrond.','Alleen een regenboog.','Alleen zwart.'],a:0,uitleg:'Het gas neemt bepaalde golflengtes op. Die ontbreken in het doorgelaten licht.'},
 {id:'sp20',rtti:'R',ld:'absorptie',type:'mc',q:'Waarom liggen de donkere lijnen van waterstofgas op dezelfde plek als de lichte lijnen van een waterstoflamp?',opts:['Opnemen en uitzenden horen bij dezelfde sprongen tussen dezelfde niveaus.','Toevallig.','Omdat het gas warm is.','Omdat donkere lijnen altijd op 656 nm liggen.'],a:0,uitleg:'Een foton van 2,55 eV wordt uitgezonden bij 4 → 2 en opgenomen bij 2 → 4.'},
 {id:'sp21',rtti:'R',ld:'absorptie',type:'mc',q:'In het licht van een ster zie je donkere lijnen. Wat kun je daaruit afleiden?',opts:['Welke elementen in de buitenste lagen van de ster zitten.','Hoe ver de ster weg is.','Hoe oud de ster is.','Hoeveel planeten de ster heeft.'],a:0,uitleg:'Elk element heeft eigen lijnen: een vingerafdruk. Zo is helium ontdekt in het spectrum van de zon.'},

 /* ---------- eenheden ---------- */
 {id:'sp22',rtti:'R',ld:'eenheden',type:'mc',q:'Wat is 1 elektronvolt (eV)?',opts:['1,60·10⁻¹⁹ J','6,63·10⁻³⁴ J','3,00·10⁸ J','1,00·10⁻⁹ J'],a:0,uitleg:'1 eV is de energie die een elektron krijgt bij een spanning van 1 V: 1,60·10⁻¹⁹ J.'},
 {id:'sp23',rtti:'T1',ld:'eenheden',type:'getal',q:'Reken 10,2 eV om naar joule. Geef het antwoord in eenheden van 10⁻¹⁸ J. Rond af op twee decimalen.',a:1.63,tol:0.011,eenheid:'× 10⁻¹⁸ J',ftag:'eenheid',uitleg:'10,2 × 1,60·10⁻¹⁹ = 1,63·10⁻¹⁸ J.'},
 {id:'sp24',rtti:'T1',ld:'eenheden',type:'mc',q:'Hoeveel meter is 486 nm?',opts:['4,86·10⁻⁷ m','4,86·10⁻⁹ m','4,86·10⁻⁶ m','4,86·10⁷ m'],a:0,ftag:{1:'eenheid',2:'eenheid'},uitleg:'486 nm = 486·10⁻⁹ m = 4,86·10⁻⁷ m.'},
 {id:'bij1',rtti:"T2",ld:"niveaus",type:"getal",q:"Een niveau van waterstof heeft een energie van −0,85 eV. Welk getal n hoort hierbij?",a:4,tol:0.01,eenheid:"",fouten:[[16, "Dat is n². Neem nog de wortel."]],uitleg:"n² = 13,6 / 0,85 = 16, dus n = 4."},
 {id:'bij2',rtti:"T2",ld:"foton",type:"getal",q:"Een waterstofatoom in de grondtoestand neemt een foton op en komt in n = 3. Bereken de energie van het foton in eV.",a:12.0889,tol:0.03,eenheid:"eV",fouten:[[1.51, "Dat is de grootte van E₃. Neem het verschil met de grondtoestand."]],uitleg:"E₃ = −13,6 / 9 = −1,51 eV. ΔE = −1,51 − (−13,6) = 12,09 eV."},
 {id:'bij3',rtti:"T2",ld:"golflengte",type:"getal",q:"Uv-licht heeft een golflengte van 121,6 nm. Bereken de energie van een foton in eV. Gebruik h·c = 1240 eV·nm.",a:10.1974,tol:0.101974,eenheid:"eV",fouten:[[0.098, "Je deelde andersom."]],uitleg:"E = 1240 / 121,6 = 10,2 eV. Dit is de sprong van n = 2 naar n = 1."},
 {id:'bij4',rtti:"T2",ld:"gebied",type:"mc",q:"Een foton heeft een golflengte van 1875 nm. Het hoort bij de sprong van n = 4 naar n = 3. Wat zie je met het blote oog?",opts:["niets, want dit is infrarood", "een rode lijn", "een blauwe lijn", "niets, want dit is ultraviolet"],a:0,uitleg:"Zichtbaar licht loopt van ongeveer 380 tot 750 nm. 1875 nm is langer."},
 {id:'bij5',rtti:"T1",ld:"gebied",type:"volgorde",q:"Zet op volgorde van de kleinste naar de grootste golflengte.",items:["ultraviolet", "blauw", "groen", "rood", "infrarood"],p:2,uitleg:"Hoe groter de golflengte, hoe kleiner de energie van een foton."},
 {id:'bij6',rtti:"R",ld:"reeksen",type:"koppel",q:"Koppel de sprong aan de reeks.",paren:[["n = 3 → n = 1", "Lyman"], ["n = 5 → n = 2", "Balmer"], ["n = 4 → n = 3", "Paschen"]],p:2,uitleg:"Het laagste niveau bepaalt de reeks: 1, 2 of 3."},
 {id:'bij7',rtti:"T2",ld:"reeksen",type:"getal",q:"Bereken de energie (in eV) van het foton met de kleinste energie uit de Lymanreeks.",a:10.2,tol:0.102,eenheid:"eV",fouten:[[13.6, "Dat is de grootste energie: vanaf n = ∞."]],uitleg:"Dat is de sprong van n = 2 naar n = 1: 13,6 × (1 − ¼) = 10,2 eV."},
 {id:'bij8',rtti:"I",ld:"absorptie",type:"mc",q:"Koud waterstofgas staat in de grondtoestand. Je schijnt er zichtbaar licht doorheen. Zie je donkere lijnen van de Balmerreeks?",opts:["Nee, want daarvoor moeten er atomen in n = 2 zijn.", "Ja, want waterstof neemt altijd rood licht op.", "Ja, maar alleen als het gas dik genoeg is.", "Nee, want absorptie bestaat alleen bij vaste stoffen."],a:0,uitleg:"Vanuit n = 1 is minstens 10,2 eV nodig. Een foton van zichtbaar licht heeft hoogstens ongeveer 3,3 eV."},
 {id:'bij9',rtti:"T1",ld:"absorptie",type:"mc",q:"Een atoom heeft de niveaus 0, 4,0 en 6,0 eV en zit in de grondtoestand. Welk foton kan het opnemen?",opts:["een foton van 6,0 eV", "een foton van 5,0 eV", "een foton van 2,0 eV", "elk foton van meer dan 4,0 eV"],a:0,uitleg:"De fotonenergie moet precies passen bij een sprong vanaf de grondtoestand. 2,0 eV past alleen vanaf het niveau van 4,0 eV."},
 {id:'bij10',rtti:"T1",ld:"eenheden",type:"getal",q:"Een foton heeft een energie van 4,0·10⁻¹⁹ J. Hoeveel eV is dat?",a:2.49688,tol:0.03,eenheid:"eV",fouten:[[6.4, "Je vermenigvuldigde de getallen. Van joule naar eV deel je."]],uitleg:"4,0·10⁻¹⁹ / 1,602·10⁻¹⁹ = 2,5 eV."},
 {id:'bij11',rtti:"T1",ld:"eenheden",type:"mc",q:"Waarom rekent men bij atomen liever in eV dan in joule?",opts:["Dan krijg je handige getallen van ongeveer 1 tot 100.", "Een eV is nauwkeuriger dan een joule.", "Joule mag je niet gebruiken voor licht.", "Een eV is groter dan een joule."],a:0,uitleg:"1 eV is maar 1,602·10⁻¹⁹ J."},
 {id:'bij12',rtti:"I",ld:"foton",type:"mc",q:"Een lamp met waterstofgas ziet er roze uit. Je kijkt door een prisma en ziet alleen een paar losse kleuren. Hoe ontstaat het roze?",opts:["Je oog telt de rode, blauwgroene en violette lijnen bij elkaar op.", "Waterstof zendt bij één sprong roze fotonen uit.", "Het glas van de lamp is roze en houdt de andere kleuren tegen."],a:0,uitleg:"Roze komt niet voor in het spectrum. Er bestaat geen foton met een ‘roze’ golflengte."},
 {id:'bij13',rtti:"I",ld:"niveaus",type:"mc",q:"De lijnen van de Balmerreeks liggen aan de violette kant steeds dichter bij elkaar. Waardoor komt dat?",opts:["De hoge energieniveaus liggen steeds dichter bij elkaar.", "De lage energieniveaus liggen steeds dichter bij elkaar.", "Violet licht wordt door het prisma minder afgebogen."],a:0,uitleg:"De sprongen komen van steeds hogere niveaus naar n = 2. Die hoge niveaus schelen nog maar weinig in energie."},
 {id:'bij14',rtti:"I",ld:"absorptie",type:"mc",q:"In zonlicht dat op aarde aankomt, zit een donkere lijn die in de ruimte ontbreekt. Boven de aarde, in een satelliet, zie je die lijn niet. Wat volgt daaruit?",opts:["De lijn ontstaat in de dampkring van de aarde.", "De lijn ontstaat in de buitenste laag van de zon.", "De satelliet zendt precies dat licht zelf uit."],a:0,uitleg:"Gassen in onze lucht, zoals zuurstof, nemen ook licht op. Sterrenkundigen moeten daar rekening mee houden."},
 {id:'bij15',rtti:"I",ld:"golflengte",type:"mc",q:"Een tl-buis bevat kwikdamp. Die zendt vooral ultraviolet licht uit. Aan de binnenkant zit een witte laag, die zichtbaar licht uitzendt. Waarom kan die laag ultraviolet wel omzetten in zichtbaar licht, maar infrarood niet?",opts:["Een foton ultraviolet heeft meer energie dan een foton zichtbaar licht.", "Een foton ultraviolet heeft minder energie dan een foton zichtbaar licht.", "Infrarood licht gaat langzamer dan zichtbaar licht."],a:0,uitleg:"Uit een foton met veel energie kan een foton met minder energie ontstaan. De rest wordt warmte. Andersom komt de laag energie tekort."}
 ]
});
})();
