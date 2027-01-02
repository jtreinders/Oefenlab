/* Vragenbank: Organische reacties (scheikunde, havo/vwo bovenbouw)
   Eigen vragen bij het lab Organische reacties: substitutie, additie, eliminatie,
   kraken, verbranding en oxidatie van alkanolen.
   Velden: zie banken/LEESMIJ.txt. Geen tekst uit een methode. */
(function(){
const L=['../scheikunde/organische-reacties/','Oefen dit bij Organische reacties'];

TOETSLAB.add({
 foutsoorten:{
  type:{t:'Je verwart additie, substitutie en eliminatie',tip:'Additie: C=C verdwijnt, twee moleculen worden één. Substitutie: H vervangen, ook HX. Eliminatie: C=C ontstaat.'},
  kloppend:{t:'Je maakt de verbranding niet goed kloppend',tip:'Eerst C met CO₂, dan H met H₂O, dan O met O₂.'},
 },
 id:'organische-reacties', soorten:true, vak:'scheikunde', titel:'Organische reacties', jaren:[4,5], niveaus:['havo'], niveauNamen:{'havo':'havo/vwo'},
 omschrijving:'Substitutie, additie, eliminatie, kraken, verbranding en oxidatie van alkanolen.',
 leerdoelen:[
  {id:'type',t:'Je kunt het type van een organische reactie herkennen.',lab:L},
  {id:'add',t:'Je kunt de producten van substitutie, additie en eliminatie geven.',lab:L},
  {id:'krak',t:'Je kunt kraak- en verbrandingsreacties kloppend opschrijven.',lab:L},
  {id:'ox',t:'Je kunt de oxidatie van primaire, secundaire en tertiaire alkanolen beschrijven (vwo).',lab:L},
 ],
 vragen:[
 {id:'or01',rtti:'R',ld:'type',type:'mc',q:'Wat voor reactie is C₂H₄ + Br₂ → C₂H₄Br₂?',opts:['additie','substitutie','eliminatie','kraken'],a:0,ftag:{1:'type',2:'type'},uitleg:'Br₂ koppelt aan de dubbele binding; er ontstaat één product.'},
 {id:'or02',rtti:'R',ld:'type',type:'mc',q:'Wat voor reactie is CH₄ + Cl₂ → CH₃Cl + HCl?',opts:['substitutie','additie','eliminatie','condensatie'],a:0,ftag:{1:'type'},uitleg:'Een H wordt vervangen door Cl; er ontstaat ook HCl.'},
 {id:'or03',rtti:'R',ld:'type',type:'mc',q:'Wat voor reactie is C₂H₆O → C₂H₄ + H₂O?',opts:['eliminatie','additie','substitutie','verbranding'],a:0,ftag:{1:'type'},uitleg:'Water wordt afgesplitst en er ontstaat een C=C.'},
 {id:'or04',rtti:'R',ld:'type',type:'mc',q:'Hoe toon je aan dat een stof een C=C bevat?',opts:['Broomwater ontkleurt','Kalkwater wordt troebel','Er ontstaat een neerslag met zilvernitraat','De stof geleidt stroom'],a:0,uitleg:'Broom addeert aan de C=C; de bruine kleur verdwijnt.'},
 {id:'or05',rtti:'R',ld:'add',type:'mc',q:'Welke producten kunnen ontstaan als propeen met water reageert?',opts:['propaan-1-ol en propaan-2-ol','alleen propaan-1-ol','propanon','propaan'],a:0,uitleg:'De OH kan op C1 of C2 komen.'},
 {id:'or06',rtti:'T2',ld:'add',type:'getal',q:'Hoeveel verschillende monochlooralkanen kunnen ontstaan bij de substitutie van butaan met chloor?',a:2,tol:0,uitleg:'1-chloorbutaan en 2-chloorbutaan; C3 en C4 geven dezelfde stoffen.'},
 {id:'or07',rtti:'T1',ld:'add',type:'mc',q:'Welk alkeen ontstaat bij de eliminatie van water uit propaan-1-ol?',opts:['propeen','etheen','but-1-een','propaan'],a:0,uitleg:'De keten blijft drie C-atomen lang; er ontstaat een C=C.'},
 {id:'or08',rtti:'T2',ld:'add',type:'mc',q:'Welk product ontstaat bij de additie van HBr aan but-2-een?',opts:['2-broombutaan','1-broombutaan','2,3-dibroombutaan','broombuteen'],a:0,uitleg:'But-2-een is symmetrisch: beide plaatsen geven 2-broombutaan.'},
 {id:'or09',rtti:'T1',ld:'krak',type:'mc',q:'C₁₂H₂₆ wordt gekraakt tot C₈H₁₈ en nog een stof. Welke?',opts:['C₄H₈','C₄H₁₀','C₄H₆','C₅H₁₀'],a:0,uitleg:'C₁₂H₂₆ − C₈H₁₈ = C₄H₈, een alkeen.'},
 {id:'or10',rtti:'R',ld:'krak',type:'getal',q:'Maak kloppend: C₃H₈ + … O₂ → 3 CO₂ + 4 H₂O. Hoeveel O₂?',a:5,tol:0,ftag:'kloppend',uitleg:'Rechts 6 + 4 = 10 O-atomen: 5 O₂.'},
 {id:'or11',rtti:'T2',ld:'krak',type:'getal',q:'Maak kloppend: 2 C₈H₁₈ + … O₂ → 16 CO₂ + 18 H₂O. Hoeveel O₂?',a:25,tol:0,ftag:'kloppend',uitleg:'Rechts 32 + 18 = 50 O-atomen: 25 O₂.'},
 {id:'or12',rtti:'R',ld:'krak',type:'mc',q:'Wat ontstaat er bij onvolledige verbranding van aardgas?',opts:['koolstofmonoxide en water','koolstofdioxide en waterstof','alleen water','methaan en zuurstof'],a:0,uitleg:'Bij te weinig zuurstof ontstaat CO (of roet) in plaats van CO₂.'},
 {id:'or13',rtti:'T1',ld:'ox',type:'mc',q:'Wat ontstaat bij de oxidatie van propaan-2-ol?',opts:['propanon','propanal','propaanzuur','er gebeurt niets'],a:0,uitleg:'Een secundair alkanol wordt een keton.'},
 {id:'or14',rtti:'T2',ld:'ox',type:'mc',q:'Welk alkanol wordt niet geoxideerd door aangezuurd kaliumdichromaat?',opts:['2-methylpropaan-2-ol','propaan-1-ol','butaan-2-ol','ethanol'],a:0,uitleg:'Een tertiair alkanol heeft geen H aan het C-atoom met de OH.'},
 {id:'or15',rtti:'T1',ld:'ox',type:'mc',q:'Ethanol wordt volledig geoxideerd. Wat ontstaat er uiteindelijk?',opts:['ethaanzuur','ethanal','ethaan','etheen'],a:0,uitleg:'Primair alkanol → aldehyde (ethanal) → alkaanzuur (ethaanzuur, azijnzuur).'},
 {id:'bij1',rtti:"R",ld:"type",type:"mc",q:"Wat voor reactie is de omzetting van een ester en water in een zuur en een alkanol?",opts:["hydrolyse", "additie", "condensatie", "kraken"],a:0,uitleg:"Water splitst de ester. De omgekeerde reactie is een condensatie."},
 {id:'bij2',rtti:"T2",ld:"add",type:"mc",q:"Propeen reageert met Cl₂. Welk product ontstaat door additie?",opts:["1,2-dichloorpropaan", "1,3-dichloorpropaan", "1-chloorpropaan", "2,2-dichloorpropaan"],a:0,uitleg:"De Cl-atomen komen aan de twee C-atomen van de dubbele binding."},
 {id:'bij3',rtti:"R",ld:"krak",type:"mc",q:"Waarom ontstaat er bij het kraken van een alkaan altijd ook een alkeen?",opts:["Er zijn te weinig H-atomen om alle brokstukken te verzadigen.", "Er komt zuurstof bij.", "De temperatuur is te laag.", "Alkenen hebben een hoger kookpunt."],a:0,uitleg:"Een binding C–C breekt zonder dat er H-atomen bij komen."},
 {id:'bij4',rtti:"T1",ld:"ox",type:"mc",q:"Welke stof ontstaat als eerste bij de oxidatie van propaan-1-ol?",opts:["propanal", "propanon", "propaanzuur", "propeen"],a:0,uitleg:"Een primair alkanol wordt eerst een alkanal. Daarna kan het verder oxideren tot een zuur."},
 {id:'bij5',rtti:"T2",ld:"ox",type:"mc",q:"Je wilt propanal maken uit propaan-1-ol en voorkomen dat het verder oxideert. Wat doe je?",opts:["het propanal meteen afdestilleren", "extra oxidator toevoegen", "lang koken met terugvloeikoeling", "water toevoegen"],a:0,uitleg:"Propanal heeft een lager kookpunt dan het alkanol, want het vormt onderling geen waterstofbruggen."},
 {id:'bij6',rtti:"I",ld:"type",type:"mc",q:"Je wilt zuiver chloorethaan maken. Je kunt ethaan laten reageren met chloor, of etheen met waterstofchloride. Welke route is het beste?",opts:["etheen met waterstofchloride, want daarbij ontstaat maar één product", "ethaan met chloor, want daarbij ontstaat maar één product", "etheen met waterstofchloride, want daarvoor is licht nodig", "ethaan met chloor, want daarbij komt geen bijproduct vrij"],a:0,uitleg:"Bij de substitutie ontstaat HCl en kunnen er ook twee of meer Cl-atomen in het molecuul komen. Bij de additie komen alle atomen in één product."},
 {id:'bij7',rtti:"I",ld:"add",type:"mc",q:"Je hebt twee stoffen met de formule C₆H₁₂. Alleen stof A ontkleurt broomwater. Wat is stof B waarschijnlijk?",opts:["een cycloalkaan", "een alkeen met een vertakte keten", "een alkaan met een vertakte keten", "een alkanol"],a:0,uitleg:"B heeft geen C=C, maar wel twee H-atomen minder dan een alkaan. Dat past bij een ring, zoals cyclohexaan."},
 {id:'bij8',rtti:"I",ld:"add",type:"mc",q:"Je wilt van propaan-1-ol de stof propaan-2-ol maken. Welke twee stappen achter elkaar zijn geschikt?",opts:["eerst eliminatie van water, daarna additie van water", "eerst additie van water, daarna eliminatie van water", "eerst substitutie met chloor, daarna kraken", "eerst verbranding, daarna condensatie"],a:0,uitleg:"Door eliminatie ontstaat propeen. Bij de additie van water aan propeen ontstaat vooral propaan-2-ol."},
 {id:'bij9',rtti:"I",ld:"ox",type:"mc",q:"Bij de volledige verbranding van 1 mol van een koolwaterstof ontstaan 3 mol CO₂ en 3 mol H₂O. Wat is de molecuulformule?",opts:["C₃H₆", "C₃H₃", "C₃H₈", "C₆H₆"],a:0,uitleg:"Elke C komt in één CO₂: 3 C-atomen. Elke H₂O heeft twee H-atomen: 6 H-atomen."},
 {id:'bij10',rtti:"I",ld:"ox",type:"mc",q:"Een fles wijn die open staat, wordt na een paar dagen zuur. In een gesloten fles gebeurt dat niet. Wat is de beste verklaring?",opts:["In de open fles komt zuurstof bij, die de ethanol oxideert tot ethaanzuur.", "Uit de open fles verdampt ethaanzuur, zodat de wijn zuurder wordt.", "In de open fles komt water bij, dat de ethanol splitst in zuren.", "In de gesloten fles neemt het glas het ethaanzuur op."],a:0,uitleg:"Zuurstof is hier de oxidator. Azijnzuurbacteriën in de wijn versnellen de reactie."}
 ]
});
})();
