/* Vragenbank: Stelling van Pythagoras (wiskunde, havo/vwo leerjaar 3)
   Eigen vragen bij het Pythagoraslab. Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit de methode.
   Elke vraag heeft extra versies met dezelfde familie: bij een nieuwe toets kan een andere versie komen (#752).
   Gemaakt met bronnen/toetslab/wiskunde/varianten.py; pas daar aan en draai het opnieuw.
*/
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
  {ld:'schuin',type:'mc',q:'In driehoek PQR is hoek Q recht. Welke zijde is de schuine zijde?',opts:['PQ','QR','PR'],a:2,uitleg:'De schuine zijde ligt tegenover de rechte hoek.',rtti:'R',id:'pyt1',familie:'pyt1'},
  {ld:'schuin',type:'mc',q:'In driehoek ABC is hoek B recht. Welke zijde is de schuine zijde?',opts:['AB','CB','AC'],a:2,uitleg:'De schuine zijde ligt tegenover de rechte hoek.',rtti:'R',id:'pyt1-2',familie:'pyt1'},
  {ld:'schuin',type:'mc',q:'In driehoek PQR is hoek P recht. Welke zijde is de schuine zijde?',opts:['QP','RP','QR'],a:2,uitleg:'De schuine zijde ligt tegenover de rechte hoek.',rtti:'R',id:'pyt1-3',familie:'pyt1'},
  {ld:'schuin',type:'mc',q:'In driehoek PQR is hoek R recht. Welke zijde is de schuine zijde?',opts:['PR','QR','PQ'],a:2,uitleg:'De schuine zijde ligt tegenover de rechte hoek.',rtti:'R',id:'pyt1-4',familie:'pyt1'},
  {ld:'schuin',type:'mc',q:'In driehoek KLM is hoek L recht. Welke zijde is de schuine zijde?',opts:['KL','ML','KM'],a:2,uitleg:'De schuine zijde ligt tegenover de rechte hoek.',rtti:'R',id:'pyt1-5',familie:'pyt1'},
  {ld:'schuin',type:'mc',q:'In driehoek ABC is hoek A recht. Welke formule klopt?',opts:['AB² + AC² = BC²','AB² + BC² = AC²','AC² + BC² = AB²'],a:0,uitleg:'BC ligt tegenover hoek A: dat is de schuine zijde.',rtti:'R',id:'pyt2',familie:'pyt2'},
  {ld:'schuin',type:'mc',q:'In driehoek PQR is hoek P recht. Welke formule klopt?',opts:['PQ² + PR² = QR²','PQ² + QR² = PR²','PR² + QR² = PQ²'],a:0,uitleg:'QR ligt tegenover hoek P: dat is de schuine zijde.',rtti:'R',id:'pyt2-2',familie:'pyt2'},
  {ld:'schuin',type:'mc',q:'In driehoek PQR is hoek Q recht. Welke formule klopt?',opts:['PQ² + QR² = PR²','PQ² + PR² = QR²','QR² + PR² = PQ²'],a:0,uitleg:'PR ligt tegenover hoek Q: dat is de schuine zijde.',rtti:'R',id:'pyt2-3',familie:'pyt2'},
  {ld:'schuin',type:'mc',q:'In driehoek PQR is hoek R recht. Welke formule klopt?',opts:['PR² + QR² = PQ²','PR² + PQ² = QR²','QR² + PQ² = PR²'],a:0,uitleg:'PQ ligt tegenover hoek R: dat is de schuine zijde.',rtti:'R',id:'pyt2-4',familie:'pyt2'},
  {ld:'schuin',type:'mc',q:'In driehoek DEF is hoek E recht. Welke formule klopt?',opts:['DE² + EF² = DF²','DE² + DF² = EF²','EF² + DF² = DE²'],a:0,uitleg:'DF ligt tegenover hoek E: dat is de schuine zijde.',rtti:'R',id:'pyt2-5',familie:'pyt2'},
  {ld:'c',type:'getal',q:'Hoek C is recht, AC = 6 en BC = 8. Bereken AB.',a:10,tol:0.05,uitleg:'AB² = 36 + 64 = 100, AB = 10.',rtti:'T1',fouten:[[14,'Je telde de zijden op. Tel de kwadraten op.'],[100,'Neem nog de wortel.']],id:'pyt3',familie:'pyt3'},
  {ld:'c',type:'getal',q:'Hoek C is recht, AC = 5 en BC = 12. Bereken AB.',a:13,tol:0.05,uitleg:'AB² = 25 + 144 = 169, AB = 13.',rtti:'T1',fouten:[[17,'Je telde de zijden op. Tel de kwadraten op.'],[169,'Neem nog de wortel.']],id:'pyt3-2',familie:'pyt3'},
  {ld:'c',type:'getal',q:'Hoek C is recht, AC = 3 en BC = 4. Bereken AB.',a:5,tol:0.05,uitleg:'AB² = 9 + 16 = 25, AB = 5.',rtti:'T1',fouten:[[7,'Je telde de zijden op. Tel de kwadraten op.'],[25,'Neem nog de wortel.']],id:'pyt3-3',familie:'pyt3'},
  {ld:'c',type:'getal',q:'Hoek C is recht, AC = 8 en BC = 6. Bereken AB.',a:10,tol:0.05,uitleg:'AB² = 64 + 36 = 100, AB = 10.',rtti:'T1',fouten:[[14,'Je telde de zijden op. Tel de kwadraten op.'],[100,'Neem nog de wortel.']],id:'pyt3-4',familie:'pyt3'},
  {ld:'c',type:'getal',q:'Hoek C is recht, AC = 8 en BC = 15. Bereken AB.',a:17,tol:0.05,uitleg:'AB² = 64 + 225 = 289, AB = 17.',rtti:'T1',fouten:[[23,'Je telde de zijden op. Tel de kwadraten op.'],[289,'Neem nog de wortel.']],id:'pyt3-5',familie:'pyt3'},
  {ld:'c',type:'getal',q:'Hoek C is recht, AC = 5 en BC = 7. Bereken AB op één decimaal.',a:8.6,tol:0.05,uitleg:'AB = √(25 + 49) = √74 ≈ 8,6.',rtti:'T1',id:'pyt4',familie:'pyt4'},
  {ld:'c',type:'getal',q:'Hoek C is recht, AC = 6 en BC = 4. Bereken AB op één decimaal.',a:7.2,tol:0.05,uitleg:'AB = √(36 + 16) = √52 ≈ 7,2.',rtti:'T1',id:'pyt4-2',familie:'pyt4'},
  {ld:'c',type:'getal',q:'Hoek C is recht, AC = 4 en BC = 10. Bereken AB op één decimaal.',a:10.8,tol:0.05,uitleg:'AB = √(16 + 100) = √116 ≈ 10,8.',rtti:'T1',id:'pyt4-3',familie:'pyt4'},
  {ld:'c',type:'getal',q:'Hoek C is recht, AC = 2 en BC = 9. Bereken AB op één decimaal.',a:9.2,tol:0.05,uitleg:'AB = √(4 + 81) = √85 ≈ 9,2.',rtti:'T1',id:'pyt4-4',familie:'pyt4'},
  {ld:'c',type:'getal',q:'Hoek C is recht, AC = 8 en BC = 7. Bereken AB op één decimaal.',a:10.6,tol:0.05,uitleg:'AB = √(64 + 49) = √113 ≈ 10,6.',rtti:'T1',id:'pyt4-5',familie:'pyt4'},
  {ld:'a',type:'getal',q:'Hoek C is recht, AB = 13 en BC = 5. Bereken AC.',a:12,tol:0.05,uitleg:'AC² = 169 − 25 = 144, AC = 12.',rtti:'T1',fouten:[[13.9,'Bij een rechthoekszijde trek je af.']],id:'pyt5',familie:'pyt5'},
  {ld:'a',type:'getal',q:'Hoek C is recht, AB = 20 en BC = 16. Bereken AC.',a:12,tol:0.05,uitleg:'AC² = 400 − 256 = 144, AC = 12.',rtti:'T1',fouten:[[25.6,'Bij een rechthoekszijde trek je af.']],id:'pyt5-2',familie:'pyt5'},
  {ld:'a',type:'getal',q:'Hoek C is recht, AB = 29 en BC = 21. Bereken AC.',a:20,tol:0.05,uitleg:'AC² = 841 − 441 = 400, AC = 20.',rtti:'T1',fouten:[[35.8,'Bij een rechthoekszijde trek je af.']],id:'pyt5-3',familie:'pyt5'},
  {ld:'a',type:'getal',q:'Hoek C is recht, AB = 15 en BC = 9. Bereken AC.',a:12,tol:0.05,uitleg:'AC² = 225 − 81 = 144, AC = 12.',rtti:'T1',fouten:[[17.5,'Bij een rechthoekszijde trek je af.']],id:'pyt5-4',familie:'pyt5'},
  {ld:'a',type:'getal',q:'Hoek C is recht, AB = 10 en BC = 8. Bereken AC.',a:6,tol:0.05,uitleg:'AC² = 100 − 64 = 36, AC = 6.',rtti:'T1',fouten:[[12.8,'Bij een rechthoekszijde trek je af.']],id:'pyt5-5',familie:'pyt5'},
  {ld:'a',type:'getal',q:'Hoek R is recht, PQ = 10 en QR = 7. Bereken PR op één decimaal.',a:7.1,tol:0.05,uitleg:'PR = √(100 − 49) = √51 ≈ 7,1.',rtti:'T1',id:'pyt6',familie:'pyt6'},
  {ld:'a',type:'getal',q:'Hoek R is recht, PQ = 10 en QR = 9. Bereken PR op één decimaal.',a:4.4,tol:0.05,uitleg:'PR = √(100 − 81) = √19 ≈ 4,4.',rtti:'T1',id:'pyt6-2',familie:'pyt6'},
  {ld:'a',type:'getal',q:'Hoek R is recht, PQ = 7 en QR = 2. Bereken PR op één decimaal.',a:6.7,tol:0.05,uitleg:'PR = √(49 − 4) = √45 ≈ 6,7.',rtti:'T1',id:'pyt6-3',familie:'pyt6'},
  {ld:'a',type:'getal',q:'Hoek R is recht, PQ = 13 en QR = 7. Bereken PR op één decimaal.',a:11.0,tol:0.05,uitleg:'PR = √(169 − 49) = √120 ≈ 11.',rtti:'T1',id:'pyt6-4',familie:'pyt6'},
  {ld:'a',type:'getal',q:'Hoek R is recht, PQ = 10 en QR = 3. Bereken PR op één decimaal.',a:9.5,tol:0.05,uitleg:'PR = √(100 − 9) = √91 ≈ 9,5.',rtti:'T1',id:'pyt6-5',familie:'pyt6'},
  {ld:'recht',type:'mc',q:'Een driehoek heeft zijden 7, 24 en 25. Is hij rechthoekig?',opts:['ja','nee'],a:0,uitleg:'7² + 24² = 49 + 576 = 625 = 25².',rtti:'T1',id:'pyt7',familie:'pyt7'},
  {ld:'recht',type:'mc',q:'Een driehoek heeft zijden 9, 14 en 16. Is hij rechthoekig?',opts:['ja','nee'],a:1,uitleg:'9² + 14² = 277 en 16² = 256. Niet gelijk.',rtti:'T1',id:'pyt7-2',familie:'pyt7'},
  {ld:'recht',type:'mc',q:'Een driehoek heeft zijden 12, 16 en 20. Is hij rechthoekig?',opts:['ja','nee'],a:0,uitleg:'12² + 16² = 400 en 20² = 400. Gelijk, dus rechthoekig.',rtti:'T1',id:'pyt7-3',familie:'pyt7'},
  {ld:'recht',type:'mc',q:'Een driehoek heeft zijden 5, 10 en 12. Is hij rechthoekig?',opts:['ja','nee'],a:1,uitleg:'5² + 10² = 125 en 12² = 144. Niet gelijk.',rtti:'T1',id:'pyt7-4',familie:'pyt7'},
  {ld:'recht',type:'mc',q:'Een driehoek heeft zijden 20, 21 en 29. Is hij rechthoekig?',opts:['ja','nee'],a:0,uitleg:'20² + 21² = 841 en 29² = 841. Gelijk, dus rechthoekig.',rtti:'T1',id:'pyt7-5',familie:'pyt7'},
  {ld:'recht',type:'mc',q:'Een driehoek heeft zijden 6, 9 en 11. Is hij rechthoekig?',opts:['ja','nee'],a:1,uitleg:'36 + 81 = 117, 11² = 121. Niet gelijk.',rtti:'T1',id:'pyt8',familie:'pyt8'},
  {ld:'recht',type:'mc',q:'Een driehoek heeft zijden 11, 12 en 15. Is hij rechthoekig?',opts:['ja','nee'],a:1,uitleg:'11² + 12² = 265 en 15² = 225. Niet gelijk.',rtti:'T1',id:'pyt8-2',familie:'pyt8'},
  {ld:'recht',type:'mc',q:'Een driehoek heeft zijden 8, 15 en 17. Is hij rechthoekig?',opts:['ja','nee'],a:0,uitleg:'8² + 15² = 289 en 17² = 289. Gelijk, dus rechthoekig.',rtti:'T1',id:'pyt8-3',familie:'pyt8'},
  {ld:'recht',type:'mc',q:'Een driehoek heeft zijden 5, 12 en 13. Is hij rechthoekig?',opts:['ja','nee'],a:0,uitleg:'5² + 12² = 169 en 13² = 169. Gelijk, dus rechthoekig.',rtti:'T1',id:'pyt8-4',familie:'pyt8'},
  {ld:'recht',type:'mc',q:'Een driehoek heeft zijden 3, 4 en 5. Is hij rechthoekig?',opts:['ja','nee'],a:0,uitleg:'3² + 4² = 25 en 5² = 25. Gelijk, dus rechthoekig.',rtti:'T1',id:'pyt8-5',familie:'pyt8'},
  {ld:'toep',type:'getal',q:'Een ladder van 5 m staat tegen een muur. De voet staat 1,4 m van de muur. Hoe hoog komt de ladder? Rond af op één decimaal.',a:4.8,tol:0.05,uitleg:'√(25 − 1,96) = √23,04 = 4,8.',rtti:'T2',eenheid:'m',id:'pyt9',familie:'pyt9'},
  {ld:'toep',type:'getal',q:'Een ladder van 4 m staat tegen een muur. De voet staat 1,6 m van de muur. Hoe hoog komt de ladder? Rond af op één decimaal.',a:3.7,tol:0.05,uitleg:'√(16 − 2,56) = √13,44 ≈ 3,7.',rtti:'T2',eenheid:'m',id:'pyt9-2',familie:'pyt9'},
  {ld:'toep',type:'getal',q:'Een ladder van 6 m staat tegen een muur. De voet staat 2 m van de muur. Hoe hoog komt de ladder? Rond af op één decimaal.',a:5.7,tol:0.05,uitleg:'√(36 − 4) = √32 ≈ 5,7.',rtti:'T2',eenheid:'m',id:'pyt9-3',familie:'pyt9'},
  {ld:'toep',type:'getal',q:'Een ladder van 4 m staat tegen een muur. De voet staat 1,5 m van de muur. Hoe hoog komt de ladder? Rond af op één decimaal.',a:3.7,tol:0.05,uitleg:'√(16 − 2,25) = √13,75 ≈ 3,7.',rtti:'T2',eenheid:'m',id:'pyt9-4',familie:'pyt9'},
  {ld:'toep',type:'getal',q:'Een ladder van 7 m staat tegen een muur. De voet staat 1,6 m van de muur. Hoe hoog komt de ladder? Rond af op één decimaal.',a:6.8,tol:0.05,uitleg:'√(49 − 2,56) = √46,44 ≈ 6,8.',rtti:'T2',eenheid:'m',id:'pyt9-5',familie:'pyt9'},
  {ld:'toep',type:'getal',q:'Bereken de afstand tussen A(1, 2) en B(4, 6).',a:5,tol:0.05,uitleg:'Horizontaal 3, verticaal 4: √(9 + 16) = 5.',rtti:'T2',id:'pyt10',familie:'pyt10'},
  {ld:'toep',type:'getal',q:'Bereken de afstand tussen A(0, 2) en B(−5, −10).',a:13,tol:0.05,uitleg:'Horizontaal 5, verticaal 12: √(25 + 144) = 13.',rtti:'T2',id:'pyt10-2',familie:'pyt10'},
  {ld:'toep',type:'getal',q:'Bereken de afstand tussen A(2, 1) en B(−1, −3).',a:5,tol:0.05,uitleg:'Horizontaal 3, verticaal 4: √(9 + 16) = 5.',rtti:'T2',id:'pyt10-3',familie:'pyt10'},
  {ld:'toep',type:'getal',q:'Bereken de afstand tussen A(2, 3) en B(8, 11).',a:10,tol:0.05,uitleg:'Horizontaal 6, verticaal 8: √(36 + 64) = 10.',rtti:'T2',id:'pyt10-4',familie:'pyt10'},
  {ld:'toep',type:'getal',q:'Bereken de afstand tussen A(3, 2) en B(−6, 14).',a:15,tol:0.05,uitleg:'Horizontaal 9, verticaal 12: √(81 + 144) = 15.',rtti:'T2',id:'pyt10-5',familie:'pyt10'},
  {ld:'ruimte',type:'getal',q:'Balk ABCD.EFGH heeft AB = 4, BC = 3 en BF = 12. Bereken AG.',a:13,tol:0.05,uitleg:'AC² = 16 + 9 = 25; AG² = 25 + 144 = 169; AG = 13.',rtti:'T2',id:'pyt11',familie:'pyt11'},
  {ld:'ruimte',type:'getal',q:'Balk ABCD.EFGH heeft AB = 5, BC = 2 en BF = 5. Bereken AG op één decimaal.',a:7.3,tol:0.05,uitleg:'AC² = 25 + 4 = 29; AG² = 29 + 25 = 54; AG ≈ 7,3.',rtti:'T2',id:'pyt11-2',familie:'pyt11'},
  {ld:'ruimte',type:'getal',q:'Balk ABCD.EFGH heeft AB = 9, BC = 3 en BF = 10. Bereken AG op één decimaal.',a:13.8,tol:0.05,uitleg:'AC² = 81 + 9 = 90; AG² = 90 + 100 = 190; AG ≈ 13,8.',rtti:'T2',id:'pyt11-3',familie:'pyt11'},
  {ld:'ruimte',type:'getal',q:'Balk ABCD.EFGH heeft AB = 3, BC = 2 en BF = 8. Bereken AG op één decimaal.',a:8.8,tol:0.05,uitleg:'AC² = 9 + 4 = 13; AG² = 13 + 64 = 77; AG ≈ 8,8.',rtti:'T2',id:'pyt11-4',familie:'pyt11'},
  {ld:'ruimte',type:'getal',q:'Balk ABCD.EFGH heeft AB = 4, BC = 6 en BF = 10. Bereken AG op één decimaal.',a:12.3,tol:0.05,uitleg:'AC² = 16 + 36 = 52; AG² = 52 + 100 = 152; AG ≈ 12,3.',rtti:'T2',id:'pyt11-5',familie:'pyt11'}
 ]
});
})();
