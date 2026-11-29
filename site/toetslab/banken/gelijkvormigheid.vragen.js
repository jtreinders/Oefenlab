/* Vragenbank: Gelijkvormigheid (wiskunde, havo/vwo leerjaar 3)
   Eigen vragen bij het Gelijkvormigheidslab. Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit de methode.
   Elke vraag heeft extra versies met dezelfde familie: bij een nieuwe toets kan een andere versie komen (#752).
   Gemaakt met bronnen/toetslab/wiskunde/varianten.py; pas daar aan en draai het opnieuw.
*/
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
  {ld:'factor',type:'getal',q:'Driehoek PQR is een vergroting van ABC. AB = 4 en PQ = 10. Wat is de vergrotingsfactor?',a:2.5,tol:0.05,uitleg:'10 : 4 = 2,5.',rtti:'T1',fouten:[[0.4,'Omgekeerd: nieuw gedeeld door oud.']],id:'gel1',familie:'gel1'},
  {ld:'factor',type:'getal',q:'Driehoek PQR is een vergroting van ABC. AB = 2 en PQ = 6. Wat is de vergrotingsfactor?',a:3,tol:0.05,uitleg:'6 : 2 = 3.',rtti:'T1',fouten:[[0.333,'Omgekeerd: nieuw gedeeld door oud.']],id:'gel1-2',familie:'gel1'},
  {ld:'factor',type:'getal',q:'Driehoek PQR is een vergroting van ABC. AB = 8 en PQ = 16. Wat is de vergrotingsfactor?',a:2,tol:0.05,uitleg:'16 : 8 = 2.',rtti:'T1',fouten:[[0.5,'Omgekeerd: nieuw gedeeld door oud.']],id:'gel1-3',familie:'gel1'},
  {ld:'factor',type:'getal',q:'Driehoek PQR is een vergroting van ABC. AB = 4 en PQ = 8. Wat is de vergrotingsfactor?',a:2,tol:0.05,uitleg:'8 : 4 = 2.',rtti:'T1',fouten:[[0.5,'Omgekeerd: nieuw gedeeld door oud.']],id:'gel1-4',familie:'gel1'},
  {ld:'factor',type:'getal',q:'Driehoek PQR is een vergroting van ABC. AB = 2 en PQ = 4. Wat is de vergrotingsfactor?',a:2,tol:0.05,uitleg:'4 : 2 = 2.',rtti:'T1',fouten:[[0.5,'Omgekeerd: nieuw gedeeld door oud.']],id:'gel1-5',familie:'gel1'},
  {ld:'factor',type:'getal',q:'Factor 1,5; BC = 6. Hoe lang is QR?',a:9,tol:0.05,uitleg:'1,5 × 6 = 9.',rtti:'T1',id:'gel2',familie:'gel2'},
  {ld:'factor',type:'getal',q:'Factor 0,5; BC = 6. Hoe lang is QR?',a:3.0,tol:0.05,uitleg:'0,5 × 6 = 3.',rtti:'T1',id:'gel2-2',familie:'gel2'},
  {ld:'factor',type:'getal',q:'Factor 2,5; BC = 8. Hoe lang is QR?',a:20.0,tol:0.05,uitleg:'2,5 × 8 = 20.',rtti:'T1',id:'gel2-3',familie:'gel2'},
  {ld:'factor',type:'getal',q:'Factor 3; BC = 8. Hoe lang is QR?',a:24,tol:0.05,uitleg:'3 × 8 = 24.',rtti:'T1',id:'gel2-4',familie:'gel2'},
  {ld:'factor',type:'getal',q:'Factor 2,5; BC = 10. Hoe lang is QR?',a:25.0,tol:0.05,uitleg:'2,5 × 10 = 25.',rtti:'T1',id:'gel2-5',familie:'gel2'},
  {ld:'tabel',type:'getal',q:'Verhoudingstabel: 4 | 6 boven, 10 | x onder. Bereken x.',a:15,tol:0.05,uitleg:'4x = 60, x = 15.',rtti:'T1',id:'gel3',familie:'gel3'},
  {ld:'tabel',type:'getal',q:'Verhoudingstabel: 3 | 5 boven, 6 | x onder. Bereken x.',a:10,tol:0.05,uitleg:'3x = 5 · 6 = 30, x = 10.',rtti:'T1',id:'gel3-2',familie:'gel3'},
  {ld:'tabel',type:'getal',q:'Verhoudingstabel: 3 | 8 boven, 6 | x onder. Bereken x.',a:16,tol:0.05,uitleg:'3x = 8 · 6 = 48, x = 16.',rtti:'T1',id:'gel3-3',familie:'gel3'},
  {ld:'tabel',type:'getal',q:'Verhoudingstabel: 6 | 2 boven, 12 | x onder. Bereken x.',a:4,tol:0.05,uitleg:'6x = 2 · 12 = 24, x = 4.',rtti:'T1',id:'gel3-4',familie:'gel3'},
  {ld:'tabel',type:'getal',q:'Verhoudingstabel: 2 | 8 boven, 11 | x onder. Bereken x.',a:44,tol:0.05,uitleg:'2x = 8 · 11 = 88, x = 44.',rtti:'T1',id:'gel3-5',familie:'gel3'},
  {ld:'hoeken',type:'mc',q:'Twee evenwijdige lijnen en een snijlijn. Hoeken die aan verschillende kanten van de snijlijn tussen de evenwijdige lijnen liggen, heten …',opts:['F-hoeken','Z-hoeken','overstaande hoeken'],a:1,uitleg:'Z-hoeken: aan verschillende kanten, tussen de lijnen.',rtti:'R',id:'gel4',familie:'gel4'},
  {ld:'hoeken',type:'mc',q:'Twee evenwijdige lijnen en een snijlijn. Hoeken die tegenover elkaar bij één snijpunt liggen, heten …',opts:['F-hoeken','Z-hoeken','overstaande hoeken'],a:2,uitleg:'Overstaande hoeken liggen tegenover elkaar bij één snijpunt.',rtti:'R',id:'gel4-2',familie:'gel4'},
  {ld:'hoeken',type:'mc',q:'Twee evenwijdige lijnen en een snijlijn. Hoeken die aan dezelfde kant van de snijlijn, op dezelfde plek bij elke evenwijdige lijn liggen, heten …',opts:['F-hoeken','Z-hoeken','overstaande hoeken'],a:0,uitleg:'F-hoeken: dezelfde plek bij elke lijn.',rtti:'R',id:'gel4-3',familie:'gel4'},
  {ld:'hoeken',type:'getal',q:'Bij twee evenwijdige lijnen is een hoek 65°. Hoe groot is de hoek ernaast op dezelfde lijn?',a:115,tol:0.05,uitleg:'Samen 180°: 180 − 65 = 115°.',rtti:'T1',eenheid:'°',id:'gel5',familie:'gel5'},
  {ld:'hoeken',type:'getal',q:'Bij twee evenwijdige lijnen is een hoek 72°. Hoe groot is de hoek ernaast op dezelfde lijn?',a:108,tol:0.05,uitleg:'Samen 180°: 180 − 72 = 108°.',rtti:'T1',eenheid:'°',id:'gel5-2',familie:'gel5'},
  {ld:'hoeken',type:'getal',q:'Bij twee evenwijdige lijnen is een hoek 104°. Hoe groot is de hoek ernaast op dezelfde lijn?',a:76,tol:0.05,uitleg:'Samen 180°: 180 − 104 = 76°.',rtti:'T1',eenheid:'°',id:'gel5-3',familie:'gel5'},
  {ld:'hoeken',type:'getal',q:'Bij twee evenwijdige lijnen is een hoek 118°. Hoe groot is de hoek ernaast op dezelfde lijn?',a:62,tol:0.05,uitleg:'Samen 180°: 180 − 118 = 62°.',rtti:'T1',eenheid:'°',id:'gel5-4',familie:'gel5'},
  {ld:'hoeken',type:'getal',q:'Bij twee evenwijdige lijnen is een hoek 48°. Hoe groot is de hoek ernaast op dezelfde lijn?',a:132,tol:0.05,uitleg:'Samen 180°: 180 − 48 = 132°.',rtti:'T1',eenheid:'°',id:'gel5-5',familie:'gel5'},
  {ld:'zand',type:'mc',q:'AB ∥ CD en AC en BD snijden in S. Waarom zijn △SAB en △SCD gelijkvormig?',opts:['overstaande hoeken en Z-hoeken','twee gelijke zijden','F-hoeken bij A en B'],a:0,uitleg:'∠S overstaand, ∠A = ∠C (Z-hoeken).',rtti:'I',id:'gel6'},
  {ld:'zand',type:'getal',q:'Zandloper: SA = 5, SC = 7,5, AB = 6. Bereken CD.',a:9,tol:0.05,uitleg:'Factor 1,5: CD = 9.',rtti:'T1',id:'gel7',familie:'gel7'},
  {ld:'zand',type:'getal',q:'Zandloper: SA = 6, SC = 12, AB = 4. Bereken CD.',a:8,tol:0.05,uitleg:'Factor 2: CD = 8.',rtti:'T1',id:'gel7-2',familie:'gel7'},
  {ld:'zand',type:'getal',q:'Zandloper: SA = 6, SC = 12, AB = 6. Bereken CD.',a:12,tol:0.05,uitleg:'Factor 2: CD = 12.',rtti:'T1',id:'gel7-3',familie:'gel7'},
  {ld:'zand',type:'getal',q:'Zandloper: SA = 6, SC = 9, AB = 8. Bereken CD.',a:12.0,tol:0.05,uitleg:'Factor 1,5: CD = 12.',rtti:'T1',id:'gel7-4',familie:'gel7'},
  {ld:'zand',type:'getal',q:'Zandloper: SA = 4, SC = 12, AB = 3. Bereken CD.',a:9,tol:0.05,uitleg:'Factor 3: CD = 9.',rtti:'T1',id:'gel7-5',familie:'gel7'},
  {ld:'snavel',type:'getal',q:'DE ∥ BC, AD = 3, AB = 9, BC = 12. Bereken DE.',a:4,tol:0.05,uitleg:'Factor 3/9 = 1/3: DE = 4.',rtti:'T1',fouten:[[6,'AD hoort bij AB, niet bij DB.']],id:'gel8',familie:'gel8'},
  {ld:'snavel',type:'getal',q:'DE ∥ BC, AD = 5, AB = 15, BC = 15. Bereken DE.',a:5,tol:0.05,uitleg:'Factor 5/15: DE = 15 : 3 = 5.',rtti:'T1',fouten:[[7.5,'AD hoort bij AB, niet bij DB.']],id:'gel8-2',familie:'gel8'},
  {ld:'snavel',type:'getal',q:'DE ∥ BC, AD = 2, AB = 4, BC = 6. Bereken DE.',a:3,tol:0.05,uitleg:'Factor 2/4: DE = 6 : 2 = 3.',rtti:'T1',fouten:[[6.0,'AD hoort bij AB, niet bij DB.']],id:'gel8-3',familie:'gel8'},
  {ld:'snavel',type:'getal',q:'DE ∥ BC, AD = 5, AB = 20, BC = 24. Bereken DE.',a:6,tol:0.05,uitleg:'Factor 5/20: DE = 24 : 4 = 6.',rtti:'T1',fouten:[[8.0,'AD hoort bij AB, niet bij DB.']],id:'gel8-4',familie:'gel8'},
  {ld:'snavel',type:'getal',q:'DE ∥ BC, AD = 5, AB = 10, BC = 12. Bereken DE.',a:6,tol:0.05,uitleg:'Factor 5/10: DE = 12 : 2 = 6.',rtti:'T1',fouten:[[12.0,'AD hoort bij AB, niet bij DB.']],id:'gel8-5',familie:'gel8'},
  {ld:'x',type:'getal',q:'DE ∥ BC, AD = x, DB = 4, DE = 3, BC = 7. Bereken x.',a:3,tol:0.05,uitleg:'x : (x + 4) = 3 : 7 → 7x = 3x + 12 → x = 3.',rtti:'T2',id:'gel9',familie:'gel9'},
  {ld:'x',type:'getal',q:'DE ∥ BC, AD = x, DB = 4, DE = 6, BC = 8. Bereken x.',a:12,tol:0.05,uitleg:'x : (x + 4) = 6 : 8 → 8x = 6x + 24 → 2x = 24 → x = 12.',rtti:'T2',id:'gel9-2',familie:'gel9'},
  {ld:'x',type:'getal',q:'DE ∥ BC, AD = x, DB = 8, DE = 4, BC = 5. Bereken x.',a:32,tol:0.05,uitleg:'x : (x + 8) = 4 : 5 → 5x = 4x + 32 → 1x = 32 → x = 32.',rtti:'T2',id:'gel9-3',familie:'gel9'},
  {ld:'x',type:'getal',q:'DE ∥ BC, AD = x, DB = 4, DE = 5, BC = 9. Bereken x.',a:5,tol:0.05,uitleg:'x : (x + 4) = 5 : 9 → 9x = 5x + 20 → 4x = 20 → x = 5.',rtti:'T2',id:'gel9-4',familie:'gel9'},
  {ld:'x',type:'getal',q:'DE ∥ BC, AD = x, DB = 4, DE = 3, BC = 6. Bereken x.',a:4,tol:0.05,uitleg:'x : (x + 4) = 3 : 6 → 6x = 3x + 12 → 3x = 12 → x = 4.',rtti:'T2',id:'gel9-5',familie:'gel9'},
  {ld:'ruimte',type:'getal',q:'Piramide T.ABCD, AB = 10, TA = 6, PQ ∥ AB met TP = 2,4. Bereken PQ.',a:4,tol:0.05,uitleg:'Factor 2,4/6 = 0,4: PQ = 4.',rtti:'T2',id:'gel10',familie:'gel10'},
  {ld:'ruimte',type:'getal',q:'Piramide T.ABCD, AB = 12, TA = 10, PQ ∥ AB met TP = 2,5. Bereken PQ.',a:3.0,tol:0.05,uitleg:'Factor 2,5/10 = 0,25: PQ = 3.',rtti:'T2',id:'gel10-2',familie:'gel10'},
  {ld:'ruimte',type:'getal',q:'Piramide T.ABCD, AB = 10, TA = 8, PQ ∥ AB met TP = 6. Bereken PQ.',a:7.5,tol:0.05,uitleg:'Factor 6/8 = 0,75: PQ = 7,5.',rtti:'T2',id:'gel10-3',familie:'gel10'},
  {ld:'ruimte',type:'getal',q:'Piramide T.ABCD, AB = 8, TA = 6, PQ ∥ AB met TP = 2,4. Bereken PQ.',a:3.2,tol:0.05,uitleg:'Factor 2,4/6 = 0,4: PQ = 3,2.',rtti:'T2',id:'gel10-4',familie:'gel10'},
  {ld:'ruimte',type:'getal',q:'Piramide T.ABCD, AB = 12, TA = 6, PQ ∥ AB met TP = 4,5. Bereken PQ.',a:9.0,tol:0.05,uitleg:'Factor 4,5/6 = 0,75: PQ = 9.',rtti:'T2',id:'gel10-5',familie:'gel10'},
  {ld:'factor',type:'getal',q:'Een kaart heeft schaal 1 : 25 000. Op de kaart is een weg 6 cm. Hoeveel km is de weg in het echt?',a:1.5,tol:0.005,uitleg:'6 × 25 000 = 150 000 cm = 1,5 km.',rtti:'T1',eenheid:'km',fouten:[[15,'150 000 cm is 1500 m, dus 1,5 km.']],id:'gel11',familie:'gel11'},
  {ld:'factor',type:'getal',q:'Een kaart heeft schaal 1 : 10 000. Op de kaart is een weg 4 cm. Hoeveel km is de weg in het echt?',a:0.4,tol:0.005,uitleg:'4 × 10 000 = 40 000 cm = 0,4 km.',rtti:'T1',eenheid:'km',fouten:[[4.0,'40 000 cm is 400 m, dus 0,4 km.']],id:'gel11-2',familie:'gel11'},
  {ld:'factor',type:'getal',q:'Een kaart heeft schaal 1 : 50 000. Op de kaart is een weg 3 cm. Hoeveel km is de weg in het echt?',a:1.5,tol:0.005,uitleg:'3 × 50 000 = 150 000 cm = 1,5 km.',rtti:'T1',eenheid:'km',fouten:[[15.0,'150 000 cm is 1500 m, dus 1,5 km.']],id:'gel11-3',familie:'gel11'},
  {ld:'factor',type:'getal',q:'Een kaart heeft schaal 1 : 20 000. Op de kaart is een weg 12 cm. Hoeveel km is de weg in het echt?',a:2.4,tol:0.005,uitleg:'12 × 20 000 = 240 000 cm = 2,4 km.',rtti:'T1',eenheid:'km',fouten:[[24.0,'240 000 cm is 2400 m, dus 2,4 km.']],id:'gel11-4',familie:'gel11'},
  {ld:'factor',type:'getal',q:'Een kaart heeft schaal 1 : 25 000. Op de kaart is een weg 3 cm. Hoeveel km is de weg in het echt?',a:0.75,tol:0.005,uitleg:'3 × 25 000 = 75 000 cm = 0,75 km.',rtti:'T1',eenheid:'km',fouten:[[7.5,'75 000 cm is 750 m, dus 0,75 km.']],id:'gel11-5',familie:'gel11'},
  {ld:'factor',type:'getal',q:'Een foto wordt vergroot met factor 3. De oppervlakte was 40 cm². Hoe groot is de oppervlakte nu?',a:360,tol:0.05,uitleg:'Oppervlakte × k² = 40 × 9 = 360 cm².',rtti:'T1',eenheid:'cm²',fouten:[[120,'Bij oppervlakte vermenigvuldig je met k², niet met k.']],id:'gel12',familie:'gel12'},
  {ld:'factor',type:'getal',q:'Een foto wordt vergroot met factor 0,5. De oppervlakte was 40 cm². Hoe groot is de oppervlakte nu?',a:10.0,tol:0.05,uitleg:'Oppervlakte × k² = 40 × 0,25 = 10 cm².',rtti:'T1',eenheid:'cm²',fouten:[[20.0,'Bij oppervlakte vermenigvuldig je met k², niet met k.']],id:'gel12-2',familie:'gel12'},
  {ld:'factor',type:'getal',q:'Een foto wordt vergroot met factor 3. De oppervlakte was 80 cm². Hoe groot is de oppervlakte nu?',a:720,tol:0.05,uitleg:'Oppervlakte × k² = 80 × 9 = 720 cm².',rtti:'T1',eenheid:'cm²',fouten:[[240,'Bij oppervlakte vermenigvuldig je met k², niet met k.']],id:'gel12-3',familie:'gel12'},
  {ld:'factor',type:'getal',q:'Een foto wordt vergroot met factor 3. De oppervlakte was 60 cm². Hoe groot is de oppervlakte nu?',a:540,tol:0.05,uitleg:'Oppervlakte × k² = 60 × 9 = 540 cm².',rtti:'T1',eenheid:'cm²',fouten:[[180,'Bij oppervlakte vermenigvuldig je met k², niet met k.']],id:'gel12-4',familie:'gel12'},
  {ld:'factor',type:'getal',q:'Een foto wordt vergroot met factor 4. De oppervlakte was 80 cm². Hoe groot is de oppervlakte nu?',a:1280,tol:0.05,uitleg:'Oppervlakte × k² = 80 × 16 = 1280 cm².',rtti:'T1',eenheid:'cm²',fouten:[[320,'Bij oppervlakte vermenigvuldig je met k², niet met k.']],id:'gel12-5',familie:'gel12'}
 ]
});
})();
