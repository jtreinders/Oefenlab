/* Vragenbank: Rekenen met letters (wiskunde, havo leerjaar 2)
   Eigen vragen bij Rekenen met letters (wiskunde/letterslab.html): gelijksoortige termen, termen vermenigvuldigen,
   haakjes wegwerken, machten, breuken met letters en de wetenschappelijke notatie. Geen tekst uit een methode.
   Velden: zie banken/LEESMIJ.txt. */
(function(){
const L=['../wiskunde/letterslab.html?tab=uitleg','Oefen dit bij Rekenen met letters'];
TOETSLAB.add({
 id:'rekenen-met-letters', soorten:true, vak:'wiskunde', titel:'Rekenen met letters', jaren:[2], niveaus:['havo'],
 omschrijving:'Gelijksoortige termen, termen vermenigvuldigen, haakjes wegwerken, machten, breuken met letters en de wetenschappelijke notatie.',
 foutsoorten:{
  exp:{t:'Je haalt de regels voor machten door elkaar',tip:'Bij keer tel je de exponenten op: a³ · a⁴ = a⁷. Bij een macht van een macht vermenigvuldig je ze: (a³)² = a⁶. Bij plus blijft de exponent gelijk.'},
  soort:{t:'Je neemt termen samen die niet gelijksoortig zijn',tip:'Alleen termen met precies dezelfde letters en machten mag je samennemen.'},
 },
 leerdoelen:[
  {id:'termen',t:'Je kunt gelijksoortige termen herkennen en samennemen.',lab:L},
  {id:'product',t:'Je kunt termen met letters vermenigvuldigen.',lab:L},
  {id:'haakjes',t:'Je kunt haakjes wegwerken en daarna herleiden.',lab:L},
  {id:'machten',t:'Je kunt rekenen met machten van letters.',lab:L},
  {id:'breuken',t:'Je kunt breuken met letters optellen, vermenigvuldigen en delen.',lab:L},
  {id:'wetnot',t:'Je kunt getallen in de wetenschappelijke notatie schrijven en ermee rekenen.',lab:L},
  {id:'machtdeel',t:'Je kunt machten delen en rekenen met exponent 0 en negatieve exponenten.',lab:L},
  {id:'omschrijf',t:'Je kunt een letter vrijmaken in een formule.',lab:L},
 ],
 vragen:[
  /* termen */
  {id:'rml01',rtti:'T1',ld:'termen',type:'mc',q:'4p + 7p − 3p = …',opts:['8p','14p','8p³','11p − 3p'],a:0,uitleg:'Alle termen hebben p: 4 + 7 − 3 = 8.'},
  {id:'rml02',rtti:'T1',ld:'termen',type:'mc',q:'5a + 2b − 2a + 4b = …',opts:['3a + 6b','9ab','7a + 6b','3a + 2b'],a:0,ftag:{1:'soort'},uitleg:'a-termen: 5 − 2 = 3. b-termen: 2 + 4 = 6.'},
  {id:'rml03',rtti:'T1',ld:'termen',type:'mc',q:'Welke formule kun je niet korter schrijven?',opts:['3a² + 2a','3a + 2a','4b − b','2ab + 5ab'],a:0,ftag:{1:'soort',2:'soort',3:'soort'},uitleg:'a² en a zijn niet gelijksoortig.'},
  {id:'rml04',rtti:'T2',ld:'termen',type:'mc',q:'2x² + 3x − x² + 4x = …',opts:['x² + 7x','8x³','x² + 7x²','3x² + 7x'],a:0,ftag:{1:'soort',2:'soort'},uitleg:'x²-termen: 2 − 1 = 1. x-termen: 3 + 4 = 7.'},
  /* product */
  {id:'rml05',rtti:'T1',ld:'product',type:'mc',q:'3a · 5b = …',opts:['15ab','8ab','15a + b','35ab'],a:0,uitleg:'Getallen keer elkaar: 3 · 5 = 15. Letters erachter.'},
  {id:'rml06',rtti:'T1',ld:'product',type:'mc',q:'4x · 2x = …',opts:['8x²','8x','6x²','42x'],a:0,ftag:{1:'exp'},uitleg:'x · x = x². 4 · 2 = 8.'},
  {id:'rml07',rtti:'T1',ld:'product',type:'mc',q:'−2a · 3ab = …',opts:['−6a²b','6a²b','−6ab','1a²b'],a:0,uitleg:'−2 · 3 = −6 en a · a · b = a²b.'},
  /* haakjes */
  {id:'rml08',rtti:'T1',ld:'haakjes',type:'mc',q:'a(b + 4) = …',opts:['ab + 4a','ab + 4','a + b + 4','4ab'],a:0,uitleg:'a keer b en a keer 4.'},
  {id:'rml09',rtti:'T1',ld:'haakjes',type:'mc',q:'−3(2p − 5) = …',opts:['−6p + 15','−6p − 15','6p − 15','−6p − 5'],a:0,uitleg:'−3 · −5 = +15.'},
  {id:'rml10',rtti:'T2',ld:'haakjes',type:'mc',q:'2(a + 3) − 4(a − 1) = …',opts:['−2a + 10','−2a + 2','6a + 10','−2a + 7'],a:0,uitleg:'2a + 6 − 4a + 4 = −2a + 10.'},
  {id:'rml11',rtti:'T1',ld:'haakjes',type:'mc',q:'2a(3a − b) = …',opts:['6a² − 2ab','6a − 2ab','5a² − 2ab','6a² − b'],a:0,ftag:{1:'exp'},uitleg:'2a · 3a = 6a² en 2a · −b = −2ab.'},
  /* machten */
  {id:'rml12',rtti:'T1',ld:'machten',type:'mc',q:'a⁵ · a² = …',opts:['a⁷','a¹⁰','2a⁷','a³'],a:0,ftag:{1:'exp'},uitleg:'Keer: exponenten optellen. 5 + 2 = 7.'},
  {id:'rml13',rtti:'T1',ld:'machten',type:'mc',q:'(x⁴)³ = …',opts:['x¹²','x⁷','3x⁴','x⁶⁴'],a:0,ftag:{1:'exp'},uitleg:'Macht van een macht: 4 · 3 = 12.'},
  {id:'rml14',rtti:'T1',ld:'machten',type:'mc',q:'(3a)² = …',opts:['9a²','3a²','6a²','9a'],a:0,uitleg:'Ook 3 gaat tot de macht: 3² = 9.'},
  {id:'rml15',rtti:'T2',ld:'machten',type:'jo',q:'Juist of onjuist?',rij:[['b³ + b³ = 2b³',true],['b³ + b³ = b⁶',false],['b³ · b³ = b⁶',true],['b² + b³ = b⁵',false]],p:2,ftag:'exp',uitleg:'Bij plus blijft de exponent gelijk. b² + b³ kun je niet korter schrijven.'},
  /* breuken */
  {id:'rml16',rtti:'T1',ld:'breuken',type:'mc',q:'2a/7 + 3a/7 = …',opts:['5a/7','5a/14','6a/7','5a²/7'],a:0,uitleg:'Gelijknamig: tel de tellers op, de noemer blijft.'},
  {id:'rml17',rtti:'T1',ld:'breuken',type:'mc',q:'a/4 + a/2 = …',opts:['3a/4','2a/6','a/6','2a/4'],a:0,uitleg:'a/2 = 2a/4. 2a/4 + a/4 = 3a/4.'},
  {id:'rml18',rtti:'T2',ld:'breuken',type:'mc',q:'3a/2 · 4/a = …',opts:['6','12a/2a','6a','7/2'],a:0,uitleg:'12a/2a: a valt weg, 12 : 2 = 6.'},
  /* wetenschappelijke notatie */
  {id:'rml19',rtti:'T1',ld:'wetnot',type:'mc',q:'Hoe schrijf je 3 200 000 in de wetenschappelijke notatie?',opts:['3,2 · 10⁶','32 · 10⁵','3,2 · 10⁵','0,32 · 10⁷'],a:0,uitleg:'Het getal voor de 10-macht ligt tussen 1 en 10. De komma schuift 6 plaatsen.'},
  {id:'rml20',rtti:'T1',ld:'wetnot',type:'mc',q:'Hoe schrijf je 0,0006 in de wetenschappelijke notatie?',opts:['6 · 10⁻⁴','6 · 10⁴','6 · 10⁻³','0,6 · 10⁻³'],a:0,uitleg:'De komma schuift 4 plaatsen naar rechts: exponent −4.'},
  {id:'rml21',rtti:'T2',ld:'wetnot',type:'mc',q:'(5 · 10³) · (4 · 10⁵) = …',opts:['2 · 10⁹','20 · 10⁸','2 · 10⁸','9 · 10⁸'],a:0,uitleg:'5 · 4 = 20 en 10³ · 10⁵ = 10⁸. 20 · 10⁸ = 2 · 10⁹.'},
  /* machten delen en formule omschrijven: gemaakt met bronnen/toetslab/wiskunde/aanvullingen.py */
  {id:'rml22',familie:'rml22',ld:'machtdeel',type:'mc',q:'Herleid: 12a⁸ : 3a³',opts:['4a⁵','9a⁵','4a¹¹'],a:0,uitleg:'Deel de getallen: 12 : 3 = 4. Trek de exponenten af: 8 − 3 = 5.',rtti:'T1'},
  {id:'rml22-2',familie:'rml22',ld:'machtdeel',type:'mc',q:'Herleid: 12a⁹ : 3a³',opts:['4a⁶','9a⁶','4a¹²'],a:0,uitleg:'Deel de getallen: 12 : 3 = 4. Trek de exponenten af: 9 − 3 = 6.',rtti:'T1'},
  {id:'rml22-3',familie:'rml22',ld:'machtdeel',type:'mc',q:'Herleid: 6a⁷ : 2a²',opts:['3a⁵','4a⁵','3a⁹'],a:0,uitleg:'Deel de getallen: 6 : 2 = 3. Trek de exponenten af: 7 − 2 = 5.',rtti:'T1'},
  {id:'rml22-4',familie:'rml22',ld:'machtdeel',type:'mc',q:'Herleid: 8a⁹ : 2a⁴',opts:['4a⁵','6a⁵','4a¹³'],a:0,uitleg:'Deel de getallen: 8 : 2 = 4. Trek de exponenten af: 9 − 4 = 5.',rtti:'T1'},
  {id:'rml22-5',familie:'rml22',ld:'machtdeel',type:'mc',q:'Herleid: 9a⁶ : 3a⁴',opts:['3a²','6a²','3a¹⁰'],a:0,uitleg:'Deel de getallen: 9 : 3 = 3. Trek de exponenten af: 6 − 4 = 2.',rtti:'T1'},
  {id:'rml23',familie:'rml23',ld:'machtdeel',type:'getal',q:'Bereken 7⁰ + 3.',a:4,tol:0,uitleg:'7⁰ = 1, dus 1 + 3 = 4.',rtti:'T1',fouten:[[3,'Een macht met exponent 0 is 1, niet 0.'],[10,'7⁰ is 1, niet 7.']]},
  {id:'rml23-2',familie:'rml23',ld:'machtdeel',type:'getal',q:'Bereken 9⁰ + 8.',a:9,tol:0,uitleg:'9⁰ = 1, dus 1 + 8 = 9.',rtti:'R',fouten:[[8,'Een macht met exponent 0 is 1, niet 0.'],[17,'9⁰ is 1, niet 9.']]},
  {id:'rml23-3',familie:'rml23',ld:'machtdeel',type:'getal',q:'Bereken 6⁰ + 3.',a:4,tol:0,uitleg:'6⁰ = 1, dus 1 + 3 = 4.',rtti:'R',fouten:[[3,'Een macht met exponent 0 is 1, niet 0.'],[9,'6⁰ is 1, niet 6.']]},
  {id:'rml23-4',familie:'rml23',ld:'machtdeel',type:'getal',q:'Bereken 4⁰ + 4.',a:5,tol:0,uitleg:'4⁰ = 1, dus 1 + 4 = 5.',rtti:'R',fouten:[[4,'Een macht met exponent 0 is 1, niet 0.'],[8,'4⁰ is 1, niet 4.']]},
  {id:'rml23-5',familie:'rml23',ld:'machtdeel',type:'getal',q:'Bereken 8⁰ + 6.',a:7,tol:0,uitleg:'8⁰ = 1, dus 1 + 6 = 7.',rtti:'R',fouten:[[6,'Een macht met exponent 0 is 1, niet 0.'],[14,'8⁰ is 1, niet 8.']]},
  {id:'rml24',familie:'rml24',ld:'machtdeel',type:'getal',q:'Schrijf 10⁻¹ als decimaal getal.',a:0.1,tol:0,uitleg:'10⁻¹ = 1 : 10 = 0,1.',rtti:'T1',fouten:[[-10,'Een min in de exponent betekent delen. Het getal wordt niet negatief.']]},
  {id:'rml24-2',familie:'rml24',ld:'machtdeel',type:'getal',q:'Schrijf 4⁻¹ als decimaal getal.',a:0.25,tol:0,uitleg:'4⁻¹ = 1 : 4 = 0,25.',rtti:'T1',fouten:[[-4,'Een min in de exponent betekent delen. Het getal wordt niet negatief.']]},
  {id:'rml24-3',familie:'rml24',ld:'machtdeel',type:'getal',q:'Schrijf 2⁻² als decimaal getal.',a:0.25,tol:0,uitleg:'2⁻² = 1 : 4 = 0,25.',rtti:'T1',fouten:[[-4,'Een min in de exponent betekent delen. Het getal wordt niet negatief.']]},
  {id:'rml24-4',familie:'rml24',ld:'machtdeel',type:'getal',q:'Schrijf 5⁻² als decimaal getal.',a:0.04,tol:0,uitleg:'5⁻² = 1 : 25 = 0,04.',rtti:'T1',fouten:[[-25,'Een min in de exponent betekent delen. Het getal wordt niet negatief.']]},
  {id:'rml24-5',familie:'rml24',ld:'machtdeel',type:'getal',q:'Schrijf 2⁻³ als decimaal getal.',a:0.125,tol:0,uitleg:'2⁻³ = 1 : 8 = 0,125.',rtti:'T1',fouten:[[-8,'Een min in de exponent betekent delen. Het getal wordt niet negatief.']]},
  {id:'rml25',familie:'rml25',ld:'omschrijf',type:'mc',q:'K = 3n + 21. Welke formule geeft n?',opts:['n = (K − 21) : 3','n = K : 3 − 21','n = (K + 21) : 3'],a:0,uitleg:'Haal eerst 21 eraf: K − 21 = 3n. Deel dan alles door 3.',rtti:'T1'},
  {id:'rml25-2',familie:'rml25',ld:'omschrijf',type:'mc',q:'P = 7t + 9. Welke formule geeft t?',opts:['t = (P − 9) : 7','t = P : 7 − 9','t = (P + 9) : 7'],a:0,uitleg:'Haal eerst 9 eraf: P − 9 = 7t. Deel dan alles door 7.',rtti:'T1'},
  {id:'rml25-3',familie:'rml25',ld:'omschrijf',type:'mc',q:'K = 9n + 12. Welke formule geeft n?',opts:['n = (K − 12) : 9','n = K : 9 − 12','n = (K + 12) : 9'],a:0,uitleg:'Haal eerst 12 eraf: K − 12 = 9n. Deel dan alles door 9.',rtti:'T1'},
  {id:'rml25-4',familie:'rml25',ld:'omschrijf',type:'mc',q:'P = 4t + 10. Welke formule geeft t?',opts:['t = (P − 10) : 4','t = P : 4 − 10','t = (P + 10) : 4'],a:0,uitleg:'Haal eerst 10 eraf: P − 10 = 4t. Deel dan alles door 4.',rtti:'T1'},
  {id:'rml25-5',familie:'rml25',ld:'omschrijf',type:'mc',q:'P = 8t + 7. Welke formule geeft t?',opts:['t = (P − 7) : 8','t = P : 8 − 7','t = (P + 7) : 8'],a:0,uitleg:'Haal eerst 7 eraf: P − 7 = 8t. Deel dan alles door 8.',rtti:'T1'},
  {id:'rml26',familie:'rml26',ld:'omschrijf',type:'mc',q:'Schrijf 8x + 2y = 12 in de vorm y = …',opts:['y = −4x + 6','y = −4x + 12','y = 4x + 6'],a:0,uitleg:'Eerst 8x naar de andere kant: 2y = −8x + 12. Deel elke term door 2.',rtti:'T1'},
  {id:'rml26-2',familie:'rml26',ld:'omschrijf',type:'mc',q:'Schrijf 6x + 3y = 18 in de vorm y = …',opts:['y = −2x + 6','y = −2x + 18','y = 2x + 6'],a:0,uitleg:'Eerst 6x naar de andere kant: 3y = −6x + 18. Deel elke term door 3.',rtti:'T1'},
  {id:'rml26-3',familie:'rml26',ld:'omschrijf',type:'mc',q:'Schrijf 2x + 2y = 6 in de vorm y = …',opts:['y = −x + 3','y = −x + 6','y = x + 3'],a:0,uitleg:'Eerst 2x naar de andere kant: 2y = −2x + 6. Deel elke term door 2.',rtti:'T1'},
  {id:'rml26-4',familie:'rml26',ld:'omschrijf',type:'mc',q:'Schrijf 4x + 4y = 12 in de vorm y = …',opts:['y = −x + 3','y = −x + 12','y = x + 3'],a:0,uitleg:'Eerst 4x naar de andere kant: 4y = −4x + 12. Deel elke term door 4.',rtti:'T1'},
  {id:'rml26-5',familie:'rml26',ld:'omschrijf',type:'mc',q:'Schrijf 6x + 2y = 2 in de vorm y = …',opts:['y = −3x + 1','y = −3x + 2','y = 3x + 1'],a:0,uitleg:'Eerst 6x naar de andere kant: 2y = −6x + 2. Deel elke term door 2.',rtti:'T1'},
 {id:'bij1',rtti:"T2",ld:"termen",type:"mc",q:"De omtrek van een rechthoek met zijden 3a en a + 2 is …",opts:["8a + 4", "4a + 2", "3a² + 6a", "8a + 2"],a:0,uitleg:"2 · 3a + 2 · (a + 2) = 6a + 2a + 4 = 8a + 4."},
 {id:'bij2',rtti:"T1",ld:"product",type:"mc",q:"6p · −2q = …",opts:["−12pq", "4pq", "−12p²", "12pq"],a:0,uitleg:"6 · −2 = −12 en p · q = pq."},
 {id:'bij3',rtti:"T2",ld:"product",type:"mc",q:"Een rechthoek is 2x lang en 5xy breed. Wat is de oppervlakte?",opts:["10x²y", "7x²y", "10xy", "10x²y²"],a:0,uitleg:"2 · 5 = 10, x · x = x² en de y blijft staan."},
 {id:'bij4',rtti:"T2",ld:"haakjes",type:"mc",q:"(x − 3) − (2x − 5) = …",opts:["−x + 2", "−x − 8", "3x − 8", "x + 2"],a:0,uitleg:"x − 3 − 2x + 5 = −x + 2. Let op het minteken voor de haakjes."},
 {id:'bij5',rtti:"T1",ld:"machten",type:"mc",q:"(2x³)² = …",opts:["4x⁶", "2x⁶", "4x⁵", "2x⁵"],a:0,uitleg:"2² = 4 en (x³)² = x⁶."},
 {id:'bij6',rtti:"T1",ld:"breuken",type:"mc",q:"Vereenvoudig 6ab/2a (a ≠ 0).",opts:["3b", "3ab", "4b", "3a"],a:0,uitleg:"6 : 2 = 3 en de a valt weg."},
 {id:'bij7',rtti:"T2",ld:"breuken",type:"mc",q:"2/x + 3/(2x) = …",opts:["7/(2x)", "5/(3x)", "5/(2x)", "6/(2x²)"],a:0,uitleg:"2/x = 4/(2x). 4/(2x) + 3/(2x) = 7/(2x)."},
 {id:'bij8',rtti:"T1",ld:"wetnot",type:"mc",q:"Welk getal is het grootst?",opts:["2 · 10⁷", "9 · 10⁶", "8,5 · 10⁶", "99 · 10⁵"],a:0,uitleg:"2 · 10⁷ = 20 miljoen. De andere zijn kleiner dan 10 miljoen."},
 {id:'bij9',rtti:"T2",ld:"wetnot",type:"mc",q:"(6 · 10⁸) : (2 · 10⁻³) = …",opts:["3 · 10¹¹", "3 · 10⁵", "4 · 10¹¹", "3 · 10⁻²⁴"],a:0,uitleg:"6 : 2 = 3 en 8 − −3 = 11."},
 {id:'bij10',rtti:"I",ld:"termen",type:"mc",q:"Mila zegt: 2a + 3b = 5ab. Hoe laat je met getallen zien dat dit fout is?",opts:["Neem a = 1 en b = 2: links 8, rechts 10.", "Neem a = 1 en b = 1: links 5, rechts 5.", "Neem a = 0 en b = 0: links 0, rechts 0.", "Dat kan niet met getallen."],a:0,uitleg:"Eén paar getallen met verschillende uitkomsten is genoeg: 2 + 6 = 8 en 5 · 1 · 2 = 10. Soms komt er toevallig hetzelfde uit, zoals bij 1 en 1."},
 {id:'bij11',rtti:"I",ld:"haakjes",type:"mc",q:"Denk aan een getal. Doe er 3 bij, maal 2, min 6, en deel door 2. Waarom krijg je altijd je eigen getal terug?",opts:["(2(a + 3) − 6) : 2 = a", "(2a + 3 − 6) : 2 = a", "2(a + 3 − 6) : 2 = a", "Dat is toeval: het werkt alleen bij even getallen."],a:0,uitleg:"2(a + 3) − 6 = 2a + 6 − 6 = 2a. Deel door 2 en er blijft a over, welk getal je ook koos."},
 {id:'bij12',rtti:"I",ld:"haakjes",type:"mc",q:"Waarom is de som van drie opeenvolgende gehele getallen altijd deelbaar door 3?",opts:["n + (n + 1) + (n + 2) = 3(n + 1)", "n + (n + 1) + (n + 2) = 3n + 1", "n · (n + 1) · (n + 2) = 3n", "Omdat er altijd een 3 tussen zit."],a:0,uitleg:"Samen is het 3n + 3 = 3(n + 1). Dat is 3 keer een geheel getal."},
 {id:'bij13',rtti:"I",ld:"machten",type:"mc",q:"Wat is groter: 2¹⁰ + 2¹⁰ of 2¹¹?",opts:["Ze zijn even groot.", "2¹⁰ + 2¹⁰", "2¹¹", "Dat kun je niet weten zonder rekenmachine."],a:0,uitleg:"2¹⁰ + 2¹⁰ = 2 · 2¹⁰ = 2¹¹. Een factor 2 erbij maakt de exponent 1 hoger."},
 {id:'bij14',rtti:"I",ld:"machtdeel",type:"mc",q:"Je vouwt een blad papier steeds dubbel. Na n keer vouwen heb je 2ⁿ lagen. Wat betekent 2⁰ = 1 hier?",opts:["Als je niet vouwt, heb je één laag.", "Als je niet vouwt, heb je geen papier.", "Je kunt maar één keer vouwen.", "Na één keer vouwen heb je één laag."],a:0,uitleg:"n = 0 betekent: nul keer gevouwen. Er ligt dan gewoon één laag papier."},
 {id:'bij15',rtti:"I",ld:"omschrijf",type:"mc",q:"Voor een rechthoek geldt A = l · b. De oppervlakte A blijft gelijk en je maakt l twee keer zo groot. Wat gebeurt er met b?",opts:["b wordt twee keer zo klein.", "b wordt twee keer zo groot.", "b blijft gelijk.", "b wordt 2 kleiner."],a:0,uitleg:"b = A : l. Deel je door een getal dat twee keer zo groot is, dan wordt de uitkomst de helft."}
 ]
});
})();
