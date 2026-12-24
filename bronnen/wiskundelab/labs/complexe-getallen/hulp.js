/* Rekenen met complexe getallen — hulpteksten bij de uitlegstappen (proef, issue #2233).
   Sleutel = de vaste `id` van de stap in WALKS (lab.js). `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit site/gedeeld/uitleghulp.js. */
const HULP={
  'cg-optellen':{
    snap:`<p>Reken met i zoals je met een letter rekent. Bij (2 + x) + (1 + 3x) tel je de losse getallen bij elkaar en de x'en bij elkaar: 3 + 4x. Met i gaat het precies zo.</p>
<p>Je kunt het ook zien als twee stappen op een kaart. Het getal 2 + i betekent: 2 naar rechts, 1 omhoog. Daarna 1 + 3i: nog 1 naar rechts en 3 omhoog. Samen ben je 3 naar rechts en 4 omhoog gegaan: 3 + 4i.</p>
<p>Het reële en het imaginaire deel blijven dus altijd gescheiden. Je kunt 3 + 4i niet verder optellen tot één getal.</p>`,
    voorkennis:[{naar:'imaginaire-getallen.html?tab=uitleg',tekst:'Imaginaire getallen',waarom:'Daar staat wat i is en hoe je een complex getal als punt in het vlak tekent.'}]},
  'cg-aftrekken':{
    snap:`<p>De meeste fouten komen door het minteken voor de haakjes. Dat minteken geldt voor <b>beide</b> delen.</p>
<p class="uh-som">−(1 + 3i) = −1 − 3i</p>
<p>Schrijf de haakjes eerst weg en tel daarna op. Een ander voorbeeld:</p>
<p class="uh-som">(4 + i) − (2 − 3i) = 4 + i − 2 + 3i = 2 + 4i</p>
<p>Let op de laatste term: min keer min wordt plus, dus −(−3i) = +3i.</p>`},
  'cg-haakjes':{
    snap:`<p>Elke term in de eerste haakjes vermenigvuldig je met elke term in de tweede. Dat zijn vier producten.</p>
<p>Een ander voorbeeld: (1 + 2i)(3 + i).</p>
<p class="uh-som">1 · 3 = 3<br>1 · i = i<br>2i · 3 = 6i<br>2i · i = 2i² = −2</p>
<p>Tel op: 3 − 2 + i + 6i = 1 + 7i.</p>
<p>Twee fouten komen veel voor. De eerste: i² laten staan. De tweede: van 2i² het getal +2 maken. Omdat i² = −1, wordt het <b>−2</b>.</p>`},
  'cg-hoeken':{
    snap:`<p>Probeer het eerst met getallen waarbij je de hoek zo ziet.</p>
<ul><li>Het getal i ligt recht boven 0: een hoek van 90°. Dan is i · i een hoek van 90° + 90° = 180°. Dat is de negatieve reële as. En inderdaad: i² = −1.</li>
<li>Het getal 1 + i heeft een hoek van 45°. Dan heeft (1 + i)² een hoek van 90°: het ligt op de imaginaire as. Reken na: (1 + i)² = 1 + 2i + i² = 2i.</li></ul>
<p>In de stap staan afgeronde hoeken. Nauwkeuriger is het 26,57° + 71,57° = 98,13°. Tel je de afgeronde hoeken op, dan kom je op 98,2°. Dat verschil komt alleen door het afronden.</p>`,
    meer:`<p>Waarom tellen de hoeken op? Schrijf een complex getal met zijn afstand r en zijn hoek φ:</p>
<p class="uh-som">z = r · (cos φ + i · sin φ)</p>
<p>Vermenigvuldig je twee van zulke getallen en werk je de haakjes uit, dan staan er precies de somformules uit de goniometrie: cos(α + β) en sin(α + β). De afstanden vermenigvuldig je, de hoeken tel je op.</p>
<p>Deze schrijfwijze heet de <b>poolvorm</b>. Daarmee wordt machtsverheffen en worteltrekken met complexe getallen veel eenvoudiger.</p>`},
  'cg-afstanden':{
    snap:`<p>Controleer het met een eenvoudig geval. Neem 2i en 3. De afstanden tot 0 zijn 2 en 3. Het product is 6i, en dat ligt op afstand 6. Dat is 2 × 3.</p>
<p>Zet de twee regels nu naast elkaar. Vermenigvuldigen met een complex getal w doet twee dingen met een punt z:</p>
<ol><li>het <b>draait</b> z over de hoek van w;</li><li>het <b>rekt</b> de afstand van z met de afstand van w.</li></ol>
<p>Vermenigvuldig je met i, dan draai je alleen 90°, want de afstand van i is 1.</p>`},
  'cg-spiegelen':{
    snap:`<p>Het streepje boven de z lees je als 'z-streep' of 'de geconjugeerde van z'. Er verandert maar één ding: het teken voor het stuk met i.</p>
<table><thead><tr><th>z</th><th>z̄</th></tr></thead><tbody>
<tr><td>−1 + 4i</td><td>−1 − 4i</td></tr><tr><td>2 − 5i</td><td>2 + 5i</td></tr><tr><td>−2i</td><td>2i</td></tr><tr><td>5</td><td>5</td></tr></tbody></table>
<p>Veelgemaakte fout: ook het teken van het reële deel omdraaien. Van −1 + 4i maak je dus <b>niet</b> 1 − 4i.</p>
<p>Een reëel getal ligt op de spiegellijn zelf. Het is zijn eigen geconjugeerde.</p>`},
  'cg-z-zbar':{
    snap:`<p>Waarom vallen de termen met i altijd weg? Reken het uit met letters.</p>
<p class="uh-som">(a + bi)(a − bi) = a² − abi + abi − b²i²</p>
<p>De twee middelste termen zijn elkaars tegengestelde: samen 0. En −b²i² = −b² · −1 = +b². Er blijft a² + b² over.</p>
<p>Je kent dit patroon al als het merkwaardig product (a + b)(a − b) = a² − b². Hier wordt de min een plus, door i² = −1.</p>
<p>Nog een voorbeeld: (1 + 2i)(1 − 2i) = 1² + 2² = 5.</p>`,
    meer:`<p>Geconjugeerden komen vanzelf tevoorschijn bij kwadratische vergelijkingen. Is de discriminant negatief, dan zijn de twee oplossingen complex. Ze zijn dan altijd elkaars geconjugeerde, bijvoorbeeld 2 + 3i en 2 − 3i.</p>
<p>Dat volgt uit de abc-formule. De wortel uit de negatieve discriminant geeft het imaginaire deel, één keer met een plus en één keer met een min ervoor.</p>`},
  'cg-modulus':{
    snap:`<p>Teken het getal als punt en maak er een rechthoekige driehoek van. De horizontale zijde is het reële deel. De verticale zijde is het getal dat voor de i staat. De modulus is de schuine zijde.</p>
<p>Een voorbeeld: |1 − 2i| = √(1² + 2²) = √5 ≈ 2,24.</p>
<p>Twee fouten komen veel voor:</p>
<ul><li>De delen optellen: |3 + 4i| is niet 3 + 4 = 7.</li>
<li>De i meenemen in het kwadraat: (4i)² = −16. Je gebruikt alleen het getal 4. Een afstand is een gewoon, positief getal.</li></ul>
<p>Een minteken maakt niet uit: door het kwadraat valt het weg.</p>`,
    voorkennis:[{naar:'pythagoraslab.html?tab=uitleg',tekst:'Stelling van Pythagoras',waarom:'De modulus bereken je met a² + b² = c² in een rechthoekige driehoek.'}]},
  'cg-argument':{
    snap:`<p>Kijk naar de driehoek uit de stap over de modulus. De hoek bij 0 is het argument.</p>
<p>De tangens van die hoek is de overstaande zijde gedeeld door de aanliggende zijde. Hier: het imaginaire deel gedeeld door het reële deel. Met tan⁻¹ reken je terug naar de hoek.</p>
<p>Een voorbeeld: bij 1 + i is dat tan⁻¹(1 / 1) = 45°. Dat klopt: het punt ligt precies schuin rechtsboven.</p>
<p>Krijg je een vreemd antwoord, zoals 0,588 in plaats van 33,7? Dan staat je rekenmachine op radialen in plaats van graden.</p>`,
    meer:`<p>Het argument ligt niet helemaal vast. Draai je een heel rondje verder, dan wijs je in dezelfde richting. 33,7° en 393,7° horen dus bij hetzelfde punt.</p>
<p>Om verwarring te voorkomen, kiest men meestal de hoek tussen −180° en 180°. Die heet de <b>hoofdwaarde</b>.</p>
<p>In de wiskunde werk je vaak met radialen in plaats van graden. Een halve cirkel is dan π. Het argument van 3 + 2i is 0,588 rad.</p>`},
  'cg-kwadrant':{
    snap:`<p>Waarom gaat het hier mis? De rekenmachine ziet alleen de <b>breuk</b>, niet de twee getallen apart.</p>
<p>Voor −3 + 3i is de breuk 3 / −3 = −1. Voor 3 − 3i is de breuk −3 / 3 = −1. Dat is dezelfde breuk, dus tan⁻¹ geeft twee keer −45°. Maar de punten liggen recht tegenover elkaar.</p>
<p>tan⁻¹ geeft altijd een hoek aan de <b>rechterkant</b>, tussen −90° en 90°. Ligt je punt links, dan zit je er een halve draai naast.</p>
<p>Maak daarom altijd eerst een schets. Een voorbeeld: −2 − 2i ligt linksonder. tan⁻¹(−2 / −2) = 45°, en 45° + 180° = 225°.</p>`},
  'cg-onder-de-as':{geen:'Korte stap die direct volgt uit de twee stappen ervoor; het kwadrant is daar uitgelegd.'},
  'cg-delen-truc':{
    snap:`<p>Waarom mag je teller en noemer zomaar met iets vermenigvuldigen? Omdat je de breuk dan met 1 vermenigvuldigt. De waarde verandert niet, alleen de vorm.</p>
<p>Je kent dit van breuken: 1/2 = 3/6.</p>
<p>Het doel is een noemer zonder i, want door een gewoon getal kun je makkelijk delen. Uit de stap over z · z̄ weet je dat een getal keer zijn geconjugeerde altijd reëel is.</p>
<p>Een ander voorbeeld: 10 / (3 + i). Vermenigvuldig met 3 − i. De noemer wordt 3² + 1² = 10.</p>`,
    voorkennis:[{stap:'cg-z-zbar',tekst:'Stap: z · z̄ is een gewoon getal',waarom:'De truc werkt doordat een getal keer zijn geconjugeerde altijd reëel is.'}]},
  'cg-delen-uitrekenen':{
    snap:`<p>Houd een vaste volgorde aan.</p>
<ol><li>Reken de <b>noemer</b> uit. Die is nu een gewoon getal.</li>
<li>Werk de haakjes in de <b>teller</b> uit: vier producten.</li>
<li>Vervang i² door −1 en neem gelijke termen samen.</li>
<li>Deel <b>beide</b> delen van de teller door de noemer.</li></ol>
<p>Bij stap 4 gaat het vaak mis. (15 − 5i) / 5 is 15/5 − 5i/5. Je deelt dus ook het stuk met i.</p>
<p>Controleer je antwoord altijd door terug te vermenigvuldigen met de noemer waarmee je begon. Je moet dan weer op de teller uitkomen.</p>`},
  'cg-delen-vlak':{
    snap:`<p>Controleer de regel met de afstanden uit dit voorbeeld.</p>
<p class="uh-som">|5 + 5i| = √50 ≈ 7,07<br>|1 + 2i| = √5 ≈ 2,24<br>7,07 / 2,24 ≈ 3,16</p>
<p>En de afstand van het antwoord: |3 − i| = √10 ≈ 3,16. Dat klopt.</p>
<p>Voor de hoeken: het antwoord heeft een negatieve hoek en ligt dus onder de reële as. Dat past bij 3 − i.</p>
<p>Zo heb je een snelle controle. Past je uitkomst niet bij de afstand en de hoek, dan zit er een rekenfout in.</p>`,
    meer:`<p>Een bijzonder geval is 1 / z. De afstand van 1 is 1 en de hoek is 0°. Dus:</p>
<ul><li>de afstand van 1/z is 1 gedeeld door de afstand van z;</li><li>de hoek van 1/z is min de hoek van z.</li></ul>
<p>Een punt ver van 0 komt dus dicht bij 0 terecht, gespiegeld in de reële as. Een voorbeeld: 1/i = −i. Controle: i · −i = −i² = 1.</p>`},
  vervolg:[
    {naar:'complexe-vergelijkingen.html',tekst:'Vergelijkingen met complexe oplossingen',waarom:'Daar gebruik je dit rekenwerk om kwadratische vergelijkingen met een negatieve discriminant op te lossen.'},
    {naar:'poolvorm-euler.html',tekst:'Poolvorm en Euler',waarom:'Daar schrijf je een complex getal met afstand en hoek. Dat is verdieping na het vwo.'}]
};
