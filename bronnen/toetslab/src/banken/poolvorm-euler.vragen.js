/* Vragenbank: Poolvorm en Euler (wiskunde, vwo wiskunde D en hoger onderwijs)
   Eigen vragen bij Poolvorm en Euler. Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit de methode.
   Elke vraag heeft extra versies met dezelfde familie: bij een nieuwe toets kan een andere versie komen (#752).
   Gemaakt met bronnen/toetslab/wiskunde/varianten.py; pas daar aan en draai het opnieuw.
*/
(function(){
const L=['../wiskunde/poolvorm-euler.html?tab=oefen','Oefen dit bij Poolvorm en Euler'];
TOETSLAB.add({
 id:'poolvorm-euler', vak:'wiskunde', titel:"Poolvorm en Euler", jaren:[5,6], niveaus:['vwo'],
 omschrijving:"Poolvorm r · e^(iφ), de formule van Euler, vermenigvuldigen en delen in poolvorm, De Moivre en n-de-machtswortels.",
 leerdoelen:[
  {id:'pool',t:'Je kunt een complex getal omzetten naar poolvorm r · e^(iφ) en terug naar a + bi.',lab:L},
  {id:'euler',t:'Je kent de formule van Euler, e^(iφ) = cos φ + i · sin φ, en je weet dat e^(iπ) = −1.',lab:L},
  {id:'maal',t:'Je kunt in poolvorm vermenigvuldigen en delen.',lab:L},
  {id:'macht',t:'Je kunt machten berekenen met De Moivre.',lab:L},
  {id:'wortel',t:'Je kunt de n oplossingen van zⁿ = w vinden.',lab:L}
 ],
 vragen:[
  {ld:'pool',type:'getal',q:'Schrijf −6 − 8i als r · e^(iφ). Bereken r.',a:10,tol:0.006,uitleg:'r = √((−6)² + (−8)²) = 10.',rtti:'T1',fouten:[[14,'Gebruik Pythagoras.']],id:'poo1',familie:'poo1'},
  {ld:'pool',type:'getal',q:'Schrijf 3 + 4i als r · e^(iφ). Bereken r.',a:5,tol:0.006,uitleg:'r = √(3² + 4²) = 5.',rtti:'T1',fouten:[[7,'Gebruik Pythagoras.']],id:'poo1-2',familie:'poo1'},
  {ld:'pool',type:'getal',q:'Schrijf 5 − 12i als r · e^(iφ). Bereken r.',a:13,tol:0.006,uitleg:'r = √(5² + (−12)²) = 13.',rtti:'T1',fouten:[[17,'Gebruik Pythagoras.']],id:'poo1-3',familie:'poo1'},
  {ld:'pool',type:'getal',q:'Schrijf −2 + 2i als r · e^(iφ). Bereken r op twee decimalen.',a:2.83,tol:0.006,uitleg:'r = √((−2)² + 2²) ≈ 2,83.',rtti:'T1',fouten:[[4,'Gebruik Pythagoras.']],id:'poo1-4',familie:'poo1'},
  {ld:'pool',type:'getal',q:'Schrijf −1 + 3i als r · e^(iφ). Bereken r op twee decimalen.',a:3.16,tol:0.006,uitleg:'r = √((−1)² + 3²) ≈ 3,16.',rtti:'T1',fouten:[[4,'Gebruik Pythagoras.']],id:'poo1-5',familie:'poo1'},
  {ld:'pool',type:'getal',q:'Schrijf −1 + i als r · e^(iφ). Bereken φ in graden, tussen −180° en 180°, op één decimaal.',a:135.0,tol:0.06,uitleg:'φ = arg(−1 + i) = 135°.',rtti:'T2',eenheid:'°',fouten:[[-45.0,'Links van de imaginaire as moet er 180° bij of af.']],id:'poo2',familie:'poo2'},
  {ld:'pool',type:'getal',q:'Schrijf −3 + i als r · e^(iφ). Bereken φ in graden, tussen −180° en 180°, op één decimaal.',a:161.6,tol:0.06,uitleg:'φ = arg(−3 + i) ≈ 161,6°.',rtti:'T2',eenheid:'°',fouten:[[-18.4,'Links van de imaginaire as moet er 180° bij of af.']],id:'poo2-2',familie:'poo2'},
  {ld:'pool',type:'getal',q:'Schrijf 4 − i als r · e^(iφ). Bereken φ in graden, tussen −180° en 180°, op één decimaal.',a:-14.0,tol:0.06,uitleg:'φ = arg(4 − i) ≈ −14,0°.',rtti:'T2',eenheid:'°',id:'poo2-3',familie:'poo2'},
  {ld:'pool',type:'getal',q:'Schrijf −2 − 2i als r · e^(iφ). Bereken φ in graden, tussen −180° en 180°, op één decimaal.',a:-135.0,tol:0.06,uitleg:'φ = arg(−2 − 2i) = −135°.',rtti:'T2',eenheid:'°',fouten:[[45.0,'Links van de imaginaire as moet er 180° bij of af.']],id:'poo2-4',familie:'poo2'},
  {ld:'pool',type:'getal',q:'Schrijf 1 + 2i als r · e^(iφ). Bereken φ in graden, tussen −180° en 180°, op één decimaal.',a:63.4,tol:0.06,uitleg:'φ = arg(1 + 2i) ≈ 63,4°.',rtti:'T2',eenheid:'°',id:'poo2-5',familie:'poo2'},
  {ld:'pool',type:'getal',q:'Schrijf 4 · e^(i·5π/6) als a + bi. Wat is het imaginaire deel? Rond af op twee decimalen.',a:2.0,tol:0.006,uitleg:'b = r · sin φ = 4 · sin 150° = 2.',rtti:'T1',id:'poo3',familie:'poo3'},
  {ld:'pool',type:'getal',q:'Schrijf 3 · e^(i·2π/3) als a + bi. Wat is het imaginaire deel? Rond af op twee decimalen.',a:2.6,tol:0.006,uitleg:'b = r · sin φ = 3 · sin 120° ≈ 2,60.',rtti:'T1',id:'poo3-2',familie:'poo3'},
  {ld:'pool',type:'getal',q:'Schrijf 2 · e^(i·3π/4) als a + bi. Wat is het reële deel? Rond af op twee decimalen.',a:-1.41,tol:0.006,uitleg:'a = r · cos φ = 2 · cos 135° ≈ −1,41.',rtti:'T1',id:'poo3-3',familie:'poo3'},
  {ld:'pool',type:'getal',q:'Schrijf 4 · e^(i·2π/3) als a + bi. Wat is het reële deel? Rond af op twee decimalen.',a:-2.0,tol:0.006,uitleg:'a = r · cos φ = 4 · cos 120° = −2.',rtti:'T1',id:'poo3-4',familie:'poo3'},
  {ld:'pool',type:'getal',q:'Schrijf 2 · e^(i·2π/3) als a + bi. Wat is het imaginaire deel? Rond af op twee decimalen.',a:1.73,tol:0.006,uitleg:'b = r · sin φ = 2 · sin 120° ≈ 1,73.',rtti:'T1',id:'poo3-5',familie:'poo3'},
  {ld:'euler',type:'mc',q:'Hoeveel is e^(−i·π)?',opts:['1','i','−1','−i'],a:2,uitleg:'e^(iφ) = cos φ + i · sin φ. −π is −180°: −1.',rtti:'T1',id:'poo4',familie:'poo4'},
  {ld:'euler',type:'mc',q:'Hoeveel is e^(i·3π/2)?',opts:['1','i','−1','−i'],a:3,uitleg:'e^(iφ) = cos φ + i · sin φ. 3π/2 is 270°: −i.',rtti:'T1',id:'poo4-2',familie:'poo4'},
  {ld:'euler',type:'mc',q:'Hoeveel is e^(i·2π)?',opts:['1','i','−1','−i'],a:0,uitleg:'e^(iφ) = cos φ + i · sin φ. 2π is 360°: 1.',rtti:'T1',id:'poo4-3',familie:'poo4'},
  {ld:'euler',type:'mc',q:'Hoeveel is e^(i·π)?',opts:['1','i','−1','−i'],a:2,uitleg:'e^(iφ) = cos φ + i · sin φ. π is 180°: −1.',rtti:'T1',id:'poo4-4',familie:'poo4'},
  {ld:'euler',type:'mc',q:'Hoeveel is e^(i·5π/2)?',opts:['1','i','−1','−i'],a:1,uitleg:'e^(iφ) = cos φ + i · sin φ. 5π/2 is 450°: i.',rtti:'T1',id:'poo4-5',familie:'poo4'},
  {ld:'euler',type:'getal',q:'e^(i·π/3) = a + bi. Bereken a op twee decimalen.',a:0.5,tol:0.006,uitleg:'a = cos π/3 = cos 60° = 0,5.',rtti:'T1',fouten:[[0.87,'Dat is sin φ, het imaginaire deel.']],id:'poo5',familie:'poo5'},
  {ld:'euler',type:'getal',q:'e^(i·π/4) = a + bi. Bereken a op twee decimalen.',a:0.71,tol:0.006,uitleg:'a = cos π/4 = cos 45° ≈ 0,71.',rtti:'T1',id:'poo5-2',familie:'poo5'},
  {ld:'euler',type:'getal',q:'e^(i·2π/3) = a + bi. Bereken a op twee decimalen.',a:-0.5,tol:0.006,uitleg:'a = cos 2π/3 = cos 120° = −0,5.',rtti:'T1',fouten:[[0.87,'Dat is sin φ, het imaginaire deel.']],id:'poo5-3',familie:'poo5'},
  {ld:'euler',type:'getal',q:'e^(i·3π/4) = a + bi. Bereken a op twee decimalen.',a:-0.71,tol:0.006,uitleg:'a = cos 3π/4 = cos 135° ≈ −0,71.',rtti:'T1',fouten:[[0.71,'Dat is sin φ, het imaginaire deel.']],id:'poo5-4',familie:'poo5'},
  {ld:'euler',type:'getal',q:'e^(i·7π/6) = a + bi. Bereken a op twee decimalen.',a:-0.87,tol:0.006,uitleg:'a = cos 7π/6 = cos 210° ≈ −0,87.',rtti:'T1',fouten:[[-0.5,'Dat is sin φ, het imaginaire deel.']],id:'poo5-5',familie:'poo5'},
  {ld:'maal',type:'getal',q:'Bereken het argument (in graden) van (2 · e^(i·π/6)) : (3 · e^(i·π/6)).',a:0,tol:0.05,uitleg:'Argumenten aftrekken: 30° − 30° = 0°.',rtti:'T1',eenheid:'°',fouten:[[60,'Vermenigvuldigen: argumenten optellen. Delen: aftrekken.']],id:'poo6',familie:'poo6'},
  {ld:'maal',type:'getal',q:'Bereken de modulus van (2 · e^(i·2π/3)) : (3 · e^(i·π/2)). Rond af op twee decimalen.',a:0.67,tol:0.006,uitleg:'Moduli delen: 2 : 3 ≈ 0,67.',rtti:'T1',fouten:[[6,'Vermenigvuldigen: moduli keer. Delen: moduli delen.']],id:'poo6-2',familie:'poo6'},
  {ld:'maal',type:'getal',q:'Bereken het argument (in graden) van (4 · e^(i·π/4)) : (2 · e^(i·π/4)).',a:0,tol:0.05,uitleg:'Argumenten aftrekken: 45° − 45° = 0°.',rtti:'T1',eenheid:'°',fouten:[[90,'Vermenigvuldigen: argumenten optellen. Delen: aftrekken.']],id:'poo6-3',familie:'poo6'},
  {ld:'maal',type:'getal',q:'Bereken het argument (in graden) van (6 · e^(i·π/4)) · (0,5 · e^(i·π/6)).',a:75,tol:0.05,uitleg:'Argumenten optellen: 45° + 30° = 75°.',rtti:'T1',eenheid:'°',fouten:[[15,'Vermenigvuldigen: argumenten optellen. Delen: aftrekken.']],id:'poo6-4',familie:'poo6'},
  {ld:'maal',type:'getal',q:'Bereken het argument (in graden) van (4 · e^(i·2π/3)) : (2 · e^(i·π/2)).',a:30,tol:0.05,uitleg:'Argumenten aftrekken: 120° − 90° = 30°.',rtti:'T1',eenheid:'°',fouten:[[210,'Vermenigvuldigen: argumenten optellen. Delen: aftrekken.']],id:'poo6-5',familie:'poo6'},
  {ld:'macht',type:'getal',q:'Bereken de modulus van (1 + i)⁷. Rond af op twee decimalen.',a:11.31,tol:0.006,uitleg:'|1 + i| = √2, dus de modulus is (√2)⁷ ≈ 11,31.',rtti:'T1',fouten:[[9.9,'Neem de modulus tot de macht, niet keer n.']],id:'poo7',familie:'poo7'},
  {ld:'macht',type:'getal',q:'Bereken de modulus van (1 + i)⁴. Rond af op twee decimalen.',a:4.0,tol:0.006,uitleg:'|1 + i| = √2, dus de modulus is (√2)⁴ = 4.',rtti:'T1',fouten:[[5.66,'Neem de modulus tot de macht, niet keer n.']],id:'poo7-2',familie:'poo7'},
  {ld:'macht',type:'getal',q:'Bereken de modulus van (1 + i)⁶. Rond af op twee decimalen.',a:8.0,tol:0.006,uitleg:'|1 + i| = √2, dus de modulus is (√2)⁶ = 8.',rtti:'T1',fouten:[[8.49,'Neem de modulus tot de macht, niet keer n.']],id:'poo7-3',familie:'poo7'},
  {ld:'macht',type:'getal',q:'Bereken de modulus van (1 + i)⁵. Rond af op twee decimalen.',a:5.66,tol:0.006,uitleg:'|1 + i| = √2, dus de modulus is (√2)⁵ ≈ 5,66.',rtti:'T1',fouten:[[7.07,'Neem de modulus tot de macht, niet keer n.']],id:'poo7-4',familie:'poo7'},
  {ld:'macht',type:'getal',q:'Bereken de modulus van (1 + i)⁹. Rond af op twee decimalen.',a:22.63,tol:0.006,uitleg:'|1 + i| = √2, dus de modulus is (√2)⁹ ≈ 22,63.',rtti:'T1',fouten:[[12.73,'Neem de modulus tot de macht, niet keer n.']],id:'poo7-5',familie:'poo7'},
  {ld:'macht',type:'getal',q:'Bereken het argument van (e^(i·π/4))⁵ in graden. Kies φ zo dat −180° < φ ≤ 180°.',a:-135,tol:0.05,uitleg:'De Moivre: 5 × 45° = 225°. Tussen −180° en 180° is dat −135°.',rtti:'T2',eenheid:'°',id:'poo8',familie:'poo8'},
  {ld:'macht',type:'getal',q:'Bereken het argument van (2 · e^(i·π/3))³ in graden. Kies φ zo dat −180° < φ ≤ 180°.',a:180,tol:0.05,uitleg:'De Moivre: 3 × 60° = 180°.',rtti:'T2',eenheid:'°',id:'poo8-2',familie:'poo8'},
  {ld:'macht',type:'getal',q:'Bereken het argument van (2 · e^(i·π/6))⁹ in graden. Kies φ zo dat −180° < φ ≤ 180°.',a:-90,tol:0.05,uitleg:'De Moivre: 9 × 30° = 270°. Tussen −180° en 180° is dat −90°.',rtti:'T2',eenheid:'°',id:'poo8-3',familie:'poo8'},
  {ld:'macht',type:'getal',q:'Bereken het argument van (3 · e^(i·40°))³ in graden. Kies φ zo dat −180° < φ ≤ 180°.',a:120,tol:0.05,uitleg:'De Moivre: 3 × 40° = 120°.',rtti:'T2',eenheid:'°',id:'poo8-4',familie:'poo8'},
  {ld:'macht',type:'getal',q:'Bereken het argument van (2 · e^(i·50°))⁷ in graden. Kies φ zo dat −180° < φ ≤ 180°.',a:-10,tol:0.05,uitleg:'De Moivre: 7 × 50° = 350°. Tussen −180° en 180° is dat −10°.',rtti:'T2',eenheid:'°',id:'poo8-5',familie:'poo8'},
  {ld:'wortel',type:'getal',q:'Los op: z² = 4 · e^(i·π/3). Wat is de modulus van de oplossingen?',a:2,tol:0.006,uitleg:'De modulus is de 2e-machtswortel van 4: 2.',rtti:'T1',id:'poo9',familie:'poo9'},
  {ld:'wortel',type:'getal',q:'Los op: z⁴ = 16 · e^(i·π/3). Wat is de modulus van de oplossingen?',a:2,tol:0.006,uitleg:'De modulus is de 4e-machtswortel van 16: 2.',rtti:'T1',fouten:[[4.0,'Neem de 4e-machtswortel, niet delen door 4.']],id:'poo9-2',familie:'poo9'},
  {ld:'wortel',type:'getal',q:'Los op: z⁴ = 81 · e^(i·π/2). Wat is de modulus van de oplossingen?',a:3,tol:0.006,uitleg:'De modulus is de 4e-machtswortel van 81: 3.',rtti:'T1',fouten:[[20.25,'Neem de 4e-machtswortel, niet delen door 4.']],id:'poo9-3',familie:'poo9'},
  {ld:'wortel',type:'getal',q:'Los op: z⁵ = 243 · e^(i·π/2). Wat is de modulus van de oplossingen?',a:3,tol:0.006,uitleg:'De modulus is de 5e-machtswortel van 243: 3.',rtti:'T1',fouten:[[48.6,'Neem de 5e-machtswortel, niet delen door 5.']],id:'poo9-4',familie:'poo9'},
  {ld:'wortel',type:'getal',q:'Los op: z⁵ = 32 · e^(i·π/3). Wat is de modulus van de oplossingen?',a:2,tol:0.006,uitleg:'De modulus is de 5e-machtswortel van 32: 2.',rtti:'T1',fouten:[[6.4,'Neem de 5e-machtswortel, niet delen door 5.']],id:'poo9-5',familie:'poo9'},
  {ld:'wortel',type:'getal',q:'De oplossingen van z⁴ = 8 liggen op een cirkel. Hoeveel graden liggen twee buren uit elkaar?',a:90.0,tol:0.06,uitleg:'Er zijn 4 oplossingen, gelijk verdeeld over 360°: 360° : 4 = 90°.',rtti:'T1',eenheid:'°',fouten:[[4,'Deel 360° door 4.']],id:'poo10',familie:'poo10'},
  {ld:'wortel',type:'getal',q:'De oplossingen van z⁵ = i liggen op een cirkel. Hoeveel graden liggen twee buren uit elkaar?',a:72.0,tol:0.06,uitleg:'Er zijn 5 oplossingen, gelijk verdeeld over 360°: 360° : 5 = 72°.',rtti:'T1',eenheid:'°',fouten:[[5,'Deel 360° door 5.']],id:'poo10-2',familie:'poo10'},
  {ld:'wortel',type:'getal',q:'De oplossingen van z⁴ = i liggen op een cirkel. Hoeveel graden liggen twee buren uit elkaar?',a:90.0,tol:0.06,uitleg:'Er zijn 4 oplossingen, gelijk verdeeld over 360°: 360° : 4 = 90°.',rtti:'T1',eenheid:'°',fouten:[[4,'Deel 360° door 4.']],id:'poo10-3',familie:'poo10'},
  {ld:'wortel',type:'getal',q:'De oplossingen van z⁴ = 1 liggen op een cirkel. Hoeveel graden liggen twee buren uit elkaar?',a:90.0,tol:0.06,uitleg:'Er zijn 4 oplossingen, gelijk verdeeld over 360°: 360° : 4 = 90°.',rtti:'T1',eenheid:'°',fouten:[[4,'Deel 360° door 4.']],id:'poo10-4',familie:'poo10'},
  {ld:'wortel',type:'getal',q:'De oplossingen van z⁶ = −1 liggen op een cirkel. Hoeveel graden liggen twee buren uit elkaar?',a:60.0,tol:0.06,uitleg:'Er zijn 6 oplossingen, gelijk verdeeld over 360°: 360° : 6 = 60°.',rtti:'T1',eenheid:'°',fouten:[[6,'Deel 360° door 6.']],id:'poo10-5',familie:'poo10'},
 {id:'bij1',rtti:"T1",ld:"maal",type:"mc",q:"Bereken 2e^(i·π/4) · 5e^(i·π/2).",opts:["10e^(i·3π/4)", "7e^(i·3π/4)", "10e^(i·π²/8)", "10e^(i·π/4)"],a:0,uitleg:"Vermenigvuldig de moduli: 2 · 5 = 10. Tel de argumenten op: π/4 + π/2 = 3π/4."},
 {id:'bij2',rtti:"T2",ld:"maal",type:"mc",q:"Wat gebeurt er met een punt z als je het deelt door e^(i·π/3)?",opts:["Het draait 60° rechtsom en de afstand tot 0 blijft gelijk.", "Het draait 60° linksom.", "De afstand tot 0 wordt 3 keer zo klein.", "Het wordt gespiegeld in de x-as."],a:0,uitleg:"De modulus van e^(i·π/3) is 1. Bij delen trek je het argument af."}
 ]
});
})();
