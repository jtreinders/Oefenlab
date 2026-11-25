/* Vragenbank: Herleiden (wiskunde, havo/vwo leerjaar 3)
   Eigen vragen bij het Herleidlab. Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit de methode. */
(function(){
const L=['../wiskunde/herleidlab.html?tab=oefen','Oefen dit in het Herleidlab'];
TOETSLAB.add({
 id:'herleiden', vak:'wiskunde', titel:"Herleiden", jaren:[3], niveaus:['havo'],
 omschrijving:"Haakjes wegwerken, merkwaardige producten, breuken met letters, gebroken vergelijkingen, wortels en kwadraatafsplitsen.",
 leerdoelen:[
  {id:'haak',t:'Je kunt haakjes wegwerken.',lab:L},
  {id:'twee',t:'Je kunt twee haakjes uitwerken.',lab:L},
  {id:'merk',t:'Je kunt merkwaardige producten gebruiken.',lab:L},
  {id:'breuk',t:'Je kunt breuken met letters vereenvoudigen.',lab:L},
  {id:'gebr',t:'Je kunt gebroken vergelijkingen oplossen.',lab:L},
  {id:'wortel',t:'Je kunt wortels herleiden.',lab:L},
  {id:'wvgl',t:'Je kunt wortelvergelijkingen oplossen.',lab:L},
  {id:'afspl',t:'Je kunt kwadraatafsplitsen.',lab:L}
 ],
 vragen:[
  {ld:'haak',type:'mc',q:'−3(x − 4) = …',opts:['−3x − 12','−3x + 12','3x − 12'],a:1,uitleg:'−3 · −4 = +12.',rtti:'T1',id:'her1'},
  {ld:'twee',type:'mc',q:'(x + 2)(x − 5) = …',opts:['x² − 3x − 10','x² − 10','x² + 3x − 10'],a:0,uitleg:'x² − 5x + 2x − 10.',rtti:'T1',id:'her2'},
  {ld:'merk',type:'mc',q:'(x + 3)² = …',opts:['x² + 9','x² + 6x + 9','x² + 3x + 9'],a:1,uitleg:'(a + b)² = a² + 2ab + b².',rtti:'T1',id:'her3'},
  {ld:'merk',type:'mc',q:'(x + 7)(x − 7) = …',opts:['x² − 49','x² + 49','x² − 14x − 49'],a:0,uitleg:'(a + b)(a − b) = a² − b².',rtti:'T1',id:'her4'},
  {ld:'breuk',type:'mc',q:'(x² − 9) / (x − 3) = …',opts:['x − 3','x + 3','x − 9'],a:1,uitleg:'x² − 9 = (x + 3)(x − 3).',rtti:'T1',id:'her5'},
  {ld:'gebr',type:'getal',q:'Los op: 18 / x = 4.',a:4.5,tol:0.05,uitleg:'4x = 18, x = 4,5.',rtti:'T1',id:'her6'},
  {ld:'gebr',type:'getal',q:'Los op: 20 / (x + 2) = 4.',a:3,tol:0.05,uitleg:'4(x + 2) = 20, x + 2 = 5, x = 3.',rtti:'T1',id:'her7'},
  {ld:'wortel',type:'mc',q:'√72 = …',opts:['6√2','2√6','3√8'],a:0,uitleg:'72 = 36 · 2, √36 = 6.',rtti:'T1',id:'her8'},
  {ld:'wortel',type:'mc',q:'6 / √3 = …',opts:['2√3','3√2','√2'],a:0,uitleg:'6√3 / 3 = 2√3.',rtti:'T1',id:'her9'},
  {ld:'wvgl',type:'getal',q:'Los op: √(x + 3) = 5.',a:22,tol:0.05,uitleg:'x + 3 = 25, x = 22.',rtti:'T1',id:'her10'},
  {ld:'wvgl',type:'mc',q:'√(x + 1) = −4. Wat is de oplossing?',opts:['x = 15','x = 17','geen oplossing'],a:2,uitleg:'Een wortel is nooit negatief.',rtti:'I',id:'her11'},
  {ld:'afspl',type:'getal',q:'x² + 8x + 5 = (x + 4)² + q. Bereken q.',a:-11,tol:0.05,uitleg:'(x + 4)² = x² + 8x + 16; 5 − 16 = −11.',rtti:'T1',id:'her12'}
 ]
});
})();
