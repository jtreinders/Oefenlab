/* Vragenbank: Parabolen (wiskunde, havo/vwo leerjaar 3)
   Eigen vragen bij het Parabolenlab. Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit de methode. */
(function(){
const L=['../wiskunde/parabolenlab.html?tab=oefen','Oefen dit in het Parabolenlab'];
TOETSLAB.add({
 id:'parabolen', vak:'wiskunde', titel:"Parabolen", jaren:[3], niveaus:['havo'],
 omschrijving:"Functiewaarden, dal- en bergparabool, top, nulpuntvorm, topvorm en formules opstellen.",
 leerdoelen:[
  {id:'fw',t:'Je kunt functiewaarden berekenen bij kwadratische functies.',lab:L},
  {id:'vorm',t:'Je kunt aan de formule zien of het een dal- of bergparabool is en waar hij de y-as snijdt.',lab:L},
  {id:'top',t:'Je kunt de top van f(x) = ax² + bx + c berekenen.',lab:L},
  {id:'nul',t:'Je kunt bij f(x) = a(x − d)(x − e) de nulpunten en de top berekenen.',lab:L},
  {id:'topvorm',t:'Je kunt de grafiek van f(x) = a(x − p)² + q schetsen.',lab:L},
  {id:'opst',t:'Je kunt formules van parabolen opstellen.',lab:L}
 ],
 vragen:[
  {ld:'fw',type:'getal',q:'f(x) = x² − 3x + 2. Bereken f(−2).',a:12,tol:0.05,uitleg:'(−2)² − 3 · −2 + 2 = 4 + 6 + 2 = 12.',rtti:'T1',fouten:[[0,'Let op: (−2)² = 4 en −3 · −2 = +6.']],id:'par1'},
  {ld:'fw',type:'getal',q:'f(x) = −2x² + 5. Bereken f(3).',a:-13,tol:0.05,uitleg:'−2 · 3² + 5 = −2 · 9 + 5 = −13.',rtti:'T1',fouten:[[41,'Eerst kwadrateren, dan keer −2.']],id:'par2'},
  {ld:'vorm',type:'mc',q:'Welke parabool is een bergparabool?',opts:['y = 3x² − 2x','y = −0,5x² + 4','y = (x − 2)² − 1'],a:1,uitleg:'Bij een negatieve a is het een bergparabool.',rtti:'R',id:'par3'},
  {ld:'vorm',type:'getal',q:'In welk punt snijdt y = 2x² − 7x + 5 de y-as? Geef de y-coördinaat.',a:5,tol:0.05,uitleg:'Bij x = 0 blijft c = 5 over.',rtti:'R',id:'par4'},
  {ld:'top',type:'getal',q:'Bereken de x-coördinaat van de top van f(x) = 2x² − 12x + 3.',a:3,tol:0.05,uitleg:'x-top = −b : 2a = 12 : 4 = 3.',rtti:'T1',fouten:[[-3,'Je vergat het minteken: x = −b : 2a.'],[6,'Deel door 2a, niet door a.']],id:'par5'},
  {ld:'top',type:'getal',q:'Bereken de y-coördinaat van de top van f(x) = x² + 4x − 1.',a:-5,tol:0.05,uitleg:'x-top = −4 : 2 = −2; f(−2) = 4 − 8 − 1 = −5.',rtti:'T1',id:'par6'},
  {ld:'nul',type:'getal',q:'f(x) = 3(x − 1)(x + 5). Bereken de x-coördinaat van de top.',a:-2,tol:0.05,uitleg:'Midden tussen 1 en −5: (1 + −5) : 2 = −2.',rtti:'T1',id:'par7'},
  {ld:'nul',type:'mc',q:'Wat zijn de nulpunten van f(x) = −(x + 4)(x − 6)?',opts:['x = 4 en x = −6','x = −4 en x = 6','x = −1, x = 4 en x = 6'],a:1,uitleg:'Elk haakje is 0: x + 4 = 0 geeft x = −4, x − 6 = 0 geeft x = 6.',rtti:'R',id:'par8'},
  {ld:'topvorm',type:'mc',q:'Wat is de top van y = −2(x + 3)² + 7?',opts:['(3, 7)','(−3, 7)','(−3, −7)'],a:1,uitleg:'Bij a(x − p)² + q is de top (p, q). (x + 3) hoort bij p = −3.',rtti:'R',id:'par9'},
  {ld:'topvorm',type:'jo',q:'y = 0,5(x − 4)² − 2. Juist of onjuist?',rij:[['De parabool is smaller dan y = x².',false],['De top is (4, −2).',true],['Het is een dalparabool.',true]],uitleg:'a = 0,5: breder dan y = x², dalparabool, top (4, −2).',rtti:'R',id:'par10'},
  {ld:'opst',type:'getal',q:'Een parabool heeft nulpunten −1 en 3 en gaat door (0, −6). Bereken a in y = a(x + 1)(x − 3).',a:2,tol:0.05,uitleg:'−6 = a · 1 · −3, dus a = 2.',rtti:'T2',id:'par11'},
  {ld:'opst',type:'getal',q:'Een parabool heeft top (2, 1) en gaat door (4, 9). Bereken a in y = a(x − 2)² + 1.',a:2,tol:0.05,uitleg:'9 = a · 4 + 1, dus a = 2.',rtti:'T2',id:'par12'}
 ]
});
})();
