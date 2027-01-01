/* Vragenbank: Vergelijkingen met complexe oplossingen (wiskunde, vwo wiskunde D en hoger onderwijs)
   Eigen vragen bij Vergelijkingen met complexe oplossingen. Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit de methode.
   Elke vraag heeft extra versies met dezelfde familie: bij een nieuwe toets kan een andere versie komen (#752).
   Gemaakt met bronnen/toetslab/wiskunde/varianten.py; pas daar aan en draai het opnieuw.
*/
(function(){
const L=['../wiskunde/complexe-vergelijkingen.html?tab=oefen','Oefen dit bij Vergelijkingen met complexe oplossingen'];
TOETSLAB.add({
 id:'complexe-vergelijkingen', vak:'wiskunde', titel:"Vergelijkingen met complexe oplossingen", jaren:[4,5,6], niveaus:['vwo'],
 omschrijving:"z² = −k, discriminant, abc-formule en kwadraat afsplitsen met complexe uitkomsten, geconjugeerde paren en de koppeling met de parabool.",
 leerdoelen:[
  {id:'neg',t:'Je kunt z² = −k oplossen met i.',lab:L},
  {id:'disc',t:'Je kunt met de discriminant bepalen of de oplossingen reëel of complex zijn.',lab:L},
  {id:'abc',t:'Je kunt de abc-formule gebruiken als D negatief is.',lab:L},
  {id:'afsplits',t:'Je kunt kwadraat afsplitsen met een complexe uitkomst.',lab:L},
  {id:'paar',t:'Je weet dat complexe oplossingen in geconjugeerde paren komen en je kunt de vergelijking opstellen.',lab:L},
  {id:'grafiek',t:'Je kunt de oplossingen koppelen aan de top van de parabool.',lab:L}
 ],
 vragen:[
  {ld:'neg',type:'getal',q:'Los op: z² = −64. Geef het getal voor i bij de oplossing met de plus.',a:8,tol:0.005,uitleg:'(±8i)² = 64 · i² = −64. Dus z = ±8i.',rtti:'R',fouten:[[64,'Neem nog de wortel.']],id:'com1',familie:'com1'},
  {ld:'neg',type:'getal',q:'Los op: z² = −121. Geef het getal voor i bij de oplossing met de plus.',a:11,tol:0.005,uitleg:'(±11i)² = 121 · i² = −121. Dus z = ±11i.',rtti:'R',fouten:[[121,'Neem nog de wortel.']],id:'com1-2',familie:'com1'},
  {ld:'neg',type:'getal',q:'Los op: z² = −81. Geef het getal voor i bij de oplossing met de plus.',a:9,tol:0.005,uitleg:'(±9i)² = 81 · i² = −81. Dus z = ±9i.',rtti:'R',fouten:[[81,'Neem nog de wortel.']],id:'com1-3',familie:'com1'},
  {ld:'neg',type:'getal',q:'Los op: z² = −16. Geef het getal voor i bij de oplossing met de plus.',a:4,tol:0.005,uitleg:'(±4i)² = 16 · i² = −16. Dus z = ±4i.',rtti:'R',fouten:[[16,'Neem nog de wortel.']],id:'com1-4',familie:'com1'},
  {ld:'neg',type:'getal',q:'Los op: z² = −4. Geef het getal voor i bij de oplossing met de plus.',a:2,tol:0.005,uitleg:'(±2i)² = 4 · i² = −4. Dus z = ±2i.',rtti:'R',fouten:[[4,'Neem nog de wortel.']],id:'com1-5',familie:'com1'},
  {ld:'disc',type:'getal',q:'Bereken de discriminant van 2z² + 8z + 26 = 0.',a:-144,tol:0.005,uitleg:'D = b² − 4ac = 64 − 208 = −144.',rtti:'T1',fouten:[[272,'Het is min 4ac.']],id:'com2',familie:'com2'},
  {ld:'disc',type:'getal',q:'Bereken de discriminant van 2z² − 12z + 20 = 0.',a:-16,tol:0.005,uitleg:'D = b² − 4ac = 144 − 160 = −16.',rtti:'T1',fouten:[[304,'Het is min 4ac.']],id:'com2-2',familie:'com2'},
  {ld:'disc',type:'getal',q:'Bereken de discriminant van z² + 6z + 13 = 0.',a:-16,tol:0.005,uitleg:'D = b² − 4ac = 36 − 52 = −16.',rtti:'T1',fouten:[[88,'Het is min 4ac.']],id:'com2-3',familie:'com2'},
  {ld:'disc',type:'getal',q:'Bereken de discriminant van z² − 4z + 13 = 0.',a:-36,tol:0.005,uitleg:'D = b² − 4ac = 16 − 52 = −36.',rtti:'T1',fouten:[[68,'Het is min 4ac.']],id:'com2-4',familie:'com2'},
  {ld:'disc',type:'getal',q:'Bereken de discriminant van 3z² + 18z + 30 = 0.',a:-36,tol:0.005,uitleg:'D = b² − 4ac = 324 − 360 = −36.',rtti:'T1',fouten:[[684,'Het is min 4ac.']],id:'com2-5',familie:'com2'},
  {ld:'disc',type:'mc',q:'Wat voor oplossingen heeft z² + 1 = 0?',opts:['twee reële oplossingen','één reële oplossing','geen reële oplossingen, wel twee complexe'],a:2,uitleg:'D = −4. Negatief: geen reële oplossingen, wel twee complexe.',rtti:'T1',id:'com3',familie:'com3'},
  {ld:'disc',type:'mc',q:'Wat voor oplossingen heeft z² + 6z + 9 = 0?',opts:['twee reële oplossingen','één reële oplossing','geen reële oplossingen, wel twee complexe'],a:1,uitleg:'D = 0. Nul: één reële oplossing.',rtti:'T1',id:'com3-2',familie:'com3'},
  {ld:'disc',type:'mc',q:'Wat voor oplossingen heeft z² − 4z + 3 = 0?',opts:['twee reële oplossingen','één reële oplossing','geen reële oplossingen, wel twee complexe'],a:0,uitleg:'D = 4. Positief: twee reële oplossingen.',rtti:'T1',id:'com3-3',familie:'com3'},
  {ld:'disc',type:'mc',q:'Wat voor oplossingen heeft z² − 4z + 13 = 0?',opts:['twee reële oplossingen','één reële oplossing','geen reële oplossingen, wel twee complexe'],a:2,uitleg:'D = −36. Negatief: geen reële oplossingen, wel twee complexe.',rtti:'T1',id:'com3-4',familie:'com3'},
  {ld:'disc',type:'mc',q:'Wat voor oplossingen heeft z² + 4z + 4 = 0?',opts:['twee reële oplossingen','één reële oplossing','geen reële oplossingen, wel twee complexe'],a:1,uitleg:'D = 0. Nul: één reële oplossing.',rtti:'T1',id:'com3-5',familie:'com3'},
  {ld:'abc',type:'getal',q:'Los op: z² − 2z + 2 = 0. Geef het imaginaire deel van de oplossing met de plus.',a:1,tol:0.005,uitleg:'D = −4, √D = 2i. z = (2 ± 2i) / 2 = 1 + i of 1 − i.',rtti:'T2',fouten:[[2,'Deel het imaginaire deel ook door 2a.']],id:'com4',familie:'com4'},
  {ld:'abc',type:'getal',q:'Los op: z² + 4z + 13 = 0. Geef het imaginaire deel van de oplossing met de plus.',a:3,tol:0.005,uitleg:'D = −36, √D = 6i. z = (−4 ± 6i) / 2 = −2 + 3i of −2 − 3i.',rtti:'T2',fouten:[[6,'Deel het imaginaire deel ook door 2a.']],id:'com4-2',familie:'com4'},
  {ld:'abc',type:'getal',q:'Los op: z² + 2z + 5 = 0. Geef het reële deel van de oplossingen.',a:-1,tol:0.005,uitleg:'D = −16, √D = 4i. z = (−2 ± 4i) / 2 = −1 + 2i of −1 − 2i.',rtti:'T2',fouten:[[1,'Let op het teken: het reële deel is −b / 2a.']],id:'com4-3',familie:'com4'},
  {ld:'abc',type:'getal',q:'Los op: z² − 6z + 13 = 0. Geef het reële deel van de oplossingen.',a:3,tol:0.005,uitleg:'D = −16, √D = 4i. z = (6 ± 4i) / 2 = 3 + 2i of 3 − 2i.',rtti:'T2',fouten:[[-3,'Let op het teken: het reële deel is −b / 2a.']],id:'com4-4',familie:'com4'},
  {ld:'abc',type:'getal',q:'Los op: 3z² + 27 = 0. Geef het reële deel van de oplossingen.',a:0,tol:0.005,uitleg:'D = −324, √D = 18i. z = (0 ± 18i) / 6 = 3i of −3i.',rtti:'T2',id:'com4-5',familie:'com4'},
  {ld:'afsplits',type:'getal',q:'Schrijf z² − 2z + 2 = 0 als (z − 1)² = getal. Welk getal?',a:-1,tol:0.005,uitleg:'(z − 1)² = z² − 2z + 1, dus (z − 1)² = 1 − 2 = −1.',rtti:'T1',fouten:[[1,'Het is p² − c, en dat is hier negatief.']],id:'com5',familie:'com5'},
  {ld:'afsplits',type:'getal',q:'Schrijf z² + 4z + 8 = 0 als (z + 2)² = getal. Welk getal?',a:-4,tol:0.005,uitleg:'(z + 2)² = z² + 4z + 4, dus (z + 2)² = 4 − 8 = −4.',rtti:'T1',fouten:[[4,'Het is p² − c, en dat is hier negatief.']],id:'com5-2',familie:'com5'},
  {ld:'afsplits',type:'getal',q:'Schrijf z² − 4z + 5 = 0 als (z − 2)² = getal. Welk getal?',a:-1,tol:0.005,uitleg:'(z − 2)² = z² − 4z + 4, dus (z − 2)² = 4 − 5 = −1.',rtti:'T1',fouten:[[1,'Het is p² − c, en dat is hier negatief.']],id:'com5-3',familie:'com5'},
  {ld:'afsplits',type:'getal',q:'Schrijf z² − 2z + 5 = 0 als (z − 1)² = getal. Welk getal?',a:-4,tol:0.005,uitleg:'(z − 1)² = z² − 2z + 1, dus (z − 1)² = 1 − 5 = −4.',rtti:'T1',fouten:[[4,'Het is p² − c, en dat is hier negatief.']],id:'com5-4',familie:'com5'},
  {ld:'afsplits',type:'getal',q:'Schrijf z² + 4 = 0 als z² = getal. Welk getal?',a:-4,tol:0.005,uitleg:'Er is geen term met z. Dus z² = −4.',rtti:'T1',fouten:[[4,'Het is p² − c, en dat is hier negatief.']],id:'com5-5',familie:'com5'},
  {ld:'paar',type:'mc',q:'z² + 4z + 8 = 0 heeft de oplossing −2 + 2i. Wat is de andere oplossing?',opts:['2 − 2i','−2 − 2i','2 + 2i'],a:1,uitleg:'Bij reële coëfficiënten is de andere oplossing de geconjugeerde.',rtti:'R',id:'com6',familie:'com6'},
  {ld:'paar',type:'mc',q:'z² + 6z + 10 = 0 heeft de oplossing −3 + i. Wat is de andere oplossing?',opts:['3 − i','−3 − i','3 + i'],a:1,uitleg:'Bij reële coëfficiënten is de andere oplossing de geconjugeerde.',rtti:'R',id:'com6-2',familie:'com6'},
  {ld:'paar',type:'mc',q:'z² + 9 = 0 heeft de oplossing 3i. Wat is de andere oplossing?',opts:['−3','−3i','3'],a:1,uitleg:'Bij reële coëfficiënten is de andere oplossing de geconjugeerde.',rtti:'R',id:'com6-3',familie:'com6'},
  {ld:'paar',type:'mc',q:'z² − 6z + 13 = 0 heeft de oplossing 3 + 2i. Wat is de andere oplossing?',opts:['−3 − 2i','−3 + 2i','3 − 2i'],a:2,uitleg:'Bij reële coëfficiënten is de andere oplossing de geconjugeerde.',rtti:'R',id:'com6-4',familie:'com6'},
  {ld:'paar',type:'mc',q:'z² + 2z + 5 = 0 heeft de oplossing −1 + 2i. Wat is de andere oplossing?',opts:['−1 − 2i','1 + 2i','1 − 2i'],a:0,uitleg:'Bij reële coëfficiënten is de andere oplossing de geconjugeerde.',rtti:'R',id:'com6-5',familie:'com6'},
  {ld:'paar',type:'getal',q:'z² + bz + c = 0 heeft de oplossingen −3 + i en −3 − i. Bereken c.',a:10,tol:0.005,uitleg:'c = z₁ · z₂ = (−3)² + 1² = 10.',rtti:'T2',fouten:[[8,'Gebruik i² = −1: het wordt p² + q².'],[6,'Dat is b.']],id:'com7',familie:'com7'},
  {ld:'paar',type:'getal',q:'z² + bz + c = 0 heeft de oplossingen −2 + i en −2 − i. Bereken c.',a:5,tol:0.005,uitleg:'c = z₁ · z₂ = (−2)² + 1² = 5.',rtti:'T2',fouten:[[3,'Gebruik i² = −1: het wordt p² + q².'],[4,'Dat is b.']],id:'com7-2',familie:'com7'},
  {ld:'paar',type:'getal',q:'z² + bz + c = 0 heeft de oplossingen 3 + 4i en 3 − 4i. Bereken c.',a:25,tol:0.005,uitleg:'c = z₁ · z₂ = 3² + 4² = 25.',rtti:'T2',fouten:[[-7,'Gebruik i² = −1: het wordt p² + q².'],[-6,'Dat is b.']],id:'com7-3',familie:'com7'},
  {ld:'paar',type:'getal',q:'z² + bz + c = 0 heeft de oplossingen −1 + 4i en −1 − 4i. Bereken c.',a:17,tol:0.005,uitleg:'c = z₁ · z₂ = (−1)² + 4² = 17.',rtti:'T2',fouten:[[-15,'Gebruik i² = −1: het wordt p² + q².'],[2,'Dat is b.']],id:'com7-4',familie:'com7'},
  {ld:'paar',type:'getal',q:'z² + bz + c = 0 heeft de oplossingen −2 + 2i en −2 − 2i. Bereken c.',a:8,tol:0.005,uitleg:'c = z₁ · z₂ = (−2)² + 2² = 8.',rtti:'T2',fouten:[[0,'Gebruik i² = −1: het wordt p² + q².'],[4,'Dat is b.']],id:'com7-5',familie:'com7'},
  {ld:'grafiek',type:'getal',q:'De parabool y = x² + bx + c heeft top (−3, 16). Wat is het imaginaire deel van de oplossing met de plus van x² + bx + c = 0?',a:4,tol:0.005,uitleg:'Het reële deel is de x van de top. Het imaginaire deel is de wortel van de y van de top: −3 ± √16 · i = −3 + 4i en −3 − 4i.',rtti:'I',fouten:[[16,'Neem de wortel van de y van de top.'],[-3,'Dat is het reële deel.']],id:'com8',familie:'com8'},
  {ld:'grafiek',type:'getal',q:'De parabool y = x² + bx + c heeft top (−1, 16). Wat is het imaginaire deel van de oplossing met de plus van x² + bx + c = 0?',a:4,tol:0.005,uitleg:'Het reële deel is de x van de top. Het imaginaire deel is de wortel van de y van de top: −1 ± √16 · i = −1 + 4i en −1 − 4i.',rtti:'I',fouten:[[16,'Neem de wortel van de y van de top.'],[-1,'Dat is het reële deel.']],id:'com8-2',familie:'com8'},
  {ld:'grafiek',type:'getal',q:'De parabool y = x² + bx + c heeft top (1, 16). Wat is het imaginaire deel van de oplossing met de plus van x² + bx + c = 0?',a:4,tol:0.005,uitleg:'Het reële deel is de x van de top. Het imaginaire deel is de wortel van de y van de top: 1 ± √16 · i = 1 + 4i en 1 − 4i.',rtti:'I',fouten:[[16,'Neem de wortel van de y van de top.'],[1,'Dat is het reële deel.']],id:'com8-3',familie:'com8'},
  {ld:'grafiek',type:'getal',q:'De parabool y = x² + bx + c heeft top (2, 4). Wat is het imaginaire deel van de oplossing met de plus van x² + bx + c = 0?',a:2,tol:0.005,uitleg:'Het reële deel is de x van de top. Het imaginaire deel is de wortel van de y van de top: 2 ± √4 · i = 2 + 2i en 2 − 2i.',rtti:'I',fouten:[[4,'Neem de wortel van de y van de top.']],id:'com8-4',familie:'com8'},
  {ld:'grafiek',type:'getal',q:'De parabool y = x² + bx + c heeft top (3, 4). Wat is het imaginaire deel van de oplossing met de plus van x² + bx + c = 0?',a:2,tol:0.005,uitleg:'Het reële deel is de x van de top. Het imaginaire deel is de wortel van de y van de top: 3 ± √4 · i = 3 + 2i en 3 − 2i.',rtti:'I',fouten:[[4,'Neem de wortel van de y van de top.'],[3,'Dat is het reële deel.']],id:'com8-5',familie:'com8'},
 {id:'bij1',rtti:"T1",ld:"neg",type:"mc",q:"Welke vergelijking heeft de oplossingen z = 5i en z = −5i?",opts:["z² + 25 = 0", "z² − 25 = 0", "z² + 5 = 0", "z² − 5i = 0"],a:0,uitleg:"(5i)² = −25, dus z² = −25."},
 {id:'bij2',rtti:"T2",ld:"neg",type:"mc",q:"Los op: (z − 2)² = −9.",opts:["z = 2 ± 3i", "z = −2 ± 3i", "z = 2 ± 9i", "z = 5 of z = −1"],a:0,uitleg:"z − 2 = ±3i, dus z = 2 ± 3i."},
 {id:'bij3',rtti:"T1",ld:"abc",type:"mc",q:"Los op: z² − 8z + 25 = 0.",opts:["z = 4 ± 3i", "z = −4 ± 3i", "z = 4 ± 6i", "z = 8 ± 6i"],a:0,uitleg:"D = 64 − 100 = −36. z = (8 ± 6i) : 2 = 4 ± 3i."},
 {id:'bij4',rtti:"T2",ld:"abc",type:"mc",q:"Los op: 2z² + 2z + 1 = 0.",opts:["z = −½ ± ½i", "z = −1 ± i", "z = ½ ± ½i", "z = −½ ± i"],a:0,uitleg:"D = 4 − 8 = −4. z = (−2 ± 2i) : 4 = −½ ± ½i."},
 {id:'bij5',rtti:"T1",ld:"afsplits",type:"mc",q:"Schrijf z² + 10z + 29 met een kwadraat.",opts:["(z + 5)² + 4", "(z + 5)² + 29", "(z + 10)² − 71", "(z − 5)² + 4"],a:0,uitleg:"(z + 5)² = z² + 10z + 25. Er blijft 29 − 25 = 4 over."},
 {id:'bij6',rtti:"T2",ld:"afsplits",type:"mc",q:"(z + 4)² = −3. Wat zijn de oplossingen?",opts:["z = −4 ± i√3", "z = 4 ± i√3", "z = −4 ± 3i", "z = −4 ± √3"],a:0,uitleg:"z + 4 = ±i√3, dus z = −4 ± i√3."},
 {id:'bij7',rtti:"T1",ld:"grafiek",type:"mc",q:"De grafiek van y = x² + bx + c snijdt de x-as niet. Wat weet je van de oplossingen van x² + bx + c = 0?",opts:["Er zijn twee complexe oplossingen die elkaars geconjugeerde zijn.", "Er zijn geen oplossingen, ook geen complexe.", "Er zijn twee reële oplossingen.", "Er is één reële oplossing."],a:0,uitleg:"Geen snijpunten betekent D < 0."},
 {id:'bij8',rtti:"T2",ld:"grafiek",type:"mc",q:"x² + bx + c = 0 heeft de oplossingen 2 ± 3i. Wat is de top van y = x² + bx + c?",opts:["(2, 9)", "(2, 3)", "(−2, 9)", "(3, 2)"],a:0,uitleg:"(x − 2)² = −9, dus y = (x − 2)² + 9 met top (2, 9)."}
 ]
});
})();
