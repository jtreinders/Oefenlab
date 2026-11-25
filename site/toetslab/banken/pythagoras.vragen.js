/* Vragenbank: Stelling van Pythagoras (wiskunde, havo/vwo leerjaar 3)
   Eigen vragen bij het Pythagoraslab. Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit de methode. */
(function(){
const L=['../wiskunde/pythagoraslab.html?tab=oefen','Oefen dit in het Pythagoraslab'];
TOETSLAB.add({
 id:'pythagoras', vak:'wiskunde', titel:"Stelling van Pythagoras", jaren:[3], niveaus:['havo'],
 omschrijving:"Schuine zijde en rechthoekszijde berekenen, controleren of een driehoek rechthoekig is, toepassen in het vlak en in de ruimte.",
 leerdoelen:[
  {id:'schuin',t:'Je kunt de schuine zijde aanwijzen en de stelling opschrijven.',lab:L},
  {id:'c',t:'Je kunt de schuine zijde berekenen.',lab:L},
  {id:'a',t:'Je kunt een rechthoekszijde berekenen.',lab:L},
  {id:'recht',t:'Je kunt controleren of een driehoek rechthoekig is.',lab:L},
  {id:'toep',t:'Je kunt de stelling toepassen.',lab:L},
  {id:'ruimte',t:'Je kunt de lichaamsdiagonaal van een balk berekenen.',lab:L}
 ],
 vragen:[
  {ld:'schuin',type:'mc',q:'In driehoek PQR is hoek Q recht. Welke zijde is de schuine zijde?',opts:['PQ','QR','PR'],a:2,uitleg:'De schuine zijde ligt tegenover de rechte hoek.',rtti:'R',id:'pyt1'},
  {ld:'schuin',type:'mc',q:'In driehoek ABC is hoek A recht. Welke formule klopt?',opts:['AB² + AC² = BC²','AB² + BC² = AC²','AC² + BC² = AB²'],a:0,uitleg:'BC ligt tegenover hoek A: dat is de schuine zijde.',rtti:'R',id:'pyt2'},
  {ld:'c',type:'getal',q:'Hoek C is recht, AC = 6 en BC = 8. Bereken AB.',a:10,tol:0.05,uitleg:'AB² = 36 + 64 = 100, AB = 10.',rtti:'T1',fouten:[[14,'Je telde de zijden op. Tel de kwadraten op.'],[100,'Neem nog de wortel.']],id:'pyt3'},
  {ld:'c',type:'getal',q:'Hoek C is recht, AC = 5 en BC = 7. Bereken AB op één decimaal.',a:8.6,tol:0.05,uitleg:'AB = √(25 + 49) = √74 ≈ 8,6.',rtti:'T1',id:'pyt4'},
  {ld:'a',type:'getal',q:'Hoek C is recht, AB = 13 en BC = 5. Bereken AC.',a:12,tol:0.05,uitleg:'AC² = 169 − 25 = 144, AC = 12.',rtti:'T1',fouten:[[13.9,'Bij een rechthoekszijde trek je af.']],id:'pyt5'},
  {ld:'a',type:'getal',q:'Hoek R is recht, PQ = 10 en QR = 7. Bereken PR op één decimaal.',a:7.1,tol:0.05,uitleg:'PR = √(100 − 49) = √51 ≈ 7,1.',rtti:'T1',id:'pyt6'},
  {ld:'recht',type:'mc',q:'Een driehoek heeft zijden 7, 24 en 25. Is hij rechthoekig?',opts:['ja','nee'],a:0,uitleg:'7² + 24² = 49 + 576 = 625 = 25².',rtti:'T1',id:'pyt7'},
  {ld:'recht',type:'mc',q:'Een driehoek heeft zijden 6, 9 en 11. Is hij rechthoekig?',opts:['ja','nee'],a:1,uitleg:'36 + 81 = 117, 11² = 121. Niet gelijk.',rtti:'T1',id:'pyt8'},
  {ld:'toep',type:'getal',q:'Een ladder van 5 m staat tegen een muur. De voet staat 1,4 m van de muur. Hoe hoog komt de ladder? Rond af op één decimaal.',a:4.8,tol:0.05,uitleg:'√(25 − 1,96) = √23,04 = 4,8.',rtti:'T2',eenheid:'m',id:'pyt9'},
  {ld:'toep',type:'getal',q:'Bereken de afstand tussen A(1, 2) en B(4, 6).',a:5,tol:0.05,uitleg:'Horizontaal 3, verticaal 4: √(9 + 16) = 5.',rtti:'T2',id:'pyt10'},
  {ld:'ruimte',type:'getal',q:'Balk ABCD.EFGH heeft AB = 4, BC = 3 en BF = 12. Bereken AG.',a:13,tol:0.05,uitleg:'AC² = 16 + 9 = 25; AG² = 25 + 144 = 169; AG = 13.',rtti:'T2',id:'pyt11'}
 ]
});
})();
