/* Vragenbank: Ongelijkheden (wiskunde, havo/vwo leerjaar 3)
   Eigen vragen bij Ongelijkheden. Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit de methode.
   Elke vraag heeft extra versies met dezelfde familie: bij een nieuwe toets kan een andere versie komen (#752).
   Gemaakt met bronnen/toetslab/wiskunde/varianten.py; pas daar aan en draai het opnieuw.
*/
(function(){
const L=['../wiskunde/ongelijkhedenlab.html?tab=oefen','Oefen dit bij Ongelijkheden'];
TOETSLAB.add({
 id:'ongelijkheden', soorten:true, vak:'wiskunde', titel:"Ongelijkheden", jaren:[3], niveaus:['havo'],
 omschrijving:"Lineaire en kwadratische ongelijkheden, intervalnotatie, aflezen bij grafieken en bijzondere ongelijkheden.",
 leerdoelen:[
  {id:'lin',t:'Je kunt lineaire ongelijkheden oplossen.',lab:L},
  {id:'int',t:'Je kunt de intervalnotatie gebruiken.',lab:L},
  {id:'graf',t:'Je kunt oplossingen aflezen bij grafieken.',lab:L},
  {id:'kw',t:'Je kunt kwadratische ongelijkheden oplossen.',lab:L},
  {id:'bijz',t:'Je kunt bijzondere ongelijkheden oplossen.',lab:L}
 ],
 vragen:[
  {ld:'lin',type:'mc',q:'Los op: −2x + 3 < 9.',opts:['x < −3','x > −3','x > 3'],a:1,uitleg:'−2x < 6; delen door −2: teken om: x > −3.',rtti:'T1',id:'ong1',familie:'ong1'},
  {ld:'lin',type:'mc',q:'Los op: −2x + 8 < 0.',opts:['x > 4','x < 4','x > −4'],a:0,uitleg:'−2x < −8; delen door −2: teken om: x > 4.',rtti:'T1',id:'ong1-2',familie:'ong1'},
  {ld:'lin',type:'mc',q:'Los op: −2x − 7 < −15.',opts:['x > 4','x < 4','x > −4'],a:0,uitleg:'−2x < −8; delen door −2: teken om: x > 4.',rtti:'T1',id:'ong1-3',familie:'ong1'},
  {ld:'lin',type:'mc',q:'Los op: −2x + 8 ≤ 6.',opts:['x ≥ 1','x ≤ 1','x ≥ −1'],a:0,uitleg:'−2x ≤ −2; delen door −2: teken om: x ≥ 1.',rtti:'T1',id:'ong1-4',familie:'ong1'},
  {ld:'lin',type:'mc',q:'Los op: −3x − 3 > −12.',opts:['x < 3','x > 3','x < −3'],a:0,uitleg:'−3x > −9; delen door −3: teken om: x < 3.',rtti:'T1',id:'ong1-5',familie:'ong1'},
  {ld:'lin',type:'mc',q:'Los op: 5x − 4 ≥ 2x + 8.',opts:['x ≥ 4','x ≤ 4','x ≥ 12'],a:0,uitleg:'3x ≥ 12, x ≥ 4.',rtti:'T1',id:'ong2',familie:'ong2'},
  {ld:'lin',type:'mc',q:'Los op: 8x − 6 < 3x − 21.',opts:['x < −3','x > −3','x < −15'],a:0,uitleg:'5x < −15, x < −3.',rtti:'T1',id:'ong2-2',familie:'ong2'},
  {ld:'lin',type:'mc',q:'Los op: 4x + 3 ≥ x + 15.',opts:['x ≥ 4','x ≤ 4','x ≥ 12'],a:0,uitleg:'3x ≥ 12, x ≥ 4.',rtti:'T1',id:'ong2-3',familie:'ong2'},
  {ld:'lin',type:'mc',q:'Los op: 8x − 5 < x + 37.',opts:['x < 6','x > 6','x < 42'],a:0,uitleg:'7x < 42, x < 6.',rtti:'T1',id:'ong2-4',familie:'ong2'},
  {ld:'lin',type:'mc',q:'Los op: 4x + 5 ≥ x + 20.',opts:['x ≥ 5','x ≤ 5','x ≥ 15'],a:0,uitleg:'3x ≥ 15, x ≥ 5.',rtti:'T1',id:'ong2-5',familie:'ong2'},
  {ld:'int',type:'mc',q:'Welk interval hoort bij −2 < x ≤ 5?',opts:['[−2, 5]','⟨−2, 5]','⟨−2, 5⟩'],a:1,uitleg:'−2 doet niet mee (⟨), 5 wel (]).',rtti:'T1',id:'ong3',familie:'ong3'},
  {ld:'int',type:'mc',q:'Welk interval hoort bij 1 ≤ x ≤ 3?',opts:['[1, 3]','⟨1, 3]','[1, 3⟩'],a:0,uitleg:'⟨ of ⟩: de grens doet niet mee. [ of ]: de grens doet mee.',rtti:'T1',id:'ong3-2',familie:'ong3'},
  {ld:'int',type:'mc',q:'Welk interval hoort bij −3 < x < 5?',opts:['⟨−3, 5⟩','[−3, 5⟩','⟨−3, 5]'],a:0,uitleg:'⟨ of ⟩: de grens doet niet mee. [ of ]: de grens doet mee.',rtti:'T1',id:'ong3-3',familie:'ong3'},
  {ld:'int',type:'mc',q:'Welk interval hoort bij −5 ≤ x ≤ 6?',opts:['[−5, 6]','⟨−5, 6]','[−5, 6⟩'],a:0,uitleg:'⟨ of ⟩: de grens doet niet mee. [ of ]: de grens doet mee.',rtti:'T1',id:'ong3-4',familie:'ong3'},
  {ld:'int',type:'mc',q:'Welk interval hoort bij −1 < x ≤ 5?',opts:['⟨−1, 5]','[−1, 5]','⟨−1, 5⟩'],a:0,uitleg:'⟨ of ⟩: de grens doet niet mee. [ of ]: de grens doet mee.',rtti:'T1',id:'ong3-5',familie:'ong3'},
  {ld:'graf',type:'mc',q:'f en g snijden elkaar bij x = −1 en x = 2; tussen die waarden ligt f onder g. Los op: f(x) < g(x).',opts:['x < −1 ∨ x > 2','−1 < x < 2','−1 ≤ x ≤ 2'],a:1,uitleg:'Waar f onder g ligt: tussen de snijpunten, grenzen open.',rtti:'T1',id:'ong4',familie:'ong4'},
  {ld:'graf',type:'mc',q:'f en g snijden elkaar bij x = 2 en x = 6; tussen die waarden ligt f boven g. Los op: f(x) > g(x).',opts:['x < 2 ∨ x > 6','2 < x < 6','2 ≤ x ≤ 6'],a:1,uitleg:'Waar f boven g ligt: tussen de snijpunten, grenzen open.',rtti:'T1',id:'ong4-2',familie:'ong4'},
  {ld:'graf',type:'mc',q:'f en g snijden elkaar bij x = −2 en x = 5; tussen die waarden ligt f boven g. Los op: f(x) < g(x).',opts:['x < −2 ∨ x > 5','−2 < x < 5','x ≤ −2 ∨ x ≥ 5'],a:0,uitleg:'f ligt onder g buiten de snijpunten, grenzen open.',rtti:'T1',id:'ong4-3',familie:'ong4'},
  {ld:'graf',type:'mc',q:'f en g snijden elkaar bij x = −3 en x = 6; tussen die waarden ligt f boven g. Los op: f(x) < g(x).',opts:['x < −3 ∨ x > 6','−3 < x < 6','x ≤ −3 ∨ x ≥ 6'],a:0,uitleg:'f ligt onder g buiten de snijpunten, grenzen open.',rtti:'T1',id:'ong4-4',familie:'ong4'},
  {ld:'graf',type:'mc',q:'f en g snijden elkaar bij x = −4 en x = 3; tussen die waarden ligt f boven g. Los op: f(x) > g(x).',opts:['x < −4 ∨ x > 3','−4 < x < 3','−4 ≤ x ≤ 3'],a:1,uitleg:'Waar f boven g ligt: tussen de snijpunten, grenzen open.',rtti:'T1',id:'ong4-5',familie:'ong4'},
  {ld:'kw',type:'mc',q:'Los op: x² − x − 6 < 0.',opts:['−2 < x < 3','x < −2 ∨ x > 3','x < 3'],a:0,uitleg:'Nulpunten −2 en 3; dalparabool ligt ertussen onder de x-as.',rtti:'T1',id:'ong5',familie:'ong5'},
  {ld:'kw',type:'mc',q:'Los op: x² − 3x − 10 < 0.',opts:['−2 < x < 5','x < −2 ∨ x > 5','x < 5'],a:0,uitleg:'Nulpunten −2 en 5; dalparabool ligt ertussen onder de x-as.',rtti:'T1',id:'ong5-2',familie:'ong5'},
  {ld:'kw',type:'mc',q:'Los op: x² + x − 12 < 0.',opts:['−4 < x < 3','x < −4 ∨ x > 3','x < 3'],a:0,uitleg:'Nulpunten −4 en 3; dalparabool ligt ertussen onder de x-as.',rtti:'T1',id:'ong5-3',familie:'ong5'},
  {ld:'kw',type:'mc',q:'Los op: x² + 2x − 3 < 0.',opts:['−3 < x < 1','x < −3 ∨ x > 1','x < 1'],a:0,uitleg:'Nulpunten −3 en 1; dalparabool ligt ertussen onder de x-as.',rtti:'T1',id:'ong5-4',familie:'ong5'},
  {ld:'kw',type:'mc',q:'Los op: x² − x − 20 < 0.',opts:['−4 < x < 5','x < −4 ∨ x > 5','x < 5'],a:0,uitleg:'Nulpunten −4 en 5; dalparabool ligt ertussen onder de x-as.',rtti:'T1',id:'ong5-5',familie:'ong5'},
  {ld:'kw',type:'mc',q:'Los op: x² − 4x ≥ 0.',opts:['0 ≤ x ≤ 4','x ≤ 0 ∨ x ≥ 4','x ≥ 4'],a:1,uitleg:'Nulpunten 0 en 4; dalparabool boven de x-as buiten de nulpunten.',rtti:'T1',id:'ong6',familie:'ong6'},
  {ld:'kw',type:'mc',q:'Los op: x² + 3x ≥ 0.',opts:['−3 ≤ x ≤ 0','x ≤ −3 ∨ x ≥ 0','x ≥ 0'],a:1,uitleg:'Nulpunten −3 en 0; dalparabool boven de x-as buiten de nulpunten.',rtti:'T1',id:'ong6-2',familie:'ong6'},
  {ld:'kw',type:'mc',q:'Los op: x² − 3x ≥ 0.',opts:['0 ≤ x ≤ 3','x ≤ 0 ∨ x ≥ 3','x ≥ 3'],a:1,uitleg:'Nulpunten 0 en 3; dalparabool boven de x-as buiten de nulpunten.',rtti:'T1',id:'ong6-3',familie:'ong6'},
  {ld:'kw',type:'mc',q:'Los op: x² + 5x ≥ 0.',opts:['−5 ≤ x ≤ 0','x ≤ −5 ∨ x ≥ 0','x ≥ 0'],a:1,uitleg:'Nulpunten −5 en 0; dalparabool boven de x-as buiten de nulpunten.',rtti:'T1',id:'ong6-4',familie:'ong6'},
  {ld:'kw',type:'mc',q:'Los op: x² + 2x ≥ 0.',opts:['−2 ≤ x ≤ 0','x ≤ −2 ∨ x ≥ 0','x ≥ 0'],a:1,uitleg:'Nulpunten −2 en 0; dalparabool boven de x-as buiten de nulpunten.',rtti:'T1',id:'ong6-5',familie:'ong6'},
  {ld:'bijz',type:'mc',q:'Los op: x² + 5 > 0.',opts:['elke x','geen enkele x','x > −5'],a:0,uitleg:'x² + 5 is altijd minstens 5.',rtti:'R',id:'ong7',familie:'ong7'},
  {ld:'bijz',type:'mc',q:'Los op: x² + 7 > 0.',opts:['elke x','geen enkele x','x > −7'],a:0,uitleg:'x² + 7 is altijd minstens 7.',rtti:'R',id:'ong7-2',familie:'ong7'},
  {ld:'bijz',type:'mc',q:'Los op: x² + 5 < 0.',opts:['elke x','geen enkele x','x < −5'],a:1,uitleg:'x² + 5 is altijd minstens 5.',rtti:'R',id:'ong7-3',familie:'ong7'},
  {ld:'bijz',type:'mc',q:'Los op: x² + 1 > 0.',opts:['elke x','geen enkele x','x > −1'],a:0,uitleg:'x² + 1 is altijd minstens 1.',rtti:'R',id:'ong7-4',familie:'ong7'},
  {ld:'bijz',type:'mc',q:'Los op: x² + 6 > 0.',opts:['elke x','geen enkele x','x > −6'],a:0,uitleg:'x² + 6 is altijd minstens 6.',rtti:'R',id:'ong7-5',familie:'ong7'},
  {ld:'bijz',type:'mc',q:'Los op: (x − 2)² > 0.',opts:['elke x','x ≠ 2','x > 2'],a:1,uitleg:'Het kwadraat is alleen 0 bij x = 2.',rtti:'R',id:'ong8',familie:'ong8'},
  {ld:'bijz',type:'mc',q:'Los op: (x − 4)² > 0.',opts:['elke x','x ≠ 4','x > 4'],a:1,uitleg:'Het kwadraat is alleen 0 bij x = 4.',rtti:'R',id:'ong8-2',familie:'ong8'},
  {ld:'bijz',type:'mc',q:'Los op: (x + 4)² > 0.',opts:['elke x','x ≠ −4','x > −4'],a:1,uitleg:'Het kwadraat is alleen 0 bij x = −4.',rtti:'R',id:'ong8-3',familie:'ong8'},
  {ld:'bijz',type:'mc',q:'Los op: (x + 2)² > 0.',opts:['elke x','x ≠ −2','x > −2'],a:1,uitleg:'Het kwadraat is alleen 0 bij x = −2.',rtti:'R',id:'ong8-4',familie:'ong8'},
  {ld:'bijz',type:'mc',q:'Los op: (x − 1)² > 0.',opts:['elke x','x ≠ 1','x > 1'],a:1,uitleg:'Het kwadraat is alleen 0 bij x = 1.',rtti:'R',id:'ong8-5',familie:'ong8'},
  {ld:'bijz',type:'mc',q:'Los exact op: x² < 12.',opts:['x < 2√3','−2√3 < x < 2√3','x < −2√3 ∨ x > 2√3'],a:1,uitleg:'√12 = 2√3; tussen −2√3 en 2√3.',rtti:'T1',id:'ong9',familie:'ong9'},
  {ld:'bijz',type:'mc',q:'Los exact op: x² < 20.',opts:['x < 2√5','−2√5 < x < 2√5','x < −2√5 ∨ x > 2√5'],a:1,uitleg:'√20 = 2√5; tussen −2√5 en 2√5.',rtti:'T1',id:'ong9-2',familie:'ong9'},
  {ld:'bijz',type:'mc',q:'Los exact op: x² < 8.',opts:['x < 2√2','−2√2 < x < 2√2','x < −2√2 ∨ x > 2√2'],a:1,uitleg:'√8 = 2√2; tussen −2√2 en 2√2.',rtti:'T1',id:'ong9-3',familie:'ong9'},
  {ld:'bijz',type:'mc',q:'Los exact op: x² < 27.',opts:['x < 3√3','−3√3 < x < 3√3','x < −3√3 ∨ x > 3√3'],a:1,uitleg:'√27 = 3√3; tussen −3√3 en 3√3.',rtti:'T1',id:'ong9-4',familie:'ong9'},
  {ld:'bijz',type:'mc',q:'Los exact op: x² < 18.',opts:['x < 3√2','−3√2 < x < 3√2','x < −3√2 ∨ x > 3√2'],a:1,uitleg:'√18 = 3√2; tussen −3√2 en 3√2.',rtti:'T1',id:'ong9-5',familie:'ong9'},
 {id:'bij1',rtti:"T1",ld:"int",type:"mc",q:"Welk interval hoort bij x > 4?",opts:["⟨4, →⟩", "[4, →⟩", "⟨←, 4⟩", "⟨4, 4]"],a:0,uitleg:"4 doet niet mee, dus je gebruikt een open haak. Naar rechts loopt het door."},
 {id:'bij2',rtti:"T2",ld:"int",type:"mc",q:"Welke gehele getallen liggen in het interval ⟨−1, 3]?",opts:["0, 1, 2 en 3", "−1, 0, 1, 2 en 3", "0, 1 en 2", "−1, 0, 1 en 2"],a:0,uitleg:"−1 doet niet mee en 3 wel."},
 {id:'bij3',rtti:"T1",ld:"graf",type:"mc",q:"Waar lees je in de grafiek de oplossing van f(x) > 0 af?",opts:["waar de grafiek van f boven de x-as ligt", "waar de grafiek van f rechts van de y-as ligt", "waar de grafiek van f stijgt", "bij de top van f"],a:0,uitleg:"f(x) is de hoogte van de grafiek."},
 {id:'bij4',rtti:"T2",ld:"graf",type:"mc",q:"Een bergparabool f heeft nulpunten x = 1 en x = 5. Los op: f(x) < 0.",opts:["x < 1 of x > 5", "1 < x < 5", "x < 5", "x > 1"],a:0,uitleg:"Tussen de nulpunten ligt een bergparabool boven de x-as, erbuiten eronder."},
 {id:'bij5',rtti:"I",ld:"lin",type:"mc",q:"Waarom klapt het teken om als je door een negatief getal deelt?",opts:["Op de getallenlijn komen de getallen in omgekeerde volgorde te staan.", "Een ongelijkheid mag geen negatieve getallen hebben.", "Anders is de oplossing geen heel getal.", "Dat is alleen een afspraak, zonder reden."],a:0,uitleg:"2 < 3, maar −2 > −3. Keer een negatief getal spiegelt de getallenlijn."},
 {id:'bij6',rtti:"I",ld:"int",type:"mc",q:"Een lift mag maximaal 630 kg dragen. Welk interval past bij het gewicht g?",opts:["[0, 630]", "[0, 630⟩", "⟨←, 630]", "⟨0, 630⟩"],a:0,uitleg:"Precies 630 kg mag nog, dus die grens doet mee. Een leeg gewicht van 0 kan ook, een negatief gewicht niet."},
 {id:'bij7',rtti:"I",ld:"kw",type:"mc",q:"De oplossing van x² + bx + c < 0 is −1 < x < 4. Wat is de oplossing van x² + bx + c > 0?",opts:["x < −1 of x > 4", "−1 < x < 4", "x > 4", "x ≤ −1 of x ≥ 4"],a:0,uitleg:"Bij −1 en 4 is de uitkomst precies 0. Overal buiten die twee grenzen is hij groter dan 0."},
 {id:'bij8',rtti:"I",ld:"kw",type:"mc",q:"Iemand lost x² > 3x op door links en rechts door x te delen: x > 3. Wat gaat er mis?",opts:["x kan negatief zijn, en dan klapt het teken om.", "Je had door 3 moeten delen.", "Er gaat niets mis.", "Het antwoord moet x < 3 zijn."],a:0,uitleg:"Ook x = −1 voldoet: 1 > −3. De hele oplossing is x < 0 of x > 3. Maak dus eerst rechts 0."},
 {id:'bij9',rtti:"I",ld:"bijz",type:"mc",q:"Voor welke waarden van c heeft x² < c geen enkele oplossing?",opts:["c ≤ 0", "c < 0", "c = 0", "c > 0"],a:0,uitleg:"x² is nooit kleiner dan 0. Ook x² < 0 heeft dus geen oplossing. Het geldt voor elke c die 0 of kleiner is."},
 {id:'bij10',rtti:"I",ld:"graf",type:"mc",q:"Abonnement A kost € 5 plus € 2 per keer. Abonnement B kost € 20 per maand, hoe vaak je ook gaat. Wanneer is A goedkoper?",opts:["bij hoogstens 7 keer per maand", "bij 8 keer of meer per maand", "bij hoogstens 10 keer per maand", "bij precies 7,5 keer per maand"],a:0,uitleg:"5 + 2x < 20 geeft x < 7,5. Je gaat een heel aantal keren, dus hoogstens 7 keer."}
 ]
});
})();
