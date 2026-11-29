/* Vragenbank: Lineaire functies (wiskunde, havo/vwo leerjaar 3)
   Eigen vragen bij Lijnen en stelsels. Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit de methode.
   Elke vraag heeft extra versies met dezelfde familie: bij een nieuwe toets kan een andere versie komen (#752).
   Gemaakt met bronnen/toetslab/wiskunde/varianten.py; pas daar aan en draai het opnieuw.
*/
(function(){
const L=['../wiskunde/lijnenlab.html?tab=oefen','Oefen dit bij Lijnen en stelsels'];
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
  {ld:'fw',type:'getal',q:'f(x) = 2x + 5. Bereken f(−3).',a:-1,tol:0.05,uitleg:'2 · −3 + 5 = −1.',rtti:'T1',id:'lij1-2',familie:'lij1'},
  {ld:'fw',type:'getal',q:'f(x) = 3x + 2. Bereken f(4).',a:14,tol:0.05,uitleg:'3 · 4 + 2 = 14.',rtti:'T1',id:'lij1-3',familie:'lij1'},
  {ld:'fw',type:'getal',q:'f(x) = x − 8. Bereken f(3).',a:-5,tol:0.05,uitleg:'1 · 3 − 8 = −5.',rtti:'T1',id:'lij1-4',familie:'lij1'},
  {ld:'fw',type:'getal',q:'f(x) = −4x. Bereken f(1).',a:-4,tol:0.05,uitleg:'−4 · 1 = −4.',rtti:'T1',id:'lij1-5',familie:'lij1'},
  {ld:'form',type:'getal',q:'Een lijn gaat door (1, 3) en (4, 9). Bereken de richtingscoëfficiënt.',a:2,tol:0.05,uitleg:'(9 − 3) : (4 − 1) = 2.',rtti:'T1',fouten:[[0.5,'Verschil y gedeeld door verschil x.']],id:'lij2',familie:'lij2'},
  {ld:'form',type:'getal',q:'Een lijn gaat door (−2, 2) en (1, 5). Bereken de richtingscoëfficiënt.',a:1,tol:0.05,uitleg:'(5 − 2) : (1 − −2) = 3 : 3 = 1.',rtti:'T1',id:'lij2-2',familie:'lij2'},
  {ld:'form',type:'getal',q:'Een lijn gaat door (1, −4) en (2, −7). Bereken de richtingscoëfficiënt.',a:-3,tol:0.05,uitleg:'(−7 − −4) : (2 − 1) = −3 : 1 = −3.',rtti:'T1',fouten:[[-0.333,'Verschil y gedeeld door verschil x.']],id:'lij2-3',familie:'lij2'},
  {ld:'form',type:'getal',q:'Een lijn gaat door (1, −2) en (4, 4). Bereken de richtingscoëfficiënt.',a:2,tol:0.05,uitleg:'(4 − −2) : (4 − 1) = 6 : 3 = 2.',rtti:'T1',fouten:[[0.5,'Verschil y gedeeld door verschil x.']],id:'lij2-4',familie:'lij2'},
  {ld:'form',type:'getal',q:'Een lijn gaat door (−2, 3) en (0, −5). Bereken de richtingscoëfficiënt.',a:-4,tol:0.05,uitleg:'(−5 − 3) : (0 − −2) = −8 : 2 = −4.',rtti:'T1',fouten:[[-0.25,'Verschil y gedeeld door verschil x.']],id:'lij2-5',familie:'lij2'},
  {ld:'form',type:'getal',q:'De lijn y = 2x + b gaat door (1, 3). Bereken b.',a:1,tol:0.05,uitleg:'3 = 2 + b, b = 1.',rtti:'T1',id:'lij3',familie:'lij3'},
  {ld:'form',type:'getal',q:'De lijn y = −3x + b gaat door (1, −5). Bereken b.',a:-2,tol:0.05,uitleg:'−5 = −3 + b, b = −2.',rtti:'T1',id:'lij3-2',familie:'lij3'},
  {ld:'form',type:'getal',q:'De lijn y = 2x + b gaat door (−1, −1). Bereken b.',a:1,tol:0.05,uitleg:'−1 = −2 + b, b = 1.',rtti:'T1',id:'lij3-3',familie:'lij3'},
  {ld:'form',type:'getal',q:'De lijn y = −4x + b gaat door (−3, 6). Bereken b.',a:-6,tol:0.05,uitleg:'6 = 12 + b, b = −6.',rtti:'T1',id:'lij3-4',familie:'lij3'},
  {ld:'form',type:'getal',q:'De lijn y = 3x + b gaat door (−1, −3). Bereken b.',a:0,tol:0.05,uitleg:'−3 = −3 + b, b = 0.',rtti:'T1',id:'lij3-5',familie:'lij3'},
  {ld:'assen',type:'getal',q:'f(x) = −2x + 6. Bereken de x-coördinaat van het snijpunt met de x-as.',a:3,tol:0.05,uitleg:'−2x + 6 = 0, x = 3.',rtti:'T1',id:'lij4',familie:'lij4'},
  {ld:'assen',type:'getal',q:'f(x) = −4x + 16. Bereken de x-coördinaat van het snijpunt met de x-as.',a:4,tol:0.05,uitleg:'−4x + 16 = 0, x = 4.',rtti:'T1',id:'lij4-2',familie:'lij4'},
  {ld:'assen',type:'getal',q:'f(x) = −3x + 12. Bereken de x-coördinaat van het snijpunt met de x-as.',a:4,tol:0.05,uitleg:'−3x + 12 = 0, x = 4.',rtti:'T1',id:'lij4-3',familie:'lij4'},
  {ld:'assen',type:'getal',q:'f(x) = −x + 1. Bereken de x-coördinaat van het snijpunt met de x-as.',a:1,tol:0.05,uitleg:'−x + 1 = 0, x = 1.',rtti:'T1',id:'lij4-4',familie:'lij4'},
  {ld:'assen',type:'getal',q:'f(x) = −2x + 10. Bereken de x-coördinaat van het snijpunt met de x-as.',a:5,tol:0.05,uitleg:'−2x + 10 = 0, x = 5.',rtti:'T1',id:'lij4-5',familie:'lij4'},
  {ld:'snij',type:'getal',q:'f(x) = 2x − 3 en g(x) = −x + 3. Bereken de x-coördinaat van het snijpunt.',a:2,tol:0.05,uitleg:'3x = 6, x = 2.',rtti:'T1',id:'lij5',familie:'lij5'},
  {ld:'snij',type:'getal',q:'f(x) = x − 4 en g(x) = −3x − 8. Bereken de x-coördinaat van het snijpunt.',a:-1,tol:0.05,uitleg:'4x = −4, x = −1.',rtti:'T1',id:'lij5-2',familie:'lij5'},
  {ld:'snij',type:'getal',q:'f(x) = x + 4 en g(x) = −3x + 20. Bereken de x-coördinaat van het snijpunt.',a:4,tol:0.05,uitleg:'4x = 16, x = 4.',rtti:'T1',id:'lij5-3',familie:'lij5'},
  {ld:'snij',type:'getal',q:'f(x) = x − 2 en g(x) = −3x + 2. Bereken de x-coördinaat van het snijpunt.',a:1,tol:0.05,uitleg:'4x = 4, x = 1.',rtti:'T1',id:'lij5-4',familie:'lij5'},
  {ld:'snij',type:'getal',q:'f(x) = 2x − 3 en g(x) = −2x − 7. Bereken de x-coördinaat van het snijpunt.',a:-1,tol:0.05,uitleg:'4x = −4, x = −1.',rtti:'T1',id:'lij5-5',familie:'lij5'},
  {ld:'pqr',type:'mc',q:'Schrijf 2x + y = 5 in de vorm y = ax + b.',opts:['y = 2x + 5','y = −2x + 5','y = −2x − 5'],a:1,uitleg:'y = 5 − 2x.',rtti:'T1',id:'lij6',familie:'lij6'},
  {ld:'pqr',type:'mc',q:'Schrijf 5x + y = −5 in de vorm y = ax + b.',opts:['y = −5x − 5','y = 5x − 5','y = −5x + 5'],a:0,uitleg:'y = −5 − 5x.',rtti:'T1',id:'lij6-2',familie:'lij6'},
  {ld:'pqr',type:'mc',q:'Schrijf 2x + y = −5 in de vorm y = ax + b.',opts:['y = −2x − 5','y = 2x − 5','y = −2x + 5'],a:0,uitleg:'y = −5 − 2x.',rtti:'T1',id:'lij6-3',familie:'lij6'},
  {ld:'pqr',type:'mc',q:'Schrijf 4x + y = 2 in de vorm y = ax + b.',opts:['y = −4x + 2','y = 4x + 2','y = −4x − 2'],a:0,uitleg:'y = 2 − 4x.',rtti:'T1',id:'lij6-4',familie:'lij6'},
  {ld:'pqr',type:'mc',q:'Schrijf 4x + y = −3 in de vorm y = ax + b.',opts:['y = −4x − 3','y = 4x − 3','y = −4x + 3'],a:0,uitleg:'y = −3 − 4x.',rtti:'T1',id:'lij6-5',familie:'lij6'},
  {ld:'pqr',type:'mc',q:'Schrijf 3x − 2y = 6 in de vorm y = ax + b.',opts:['y = 1,5x − 3','y = −1,5x + 3','y = 1,5x + 3'],a:0,uitleg:'−2y = −3x + 6, y = 1,5x − 3.',rtti:'T1',id:'lij7',familie:'lij7'},
  {ld:'pqr',type:'mc',q:'Schrijf 2x − 2y = 4 in de vorm y = ax + b.',opts:['y = x − 2','y = −x + 2','y = x + 2'],a:0,uitleg:'−2y = −2x + 4, y = x − 2.',rtti:'T1',id:'lij7-2',familie:'lij7'},
  {ld:'pqr',type:'mc',q:'Schrijf 2x − 2y = 8 in de vorm y = ax + b.',opts:['y = x − 4','y = −x + 4','y = x + 4'],a:0,uitleg:'−2y = −2x + 8, y = x − 4.',rtti:'T1',id:'lij7-3',familie:'lij7'},
  {ld:'pqr',type:'mc',q:'Schrijf 2x − 2y = −6 in de vorm y = ax + b.',opts:['y = x + 3','y = −x − 3','y = x − 3'],a:0,uitleg:'−2y = −2x − 6, y = x + 3.',rtti:'T1',id:'lij7-4',familie:'lij7'},
  {ld:'pqr',type:'mc',q:'Schrijf 4x − 2y = 6 in de vorm y = ax + b.',opts:['y = 2x − 3','y = −2x + 3','y = 2x + 3'],a:0,uitleg:'−2y = −4x + 6, y = 2x − 3.',rtti:'T1',id:'lij7-5',familie:'lij7'},
  {ld:'stelsel',type:'getal',q:'Los op: x + y = 5 en 2x − y = 4. Geef x.',a:3,tol:0.05,uitleg:'Optellen: 3x = 9, x = 3 (y = 2).',rtti:'T1',id:'lij8',familie:'lij8'},
  {ld:'stelsel',type:'getal',q:'Los op: x + y = 3 en 3x − y = −7. Geef x.',a:-1,tol:0.05,uitleg:'Optellen: 4x = −4, x = −1 (y = 4).',rtti:'T1',id:'lij8-2',familie:'lij8'},
  {ld:'stelsel',type:'getal',q:'Los op: x + y = −1 en 3x − y = 1. Geef x.',a:0,tol:0.05,uitleg:'Optellen: 4x = 0, x = 0 (y = −1).',rtti:'T1',id:'lij8-3',familie:'lij8'},
  {ld:'stelsel',type:'getal',q:'Los op: x + y = 0 en 2x − y = −9. Geef x.',a:-3,tol:0.05,uitleg:'Optellen: 3x = −9, x = −3 (y = 3).',rtti:'T1',id:'lij8-4',familie:'lij8'},
  {ld:'stelsel',type:'getal',q:'Los op: x + y = 9 en 2x − y = 3. Geef x.',a:4,tol:0.05,uitleg:'Optellen: 3x = 12, x = 4 (y = 5).',rtti:'T1',id:'lij8-5',familie:'lij8'},
  {ld:'stelsel',type:'getal',q:'Los op: x + 2y = 8 en x − y = 2. Geef y.',a:2,tol:0.05,uitleg:'Aftrekken: 3y = 6, y = 2 (x = 4).',rtti:'T1',id:'lij9',familie:'lij9'},
  {ld:'stelsel',type:'getal',q:'Los op: x + 3y = −10 en x − y = 2. Geef y.',a:-3,tol:0.05,uitleg:'Aftrekken: 4y = −12, y = −3 (x = −1).',rtti:'T1',id:'lij9-2',familie:'lij9'},
  {ld:'stelsel',type:'getal',q:'Los op: x + 2y = 7 en x − y = 1. Geef y.',a:2,tol:0.05,uitleg:'Aftrekken: 3y = 6, y = 2 (x = 3).',rtti:'T1',id:'lij9-3',familie:'lij9'},
  {ld:'stelsel',type:'getal',q:'Los op: x + 2y = 8 en x − y = −7. Geef y.',a:5,tol:0.05,uitleg:'Aftrekken: 3y = 15, y = 5 (x = −2).',rtti:'T1',id:'lij9-4',familie:'lij9'},
  {ld:'stelsel',type:'getal',q:'Los op: x + 2y = −2 en x − y = 7. Geef y.',a:-3,tol:0.05,uitleg:'Aftrekken: 3y = −9, y = −3 (x = 4).',rtti:'T1',id:'lij9-5',familie:'lij9'},
  {ld:'fw',type:'getal',q:'De lengte van een boom is L = 4 + 0,5t, met t in jaren en t = 0 in 2015. Hoe lang was de boom in 2011?',a:2,tol:0.05,uitleg:'2011 is t = −4. L = 4 + 0,5 · −4 = 2.',rtti:'T1',fouten:[[6,'Vóór 2015 is t negatief.']],id:'lij10',familie:'lij10'},
  {ld:'fw',type:'getal',q:'De lengte van een boom is L = 7 + 1,5t, met t in jaren en t = 0 in 2020. Hoe lang was de boom in 2017?',a:2.5,tol:0.05,uitleg:'2017 is t = −3. L = 7 + 1,5 · −3 = 2,5.',rtti:'T1',fouten:[[11.5,'Vóór 2020 is t negatief.']],id:'lij10-2',familie:'lij10'},
  {ld:'fw',type:'getal',q:'De lengte van een boom is L = 3 + 0,5t, met t in jaren en t = 0 in 2018. Hoe lang was de boom in 2015?',a:1.5,tol:0.05,uitleg:'2015 is t = −3. L = 3 + 0,5 · −3 = 1,5.',rtti:'T1',fouten:[[4.5,'Vóór 2018 is t negatief.']],id:'lij10-3',familie:'lij10'},
  {ld:'fw',type:'getal',q:'De lengte van een boom is L = 7 + 0,25t, met t in jaren en t = 0 in 2020. Hoe lang was de boom in 2018?',a:6.5,tol:0.05,uitleg:'2018 is t = −2. L = 7 + 0,25 · −2 = 6,5.',rtti:'T1',fouten:[[7.5,'Vóór 2020 is t negatief.']],id:'lij10-4',familie:'lij10'},
  {ld:'fw',type:'getal',q:'De lengte van een boom is L = 3 + 2t, met t in jaren en t = 0 in 2015. Hoe lang was de boom in 2012?',a:-3,tol:0.05,uitleg:'2012 is t = −3. L = 3 + 2 · −3 = −3.',rtti:'T1',fouten:[[9,'Vóór 2015 is t negatief.']],id:'lij10-5',familie:'lij10'},
  {ld:'form',type:'getal',q:'Bedrijf A rekent K = 20 + 3t en bedrijf B rekent K = 5 + 4t. Maak de verschilformule V = K(B) − K(A). Wat is V bij t = 30?',a:15,tol:0.05,uitleg:'V = (5 + 4t) − (20 + 3t) = −15 + t. Bij t = 30: V = 15.',rtti:'T1',fouten:[[-15,'Vul t = 30 in: −15 + 30 = 15.']],id:'lij11',familie:'lij11'},
  {ld:'form',type:'getal',q:'Bedrijf A rekent K = 29 + 4t en bedrijf B rekent K = 8 + 6t. Maak de verschilformule V = K(B) − K(A). Wat is V bij t = 20?',a:19,tol:0.05,uitleg:'V = (8 + 6t) − (29 + 4t) = −21 + 2t. Bij t = 20: V = 19.',rtti:'T1',fouten:[[237,'Dat is de som. Je zoekt het verschil.']],id:'lij11-2',familie:'lij11'},
  {ld:'form',type:'getal',q:'Bedrijf A rekent K = 25 + 2t en bedrijf B rekent K = 1 + 5t. Maak de verschilformule V = K(B) − K(A). Wat is V bij t = 40?',a:96,tol:0.05,uitleg:'V = (1 + 5t) − (25 + 2t) = −24 + 3t. Bij t = 40: V = 96.',rtti:'T1',fouten:[[306,'Dat is de som. Je zoekt het verschil.']],id:'lij11-3',familie:'lij11'},
  {ld:'form',type:'getal',q:'Bedrijf A rekent K = 21 + 5t en bedrijf B rekent K = 4 + 6t. Maak de verschilformule V = K(B) − K(A). Wat is V bij t = 20?',a:3,tol:0.05,uitleg:'V = (4 + 6t) − (21 + 5t) = −17 + 1t. Bij t = 20: V = 3.',rtti:'T1',fouten:[[245,'Dat is de som. Je zoekt het verschil.']],id:'lij11-4',familie:'lij11'},
  {ld:'form',type:'getal',q:'Bedrijf A rekent K = 13 + 3t en bedrijf B rekent K = 3 + 4t. Maak de verschilformule V = K(B) − K(A). Wat is V bij t = 20?',a:10,tol:0.05,uitleg:'V = (3 + 4t) − (13 + 3t) = −10 + 1t. Bij t = 20: V = 10.',rtti:'T1',fouten:[[156,'Dat is de som. Je zoekt het verschil.']],id:'lij11-5',familie:'lij11'}
 ]
});
})();
