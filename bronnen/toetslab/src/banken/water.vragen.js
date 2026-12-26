/* Vragenbank: Water (natuurkunde/NaSk, onderbouw)
   Eigen vragen, gemaakt naar de leerdoelen van het hoofdstuk over water in NaSk leerjaar 1-2 (vmbo kader/TL):
   fasen van water, neerslag, de thermometer, faseovergangen, koken, smeltpunt en kookpunt.
   Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers in de teksten. */
(function(){
const LAB=(o,t='Oefen dit bij Water')=>[`../natuurkunde/waterlab/index.html?onderdeel=${o}&tab=uitleg`,t];

const SOEP='<p><b>Soep koken</b></p><p>Noor zet een pan water op het vuur. Na een paar minuten ziet ze kleine belletjes op de bodem en tegen de rand. Later ontstaan er grote bellen onderin, die verdwijnen voordat ze boven zijn. Nog later borrelt het water flink. Boven de pan ziet ze een wit wolkje.</p>';
const WINTER='<p><b>Een koude winternacht</b></p><p>Het vriest ’s nachts. ’s Ochtends zitten er witte ijskristallen op de takken en op de autoruit. Op de stoep ligt een laag sneeuw. Later op de dag schijnt de zon. Het blijft vriezen, maar de laag sneeuw wordt toch langzaam dunner.</p>';
const PUNTEN='<p><b>Smeltpunten en kookpunten</b></p><table class="tabel"><tr><th>stof</th><th>smeltpunt (°C)</th><th>kookpunt (°C)</th></tr><tr><td>water</td><td>0</td><td>100</td></tr><tr><td>alcohol</td><td>−114</td><td>78</td></tr><tr><td>kwik</td><td>−39</td><td>357</td></tr><tr><td>aceton</td><td>−95</td><td>56</td></tr><tr><td>kalium</td><td>63</td><td>759</td></tr></table>';

TOETSLAB.add({
 foutsoorten:{
  fase:{t:'Je haalt de fasen van water door elkaar',tip:'Waterdamp is een gas en onzichtbaar. Een wolkje, mist en dauw zijn kleine druppeltjes: vloeibaar. IJs, sneeuw, hagel en rijp zijn vast.'},
  overgang:{t:'Je haalt de namen van de faseovergangen door elkaar',tip:'Kijk van welke fase naar welke fase het gaat. Vast → vloeibaar: smelten. Vloeibaar → gas: verdampen. Gas → vloeibaar: condenseren. Gas → vast: rijpen. Vast → gas: vervluchtigen. Vloeibaar → vast: stollen.'},
 },
 id:'water', vak:'natuurkunde', titel:'Water', jaren:[1,2], niveaus:['vmbo-bk','vmbo-kgt'],
 omschrijving:'IJs, water en waterdamp, neerslag, de thermometer en zelf een schaal maken, faseovergangen, koken, smeltpunt en kookpunt.',
 leerdoelen:[
  {id:'fasen',t:'Je kunt de drie fasen van water noemen en herkennen in de praktijk.',lab:LAB('fasen')},
  {id:'kristal',t:'Je kunt uitleggen dat veel vaste stoffen een kristalstructuur hebben, en dat een sneeuwkristal zeshoekig is.',lab:LAB('fasen')},
  {id:'drijf',t:'PLUS: je kunt uitleggen waarom ijs op water drijft.',lab:LAB('fasen')},
  {id:'neerslag',t:'Je kunt soorten neerslag herkennen: regen, dauw, sneeuw, hagel, rijp en ijzel.',lab:LAB('neerslag')},
  {id:'thermo',t:'Je kunt de onderdelen van een vloeistofthermometer noemen en uitleggen hoe hij werkt.',lab:LAB('thermo')},
  {id:'soorten',t:'Je kunt soorten thermometers noemen. PLUS: je kunt uitleggen hoe een bimetaal werkt.',lab:LAB('thermo')},
  {id:'ijken',t:'Je kunt een schaalverdeling maken met smeltend ijs en kokend water, en een thermometer aflezen, ook onder 0 °C.',lab:LAB('schaal')},
  {id:'overgang',t:'Je kunt de zes faseovergangen noemen en herkennen, ook bij het weer. PLUS: vriesdrogen.',lab:LAB('overgang')},
  {id:'koken',t:'Je kunt beschrijven wat er gebeurt als water kookt.',lab:LAB('koken')},
  {id:'punten',t:'Je kunt uitleggen wat smeltpunt, kookpunt en vriespunt zijn, en dat het stofeigenschappen zijn.',lab:LAB('punten')},
  {id:'zout',t:'Je kunt uitleggen waarom zout of antivries het vriespunt van water lager maakt.',lab:LAB('punten')},
  {id:'diagram',t:'PLUS: je kunt een temperatuur-tijddiagram aflezen en de vlakke stukken verklaren.',lab:LAB('punten')},
 ],
 vragen:[
 /* ---------- fasen ---------- */
 {id:'f1',rtti:'R',ld:'fasen',type:'mc',q:'Hoe heten de drie fasen van water?',opts:['ijs, water en waterdamp','ijs, sneeuw en water','water, wolken en regen','koud, warm en heet'],a:0,uitleg:'Vast: ijs. Vloeibaar: water. Gas: waterdamp.'},
 {id:'f2',rtti:'T1',ld:'fasen',type:'jo',q:'Is het water hier vloeibaar?',rij:[['het witte wolkje boven een fluitketel',true],['de onzichtbare damp vlak boven kokend water',false],['mist boven het weiland',true],['een ijspegel',false]],p:2,ftag:'fase',uitleg:'Een wolkje en mist zijn kleine druppeltjes: vloeibaar. Damp is een gas, een ijspegel is vast.'},
 {id:'f3',rtti:'R',ld:'fasen',type:'mc',q:'Kun je waterdamp zien?',opts:['Nee, waterdamp is onzichtbaar.','Ja, het is wit.','Ja, het is blauw.','Alleen ’s winters.'],a:0,ftag:'fase',uitleg:'Waterdamp is onzichtbaar. Wat je wel ziet, zijn druppeltjes.'},
 {id:'k1',rtti:'R',ld:'kristal',type:'mc',q:'Welke vorm heeft een sneeuwkristal altijd?',opts:['zeshoekig','vierkant','driehoekig','rond'],a:0,uitleg:'De bouw van ijs is zeshoekig. Daarom zie je in sneeuwkristallen vaak zes armen of zes hoeken.'},
 {id:'k2',rtti:'R',ld:'kristal',type:'woord',q:'Veel vaste stoffen hebben een regelmatige opbouw. Hoe heet die?',a:['kristalstructuur','kristalrooster','kristal'],uitleg:'Een vaste, regelmatige opbouw heet een kristalstructuur.'},
 {id:'p1',rtti:'I',ld:'drijf',type:'mc',q:'PLUS. Waarom drijft ijs op water?',opts:['IJs heeft een kleinere dichtheid dan water.','IJs is kouder dan water.','In ijs zit altijd lucht.','IJs heeft een grotere dichtheid dan water.'],a:0,uitleg:'IJs heeft een open structuur. Dezelfde massa neemt meer ruimte in: de dichtheid is kleiner.'},
 {id:'p2',rtti:'T2',ld:'drijf',type:'mc',q:'PLUS. Een fles vol water vergeet je in de vriezer. De volgende dag is hij kapot. Hoe komt dat?',opts:['Het ijs neemt meer ruimte in dan het water.','IJs is zwaarder dan water.','De fles krimpt in de kou.','Er komt lucht bij.'],a:0,uitleg:'Water zet uit als het bevriest. Het ijs past niet meer in de fles.'},
 /* ---------- neerslag ---------- */
 {id:'n1',rtti:'R',ld:'neerslag',type:'koppel',q:'Koppel de beschrijving aan de soort neerslag.',paren:[['harde bolletjes ijs uit een buienwolk','hagel'],['druppeltjes op het gras in de ochtend','dauw'],['een glad laagje ijs als regen op bevroren grond valt','ijzel'],['ijskristallen op takken bij strenge kou','rijp']],extra:['regen'],p:2,uitleg:'Hagel valt uit een wolk, dauw en rijp ontstaan op de grond, ijzel is bevroren regen op een koude ondergrond.'},
 {id:'n2',rtti:'T1',ld:'neerslag',type:'jo',q:'Is deze neerslag vast?',rij:[['sneeuw',true],['regen',false],['hagel',true],['dauw',false],['ijzel',true]],p:2,ftag:'fase',uitleg:'Regen en dauw zijn vloeibaar. Sneeuw, hagel, rijp en ijzel zijn ijs.'},
 {id:'n3',groep:'wi',ctx:WINTER,rtti:'T2',ld:'neerslag',type:'mc',q:'Hoe heten de witte ijskristallen op de takken?',opts:['rijp','dauw','ijzel','hagel'],a:0,uitleg:'IJskristallen op takken door strenge kou: rijp.'},
 /* ---------- thermometer ---------- */
 {id:'t1',rtti:'R',ld:'thermo',type:'koppel',q:'Koppel het onderdeel aan de beschrijving.',paren:[['reservoir','de voorraad vloeistof onderin'],['stijgbuis','het smalle buisje waarin de vloeistof stijgt'],['schaalverdeling','streepjes met getallen']],p:2,uitleg:'Onderin het reservoir, daarboven de stijgbuis, ernaast de schaalverdeling.'},
 {id:'t2',rtti:'T1',ld:'thermo',type:'mc',q:'Je zet een thermometer in warm water. Wat doet de vloeistof?',opts:['Hij zet uit en stijgt in de buis.','Hij krimpt en daalt.','Hij blijft even hoog.','Hij verdampt.'],a:0,uitleg:'Warmer: de vloeistof zet uit. In de smalle buis zie je hem stijgen.'},
 {id:'t3',rtti:'I',ld:'thermo',type:'open',q:'Waarom is de stijgbuis van een thermometer heel smal?',model:'De vloeistof zet maar een klein beetje uit. In een smalle buis stijgt hij dan toch een flink stuk, zodat je het goed kunt zien.',punten:[['de vloeistof zet maar weinig uit',1],['in een smalle buis stijgt hij daardoor toch zichtbaar ver',1]],p:2},
 {id:'s1',rtti:'T1',ld:'soorten',type:'koppel',q:'Welke thermometer gebruik je?',paren:[['temperatuur in de oven','oventhermometer'],['koorts meten','koortsthermometer'],['water bij een proef','vloeistofthermometer']],p:2,uitleg:'Een oventhermometer kan heel heet worden (met een wijzer). Een koortsthermometer is elektronisch.'},
 {id:'s2',rtti:'I',ld:'soorten',type:'mc',q:'PLUS. Een bimetaal buigt als het warmer wordt. Waarom?',opts:['De twee metalen zetten niet even veel uit.','Het metaal smelt.','Er zit vloeistof in.','Het metaal krimpt bij warmte.'],a:0,uitleg:'Twee metalen zitten aan elkaar vast. Het ene zet meer uit dan het andere: de strip buigt.'},
 /* ---------- ijken en aflezen ---------- */
 {id:'i1',rtti:'R',ld:'ijken',type:'koppel',q:'Waar zet je de thermometer om de schaal te maken?',paren:[['0 °C','in smeltend ijs'],['100 °C','in kokend water']],extra:['in water van kamertemperatuur'],p:2,uitleg:'Smeltend ijs is altijd 0 °C, kokend water 100 °C. Dat zijn de ijkpunten.'},
 {id:'i2',rtti:'T1',ld:'ijken',type:'getal',q:'Je verdeelt de afstand tussen 0 °C en 100 °C in tien gelijke stukken. Hoeveel graden is één stuk?',a:10,tol:0,eenheid:'°C',uitleg:'100 : 10 = 10 °C per stuk.'},
 {id:'i3',rtti:'T2',ld:'ijken',type:'getal',q:'Het nulpunt van een zelfgemaakte schaal staat op 30 mm, het honderdpunt op 230 mm. Op welke hoogte zet je het streepje voor 50 °C?',a:130,tol:.5,eenheid:'mm',fouten:[[100,'Dat is de helft van de afstand. Tel het nulpunt (30 mm) erbij.'],[80,'Begin te tellen bij het nulpunt.']],uitleg:'Van 30 tot 230 mm is 200 mm. De helft is 100 mm. 30 + 100 = 130 mm.'},
 {id:'i4',rtti:'T1',ld:'ijken',type:'getal',q:'Een thermometer heeft streepjes van 1 °C. De vloeistof staat 6 streepjes onder de 0. Wat is de temperatuur?',a:-6,tol:0,eenheid:'°C',fouten:[[6,'Onder 0 °C is de temperatuur negatief.']],uitleg:'6 graden onder nul: −6 °C.'},
 /* ---------- faseovergangen ---------- */
 {id:'o1',rtti:'R',ld:'overgang',type:'koppel',q:'Koppel de overgang aan de naam.',paren:[['vast → vloeibaar','smelten'],['vloeibaar → gas','verdampen'],['gas → vloeibaar','condenseren'],['gas → vast','rijpen'],['vast → gas','vervluchtigen'],['vloeibaar → vast','stollen']],p:3,ftag:'overgang',uitleg:'Smelten, verdampen, condenseren, rijpen, vervluchtigen en stollen.'},
 {id:'o2',rtti:'T1',ld:'overgang',type:'mc',q:'Na het douchen is de spiegel beslagen. Welke faseovergang is dit?',opts:['condenseren','verdampen','rijpen','smelten'],a:0,ftag:'overgang',uitleg:'Waterdamp (gas) wordt druppeltjes (vloeibaar): condenseren.'},
 {id:'o3',rtti:'T1',ld:'overgang',type:'mc',q:'Natte was droogt aan de lijn. Welke faseovergang is dit?',opts:['verdampen','condenseren','vervluchtigen','stollen'],a:0,ftag:'overgang',uitleg:'Vloeibaar water wordt waterdamp: verdampen.'},
 {id:'o4',rtti:'R',ld:'overgang',type:'mc',q:'Bij welke faseovergang moet er warmte bij?',opts:['smelten','stollen','condenseren','rijpen'],a:0,uitleg:'Van vast naar vloeibaar naar gas kost warmte. Andersom komt er warmte vrij.'},
 {id:'w1',groep:'wi',ctx:WINTER,rtti:'T2',ld:'overgang',type:'mc',q:'Hoe ontstaan de ijskristallen op de autoruit?',opts:['Waterdamp uit de lucht rijpt.','Regen bevriest.','Sneeuw smelt.','Water verdampt.'],a:0,ftag:'overgang',uitleg:'Waterdamp gaat direct over in ijs: rijpen.'},
 {id:'w2',groep:'wi',ctx:WINTER,rtti:'I',ld:'overgang',type:'mc',q:'De sneeuw wordt dunner, terwijl het blijft vriezen. Welke faseovergang is dit?',opts:['vervluchtigen','smelten','condenseren','stollen'],a:0,ftag:'overgang',uitleg:'Het blijft vriezen, dus de sneeuw smelt niet. Het ijs gaat direct over in waterdamp: vervluchtigen.'},
 {id:'w3',rtti:'T1',ld:'overgang',type:'mc',q:'Hoe ontstaat dauw?',opts:['Waterdamp condenseert op het koele gras.','Regen blijft op het gras liggen.','Het gras zweet.','IJs smelt op het gras.'],a:0,ftag:'overgang',uitleg:'In een koele nacht condenseert waterdamp uit de lucht op het gras.'},
 {id:'w4',rtti:'T2',ld:'overgang',type:'mc',q:'PLUS. Bij vriesdrogen wordt bevroren koffie droog in een ruimte met heel weinig lucht. Wat gebeurt er met het ijs?',opts:['het vervluchtigt','het smelt','het condenseert','het stolt'],a:0,uitleg:'Het ijs gaat direct over in waterdamp. Het wordt niet eerst water.'},
 /* ---------- koken ---------- */
 {id:'c1',groep:'so',ctx:SOEP,rtti:'T2',ld:'koken',type:'mc',q:'Wat zijn de kleine belletjes die Noor als eerste ziet?',opts:['luchtbelletjes','dampbellen','kokend water','zeepbellen'],a:0,uitleg:'In water zit lucht opgelost. Bij opwarmen komt die lucht vrij.'},
 {id:'c2',groep:'so',ctx:SOEP,rtti:'I',ld:'koken',type:'mc',q:'Waarom verdwijnen de grote bellen voordat ze boven zijn?',opts:['Bovenin is het water nog iets koeler; de damp wordt weer water.','De bellen lossen op in de lucht.','De bellen ontploffen.','De pan is te klein.'],a:0,uitleg:'Onderin is het water het warmst. Bovenin condenseert de damp weer.'},
 {id:'c3',groep:'so',ctx:SOEP,rtti:'T2',ld:'koken',type:'mc',q:'Wat is het witte wolkje boven de pan?',opts:['kleine waterdruppeltjes','waterdamp','rook','lucht'],a:0,ftag:'fase',uitleg:'Waterdamp is onzichtbaar. Het wolkje ontstaat als de damp afkoelt en condenseert tot druppeltjes.'},
 {id:'c4',rtti:'R',ld:'koken',type:'mc',q:'Wat zit er in de bellen als water kookt?',opts:['waterdamp','lucht','zuurstof','niets'],a:0,uitleg:'In de dampbellen zit waterdamp.'},
 {id:'c5',rtti:'T1',ld:'koken',type:'volgorde',q:'Je verwarmt water. Zet in de goede volgorde wat je ziet.',items:['kleine luchtbelletjes','dampbellen die verdwijnen','het water kookt'],p:2,uitleg:'Eerst komt de lucht eruit, dan ontstaan dampbellen onderin, en bij 100 °C kookt het water.'},
 /* ---------- smeltpunt en kookpunt ---------- */
 {id:'k3',rtti:'R',ld:'punten',type:'koppel',q:'Koppel het begrip aan de beschrijving.',paren:[['kookpunt','de temperatuur waarbij een vloeistof kookt'],['smeltpunt','de temperatuur waarbij een vaste stof smelt'],['vriespunt','de temperatuur waarbij water bevriest']],p:2,uitleg:'Bij water: smeltpunt en vriespunt 0 °C, kookpunt 100 °C.'},
 {id:'k4',ctx:PUNTEN,rtti:'T1',ld:'punten',type:'mc',q:'Een onbekende vloeistof kookt bij 78 °C. Welke stof kan het zijn?',opts:['alcohol','water','kwik','aceton'],a:0,uitleg:'Elke stof heeft een eigen kookpunt. 78 °C: alcohol.'},
 {id:'k5',ctx:PUNTEN,rtti:'T2',ld:'punten',type:'mc',q:'In welke fase is kalium bij 20 °C?',opts:['vast','vloeibaar','gas'],a:0,uitleg:'20 °C is lager dan het smeltpunt (63 °C): kalium is vast.'},
 {id:'k6',ctx:PUNTEN,rtti:'T1',ld:'punten',type:'getal',q:'Hoeveel graden zit er tussen het smeltpunt en het kookpunt van kwik?',a:396,tol:0,eenheid:'°C',fouten:[[318,'Let op: −39 is 39 graden onder nul. Tel die erbij.']],uitleg:'Van −39 tot 0 is 39 graden, van 0 tot 357 is 357 graden. Samen 396 °C.'},
 {id:'k7',rtti:'R',ld:'punten',type:'mc',q:'Waarom zijn smeltpunt en kookpunt stofeigenschappen?',opts:['Elke stof heeft een eigen smeltpunt en kookpunt.','Alle stoffen koken bij 100 °C.','Ze hangen af van hoeveel stof je hebt.','Ze hangen af van de vorm.'],a:0,uitleg:'Elke stof heeft eigen waarden. Daarmee kun je stoffen herkennen.'},
 {id:'z1',rtti:'T2',ld:'zout',type:'mc',q:'In de winter strooien ze zout op de weg. Waarom?',opts:['Met zout bevriest water pas bij een lagere temperatuur.','Zout maakt het ijs warmer.','Zout maakt het kookpunt lager.','Zout maakt de weg droog.'],a:0,uitleg:'Zout maakt het vriespunt van water lager. Antivries in een auto werkt net zo.'},
 {id:'z2',rtti:'I',ld:'zout',type:'open',q:'Je doet zout bij ijs van 0 °C. De temperatuur zakt onder 0 °C. Leg uit hoe dat kan.',model:'Met zout is het smeltpunt lager. Het ijs gaat smelten. Daarvoor is warmte nodig, en die haalt het uit het mengsel zelf. Daardoor wordt het mengsel kouder.',punten:[['zout maakt het smeltpunt/vriespunt lager, dus het ijs smelt',1],['de warmte voor het smelten komt uit het mengsel zelf, dus het wordt kouder',1]],p:2},
 {id:'g1',rtti:'T1',ld:'diagram',type:'getal',q:'PLUS. Een stof wordt verwarmd. Bij welke temperatuur smelt deze stof?',fig:'kromme:-39,357,zuiver,-80,400,Een onbekende stof wordt verwarmd',a:-39,tol:2,eenheid:'°C',uitleg:'Het eerste vlakke stuk is het smelten: −39 °C (kwik).'},
 {id:'g2',rtti:'I',ld:'diagram',type:'mc',q:'PLUS. Waarom blijft de temperatuur gelijk terwijl water kookt, ook als je blijft verwarmen?',opts:['De warmte gaat naar het verdampen van het water.','De brander werkt dan niet goed.','De thermometer is stuk.','Het water koelt af door de lucht.'],a:0,uitleg:'Alle warmte wordt gebruikt om water in waterdamp te veranderen. Daarom zie je een vlak stuk in het diagram.'},
 {id:'g3',rtti:'T1',ld:'diagram',type:'mc',q:'PLUS. Wat gebeurt er op het eerste vlakke stuk in het diagram van ijs dat wordt verwarmd?',fig:'kromme:0,100,zuiver,-20,120,IJs wordt verwarmd',opts:['het ijs smelt','het water kookt','het water bevriest','er gebeurt niets'],a:0,uitleg:'Op het eerste vlakke stuk (0 °C) smelt het ijs. Op het tweede (100 °C) kookt het water.'},
 ]
});
})();
