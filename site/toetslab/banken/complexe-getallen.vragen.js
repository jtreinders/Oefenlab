/* Vragenbank: Rekenen met complexe getallen (wiskunde, vwo wiskunde D)
   Eigen vragen bij Rekenen met complexe getallen. Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit de methode.
   Elke vraag heeft extra versies met dezelfde familie: bij een nieuwe toets kan een andere versie komen (#752).
   Gemaakt met bronnen/toetslab/wiskunde/varianten.py; pas daar aan en draai het opnieuw.
*/
(function(){
const L=['../wiskunde/complexe-getallen.html?tab=oefen','Oefen dit bij Rekenen met complexe getallen'];
TOETSLAB.add({
 id:'complexe-getallen', vak:'wiskunde', titel:"Rekenen met complexe getallen", jaren:[4,5,6], niveaus:['vwo'],
 omschrijving:"Optellen, vermenigvuldigen en delen van complexe getallen, geconjugeerde, modulus en argument, en vermenigvuldigen in het vlak.",
 leerdoelen:[
  {id:'optel',t:'Je kunt complexe getallen optellen en aftrekken, en dat in het vlak zien als verschuiven.',lab:L},
  {id:'maal',t:'Je kunt complexe getallen vermenigvuldigen met i² = −1.',lab:L},
  {id:'conj',t:'Je kunt de geconjugeerde bepalen en z · z̄ berekenen.',lab:L},
  {id:'mod',t:'Je kunt de modulus berekenen.',lab:L},
  {id:'arg',t:'Je kunt het argument berekenen, ook links van de imaginaire as.',lab:L},
  {id:'deel',t:'Je kunt delen door een complex getal.',lab:L},
  {id:'pool',t:'Je weet dat vermenigvuldigen de moduli vermenigvuldigt en de argumenten optelt.',lab:L}
 ],
 vragen:[
  {ld:'optel',type:'getal',q:'Bereken (−3 + 4i) − (−4 − i). Wat is het reële deel van de uitkomst?',a:1,tol:0.005,uitleg:'(−3 + 4i) − (−4 − i) = 1 + 5i.',rtti:'T1',fouten:[[-7,'Je moet aftrekken, niet optellen. Let op: min een negatief getal wordt plus.']],id:'com1',familie:'com1'},
  {ld:'optel',type:'getal',q:'Bereken (−3 + 2i) + (4 − 4i). Wat is het imaginaire deel van de uitkomst?',a:-2,tol:0.005,uitleg:'(−3 + 2i) + (4 − 4i) = 1 − 2i.',rtti:'T1',id:'com1-2',familie:'com1'},
  {ld:'optel',type:'getal',q:'Bereken (2 + 2i) + (−3 − 3i). Wat is het imaginaire deel van de uitkomst?',a:-1,tol:0.005,uitleg:'(2 + 2i) + (−3 − 3i) = −1 − i.',rtti:'T1',id:'com1-3',familie:'com1'},
  {ld:'optel',type:'getal',q:'Bereken (4 + 4i) + (−2 − 4i). Wat is het reële deel van de uitkomst?',a:2,tol:0.005,uitleg:'(4 + 4i) + (−2 − 4i) = 2.',rtti:'T1',id:'com1-4',familie:'com1'},
  {ld:'optel',type:'getal',q:'Bereken (−1 − 4i) + (−4 − 2i). Wat is het reële deel van de uitkomst?',a:-5,tol:0.005,uitleg:'(−1 − 4i) + (−4 − 2i) = −5 − 6i.',rtti:'T1',id:'com1-5',familie:'com1'},
  {ld:'maal',type:'mc',q:'Bereken (−3 − 3i) · (−1 − i).',opts:['0','6 + 6i','6i','3 + 3i'],a:2,uitleg:'Uitwerken: 3 + 3i + 3i + 3i². Met i² = −1 wordt dat 6i.',rtti:'T1',id:'com2',familie:'com2'},
  {ld:'maal',type:'mc',q:'Bereken (−3 + i) · (−3 + 3i).',opts:['6 − 6i','12 − 12i','9 + 3i','6 − 12i'],a:3,uitleg:'Uitwerken: 9 − 9i − 3i + 3i². Met i² = −1 wordt dat 6 − 12i.',rtti:'T1',id:'com2-2',familie:'com2'},
  {ld:'maal',type:'mc',q:'Bereken (−2 + 3i) · (−1 − 2i).',opts:['8 + i','8 + 7i','2 − 6i','−4 + i'],a:0,uitleg:'Uitwerken: 2 + 4i − 3i − 6i². Met i² = −1 wordt dat 8 + i.',rtti:'T1',id:'com2-3',familie:'com2'},
  {ld:'maal',type:'mc',q:'Bereken (2 − 3i) · (1 + i).',opts:['5 − i','2 − 3i','−1 − i','5 + 5i'],a:0,uitleg:'Uitwerken: 2 + 2i − 3i − 3i². Met i² = −1 wordt dat 5 − i.',rtti:'T1',id:'com2-4',familie:'com2'},
  {ld:'maal',type:'mc',q:'Bereken (3 + i) · (−2 − 2i).',opts:['−6 − 2i','−8 − 8i','−4 − 4i','−4 − 8i'],a:3,uitleg:'Uitwerken: −6 − 6i − 2i − 2i². Met i² = −1 wordt dat −4 − 8i.',rtti:'T1',id:'com2-5',familie:'com2'},
  {ld:'maal',type:'getal',q:'Bereken (4 − 4i) · (2 − 4i). Wat is het reële deel van de uitkomst?',a:-8,tol:0.005,uitleg:'Het reële deel komt van 4 · 2 − 4i · (−4i) = 8 + 16i² = −8.',rtti:'T1',fouten:[[24,'Gebruik i² = −1.']],id:'com3',familie:'com3'},
  {ld:'maal',type:'getal',q:'Bereken (1 − i) · (−4 + 3i). Wat is het reële deel van de uitkomst?',a:-1,tol:0.005,uitleg:'Het reële deel komt van 1 · (−4) − i · 3i = −4 − 3i² = −1.',rtti:'T1',fouten:[[-7,'Gebruik i² = −1.']],id:'com3-2',familie:'com3'},
  {ld:'maal',type:'getal',q:'Bereken (−2 − 3i) · (2 − 3i). Wat is het reële deel van de uitkomst?',a:-13,tol:0.005,uitleg:'Het reële deel komt van −2 · 2 − 3i · (−3i) = −4 + 9i² = −13.',rtti:'T1',fouten:[[5,'Gebruik i² = −1.']],id:'com3-3',familie:'com3'},
  {ld:'maal',type:'getal',q:'Bereken (−3 − 3i) · (−3 + 3i). Wat is het reële deel van de uitkomst?',a:18,tol:0.005,uitleg:'Het reële deel komt van −3 · (−3) − 3i · 3i = 9 − 9i² = 18.',rtti:'T1',fouten:[[0,'Gebruik i² = −1.']],id:'com3-4',familie:'com3'},
  {ld:'maal',type:'getal',q:'Bereken (1 + 4i) · (2 − 4i). Wat is het reële deel van de uitkomst?',a:18,tol:0.005,uitleg:'Het reële deel komt van 1 · 2 + 4i · (−4i) = 2 − 16i² = 18.',rtti:'T1',fouten:[[-14,'Gebruik i² = −1.']],id:'com3-5',familie:'com3'},
  {ld:'conj',type:'mc',q:'Wat is de geconjugeerde van −4 + 2i?',opts:['−4 − 2i','4 − 2i','4 + 2i','2 − 4i'],a:0,uitleg:'Bij de geconjugeerde blijft het reële deel gelijk en draait het teken van het imaginaire deel om.',rtti:'R',id:'com4',familie:'com4'},
  {ld:'conj',type:'mc',q:'Wat is de geconjugeerde van 1 + 3i?',opts:['−1 + 3i','−1 − 3i','3 + i','1 − 3i'],a:3,uitleg:'Bij de geconjugeerde blijft het reële deel gelijk en draait het teken van het imaginaire deel om.',rtti:'R',id:'com4-2',familie:'com4'},
  {ld:'conj',type:'mc',q:'Wat is de geconjugeerde van 4 − 4i?',opts:['−4 + 4i','−4 − 4i','4 + 4i'],a:2,uitleg:'Bij de geconjugeerde blijft het reële deel gelijk en draait het teken van het imaginaire deel om.',rtti:'R',id:'com4-3',familie:'com4'},
  {ld:'conj',type:'mc',q:'Wat is de geconjugeerde van −1 − 3i?',opts:['1 − 3i','1 + 3i','−3 − i','−1 + 3i'],a:3,uitleg:'Bij de geconjugeerde blijft het reële deel gelijk en draait het teken van het imaginaire deel om.',rtti:'R',id:'com4-4',familie:'com4'},
  {ld:'conj',type:'mc',q:'Wat is de geconjugeerde van −2 − i?',opts:['2 + i','−2 + i','2 − i','−1 − 2i'],a:1,uitleg:'Bij de geconjugeerde blijft het reële deel gelijk en draait het teken van het imaginaire deel om.',rtti:'R',id:'com4-5',familie:'com4'},
  {ld:'conj',type:'getal',q:'z = −6 + i. Bereken z · z̄.',a:37,tol:0.005,uitleg:'z · z̄ = (−6)² + 1² = 37.',rtti:'T1',fouten:[[35,'Gebruik i² = −1: het wordt a² + b².']],id:'com5',familie:'com5'},
  {ld:'conj',type:'getal',q:'z = 4 + 6i. Bereken z · z̄.',a:52,tol:0.005,uitleg:'z · z̄ = 4² + 6² = 52.',rtti:'T1',fouten:[[-20,'Gebruik i² = −1: het wordt a² + b².']],id:'com5-2',familie:'com5'},
  {ld:'conj',type:'getal',q:'z = −5 − i. Bereken z · z̄.',a:26,tol:0.005,uitleg:'z · z̄ = (−5)² + (−1)² = 26.',rtti:'T1',fouten:[[24,'Gebruik i² = −1: het wordt a² + b².']],id:'com5-3',familie:'com5'},
  {ld:'conj',type:'getal',q:'z = −6 + 2i. Bereken z · z̄.',a:40,tol:0.005,uitleg:'z · z̄ = (−6)² + 2² = 40.',rtti:'T1',fouten:[[32,'Gebruik i² = −1: het wordt a² + b².']],id:'com5-4',familie:'com5'},
  {ld:'conj',type:'getal',q:'z = −3 − 2i. Bereken z · z̄.',a:13,tol:0.005,uitleg:'z · z̄ = (−3)² + (−2)² = 13.',rtti:'T1',fouten:[[5,'Gebruik i² = −1: het wordt a² + b².']],id:'com5-5',familie:'com5'},
  {ld:'mod',type:'getal',q:'Bereken |1 + 2i|. Rond af op twee decimalen.',a:2.24,tol:0.006,uitleg:'|1 + 2i| = √(1² + 2²) = √5 ≈ 2,24.',rtti:'T1',fouten:[[3,'Gebruik Pythagoras: kwadrateren, optellen en de wortel nemen.']],id:'com6',familie:'com6'},
  {ld:'mod',type:'getal',q:'Bereken |−2 + i|. Rond af op twee decimalen.',a:2.24,tol:0.006,uitleg:'|−2 + i| = √((−2)² + 1²) = √5 ≈ 2,24.',rtti:'T1',fouten:[[3,'Gebruik Pythagoras: kwadrateren, optellen en de wortel nemen.']],id:'com6-2',familie:'com6'},
  {ld:'mod',type:'getal',q:'Bereken |−2 − 5i|. Rond af op twee decimalen.',a:5.39,tol:0.006,uitleg:'|−2 − 5i| = √((−2)² + (−5)²) = √29 ≈ 5,39.',rtti:'T1',fouten:[[7,'Gebruik Pythagoras: kwadrateren, optellen en de wortel nemen.']],id:'com6-3',familie:'com6'},
  {ld:'mod',type:'getal',q:'Bereken |−3 − 4i|.',a:5,tol:0.006,uitleg:'|−3 − 4i| = √((−3)² + (−4)²) = √25 = 5.',rtti:'T1',fouten:[[7,'Gebruik Pythagoras: kwadrateren, optellen en de wortel nemen.']],id:'com6-4',familie:'com6'},
  {ld:'mod',type:'getal',q:'Bereken |−8 − 15i|.',a:17,tol:0.006,uitleg:'|−8 − 15i| = √((−8)² + (−15)²) = √289 = 17.',rtti:'T1',fouten:[[23,'Gebruik Pythagoras: kwadrateren, optellen en de wortel nemen.']],id:'com6-5',familie:'com6'},
  {ld:'arg',type:'getal',q:'Bereken arg(2 + i) in graden, tussen −180° en 180°. Rond af op één decimaal.',a:26.6,tol:0.06,uitleg:'tan⁻¹(1 / 2) ≈ 26,6°.',rtti:'T2',eenheid:'°',id:'com7',familie:'com7'},
  {ld:'arg',type:'getal',q:'Bereken arg(−1 + 3i) in graden, tussen −180° en 180°. Rond af op één decimaal.',a:108.4,tol:0.06,uitleg:'tan⁻¹(3 / (−1)) ≈ −71,6°. Het punt ligt links van de imaginaire as, dus + 180°: 108,4°.',rtti:'T2',eenheid:'°',fouten:[[-71.6,'Kijk naar het kwadrant: links van de imaginaire as moet er 180° bij of af.']],id:'com7-2',familie:'com7'},
  {ld:'arg',type:'getal',q:'Bereken arg(−3 − 2i) in graden, tussen −180° en 180°. Rond af op één decimaal.',a:-146.3,tol:0.06,uitleg:'tan⁻¹(−2 / (−3)) ≈ 33,7°. Het punt ligt links van de imaginaire as, dus − 180°: −146,3°.',rtti:'T2',eenheid:'°',fouten:[[33.7,'Kijk naar het kwadrant: links van de imaginaire as moet er 180° bij of af.']],id:'com7-3',familie:'com7'},
  {ld:'arg',type:'getal',q:'Bereken arg(1 + 2i) in graden, tussen −180° en 180°. Rond af op één decimaal.',a:63.4,tol:0.06,uitleg:'tan⁻¹(2 / 1) ≈ 63,4°.',rtti:'T2',eenheid:'°',id:'com7-4',familie:'com7'},
  {ld:'arg',type:'getal',q:'Bereken arg(4 + i) in graden, tussen −180° en 180°. Rond af op één decimaal.',a:14.0,tol:0.06,uitleg:'tan⁻¹(1 / 4) ≈ 14,0°.',rtti:'T2',eenheid:'°',id:'com7-5',familie:'com7'},
  {ld:'deel',type:'mc',q:'Bereken (8 + i) : (−2 + i).',opts:['−3 − 2i','−15 − 10i','−3 + 2i','3 − 2i'],a:0,uitleg:'Vermenigvuldig teller en noemer met (−2 − i). De noemer wordt 5. Uitkomst: −3 − 2i. Controle: (−3 − 2i) · (−2 + i) = 8 + i.',rtti:'T2',id:'com8',familie:'com8'},
  {ld:'deel',type:'mc',q:'Bereken (1 − 8i) : (−2 + i).',opts:['−2 − 3i','−10 + 15i','−2 + 3i','2 + 3i'],a:2,uitleg:'Vermenigvuldig teller en noemer met (−2 − i). De noemer wordt 5. Uitkomst: −2 + 3i. Controle: (−2 + 3i) · (−2 + i) = 1 − 8i.',rtti:'T2',id:'com8-2',familie:'com8'},
  {ld:'deel',type:'mc',q:'Bereken (1 + 3i) : (−1 + i).',opts:['−1 − 2i','2 − 4i','1 − 2i','1 + 2i'],a:2,uitleg:'Vermenigvuldig teller en noemer met (−1 − i). De noemer wordt 2. Uitkomst: 1 − 2i. Controle: (1 − 2i) · (−1 + i) = 1 + 3i.',rtti:'T2',id:'com8-3',familie:'com8'},
  {ld:'deel',type:'mc',q:'Bereken (6 − 2i) : (−2 − 2i).',opts:['−8 + 16i','1 + 2i','−1 + 2i','−1 − 2i'],a:2,uitleg:'Vermenigvuldig teller en noemer met (−2 + 2i). De noemer wordt 8. Uitkomst: −1 + 2i. Controle: (−1 + 2i) · (−2 − 2i) = 6 − 2i.',rtti:'T2',id:'com8-4',familie:'com8'},
  {ld:'deel',type:'mc',q:'Bereken (−6 − 6i) : (2 + 2i).',opts:['3','−24','−3','−3i'],a:2,uitleg:'Vermenigvuldig teller en noemer met (2 − 2i). De noemer wordt 8. Uitkomst: −3. Controle: (−3) · (2 + 2i) = −6 − 6i.',rtti:'T2',id:'com8-5',familie:'com8'},
  {ld:'pool',type:'getal',q:'|z| = 1,5 en arg(z) = 60°. |w| = 2,5 en arg(w) = 30°. Bereken |z · w|.',a:3.75,tol:0.005,uitleg:'Moduli vermenigvuldigen: 1,5 × 2,5 = 3,75.',rtti:'T1',fouten:[[4.0,'De moduli vermenigvuldig je, niet optellen.']],id:'com9',familie:'com9'},
  {ld:'pool',type:'getal',q:'|z| = 1,5 en arg(z) = 45°. |w| = 3 en arg(w) = 70°. Bereken arg(z · w).',a:115,tol:0.05,uitleg:'Argumenten optellen: 45° + 70° = 115°.',rtti:'T1',eenheid:'°',fouten:[[3150,'De argumenten tel je op.']],id:'com9-2',familie:'com9'},
  {ld:'pool',type:'getal',q:'|z| = 4 en arg(z) = 20°. |w| = 2,5 en arg(w) = 15°. Bereken |z · w|.',a:10.0,tol:0.005,uitleg:'Moduli vermenigvuldigen: 4 × 2,5 = 10.',rtti:'T1',fouten:[[6.5,'De moduli vermenigvuldig je, niet optellen.']],id:'com9-3',familie:'com9'},
  {ld:'pool',type:'getal',q:'|z| = 1,5 en arg(z) = 60°. |w| = 3 en arg(w) = 30°. Bereken arg(z · w).',a:90,tol:0.05,uitleg:'Argumenten optellen: 60° + 30° = 90°.',rtti:'T1',eenheid:'°',fouten:[[1800,'De argumenten tel je op.']],id:'com9-4',familie:'com9'},
  {ld:'pool',type:'getal',q:'|z| = 1,5 en arg(z) = 100°. |w| = 3 en arg(w) = 15°. Bereken arg(z · w).',a:115,tol:0.05,uitleg:'Argumenten optellen: 100° + 15° = 115°.',rtti:'T1',eenheid:'°',fouten:[[1500,'De argumenten tel je op.']],id:'com9-5',familie:'com9'},
 {id:'bij1',rtti:"T2",ld:"optel",type:"mc",q:"Je telt bij elk punt in het complexe vlak 3 − 2i op. Wat gebeurt er met een figuur?",opts:["Die schuift 3 naar rechts en 2 naar beneden.", "Die schuift 3 naar links en 2 naar boven.", "Die draait om de oorsprong.", "Die wordt 3 keer zo groot."],a:0,uitleg:"Optellen is verschuiven: het reële deel gaat langs de x-as, het imaginaire deel langs de i-as."},
 {id:'bij2',rtti:"T2",ld:"optel",type:"mc",q:"z + (2 − 5i) = −1 + i. Wat is z?",opts:["−3 + 6i", "1 − 4i", "3 − 6i", "−3 − 4i"],a:0,uitleg:"z = −1 + i − 2 + 5i = −3 + 6i."},
 {id:'bij3',rtti:"T1",ld:"mod",type:"mc",q:"Welk getal ligt het verst van de oorsprong?",opts:["−4 + 4i", "5", "−5i", "3 + 4i"],a:0,uitleg:"|−4 + 4i| = √32 ≈ 5,66. De andere drie hebben modulus 5."},
 {id:'bij4',rtti:"T2",ld:"mod",type:"getal",q:"z = a + 12i met a > 0 en |z| = 13. Bereken a.",reken:true,a:5,tol:0.05,eenheid:"",uitleg:"a² + 144 = 169, dus a² = 25 en a = 5."},
 {id:'bij5',rtti:"T1",ld:"arg",type:"mc",q:"Wat is arg(−3i), tussen −180° en 180°?",opts:["−90°", "90°", "180°", "0°"],a:0,uitleg:"−3i ligt recht onder de oorsprong, dus een kwartslag rechtsom: −90°."},
 {id:'bij6',rtti:"T2",ld:"arg",type:"mc",q:"Voor z = −2 − 2i geeft de rekenmachine tan⁻¹(−2 / −2) = 45°. Wat is arg(z), tussen −180° en 180°?",opts:["−135°", "45°", "135°", "−45°"],a:0,uitleg:"z ligt linksonder. De rekenmachine geeft de tegenoverliggende richting: 45° − 180° = −135°."},
 {id:'bij7',rtti:"T1",ld:"deel",type:"mc",q:"Waarmee vermenigvuldig je teller en noemer om (2 + i) : (3 − 4i) te berekenen?",opts:["3 + 4i", "3 − 4i", "2 − i", "−3 − 4i"],a:0,uitleg:"Met de geconjugeerde van de noemer wordt de noemer reëel: 9 + 16 = 25."},
 {id:'bij8',rtti:"T1",ld:"deel",type:"mc",q:"Bereken 1 : i.",opts:["−i", "i", "1", "−1"],a:0,uitleg:"1 : i = (1 · −i) : (i · −i) = −i : 1 = −i."},
 {id:'bij9',rtti:"T2",ld:"pool",type:"getal",q:"|z| = 2 en arg(z) = 40°. Bereken arg(z³).",reken:true,a:120,tol:1.2,eenheid:"°",uitleg:"Bij vermenigvuldigen tel je de argumenten op: 40° + 40° + 40° = 120°."},
 {id:'bij10',rtti:"T2",ld:"pool",type:"mc",q:"Met welk getal vermenigvuldig je om een punt 90° linksom te draaien en de afstand tot 0 te verdubbelen?",opts:["2i", "−2i", "2 + i", "2"],a:0,uitleg:"Het getal heeft modulus 2 en argument 90°: dat is 2i."}
 ]
});
})();
