/* Vragenbank: Kwadratische vergelijkingen (wiskunde, havo/vwo leerjaar 3)
   Eigen vragen bij het lab Kwadratische vergelijkingen. Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit de methode.
   Elke vraag heeft extra versies met dezelfde familie: bij een nieuwe toets kan een andere versie komen (#752).
   Gemaakt met bronnen/toetslab/wiskunde/varianten.py; pas daar aan en draai het opnieuw.
*/
(function(){
const L=['../wiskunde/kwadratische-vergelijkingen/index.html','Oefen dit in het lab Kwadratische vergelijkingen'];
TOETSLAB.add({
 id:'kwadratische-vergelijkingen', vak:'wiskunde', titel:"Kwadratische vergelijkingen", jaren:[3], niveaus:['havo'],
 omschrijving:"Ontbinden, (x + p)² = c en kwadraatafsplitsen, abc-formule en discriminant, methode kiezen, grafieken en contextopgaven.",
 leerdoelen:[
  {id:'factoren',t:'Je kunt kwadratische vergelijkingen oplossen door te ontbinden in factoren.',lab:L},
  {id:'kwadraat',t:'Je kunt vergelijkingen (x + p)² = c oplossen en kwadraatafsplitsen.',lab:L},
  {id:'abc',t:'Je kunt de discriminant berekenen en de abc-formule gebruiken.',lab:L},
  {id:'discr',t:'Je kunt met de discriminant het aantal oplossingen bepalen.',lab:L},
  {id:'methode',t:'Je kunt de handigste oplosmethode kiezen.',lab:L},
  {id:'grafiek',t:'Je kunt de snijpunten van een parabool met de x-as berekenen.',lab:L},
  {id:'context',t:'Je kunt kwadratische vergelijkingen gebruiken in een context.',lab:L}
 ],
 vragen:[
  {ld:'factoren',type:'mc',q:'Los op: x² − x − 2 = 0.',opts:['x = −1 of x = 2','x = −2 of x = 1','x = −2 of x = −1'],a:0,uitleg:'Ontbinden: (x + 1)(x − 2) = 0, dus x = −1 of x = 2.',rtti:'T1',id:'kwa1',familie:'kwa1'},
  {ld:'factoren',type:'mc',q:'Los op: x² + x − 2 = 0.',opts:['x = −2 of x = 1','x = −1 of x = 2','x = −2 of x = −1'],a:0,uitleg:'Ontbinden: (x + 2)(x − 1) = 0, dus x = −2 of x = 1.',rtti:'T1',id:'kwa1-2',familie:'kwa1'},
  {ld:'factoren',type:'mc',q:'Los op: x² + 3x − 10 = 0.',opts:['x = −5 of x = 2','x = −2 of x = 5','x = 2 of x = 5'],a:0,uitleg:'Ontbinden: (x − 2)(x + 5) = 0, dus x = −5 of x = 2.',rtti:'T1',id:'kwa1-3',familie:'kwa1'},
  {ld:'factoren',type:'mc',q:'Los op: x² + x − 2 = 0.',opts:['x = −2 of x = 1','x = −1 of x = 2','x = 1 of x = 2'],a:0,uitleg:'Ontbinden: (x − 1)(x + 2) = 0, dus x = −2 of x = 1.',rtti:'T1',id:'kwa1-4',familie:'kwa1'},
  {ld:'factoren',type:'mc',q:'Los op: x² − 7x + 12 = 0.',opts:['x = 3 of x = 4','x = −4 of x = −3','x = −4 of x = 3'],a:0,uitleg:'Ontbinden: (x − 3)(x − 4) = 0, dus x = 3 of x = 4.',rtti:'T1',id:'kwa1-5',familie:'kwa1'},
  {ld:'factoren',type:'mc',q:'Los op: 2x² − 10x = 0.',opts:['x = 0 of x = 5','x = 5','x = −5 of x = 0'],a:0,uitleg:'x buiten haakjes: 2x(x − 5) = 0, dus x = 0 of x = 5. Deel nooit door x: dan verlies je x = 0.',rtti:'T1',id:'kwa2',familie:'kwa2'},
  {ld:'factoren',type:'mc',q:'Los op: 3x² − 3x = 0.',opts:['x = 0 of x = 1','x = 1','x = −1 of x = 0'],a:0,uitleg:'x buiten haakjes: 3x(x − 1) = 0, dus x = 0 of x = 1. Deel nooit door x: dan verlies je x = 0.',rtti:'T1',id:'kwa2-2',familie:'kwa2'},
  {ld:'factoren',type:'mc',q:'Los op: x² − 5x = 0.',opts:['x = 0 of x = 5','x = 5','x = −5 of x = 0'],a:0,uitleg:'x buiten haakjes: x(x − 5) = 0, dus x = 0 of x = 5. Deel nooit door x: dan verlies je x = 0.',rtti:'T1',id:'kwa2-3',familie:'kwa2'},
  {ld:'factoren',type:'mc',q:'Los op: x² + 2x = 0.',opts:['x = −2 of x = 0','x = −2','x = 0 of x = 2'],a:0,uitleg:'x buiten haakjes: x(x + 2) = 0, dus x = 0 of x = −2. Deel nooit door x: dan verlies je x = 0.',rtti:'T1',id:'kwa2-4',familie:'kwa2'},
  {ld:'factoren',type:'mc',q:'Los op: 2x² − 4x = 0.',opts:['x = 0 of x = 2','x = 2','x = −2 of x = 0'],a:0,uitleg:'x buiten haakjes: 2x(x − 2) = 0, dus x = 0 of x = 2. Deel nooit door x: dan verlies je x = 0.',rtti:'T1',id:'kwa2-5',familie:'kwa2'},
  {ld:'kwadraat',type:'mc',q:'Los op: (x + 1)² = 9.',opts:['x = −4 of x = 2','x = 2','x = −2 of x = 4'],a:0,uitleg:'x + 1 = 3 of x + 1 = −3. Dus x = −4 of x = 2.',rtti:'T1',id:'kwa3',familie:'kwa3'},
  {ld:'kwadraat',type:'mc',q:'Los op: (x + 2)² = 16.',opts:['x = −6 of x = 2','x = 2','x = −2 of x = 6'],a:0,uitleg:'x + 2 = 4 of x + 2 = −4. Dus x = −6 of x = 2.',rtti:'T1',id:'kwa3-2',familie:'kwa3'},
  {ld:'kwadraat',type:'mc',q:'Los op: (x − 4)² = 16.',opts:['x = 0 of x = 8','x = 8','x = −8 of x = 0'],a:0,uitleg:'x − 4 = 4 of x − 4 = −4. Dus x = 0 of x = 8.',rtti:'T1',id:'kwa3-3',familie:'kwa3'},
  {ld:'kwadraat',type:'mc',q:'Los op: (x − 5)² = 25.',opts:['x = 0 of x = 10','x = 10','x = −10 of x = 0'],a:0,uitleg:'x − 5 = 5 of x − 5 = −5. Dus x = 0 of x = 10.',rtti:'T1',id:'kwa3-4',familie:'kwa3'},
  {ld:'kwadraat',type:'mc',q:'Los op: (x + 4)² = 16.',opts:['x = −8 of x = 0','x = 0','x = 0 of x = 8'],a:0,uitleg:'x + 4 = 4 of x + 4 = −4. Dus x = −8 of x = 0.',rtti:'T1',id:'kwa3-5',familie:'kwa3'},
  {ld:'kwadraat',type:'mc',q:'Los exact op met kwadraatafsplitsen: x² + 10x − 1 = 0.',opts:['x = −5 + √26 of x = −5 − √26','x = 5 + √26 of x = 5 − √26','x = −5 + √24 of x = −5 − √24'],a:0,uitleg:'(x + 5)² − 25 − 1 = 0 → (x + 5)² = 26 → x = −5 + √26 of x = −5 − √26.',rtti:'T1',id:'kwa4',familie:'kwa4'},
  {ld:'kwadraat',type:'mc',q:'Los exact op met kwadraatafsplitsen: x² − 4x + 1 = 0.',opts:['x = 2 + √3 of x = 2 − √3','x = −2 + √3 of x = −2 − √3','x = 2 + √5 of x = 2 − √5'],a:0,uitleg:'(x − 2)² − 4 + 1 = 0 → (x − 2)² = 3 → x = 2 + √3 of x = 2 − √3.',rtti:'T1',id:'kwa4-2',familie:'kwa4'},
  {ld:'kwadraat',type:'mc',q:'Los exact op met kwadraatafsplitsen: x² − 2x − 2 = 0.',opts:['x = 1 + √3 of x = 1 − √3','x = −1 + √3 of x = −1 − √3','x = 1 + 3 of x = 1 − 3'],a:0,uitleg:'(x − 1)² − 1 − 2 = 0 → (x − 1)² = 3 → x = 1 + √3 of x = 1 − √3.',rtti:'T1',id:'kwa4-3',familie:'kwa4'},
  {ld:'kwadraat',type:'mc',q:'Los exact op met kwadraatafsplitsen: x² + 2x − 5 = 0.',opts:['x = −1 + √6 of x = −1 − √6','x = 1 + √6 of x = 1 − √6','x = −1 + 6 of x = −1 − 6'],a:0,uitleg:'(x + 1)² − 1 − 5 = 0 → (x + 1)² = 6 → x = −1 + √6 of x = −1 − √6.',rtti:'T1',id:'kwa4-4',familie:'kwa4'},
  {ld:'kwadraat',type:'mc',q:'Los exact op met kwadraatafsplitsen: x² + 8x − 1 = 0.',opts:['x = −4 + √17 of x = −4 − √17','x = 4 + √17 of x = 4 − √17','x = −4 + √15 of x = −4 − √15'],a:0,uitleg:'(x + 4)² − 16 − 1 = 0 → (x + 4)² = 17 → x = −4 + √17 of x = −4 − √17.',rtti:'T1',id:'kwa4-5',familie:'kwa4'},
  {ld:'abc',type:'getal',q:'Bereken de discriminant van 3x² − 6x + 3 = 0.',a:0,tol:0.05,uitleg:'D = b² − 4ac = (−6)² − 4 · 3 · 3 = 0.',rtti:'T1',fouten:[[72,'Let op: min 4ac.']],id:'kwa5',familie:'kwa5'},
  {ld:'abc',type:'getal',q:'Bereken de discriminant van 3x² + 3x + 2 = 0.',a:-15,tol:0.05,uitleg:'D = b² − 4ac = (3)² − 4 · 3 · 2 = −15.',rtti:'T1',fouten:[[33,'Let op: min 4ac.']],id:'kwa5-2',familie:'kwa5'},
  {ld:'abc',type:'getal',q:'Bereken de discriminant van 2x² + 2x + 1 = 0.',a:-4,tol:0.05,uitleg:'D = b² − 4ac = (2)² − 4 · 2 · 1 = −4.',rtti:'T1',fouten:[[12,'Let op: min 4ac.']],id:'kwa5-3',familie:'kwa5'},
  {ld:'abc',type:'getal',q:'Bereken de discriminant van 3x² − 4x + 3 = 0.',a:-20,tol:0.05,uitleg:'D = b² − 4ac = (−4)² − 4 · 3 · 3 = −20.',rtti:'T1',fouten:[[52,'Let op: min 4ac.']],id:'kwa5-4',familie:'kwa5'},
  {ld:'abc',type:'getal',q:'Bereken de discriminant van 3x² − 7x − 1 = 0.',a:61,tol:0.05,uitleg:'D = b² − 4ac = (−7)² − 4 · 3 · −1 = 61.',rtti:'T1',fouten:[[37,'Let op: min 4ac.']],id:'kwa5-5',familie:'kwa5'},
  {ld:'abc',type:'getal',q:'Los op met de abc-formule: −2x² + 3x + 1 = 0. Geef de grootste oplossing op twee decimalen.',a:1.78,tol:0.005,uitleg:'D = 17; x = (−3 ± √17) : −4; x ≈ −0,28 of x ≈ 1,78.',rtti:'T1',id:'kwa6',familie:'kwa6'},
  {ld:'abc',type:'getal',q:'Los op met de abc-formule: −2x² − 4x + 3 = 0. Geef de grootste oplossing op twee decimalen.',a:0.58,tol:0.005,uitleg:'D = 40; x = (4 ± √40) : −4; x ≈ −2,58 of x ≈ 0,58.',rtti:'T1',id:'kwa6-2',familie:'kwa6'},
  {ld:'abc',type:'getal',q:'Los op met de abc-formule: x² + 7x + 1 = 0. Geef de grootste oplossing op twee decimalen.',a:-0.15,tol:0.005,uitleg:'D = 45; x = (−7 ± √45) : 2; x ≈ −6,85 of x ≈ −0,15.',rtti:'T1',id:'kwa6-3',familie:'kwa6'},
  {ld:'abc',type:'getal',q:'Los op met de abc-formule: −2x² + 5x − 1 = 0. Geef de grootste oplossing op twee decimalen.',a:2.28,tol:0.005,uitleg:'D = 17; x = (−5 ± √17) : −4; x ≈ 0,22 of x ≈ 2,28.',rtti:'T1',id:'kwa6-4',familie:'kwa6'},
  {ld:'abc',type:'getal',q:'Los op met de abc-formule: −2x² − 2x + 2 = 0. Geef de grootste oplossing op twee decimalen.',a:0.62,tol:0.005,uitleg:'D = 20; x = (2 ± √20) : −4; x ≈ −1,62 of x ≈ 0,62.',rtti:'T1',id:'kwa6-5',familie:'kwa6'},
  {ld:'discr',type:'mc',q:'Hoeveel oplossingen heeft 2x² − 6x + 5 = 0?',opts:['geen','één','twee'],a:0,uitleg:'D = -4. D > 0: twee; D = 0: één; D < 0: geen.',rtti:'T1',id:'kwa7',familie:'kwa7'},
  {ld:'discr',type:'mc',q:'Hoeveel oplossingen heeft −x² + 6x − 9 = 0?',opts:['geen','één','twee'],a:1,uitleg:'D = 0. D > 0: twee; D = 0: één; D < 0: geen.',rtti:'T1',id:'kwa7-2',familie:'kwa7'},
  {ld:'discr',type:'mc',q:'Hoeveel oplossingen heeft 2x² − 16x + 32 = 0?',opts:['geen','één','twee'],a:1,uitleg:'D = 0. D > 0: twee; D = 0: één; D < 0: geen.',rtti:'T1',id:'kwa7-3',familie:'kwa7'},
  {ld:'discr',type:'mc',q:'Hoeveel oplossingen heeft −x² + 4x − 4 = 0?',opts:['geen','één','twee'],a:1,uitleg:'D = 0. D > 0: twee; D = 0: één; D < 0: geen.',rtti:'T1',id:'kwa7-4',familie:'kwa7'},
  {ld:'discr',type:'mc',q:'Hoeveel oplossingen heeft x² − 3x − 2 = 0?',opts:['geen','één','twee'],a:2,uitleg:'D = 17. D > 0: twee; D = 0: één; D < 0: geen.',rtti:'T1',id:'kwa7-5',familie:'kwa7'},
  {ld:'methode',type:'mc',q:'Welke methode is het handigst voor x² + 6x − 7 = 0?',opts:['direct aflezen: een product is 0','worteltrekken','ontbinden in factoren','de abc-formule'],a:2,uitleg:'Product = 0: aflezen. Alleen x²: worteltrekken. Mooie getallen: ontbinden. Anders: abc-formule.',rtti:'I',id:'kwa8',familie:'kwa8'},
  {ld:'methode',type:'mc',q:'Welke methode is het handigst voor (x − 3)(x + 5) = 0?',opts:['direct aflezen: een product is 0','worteltrekken','ontbinden in factoren','de abc-formule'],a:0,uitleg:'Product = 0: aflezen. Alleen x²: worteltrekken. Mooie getallen: ontbinden. Anders: abc-formule.',rtti:'I',id:'kwa8-2',familie:'kwa8'},
  {ld:'methode',type:'mc',q:'Welke methode is het handigst voor 3x² − 7x + 1 = 0?',opts:['direct aflezen: een product is 0','worteltrekken','ontbinden in factoren','de abc-formule'],a:3,uitleg:'Product = 0: aflezen. Alleen x²: worteltrekken. Mooie getallen: ontbinden. Anders: abc-formule.',rtti:'I',id:'kwa8-3',familie:'kwa8'},
  {ld:'methode',type:'mc',q:'Welke methode is het handigst voor x² = 20?',opts:['direct aflezen: een product is 0','worteltrekken','ontbinden in factoren','de abc-formule'],a:1,uitleg:'Product = 0: aflezen. Alleen x²: worteltrekken. Mooie getallen: ontbinden. Anders: abc-formule.',rtti:'I',id:'kwa8-4',familie:'kwa8'},
  {ld:'grafiek',type:'mc',q:'Waar snijdt de grafiek van y = x² − 3x − 10 de x-as?',opts:['(−2, 0) en (5, 0)','(−5, 0) en (2, 0)','(0, −10)'],a:0,uitleg:'Los op: x² − 3x − 10 = 0 → (x − 5)(x + 2) = 0 → x = 5 of x = −2.',rtti:'T1',id:'kwa9',familie:'kwa9'},
  {ld:'grafiek',type:'mc',q:'Waar snijdt de grafiek van y = x² − x − 20 de x-as?',opts:['(−4, 0) en (5, 0)','(−5, 0) en (4, 0)','(0, −20)'],a:0,uitleg:'Los op: x² − x − 20 = 0 → (x − 5)(x + 4) = 0 → x = 5 of x = −4.',rtti:'T1',id:'kwa9-2',familie:'kwa9'},
  {ld:'grafiek',type:'mc',q:'Waar snijdt de grafiek van y = x² + 4x + 3 de x-as?',opts:['(−3, 0) en (−1, 0)','(1, 0) en (3, 0)','(0, 3)'],a:0,uitleg:'Los op: x² + 4x + 3 = 0 → (x + 1)(x + 3) = 0 → x = −1 of x = −3.',rtti:'T1',id:'kwa9-3',familie:'kwa9'},
  {ld:'grafiek',type:'mc',q:'Waar snijdt de grafiek van y = x² + 3x − 4 de x-as?',opts:['(−4, 0) en (1, 0)','(−1, 0) en (4, 0)','(0, −4)'],a:0,uitleg:'Los op: x² + 3x − 4 = 0 → (x + 4)(x − 1) = 0 → x = −4 of x = 1.',rtti:'T1',id:'kwa9-4',familie:'kwa9'},
  {ld:'grafiek',type:'mc',q:'Waar snijdt de grafiek van y = x² + 4x − 5 de x-as?',opts:['(−5, 0) en (1, 0)','(−1, 0) en (5, 0)','(0, −5)'],a:0,uitleg:'Los op: x² + 4x − 5 = 0 → (x − 1)(x + 5) = 0 → x = 1 of x = −5.',rtti:'T1',id:'kwa9-5',familie:'kwa9'},
  {ld:'context',type:'getal',q:'Een bal wordt omhoog geschoten. De hoogte is h = −5t² + 30t (h in meter, t in seconden). Na hoeveel seconden is de bal weer op de grond?',a:6.0,tol:0.05,uitleg:'−5t² + 30t = 0 → −5t(t − 6) = 0 → t = 0 of t = 6. Op de grond na 6 s.',rtti:'T2',eenheid:'s',id:'kwa10',familie:'kwa10'},
  {ld:'context',type:'getal',q:'Een bal wordt omhoog geschoten. De hoogte is h = −5t² + 25t (h in meter, t in seconden). Na hoeveel seconden is de bal weer op de grond?',a:5.0,tol:0.05,uitleg:'−5t² + 25t = 0 → −5t(t − 5) = 0 → t = 0 of t = 5. Op de grond na 5 s.',rtti:'T2',eenheid:'s',id:'kwa10-2',familie:'kwa10'},
  {ld:'context',type:'getal',q:'Een bal wordt omhoog geschoten. De hoogte is h = −5t² + 10t (h in meter, t in seconden). Na hoeveel seconden is de bal weer op de grond?',a:2.0,tol:0.05,uitleg:'−5t² + 10t = 0 → −5t(t − 2) = 0 → t = 0 of t = 2. Op de grond na 2 s.',rtti:'T2',eenheid:'s',id:'kwa10-3',familie:'kwa10'},
  {ld:'context',type:'getal',q:'Een bal wordt omhoog geschoten. De hoogte is h = −5t² + 20t (h in meter, t in seconden). Na hoeveel seconden is de bal weer op de grond?',a:4.0,tol:0.05,uitleg:'−5t² + 20t = 0 → −5t(t − 4) = 0 → t = 0 of t = 4. Op de grond na 4 s.',rtti:'T2',eenheid:'s',id:'kwa10-4',familie:'kwa10'},
  {ld:'context',type:'getal',q:'Een bal wordt omhoog geschoten. De hoogte is h = −5t² + 15t (h in meter, t in seconden). Na hoeveel seconden is de bal weer op de grond?',a:3.0,tol:0.05,uitleg:'−5t² + 15t = 0 → −5t(t − 3) = 0 → t = 0 of t = 3. Op de grond na 3 s.',rtti:'T2',eenheid:'s',id:'kwa10-5',familie:'kwa10'},
  {ld:'context',type:'getal',q:'Een rechthoekig grasveld is 3 m langer dan breed. De oppervlakte is 28 m². Hoe breed is het veld?',a:4,tol:0.05,uitleg:'x(x + 3) = 28 → x² + 3x − 28 = 0 → (x − 4)(x + 7) = 0 → x = 4 (een negatieve breedte kan niet).',rtti:'T2',eenheid:'m',id:'kwa11',familie:'kwa11'},
  {ld:'context',type:'getal',q:'Een rechthoekig grasveld is 2 m langer dan breed. De oppervlakte is 24 m². Hoe breed is het veld?',a:4,tol:0.05,uitleg:'x(x + 2) = 24 → x² + 2x − 24 = 0 → (x − 4)(x + 6) = 0 → x = 4 (een negatieve breedte kan niet).',rtti:'T2',eenheid:'m',id:'kwa11-2',familie:'kwa11'},
  {ld:'context',type:'getal',q:'Een rechthoekig grasveld is 3 m langer dan breed. De oppervlakte is 70 m². Hoe breed is het veld?',a:7,tol:0.05,uitleg:'x(x + 3) = 70 → x² + 3x − 70 = 0 → (x − 7)(x + 10) = 0 → x = 7 (een negatieve breedte kan niet).',rtti:'T2',eenheid:'m',id:'kwa11-3',familie:'kwa11'},
  {ld:'context',type:'getal',q:'Een rechthoekig grasveld is 2 m langer dan breed. De oppervlakte is 15 m². Hoe breed is het veld?',a:3,tol:0.05,uitleg:'x(x + 2) = 15 → x² + 2x − 15 = 0 → (x − 3)(x + 5) = 0 → x = 3 (een negatieve breedte kan niet).',rtti:'T2',eenheid:'m',id:'kwa11-4',familie:'kwa11'},
  {ld:'context',type:'getal',q:'Een rechthoekig grasveld is 4 m langer dan breed. De oppervlakte is 32 m². Hoe breed is het veld?',a:4,tol:0.05,uitleg:'x(x + 4) = 32 → x² + 4x − 32 = 0 → (x − 4)(x + 8) = 0 → x = 4 (een negatieve breedte kan niet).',rtti:'T2',eenheid:'m',id:'kwa11-5',familie:'kwa11'}
 ]
});
})();
