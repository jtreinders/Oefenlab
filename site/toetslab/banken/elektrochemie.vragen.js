/* Vragenbank: Elektrochemie (scheikunde, 6 vwo)
   Eigen vragen bij het Elektrochemielab: de elektrochemische cel, elektronen- en ionenstroom, halfreacties,
   bronspanning met standaardelektrodepotentialen (zoals in Binas, 298 K), batterij/accu/brandstofcel,
   energiedichtheid en rendement, en de energietransitie.
   Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit een methode. */
(function(){
const L=['../scheikunde/elektrochemielab/index.html','Oefen dit bij Elektrochemie'];
const E=['../scheikunde/elektrochemielab/energiebronnen.html','Oefen dit bij Elektrochemie: energiebronnen'];

TOETSLAB.add({
 foutsoorten:{
  pool:{t:'Je haalt positief en negatief door elkaar',tip:'Aan de negatieve elektrode reageert de reductor (staat elektronen af). Aan de positieve elektrode reageert de oxidator (neemt elektronen op).'},
  spanning:{t:'Je trekt de potentialen in de verkeerde volgorde af',tip:'Bronspanning = V₀(oxidator) − V₀(reductor). Die is bij een werkende cel altijd positief.'},
  rendement:{t:'Je telt rendementen op in plaats van ze te vermenigvuldigen',tip:'Bij een keten vermenigvuldig je de rendementen als decimale getallen: 0,70 × 0,55.'},
 },
 id:'elektrochemie', vak:'scheikunde', titel:'Elektrochemie', jaren:[6], niveaus:['havo'], niveauNamen:{'havo':'vwo'},
 omschrijving:'Elektrochemische cellen, elektronen- en ionenstroom, halfreacties, bronspanning, batterij, accu en brandstofcel, energiedichtheid, rendement en de energietransitie.',
 leerdoelen:[
  {id:'cel',t:'Je kunt in een elektrochemische cel de reductor, de oxidator en de positieve en negatieve elektrode aanwijzen.',lab:L},
  {id:'stroom',t:'Je kunt beschrijven hoe elektronen en ionen bewegen, en wat de zoutbrug of het membraan doet.',lab:L},
  {id:'halfreacties',t:'Je kunt halfreacties en de totaalreactie opstellen.',lab:L},
  {id:'bronspanning',rekenminimum:true,t:'Je kunt de bronspanning berekenen met standaardelektrodepotentialen.',lab:L},
  {id:'apparaten',t:'Je kunt het verschil uitleggen tussen een batterij, een accu en een brandstofcel, en opladen beschrijven als elektrolyse.',lab:L},
  {id:'energie',rekenminimum:true,t:'Je kunt rekenen met energiedichtheid (per massa en per volume), rendement en ketenrendement.',lab:E},
  {id:'transitie',t:'Je kunt brandstoffen vergelijken op C/H-verhouding en CO₂-uitstoot, en maatregelen in de energietransitie beoordelen.',lab:E},
 ],
 vragen:[
 /* ---------- de cel ---------- */
 {id:'ec01',rtti:'R',ld:'cel',type:'mc',q:'In een cel staat een zinkstaaf in een zinksulfaatoplossing en een koperstaaf in een kopersulfaatoplossing. Welke elektrode is negatief?',opts:['de zinkelektrode','de koperelektrode','allebei','geen van beide'],a:0,ftag:{1:'pool'},uitleg:'Zink is de sterkste reductor (V₀ = −0,76 V). Zn staat elektronen af: daar ontstaat een overschot aan elektronen, dus de zinkelektrode is negatief.'},
 {id:'ec02',rtti:'T1',ld:'cel',type:'mc',q:'Wat is in deze zink-kopercel de oxidator?',opts:['Cu²⁺','Zn','Cu','Zn²⁺'],a:0,uitleg:'De oxidator neemt elektronen op. Cu²⁺ is de sterkste oxidator die aanwezig is (V₀ = +0,34 V).'},
 {id:'ec03',rtti:'T1',ld:'cel',type:'mc',q:'Welke uitspraak over de positieve elektrode van een elektrochemische cel is juist?',opts:['Daar reageert de oxidator: er vindt reductie plaats.','Daar reageert de reductor: er vindt oxidatie plaats.','Daar ontstaan elektronen.','Daar lost de elektrode altijd op.'],a:0,ftag:{1:'pool',2:'pool'},uitleg:'Elektronen komen via de draad bij de positieve elektrode aan. Daar neemt de oxidator ze op.'},

 /* ---------- elektronen en ionen ---------- */
 {id:'ec04',rtti:'R',ld:'stroom',type:'mc',q:'Hoe bewegen de elektronen in de zink-kopercel?',opts:['door de draad van de zinkelektrode naar de koperelektrode','door de draad van koper naar zink','door de zoutbrug van zink naar koper','door de oplossing van koper naar zink'],a:0,ftag:{1:'pool'},uitleg:'Elektronen gaan door de draad van de negatieve naar de positieve elektrode. Door de oplossing en de zoutbrug bewegen alleen ionen.'},
 {id:'ec05',rtti:'T1',ld:'stroom',type:'mm',q:'Wat doet de zoutbrug? Kies alle goede antwoorden.',opts:['Hij sluit de stroomkring via bewegende ionen.','Hij houdt beide oplossingen elektrisch neutraal.','Hij voorkomt dat de oplossingen mengen.','Hij geleidt elektronen.','Hij levert de elektronen voor de reactie.'],a:[0,1,2],uitleg:'In de zoutbrug bewegen ionen, geen elektronen. Zonder zoutbrug houdt de stroom meteen op.'},
 {id:'ec06',rtti:'T2',ld:'stroom',type:'mc',q:'In de zinkhalfcel ontstaan Zn²⁺-ionen. Welke kant op bewegen de negatieve ionen in de zoutbrug?',opts:['naar de zinkhalfcel','naar de koperhalfcel','ze blijven staan','ze gaan door de draad'],a:0,uitleg:'In de zinkhalfcel komt positieve lading bij. Negatieve ionen bewegen erheen om de lading te compenseren.'},

 /* ---------- halfreacties ---------- */
 {id:'ec07',rtti:'R',ld:'halfreacties',type:'mc',q:'Welke halfreactie treedt op aan de negatieve elektrode van de zink-kopercel?',opts:['Zn → Zn²⁺ + 2 e⁻','Cu²⁺ + 2 e⁻ → Cu','Zn²⁺ + 2 e⁻ → Zn','Cu → Cu²⁺ + 2 e⁻'],a:0,ftag:{1:'pool'},uitleg:'Aan de negatieve elektrode staat de reductor elektronen af.'},
 {id:'ec08',rtti:'T1',ld:'halfreacties',type:'mc',q:'Wat is de totaalreactie van de zink-kopercel?',opts:['Zn + Cu²⁺ → Zn²⁺ + Cu','Cu + Zn²⁺ → Cu²⁺ + Zn','Zn + Cu → Zn²⁺ + Cu²⁺','Zn²⁺ + Cu²⁺ → Zn + Cu'],a:0,uitleg:'Tel de halfreacties op. De elektronen vallen tegen elkaar weg.'},
 {id:'ec09',rtti:'T2',ld:'halfreacties',type:'mc',q:'Een cel bestaat uit een koperhalfcel (Cu²⁺/Cu) en een zilverhalfcel (Ag⁺/Ag). Wat is de totaalreactie?',opts:['Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag','Cu + Ag⁺ → Cu²⁺ + Ag','2 Ag + Cu²⁺ → 2 Ag⁺ + Cu','Cu²⁺ + Ag → Cu + Ag⁺'],a:0,uitleg:'Ag⁺ (V₀ = +0,80 V) is een sterkere oxidator dan Cu²⁺ (+0,34 V). Cu staat 2 elektronen af, dus er zijn 2 Ag⁺ nodig om ze op te nemen.'},

 /* ---------- bronspanning ---------- */
 {id:'ec10',rtti:'R',ld:'bronspanning',type:'getal',q:'Bereken de bronspanning van de zink-kopercel. V₀(Cu²⁺/Cu) = +0,34 V en V₀(Zn²⁺/Zn) = −0,76 V.',a:1.10,tol:0.005,eenheid:'V',fouten:[[-1.10,'Je trok andersom af. Oxidator min reductor.'],[-0.42,'Let op het minteken: 0,34 − (−0,76) = 0,34 + 0,76.']],ftag:'spanning',uitleg:'Bronspanning = V₀(ox) − V₀(red) = 0,34 − (−0,76) = 1,10 V.'},
 {id:'ec11',rtti:'T1',ld:'bronspanning',type:'getal',q:'Bereken de bronspanning van een cel met magnesium en zilver. V₀(Ag⁺/Ag) = +0,80 V en V₀(Mg²⁺/Mg) = −2,37 V.',a:3.17,tol:0.005,eenheid:'V',fouten:[[-1.57,'Let op het minteken: 0,80 − (−2,37) = 3,17.']],ftag:'spanning',uitleg:'0,80 − (−2,37) = 3,17 V.'},
 {id:'ec12',rtti:'T2',ld:'bronspanning',type:'getal',q:'Bereken de bronspanning van één cel van een loodaccu. V₀(PbO₂/PbSO₄) = +1,69 V en V₀(PbSO₄/Pb) = −0,36 V.',a:2.05,tol:0.005,eenheid:'V',ftag:'spanning',uitleg:'1,69 − (−0,36) = 2,05 V. Een autoaccu van 12 V heeft dus zes cellen in serie.'},
 {id:'ec13',rtti:'T1',ld:'bronspanning',type:'mc',q:'Een waterstof-zuurstofbrandstofcel heeft V₀(O₂/H₂O) = +1,23 V en V₀(H⁺/H₂) = 0,00 V. Hoe groot is de bronspanning?',opts:['1,23 V','0,00 V','−1,23 V','2,46 V'],a:0,ftag:{2:'spanning'},uitleg:'1,23 − 0,00 = 1,23 V. Je vermenigvuldigt de V₀ niet met het aantal elektronen.'},

 /* ---------- batterij, accu, brandstofcel ---------- */
 {id:'ec14',rtti:'R',ld:'apparaten',type:'koppel',q:'Koppel het apparaat aan de beschrijving.',paren:[['batterij','niet oplaadbaar: als de stoffen op zijn, is hij leeg'],['accu','oplaadbaar: bij opladen loopt de reactie terug'],['brandstofcel','de stoffen worden steeds van buiten aangevoerd']],p:2,uitleg:'Alle drie zetten chemische energie om in elektrische energie. Het verschil zit in opladen en in de aanvoer van stoffen.'},
 {id:'ec15',rtti:'T1',ld:'apparaten',type:'mc',q:'Wat gebeurt er bij het opladen van een accu?',opts:['Een stroombron dwingt de omgekeerde reactie af: dat is elektrolyse.','De accu levert extra stroom.','Er worden nieuwe stoffen in de accu gegoten.','De positieve en de negatieve elektrode wisselen van stof.'],a:0,uitleg:'Bij opladen gaat elektrische energie terug naar chemische energie. Een gedwongen redoxreactie heet elektrolyse.'},
 {id:'ec16',rtti:'T2',ld:'apparaten',type:'mc',q:'Welke halfreactie treedt op aan de negatieve elektrode van een waterstofbrandstofcel met een zuur elektrolyt?',opts:['H₂ → 2 H⁺ + 2 e⁻','O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O','2 H⁺ + 2 e⁻ → H₂','2 H₂O → O₂ + 4 H⁺ + 4 e⁻'],a:0,ftag:{1:'pool'},uitleg:'Waterstof is de reductor. Die staat aan de negatieve elektrode elektronen af.'},

 /* ---------- energie ---------- */
 {id:'ec17',rtti:'T1',ld:'energie',type:'getal',q:'Een accu van 12 kg slaat 1,8 MJ op. Bereken de energiedichtheid per massa.',a:0.15,tol:0.002,eenheid:'MJ/kg',fouten:[[6.67,'Je deelde de massa door de energie. Energiedichtheid = energie : massa.']],uitleg:'1,8 MJ : 12 kg = 0,15 MJ/kg.'},
 {id:'ec18',rtti:'R',ld:'energie',type:'getal',q:'Reken 3,0 kWh om naar MJ. (1 kWh = 3,6 MJ)',a:10.8,tol:0.2,eenheid:'MJ',fouten:[[0.83,'Je deelde door 3,6. Van kWh naar MJ vermenigvuldig je.']],uitleg:'3,0 × 3,6 = 10,8 MJ (in twee significante cijfers 11 MJ).'},
 {id:'ec19',rtti:'T2',ld:'energie',type:'getal',q:'Waterstof wordt gemaakt met elektrolyse (rendement 70%) en daarna in een brandstofcel omgezet in elektriciteit (rendement 55%). Bereken het ketenrendement in procenten.',a:38.5,tol:0.5,eenheid:'%',fouten:[[125,'Je telde de rendementen op. Vermenigvuldig ze.'],[62.5,'Je nam het gemiddelde. Vermenigvuldig de rendementen.']],ftag:'rendement',uitleg:'0,70 × 0,55 = 0,385 = 38,5% (afgerond 39%).'},
 {id:'ec20',rtti:'T1',ld:'energie',type:'getal',q:'Een centrale krijgt 250 MJ chemische energie en levert 90 MJ elektrische energie. Bereken het rendement in procenten.',a:36,tol:0.1,eenheid:'%',uitleg:'90 : 250 × 100% = 36%.'},

 /* ---------- energietransitie ---------- */
 {id:'ec21',rtti:'T1',ld:'transitie',type:'mc',q:'Welke brandstof geeft de minste CO₂ per MJ, als je alleen naar de C/H-verhouding kijkt?',opts:['aardgas (CH₄)','benzine (C₈H₁₈)','steenkool (bijna zuivere C)','diesel (C₁₂H₂₆)'],a:0,uitleg:'Hoe meer H per C, hoe meer energie uit de vorming van water komt en hoe minder CO₂ per MJ. Methaan heeft de laagste C/H-verhouding.'},
 {id:'ec22',rtti:'I',ld:'transitie',type:'mc',q:'Waterstof wordt gemaakt met elektrolyse. Wanneer is het gebruik in een brandstofcel echt bijna CO₂-vrij?',opts:['Als de stroom voor de elektrolyse duurzaam is opgewekt, bijvoorbeeld met wind of zon.','Altijd, want er komt alleen water uit de brandstofcel.','Alleen als de brandstofcel een hoog rendement heeft.','Nooit, want waterstof bevat koolstof.'],a:0,uitleg:'De brandstofcel zelf stoot geen CO₂ uit. Maar komt de elektriciteit voor de elektrolyse uit een kolencentrale, dan is er in de keten wel veel CO₂ uitgestoten.'},
 {id:'ec23',rtti:'T2',ld:'transitie',type:'jo',q:'Juist of onjuist?',rij:[['Een STEG-centrale heeft een hoger rendement dan een gewone gascentrale, omdat de restwarmte nog een stoomturbine aandrijft.',true],['Bij het verbranden van biobrandstof komt geen CO₂ vrij.',false],['Met CO₂-opslag komt er minder CO₂ in de atmosfeer, maar de brandstof wordt er niet duurzaam door.',true]],p:2,uitleg:'Biobrandstof stoot wel CO₂ uit. Die CO₂ is kort daarvoor door planten opgenomen, daarom telt hij als (bijna) klimaatneutraal.'},
 {id:'bij1',rtti:"T1",ld:"cel",type:"mc",q:"Een cel bestaat uit een nikkelhalfcel (−0,25 V) en een zilverhalfcel (+0,80 V). Welke elektrode is positief?",opts:["de zilverelektrode", "de nikkelelektrode", "allebei", "geen van beide"],a:0,uitleg:"Aan de positieve elektrode reageert de sterkste oxidator: Ag⁺."},
 {id:'bij2',rtti:"T2",ld:"cel",type:"mc",q:"De zinkelektrode in een zink-kopercel wordt lichter. Wat gebeurt er met de koperelektrode?",opts:["Die wordt zwaarder, want er slaat koper op neer.", "Die wordt ook lichter.", "Die blijft even zwaar.", "Die lost helemaal op."],a:0,uitleg:"Cu²⁺ + 2 e⁻ → Cu. Het nieuwe koper blijft op de elektrode zitten."},
 {id:'bij3',rtti:"T1",ld:"stroom",type:"mc",q:"Wat gebeurt er als je de zoutbrug uit een werkende cel haalt?",opts:["De stroom stopt, want de ladingen worden niet meer aangevuld.", "De stroom wordt groter.", "De elektronen gaan door de lucht.", "Er verandert niets."],a:0,uitleg:"Zonder ionentransport is de stroomkring niet gesloten."},
 {id:'bij4',rtti:"T2",ld:"stroom",type:"mc",q:"Waarom gebruik je geen KCl in de zoutbrug van een cel met een zilverhalfcel?",opts:["Cl⁻ vormt met Ag⁺ een neerslag.", "K⁺ reageert met zilver.", "KCl geleidt geen stroom.", "Cl⁻ is een sterke oxidator."],a:0,uitleg:"KNO₃ kan wel: nitraten lossen goed op."},
 {id:'bij5',rtti:"T1",ld:"halfreacties",type:"mc",q:"Welke halfreactie treedt op aan de positieve elektrode van een zink-zilvercel (Zn²⁺/Zn en Ag⁺/Ag)?",opts:["Ag⁺ + e⁻ → Ag", "Ag → Ag⁺ + e⁻", "Zn → Zn²⁺ + 2 e⁻", "Zn²⁺ + 2 e⁻ → Zn"],a:0,uitleg:"Aan de positieve elektrode neemt de oxidator elektronen op."},
 {id:'bij6',rtti:"T2",ld:"halfreacties",type:"mc",q:"2 H₂ + O₂ → 2 H₂O is de totaalreactie van een brandstofcel. Hoeveel elektronen gaan er per O₂ door de draad?",opts:["4", "2", "1", "8"],a:0,uitleg:"O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O. Elk H₂ levert 2 elektronen."},
 {id:'bij7',rtti:"T2",ld:"bronspanning",type:"getal",reken:true,q:"Een cel levert 1,10 V. Je zet vier van zulke cellen in serie. Hoe groot is de totale spanning?",a:4.4,tol:0.044,eenheid:"V",fouten:[[1.1, "In serie tel je de spanningen op."]],uitleg:"4 × 1,10 = 4,40 V."},
 {id:'bij8',rtti:"T1",ld:"apparaten",type:"mc",q:"Wat is het verschil tussen een batterij en een accu?",opts:["Een accu kun je opladen, een gewone batterij niet.", "Een batterij levert wisselspanning.", "Een accu bevat geen chemische stoffen.", "Een batterij levert altijd meer spanning."],a:0,uitleg:"Bij het opladen verlopen de halfreacties in omgekeerde richting."},
 {id:'bij9',rtti:"T2",ld:"apparaten",type:"mc",q:"Waarom stopt een brandstofcel niet zolang je gas toevoert, en een batterij wel?",opts:["De beginstoffen worden steeds aangevuld.", "Een brandstofcel gebruikt geen stof.", "Een brandstofcel heeft een rendement van 100 %.", "Een batterij heeft geen elektroden."],a:0,uitleg:"In een batterij zit een vaste hoeveelheid oxidator en reductor."},
 {id:'bij10',rtti:"T2",ld:"energie",type:"getal",reken:true,q:"Een auto heeft 15 kWh nodig. De accu heeft een energiedichtheid van 0,25 kWh/kg. Hoeveel kg accu is dat?",a:60,tol:0.6,eenheid:"kg",fouten:[[3.75, "Je vermenigvuldigde. Deel de energie door de energiedichtheid."]],uitleg:"15 / 0,25 = 60 kg."},
 {id:'bij11',rtti:"T1",ld:"transitie",type:"mc",q:"Waarom is opslag van elektrische energie belangrijk bij de overgang naar zon en wind?",opts:["Het aanbod van zon en wind wisselt en past niet altijd bij de vraag.", "Zon en wind leveren altijd te veel.", "Opslag maakt extra energie.", "Zonder opslag gaan de kabels roesten."],a:0,uitleg:"Opslag kan in accu’s, in waterstof of in een stuwmeer."},
 {id:'bij12',rtti:"T2",ld:"transitie",type:"mc",q:"Een elektrische auto rijdt op stroom uit een kolencentrale. Welke uitspraak is juist?",opts:["De auto zelf stoot niets uit, maar de centrale wel.", "De auto is volledig klimaatneutraal.", "De auto stoot meer roet uit dan een dieselauto.", "De centrale stoot dan geen CO₂ uit."],a:0,uitleg:"Je moet naar de hele keten kijken."}
 ]
});
})();
