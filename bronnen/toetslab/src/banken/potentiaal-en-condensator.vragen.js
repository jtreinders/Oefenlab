/* Vragenbank: Potentiaal en condensatoren (hoger onderwijs, eerste jaar hbo/wo)
   Eigen vragen bij het lab Potentiaal en condensatoren (hoger-onderwijs/potentiaal-en-condensator/).
   Velden: zie banken/LEESMIJ.txt. */
(function(){
const L=['../hoger-onderwijs/potentiaal-en-condensator/index.html?tab=uitleg','Oefen dit bij Potentiaal en condensatoren'];
TOETSLAB.add({
 id:'potentiaal-en-condensator', vak:'hoger-onderwijs', titel:'Potentiaal en condensatoren', jaren:[6], niveaus:['vwo'],
 omschrijving:'Potentiaal, arbeid, het veld als helling, capaciteit, serie en parallel, energie en diëlektricum.',
 leerdoelen:[
  {id:'potentiaal',t:'Je kunt de potentiaal van puntladingen berekenen en optellen.',lab:L},
  {id:'arbeid',t:'Je kunt de arbeid berekenen bij het verplaatsen van een lading.',lab:L},
  {id:'helling',t:'Je kunt het elektrische veld bepalen uit de potentiaal.',lab:L},
  {id:'capaciteit',t:'Je kunt rekenen aan de capaciteit van een plaatcondensator.',lab:L},
  {id:'schakelen',t:'Je kunt rekenen aan condensatoren in serie en parallel.',lab:L},
  {id:'energie',t:'Je kunt de energie in een condensator berekenen en veranderingen voorspellen.',lab:L},
 ],
 vragen:[
 {id:'pc01',rtti:'T1',ld:'potentiaal',type:'getal',q:'Hoe groot is de potentiaal op 20 cm van een lading van 3,0 nC, in V? Gebruik k = 8,99 × 10⁹ N·m²/C².',a:135,tol:2.7,eenheid:'V',fouten:[[674,'Bij potentiaal staat er r, niet r².','formule'],[1.35,'Reken cm om naar m.','omrekenen']],uitleg:'V = k·q/r = 8,99 × 10⁹ × 3,0 × 10⁻⁹/0,20 = 135 V.'},
 {id:'pc02',rtti:'R',ld:'potentiaal',type:'mc',q:'Wat voor grootheid is potentiaal?',opts:['een getal met een teken, zonder richting','een vector die van plus naar min wijst','een getal dat altijd positief is','een vector die langs de veldlijnen wijst'],a:0,uitleg:'Potentiaal is een scalar. Je telt potentialen gewoon op, met hun teken.'},
 {id:'pc03',rtti:'T2',ld:'potentiaal',type:'mc',q:'Punt P ligt precies midden tussen +q en −q. Wat geldt in P?',opts:['V = 0, maar het veld is niet nul','V = 0 en het veld is nul','V is niet nul, maar het veld is nul','V en het veld zijn allebei niet nul'],a:0,uitleg:'De potentialen heffen elkaar op. De velden wijzen dezelfde kant op en tellen op.'},
 {id:'pc04',rtti:'T1',ld:'arbeid',type:'getal',q:'Je verplaatst een lading van 2,0 µC rustig van een punt met 50 V naar een punt met 200 V. Hoeveel arbeid verricht je, in mJ?',a:0.3,tol:0.006,eenheid:'mJ',fouten:[[0.4,'Neem het verschil in potentiaal.','formule'],[300,'Dat is in µJ.','omrekenen']],uitleg:'W = q·ΔV = 2,0 × 10⁻⁶ × 150 = 3,0 × 10⁻⁴ J = 0,30 mJ.'},
 {id:'pc05',rtti:'R',ld:'arbeid',type:'mc',q:'Je verplaatst een lading langs een vlak van gelijke potentiaal. Hoeveel arbeid kost dat?',opts:['geen','dat hangt af van de lengte van de weg','dat hangt af van de grootte van de lading','evenveel als naar oneindig'],a:0,uitleg:'ΔV = 0, dus W = q·ΔV = 0.'},
 {id:'pc06',rtti:'T2',ld:'arbeid',type:'mc',q:'Een lading gaat in een elektrostatisch veld via een grote omweg van A naar B. Hoe groot is de arbeid, vergeleken met de rechte weg?',opts:['even groot','groter','kleiner','nul'],a:0,uitleg:'Het veld is conservatief: alleen begin en eind tellen.'},
 {id:'pc07',rtti:'T1',ld:'helling',type:'getal',q:'Tussen twee platen op 4,0 mm afstand staat 600 V. Hoe groot is het veld, in kV/m?',a:150,tol:3,eenheid:'kV/m',fouten:[[2400,'Deel de spanning door de afstand.','formule'],[150000,'Dat is in V/m.','omrekenen']],uitleg:'E = U/d = 600/0,0040 = 1,5 × 10⁵ V/m = 150 kV/m.'},
 {id:'pc08',rtti:'T1',ld:'helling',type:'mc',q:'Langs de x-as is V(x) = 3x² + 5, in volt en meter. Hoe groot is het veld langs de x-as op x = 2 m?',opts:['−12 V/m','12 V/m','−17 V/m','6 V/m'],a:0,uitleg:'E = −dV/dx = −6x = −12 V/m.'},
 {id:'pc09',rtti:'T2',ld:'helling',type:'mc',q:'Op een kaart met lijnen van gelijke potentiaal liggen de lijnen ergens dicht op elkaar. De stap tussen de lijnen is steeds gelijk. Wat weet je daar?',opts:['Het veld is er sterk.','Het veld is er zwak.','De potentiaal is er hoog.','Er ligt daar een positieve lading.'],a:0,uitleg:'De potentiaal verandert daar snel met de plaats. De helling is groot.'},
 {id:'pc10',rtti:'T1',ld:'capaciteit',type:'getal',q:'Twee platen van 50 cm² staan 0,50 mm uit elkaar, met lucht ertussen. Hoe groot is de capaciteit, in pF? Gebruik ε₀ = 8,854 × 10⁻¹² F/m.',a:88.5,tol:1.77,eenheid:'pF',fouten:[[8850,'1 cm² is 10⁻⁴ m².','omrekenen']],uitleg:'C = ε₀·A/d = 8,854 × 10⁻¹² × 5,0 × 10⁻³/5,0 × 10⁻⁴ = 89 pF.'},
 {id:'pc11',rtti:'T2',ld:'capaciteit',type:'mc',q:'Je halveert de afstand tussen de platen. Wat gebeurt er met de capaciteit?',opts:['Die verdubbelt.','Die halveert.','Die blijft gelijk.','Die wordt vier keer zo groot.'],a:0,uitleg:'C is evenredig met 1/d.'},
 {id:'pc12',rtti:'R',ld:'capaciteit',type:'mc',q:'Waarom maakt een diëlektricum de capaciteit groter?',opts:['De stof raakt gepolariseerd en verzwakt het veld tussen de platen.','De stof geleidt de lading naar de andere plaat.','De stof vergroot het oppervlak van de platen.','De stof geeft extra elektronen af.'],a:0,uitleg:'Bij dezelfde lading is de spanning lager. Dus C = Q/U is groter.'},
 {id:'pc13',rtti:'T1',ld:'schakelen',type:'getal',q:'Condensatoren van 3,0 µF en 6,0 µF staan in serie. Hoe groot is de vervangingscapaciteit, in µF?',a:2,tol:0.04,eenheid:'µF',fouten:[[9,'Optellen geldt bij parallel.','formule'],[0.5,'Draai de breuk nog om.','formule']],uitleg:'1/C = 1/3,0 + 1/6,0 = 0,50, dus C = 2,0 µF.'},
 {id:'pc14',rtti:'R',ld:'schakelen',type:'mc',q:'Wat is gelijk bij condensatoren in serie die vooraf leeg waren?',opts:['de lading op elke condensator','de spanning over elke condensator','de energie in elke condensator','de capaciteit van elke condensator'],a:0,uitleg:'Het stuk draad tussen twee condensatoren blijft samen neutraal.'},
 {id:'pc15',rtti:'T2',ld:'schakelen',type:'getal',q:'Condensatoren van 3,0 µF en 6,0 µF staan in serie op 12 V. Hoe groot is de spanning over die van 3,0 µF, in V?',a:8,tol:0.16,eenheid:'V',fouten:[[4,'De kleinste condensator krijgt juist de grootste spanning.','formule'],[6,'De spanning verdeelt zich niet gelijk.','formule']],uitleg:'Q = 2,0 × 12 = 24 µC. U = Q/C = 24/3,0 = 8,0 V.'},
 {id:'pc16',rtti:'T1',ld:'energie',type:'getal',q:'Een condensator van 100 µF is geladen tot 50 V. Hoeveel energie zit erin, in J?',a:0.125,tol:0.0025,eenheid:'J',fouten:[[0.25,'Vergeet de factor ½ niet.','formule'],[0.0025,'De spanning staat in het kwadraat.','formule']],uitleg:'E = ½·C·U² = ½ × 100 × 10⁻⁶ × 50² = 0,13 J.'},
 {id:'pc17',rtti:'T2',ld:'energie',type:'mc',q:'Een geladen condensator is losgekoppeld van de bron. Je trekt de platen twee keer zo ver uit elkaar. Wat gebeurt er met de energie?',opts:['Die verdubbelt.','Die halveert.','Die blijft gelijk.','Die wordt vier keer zo groot.'],a:0,uitleg:'Q blijft gelijk en C halveert. E = Q²/(2·C) verdubbelt. Jij levert die arbeid.'},
 {id:'pc18',rtti:'I',ld:'energie',type:'mc',q:'Een condensator blijft op de bron aangesloten. Je schuift er een stof met εᵣ = 3 tussen. Wat gebeurt er met de energie?',opts:['Die wordt drie keer zo groot.','Die wordt drie keer zo klein.','Die blijft gelijk.','Die wordt negen keer zo groot.'],a:0,uitleg:'U blijft gelijk en C wordt drie keer zo groot. E = ½·C·U² wordt dus drie keer zo groot.'},
 ]
});
})();
