/* Vragenbank: Rekenen met letters (wiskunde, havo leerjaar 2)
   Eigen vragen bij Rekenen met letters (wiskunde/letterslab.html): gelijksoortige termen, termen vermenigvuldigen,
   haakjes wegwerken, machten, breuken met letters en de wetenschappelijke notatie. Geen tekst uit een methode.
   Velden: zie banken/LEESMIJ.txt. */
(function(){
const L=['../wiskunde/letterslab.html?tab=uitleg','Oefen dit bij Rekenen met letters'];
TOETSLAB.add({
 id:'rekenen-met-letters', vak:'wiskunde', titel:'Rekenen met letters', jaren:[2], niveaus:['havo'],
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
 ],
 vragen:[
  /* termen */
  {id:'rml01',rtti:'R',ld:'termen',type:'mc',q:'4p + 7p − 3p = …',opts:['8p','14p','8p³','11p − 3p'],a:0,uitleg:'Alle termen hebben p: 4 + 7 − 3 = 8.'},
  {id:'rml02',rtti:'T1',ld:'termen',type:'mc',q:'5a + 2b − 2a + 4b = …',opts:['3a + 6b','9ab','7a + 6b','3a + 2b'],a:0,ftag:{1:'soort'},uitleg:'a-termen: 5 − 2 = 3. b-termen: 2 + 4 = 6.'},
  {id:'rml03',rtti:'T1',ld:'termen',type:'mc',q:'Welke formule kun je niet korter schrijven?',opts:['3a² + 2a','3a + 2a','4b − b','2ab + 5ab'],a:0,ftag:{1:'soort',2:'soort',3:'soort'},uitleg:'a² en a zijn niet gelijksoortig.'},
  {id:'rml04',rtti:'T2',ld:'termen',type:'mc',q:'2x² + 3x − x² + 4x = …',opts:['x² + 7x','8x³','x² + 7x²','3x² + 7x'],a:0,ftag:{1:'soort',2:'soort'},uitleg:'x²-termen: 2 − 1 = 1. x-termen: 3 + 4 = 7.'},
  /* product */
  {id:'rml05',rtti:'R',ld:'product',type:'mc',q:'3a · 5b = …',opts:['15ab','8ab','15a + b','35ab'],a:0,uitleg:'Getallen keer elkaar: 3 · 5 = 15. Letters erachter.'},
  {id:'rml06',rtti:'T1',ld:'product',type:'mc',q:'4x · 2x = …',opts:['8x²','8x','6x²','42x'],a:0,ftag:{1:'exp'},uitleg:'x · x = x². 4 · 2 = 8.'},
  {id:'rml07',rtti:'T1',ld:'product',type:'mc',q:'−2a · 3ab = …',opts:['−6a²b','6a²b','−6ab','1a²b'],a:0,uitleg:'−2 · 3 = −6 en a · a · b = a²b.'},
  /* haakjes */
  {id:'rml08',rtti:'R',ld:'haakjes',type:'mc',q:'a(b + 4) = …',opts:['ab + 4a','ab + 4','a + b + 4','4ab'],a:0,uitleg:'a keer b en a keer 4.'},
  {id:'rml09',rtti:'T1',ld:'haakjes',type:'mc',q:'−3(2p − 5) = …',opts:['−6p + 15','−6p − 15','6p − 15','−6p − 5'],a:0,uitleg:'−3 · −5 = +15.'},
  {id:'rml10',rtti:'T2',ld:'haakjes',type:'mc',q:'2(a + 3) − 4(a − 1) = …',opts:['−2a + 10','−2a + 2','6a + 10','−2a + 7'],a:0,uitleg:'2a + 6 − 4a + 4 = −2a + 10.'},
  {id:'rml11',rtti:'T1',ld:'haakjes',type:'mc',q:'2a(3a − b) = …',opts:['6a² − 2ab','6a − 2ab','5a² − 2ab','6a² − b'],a:0,ftag:{1:'exp'},uitleg:'2a · 3a = 6a² en 2a · −b = −2ab.'},
  /* machten */
  {id:'rml12',rtti:'R',ld:'machten',type:'mc',q:'a⁵ · a² = …',opts:['a⁷','a¹⁰','2a⁷','a³'],a:0,ftag:{1:'exp'},uitleg:'Keer: exponenten optellen. 5 + 2 = 7.'},
  {id:'rml13',rtti:'T1',ld:'machten',type:'mc',q:'(x⁴)³ = …',opts:['x¹²','x⁷','3x⁴','x⁶⁴'],a:0,ftag:{1:'exp'},uitleg:'Macht van een macht: 4 · 3 = 12.'},
  {id:'rml14',rtti:'T1',ld:'machten',type:'mc',q:'(3a)² = …',opts:['9a²','3a²','6a²','9a'],a:0,uitleg:'Ook 3 gaat tot de macht: 3² = 9.'},
  {id:'rml15',rtti:'T2',ld:'machten',type:'jo',q:'Juist of onjuist?',rij:[['b³ + b³ = 2b³',true],['b³ + b³ = b⁶',false],['b³ · b³ = b⁶',true],['b² + b³ = b⁵',false]],p:2,ftag:'exp',uitleg:'Bij plus blijft de exponent gelijk. b² + b³ kun je niet korter schrijven.'},
  /* breuken */
  {id:'rml16',rtti:'R',ld:'breuken',type:'mc',q:'2a/7 + 3a/7 = …',opts:['5a/7','5a/14','6a/7','5a²/7'],a:0,uitleg:'Gelijknamig: tel de tellers op, de noemer blijft.'},
  {id:'rml17',rtti:'T1',ld:'breuken',type:'mc',q:'a/4 + a/2 = …',opts:['3a/4','2a/6','a/6','2a/4'],a:0,uitleg:'a/2 = 2a/4. 2a/4 + a/4 = 3a/4.'},
  {id:'rml18',rtti:'T2',ld:'breuken',type:'mc',q:'3a/2 · 4/a = …',opts:['6','12a/2a','6a','7/2'],a:0,uitleg:'12a/2a: a valt weg, 12 : 2 = 6.'},
  /* wetenschappelijke notatie */
  {id:'rml19',rtti:'R',ld:'wetnot',type:'mc',q:'Hoe schrijf je 3 200 000 in de wetenschappelijke notatie?',opts:['3,2 · 10⁶','32 · 10⁵','3,2 · 10⁵','0,32 · 10⁷'],a:0,uitleg:'Het getal voor de 10-macht ligt tussen 1 en 10. De komma schuift 6 plaatsen.'},
  {id:'rml20',rtti:'T1',ld:'wetnot',type:'mc',q:'Hoe schrijf je 0,0006 in de wetenschappelijke notatie?',opts:['6 · 10⁻⁴','6 · 10⁴','6 · 10⁻³','0,6 · 10⁻³'],a:0,uitleg:'De komma schuift 4 plaatsen naar rechts: exponent −4.'},
  {id:'rml21',rtti:'T2',ld:'wetnot',type:'mc',q:'(5 · 10³) · (4 · 10⁵) = …',opts:['2 · 10⁹','20 · 10⁸','2 · 10⁸','9 · 10⁸'],a:0,uitleg:'5 · 4 = 20 en 10³ · 10⁵ = 10⁸. 20 · 10⁸ = 2 · 10⁹.'},
 ]
});
})();
