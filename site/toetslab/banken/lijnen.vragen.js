/* Vragenbank: Lineaire functies (wiskunde, havo/vwo leerjaar 3)
   Eigen vragen bij het Lijnenlab. Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit de methode. */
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
  {ld:'fw',type:'getal',q:'f(x) = −3x + 7. Bereken f(−2).',a:13,tol:0.05,uitleg:'−3 · −2 + 7 = 13.',rtti:'T1',id:'lij1'},
  {ld:'form',type:'getal',q:'Een lijn gaat door (1, 3) en (4, 9). Bereken de richtingscoëfficiënt.',a:2,tol:0.05,uitleg:'(9 − 3) : (4 − 1) = 2.',rtti:'T1',fouten:[[0.5,'Verschil y gedeeld door verschil x.']],id:'lij2'},
  {ld:'form',type:'getal',q:'De lijn y = 2x + b gaat door (1, 3). Bereken b.',a:1,tol:0.05,uitleg:'3 = 2 + b, b = 1.',rtti:'T1',id:'lij3'},
  {ld:'assen',type:'getal',q:'f(x) = −2x + 6. Bereken de x-coördinaat van het snijpunt met de x-as.',a:3,tol:0.05,uitleg:'−2x + 6 = 0, x = 3.',rtti:'T1',id:'lij4'},
  {ld:'snij',type:'getal',q:'f(x) = 2x − 3 en g(x) = −x + 3. Bereken de x-coördinaat van het snijpunt.',a:2,tol:0.05,uitleg:'3x = 6, x = 2.',rtti:'T1',id:'lij5'},
  {ld:'pqr',type:'mc',q:'Schrijf 2x + y = 5 in de vorm y = ax + b.',opts:['y = 2x + 5','y = −2x + 5','y = −2x − 5'],a:1,uitleg:'y = 5 − 2x.',rtti:'T1',id:'lij6'},
  {ld:'pqr',type:'mc',q:'Schrijf 3x − 2y = 6 in de vorm y = ax + b.',opts:['y = 1,5x − 3','y = −1,5x + 3','y = 1,5x + 3'],a:0,uitleg:'−2y = −3x + 6, y = 1,5x − 3.',rtti:'T1',id:'lij7'},
  {ld:'stelsel',type:'getal',q:'Los op: x + y = 5 en 2x − y = 4. Geef x.',a:3,tol:0.05,uitleg:'Optellen: 3x = 9, x = 3 (y = 2).',rtti:'T1',id:'lij8'},
  {ld:'stelsel',type:'getal',q:'Los op: x + 2y = 8 en x − y = 2. Geef y.',a:2,tol:0.05,uitleg:'Aftrekken: 3y = 6, y = 2 (x = 4).',rtti:'T1',id:'lij9'}
 ]
});
})();
