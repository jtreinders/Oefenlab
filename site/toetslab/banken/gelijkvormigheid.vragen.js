/* Vragenbank: Gelijkvormigheid (wiskunde, havo/vwo leerjaar 3)
   Eigen vragen bij het Gelijkvormigheidslab. Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit de methode. */
(function(){
const L=['../wiskunde/gelijkvormigheidslab.html?tab=oefen','Oefen dit in het Gelijkvormigheidslab'];
TOETSLAB.add({
 id:'gelijkvormigheid', vak:'wiskunde', titel:"Gelijkvormigheid", jaren:[3], niveaus:['havo'],
 omschrijving:"Vergrotingsfactor, verhoudingstabel, gelijke hoeken, zandloper, snavel, x stellen en ruimtefiguren.",
 leerdoelen:[
  {id:'factor',t:'Je kunt de vergrotingsfactor berekenen en gebruiken.',lab:L},
  {id:'tabel',t:'Je kunt kruislings vermenigvuldigen.',lab:L},
  {id:'hoeken',t:'Je kunt overstaande hoeken, F-hoeken en Z-hoeken herkennen.',lab:L},
  {id:'zand',t:'Je kunt zijden berekenen in een zandloper.',lab:L},
  {id:'snavel',t:'Je kunt zijden berekenen in een snavel.',lab:L},
  {id:'x',t:'Je kunt een lengte berekenen door x te stellen.',lab:L},
  {id:'ruimte',t:'Je kunt gelijkvormigheid gebruiken in de ruimte.',lab:L}
 ],
 vragen:[
  {ld:'factor',type:'getal',q:'Driehoek PQR is een vergroting van ABC. AB = 4 en PQ = 10. Wat is de vergrotingsfactor?',a:2.5,tol:0.05,uitleg:'10 : 4 = 2,5.',rtti:'T1',fouten:[[0.4,'Omgekeerd: nieuw gedeeld door oud.']],id:'gel1'},
  {ld:'factor',type:'getal',q:'Factor 1,5; BC = 6. Hoe lang is QR?',a:9,tol:0.05,uitleg:'1,5 × 6 = 9.',rtti:'T1',id:'gel2'},
  {ld:'tabel',type:'getal',q:'Verhoudingstabel: 4 | 6 boven, 10 | x onder. Bereken x.',a:15,tol:0.05,uitleg:'4x = 60, x = 15.',rtti:'T1',id:'gel3'},
  {ld:'hoeken',type:'mc',q:'Twee evenwijdige lijnen en een snijlijn. Hoeken die aan verschillende kanten van de snijlijn tussen de evenwijdige lijnen liggen, heten …',opts:['F-hoeken','Z-hoeken','overstaande hoeken'],a:1,uitleg:'Z-hoeken: aan verschillende kanten, tussen de lijnen.',rtti:'R',id:'gel4'},
  {ld:'hoeken',type:'getal',q:'Bij twee evenwijdige lijnen is een hoek 65°. Hoe groot is de hoek ernaast op dezelfde lijn?',a:115,tol:0.05,uitleg:'Samen 180°: 180 − 65 = 115°.',rtti:'T1',eenheid:'°',id:'gel5'},
  {ld:'zand',type:'mc',q:'AB ∥ CD en AC en BD snijden in S. Waarom zijn △SAB en △SCD gelijkvormig?',opts:['overstaande hoeken en Z-hoeken','twee gelijke zijden','F-hoeken bij A en B'],a:0,uitleg:'∠S overstaand, ∠A = ∠C (Z-hoeken).',rtti:'I',id:'gel6'},
  {ld:'zand',type:'getal',q:'Zandloper: SA = 5, SC = 7,5, AB = 6. Bereken CD.',a:9,tol:0.05,uitleg:'Factor 1,5: CD = 9.',rtti:'T1',id:'gel7'},
  {ld:'snavel',type:'getal',q:'DE ∥ BC, AD = 3, AB = 9, BC = 12. Bereken DE.',a:4,tol:0.05,uitleg:'Factor 3/9 = 1/3: DE = 4.',rtti:'T1',fouten:[[6,'AD hoort bij AB, niet bij DB.']],id:'gel8'},
  {ld:'x',type:'getal',q:'DE ∥ BC, AD = x, DB = 4, DE = 3, BC = 7. Bereken x.',a:3,tol:0.05,uitleg:'x : (x + 4) = 3 : 7 → 7x = 3x + 12 → x = 3.',rtti:'T2',id:'gel9'},
  {ld:'ruimte',type:'getal',q:'Piramide T.ABCD, AB = 10, TA = 6, PQ ∥ AB met TP = 2,4. Bereken PQ.',a:4,tol:0.05,uitleg:'Factor 2,4/6 = 0,4: PQ = 4.',rtti:'T2',id:'gel10'}
 ]
});
})();
