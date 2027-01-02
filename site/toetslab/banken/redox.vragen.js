/* Vragenbank: Redoxreacties (scheikunde, havo/vwo bovenbouw)
   Eigen vragen bij het lab Redoxreacties: oxidator en reductor, halfreacties,
   de redoxtabel, totaalreacties en bronspanning. V₀-waarden zoals in de tabel van het lab.
   Velden: zie banken/LEESMIJ.txt. Geen tekst uit een methode. */
(function(){
const L=['../scheikunde/redox/','Oefen dit bij Redoxreacties'];

TOETSLAB.add({
 foutsoorten:{
  kant:{t:'Je zet de elektronen aan de verkeerde kant',tip:'Oxidator: e⁻ links (neemt op). Reductor: e⁻ rechts (staat af).'},
  gelijk:{t:'Je maakt de elektronen niet gelijk',tip:'Vermenigvuldig de halfreacties tot het aantal e⁻ gelijk is.'},
  tabel:{t:'Je leest de redoxtabel verkeerd af',tip:'Sterkste oxidator: hoogst links. Sterkste reductor: laagst rechts.'},
 },
 id:'redox', soorten:true, vak:'scheikunde', titel:'Redoxreacties', jaren:[4,5], niveaus:['havo'], niveauNamen:{'havo':'havo/vwo'},
 omschrijving:'Redoxreacties met de redoxtabel: oxidator en reductor, halfreacties, totaalreacties in zuur milieu en bronspanning.',
 leerdoelen:[
  {id:'begrip',t:'Je kunt uitleggen wat een oxidator en een reductor is.',lab:L},
  {id:'half',t:'Je kunt halfreacties opschrijven en kloppend maken.',lab:L},
  {id:'tabel',t:'Je kunt met de redoxtabel de sterkste oxidator en reductor vinden en voorspellen of een reactie verloopt.',lab:L},
  {id:'totaal',t:'Je kunt de totaalreactie van een redoxreactie opstellen, ook in zuur milieu.',lab:L},
  {id:'bron',t:'Je kunt de bronspanning berekenen (vwo).',lab:L},
 ],
 vragen:[
 {id:'rx01',rtti:'R',ld:'begrip',type:'mc',q:'Wat doet een reductor bij een redoxreactie?',opts:['Elektronen afstaan','Elektronen opnemen','Protonen afstaan','Protonen opnemen'],a:0,uitleg:'Een reductor staat elektronen af; een oxidator neemt ze op.'},
 {id:'rx02',rtti:'R',ld:'begrip',type:'koppel',q:'Koppel elk deeltje aan zijn rol.',paren:[['Cl₂','oxidator'],['Zn','reductor'],['Fe²⁺','oxidator én reductor']],uitleg:'Fe²⁺ staat links (Fe²⁺ → Fe) en rechts (Fe³⁺/Fe²⁺) in de tabel.'},
 {id:'rx03',rtti:'R',ld:'begrip',type:'mc',q:'Zink wordt in een kopersulfaatoplossing gezet. Wat is de oxidator?',opts:['Cu²⁺','Zn','SO₄²⁻','H₂O'],a:0,uitleg:'Cu²⁺ neemt de elektronen van Zn op en wordt Cu.'},
 {id:'rx04',rtti:'T1',ld:'half',type:'mc',q:'Welke halfreactie is juist voor Al als reductor?',opts:['Al → Al³⁺ + 3 e⁻','Al + 3 e⁻ → Al³⁺','Al → Al³⁺ + e⁻','Al³⁺ + 3 e⁻ → Al'],a:0,ftag:{1:'kant'},uitleg:'Een reductor staat elektronen af: de e⁻ staan rechts. Lading: 0 = +3 − 3.'},
 {id:'rx05',rtti:'T1',ld:'half',type:'mc',q:'Welke halfreactie is juist voor I⁻ als reductor?',opts:['2 I⁻ → I₂ + 2 e⁻','I⁻ → I₂ + e⁻','2 I⁻ + 2 e⁻ → I₂','I₂ + 2 e⁻ → 2 I⁻'],a:0,ftag:{2:'kant'},uitleg:'Twee I⁻ vormen één I₂ en staan samen 2 e⁻ af.'},
 {id:'rx06',rtti:'T2',ld:'half',type:'getal',q:'Hoeveel H⁺ staan er in de kloppende halfreactie van Cr₂O₇²⁻ → Cr³⁺ (zuur milieu)?',a:14,tol:0,uitleg:'Cr₂O₇²⁻ + 14 H⁺ + 6 e⁻ → 2 Cr³⁺ + 7 H₂O: 7 O geeft 7 H₂O, dus 14 H.'},
 {id:'rx07',rtti:'R',ld:'half',type:'getal',q:'Hoeveel elektronen staan er in de halfreactie MnO₄⁻ + 8 H⁺ + … e⁻ → Mn²⁺ + 4 H₂O?',a:5,tol:0,uitleg:'Lading links −1 + 8 = +7; rechts +2. Er zijn 5 e⁻ nodig.'},
 {id:'rx08',rtti:'R',ld:'tabel',type:'mc',q:'Welke stof is de sterkste oxidator?',opts:['F₂','Cl₂','Br₂','I₂'],a:0,ftag:{1:'tabel',2:'tabel',3:'tabel'},uitleg:'F₂ staat het hoogst in de tabel (+2,87 V).'},
 {id:'rx09',rtti:'R',ld:'tabel',type:'mc',q:'Reageert koper met zoutzuur?',opts:['Nee, H⁺ staat lager dan Cu in de tabel','Ja, er ontstaat waterstof','Ja, er ontstaat chloor','Nee, Cl⁻ is een te sterke reductor'],a:0,ftag:{1:'tabel'},uitleg:'V₀(H⁺/H₂) = 0,00 V is lager dan V₀(Cu²⁺/Cu) = +0,34 V: geen reactie.'},
 {id:'rx10',rtti:'T2',ld:'tabel',type:'mc',q:'Je voegt broomwater toe aan een kaliumjodide-oplossing. Wat gebeurt er?',opts:['Br₂ oxideert I⁻ tot I₂','I₂ oxideert Br⁻','Er gebeurt niets','K⁺ wordt gereduceerd'],a:0,uitleg:'Br₂ (+1,07 V) staat hoger dan I⁻ (+0,54 V): de oplossing kleurt bruin door I₂.'},
 {id:'rx11',rtti:'R',ld:'tabel',type:'mc',q:'Waarom bewaar je natrium onder olie?',opts:['Natrium is een zeer sterke reductor en reageert met water en zuurstof','Natrium verdampt snel','Natrium is een sterke oxidator','Natrium lost op in olie'],a:0,uitleg:'Na staat helemaal onder in de tabel: het reageert zelfs met water (H₂O als oxidator).'},
 {id:'rx12',rtti:'R',ld:'totaal',type:'mc',q:'Wat is de totaalreactie van zilvernitraat met koper?',opts:['2 Ag⁺ + Cu → 2 Ag + Cu²⁺','Ag⁺ + Cu → Ag + Cu²⁺','2 Ag + Cu²⁺ → 2 Ag⁺ + Cu','Ag⁺ + NO₃⁻ + Cu → AgNO₃ + Cu'],a:0,ftag:{1:'gelijk'},uitleg:'Ag⁺ neemt 1 e⁻ op, Cu staat er 2 af: Ag⁺ × 2.'},
 {id:'rx13',rtti:'R',ld:'totaal',type:'mc',q:'Aangezuurde kaliumpermanganaat reageert met ijzer(II)sulfaat. Welke totaalreactie klopt?',opts:['MnO₄⁻ + 8 H⁺ + 5 Fe²⁺ → Mn²⁺ + 4 H₂O + 5 Fe³⁺','MnO₄⁻ + 8 H⁺ + Fe²⁺ → Mn²⁺ + 4 H₂O + Fe³⁺','MnO₄⁻ + 5 Fe²⁺ → Mn²⁺ + 5 Fe³⁺','5 MnO₄⁻ + Fe²⁺ → 5 Mn²⁺ + Fe³⁺'],a:0,ftag:{1:'gelijk'},uitleg:'MnO₄⁻ neemt 5 e⁻ op; Fe²⁺ staat er 1 af: Fe²⁺ × 5.'},
 {id:'rx14',rtti:'T2',ld:'totaal',type:'getal',q:'Hoeveel I⁻-ionen reageren per Cr₂O₇²⁻-ion in zuur milieu?',a:6,tol:0,ftag:'gelijk',uitleg:'Cr₂O₇²⁻ neemt 6 e⁻ op; 2 I⁻ geven 2 e⁻ af. Dus 3 × 2 = 6 I⁻.'},
 {id:'rx15',rtti:'R',ld:'totaal',type:'mc',q:'Wat ontstaat er als magnesium met zoutzuur reageert?',opts:['Mg²⁺ en H₂','MgCl₂ en O₂','Mg en Cl₂','Mg²⁺ en Cl₂'],a:0,uitleg:'Mg + 2 H⁺ → Mg²⁺ + H₂. Cl⁻ doet niet mee.'},
 {id:'rx16',rtti:'T1',ld:'bron',type:'getal',q:'Bereken de bronspanning van de Daniellcel (Cu²⁺/Cu +0,34 V en Zn²⁺/Zn −0,76 V), in V.',a:1.10,tol:0.005,fouten:[[-0.42,'Trek V₀(reductor) af van V₀(oxidator).']],uitleg:'ΔV₀ = 0,34 − (−0,76) = 1,10 V.'},
 {id:'rx17',rtti:'T2',ld:'bron',type:'getal',q:'Bereken de bronspanning van een cel met Ag⁺/Ag (+0,80 V) en Fe²⁺/Fe (−0,44 V), in V.',a:1.24,tol:0.005,uitleg:'ΔV₀ = 0,80 − (−0,44) = 1,24 V.'},
 {id:'rx18',rtti:'R',ld:'bron',type:'mc',q:'Wanneer verloopt een redoxreactie volgens de tabel?',opts:['Als V₀ van de oxidator groter is dan V₀ van de reductor','Als V₀ van de reductor groter is','Als beide V₀ positief zijn','Altijd'],a:0,uitleg:'De oxidator moet hoger in de tabel staan dan de reductor: ΔV₀ > 0.'},
 {id:'bij1',rtti:"T1",ld:"begrip",type:"mc",q:"Cl₂ + 2 Br⁻ → 2 Cl⁻ + Br₂. Wat is de reductor?",opts:["Br⁻", "Cl₂", "Cl⁻", "Br₂"],a:0,uitleg:"Br⁻ staat een elektron af. Cl₂ neemt elektronen op en is de oxidator."},
 {id:'bij2',rtti:"T2",ld:"begrip",type:"mc",q:"Welke reactie is een redoxreactie?",opts:["Mg + 2 H⁺ → Mg²⁺ + H₂", "H⁺ + OH⁻ → H₂O", "Ag⁺ + Cl⁻ → AgCl", "CO₃²⁻ + 2 H⁺ → CO₂ + H₂O"],a:0,uitleg:"Alleen daar worden elektronen overgedragen: Mg staat er 2 af. De ladingen van de losse atomen veranderen."},
 {id:'bij3',rtti:"T2",ld:"half",type:"getal",q:"Hoeveel elektronen staan er in de kloppende halfreactie H₂O₂ + 2 H⁺ + … e⁻ → 2 H₂O?",a:2,tol:2e-06,eenheid:"",uitleg:"Links is de lading 2+ zonder elektronen en rechts 0. Er zijn dus 2 elektronen nodig."},
 {id:'bij4',rtti:"T2",ld:"tabel",type:"mc",q:"Ag⁺ (V₀ = +0,80 V), Cu²⁺ (+0,34 V) en Zn²⁺ (−0,76 V) zijn oxidatoren. Met welk ion reageert een stuk koper?",opts:["alleen met Ag⁺", "alleen met Zn²⁺", "met Ag⁺ en Zn²⁺", "met geen van beide"],a:0,uitleg:"Een reductor reageert met een oxidator die hoger in de tabel staat. Ag⁺ staat boven Cu²⁺/Cu."},
 {id:'bij5',rtti:"T2",ld:"totaal",type:"getal",q:"Bij de totaalreactie van Al met Cu²⁺ moeten de elektronen kloppen. Hoeveel Cu²⁺-ionen reageren met 2 Al-atomen?",a:3,tol:3e-06,eenheid:"",fouten:[[2, "Al staat 3 elektronen af en Cu²⁺ neemt er 2 op."]],uitleg:"2 Al staan 2 × 3 = 6 elektronen af. Elk Cu²⁺ neemt er 2 op: 3 ionen."},
 {id:'bij6',rtti:"T1",ld:"bron",type:"getal",q:"Bereken de bronspanning van een cel met Cu²⁺/Cu (+0,34 V) en Ni²⁺/Ni (−0,25 V), in V.",a:0.59,tol:0.0059,eenheid:"V",fouten:[[0.09, "Let op het minteken: 0,34 − (−0,25)."]],uitleg:"ΔV = 0,34 − (−0,25) = 0,59 V."},
 {id:'bij7',rtti:"T2",ld:"bron",type:"mc",q:"Van een halfcel met Zn²⁺/Zn (−0,76 V) en een onbekende halfcel is de bronspanning 1,56 V. Zink is de minpool. Welke halfcel is het?",opts:["Ag⁺/Ag (+0,80 V)", "Cu²⁺/Cu (+0,34 V)", "Fe²⁺/Fe (−0,44 V)", "Mg²⁺/Mg (−2,37 V)"],a:0,uitleg:"V₀ = 1,56 + (−0,76) = +0,80 V."},
 {id:'bij8',rtti:"I",ld:"tabel",type:"mc",q:"Metaal P reageert met een oplossing van Q²⁺, maar niet met een oplossing van R²⁺. Wat is de volgorde van de metalen, van sterkste naar zwakste reductor?",opts:["R, P, Q", "P, Q, R", "Q, P, R", "R, Q, P"],a:0,uitleg:"P staat elektronen af aan Q²⁺, dus P is een sterkere reductor dan Q. P kan dat niet bij R²⁺, dus R is sterker dan P."},
 {id:'bij9',rtti:"I",ld:"tabel",type:"mc",q:"Aluminium staat laag in de redoxtabel (V₀ = −1,66 V). Toch kun je in een aluminium pan gewoon water koken. Wat is de beste verklaring?",opts:["Op het aluminium zit een dicht laagje aluminiumoxide.", "Water kan nooit als oxidator reageren.", "Aluminium is een edel metaal.", "De tabel geldt alleen voor oplossingen van zouten."],a:0,uitleg:"Het oxidelaagje sluit het metaal af. De tabel voorspelt of een reactie kan, niet of de deeltjes elkaar ook echt raken."},
 {id:'bij10',rtti:"I",ld:"totaal",type:"mc",q:"Je bepaalt Fe²⁺ door er een paarse oplossing met MnO₄⁻ bij te druppelen. Waarom heb je geen aparte indicator nodig?",opts:["Zodra het Fe²⁺ op is, blijft de paarse kleur van MnO₄⁻ staan.", "Zodra het Fe²⁺ op is, verdwijnt de paarse kleur van Mn²⁺.", "Fe³⁺ kleurt de oplossing aan het eind paars.", "De pH verandert niet tijdens deze reactie."],a:0,uitleg:"Zolang er Fe²⁺ is, verdwijnt elke paarse druppel. De eerste druppel te veel kleurt de oplossing lichtroze."},
 {id:'bij11',rtti:"I",ld:"tabel",type:"open",q:"Een ijzeren emmer met een laagje zink roest niet op de plek van een kras. Een ijzeren blikje met een laagje tin roest daar juist snel. Gebruik: Zn −0,76 V, Fe −0,45 V, Sn −0,14 V. Leg het verschil uit.",model:"Zink is een sterkere reductor dan ijzer en staat dus eerst elektronen af. Tin is een zwakkere reductor dan ijzer. Bij het blikje reageert daarom het ijzer.",punten:[["Zink is een sterkere reductor dan ijzer en reageert in plaats van het ijzer.", 1], ["Tin is een zwakkere reductor dan ijzer, dus daar reageert het ijzer zelf.", 1]],p:2,uitleg:"Zolang de laag heel is, beschermen zink en tin allebei. Het verschil zie je pas bij een kras."},
 {id:'bij12',rtti:"I",ld:"begrip",type:"mc",q:"Volgens de redoxtabel kan waterstof met zuurstof reageren. Toch kun je de gassen bij kamertemperatuur mengen zonder dat er iets gebeurt. Wat laat dat zien?",opts:["De tabel zegt niets over de snelheid van een reactie.", "De tabel klopt niet voor gassen.", "Zuurstof is geen oxidator bij kamertemperatuur.", "Er gaan bij deze reactie geen elektronen over."],a:0,uitleg:"De activeringsenergie is hoog. Met een vonk of een katalysator verloopt de reactie meteen."}
 ]
});
})();
