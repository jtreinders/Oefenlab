/* Vragenbank: Warmtepomp en koelkast (techniek)
   Eigen vragen bij het lab Warmtepomp en koelkast (techniek/warmtepomplab/): de kringloop van het
   koudemiddel, de energiebalans Q_warm = W + Q_koud, de COP, kelvin en de hoogste COP,
   energie en kosten. Velden: zie banken/LEESMIJ.txt. */
(function(){
const LAB=['../techniek/warmtepomplab/#uitleg','Oefen dit in het lab Warmtepomp en koelkast'];

TOETSLAB.add({
 id:'warmtepomp', vak:'techniek', titel:'Warmtepomp en koelkast', jaren:[3,4], niveaus:['vmbo-gt','havo'],
 omschrijving:'De kringloop van het koudemiddel in een warmtepomp, koelkast en airco: verdampen en condenseren, energiebalans, COP, kelvin en kosten.',
 foutsoorten:{
  kelvin:{t:'Je rekent met graden Celsius in plaats van kelvin',tip:'In COP_max = T_w : (T_w − T_k) moeten de temperaturen in kelvin: tel 273 op bij de graden Celsius.'},
  verdampen:{t:'Je haalt verdampen en condenseren door elkaar',tip:'Verdampen kost warmte: dat gebeurt aan de koude kant. Condenseren levert warmte: dat gebeurt aan de warme kant.'},
 },
 leerdoelen:[
  {id:'onderdelen',t:'Je kunt de vier onderdelen van de kringloop herkennen en zeggen wat ze doen.',lab:LAB},
  {id:'kringloop',t:'Je kunt beschrijven wat er met het koudemiddel gebeurt: druk, temperatuur, verdampen en condenseren.',lab:LAB},
  {id:'balans',t:'Je kunt rekenen met de energiebalans Q_warm = W + Q_koud.',lab:LAB},
  {id:'cop',t:'Je kunt de COP voor verwarmen en voor koelen berekenen.',lab:LAB},
  {id:'kelvin',t:'Je kunt de hoogst haalbare COP berekenen met temperaturen in kelvin.',lab:LAB},
  {id:'kosten',t:'Je kunt rekenen met kWh, de COP en de prijs van stroom.',lab:LAB},
  {id:'begrip',t:'Je kunt uitleggen waarom een warmtepomp meer warmte levert dan hij aan stroom gebruikt.',lab:LAB},
 ],
 vragen:[
 /* ---------- onderdelen ---------- */
 {id:'wp01',rtti:'R',ld:'onderdelen',type:'koppel',q:'Koppel elk onderdeel aan wat er gebeurt.',paren:[['verdamper','het koudemiddel verdampt en neemt warmte op van de koude kant'],['compressor','de damp wordt samengeperst: druk en temperatuur stijgen'],['condensor','de damp condenseert en geeft warmte af aan de warme kant'],['expansieventiel','de druk valt weg en het koudemiddel wordt heel koud']],p:2,uitleg:'Verdamper → compressor → condensor → expansieventiel, en weer rond.'},
 {id:'wp02',rtti:'R',ld:'onderdelen',type:'mc',q:'Welk onderdeel van een warmtepomp gebruikt elektrische energie?',opts:['de compressor','de verdamper','de condensor','het expansieventiel'],a:0,uitleg:'De compressor perst de damp samen. Daarvoor is arbeid nodig.'},
 {id:'wp03',rtti:'T1',ld:'onderdelen',type:'mc',q:'Waar zit de verdamper van een koelkast?',opts:['binnen in de koelkast','achter op de koelkast, in de keuken','in de vriezer van de buren','in de compressor'],a:0,ftag:{1:'verdampen'},uitleg:'De verdamper haalt warmte uit de koelkast. De condensor achterop geeft die warmte af aan de keuken.'},

 /* ---------- kringloop ---------- */
 {id:'wp04',rtti:'R',ld:'kringloop',type:'mc',q:'Wat doet de compressor met de druk en de temperatuur van de damp?',opts:['Beide worden hoger.','Beide worden lager.','De druk wordt hoger, de temperatuur lager.','Er verandert niets.'],a:0,uitleg:'Samenpersen maakt de druk hoog. Daardoor wordt de damp ook heet.'},
 {id:'wp05',rtti:'T1',ld:'kringloop',type:'jo',q:'Juist of onjuist? Het gaat over het koudemiddel.',rij:[['Verdampen kost warmte.',true],['In de condensor neemt het koudemiddel warmte op.',false],['Na het expansieventiel is de druk laag.',true]],p:2,ftag:'verdampen',uitleg:'Verdampen kost warmte (koude kant). Condenseren levert warmte (warme kant). Het expansieventiel maakt de druk laag.'},
 {id:'wp06',rtti:'T2',ld:'kringloop',type:'mc',q:'Waarom kan een warmtepomp warmte uit buitenlucht van 0 °C halen?',opts:['Na het expansieventiel is het koudemiddel nog kouder dan de buitenlucht, dus stroomt er warmte naar het koudemiddel.','Buitenlucht van 0 °C bevat geen warmte.','De compressor verwarmt eerst de buitenlucht.','Het koudemiddel is bij 0 °C altijd vloeibaar.'],a:0,uitleg:'Warmte stroomt vanzelf van warm naar koud. Het koudemiddel wordt kouder gemaakt dan de buitenlucht.'},

 /* ---------- balans ---------- */
 {id:'wp07',rtti:'R',ld:'balans',type:'getal',q:'Een warmtepomp haalt 6 kJ warmte uit de buitenlucht en de compressor gebruikt 2 kJ. Hoeveel warmte krijgt het huis, in kJ?',a:8,tol:0.01,eenheid:'kJ',uitleg:'Q_warm = W + Q_koud = 2 + 6 = 8 kJ.'},
 {id:'wp08',rtti:'T1',ld:'balans',type:'getal',q:'Een koelkast geeft 450 J warmte af aan de keuken. De compressor gebruikt 150 J. Hoeveel warmte haalt hij uit de koelkast, in J?',a:300,tol:1,eenheid:'J',uitleg:'Q_koud = Q_warm − W = 450 − 150 = 300 J.'},
 {id:'wp09',rtti:'T1',ld:'balans',type:'getal',q:'Een warmtepomp levert 10 kW warmte aan het huis en haalt 7,5 kW uit de buitenlucht. Hoeveel vermogen gebruikt de compressor, in kW?',a:2.5,tol:0.01,eenheid:'kW',uitleg:'W = Q_warm − Q_koud = 10 − 7,5 = 2,5 kW.'},

 /* ---------- cop ---------- */
 {id:'wp10',rtti:'R',ld:'cop',type:'getal',q:'Een warmtepomp levert 8 kJ warmte voor elke 2 kJ elektrische energie. Bereken de COP voor verwarmen.',a:4,tol:0.01,fouten:[[0.25,'Andersom: COP = Q_warm : W.']],uitleg:'COP = Q_warm : W = 8 : 2 = 4.'},
 {id:'wp11',rtti:'T1',ld:'cop',type:'getal',q:'Een warmtepomp heeft voor verwarmen een COP van 4. Wat is de COP als je dit toestel gebruikt om te koelen? Neem dezelfde temperaturen.',a:3,tol:0.01,fouten:[[5,'Het is min 1: COP_koud = COP_warm − 1.']],uitleg:'Q_warm = W + Q_koud. Deel door W: COP_warm = COP_koud + 1. Dus COP_koud = 3.'},
 {id:'wp12',rtti:'T1',ld:'cop',type:'getal',q:'Een airco haalt 3,6 kW warmte uit de kamer en de compressor gebruikt 1,2 kW. Bereken de COP voor koelen.',a:3,tol:0.01,uitleg:'COP_koud = Q_koud : W = 3,6 : 1,2 = 3.'},

 /* ---------- kelvin ---------- */
 {id:'wp13',rtti:'R',ld:'kelvin',type:'getal',q:'Reken 35 °C om naar kelvin.',a:308,tol:0.5,eenheid:'K',uitleg:'T = 35 + 273 = 308 K.'},
 {id:'wp14',rtti:'T1',ld:'kelvin',type:'getal',q:'Een warmtepomp werkt tussen buitenlucht van 0 °C en vloerverwarming van 35 °C. Bereken de hoogst haalbare COP met COP_max = T_w : (T_w − T_k). Rond af op één decimaal.',a:8.8,tol:0.1,ftag:'kelvin',fouten:[[1,'Je rekende met graden Celsius: 35 : 35. Reken eerst om naar kelvin.']],uitleg:'T_w = 308 K, T_k = 273 K. COP_max = 308 : 35 ≈ 8,8.'},
 {id:'wp15',rtti:'T2',ld:'kelvin',type:'mc',q:'Een warmtepomp moet water van 55 °C maken in plaats van 35 °C. Wat gebeurt er met de COP?',opts:['De COP wordt lager, want het temperatuurverschil wordt groter.','De COP wordt hoger, want het water wordt warmer.','De COP blijft gelijk.','De COP wordt negatief.'],a:0,ftag:{1:'kelvin'},uitleg:'Hoe kleiner het temperatuurverschil, hoe hoger de COP. Daarom past een warmtepomp goed bij vloerverwarming.'},

 /* ---------- kosten ---------- */
 {id:'wp16',rtti:'R',ld:'kosten',type:'getal',q:'Een warmtepomp met een COP van 4 gebruikt op een dag 10 kWh stroom. Hoeveel warmte krijgt het huis, in kWh?',a:40,tol:0.1,eenheid:'kWh',uitleg:'Warmte = COP × elektrische energie = 4 × 10 = 40 kWh.'},
 {id:'wp17',rtti:'T1',ld:'kosten',type:'getal',q:'Een huis heeft per jaar 12 000 kWh warmte nodig. De warmtepomp heeft een COP van 4. Stroom kost € 0,30 per kWh. Wat kost de stroom per jaar, in euro?',a:900,tol:1,eenheid:'€',fouten:[[3600,'Dat zijn de kosten met een elektrisch kacheltje (COP 1). Deel eerst door de COP.']],uitleg:'Stroom = 12 000 : 4 = 3000 kWh. Kosten = 3000 × 0,30 = € 900.'},
 {id:'wp18',rtti:'T1',ld:'kosten',type:'getal',q:'Je wilt 20 kWh warmte. Met een elektrisch kacheltje (COP 1) of met een warmtepomp met COP 5. Hoeveel kWh stroom bespaar je met de warmtepomp?',a:16,tol:0.1,eenheid:'kWh',uitleg:'Kacheltje: 20 kWh stroom. Warmtepomp: 20 : 5 = 4 kWh. Je bespaart 16 kWh.'},

 /* ---------- begrip ---------- */
 {id:'wp19',rtti:'T2',ld:'begrip',type:'mc',q:'Een warmtepomp levert 4 kWh warmte met 1 kWh stroom. Is dat in strijd met de wet van behoud van energie?',opts:['Nee: 3 kWh komt uit de buitenlucht, de stroom pompt die warmte alleen naar binnen.','Ja: er ontstaat energie uit het niets.','Nee: de compressor maakt van 1 kWh stroom 4 kWh warmte.','Ja, maar alleen in de winter.'],a:0,uitleg:'Q_warm = W + Q_koud. De pomp verplaatst warmte, hij maakt die niet.'},
 {id:'wp20',rtti:'I',ld:'begrip',type:'mc',q:'Je zet in een warme keuken de deur van de koelkast open om de keuken af te koelen. Wat gebeurt er met de temperatuur in de keuken?',opts:['Die stijgt een beetje, want de koelkast geeft meer warmte af dan hij opneemt.','Die daalt, want er komt koude lucht uit de koelkast.','Die blijft precies gelijk.','Die daalt, totdat de koelkast uitvalt.'],a:0,uitleg:'De warmte gaat in een kringetje: uit de keuken in de koelkast en via de condensor terug. De compressorenergie komt er nog bij.'},
 {id:'wp21',rtti:'T1',ld:'begrip',type:'jo',q:'Juist of onjuist?',rij:[['Een airco is een warmtepomp die warmte van binnen naar buiten pompt.',true],['Warmte stroomt vanzelf van koud naar warm.',false],['Een warmtepomp werkt beter bij een klein temperatuurverschil.',true]],p:2,uitleg:'Van koud naar warm gaat alleen met arbeid van de compressor. Een klein temperatuurverschil geeft een hoge COP.'},
 {id:'bij1',rtti:"T1",ld:"onderdelen",type:"mc",q:"Waar geeft een warmtepomp die een huis verwarmt zijn warmte af?",opts:["in de condensor", "in de verdamper", "in het expansieventiel", "in de ventilator buiten"],a:0,uitleg:"De damp condenseert en geeft warmte aan het water van de verwarming."},
 {id:'bij2',rtti:"T2",ld:"onderdelen",type:"mc",q:"Aan de achterkant van een koelkast zit een zwart rooster dat warm wordt. Wat is dat?",opts:["de condensor", "de verdamper", "het expansieventiel", "de thermostaat"],a:0,uitleg:"Hier verdwijnt de warmte uit de koelkast, plus de energie van de compressor."},
 {id:'bij3',rtti:"T1",ld:"kringloop",type:"mc",q:"Wat is de goede volgorde voor het koudemiddel?",opts:["verdamper, compressor, condensor, expansieventiel", "verdamper, condensor, compressor, expansieventiel", "compressor, verdamper, condensor, expansieventiel", "condensor, compressor, expansieventiel, verdamper"],a:0,uitleg:"Na het expansieventiel begint de kringloop opnieuw in de verdamper."},
 {id:'bij4',rtti:"T2",ld:"kringloop",type:"mc",q:"Waarom gebruikt men geen water als koudemiddel in een gewone warmtepomp?",opts:["Water verdampt bij lage temperatuur alleen bij een extreem lage druk.", "Water kan geen warmte opnemen.", "Water kan niet condenseren.", "Water is te duur."],a:0,uitleg:"Een goed koudemiddel kookt bij gewone druk al ver onder 0 °C."},
 {id:'bij5',rtti:"T2",ld:"balans",type:"getal",q:"Een warmtepomp haalt in een uur 9 kWh uit de bodem en levert 12 kWh aan het huis. Hoeveel elektrische energie gebruikte de compressor?",reken:true,a:3,tol:0.03,eenheid:"kWh",uitleg:"12 − 9 = 3 kWh."},
 {id:'bij6',rtti:"T1",ld:"balans",type:"mc",q:"Welke vergelijking klopt voor een warmtepomp?",opts:["warmte aan het huis = warmte van buiten + elektrische energie", "warmte aan het huis = warmte van buiten − elektrische energie", "warmte van buiten = elektrische energie", "elektrische energie = warmte aan het huis + warmte van buiten"],a:0,uitleg:"Energie gaat niet verloren en ontstaat niet."},
 {id:'bij7',rtti:"T1",ld:"cop",type:"getal",q:"Een warmtepomp met een COP van 3,5 gebruikt 2 kW. Hoeveel kW warmte levert hij?",reken:true,a:7,tol:0.07,eenheid:"kW",uitleg:"3,5 × 2 = 7 kW."},
 {id:'bij8',rtti:"T2",ld:"cop",type:"mc",q:"Warmtepomp A heeft een COP van 5 en B een COP van 3. Ze leveren evenveel warmte. Wat klopt?",opts:["A gebruikt minder stroom.", "B gebruikt minder stroom.", "Ze gebruiken evenveel stroom.", "A haalt minder warmte uit de lucht."],a:0,uitleg:"Stroom = warmte / COP. A haalt juist meer warmte van buiten."},
 {id:'bij9',rtti:"T1",ld:"kelvin",type:"getal",q:"Een verdamper heeft een temperatuur van 268 K. Hoeveel graden Celsius is dat?",reken:true,a:-5,tol:0.05,eenheid:"°C",uitleg:"268 − 273 = −5 °C."},
 {id:'bij10',rtti:"T2",ld:"kelvin",type:"getal",q:"Een warmtepomp werkt tussen 280 K en 320 K. Bereken de hoogst mogelijke COP voor verwarmen.",reken:true,a:8,tol:0.08,eenheid:"",uitleg:"COP = T warm / (T warm − T koud) = 320 / 40 = 8."},
 {id:'bij11',rtti:"T1",ld:"kosten",type:"getal",q:"Een warmtepomp gebruikt 2500 kWh stroom per jaar. Stroom kost € 0,30 per kWh. Hoeveel euro kost dat per jaar?",reken:true,a:750,tol:7.5,eenheid:"euro",uitleg:"2500 × 0,30 = € 750."},
 {id:'bij12',rtti:"T2",ld:"kosten",type:"getal",q:"Een warmtepomp kost € 6000 meer dan een cv-ketel en bespaart € 500 per jaar. Na hoeveel jaar is het verschil terugverdiend?",reken:true,a:12,tol:0.12,eenheid:"jaar",uitleg:"6000 / 500 = 12 jaar."},
 {id:'bij13',rtti:"T1",ld:"begrip",type:"mc",q:"Waarom is een vloerverwarming gunstig voor een warmtepomp?",opts:["Het water hoeft maar ongeveer 35 °C te zijn.", "De vloer maakt zelf warmte.", "Het water moet dan 80 °C zijn.", "De vloer koelt de compressor."],a:0,uitleg:"Het temperatuurverschil blijft klein en de COP hoog."},
 {id:'bij14',rtti:"T2",ld:"begrip",type:"mc",q:"Iemand zegt: \"Buiten is het −5 °C, dus er zit geen warmte in de lucht.\" Wat klopt?",opts:["Lucht van −5 °C bevat nog veel warmte-energie, want het absolute nulpunt ligt bij −273 °C.", "De uitspraak klopt helemaal.", "Er zit alleen warmte in lucht boven 0 °C.", "De warmtepomp maakt dan alle warmte uit stroom."],a:0,uitleg:"Het koudemiddel in de verdamper is nog kouder dan de lucht, dus er stroomt warmte naartoe."}
 ]
});
})();
