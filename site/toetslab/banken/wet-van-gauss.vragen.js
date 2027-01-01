/* Vragenbank: Wet van Gauss (hoger onderwijs, eerste jaar hbo/wo)
   Eigen vragen bij het lab Wet van Gauss (hoger-onderwijs/wet-van-gauss/).
   Velden: zie banken/LEESMIJ.txt. */
(function(){
const L=['../hoger-onderwijs/wet-van-gauss/index.html?tab=uitleg','Oefen dit bij Wet van Gauss'];
TOETSLAB.add({
 id:'wet-van-gauss', vak:'hoger-onderwijs', titel:'Wet van Gauss', jaren:[6], niveaus:['vwo'],
 omschrijving:'Elektrische velden optellen, flux, de wet van Gauss, geladen bollen, draden en platen, en geleiders.',
 leerdoelen:[
  {id:'veld',t:'Je kunt elektrische velden van ladingen als vectoren optellen.',lab:L},
  {id:'flux',t:'Je kunt de elektrische flux door een vlak berekenen.',lab:L},
  {id:'gauss',t:'Je kunt de wet van Gauss gebruiken om flux en omsloten lading te bepalen.',lab:L},
  {id:'bol',t:'Je kunt het veld in en buiten een geladen bol berekenen.',lab:L},
  {id:'lijn',t:'Je kunt het veld van een lange draad en een groot vlak berekenen.',lab:L},
  {id:'geleider',t:'Je kunt uitleggen waar lading en veld zitten bij een geleider in rust.',lab:L},
 ],
 vragen:[
 {id:'wg01',rtti:'T1',ld:'veld',type:'getal',q:'Hoe groot is het elektrische veld op 30 cm van een puntlading van 4,0 nC, in N/C? Gebruik k = 8,99 × 10⁹ N·m²/C².',a:399,tol:7.98,eenheid:'N/C',fouten:[[120,'De afstand staat in het kwadraat.','formule'],[0.0399,'Reken cm om naar m.','omrekenen']],uitleg:'E = k·q/r² = 8,99 × 10⁹ × 4,0 × 10⁻⁹/0,30² = 4,0 × 10² N/C.'},
 {id:'wg02',rtti:'T2',ld:'veld',type:'mc',q:'Twee even grote positieve ladingen liggen links en rechts van punt P, even ver weg. Hoe groot is het veld in P?',opts:['nul','twee keer zo groot als van één lading','√2 keer zo groot als van één lading','even groot als van één lading'],a:0,uitleg:'De velden zijn even groot en tegengesteld. Samen zijn ze nul.'},
 {id:'wg03',rtti:'T2',ld:'veld',type:'getal',q:'In een punt geeft lading 1 een veld van 300 N/C naar rechts. Lading 2 geeft 400 N/C omhoog. Hoe groot is het totale veld, in N/C?',a:500,tol:10,eenheid:'N/C',fouten:[[700,'De velden staan loodrecht op elkaar. Gebruik Pythagoras.','formule']],uitleg:'E = √(300² + 400²) = 500 N/C.'},
 {id:'wg04',rtti:'T1',ld:'flux',type:'getal',q:'Een vlak van 0,20 m² staat in een homogeen veld van 500 N/C. De normaal maakt een hoek van 60° met het veld. Hoe groot is de flux, in N·m²/C?',a:50,tol:1,eenheid:'N·m²/C',fouten:[[100,'Vermenigvuldig nog met cos α.','formule'],[86.6,'Gebruik de cosinus van de hoek met de normaal.','formule']],uitleg:'Φ = E·A·cos α = 500 × 0,20 × cos 60° = 50 N·m²/C.'},
 {id:'wg05',rtti:'R',ld:'flux',type:'mc',q:'Een vlak ligt evenwijdig aan de veldlijnen. Hoe groot is de flux door dat vlak?',opts:['nul','maximaal','de helft van het maximum','dat hangt af van de sterkte van het veld'],a:0,uitleg:'Er gaan geen veldlijnen door het vlak. De hoek met de normaal is 90° en cos 90° = 0.'},
 {id:'wg06',rtti:'T2',ld:'flux',type:'mc',q:'Een gesloten kubus staat in een homogeen elektrisch veld. In de kubus zit geen lading. Hoe groot is de totale flux door de hele kubus?',opts:['nul','zes keer de flux door één zijvlak','twee keer de flux door één zijvlak','dat hangt af van de stand van de kubus'],a:0,uitleg:'Wat er aan de ene kant in gaat, komt er aan de andere kant uit.'},
 {id:'wg07',rtti:'T1',ld:'gauss',type:'getal',q:'In een gesloten oppervlak zitten ladingen van +5,0 nC en −2,0 nC. Buiten ligt nog +3,0 nC. Hoe groot is de flux door het oppervlak, in N·m²/C? Gebruik ε₀ = 8,854 × 10⁻¹² F/m.',a:339,tol:6.78,eenheid:'N·m²/C',fouten:[[678,'De lading buiten het oppervlak telt niet mee.','formule'],[791,'Let op het minteken.','formule']],uitleg:'Φ = Q/ε₀ = 3,0 × 10⁻⁹/8,854 × 10⁻¹² = 3,4 × 10² N·m²/C.'},
 {id:'wg08',rtti:'T2',ld:'gauss',type:'mc',q:'Je verschuift een lading binnen een gesloten oppervlak naar de rand. De lading blijft erbinnen. Wat gebeurt er met de totale flux?',opts:['Die blijft gelijk.','Die wordt groter.','Die wordt kleiner.','Die wordt nul.'],a:0,uitleg:'De totale flux hangt alleen af van de omsloten lading, niet van de plaats.'},
 {id:'wg09',rtti:'I',ld:'gauss',type:'jo',q:'Is deze uitspraak over de wet van Gauss juist?',rij:[['De wet geldt voor elk gesloten oppervlak.',true],['Bij flux nul is het veld op het hele oppervlak nul.',false],['Ladingen buiten het oppervlak veranderen het veld op het oppervlak.',true],['Je kunt er altijd makkelijk het veld mee uitrekenen.',false]],uitleg:'De wet geldt altijd. Het veld vind je er alleen makkelijk mee als er genoeg symmetrie is.'},
 {id:'wg10',rtti:'R',ld:'bol',type:'mc',q:'Hoe verloopt het veld buiten een gelijkmatig geladen bol?',opts:['evenredig met 1/r², alsof alle lading in het midden zit','evenredig met 1/r','evenredig met r','het is overal even groot'],a:0,uitleg:'Buiten de bol gedraagt hij zich als een puntlading.'},
 {id:'wg11',rtti:'T1',ld:'bol',type:'getal',q:'Een massieve isolerende bol met straal 10 cm is gelijkmatig geladen met 6,0 nC. Hoeveel lading zit er binnen een straal van 5,0 cm, in nC?',a:0.75,tol:0.015,eenheid:'nC',fouten:[[3,'Het volume gaat met de derde macht van de straal.','formule'],[1.5,'Gebruik de derde macht, niet het kwadraat.','formule']],uitleg:'Q = 6,0 × (5,0/10)³ = 0,75 nC.'},
 {id:'wg12',rtti:'T2',ld:'bol',type:'mc',q:'Waar is het veld van een gelijkmatig geladen massieve bol het sterkst?',opts:['op het oppervlak van de bol','in het midden van de bol','halverwege het midden en de rand','ver buiten de bol'],a:0,uitleg:'Binnen groeit E met r, buiten daalt E met 1/r². De top ligt dus op de rand.'},
 {id:'wg13',rtti:'T1',ld:'lijn',type:'getal',q:'Een lange draad heeft een lading van 20 nC per meter. Hoe groot is het veld op 10 cm van de draad, in kN/C? Gebruik ε₀ = 8,854 × 10⁻¹² F/m.',a:3.6,tol:0.072,eenheid:'kN/C',fouten:[[3600,'Dat is in N/C.','omrekenen'],[36,'Bij een draad staat er r, niet r².','formule']],uitleg:'E = λ/(2π·ε₀·r) = 20 × 10⁻⁹/(2π × 8,854 × 10⁻¹² × 0,10) = 3,6 × 10³ N/C.'},
 {id:'wg14',rtti:'R',ld:'lijn',type:'mc',q:'Hoe verandert het veld van een oneindig groot, geladen vlak als je verder weg gaat?',opts:['Het blijft gelijk.','Het daalt met 1/r.','Het daalt met 1/r².','Het stijgt met r.'],a:0,uitleg:'E = σ/(2·ε₀). De afstand staat er niet in.'},
 {id:'wg15',rtti:'T2',ld:'lijn',type:'mc',q:'Twee grote evenwijdige platen hebben +σ en −σ per vierkante meter. Hoe groot is het veld ertussen?',opts:['σ/ε₀','σ/(2·ε₀)','nul','2·σ/ε₀'],a:0,uitleg:'Elke plaat geeft σ/(2·ε₀). Tussen de platen wijzen beide velden dezelfde kant op.'},
 {id:'wg16',rtti:'R',ld:'geleider',type:'mc',q:'Hoe groot is het elektrische veld in het metaal van een geladen geleider in rust?',opts:['nul','σ/ε₀','even groot als aan de buitenkant','dat hangt af van de lading'],a:0,uitleg:'Zou er een veld zijn, dan zouden de vrije elektronen bewegen.'},
 {id:'wg17',rtti:'T1',ld:'geleider',type:'mc',q:'Een holle geleider is neutraal. In de holte hangt een lading van +4 nC. Hoeveel lading zit er op de buitenkant van de geleider?',opts:['+4 nC','−4 nC','0 nC','+8 nC'],a:0,uitleg:'Op de binnenkant komt −4 nC. De geleider blijft neutraal, dus op de buitenkant zit +4 nC.'},
 {id:'wg18',rtti:'I',ld:'geleider',type:'mc',q:'Waarom zit je in een auto redelijk veilig voor bliksem?',opts:['De stroom loopt over de metalen buitenkant; binnenin blijft het veld klein.','De rubberen banden houden de bliksem tegen.','Metaal stoot de bliksem af.','Glas geleidt de stroom om je heen.'],a:0,uitleg:'De carrosserie werkt als een kooi van Faraday.'},
 ]
});
})();
