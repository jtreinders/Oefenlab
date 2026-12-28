/* Vragenbank: Trillingen (natuurkunde, havo en vwo bovenbouw)
   Eigen vragen bij het lab Trillingen (natuurkunde/trillingen/).
   Velden: zie banken/LEESMIJ.txt. */
(function(){
const L=['../natuurkunde/trillingen/index.html?tab=uitleg','Oefen dit bij Trillingen'], V=['vwo'];
TOETSLAB.add({
 id:'trillingen', vak:'natuurkunde', titel:'Trillingen', jaren:[4,5], niveaus:['havo','vwo'],
 omschrijving:'Amplitude, trillingstijd en frequentie, massa aan een veer, kracht en snelheid, demping en resonantie. Voor vwo ook de slinger, fase en energie.',
 leerdoelen:[
  {id:'aflezen',t:'Je kunt amplitude, trillingstijd en frequentie bepalen, ook uit een (u,t)-diagram.',lab:L},
  {id:'kracht',t:'Je kunt uitleggen hoe kracht en snelheid veranderen tijdens een trilling.',lab:L},
  {id:'veer',t:'Je kunt rekenen met de trillingstijd van een massa aan een veer.',lab:L},
  {id:'resonantie',t:'Je kunt demping, eigenfrequentie en resonantie uitleggen en ermee rekenen.',lab:L},
  {id:'slinger',t:'Je kunt rekenen met de trillingstijd van een slinger.',lab:L},
  {id:'fase',t:'Je kunt rekenen met fase en faseverschil en met u = A·sin(2π·t/T).',lab:L},
  {id:'energie',t:'Je kunt rekenen met de grootste snelheid en de energie van een trilling.',lab:L},
 ],
 vragen:[
 {id:'tr01',rtti:'R',ld:'aflezen',type:'mc',q:'Wat is de amplitude van een trilling?',opts:['de grootste afstand tot de evenwichtsstand','de afstand tussen de hoogste en de laagste stand','de tijd van één trilling','het aantal trillingen per seconde'],a:0,ftag:{1:'begrip',2:'verwisseling',3:'verwisseling'},uitleg:'Je meet vanaf het midden. Van hoog naar laag is twee keer de amplitude.'},
 {id:'tr02',rtti:'T1',ld:'aflezen',type:'getal',q:'Een massa maakt 20 trillingen in 16 s. Bereken de frequentie.',a:1.25,tol:0.01,eenheid:'Hz',fouten:[[0.8,'Dat is de trillingstijd in seconde.']],uitleg:'T = 16/20 = 0,80 s. f = 1/T = 1,25 Hz.'},
 {id:'tr03',rtti:'T1',ld:'aflezen',type:'getal',q:'In een (u,t)-diagram zit er 0,30 s tussen een top en het eerstvolgende dal. Bereken de trillingstijd.',a:0.6,tol:0.005,eenheid:'s',fouten:[[0.3,'Van top naar dal is een halve trilling.']],uitleg:'Van top naar dal is een halve trilling: T = 2 × 0,30 = 0,60 s.'},
 {id:'tr04',rtti:'I',ld:'aflezen',type:'mc',q:'Je wilt de trillingstijd uit een diagram zo nauwkeurig mogelijk bepalen. Wat doe je?',opts:['Zoveel mogelijk hele trillingen opmeten en delen door het aantal.','Eén trilling heel precies opmeten.','De tijd van de eerste top aflezen.','Een halve trilling opmeten en verdubbelen.'],a:0,uitleg:'Je afleesfout wordt dan verdeeld over veel trillingen.'},
 {id:'tr05',rtti:'R',ld:'kracht',type:'mc',q:'Een massa trilt aan een veer. Waar is de snelheid het grootst?',opts:['in de evenwichtsstand','in de hoogste stand','in de laagste stand','overal even groot'],a:0,uitleg:'Tot het midden versnelt de massa. Daarna remt hij af.'},
 {id:'tr06',rtti:'T1',ld:'kracht',type:'mc',q:'Een massa trilt op en neer. Hij is boven de evenwichtsstand en beweegt omhoog. Welke kant wijst de resulterende kracht op?',opts:['omlaag','omhoog','er is geen resulterende kracht'],a:0,ftag:{1:'redenering',2:'begrip'},uitleg:'De resulterende kracht wijst altijd naar de evenwichtsstand. De massa remt hier dus af.'},
 {id:'tr07',rtti:'T2',ld:'kracht',type:'jo',q:'Een massa trilt aan een veer. Juist of onjuist?',rij:[['In de evenwichtsstand is de resulterende kracht nul.',true],['In de hoogste stand is de snelheid nul.',true],['In de laagste stand is de resulterende kracht nul.',false],['In de evenwichtsstand staat de massa even stil.',false]],uitleg:'Kracht en snelheid zijn nooit tegelijk maximaal: op de keerpunten is de kracht het grootst en de snelheid nul.'},
 {id:'tr08',rtti:'T1',ld:'veer',type:'getal',q:'Aan een veer met C = 25 N/m hangt een massa van 0,40 kg. Bereken de trillingstijd.',a:0.795,tol:0.01,eenheid:'s',fouten:[[4.97,'Je hebt C door m gedeeld in plaats van m door C.','invullen']],uitleg:'T = 2π·√(0,40/25) = 0,79 s.'},
 {id:'tr09',rtti:'T2',ld:'veer',type:'getal',q:'Een massa van 0,20 kg trilt aan een veer met een trillingstijd van 0,50 s. Bereken de veerconstante.',a:31.6,tol:0.5,eenheid:'N/m',uitleg:'C = 4π²·m/T² = 39,5 × 0,20/0,25 = 32 N/m.'},
 {id:'tr10',rtti:'T1',ld:'veer',type:'mc',q:'Je maakt de massa aan een veer vier keer zo groot. Wat gebeurt er met de trillingstijd?',opts:['Die wordt twee keer zo groot.','Die wordt vier keer zo groot.','Die wordt twee keer zo klein.','Die verandert niet.'],a:0,uitleg:'T hangt af van √m, en √4 = 2.'},
 {id:'tr11',rtti:'I',ld:'veer',type:'mc',q:'Je trekt een massa aan een veer twee keer zo ver uit. De trillingstijd blijft gelijk. Hoe kan dat?',opts:['De kracht is ook groter, dus de massa gaat sneller.','De massa wordt lichter.','De weg blijft even lang.','De veer wordt slapper.'],a:0,uitleg:'De weg is twee keer zo lang, maar de snelheid is ook overal twee keer zo groot.'},
 {id:'tr12',rtti:'R',ld:'resonantie',type:'mc',q:'Wanneer treedt resonantie op?',opts:['als de aandrijving de eigenfrequentie heeft','als de demping heel groot is','als de aandrijving zo snel mogelijk gaat','als de massa stilstaat'],a:0,uitleg:'Elk duwtje komt dan op het goede moment. De amplitude wordt groot.'},
 {id:'tr13',rtti:'T2',ld:'resonantie',type:'getal',q:'Een auto rijdt over ribbels die 8,0 m uit elkaar liggen. De eigenfrequentie van de auto op zijn veren is 1,5 Hz. Bij welke snelheid schudt de auto het hardst?',a:12,tol:0.1,eenheid:'m/s',fouten:[[5.33,'Je hebt gedeeld. De auto legt in 1/1,5 s een afstand van 8,0 m af.','formule']],uitleg:'De tijd tussen twee ribbels is 1/1,5 = 0,67 s. v = 8,0/0,67 = 12 m/s.'},
 {id:'tr14',rtti:'T1',ld:'resonantie',type:'mc',q:'Een trilling is gedempt. Wat zie je in het (u,t)-diagram?',opts:['De toppen worden lager en T blijft vrijwel gelijk.','De toppen worden lager en T wordt veel groter.','De toppen blijven even hoog en T wordt kleiner.','Er verandert niets.'],a:0,uitleg:'Door wrijving verdwijnt energie als warmte. De amplitude daalt, de trillingstijd blijft vrijwel gelijk.'},
 {id:'tr15',rtti:'T2',ld:'resonantie',type:'mc',q:'Een centrifuge begint te draaien en schudt even hevig. Op volle toeren schudt hij veel minder. Waarom?',opts:['Bij een lager toerental passeert hij zijn eigenfrequentie.','Op volle toeren staat de trommel stil.','Op volle toeren is de eigenfrequentie nul.','Door de warmte wordt de was lichter.'],a:0,uitleg:'Tijdens het versnellen is de frequentie even gelijk aan de eigenfrequentie: resonantie.'},
 {id:'tr16',rtti:'T1',ld:'slinger',niv:V,type:'getal',q:'Een slinger is 0,75 m lang. g = 9,81 m/s². Bereken de trillingstijd.',a:1.737,tol:0.02,eenheid:'s',uitleg:'T = 2π·√(0,75/9,81) = 1,7 s.'},
 {id:'tr17',rtti:'T2',ld:'slinger',niv:V,type:'getal',q:'Een slinger moet een trillingstijd van 2,0 s krijgen. g = 9,81 m/s². Bereken de lengte.',a:0.994,tol:0.01,eenheid:'m',uitleg:'ℓ = g·T²/(4π²) = 9,81 × 4,0/39,5 = 0,99 m.'},
 {id:'tr18',rtti:'T1',ld:'slinger',niv:V,type:'mm',q:'Waarvan hangt de trillingstijd van een slinger met een kleine uitwijking af?',opts:['de lengte','de valversnelling','de massa','de amplitude'],a:[0,1],uitleg:'In T = 2π·√(ℓ/g) staan alleen ℓ en g.'},
 {id:'tr19',rtti:'T1',ld:'fase',niv:V,type:'getal',q:'Een trilling met T = 0,80 s begint op t = 0 s in de evenwichtsstand. Bereken de gereduceerde fase op t = 3,0 s.',a:0.75,tol:0.01,eenheid:'',fouten:[[3.75,'Dat is de fase. Laat de hele trillingen weg.']],uitleg:'φ = 3,0/0,80 = 3,75. Zonder de hele trillingen: 0,75.'},
 {id:'tr20',rtti:'T2',ld:'fase',niv:V,type:'getal',q:'Een massa gaat op t = 0 s door de evenwichtsstand omhoog. A = 6,0 cm en T = 1,2 s. Bereken de uitwijking op t = 0,10 s.',a:3,tol:0.04,eenheid:'cm',fouten:[[0.0548,'Je rekenmachine staat op graden. Zet hem op radialen.','rekenen']],uitleg:'u = 6,0·sin(2π·0,10/1,2) = 6,0·sin(0,524) = 3,0 cm.'},
 {id:'tr21',rtti:'R',ld:'fase',niv:V,type:'mc',q:'Twee trillingen hebben een faseverschil van 0,5. Hoe bewegen ze?',opts:['in tegenfase: de een omhoog als de ander omlaag gaat','in fase: precies gelijk','met een verschillende trillingstijd','met een halve amplitude'],a:0,uitleg:'Ze lopen een halve trilling uit elkaar.'},
 {id:'tr22',rtti:'T1',ld:'energie',niv:V,type:'getal',q:'Een massa trilt met A = 0,050 m en T = 0,40 s. Bereken de grootste snelheid.',a:0.785,tol:0.01,eenheid:'m/s',uitleg:'v<sub>max</sub> = 2π·A/T = 2π·0,050/0,40 = 0,79 m/s.'},
 {id:'tr23',rtti:'T2',ld:'energie',niv:V,type:'getal',q:'Een veer met C = 40 N/m trilt met een amplitude van 5,0 cm. Bereken de trillingsenergie in mJ.',a:50,tol:0.6,eenheid:'mJ',fouten:[[500000,'Reken cm eerst om naar m.','omrekenen']],uitleg:'E = ½·C·A² = ½·40·0,050² = 0,050 J = 50 mJ.'},
 {id:'tr24',rtti:'I',ld:'energie',niv:V,type:'mc',q:'De amplitude van een trilling halveert door wrijving. Hoeveel van de trillingsenergie is er nog over?',opts:['een kwart','de helft','een achtste','alles'],a:0,uitleg:'E = ½·C·A². Een half zo grote A geeft (½)² = ¼ van de energie.'},
 ]
});
})();
