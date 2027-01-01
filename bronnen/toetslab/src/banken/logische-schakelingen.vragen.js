/* Vragenbank: Logische schakelingen (techniek, bovenbouw havo/vwo en eerste jaar hbo/wo)
   Eigen vragen bij het lab Logische schakelingen (techniek/logische-schakelingen/), in drie groepen die
   overeenkomen met de niveaus van het lab: systeembord, Booleaanse algebra en digitale techniek.
   Velden: zie banken/LEESMIJ.txt. Geen tekst uit een methode. */
(function(){
const L=n=>[`../techniek/logische-schakelingen/?niveau=${n}&tab=uitleg`,'Oefen dit in het lab Logische schakelingen'];

TOETSLAB.add({
 id:'logische-schakelingen', vak:'techniek', titel:'Logische schakelingen', jaren:[4,5,6], niveaus:['havo','vwo'],
 omschrijving:'Systeembord (EN, OF, invertor, comparator, geheugencel, teller), Booleaanse algebra (waarheidstabellen, NAND, NOR, XOR, De Morgan, opteller) en digitale techniek (talstelsels, Karnaugh, flipflops).',
 foutsoorten:{
  enof:{t:'Je haalt EN en OF door elkaar',tip:'EN: de uitgang is alleen hoog als álle ingangen hoog zijn. OF: één hoge ingang is genoeg.'},
  omdraaien:{t:'Je vergeet het omdraaien bij NAND, NOR of de invertor',tip:'Een rondje (N) betekent: draai de uitkomst om. NAND = NIET-EN, NOR = NIET-OF.'},
 },
 leerdoelen:[
  {id:'poorten',t:'Systeembord: je kunt de uitgang van een EN-poort, OF-poort en invertor bepalen, ook in een schakeling met twee poorten.',lab:L(1)},
  {id:'sensor',t:'Systeembord: je kunt uitleggen wat een comparator doet met een sensorspanning en een referentiespanning.',lab:L(1)},
  {id:'geheugen',t:'Systeembord: je kunt uitleggen wat een geheugencel en een teller doen.',lab:L(1)},
  {id:'tabel',t:'Booleaanse algebra: je kunt een waarheidstabel maken en de poort bij een tabel herkennen (ook NAND, NOR en XOR).',lab:L(2)},
  {id:'algebra',t:'Booleaanse algebra: je kunt een formule uitrekenen en vereenvoudigen met rekenregels zoals De Morgan.',lab:L(2)},
  {id:'opteller',t:'Booleaanse algebra: je kunt uitleggen hoe een opteller twee binaire getallen optelt (som en carry).',lab:L(2)},
  {id:'talstelsel',t:'Digitale techniek: je kunt rekenen tussen het tientallige, binaire en hexadecimale stelsel.',lab:L(3)},
  {id:'karnaugh',t:'Digitale techniek: je kunt een functie vereenvoudigen met een Karnaugh-diagram.',lab:L(3)},
  {id:'flipflop',t:'Digitale techniek: je kunt het gedrag van SR-, D-, T- en JK-flipflops voorspellen.',lab:L(3)},
 ],
 vragen:[
 /* ---------- systeembord: poorten ---------- */
 {id:'ls01',rtti:'R',ld:'poorten',type:'mc',ftag:{1:'enof'},q:'Een EN-poort heeft ingang A hoog en ingang B laag. Wat is de uitgang?',opts:['laag','hoog','soms hoog, soms laag','dat hangt af van de spanning'],a:0,uitleg:'Bij EN moeten alle ingangen hoog zijn. B is laag, dus de uitgang is laag.'},
 {id:'ls02',rtti:'R',ld:'poorten',type:'mc',ftag:{1:'enof'},q:'Een OF-poort heeft ingang A laag en ingang B hoog. Wat is de uitgang?',opts:['hoog','laag','soms hoog, soms laag','de uitgang knippert'],a:0,uitleg:'Bij OF is één hoge ingang genoeg.'},
 {id:'ls03',rtti:'T1',ld:'poorten',type:'mc',ftag:{1:'omdraaien'},q:'Een drukknop (hoog als je drukt) is via een invertor verbonden met een led. Je drukt niet. Brandt de led?',opts:['Ja: de invertor maakt van laag hoog.','Nee: de knop is niet ingedrukt.','Alleen als je drukt.','De led knippert.'],a:0,uitleg:'Knop niet ingedrukt: laag. De invertor draait om: hoog. De led brandt.'},
 {id:'ls04',rtti:'T2',ld:'poorten',type:'mc',q:'Een alarm moet afgaan als de deur open is (signaal hoog) én het donker is. De lichtsensor geeft hoog bij licht. Welke schakeling werkt?',opts:['deur en (lichtsensor via een invertor) naar een EN-poort','deur en lichtsensor naar een EN-poort','deur en lichtsensor naar een OF-poort','deur via een invertor naar een OF-poort'],a:0,uitleg:'Donker betekent: lichtsensor laag. Draai dat om met een invertor. Beide voorwaarden moeten gelden: EN-poort.'},
 /* ---------- systeembord: sensor en comparator ---------- */
 {id:'ls05',rtti:'R',ld:'sensor',type:'mc',q:'Wanneer is de uitgang van een comparator hoog?',opts:['Als de spanning aan de ingang hoger is dan de referentiespanning.','Als de spanning lager is dan de referentiespanning.','Altijd als er een sensor op zit.','Als de referentiespanning 0 V is.'],a:0,uitleg:'De comparator vergelijkt: ingang hoger dan de referentie geeft een hoge uitgang.'},
 {id:'ls06',rtti:'T1',ld:'sensor',type:'mc',q:'Een temperatuursensor geeft 2,4 V. De referentiespanning staat op 3,0 V. Wat is de uitgang van de comparator?',opts:['laag','hoog','2,4 V','0,6 V'],a:0,uitleg:'2,4 V is lager dan 3,0 V. De uitgang is laag.'},
 {id:'ls07',rtti:'T2',ld:'sensor',type:'mc',q:'Een ventilator moet aangaan boven 25 °C. Bij 25 °C geeft de sensor 2,8 V; bij hogere temperatuur een hogere spanning. Hoe stel je de comparator in?',opts:['referentiespanning op 2,8 V','referentiespanning op 25 V','referentiespanning op 0 V','referentiespanning op 5 V'],a:0,uitleg:'Boven 2,8 V moet de uitgang hoog worden. Zet de referentie daarom op de sensorspanning bij 25 °C.'},
 /* ---------- systeembord: geheugencel en teller ---------- */
 {id:'ls08',rtti:'R',ld:'geheugen',type:'mc',q:'Je drukt kort op de set-knop van een geheugencel en laat los. Wat doet de uitgang?',opts:['Die blijft hoog tot je op reset drukt.','Die wordt meteen weer laag.','Die knippert.','Die blijft laag.'],a:0,uitleg:'Een geheugencel onthoudt: na set blijft de uitgang hoog, na reset blijft hij laag.'},
 {id:'ls09',rtti:'T1',ld:'geheugen',type:'mc',q:'Een teller op het systeembord staat op 6. Welke uitgangen zijn hoog?',opts:['4 en 2','6','1, 2 en 3','8 en 2'],a:0,uitleg:'De uitgangen zijn 1, 2, 4 en 8. 6 = 4 + 2.'},
 {id:'ls26',rtti:'T1',ld:'geheugen',type:'mc',q:'Een teller krijgt 11 pulsen en begint bij 0. Welke uitgangen (8, 4, 2, 1) zijn hoog?',opts:['8, 2 en 1','8 en 3','4, 2 en 1','alle vier'],a:0,uitleg:'11 = 8 + 2 + 1.'},
 /* ---------- Booleaanse algebra: tabel ---------- */
 {id:'ls10',rtti:'R',ld:'tabel',type:'mc',ftag:{1:'omdraaien'},q:'Bij welke poort is de uitgang alleen 0 als beide ingangen 1 zijn?',opts:['NAND','AND','NOR','XOR'],a:0,uitleg:'NAND = NIET-EN: AND geeft alleen 1 bij 1·1, NAND draait dat om.'},
 {id:'ls11',rtti:'T1',ld:'tabel',type:'mc',q:'Een poort geeft 1 bij A = 0, B = 1 en bij A = 1, B = 0, en 0 als A en B gelijk zijn. Welke poort is dat?',opts:['XOR','OR','NAND','NOR'],a:0,uitleg:'XOR (exclusief OF): 1 als precies één ingang 1 is.'},
 {id:'ls12',rtti:'R',ld:'tabel',type:'getal',q:'Hoeveel rijen heeft de waarheidstabel van een schakeling met drie ingangen?',a:8,tol:0,eenheid:'',uitleg:'Elke ingang kan 0 of 1 zijn: 2 × 2 × 2 = 8 rijen.'},
 /* ---------- Booleaanse algebra: rekenen en De Morgan ---------- */
 {id:'ls13',rtti:'T1',ld:'algebra',type:'mc',q:'A = 1, B = 0, C = 1. Wat is Q = A · ¬B + ¬C?',opts:['1','0'],a:0,uitleg:'¬B = 1, dus A · ¬B = 1 · 1 = 1. ¬C = 0. 1 + 0 = 1.'},
 {id:'ls14',rtti:'T2',ld:'algebra',type:'mc',q:'Welke formule is gelijk aan ¬(A · B) (De Morgan)?',opts:['¬A + ¬B','¬A · ¬B','A + B','¬A + B'],a:0,uitleg:'De Morgan: breek de streep en verander · in +. ¬(A · B) = ¬A + ¬B.'},
 {id:'ls15',rtti:'T2',ld:'algebra',type:'mc',q:'Vereenvoudig A + A · B.',opts:['A','A · B','B','A + B'],a:0,uitleg:'Absorptie: als A = 1 is het geheel 1; als A = 0 is A · B ook 0. Dus A + A · B = A.'},
 /* ---------- Booleaanse algebra: opteller ---------- */
 {id:'ls16',rtti:'T1',ld:'opteller',type:'mc',q:'Een volledige opteller krijgt A = 1, B = 1 en Cᵢₙ = 1. Wat zijn de som S en de carry Cᵤᵢₜ?',opts:['S = 1, Cᵤᵢₜ = 1','S = 0, Cᵤᵢₜ = 1','S = 1, Cᵤᵢₜ = 0','S = 0, Cᵤᵢₜ = 0'],a:0,uitleg:'1 + 1 + 1 = 3 = binair 11: S = 1 en Cᵤᵢₜ = 1.'},
 {id:'ls17',rtti:'T2',ld:'opteller',type:'mc',q:'Welke poort geeft precies de som S van een halve opteller (A + B, zonder carry in)?',opts:['XOR','AND','OR','NOR'],a:0,uitleg:'S is 1 als precies één van de twee 1 is: XOR. De carry is A AND B.'},
 {id:'ls27',rtti:'R',ld:'opteller',type:'mc',q:'Wat is 1 + 1 in het binaire stelsel?',opts:['10','2','11','1'],a:0,uitleg:'1 + 1 = 2 = binair 10: schrijf 0 op en onthoud 1 (de carry).'},
 /* ---------- digitale techniek: talstelsels ---------- */
 {id:'ls18',rtti:'R',ld:'talstelsel',type:'getal',q:'Schrijf het binaire getal 101101 in het tientallige stelsel.',a:45,tol:0,eenheid:'',uitleg:'32 + 8 + 4 + 1 = 45.'},
 {id:'ls19',rtti:'T1',ld:'talstelsel',type:'mc',q:'Wat is 0xA7 (hexadecimaal) in het tientallige stelsel?',opts:['167','107','170','87'],a:0,uitleg:'A = 10. 10 × 16 + 7 = 167.'},
 {id:'ls20',rtti:'T1',ld:'talstelsel',type:'mc',q:'Wat is 1011 + 0110 binair?',opts:['10001','1111','10011','01101'],a:0,uitleg:'11 + 6 = 17 = 10001.'},
 /* ---------- digitale techniek: Karnaugh ---------- */
 {id:'ls21',rtti:'R',ld:'karnaugh',type:'mc',q:'Waarom staan de kolommen van een Karnaugh-diagram in de volgorde 00, 01, 11, 10?',opts:['Tussen buurvakjes verandert dan maar één variabele.','Zo staan ze op grootte.','Dat is de binaire telvolgorde.','Dan staan de enen altijd links.'],a:0,uitleg:'Dit is een Gray-code: naast elkaar verschilt maar één variabele. Daardoor kun je buurvakjes samennemen.'},
 {id:'ls22',rtti:'T2',ld:'karnaugh',type:'mc',q:'In een Karnaugh-diagram met A en B vormen de vakjes A = 1, B = 0 en A = 1, B = 1 samen een groep. Welke term hoort bij die groep?',opts:['A','B','A · B','A · ¬B'],a:0,uitleg:'In de groep is A steeds 1 en verandert B. B valt weg: de term is A.'},
 {id:'ls28',rtti:'T2',ld:'karnaugh',type:'mc',q:'Een Karnaugh-diagram met A, B en C heeft enen in alle vier vakjes met C = 1. Wat is de eenvoudigste formule?',opts:['Q = C','Q = A · B · C','Q = A + B + C','Q = ¬C'],a:0,uitleg:'In de groep van vier verandert A en B; alleen C blijft 1. Dus Q = C.'},
 /* ---------- digitale techniek: flipflops ---------- */
 {id:'ls23',rtti:'R',ld:'flipflop',type:'mc',q:'Een D-flipflop krijgt een klokpuls terwijl D = 1. Wat is Q daarna?',opts:['1','0','Q blijft wat het was','Q klapt om'],a:0,uitleg:'Een D-flipflop neemt bij de klokpuls de waarde van D over.'},
 {id:'ls24',rtti:'T1',ld:'flipflop',type:'mc',q:'Een JK-flipflop krijgt een klokpuls met J = 1 en K = 1. Q was 0. Wat is Q daarna?',opts:['1','0','onbepaald','Q blijft 0'],a:0,uitleg:'J = K = 1: de flipflop klapt om (toggle). Q gaat van 0 naar 1.'},
 {id:'ls25',rtti:'T2',ld:'flipflop',type:'mc',q:'Je schakelt vier T-flipflops achter elkaar, elk met T = 1. Wat maak je zo?',opts:['een teller die van 0 tot 15 telt','een schuifregister','een opteller','een geheugen van één bit'],a:0,uitleg:'Elke T-flipflop deelt de frequentie door 2. Vier achter elkaar geven 2⁴ = 16 standen: 0 tot en met 15.'},
 {id:'bij1',rtti:"T2",ld:"poorten",type:"mc",q:"De uitgang van een EN-poort gaat naar een invertor. De ingangen van de EN-poort zijn allebei hoog. Wat komt er uit de invertor?",opts:["laag", "hoog", "eerst laag en dan hoog", "dat hangt van de klok af"],a:0,uitleg:"De EN-poort geeft hoog. De invertor maakt daar laag van."},
 {id:'bij2',rtti:"T1",ld:"sensor",type:"mc",q:"Je verhoogt de referentiespanning van een comparator bij een lichtsensor (meer licht, hogere spanning). Wat verandert er?",opts:["Er is meer licht nodig voordat de uitgang hoog wordt.", "Er is minder licht nodig voordat de uitgang hoog wordt.", "De uitgang is altijd hoog.", "De sensor geeft een hogere spanning."],a:0,uitleg:"De sensorspanning moet boven de referentiespanning komen."},
 {id:'bij3',rtti:"T2",ld:"sensor",type:"mc",q:"Een lamp moet aangaan als het donker wordt. De lichtsensor geeft bij minder licht een lagere spanning. Wat zet je achter de comparator?",opts:["een invertor", "een teller", "een tweede sensor", "een pulsgenerator"],a:0,uitleg:"In het donker is de comparator laag. De invertor maakt daar hoog van en de lamp gaat aan."},
 {id:'bij4',rtti:"T1",ld:"geheugen",type:"mc",q:"Waarvoor dient de reset van een geheugencel?",opts:["om de uitgang weer laag te maken", "om de uitgang hoog te maken", "om pulsen te tellen", "om de spanning te meten"],a:0,uitleg:"Daarna blijft de uitgang laag tot er weer een set-signaal komt."},
 {id:'bij5',rtti:"T2",ld:"geheugen",type:"mc",q:"Een teller met uitgangen 8, 4, 2, 1 moet bij 10 pulsen zichzelf op nul zetten. Welke uitgangen sluit je via een EN-poort aan op de reset?",opts:["8 en 2", "8 en 1", "4 en 2", "8 en 4"],a:0,uitleg:"10 = 8 + 2. Die twee uitgangen zijn bij 10 voor het eerst tegelijk hoog."},
 {id:'bij6',rtti:"T1",ld:"tabel",type:"mc",q:"Welke poort geeft alleen een 1 als beide ingangen 0 zijn?",opts:["NOR", "NAND", "XOR", "OF"],a:0,uitleg:"NOR is een OF-poort met een invertor erachter."},
 {id:'bij7',rtti:"T2",ld:"tabel",type:"mc",q:"Hoeveel enen staan er in de uitgangskolom van een NAND-poort met drie ingangen?",opts:["7", "1", "3", "8"],a:0,uitleg:"Er zijn 2³ = 8 rijen. Alleen bij 1, 1, 1 is de uitgang 0, dus 7 enen."},
 {id:'bij8',rtti:"T1",ld:"algebra",type:"mc",q:"Waaraan is A · ¬A gelijk?",opts:["0", "1", "A", "¬A"],a:0,uitleg:"A en niet-A kunnen nooit tegelijk 1 zijn."},
 {id:'bij9',rtti:"T2",ld:"algebra",type:"mc",q:"Vereenvoudig A · B + A · ¬B.",opts:["A", "B", "1", "A + B"],a:0,uitleg:"Haal A buiten haakjes: A · (B + ¬B) = A · 1 = A."},
 {id:'bij10',rtti:"T1",ld:"opteller",type:"mc",q:"Een halve opteller krijgt A = 1 en B = 1. Wat zijn de som en de carry?",opts:["som 0 en carry 1", "som 1 en carry 0", "som 1 en carry 1", "som 0 en carry 0"],a:0,uitleg:"1 + 1 = 10 binair. De 0 is de som en de 1 schuift door."},
 {id:'bij11',rtti:"T2",ld:"opteller",type:"mc",q:"Waarom heb je voor de tweede kolom van een optelling een volledige opteller nodig en geen halve?",opts:["Er kan een carry uit de eerste kolom bij komen.", "De tweede kolom heeft geen som.", "Een halve opteller kent alleen nullen.", "De tweede kolom heeft maar één bit."],a:0,uitleg:"Er zijn dan drie bits om op te tellen: A, B en de carry."},
 {id:'bij12',rtti:"T1",ld:"talstelsel",type:"getal",q:"Schrijf het hexadecimale getal 2C in het tientallige stelsel.",reken:true,a:44,tol:0.44,eenheid:"",uitleg:"C = 12. 2 × 16 + 12 = 44."},
 {id:'bij13',rtti:"T2",ld:"talstelsel",type:"mc",q:"Hoe schrijf je 1101 0110 (binair) hexadecimaal?",opts:["D6", "C6", "D5", "E6"],a:0,uitleg:"1101 = 13 = D en 0110 = 6, dus D6."},
 {id:'bij14',rtti:"T1",ld:"karnaugh",type:"mc",q:"Hoeveel vakjes mag een groep in een Karnaugh-diagram hebben?",opts:["1, 2, 4, 8, … (machten van 2)", "elk aantal", "alleen 3 of 6", "alleen oneven aantallen"],a:0,uitleg:"Bij elke verdubbeling valt er één variabele weg."},
 {id:'bij15',rtti:"T2",ld:"karnaugh",type:"mc",q:"Waarom maak je in een Karnaugh-diagram de groepen zo groot mogelijk?",opts:["Dan blijft er een kortere formule over.", "Dan heb je meer poorten nodig.", "Dan veranderen de enen in nullen.", "Dan krijg je meer variabelen."],a:0,uitleg:"Een groep van vier heeft twee variabelen minder dan één los vakje."},
 {id:'bij16',rtti:"T1",ld:"flipflop",type:"mc",q:"Wanneer neemt een D-flipflop de waarde van D over?",opts:["op de flank van de klok", "de hele tijd", "alleen als D = 0", "nooit"],a:0,uitleg:"Tussen de klokpulsen onthoudt hij de oude waarde."},
 {id:'bij17',rtti:"T2",ld:"flipflop",type:"mc",q:"Een T-flipflop met T = 1 krijgt een klok van 8 Hz. Welke frequentie heeft de uitgang?",opts:["4 Hz", "8 Hz", "16 Hz", "2 Hz"],a:0,uitleg:"De uitgang klapt bij elke puls om. Een hele periode kost twee pulsen."}
 ]
});
})();
