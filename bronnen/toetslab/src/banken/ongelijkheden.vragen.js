/* Vragenbank: Ongelijkheden (wiskunde, havo/vwo leerjaar 3)
   Eigen vragen bij het Ongelijkhedenlab. Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit de methode. */
(function(){
const L=['../wiskunde/ongelijkhedenlab.html?tab=oefen','Oefen dit in het Ongelijkhedenlab'];
TOETSLAB.add({
 id:'ongelijkheden', vak:'wiskunde', titel:"Ongelijkheden", jaren:[3], niveaus:['havo'],
 omschrijving:"Lineaire en kwadratische ongelijkheden, intervalnotatie, aflezen bij grafieken en bijzondere ongelijkheden.",
 leerdoelen:[
  {id:'lin',t:'Je kunt lineaire ongelijkheden oplossen.',lab:L},
  {id:'int',t:'Je kunt de intervalnotatie gebruiken.',lab:L},
  {id:'graf',t:'Je kunt oplossingen aflezen bij grafieken.',lab:L},
  {id:'kw',t:'Je kunt kwadratische ongelijkheden oplossen.',lab:L},
  {id:'bijz',t:'Je kunt bijzondere ongelijkheden oplossen.',lab:L}
 ],
 vragen:[
  {ld:'lin',type:'mc',q:'Los op: −2x + 3 < 9.',opts:['x < −3','x > −3','x > 3'],a:1,uitleg:'−2x < 6; delen door −2: teken om: x > −3.',rtti:'T1',id:'ong1'},
  {ld:'lin',type:'mc',q:'Los op: 5x − 4 ≥ 2x + 8.',opts:['x ≥ 4','x ≤ 4','x ≥ 12'],a:0,uitleg:'3x ≥ 12, x ≥ 4.',rtti:'T1',id:'ong2'},
  {ld:'int',type:'mc',q:'Welk interval hoort bij −2 < x ≤ 5?',opts:['[−2, 5]','⟨−2, 5]','⟨−2, 5⟩'],a:1,uitleg:'−2 doet niet mee (⟨), 5 wel (]).',rtti:'R',id:'ong3'},
  {ld:'graf',type:'mc',q:'f en g snijden elkaar bij x = −1 en x = 2; tussen die waarden ligt f onder g. Los op: f(x) < g(x).',opts:['x < −1 ∨ x > 2','−1 < x < 2','−1 ≤ x ≤ 2'],a:1,uitleg:'Waar f onder g ligt: tussen de snijpunten, grenzen open.',rtti:'T1',id:'ong4'},
  {ld:'kw',type:'mc',q:'Los op: x² − x − 6 < 0.',opts:['−2 < x < 3','x < −2 ∨ x > 3','x < 3'],a:0,uitleg:'Nulpunten −2 en 3; dalparabool ligt ertussen onder de x-as.',rtti:'T1',id:'ong5'},
  {ld:'kw',type:'mc',q:'Los op: x² − 4x ≥ 0.',opts:['0 ≤ x ≤ 4','x ≤ 0 ∨ x ≥ 4','x ≥ 4'],a:1,uitleg:'Nulpunten 0 en 4; dalparabool boven de x-as buiten de nulpunten.',rtti:'T1',id:'ong6'},
  {ld:'bijz',type:'mc',q:'Los op: x² + 5 > 0.',opts:['elke x','geen enkele x','x > −5'],a:0,uitleg:'x² + 5 is altijd minstens 5.',rtti:'I',id:'ong7'},
  {ld:'bijz',type:'mc',q:'Los op: (x − 2)² > 0.',opts:['elke x','x ≠ 2','x > 2'],a:1,uitleg:'Het kwadraat is alleen 0 bij x = 2.',rtti:'I',id:'ong8'},
  {ld:'bijz',type:'mc',q:'Los exact op: x² < 12.',opts:['x < 2√3','−2√3 < x < 2√3','x < −2√3 ∨ x > 2√3'],a:1,uitleg:'√12 = 2√3; tussen −2√3 en 2√3.',rtti:'T1',id:'ong9'}
 ]
});
})();
