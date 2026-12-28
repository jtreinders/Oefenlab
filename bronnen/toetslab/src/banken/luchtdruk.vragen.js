/* Vragenbank: Luchtdruk (natuurkunde, vmbo en klas 3 havo/vwo)
   Eigen vragen bij het lab Luchtdruk (natuurkunde/luchtdruk/).
   Velden: zie banken/LEESMIJ.txt. */
(function(){
const L=['../natuurkunde/luchtdruk/index.html?tab=uitleg','Oefen dit bij Luchtdruk'], H=['havo'];
TOETSLAB.add({
 id:'luchtdruk', vak:'natuurkunde', titel:'Luchtdruk', jaren:[2,3], niveaus:['vmbo-kgt','vmbo-gt','havo'], niveauNamen:{'havo':'havo/vwo'},
 omschrijving:'Waar luchtdruk vandaan komt, de barometer, eenheden, overdruk en onderdruk, de kracht op een zuignap en hoge en lage druk bij het weer. Voor havo/vwo ook p = ρ · g · h.',
 leerdoelen:[
  {id:'overal',t:'Je kunt uitleggen waardoor luchtdruk ontstaat en waarom je er weinig van merkt.',lab:L},
  {id:'hoogte',t:'Je kunt uitleggen hoe de luchtdruk verandert als je hoger komt.',lab:L},
  {id:'barometer',t:'Je kunt uitleggen hoe een barometer werkt en hem aflezen.',lab:L},
  {id:'eenheid',t:'Je kunt luchtdruk omrekenen tussen hPa, Pa, bar en N/cm².',lab:L},
  {id:'over',t:'Je kunt overdruk en onderdruk herkennen en berekenen.',lab:L},
  {id:'kracht',t:'Je kunt de kracht berekenen die een drukverschil geeft.',lab:L},
  {id:'weer',t:'Je kunt uitleggen welk weer bij hoge en lage luchtdruk past.',lab:L},
  {id:'vloeistof',t:'Je kunt rekenen met p = ρ · g · h bij een barometer.',lab:L},
 ],
 vragen:[
 {id:'lu01',rtti:'R',ld:'overal',type:'mc',q:'Waardoor ontstaat luchtdruk?',opts:['Luchtdeeltjes botsen tegen alles aan.','Luchtdeeltjes plakken aan elkaar.','De zon duwt de lucht omlaag.','De aarde draait rond.'],a:0,uitleg:'Heel veel kleine botsingen samen geven een druk.'},
 {id:'lu02',rtti:'T1',ld:'overal',type:'mc',q:'Uit een dun blikje wordt de lucht gepompt. Het blikje klapt in elkaar. Hoe komt dat?',opts:['De buitenlucht drukt het in elkaar.','Het vacuüm trekt de wanden naar binnen.','Het metaal krimpt door de kou.','De lucht binnen wordt zwaarder.'],a:0,uitleg:'Binnen duwt er bijna niets meer terug. Een vacuüm trekt niet.'},
 {id:'lu03',rtti:'T2',ld:'overal',type:'jo',q:'Je drinkt met een rietje. Juist of onjuist?',rij:[['In je mond maak je de druk lager.',true],['De lucht drukt op het drinken in het glas.',true],['Jouw mond trekt het drinken omhoog.',false],['Op de maan, zonder lucht, zou een rietje ook werken.',false]],uitleg:'De buitenlucht duwt het drinken omhoog. Zonder lucht gebeurt er niets.'},
 {id:'lu04',rtti:'R',ld:'hoogte',type:'mc',q:'Je loopt een hoge berg op. Wat gebeurt er met de luchtdruk?',opts:['Die wordt lager.','Die wordt hoger.','Die blijft gelijk.','Die wordt nul.'],a:0,uitleg:'Er zit dan minder lucht boven je.'},
 {id:'lu05',rtti:'T1',ld:'hoogte',type:'mc',q:'Je neemt een dichte zak chips mee van zee naar een skidorp op 2000 m. Hoe ziet de zak er daar uit?',opts:['boller','platter','precies hetzelfde','leeg'],a:0,uitleg:'De luchtdruk buiten de zak is lager. De lucht in de zak zet uit.'},
 {id:'lu06',rtti:'T2',ld:'hoogte',type:'mc',q:'Op een hoge berg kookt water bij 85 °C. Een ei koken duurt daar langer. Hoe komt dat?',opts:['Door de lagere luchtdruk kookt het water bij een lagere temperatuur.','Door de lagere luchtdruk wordt het vuur kouder.','Door de hogere luchtdruk blijft het water rustig.','Door de kou bevriest een deel van het water.'],a:0,uitleg:'Heter dan het kookpunt wordt het water niet. Het ei zit dus in minder heet water.'},
 {id:'lu07',rtti:'R',ld:'barometer',type:'mc',q:'Wat meet je met een barometer?',opts:['de luchtdruk','de luchtvochtigheid','de windsnelheid','de temperatuur'],a:0,uitleg:'Barometer betekent drukmeter.'},
 {id:'lu08',rtti:'T1',ld:'barometer',type:'mc',q:'De luchtdruk stijgt. Wat gebeurt er in een kwikbarometer?',opts:['Het kwik in de buis stijgt.','Het kwik in de buis daalt.','Het kwik loopt uit de bak.','Er komt lucht boven het kwik.'],a:0,uitleg:'De lucht drukt harder op het kwik in de bak en duwt het verder de buis in.'},
 {id:'lu09',rtti:'T2',ld:'barometer',type:'mc',q:'Boven het kwik in een barometer komt per ongeluk wat lucht. Wat wijst de barometer nu aan?',opts:['een te lage luchtdruk','een te hoge luchtdruk','precies de goede luchtdruk','altijd nul'],a:0,uitleg:'De lucht boven het kwik duwt het kwik omlaag. De kolom is dus te laag.'},
 {id:'lu10',rtti:'R',ld:'eenheid',type:'getal',q:'De luchtdruk is 1013 hPa. Hoeveel pascal is dat?',a:101300,tol:0,eenheid:'Pa',uitleg:'1 hPa = 100 Pa. 1013 · 100 = 101 300 Pa.'},
 {id:'lu11',rtti:'T1',ld:'eenheid',type:'getal',q:'De luchtdruk is 1000 hPa. 100 hPa is gelijk aan 1 N/cm². Hoeveel N/cm² is de luchtdruk?',a:10,tol:0,eenheid:'N/cm²',uitleg:'1000/100 = 10 N/cm².'},
 {id:'lu12',rtti:'T2',ld:'eenheid',type:'mc',q:'Welke druk is het grootst?',opts:['2 bar','1500 hPa','100 000 Pa','12 N/cm²'],a:0,uitleg:'In hPa: 2 bar = 2000, 100 000 Pa = 1000 en 12 N/cm² = 1200.'},
 {id:'lu13',rtti:'R',ld:'over',type:'mc',q:'Wanneer spreek je van onderdruk?',opts:['als de druk binnen lager is dan buiten','als de druk binnen hoger is dan buiten','als er helemaal geen druk is','als de druk onderaan het grootst is'],a:0,uitleg:'Je vergelijkt altijd met de druk van de buitenlucht.'},
 {id:'lu14',rtti:'T1',ld:'over',type:'getal',q:'In een fietsband is de druk 4500 hPa. Buiten is het 1000 hPa. Hoe groot is de overdruk?',a:3500,tol:0,eenheid:'hPa',uitleg:'4500 − 1000 = 3500 hPa.'},
 {id:'lu15',rtti:'T2',ld:'over',type:'jo',q:'Juist of onjuist?',rij:[['In een draaiende stofzuiger is onderdruk.',true],['In een opgeblazen ballon is overdruk.',true],['In een vacuüm pak koffie is overdruk.',false],['Prik je een gat in een voorwerp met onderdruk, dan stroomt er lucht naar binnen.',true]],uitleg:'Lucht stroomt altijd van de hoge naar de lage druk.'},
 {id:'lu16',rtti:'R',ld:'kracht',type:'mc',q:'Welke kracht houdt een zuignap tegen een raam?',opts:['de kracht van de buitenlucht','de zuigkracht van het vacuüm','de zwaartekracht','de magnetische kracht'],a:0,uitleg:'Onder het rubber is de druk lager. De buitenlucht drukt het rubber aan.'},
 {id:'lu17',rtti:'T1',ld:'kracht',type:'getal',q:'Het drukverschil bij een zuignap is 6 N/cm². De oppervlakte is 30 cm². Bereken de kracht.',a:180,tol:1,eenheid:'N',uitleg:'F = p · A = 6 · 30 = 180 N.'},
 {id:'lu18',rtti:'T2',ld:'kracht',type:'getal',q:'In een potje jam is de druk 700 hPa. Buiten is het 1000 hPa. Het deksel is 50 cm². 100 hPa = 1 N/cm². Met welke kracht drukt de lucht het deksel aan?',a:150,tol:1,eenheid:'N',uitleg:'Het drukverschil is 300 hPa = 3 N/cm². F = 3 · 50 = 150 N.'},
 {id:'lu19',rtti:'R',ld:'weer',type:'mc',q:'Wat verbindt een isobaar op een weerkaart?',opts:['plaatsen met dezelfde luchtdruk','plaatsen met dezelfde temperatuur','plaatsen met evenveel wind','plaatsen met evenveel regen'],a:0,uitleg:'Iso betekent gelijk en baar hoort bij druk.'},
 {id:'lu20',rtti:'T1',ld:'weer',type:'mc',q:'De barometer daalt in een paar uur van 1015 naar 995 hPa. Wat verwacht je?',opts:['meer kans op regen en wind','droog en rustig weer','dat het meteen gaat vriezen','niets, luchtdruk zegt niets over het weer'],a:0,uitleg:'Er komt een lagedrukgebied aan. Daar stijgt de lucht en ontstaan wolken.'},
 {id:'lu21',rtti:'T2',ld:'weer',type:'jo',q:'Lucht en weer. Juist of onjuist?',rij:[['In een lagedrukgebied stijgt de lucht.',true],['Stijgende lucht wordt warmer.',false],['Bij de grond waait de wind van hoge naar lage druk.',true],['Isobaren dicht bij elkaar betekent weinig wind.',false]],uitleg:'Stijgende lucht koelt af. Isobaren dicht bij elkaar horen bij harde wind.'},
 {id:'lu22',rtti:'R',niv:H,ld:'vloeistof',type:'mc',q:'Van welke grootheden hangt de druk onder een kolom vloeistof af?',opts:['dichtheid, hoogte en g','dichtheid, breedte en g','massa van de bak en hoogte','alleen de hoogte'],a:0,uitleg:'p = ρ · g · h. De breedte van de buis maakt niet uit.'},
 {id:'lu23',rtti:'T1',niv:H,ld:'vloeistof',type:'getal',q:'Bereken de druk onder een kolom water van 5,0 m. De dichtheid is 1000 kg/m³ en g = 9,81 m/s². Geef je antwoord in kPa.',a:49.05,tol:0.6,eenheid:'kPa',uitleg:'p = 1000 · 9,81 · 5,0 = 49 050 Pa. Dat is 49 kPa.'},
 {id:'lu24',rtti:'T2',niv:H,ld:'vloeistof',type:'getal',q:'De luchtdruk is 100 kPa. Hoe hoog komt olie met een dichtheid van 850 kg/m³ in een barometer? g = 9,81 m/s².',a:12,tol:0.2,eenheid:'m',uitleg:'h = p/(ρ · g) = 100 000/(850 · 9,81) = 12,0 m.'}
 ]
});
})();
