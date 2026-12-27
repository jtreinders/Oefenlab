/* Vragenbank: Buffers (scheikunde, 6 vwo)
   Eigen vragen bij het Bufferslab: pH, [H₃O⁺], pKz en Kz, bufferwerking, de pH van een buffer, toevoegen van
   sterk zuur of base, een buffer bereiden, verdunnen en contexten. pKz-waarden zoals in het lab (Binas, 298 K).
   Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit een methode. */
(function(){
const L=['../scheikunde/buffers/index.html','Oefen dit bij Buffers'];

TOETSLAB.add({
 foutsoorten:{
  log:{t:'Je rekent niet goed tussen pH en [H₃O⁺]',tip:'pH = −log[H₃O⁺] en [H₃O⁺] = 10^−pH. Bij pKz en Kz gaat het net zo.'},
  verhouding:{t:'Je zet de verhouding zuur/base andersom',tip:'Kz = [H₃O⁺]·[Z⁻]/[HZ]. Meer Z⁻ dan HZ geeft een pH boven de pKz.'},
  mol:{t:'Je rekent met concentraties in plaats van met mol',tip:'Reken bij toevoegen eerst in mmol: hoeveel HZ en Z⁻ zijn er vóór en na de reactie?'},
 },
 id:'buffers', vak:'scheikunde', titel:'Buffers', jaren:[6], niveaus:['havo'], niveauNamen:{'havo':'vwo'},
 omschrijving:'Rekenen met pH, [H₃O⁺], pKz en Kz, bufferwerking, de pH van een buffer, toevoegen van zuur of base, een buffer bereiden, verdunnen en contexten.',
 leerdoelen:[
  {id:'ph',rekenminimum:true,t:'Je kunt rekenen tussen pH, [H₃O⁺], pKz en Kz.',lab:L},
  {id:'werking',t:'Je kunt een bufferpaar herkennen en uitleggen hoe een buffer werkt als je een beetje zuur of base toevoegt.',lab:L},
  {id:'phbuffer',rekenminimum:true,t:'Je kunt met de evenwichtsvoorwaarde de pH van een buffer berekenen.',lab:L},
  {id:'toevoegen',t:'Je kunt de pH berekenen nadat er een sterk zuur of een sterke base aan een buffer is toegevoegd.',lab:L},
  {id:'bereiden',t:'Je kunt een buffer kiezen en de verhouding zuur/base berekenen voor een gewenste pH.',lab:L},
  {id:'verdunnen',t:'Je kunt uitleggen wat verdunnen doet met de pH en de buffercapaciteit.',lab:L},
  {id:'context',t:'Je kunt een reactievergelijking en een verklaring opschrijven bij bufferwerking in een context.',lab:L},
 ],
 vragen:[
 /* ---------- pH en Kz ---------- */
 {id:'bf01',rtti:'R',ld:'ph',type:'getal',q:'In een oplossing is [H₃O⁺] = 3,2 × 10⁻⁴ mol L⁻¹. Bereken de pH in twee decimalen.',a:3.49,tol:0.01,eenheid:'',fouten:[[-3.49,'pH = −log[H₃O⁺]: vergeet het minteken niet.']],ftag:'log',uitleg:'pH = −log(3,2 × 10⁻⁴) = 3,49.'},
 {id:'bf02',rtti:'R',ld:'ph',type:'getal',q:'Een oplossing heeft pH 4,75. Bereken [H₃O⁺]. Geef het getal vóór × 10⁻⁵ mol L⁻¹.',a:1.78,eenheid:'× 10⁻⁵ mol L⁻¹',ftag:'log',uitleg:'[H₃O⁺] = 10^−4,75 = 1,78 × 10⁻⁵ mol L⁻¹.'},
 {id:'bf03',rtti:'T1',ld:'ph',type:'getal',q:'Ethaanzuur heeft pKz = 4,76. Bereken Kz. Geef het getal vóór × 10⁻⁵.',a:1.74,tol:.05,eenheid:'× 10⁻⁵',ftag:'log',uitleg:'Kz = 10^−4,76 = 1,74 × 10⁻⁵. In Binas staat afgerond 1,7 × 10⁻⁵.'},
 {id:'bf04',rtti:'T1',ld:'ph',type:'mc',q:'Methaanzuur heeft pKz 3,75 en ethaanzuur pKz 4,76. Welke uitspraak is juist?',opts:['Methaanzuur is het sterkere zuur: het heeft de grotere Kz.','Ethaanzuur is het sterkere zuur: het heeft de grotere pKz.','Ze zijn even sterk, want het zijn allebei zwakke zuren.','Methaanzuur heeft de kleinere Kz.'],a:0,ftag:{1:'log',3:'log'},uitleg:'Hoe kleiner de pKz, hoe groter de Kz en hoe sterker het zuur.'},

 /* ---------- bufferwerking ---------- */
 {id:'bf05',rtti:'R',ld:'werking',type:'mm',q:'Welke mengsels zijn een buffer? Kies alle goede antwoorden.',opts:['ethaanzuur met natriumethanoaat','ammoniumchloride met ammoniak','zoutzuur met natriumchloride','natriumdiwaterstoffosfaat met natriumwaterstoffosfaat','zoutzuur met natronloog'],a:[0,1,3],uitleg:'Een buffer bevat een zwak zuur en zijn geconjugeerde base, allebei in een flinke hoeveelheid. Zoutzuur is een sterk zuur en Cl⁻ is geen base.'},
 {id:'bf06',rtti:'T1',ld:'werking',type:'mc',q:'Je voegt een beetje zoutzuur toe aan een ethanoaatbuffer. Wat gebeurt er?',opts:['H₃O⁺ reageert met CH₃COO⁻ tot CH₃COOH. De pH daalt maar heel weinig.','H₃O⁺ reageert met CH₃COOH. De pH stijgt.','Er gebeurt niets: de pH blijft precies gelijk.','De pH daalt net zoveel als in zuiver water.'],a:0,uitleg:'De base van het bufferpaar vangt de H₃O⁺ op. De verhouding [Z⁻]/[HZ] verandert maar een beetje, dus de pH ook.'},
 {id:'bf07',rtti:'T2',ld:'werking',type:'mc',q:'Welke reactie treedt op als je een beetje natronloog toevoegt aan een ammoniumbuffer (NH₄⁺/NH₃)?',opts:['NH₄⁺ + OH⁻ → NH₃ + H₂O','NH₃ + OH⁻ → NH₂⁻ + H₂O','NH₃ + H₃O⁺ → NH₄⁺ + H₂O','Na⁺ + NH₃ → NaNH₃⁺'],a:0,uitleg:'Het zwakke zuur van het bufferpaar, NH₄⁺, vangt de OH⁻ op.'},
 {id:'bf08',rtti:'I',ld:'werking',type:'open',q:'Leg uit waarom de pH van een buffer bijna niet verandert als je een kleine hoeveelheid sterk zuur toevoegt. Gebruik de evenwichtsvoorwaarde.',model:'Het toegevoegde H₃O⁺ reageert met de base Z⁻ tot HZ. Daardoor verandert de verhouding [Z⁻]/[HZ] maar een klein beetje, omdat er veel HZ en Z⁻ is. Volgens Kz = [H₃O⁺]·[Z⁻]/[HZ] verandert [H₃O⁺] dus ook maar weinig.',punten:[['H₃O⁺ reageert met Z⁻ tot HZ.',1],['De verhouding [Z⁻]/[HZ] verandert weinig, dus [H₃O⁺] en de pH ook.',1]],p:2,uitleg:'Het gaat om de verhouding, en die verandert weinig zolang er veel van beide is.'},

 /* ---------- pH van een buffer ---------- */
 {id:'bf09',rtti:'T1',ld:'phbuffer',type:'getal',q:'Een buffer bevat 0,10 mol L⁻¹ ethaanzuur en 0,20 mol L⁻¹ ethanoaat. Kz = 1,7 × 10⁻⁵. Bereken de pH in twee decimalen.',a:5.07,tol:0.02,eenheid:'',fouten:[[4.47,'Je zette de verhouding andersom. [H₃O⁺] = Kz × [HZ]/[Z⁻].']],ftag:'verhouding',uitleg:'[H₃O⁺] = Kz × [HZ]/[Z⁻] = 1,7 × 10⁻⁵ × 0,10/0,20 = 8,5 × 10⁻⁶. pH = 5,07.'},
 {id:'bf10',rtti:'R',ld:'phbuffer',type:'getal',q:'Een buffer bevat evenveel NH₄⁺ als NH₃. De pKz van NH₄⁺ is 9,25. Wat is de pH?',a:9.25,tol:0.01,eenheid:'',uitleg:'Bij [HZ] = [Z⁻] is [H₃O⁺] = Kz, dus pH = pKz = 9,25.'},
 {id:'bf11',rtti:'T2',ld:'phbuffer',type:'mc',q:'In een buffer is [Z⁻] tien keer zo groot als [HZ]. Hoe groot is de pH?',opts:['pKz + 1','pKz − 1','pKz × 10','pKz'],a:0,ftag:{1:'verhouding'},uitleg:'[H₃O⁺] = Kz × [HZ]/[Z⁻] = Kz/10. Dan is de pH één eenheid hoger dan de pKz.'},

 /* ---------- toevoegen ---------- */
 {id:'bf12',rtti:'T2',ld:'toevoegen',type:'getal',q:'Je hebt 250 mL buffer met 0,080 mol L⁻¹ benzoëzuur (HZ) en 0,120 mol L⁻¹ benzoaat (Z⁻). pKz = 4,20. Je voegt 5,0 mL 0,50 mol L⁻¹ natronloog toe. Bereken de nieuwe pH in twee decimalen.',a:4.47,tol:0.02,eenheid:'',fouten:[[4.38,'Dat is de pH vóór het toevoegen. Reken uit hoeveel HZ met OH⁻ reageert.']],ftag:'mol',uitleg:'Vooraf: 20,0 mmol HZ en 30,0 mmol Z⁻. Er komt 2,5 mmol OH⁻ bij: HZ wordt 17,5 mmol, Z⁻ wordt 32,5 mmol. pH = 4,20 + log(32,5/17,5) = 4,47.'},
 {id:'bf13',rtti:'T1',ld:'toevoegen',type:'volgorde',q:'Zet de stappen in de goede volgorde om de pH te berekenen nadat je sterk zuur aan een buffer toevoegt.',items:['Bereken de mmol HZ en Z⁻ in de buffer.','Bereken de mmol toegevoegd H₃O⁺.','Laat H₃O⁺ reageren met Z⁻: trek af bij Z⁻ en tel op bij HZ.','Vul de nieuwe hoeveelheden in de evenwichtsvoorwaarde in.','Bereken [H₃O⁺] en daarmee de pH.'],uitleg:'Het volume valt weg in de verhouding, dus je kunt met mmol rekenen.'},
 {id:'bf14',rtti:'I',ld:'toevoegen',type:'mc',q:'Je voegt dezelfde kleine hoeveelheid zoutzuur toe aan 100 mL buffer en aan 100 mL zuiver water. Wat zie je?',opts:['In water daalt de pH veel meer dan in de buffer.','In de buffer daalt de pH meer.','In beide daalt de pH evenveel.','In water stijgt de pH.'],a:0,uitleg:'Water heeft geen base die H₃O⁺ opvangt. Alle H₃O⁺ blijft over, dus de pH daalt sterk.'},

 /* ---------- bereiden ---------- */
 {id:'bf15',rtti:'T1',ld:'bereiden',type:'getal',q:'Je wilt een ethanoaatbuffer met pH 5,00 maken (pKz = 4,76). Bereken de verhouding [Z⁻]/[HZ] in twee decimalen.',a:1.74,tol:0.02,eenheid:'',fouten:[[0.58,'Je berekende [HZ]/[Z⁻]. De pH ligt boven de pKz, dus er moet meer Z⁻ zijn.']],ftag:'verhouding',uitleg:'[H₃O⁺] = 10^−5,00. [Z⁻]/[HZ] = Kz/[H₃O⁺] = 10^(5,00 − 4,76) = 1,74.'},
 {id:'bf16',rtti:'T1',ld:'bereiden',type:'mc',q:'Je wilt een buffer met pH 7,4. Welk bufferpaar kies je?',opts:['diwaterstoffosfaat/waterstoffosfaat (pKz 7,21)','ethaanzuur/ethanoaat (pKz 4,76)','ammonium/ammoniak (pKz 9,25)','waterstofcarbonaat/carbonaat (pKz 10,33)'],a:0,uitleg:'Kies een bufferpaar met een pKz dicht bij de gewenste pH. Dan zijn er van beide deeltjes flinke hoeveelheden.'},
 {id:'bf17',rtti:'T2',ld:'bereiden',type:'getal',q:'Je maakt een benzoaatbuffer met pH 4,50 (pKz = 4,20). Je gebruikt 0,050 mol benzoëzuur. Hoeveel mol natriumbenzoaat moet je toevoegen? Geef twee decimalen.',a:0.10,tol:0.005,eenheid:'mol',fouten:[[0.025,'Je zette de verhouding andersom.']],ftag:'verhouding',uitleg:'[Z⁻]/[HZ] = 10^(4,50 − 4,20) = 2,0. Dus 2,0 × 0,050 = 0,10 mol benzoaat.'},

 /* ---------- verdunnen ---------- */
 {id:'bf18',rtti:'T1',ld:'verdunnen',type:'mc',q:'Je verdunt een buffer tien keer met water. Wat gebeurt er met de pH?',opts:['Die blijft bijna gelijk: de verhouding [Z⁻]/[HZ] verandert niet.','Die stijgt één eenheid.','Die daalt één eenheid.','Die wordt 7.'],a:0,uitleg:'HZ en Z⁻ worden allebei tien keer verdund. De verhouding blijft gelijk, dus [H₃O⁺] ook.'},
 {id:'bf19',rtti:'T2',ld:'verdunnen',type:'mc',q:'Wat verandert er wel als je een buffer verdunt?',opts:['De buffercapaciteit wordt kleiner: hij kan minder zuur of base opvangen.','De pKz van het zuur verandert.','Het bufferpaar verandert.','De buffercapaciteit wordt groter.'],a:0,uitleg:'Er zitten per mL minder deeltjes HZ en Z⁻ in. Een kleinere hoeveelheid toegevoegd zuur kan de buffer al uitputten.'},
 {id:'bf20',rtti:'T1',ld:'verdunnen',type:'jo',q:'Juist of onjuist?',rij:[['Een buffer werkt het best als [HZ] en [Z⁻] ongeveer even groot zijn.',true],['Een geconcentreerde buffer kan meer zuur opvangen dan een verdunde.',true],['Verdunnen verandert de pKz.',false]],p:2,uitleg:'De pKz is een stofconstante (bij een vaste temperatuur). Verdunnen verandert alleen de hoeveelheden per liter.'},

 /* ---------- context ---------- */
 {id:'bf21',rtti:'I',ld:'context',type:'mc',q:'Bloed wordt gebufferd door H₂CO₃/HCO₃⁻. Iemand hyperventileert en ademt veel CO₂ uit. Wat gebeurt er met de pH van het bloed?',opts:['Die stijgt: er is minder H₂CO₃, dus minder H₃O⁺.','Die daalt: er ontstaat meer H₂CO₃.','Die blijft precies gelijk.','Die daalt, omdat HCO₃⁻ verdwijnt.'],a:0,uitleg:'CO₂ + H₂O ⇄ H₂CO₃. Minder CO₂ verschuift het evenwicht naar links. Er is minder zuur, dus de pH stijgt.'},
 {id:'bf22',rtti:'T2',ld:'context',type:'mc',q:'Waarom is een mengsel van zoutzuur en natriumchloride géén buffer?',opts:['HCl is een sterk zuur en Cl⁻ is geen base: er is niets dat H₃O⁺ of OH⁻ opvangt.','Natriumchloride lost niet op.','Zoutzuur is een zwak zuur.','Het mengsel heeft geen pH.'],a:0,uitleg:'Een buffer heeft een zwak zuur én zijn geconjugeerde base nodig.'},
 {id:'bf23',rtti:'I',ld:'context',type:'open',q:'Een ethanoaatbuffer wordt gebruikt bij het verven van wol. Er komt een beetje natronloog in. Geef de reactievergelijking en leg uit waarom de pH bijna gelijk blijft.',model:'CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O. Het ethaanzuur vangt de OH⁻ op. De verhouding [CH₃COO⁻]/[CH₃COOH] verandert maar een beetje, dus de pH ook.',punten:[['Juiste reactievergelijking met CH₃COOH en OH⁻.',1],['Verhouding verandert weinig, dus de pH ook.',1]],p:2,uitleg:'Het zwakke zuur van het bufferpaar reageert met de toegevoegde base.'},
 ]
});
})();
