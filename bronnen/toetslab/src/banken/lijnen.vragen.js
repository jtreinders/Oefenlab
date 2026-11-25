/* Vragenbank: Lineaire functies (wiskunde, havo/vwo leerjaar 3)
   Eigen vragen bij het Lijnenlab. Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit de methode.
   Elke vraag heeft extra versies met dezelfde familie: bij een nieuwe toets kan een andere versie komen (#752).
   Gemaakt met bronnen/toetslab/wiskunde/varianten.py; pas daar aan en draai het opnieuw.
*/
(function(){
const L=['../wiskunde/lijnenlab.html?tab=oefen','Oefen dit in het Lijnenlab'];
TOETSLAB.add({
 id:'lijnen', vak:'wiskunde', titel:"Lineaire functies", jaren:[3], niveaus:['havo'],
 omschrijving:"Functiewaarden, formule van een lijn, snijpunten, px + qy = r en stelsels.",
 leerdoelen:[
  {id:'fw',t:'Je kunt functiewaarden berekenen.',lab:L},
  {id:'form',t:'Je kunt de formule van een lijn opstellen.',lab:L},
  {id:'assen',t:'Je kunt snijpunten met de assen berekenen.',lab:L},
  {id:'snij',t:'Je kunt het snijpunt van twee lijnen berekenen.',lab:L},
  {id:'pqr',t:'Je kunt px + qy = r omzetten naar y = ax + b.',lab:L},
  {id:'stelsel',t:'Je kunt een stelsel van twee vergelijkingen oplossen.',lab:L}
 ],
 vragen:[
  {ld:'fw',type:'getal',q:'f(x) = −3x + 7. Bereken f(−2).',a:13,tol:0.05,uitleg:'−3 · −2 + 7 = 13.',rtti:'T1',id:'lij1',familie:'lij1'},
  {ld:'fw',type:'getal',q:'f(x) = −x + 6. Bereken f(2).',a:4,tol:0.05,uitleg:'−1 · 2 + 6 = 4.',rtti:'T1',id:'lij1-2',familie:'lij1'},
  {ld:'fw',type:'getal',q:'f(x) = −5x + 8. Bereken f(1).',a:3,tol:0.05,uitleg:'−5 · 1 + 8 = 3.',rtti:'T1',id:'lij1-3',familie:'lij1'},
  {ld:'fw',type:'getal',q:'f(x) = −2x − 3. Bereken f(4).',a:-11,tol:0.05,uitleg:'−2 · 4 − 3 = −11.',rtti:'T1',id:'lij1-4',familie:'lij1'},
  {ld:'fw',type:'getal',q:'f(x) = −x + 8. Bereken f(2).',a:6,tol:0.05,uitleg:'−1 · 2 + 8 = 6.',rtti:'T1',id:'lij1-5',familie:'lij1'},
  {ld:'form',type:'getal',q:'Een lijn gaat door (1, 3) en (4, 9). Bereken de richtingscoëfficiënt.',a:2,tol:0.05,uitleg:'(9 − 3) : (4 − 1) = 2.',rtti:'T1',fouten:[[0.5,'Verschil y gedeeld door verschil x.']],id:'lij2',familie:'lij2'},
  {ld:'form',type:'getal',q:'Een lijn gaat door (0, −4) en (1, −8). Bereken de richtingscoëfficiënt.',a:-4,tol:0.05,uitleg:'(−8 − −4) : (1 − 0) = −4 : 1 = −4.',rtti:'T1',fouten:[[-0.25,'Verschil y gedeeld door verschil x.']],id:'lij2-2',familie:'lij2'},
  {ld:'form',type:'getal',q:'Een lijn gaat door (1, −5) en (5, −9). Bereken de richtingscoëfficiënt.',a:-1,tol:0.05,uitleg:'(−9 − −5) : (5 − 1) = −4 : 4 = −1.',rtti:'T1',id:'lij2-3',familie:'lij2'},
  {ld:'form',type:'getal',q:'Een lijn gaat door (−1, −2) en (3, 10). Bereken de richtingscoëfficiënt.',a:3,tol:0.05,uitleg:'(10 − −2) : (3 − −1) = 12 : 4 = 3.',rtti:'T1',fouten:[[0.333,'Verschil y gedeeld door verschil x.']],id:'lij2-4',familie:'lij2'},
  {ld:'form',type:'getal',q:'Een lijn gaat door (0, −2) en (2, 6). Bereken de richtingscoëfficiënt.',a:4,tol:0.05,uitleg:'(6 − −2) : (2 − 0) = 8 : 2 = 4.',rtti:'T1',fouten:[[0.25,'Verschil y gedeeld door verschil x.']],id:'lij2-5',familie:'lij2'},
  {ld:'form',type:'getal',q:'De lijn y = 2x + b gaat door (1, 3). Bereken b.',a:1,tol:0.05,uitleg:'3 = 2 + b, b = 1.',rtti:'T1',id:'lij3',familie:'lij3'},
  {ld:'form',type:'getal',q:'De lijn y = 4x + b gaat door (−1, 0). Bereken b.',a:4,tol:0.05,uitleg:'0 = −4 + b, b = 4.',rtti:'T1',id:'lij3-2',familie:'lij3'},
  {ld:'form',type:'getal',q:'De lijn y = 2x + b gaat door (−3, −5). Bereken b.',a:1,tol:0.05,uitleg:'−5 = −6 + b, b = 1.',rtti:'T1',id:'lij3-3',familie:'lij3'},
  {ld:'form',type:'getal',q:'De lijn y = x + b gaat door (1, −3). Bereken b.',a:-4,tol:0.05,uitleg:'−3 = 1 + b, b = −4.',rtti:'T1',id:'lij3-4',familie:'lij3'},
  {ld:'form',type:'getal',q:'De lijn y = −4x + b gaat door (1, −1). Bereken b.',a:3,tol:0.05,uitleg:'−1 = −4 + b, b = 3.',rtti:'T1',id:'lij3-5',familie:'lij3'},
  {ld:'assen',type:'getal',q:'f(x) = −2x + 6. Bereken de x-coördinaat van het snijpunt met de x-as.',a:3,tol:0.05,uitleg:'−2x + 6 = 0, x = 3.',rtti:'T1',id:'lij4',familie:'lij4'},
  {ld:'assen',type:'getal',q:'f(x) = 4x + 8. Bereken de x-coördinaat van het snijpunt met de x-as.',a:-2,tol:0.05,uitleg:'4x + 8 = 0, x = −2.',rtti:'T1',id:'lij4-2',familie:'lij4'},
  {ld:'assen',type:'getal',q:'f(x) = −3x + 12. Bereken de x-coördinaat van het snijpunt met de x-as.',a:4,tol:0.05,uitleg:'−3x + 12 = 0, x = 4.',rtti:'T1',id:'lij4-3',familie:'lij4'},
  {ld:'assen',type:'getal',q:'f(x) = 4x + 20. Bereken de x-coördinaat van het snijpunt met de x-as.',a:-5,tol:0.05,uitleg:'4x + 20 = 0, x = −5.',rtti:'T1',id:'lij4-4',familie:'lij4'},
  {ld:'assen',type:'getal',q:'f(x) = −4x + 4. Bereken de x-coördinaat van het snijpunt met de x-as.',a:1,tol:0.05,uitleg:'−4x + 4 = 0, x = 1.',rtti:'T1',id:'lij4-5',familie:'lij4'},
  {ld:'snij',type:'getal',q:'f(x) = 2x − 3 en g(x) = −x + 3. Bereken de x-coördinaat van het snijpunt.',a:2,tol:0.05,uitleg:'3x = 6, x = 2.',rtti:'T1',id:'lij5',familie:'lij5'},
  {ld:'snij',type:'getal',q:'f(x) = 4x − 4 en g(x) = −3x + 24. Bereken de x-coördinaat van het snijpunt.',a:4,tol:0.05,uitleg:'7x = 28, x = 4.',rtti:'T1',id:'lij5-2',familie:'lij5'},
  {ld:'snij',type:'getal',q:'f(x) = x − 6 en g(x) = −3x + 2. Bereken de x-coördinaat van het snijpunt.',a:2,tol:0.05,uitleg:'4x = 8, x = 2.',rtti:'T1',id:'lij5-3',familie:'lij5'},
  {ld:'snij',type:'getal',q:'f(x) = 2x + 3 en g(x) = −2x + 19. Bereken de x-coördinaat van het snijpunt.',a:4,tol:0.05,uitleg:'4x = 16, x = 4.',rtti:'T1',id:'lij5-4',familie:'lij5'},
  {ld:'snij',type:'getal',q:'f(x) = x + 4 en g(x) = −x. Bereken de x-coördinaat van het snijpunt.',a:-2,tol:0.05,uitleg:'2x = −4, x = −2.',rtti:'T1',id:'lij5-5',familie:'lij5'},
  {ld:'pqr',type:'mc',q:'Schrijf 2x + y = 5 in de vorm y = ax + b.',opts:['y = 2x + 5','y = −2x + 5','y = −2x − 5'],a:1,uitleg:'y = 5 − 2x.',rtti:'T1',id:'lij6',familie:'lij6'},
  {ld:'pqr',type:'mc',q:'Schrijf 2x + y = 5 in de vorm y = ax + b.',opts:['y = −2x + 5','y = 2x + 5','y = −2x − 5'],a:0,uitleg:'y = 5 − 2x.',rtti:'T1',id:'lij6-2',familie:'lij6'},
  {ld:'pqr',type:'mc',q:'Schrijf 2x + y = −1 in de vorm y = ax + b.',opts:['y = −2x − 1','y = 2x − 1','y = −2x + 1'],a:0,uitleg:'y = −1 − 2x.',rtti:'T1',id:'lij6-3',familie:'lij6'},
  {ld:'pqr',type:'mc',q:'Schrijf 3x + y = −1 in de vorm y = ax + b.',opts:['y = −3x − 1','y = 3x − 1','y = −3x + 1'],a:0,uitleg:'y = −1 − 3x.',rtti:'T1',id:'lij6-4',familie:'lij6'},
  {ld:'pqr',type:'mc',q:'Schrijf 5x + y = 5 in de vorm y = ax + b.',opts:['y = −5x + 5','y = 5x + 5','y = −5x − 5'],a:0,uitleg:'y = 5 − 5x.',rtti:'T1',id:'lij6-5',familie:'lij6'},
  {ld:'pqr',type:'mc',q:'Schrijf 3x − 2y = 6 in de vorm y = ax + b.',opts:['y = 1,5x − 3','y = −1,5x + 3','y = 1,5x + 3'],a:0,uitleg:'−2y = −3x + 6, y = 1,5x − 3.',rtti:'T1',id:'lij7',familie:'lij7'},
  {ld:'pqr',type:'mc',q:'Schrijf 2x − 2y = −8 in de vorm y = ax + b.',opts:['y = x + 4','y = −x − 4','y = x − 4'],a:0,uitleg:'−2y = −2x − 8, y = x + 4.',rtti:'T1',id:'lij7-2',familie:'lij7'},
  {ld:'pqr',type:'mc',q:'Schrijf 6x − 2y = −8 in de vorm y = ax + b.',opts:['y = 3x + 4','y = −3x − 4','y = 3x − 4'],a:0,uitleg:'−2y = −6x − 8, y = 3x + 4.',rtti:'T1',id:'lij7-3',familie:'lij7'},
  {ld:'pqr',type:'mc',q:'Schrijf 3x − 2y = 8 in de vorm y = ax + b.',opts:['y = 1,5x − 4','y = −1,5x + 4','y = 1,5x + 4'],a:0,uitleg:'−2y = −3x + 8, y = 1,5x − 4.',rtti:'T1',id:'lij7-4',familie:'lij7'},
  {ld:'pqr',type:'mc',q:'Schrijf 6x − 2y = −2 in de vorm y = ax + b.',opts:['y = 3x + 1','y = −3x − 1','y = 3x − 1'],a:0,uitleg:'−2y = −6x − 2, y = 3x + 1.',rtti:'T1',id:'lij7-5',familie:'lij7'},
  {ld:'stelsel',type:'getal',q:'Los op: x + y = 5 en 2x − y = 4. Geef x.',a:3,tol:0.05,uitleg:'Optellen: 3x = 9, x = 3 (y = 2).',rtti:'T1',id:'lij8',familie:'lij8'},
  {ld:'stelsel',type:'getal',q:'Los op: x + y = 2 en 3x − y = 6. Geef x.',a:2,tol:0.05,uitleg:'Optellen: 4x = 8, x = 2 (y = 0).',rtti:'T1',id:'lij8-2',familie:'lij8'},
  {ld:'stelsel',type:'getal',q:'Los op: x + y = −1 en 2x − y = 4. Geef x.',a:1,tol:0.05,uitleg:'Optellen: 3x = 3, x = 1 (y = −2).',rtti:'T1',id:'lij8-3',familie:'lij8'},
  {ld:'stelsel',type:'getal',q:'Los op: x + y = 1 en 2x − y = −7. Geef x.',a:-2,tol:0.05,uitleg:'Optellen: 3x = −6, x = −2 (y = 3).',rtti:'T1',id:'lij8-4',familie:'lij8'},
  {ld:'stelsel',type:'getal',q:'Los op: x + y = 3 en 2x − y = 3. Geef x.',a:2,tol:0.05,uitleg:'Optellen: 3x = 6, x = 2 (y = 1).',rtti:'T1',id:'lij8-5',familie:'lij8'},
  {ld:'stelsel',type:'getal',q:'Los op: x + 2y = 8 en x − y = 2. Geef y.',a:2,tol:0.05,uitleg:'Aftrekken: 3y = 6, y = 2 (x = 4).',rtti:'T1',id:'lij9',familie:'lij9'},
  {ld:'stelsel',type:'getal',q:'Los op: x + 2y = 10 en x − y = −5. Geef y.',a:5,tol:0.05,uitleg:'Aftrekken: 3y = 15, y = 5 (x = 0).',rtti:'T1',id:'lij9-2',familie:'lij9'},
  {ld:'stelsel',type:'getal',q:'Los op: x + 3y = 2 en x − y = −2. Geef y.',a:1,tol:0.05,uitleg:'Aftrekken: 4y = 4, y = 1 (x = −1).',rtti:'T1',id:'lij9-3',familie:'lij9'},
  {ld:'stelsel',type:'getal',q:'Los op: x + 2y = 7 en x − y = 4. Geef y.',a:1,tol:0.05,uitleg:'Aftrekken: 3y = 3, y = 1 (x = 5).',rtti:'T1',id:'lij9-4',familie:'lij9'},
  {ld:'stelsel',type:'getal',q:'Los op: x + 3y = −8 en x − y = 0. Geef y.',a:-2,tol:0.05,uitleg:'Aftrekken: 4y = −8, y = −2 (x = −2).',rtti:'T1',id:'lij9-5',familie:'lij9'}
 ]
});
})();
