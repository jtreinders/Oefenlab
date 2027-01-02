/* Vragenbank: Industriële chemie (scheikunde, havo/vwo bovenbouw)
   Eigen vragen bij het lab Industriële chemie: blokschema, massabalans,
   rendement, atoomeconomie, E-factor en groene chemie.
   Velden: zie banken/LEESMIJ.txt. Geen tekst uit een methode. */
(function(){
const L=['../scheikunde/industriele-chemie/','Oefen dit bij Industriële chemie'];

TOETSLAB.add({
 foutsoorten:{
  omgekeerd:{t:'Je deelt de verkeerde getallen door elkaar',tip:'Rendement en atoomeconomie: het product staat boven de streep.'},
  coef:{t:'Je vergeet de coëfficiënten',tip:'Vermenigvuldig elke molaire massa met de coëfficiënt uit de vergelijking.'},
 },
 id:'industriele-chemie', soorten:true, vak:'scheikunde', titel:'Industriële chemie', jaren:[4,5], niveaus:['havo'], niveauNamen:{'havo':'havo/vwo'},
 omschrijving:'Blokschema, recycling, massabalans, rendement, atoomeconomie, E-factor en groene chemie.',
 leerdoelen:[
  {id:'blok',t:'Je kunt een blokschema lezen en een massabalans opstellen.',lab:L},
  {id:'rend',t:'Je kunt het rendement van een proces berekenen.',lab:L},
  {id:'ae',t:'Je kunt de atoomeconomie en de E-factor berekenen.',lab:L},
  {id:'groen',t:'Je kunt processen beoordelen met de principes van groene chemie.',lab:L},
 ],
 vragen:[
 {id:'ic01',rtti:'R',ld:'blok',type:'mc',q:'Waarom worden stikstof en waterstof bij de ammoniaksynthese teruggevoerd naar de reactor?',opts:['Per doorgang reageert maar een deel','Ze zijn nodig als katalysator','Ze koelen de reactor','Ze verdunnen de ammoniak'],a:0,uitleg:'De reactie is een evenwicht; wat niet reageert, wordt hergebruikt.'},
 {id:'ic02',rtti:'T1',ld:'blok',type:'mc',q:'Welke stoffen zitten in de stroom die uit de reactor van de ammoniakfabriek komt?',opts:['stikstof, waterstof en ammoniak','alleen ammoniak','alleen stikstof en waterstof','ammoniak en water'],a:0,uitleg:'Uit de reactor komen het product en de beginstoffen die niet hebben gereageerd.'},
 {id:'ic03',rtti:'T1',ld:'blok',type:'getal',q:'In een fabriek gaat 50 ton per uur grondstof in. Er komt 38 ton per uur product uit. Hoeveel ton per uur bijproduct komt eruit?',a:12,tol:0,uitleg:'Massa erin = massa eruit: 50 − 38 = 12 ton per uur.'},
 {id:'ic04',rtti:'R',ld:'blok',type:'mc',q:'Wat is een kenmerk van een continu proces?',opts:['Er gaat steeds grondstof in en er komt steeds product uit','Je maakt steeds één portie','Er is geen reactor nodig','Er is geen scheiding nodig'],a:0,uitleg:'Bij een batchproces maak je steeds een portie.'},
 {id:'ic05',rtti:'T2',ld:'rend',type:'getal',q:'Uit 100 kg glucose (C₆H₁₂O₆, 180,16 g/mol) ontstaat 41,0 kg ethanol (46,07 g/mol). C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂. Bereken het rendement in procent (één decimaal).',a:80.2,tol:0.2,ftag:'omgekeerd',uitleg:'Theoretisch: 100/180,16 × 2 × 46,07 = 51,14 kg. Rendement = 41,0/51,14 × 100 % = 80,2 %.'},
 {id:'ic06',rtti:'T1',ld:'rend',type:'getal',q:'De theoretische opbrengst is 250 kg. Er wordt 215 kg product verkregen. Wat is het rendement in procent?',a:86,tol:0,ftag:'omgekeerd',uitleg:'215 / 250 × 100 % = 86 %.'},
 {id:'ic07',rtti:'T2',ld:'rend',type:'getal',q:'Een product wordt in twee stappen gemaakt, met rendementen van 90 % en 75 %. Wat is het totale rendement in procent (één decimaal)?',a:67.5,tol:0.05,uitleg:'0,90 × 0,75 = 0,675, dus 67,5 %.'},
 {id:'ic08',rtti:'T1',ld:'ae',type:'getal',q:'Bereken de atoomeconomie van kalkbranden in procent (één decimaal): CaCO₃ (100,09 u) → CaO (56,08 u) + CO₂.',a:56.0,tol:0.1,ftag:'omgekeerd',uitleg:'56,08 / 100,09 × 100 % = 56,0 %.'},
 {id:'ic09',rtti:'T2',ld:'ae',type:'getal',q:'Bereken de atoomeconomie in procent (één decimaal) voor waterstof uit elektrolyse als zuurstof als afval telt: 2 H₂O (18,02 u) → 2 H₂ (2,016 u) + O₂.',a:11.2,tol:0.1,ftag:'coef',uitleg:'2 × 2,016 / (2 × 18,02) × 100 % = 11,2 %.'},
 {id:'ic10',rtti:'R',ld:'ae',type:'mc',q:'Welke reactie heeft altijd een atoomeconomie van 100 %?',opts:['een reactie met maar één product','een reactie met een katalysator','een verbranding','een ontleding'],a:0,uitleg:'Als er maar één product is, komen alle atomen daarin terecht.'},
 {id:'ic11',rtti:'T1',ld:'ae',type:'getal',q:'Een fabriek maakt 200 kg medicijn en heeft daarbij 5000 kg afval. Wat is de E-factor?',a:25,tol:0,uitleg:'E = massa afval / massa product = 5000 / 200 = 25.'},
 {id:'ic12',rtti:'R',ld:'groen',type:'mc',q:'Welke maatregel past bij groene chemie?',opts:['een katalysator gebruiken','een hogere temperatuur kiezen','een extra stap toevoegen','het bijproduct storten'],a:0,uitleg:'Een katalysator wordt niet verbruikt en maakt lagere temperaturen mogelijk.'},
 {id:'ic13',rtti:'R',ld:'groen',type:'mc',q:'Epoxyethaan kan via chloorhydrine (atoomeconomie 25,5 %) of via directe oxidatie van etheen met zuurstof worden gemaakt. Waarom is de tweede route groener?',opts:['Er ontstaat geen bijproduct: de atoomeconomie is 100 %','Er is geen etheen nodig','Er is geen katalysator nodig','Het rendement is altijd 100 %'],a:0,uitleg:'2 C₂H₄ + O₂ → 2 C₂H₄O heeft één product.'},
 {id:'ic14',rtti:'T2',ld:'groen',type:'mc',q:'Ethanol uit suikerriet heeft een lagere atoomeconomie dan ethanol uit etheen. Welk argument maakt de route via suikerriet toch groener?',opts:['de grondstof is hernieuwbaar','er ontstaat geen CO₂','er is geen destillatie nodig','de E-factor is 0'],a:0,uitleg:'Groene chemie kijkt ook naar de grondstof, niet alleen naar de atoomeconomie.'},
 {id:'bij1',rtti:"I",ld:"blok",type:"mc",q:"In een fabriek met recirculatie tapt men steeds een klein deel van de teruggevoerde stroom af (spuien). Waarom?",opts:["Anders hopen verontreinigingen zich op.", "Anders is er te weinig beginstof.", "Dan wordt de katalysator gevoed.", "Dan stijgt de atoomeconomie."],a:0,uitleg:"Stoffen die niet reageren, komen steeds terug en worden steeds meer."},
 {id:'bij2',rtti:"T1",ld:"rend",type:"getal",q:"Uit een berekening volgt een theoretische opbrengst van 64 g. Het rendement is 85 %. Hoeveel gram product krijg je?",a:54.4,tol:0.544,eenheid:"g",fouten:[[75.3, "Je deelde door 0,85. De werkelijke opbrengst is kleiner."]],uitleg:"64 × 0,85 = 54,4 g."},
 {id:'bij3',rtti:"T2",ld:"rend",type:"getal",q:"Je hebt 90 kg product nodig en het rendement is 75 %. Van welke theoretische opbrengst moet je uitgaan?",a:120,tol:1.2,eenheid:"kg",fouten:[[67.5, "Je vermenigvuldigde. Je moet juist van meer uitgaan."]],uitleg:"90 / 0,75 = 120 kg."},
 {id:'bij4',rtti:"T2",ld:"ae",type:"getal",q:"CH₄ + 2 H₂O → CO₂ + 4 H₂. Bereken de atoomeconomie voor waterstof in procent. M: CH₄ 16,04, H₂O 18,02 en H₂ 2,016.",a:15.4839,tol:0.2,eenheid:"%",fouten:[[3.87, "Vergeet de coëfficiënt 4 van H₂ niet."]],uitleg:"4 × 2,016 = 8,064. 16,04 + 2 × 18,02 = 52,08. 8,064 / 52,08 × 100 % = 15,5 %."},
 {id:'bij5',rtti:"T1",ld:"groen",type:"mc",q:"Waarom past een katalysator bij groene chemie?",opts:["De reactie kan bij een lagere temperatuur, dus kost het minder energie.", "De katalysator wordt verbruikt.", "Er ontstaat meer afval.", "De reactie heeft dan geen beginstoffen nodig."],a:0,uitleg:"Een goede katalysator is ook selectief, zodat er minder bijproducten ontstaan."},
 {id:'bij6',rtti:"T2",ld:"groen",type:"mc",q:"Proces A heeft een E-factor van 0,5 en proces B van 12. Wat is je conclusie?",opts:["Bij A ontstaat per kg product veel minder afval.", "Bij B ontstaat minder afval.", "A heeft een lager rendement.", "B is altijd giftiger."],a:0,uitleg:"E-factor = massa afval / massa product. Hoe giftig het afval is, zegt dit getal niet."},
 {id:'bij7',rtti:"I",ld:"ae",type:"mc",q:"Een reactie heeft een atoomeconomie van 100%. Toch heeft de fabriek een E-factor van 5. Hoe kan dat?",opts:["Oplosmiddelen en hulpstoffen staan niet in de reactievergelijking, maar worden wel afval.", "De reactievergelijking is niet kloppend.", "Bij een atoomeconomie van 100% is het rendement altijd laag.", "De E-factor rekent het product ook als afval."],a:0,uitleg:"De atoomeconomie kijkt alleen naar de reactievergelijking. De E-factor telt al het echte afval."},
 {id:'bij8',rtti:"I",ld:"rend",type:"open",q:"Een proces heeft een rendement van 95%, maar een atoomeconomie van 30%. Leg uit hoe dat allebei waar kan zijn.",model:"Bijna alle beginstof wordt omgezet zoals in de reactievergelijking staat. Maar volgens die vergelijking komt 70% van de massa in een bijproduct terecht.",punten:[["Hoog rendement: bijna de hele theoretische opbrengst wordt gehaald.", 1], ["Lage atoomeconomie: veel massa komt in bijproducten terecht.", 1]],p:2,uitleg:"Je hebt dus beide getallen nodig om een proces te beoordelen."},
 {id:'bij9',rtti:"I",ld:"blok",type:"mc",q:"In een continu proces gaat er al weken 50 ton per uur in. Aan product en bijproduct samen meet je 48 ton per uur. Wat is de beste conclusie?",opts:["Er is ergens een lek of een stroom die je niet meet.", "Er verdwijnt 2 ton per uur door de chemische reactie.", "De recyclestroom is 2 ton per uur.", "Het rendement is 96%."],a:0,uitleg:"Massa verdwijnt niet bij een reactie. De recyclestroom draait rond en telt niet mee in de balans."},
 {id:'bij10',rtti:"I",ld:"rend",type:"mc",q:"De vorming van ammoniak uit stikstof en waterstof is exotherm. Bij een lage temperatuur ligt het evenwicht gunstiger. Toch werkt de fabriek bij ongeveer 450 °C. Waarom?",opts:["Bij een lage temperatuur gaat de reactie veel te langzaam.", "Bij een hoge temperatuur wordt de atoomeconomie groter.", "Bij een hoge temperatuur schuift het evenwicht naar ammoniak.", "Bij een lage temperatuur werkt massabehoud niet."],a:0,uitleg:"Het is een compromis: iets minder ammoniak per doorgang, maar veel meer per uur. Wat niet reageert, gaat terug naar de reactor."}
 ]
});
})();
