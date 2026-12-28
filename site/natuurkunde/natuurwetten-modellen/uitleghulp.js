/* Natuurwetten en modellen — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit REEKSEN in index.html. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js. */
import './hulpbeelden.js';
import '../../gedeeld/uitleghulp.js';
import { raaklijnAnimatie } from './raaklijn.js';

export const HULP = {
  /* ---------- Verbanden en schaalwetten ---------- */
  'vs-drie-verbanden': {
    snap: `<p>Je herkent een verband met één test: maak x twee keer zo groot en kijk wat y doet.</p>
<div class="tabelvak"><table><thead><tr><th>verband</th><th>formule</th><th>y wordt</th></tr></thead><tbody>
<tr><td>recht evenredig</td><td>y&nbsp;=&nbsp;a·x</td><td>2× zo groot</td></tr>
<tr><td>omgekeerd evenredig</td><td>y&nbsp;=&nbsp;a/x</td><td>2× zo klein</td></tr>
<tr><td>kwadratenwet</td><td>y&nbsp;=&nbsp;a/x²</td><td>4× zo klein</td></tr></tbody></table></div>
<p>In de formule zie je het aan de plek van x. Staat x boven de deelstreep, dan groeit y mee. Staat x eronder, dan krimpt y. Het kwadraat maakt het effect sterker.</p>
<p>Een voorbeeld van de kwadratenwet: je gaat drie keer zo ver van een lamp staan. Het licht is dan 3² = 9 keer zo zwak.</p>
<div data-uh-anim="nw-lamp"></div>`,
    meer: `<p>De kwadratenwet kom je op veel plekken tegen: bij licht, bij geluid, bij straling, bij de gravitatiekracht en bij de kracht tussen ladingen. Dat is geen toeval. Het komt door de meetkunde.</p>
<p>Stel dat iets zich vanuit één punt gelijkmatig naar alle kanten verspreidt. Op afstand r is het verdeeld over het oppervlak van een bol met straal r.</p>
<p class="uh-som">oppervlak van een bol = 4·π·r²</p>
<p>Ga je twee keer zo ver weg, dan is die bol vier keer zo groot. Dezelfde hoeveelheid wordt over vier keer zo veel oppervlak verdeeld. Per vierkante meter blijft er een kwart over.</p>
<p>De kwadratenwet geldt dus alleen als de bron klein is en er onderweg niets verloren gaat.</p>
<div data-uh-anim="nw-bol"></div>`
  },
  'vs-schaalwet': {
    snap: `<p>Bouw het na met blokjes. Begin met één blokje. Maak daarna een kubus die in elke richting vier keer zo groot is.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>klein</th><th>groot (k = 4)</th></tr></thead><tbody>
<tr><td>ribbe</td><td>1 blokje</td><td>4 blokjes</td></tr>
<tr><td>één zijvlak</td><td>1 blokje</td><td>4 × 4 = 16 blokjes</td></tr>
<tr><td>hele kubus</td><td>1 blokje</td><td>4 × 4 × 4 = 64 blokjes</td></tr></tbody></table></div>
<p>De lengte groeit met k, het oppervlak met k² en het volume met k³.</p>
<p>Dat geldt voor elke vorm, niet alleen voor een kubus. Vergroot je een bol, een mens of een schip in alle richtingen even veel, dan gelden dezelfde machten.</p>
<p>Het volume groeit dus altijd sneller dan het oppervlak. Daar komen bijna alle schaalwetten vandaan.</p>
<div data-uh-anim="nw-blokjes"></div>`,
    meer: `<p>Schaalwetten verklaren veel in de biologie. Een voorbeeld is warmte.</p>
<ul><li>Een dier <b>maakt</b> warmte in al zijn cellen. Dat groeit met het volume: l³.</li>
<li>Een dier <b>verliest</b> warmte via zijn huid. Dat groeit met het oppervlak: l².</li></ul>
<p>Een klein dier heeft veel huid voor weinig lichaam. Het koelt snel af. Om warm te blijven moet het veel verbranden. Een spitsmuis eet per dag ongeveer zijn eigen gewicht en heeft een hart dat honderden keren per minuut slaat.</p>
<p>Een groot dier heeft het omgekeerde probleem. Een olifant raakt zijn warmte moeilijk kwijt. Zijn grote, dunne oren werken als koelribben: veel extra oppervlak voor weinig extra volume.</p>
<div data-uh-anim="nw-olifant"></div>`
  },
  'vs-kiezels': {
    snap: `<p>Reken het stap voor stap na. Neem aan dat de volwassene in alle richtingen 1,6 keer zo groot is als de kleuter.</p>
<ol><li>De massa hangt af van het volume. Die groeit met 1,6³ ≈ 4,1.</li>
<li>De zwaartekracht F = m·g groeit dus ook met een factor 4,1.</li>
<li>De voetzolen zijn een oppervlak. Dat groeit met 1,6² ≈ 2,6.</li>
<li>De druk is p = F/A. Die groeit met 4,1 : 2,6 ≈ 1,6.</li></ol>
<p>De uitkomst is weer de factor k zelf. Dat klopt met de regel: l³ gedeeld door l² is l.</p>
<p>De volwassene is dus 4,1 keer zo zwaar, maar staat op een oppervlak dat maar 2,6 keer zo groot is. Elk steentje krijgt meer te dragen.</p>
<div data-uh-anim="nw-kiezel"></div>`,
    meer: `<p>Dezelfde redenering laat zien waarom een reus uit een sprookje niet kan bestaan.</p>
<p>Maak een mens in alle richtingen tien keer zo groot.</p>
<div class="tabelvak"><table><thead><tr><th>grootheid</th><th>macht</th><th>factor</th></tr></thead><tbody>
<tr><td>gewicht</td><td>l³</td><td>1000</td></tr>
<tr><td>doorsnede bot</td><td>l²</td><td>100</td></tr>
<tr><td>druk in het bot</td><td>l</td><td>10</td></tr></tbody></table></div>
<p>Elk stukje bot moet tien keer zo veel dragen. Bot is niet tien keer sterker dan nodig. De reus breekt zijn benen bij de eerste stap.</p>
<p>Galilei schreef dit al op in 1638. Grote dieren zijn daarom geen vergrote kleine dieren. Een olifant heeft naar verhouding veel dikkere poten dan een hert.</p>
<div data-uh-anim="nw-reus"></div>`
  },
  'vs-substitutie': {
    snap: `<p>Substitueren is: een letter vervangen door de formule die erbij hoort. Doe het in kleine stappen.</p>
<ol><li>Begin met r³/T² = G·M/(4π²).</li>
<li>De satelliet vliegt vlak boven het oppervlak. Vervang r door R.</li>
<li>Vervang M door ρ·(4/3)·π·R³.</li></ol>
<p class="uh-som">R³/T² = G·ρ·(4/3)·π·R³ / (4π²)</p>
<ol start="4"><li>Links en rechts staat R³. Deel beide kanten door R³.</li>
<li>Vereenvoudig de getallen: (4/3)·π gedeeld door 4π² is 1/(3π).</li></ol>
<p class="uh-som">1/T² = G·ρ/(3π)</p>
<p>In het resultaat staat geen R meer. De omlooptijd hangt alleen af van de dichtheid ρ.</p>`,
    meer: `<p>Vul de aarde in. De gemiddelde dichtheid is 5,5 × 10³ kg/m³.</p>
<p class="uh-som">T = √(3π/(G·ρ)) = √(9,42 : (6,67 × 10⁻¹¹ × 5,5 × 10³)) ≈ 5,1 × 10³ s</p>
<p>Dat is ongeveer 84 minuten. Sneller kan een satelliet niet om de aarde. Het ruimtestation ISS vliegt op 400 km hoogte en doet er 92 minuten over.</p>
<p>Het bijzondere is dat de grootte van de planeet er niet toe doet. Een kiezelsteen met dezelfde dichtheid als de aarde heeft dezelfde 84 minuten.</p>
<p>Sterrenkundigen gebruiken dit andersom. Heeft een planetoïde een maantje dat er vlak omheen draait, dan volgt uit de omlooptijd meteen de dichtheid. Zo weet je of hij van steen, ijs of los puin is.</p>
<div data-uh-anim="nw-satelliet"></div>`,
    voorkennis: [{ naar: '../gravitatielab/index.html', tekst: 'Gravitatie', waarom: 'Daar oefen je met de wet r³/T² = G·M/(4π²) zelf.' }]
  },
  'vs-kernfusie': {
    snap: `<p>Een reactor is te vergelijken met een kachel in een huis. De warmte ontstaat binnenin. Ze lekt weg door de buitenkant.</p>
<p>Maak de reactor in alle richtingen twee keer zo groot.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>hangt af van</th><th>factor bij k = 2</th></tr></thead><tbody>
<tr><td>productie</td><td>volume: k³</td><td>8</td></tr>
<tr><td>verlies</td><td>buitenoppervlak: k²</td><td>4</td></tr>
<tr><td>productie : verlies</td><td>k³ : k² = k</td><td>2</td></tr></tbody></table></div>
<p>De grote reactor maakt acht keer zo veel energie, maar verliest maar vier keer zo veel. De verhouding is twee keer zo gunstig.</p>
<p>Bij een kleine reactor lekt de warmte sneller weg dan ze wordt gemaakt. Het gas koelt af en de fusie stopt.</p>
<div data-uh-anim="nw-reactor"></div>`,
    meer: `<p>De zon is het uiterste voorbeeld van deze schaalwet.</p>
<p>Je zou denken dat het binnenste van de zon een enorme oven is. Per kubieke meter valt dat tegen. Gemiddeld over de hele zon wordt er per kubieke meter minder warmte gemaakt dan in een composthoop.</p>
<p>Fusie gebeurt in de zon dus heel traag. Toch is de zon zo heet. Dat komt door haar grootte. Het volume is gigantisch vergeleken met het oppervlak. De warmte kan bijna niet weg. Een foton doet er vele duizenden jaren over om van de kern naar de buitenkant te komen.</p>
<p>Op aarde kunnen we geen reactor zo groot maken als een ster. Een fusiereactor moet daarom per kubieke meter veel meer energie maken dan de zon, bij een nog hogere temperatuur.</p>
<div data-uh-anim="nw-foton"></div>`
  },

  /* ---------- Grafiek rechtmaken ---------- */
  'gr-kromme': {
    snap: `<p>Het probleem is dat krommen op elkaar lijken. Een wortelverband, een logaritme en een lijn die langzaam afvlakt: ze stijgen allemaal eerst snel en dan steeds langzamer.</p>
<p>Je meetpunten liggen bovendien nooit precies op de lijn. Er zit altijd een meetfout in. Dan is met het oog niet te zeggen welke kromme het is.</p>
<p>Bij een <b>rechte lijn</b> is dat anders. Daar kun je een liniaal langs leggen. Je ziet meteen of de punten erop liggen.</p>
<p>Daarom draai je de vraag om. Je vraagt niet: welke kromme is dit? Je vraagt: hoe moet ik de assen kiezen, zodat mijn theorie een rechte lijn voorspelt? Dat doe je in de volgende stap.</p>
<div data-uh-anim="nw-liniaal"></div>`
  },
  'gr-transformatie': {
    snap: `<p>Het idee: werk de formule om tot de vorm y = a·x. Dan zie je wat er op de assen moet staan.</p>
<ol><li>Begin met T = 2π·√(l/g). De wortel zit in de weg.</li>
<li>Kwadrateer beide kanten: T² = 4π²·l/g.</li>
<li>Schrijf het als T² = (4π²/g)·l.</li></ol>
<div class="tabelvak"><table><thead><tr><th>in y = a·x</th><th>is hier</th></tr></thead><tbody>
<tr><td>y</td><td>T²</td></tr>
<tr><td>x</td><td>l</td></tr>
<tr><td>a</td><td>4π²/g</td></tr></tbody></table></div>
<p>In de praktijk maak je in je tabel een extra kolom. Een voorbeeld: bij l = 0,50 m meet je T = 1,42 s. In de nieuwe kolom komt T² = 2,02 s².</p>
<p>Die kolom zet je uit tegen l.</p>`,
    meer: `<p>Soms weet je niet welke macht er in het verband zit. Je vermoedt alleen y = a·xⁿ, met een onbekende n. Dan helpt een andere truc: neem van beide grootheden de logaritme.</p>
<p class="uh-som">log y = log a + n·log x</p>
<p>Zet je log y uit tegen log x, dan krijg je een rechte lijn. De helling van die lijn is de macht n.</p>
<div class="tabelvak"><table><thead><tr><th>helling</th><th>verband</th></tr></thead><tbody>
<tr><td>1</td><td>recht evenredig</td></tr>
<tr><td>½</td><td>wortelverband</td></tr>
<tr><td>−2</td><td>kwadratenwet</td></tr></tbody></table></div>
<p>Een bekend voorbeeld: zet voor de planeten de log van de omlooptijd uit tegen de log van de afstand tot de zon. Je krijgt een rechte lijn met helling 3/2. Dat is de derde wet van Kepler.</p>`
  },
  'gr-rc': {
    snap: `<p>Waarom gebruik je een punt op de lijn, en geen meetpunt?</p>
<ul><li>Elk meetpunt heeft zijn eigen meetfout. Gebruik je er één, dan zit die fout volledig in je antwoord.</li>
<li>De lijn is getrokken door <b>alle</b> punten. De fouten naar boven en naar beneden heffen elkaar grotendeels op.</li></ul>
<p>Waarom een punt ver weg? Bij aflezen maak je altijd een kleine fout. Bij een groot getal telt die fout minder zwaar dan bij een klein getal.</p>
<p>Een voorbeeld. De lijn gaat door (0,80 m ; 3,25 s²).</p>
<p class="uh-som">rc = 3,25 : 0,80 = 4,06 s²/m</p>
<p class="uh-som">g = 4π²/rc = 39,48 : 4,06 = 9,72 m/s²</p>
<p>Controleer de eenheid: s²/m is wat je verwacht bij T² gedeeld door l.</p>
<div data-uh-anim="nw-ver"></div>`,
    meer: `<p>De theorie zegt dat de lijn door de oorsprong gaat. Wat als jouw punten wel op een rechte lijn liggen, maar die lijn de as een stukje naast de oorsprong snijdt?</p>
<p>Dan is er iets aan de hand met je meting, en wel bij elk punt op dezelfde manier. Dat heet een <b>systematische fout</b>.</p>
<p>Bij de slinger is een bekende oorzaak de lengte. Je meet het touw tot de bovenkant van het gewichtje. Maar de lengte in de formule loopt tot het midden van het gewichtje. Elke lengte is dan een paar centimeter te klein.</p>
<p>De grafiek verraadt dat. De plek waar de lijn de as snijdt, vertelt hoeveel je ernaast zat. Een toevallige fout zie je aan de spreiding rond de lijn. Een systematische fout zie je aan de verschuiving van de lijn.</p>
<div data-uh-anim="nw-slinger"></div>`
  },
  'gr-log': {
    snap: `<p>De logaritme is het gereedschap om een exponent naar beneden te halen. De regel is: log(aᵇ) = b·log(a).</p>
<ol><li>Begin met I = I₀·(½)^(d/d½).</li>
<li>Deel door I₀ en keer de breuk om. Dan verdwijnt de ½: I₀/I = 2^(d/d½).</li>
<li>Neem links en rechts de log: log(I₀/I) = (d/d½)·log 2.</li></ol>
<p>Vergelijk met y = a·x. Hier is y = log(I₀/I), x = d en a = log 2/d½.</p>
<p>Een voorbeeld. De lijn in de grafiek heeft een rc van 0,15 per meter. Met log 2 = 0,301:</p>
<p class="uh-som">d½ = 0,301 : 0,15 = 2,0 m</p>
<p>Elke 2,0 meter halveert het licht dus.</p>`,
    meer: `<p>Hoe herken je een exponentieel verband zonder eerst een grafiek te maken? Kijk in de tabel naar gelijke stappen.</p>
<div class="tabelvak"><table><thead><tr><th>verband</th><th>bij gelijke stappen in x</th></tr></thead><tbody>
<tr><td>lineair</td><td>komt er steeds hetzelfde <b>bij</b> of gaat er hetzelfde af</td></tr>
<tr><td>exponentieel</td><td>wordt y steeds met hetzelfde getal <b>vermenigvuldigd</b></td></tr></tbody></table></div>
<p>Een voorbeeld: 80, 40, 20, 10. Er gaat telkens iets anders af, maar het wordt telkens gehalveerd. Dat is exponentieel.</p>
<p>Je komt dit verband tegen bij radioactief verval, bij het ontladen van een condensator en bij het afkoelen van een kop thee. Steeds is de afname evenredig met wat er nog over is.</p>
<p>In plaats van log mag je ook de natuurlijke logaritme ln gebruiken. De lijn blijft recht. Alleen de rc krijgt een andere waarde.</p>
<div data-uh-anim="nw-halveer"></div>`
  },
  'gr-oplossen': {
    snap: `<p>Een vergelijking is een balans. Wat je links doet, doe je rechts ook. Pak de onbekende uit van buiten naar binnen.</p>
<p>Een voorbeeld met een veer: T = 2π·√(m/C). Gegeven zijn T = 0,80 s en m = 0,20 kg. Gevraagd is C.</p>
<ol><li>Deel door 2π: 0,127 = √(m/C).</li>
<li>Kwadrateer om de wortel weg te halen: 0,0162 = m/C.</li>
<li>Vermenigvuldig met C en deel door 0,0162: C = 0,20 : 0,0162 = 12,3. Afgerond is dat 12 N/m.</li></ol>
<p>Elke regel is één kleine handeling. Zo zie je meteen waar een fout zit.</p>
<p>Stonden er grammen of milliseconden in de opgave? Reken die om voordat je begint.</p>
<div data-uh-anim="nw-uitpakken"></div>`,
    meer: `<p>Er is een snelle controle die veel fouten vangt: reken met de eenheden mee.</p>
<p>Neem het voorbeeld van de veer. In de laatste stap deel je een massa door een tijd in het kwadraat.</p>
<p class="uh-som">kg : s² = kg/s²</p>
<p>Klopt dat met N/m? Een newton is kg·m/s². Deel je dat door meter, dan krijg je kg/s². Het klopt.</p>
<p>Had je per ongeluk vermenigvuldigd in plaats van gedeeld, dan was er kg·s² uitgekomen. Je ziet dan direct dat er iets mis is, nog voordat je een getal hebt.</p>
<p>Deze controle zegt niets over getallen zonder eenheid, zoals 2π. Een vergeten factor 2 vind je er dus niet mee.</p>`
  },

  /* ---------- Raaklijn en afgeleide ---------- */
  'ra-raaklijn': {
    snap: `<p>Met Δu/Δt over een stuk van de grafiek krijg je de <b>gemiddelde</b> snelheid over dat stuk. Je wilt de snelheid op <b>één moment</b>.</p>
<ol><li>Teken een lijn door twee punten van de grafiek, links en rechts van het moment.</li>
<li>Schuif de twee punten naar elkaar toe.</li>
<li>Vallen ze samen, dan raakt de lijn de grafiek nog maar in één punt. Dat is de raaklijn.</li></ol>
<div data-uh-anim="raaklijn-twee-punten"></div>
<p>De grafiek in de animatie is een voorbeeld: een voorwerp dat optrekt. De raaklijn heeft dezelfde richting als de grafiek op dat moment.</p>
<p>De steilheid bepaal je met twee punten op de raaklijn zelf. Een voorbeeld: de raaklijn gaat door (1,0 s ; 0,20 m) en (3,0 s ; 0,80 m).</p>
<p class="uh-som">v = Δu/Δt = (0,80 − 0,20) : (3,0 − 1,0) = 0,30 m/s</p>`,
    meer: `<p>Een raaklijn op het oog tekenen is lastig. Een klein beetje scheef geeft al een andere uitkomst. Er is een trucje met een spiegeltje.</p>
<ol><li>Zet een klein, recht spiegeltje rechtop op het papier, dwars over de grafiek, op het punt waar je de raaklijn wilt.</li>
<li>Kijk in het spiegeltje. Je ziet de grafiek en zijn spiegelbeeld.</li>
<li>Draai het spiegeltje tot de grafiek zonder knik overgaat in zijn spiegelbeeld.</li>
<li>Trek een lijn langs het spiegeltje. Die lijn staat loodrecht op de grafiek.</li>
<li>De raaklijn staat loodrecht op die lijn. Teken hem met een geodriehoek.</li></ol>
<p>Je oog ziet een knik veel beter dan een kleine fout in de richting. Daardoor werkt dit nauwkeuriger.</p>
<div data-uh-anim="nw-spiegel"></div>`
  },
  'ra-afgeleide': {
    snap: `<p>Een raaklijn tekenen geeft de steilheid op één moment. De afgeleide is een <b>formule</b> die de steilheid op elk moment geeft.</p>
<p>Voor de sinus gelden twee regels.</p>
<ul><li>De afgeleide van sin is cos.</li>
<li>Het getal waarmee t wordt vermenigvuldigd, hier 2π/T, komt er als factor voor.</li></ul>
<p>Controleer het met de grafiek. Bij t = 0 stijgt de sinus het steilst. De cosinus is daar 1, zijn grootste waarde. Dat past.</p>
<p>De grootste snelheid is dus de factor die voor de cosinus staat. Een voorbeeld met A = 0,10 m en T = 2,0 s:</p>
<p class="uh-som">v<sub>max</sub> = 2π·A/T = 2π × 0,10 : 2,0 = 0,31 m/s</p>
<div data-uh-anim="nw-steilst"></div>`,
    meer: `<p>Je kunt nog een keer de afgeleide nemen. De afgeleide van de snelheid is de versnelling.</p>
<p>De afgeleide van cos is −sin. De factor 2π/T komt er opnieuw voor.</p>
<p class="uh-som">a(t) = −(2π/T)²·A·sin(2π·t/T)</p>
<p>Kijk goed: achteraan staat weer A·sin(2π·t/T). Dat is u(t) zelf.</p>
<p class="uh-som">a = −(2π/T)²·u</p>
<p>De versnelling is dus evenredig met de uitwijking, met een minteken. Hoe verder uit het midden, hoe sterker de versnelling terug naar het midden.</p>
<p>Dat is het kenmerk van een harmonische trilling. Bij een veer zie je het direct: de kracht is F = −C·u. In het onderwerp Computermodellen komt deze regel terug.</p>
<div data-uh-anim="nw-terug"></div>`
  },
  'ra-top': {
    snap: `<p>Gooi een bal recht omhoog. Op het hoogste punt gaat hij niet meer omhoog en nog niet omlaag. Heel even is zijn snelheid nul.</p>
<p>In een grafiek is het net zo. Vóór de top stijgt de lijn. Na de top daalt hij. Precies op de top doet hij geen van beide. De raaklijn ligt daar plat.</p>
<p>Een platte lijn heeft steilheid nul. De afgeleide is daar dus nul.</p>
<p>Voor een trilling betekent dat:</p>
<div class="tabelvak"><table><thead><tr><th>plek</th><th>grafiek</th><th>v is</th></tr></thead><tbody>
<tr><td>uiterste stand</td><td>top of dal</td><td>nul</td></tr>
<tr><td>evenwichts­stand</td><td>steilste stuk</td><td>het grootst</td></tr></tbody></table></div>
<p>Kijk in het beeld: waar de bovenste grafiek een top heeft, gaat de groene grafiek door nul.</p>
<div data-uh-anim="nw-top"></div>`,
    meer: `<p>Je kunt dit ook omkeren. Wil je weten wanneer iets zijn grootste of kleinste waarde bereikt, stel dan de afgeleide gelijk aan nul.</p>
<p>Een voorbeeld. De hoogte van een steen is h(t) = 20·t − 4,9·t².</p>
<ol><li>De afgeleide is de snelheid: v(t) = 20 − 9,8·t.</li>
<li>Op het hoogste punt is v = 0. Dus 20 − 9,8·t = 0.</li>
<li>Daaruit volgt t = 2,0 s.</li>
<li>Vul dat in bij h: h = 20 × 2,0 − 4,9 × 2,0² ≈ 20 m.</li></ol>
<p>Deze methode werkt voor elke formule. Ontwerpers gebruiken haar om het zuinigste, het sterkste of het goedkoopste ontwerp te vinden.</p>
<p>Let op: afgeleide nul kan ook een dal zijn. Kijk altijd even naar de grafiek.</p>
<div data-uh-anim="nw-steen"></div>`
  },
  'ra-optrekken': {
    snap: `<p>De regel voor een kwadraat is: de afgeleide van t² is 2·t. Een getal dat ervoor staat, blijft staan.</p>
<p class="uh-som">x(t) = 0,75·t² → v(t) = 0,75 × 2·t = 1,5·t</p>
<p>Kijk wat dat betekent met een paar waarden.</p>
<div class="tabelvak"><table><thead><tr><th>t (s)</th><th>x (m)</th><th>v (m/s)</th></tr></thead><tbody>
<tr><td>1</td><td>0,75</td><td>1,5</td></tr>
<tr><td>2</td><td>3,0</td><td>3,0</td></tr>
<tr><td>4</td><td>12</td><td>6,0</td></tr></tbody></table></div>
<p>De plaats groeit steeds sneller: dat is de kromme. De snelheid groeit gelijkmatig: dat is een rechte lijn.</p>
<p>Zo hangen de twee grafieken samen. Waar de bovenste steiler wordt, ligt de onderste hoger.</p>
<div data-uh-anim="nw-optrek"></div>`,
    meer: `<p>Neem nog een keer de afgeleide, nu van de snelheid.</p>
<p class="uh-som">v(t) = 1,5·t → a(t) = 1,5 m/s²</p>
<p>De versnelling is constant. Dat hoort bij een eenparig versnelde beweging.</p>
<p>Vergelijk het met de formule die je al kende: x = ½·a·t². Hier staat x = 0,75·t². Dus ½·a = 0,75 en a = 1,5 m/s². Het klopt.</p>
<p>Er is dus een keten van drie grootheden. Elke volgende is de steilheid van de vorige.</p>
<div class="tabelvak"><table><thead><tr><th>grootheid</th><th>formule hier</th><th>vorm van de grafiek</th></tr></thead><tbody>
<tr><td>plaats</td><td>0,75·t²</td><td>parabool</td></tr>
<tr><td>snelheid</td><td>1,5·t</td><td>schuine rechte lijn</td></tr>
<tr><td>versnelling</td><td>1,5</td><td>horizontale lijn</td></tr></tbody></table></div>
<div data-uh-anim="nw-keten"></div>`
  },

  /* ---------- Behoudswetten ---------- */
  'bh-uitkomsten': {
    snap: `<p>Het beeld is een soort landkaart van alle mogelijke aflopen. Op de ene as staat de snelheid van bal 1 na de botsing. Op de andere as die van bal 2.</p>
<p>Elk punt is één afloop.</p>
<div class="tabelvak"><table><thead><tr><th>(v₁&nbsp;;&nbsp;v₂)</th><th>betekenis</th></tr></thead><tbody>
<tr><td>(1&nbsp;;&nbsp;2)</td><td>beide ballen rollen vooruit</td></tr>
<tr><td>(−2&nbsp;;&nbsp;5)</td><td>bal 1 kaatst terug, bal 2 schiet weg</td></tr>
<tr><td>(10&nbsp;;&nbsp;10)</td><td>beide ballen gaan veel harder dan de eerste bal ging</td></tr></tbody></table></div>
<p>Dat laatste gebeurt nooit. Maar zonder natuurwetten kun je niet zeggen waarom niet.</p>
<p>Een behoudswet werkt als een hek op de kaart. Ze zegt: alleen de punten op deze lijn mogen. Elke extra wet haalt weer mogelijkheden weg.</p>
<div data-uh-anim="nw-kaart"></div>`
  },
  'bh-energie': {
    snap: `<p>Waarom komt er een cirkel uit? Werk de formule om.</p>
<ol><li>Begin met ½·m·v₁² + ½·m·v₂² = ½·m·v₀².</li>
<li>De massa’s zijn gelijk. In elke term staat ½·m. Deel alles daardoor.</li>
<li>Er blijft over: v₁² + v₂² = v₀².</li>
<li>Met v₀ = 3 m/s: v₁² + v₂² = 9.</li></ol>
<p>Uit de wiskunde ken je x² + y² = r². Dat is een cirkel met straal r. Hier is de straal 3.</p>
<p>Punten op de cirkel zijn bijvoorbeeld (3 ; 0), (0 ; 3) en (2,1 ; 2,1). Controleer de laatste: 2,1² + 2,1² ≈ 9.</p>
<p>De energie alleen laat dus nog oneindig veel aflopen toe. Er is nog een wet nodig.</p>
<div data-uh-anim="nw-cirkel"></div>`,
    meer: `<p>De cirkel hoort bij een botsing waarbij geen bewegingsenergie verloren gaat. Zo’n botsing heet <b>elastisch</b>. Biljartballen komen daar dicht bij.</p>
<p>Bij de meeste botsingen gaat er wel bewegingsenergie verloren. Ze wordt warmte, geluid of vervorming. Na de botsing is er dan minder bewegingsenergie dan ervoor.</p>
<p class="uh-som">v₁² + v₂² &lt; v₀²</p>
<p>Zo’n afloop ligt <b>binnen</b> de cirkel.</p>
<ul><li>Op de cirkel: elastisch.</li>
<li>Binnen de cirkel: niet elastisch.</li>
<li>Buiten de cirkel: onmogelijk, tenzij er energie bij komt, bijvoorbeeld door een explosie.</li></ul>
<p>De cirkel is dus een grens. De wet van behoud van energie zegt niet precies wat er gebeurt. Ze zegt wat er hoogstens kan.</p>
<div data-uh-anim="nw-binnen"></div>`
  },
  'bh-impuls': {
    snap: `<p>Er zijn nu twee eisen. De afloop moet op de cirkel liggen én op de lijn. Dat lukt alleen in de snijpunten. Je kunt ze uitrekenen.</p>
<ol><li>Uit de lijn volgt: v₂ = 3 − v₁.</li>
<li>Vul dat in de cirkel in: v₁² + (3 − v₁)² = 9.</li>
<li>Werk de haakjes uit: 2·v₁² − 6·v₁ + 9 = 9.</li>
<li>Dus 2·v₁² − 6·v₁ = 0, ofwel v₁·(v₁ − 3) = 0.</li>
<li>De oplossingen zijn v₁ = 3 en v₁ = 0.</li></ol>
<p>Bij v₁ = 3 hoort v₂ = 0. Bal 1 rolt dan gewoon door en bal 2 blijft liggen. Dat kan alleen als ze elkaar missen.</p>
<p>Bij een echte botsing blijft er dus één afloop over.</p>
<div data-uh-anim="nw-snijpunt"></div>`,
    meer: `<p>Met gelijke massa’s is de uitkomst mooi eenvoudig. Wat verandert er als de ballen niet even zwaar zijn?</p>
<ul><li>In de energievergelijking valt de massa niet meer weg. De cirkel wordt een <b>ellips</b>.</li>
<li>In de impulsvergelijking tellen de snelheden niet meer even zwaar. De lijn gaat <b>schuiner of vlakker</b> lopen.</li></ul>
<p>Er zijn nog steeds twee snijpunten: “geen botsing” en de echte afloop. Die echte afloop ligt nu op een andere plek.</p>
<div class="tabelvak"><table><thead><tr><th>bal 1 is</th><th>na de botsing</th></tr></thead><tbody>
<tr><td>zwaarder dan bal 2</td><td>beide ballen gaan vooruit</td></tr>
<tr><td>lichter dan bal 2</td><td>bal 1 kaatst terug</td></tr></tbody></table></div>
<p>Bij Vrij proberen kun je de massa van bal 2 veranderen en zien hoe de figuur meebeweegt.</p>
<div data-uh-anim="nw-ellips"></div>`,
    voorkennis: [{ naar: '../impuls-botsingen/index.html', tekst: 'Impuls en botsingen', waarom: 'Daar oefen je met impuls en met botsingen tussen voorwerpen van verschillende massa.' }]
  },
  'bh-systeem': {
    snap: `<p>Vergelijk energie met geld op bankrekeningen. Geld verdwijnt niet. Het gaat van de ene rekening naar de andere.</p>
<p>Kijk je alleen naar je betaalrekening, dan lijkt er geld weg te zijn na een overboeking naar je spaarrekening. Tel je beide rekeningen op, dan klopt het weer.</p>
<p>Een <b>systeem</b> is de lijst van alles wat je meetelt.</p>
<div class="tabelvak"><table><thead><tr><th>je telt mee</th><th>het totaal</th></tr></thead><tbody>
<tr><td>alleen E<sub>k</sub></td><td>daalt op weg omhoog</td></tr>
<tr><td>E<sub>k</sub> en E<sub>z</sub></td><td>daalt een klein beetje</td></tr>
<tr><td>E<sub>k</sub>, E<sub>z</sub> en warmte</td><td>blijft gelijk</td></tr></tbody></table></div>
<p>Lijkt er energie te verdwijnen, dan heb je een rekening vergeten. Zoek waar de energie naartoe is gegaan en tel die mee.</p>
<div data-uh-anim="nw-rekening"></div>`,
    meer: `<p>Een systeem is <b>gesloten</b> als er niets over de grens gaat. Voor energie betekent dat: geen arbeid en geen warmte van of naar buiten.</p>
<p>Voor impuls gelden andere grenzen dan voor energie. Impuls blijft behouden als er geen kracht van buiten op het systeem werkt.</p>
<p>Neem de bal die je omhoog gooit. Zijn impuls verandert de hele tijd: eerst omhoog, dan nul, dan omlaag. De zwaartekracht is hier een kracht van buiten.</p>
<p>Maak het systeem groter: de bal én de aarde. Nu is de zwaartekracht een kracht binnen het systeem. De bal trekt even hard aan de aarde als de aarde aan de bal. De totale impuls blijft gelijk.</p>
<p>De aarde beweegt dus een heel klein beetje mee. Ze is alleen zo zwaar dat je daar niets van merkt.</p>
<div data-uh-anim="nw-aarde"></div>`
  },
  'bh-kring': {
    snap: `<p>Vergelijk een stroomkring met waterleidingen.</p>
<p><b>Bij een knooppunt</b> splitst een buis in twee buizen. Wat er per seconde in stroomt, stroomt er ook uit. Er blijft geen water achter in de splitsing. Voor lading geldt hetzelfde.</p>
<p class="uh-som">I₁ = 0,50 A en I₂ = 0,30 A, dus I₃ = 0,20 A</p>
<p><b>In een kring</b> krijgt elke coulomb lading in de bron een hoeveelheid energie mee. Dat is de bronspanning. Onderweg geeft de lading die energie af in de weerstanden. Terug bij de bron is alles op.</p>
<p class="uh-som">bron 12 V, over R₁ staat 7,5 V, dus over het parallelle deel 4,5 V</p>
<p>Er kan niet meer worden afgegeven dan er is meegegeven, en ook niet minder.</p>
<div data-uh-anim="nw-water"></div>`,
    meer: `<p>Deze twee regels heten de wetten van Kirchhoff. Hij schreef ze op in 1845, als student van 21.</p>
<p>Ze verklaren ook iets wat je al wist: over twee weerstanden die parallel staan, staat dezelfde spanning.</p>
<p>Een lading kan door de ene tak of door de andere. Beide routes beginnen in hetzelfde punt en eindigen in hetzelfde punt. Energie hangt niet af van de route die je neemt. Een lading geeft op beide routes dus evenveel energie af. De spanning is gelijk.</p>
<p>De stroom verdeelt zich wel ongelijk. Door de kleinste weerstand gaat de meeste stroom.</p>
<p>Met deze twee wetten kun je elke schakeling doorrekenen, hoe ingewikkeld ook. Programma’s die chips ontwerpen, doen dat voor miljoenen onderdelen tegelijk.</p>
<div data-uh-anim="nw-routes"></div>`
  },

  /* ---------- Computermodellen ---------- */
  'cm-stapjes': {
    snap: `<p>Het teken <b>:=</b> lees je als “wordt”. De regel x := x + v·dt betekent: de nieuwe x wordt de oude x plus v·dt.</p>
<p>Reken zelf drie stappen. Neem v = 4 m/s en dt = 0,5 s. De plaats begint bij 0.</p>
<div class="tabelvak"><table><thead><tr><th>stap</th><th>t (s)</th><th>x (m)</th></tr></thead><tbody>
<tr><td>begin</td><td>0</td><td>0</td></tr>
<tr><td>1</td><td>0,5</td><td>0 + 4 × 0,5 = 2,0</td></tr>
<tr><td>2</td><td>1,0</td><td>2,0 + 2,0 = 4,0</td></tr>
<tr><td>3</td><td>1,5</td><td>4,0 + 2,0 = 6,0</td></tr></tbody></table></div>
<p>Elke stap komt er hetzelfde bij. De punten liggen dus op een rechte lijn.</p>
<p>Een computer doet precies dit, duizenden keren achter elkaar. Hij kent geen formule voor het antwoord. Hij telt alleen steeds een stapje op.</p>
<div data-uh-anim="nw-stapjes"></div>`,
    meer: `<p>Een model heeft altijd dezelfde opbouw.</p>
<ul><li><b>Startwaarden:</b> hoe begint het? Bijvoorbeeld x = 0 en v = 4.</li>
<li><b>Modelregels:</b> wat verandert er in één stap? Die regels herhaalt de computer.</li></ul>
<p>Bij de regels hoort ook de tijd zelf: t := t + dt. Zonder die regel weet het model niet hoe laat het is.</p>
<p>De volgorde van de regels doet ertoe. De computer voert ze van boven naar beneden uit. Een regel gebruikt de waarden die er op dat moment staan.</p>
<p>Een model is een benadering. Het doet alsof de snelheid tijdens een stap niet verandert. Bij een eenparige beweging klopt dat precies. Bij andere bewegingen klopt het beter naarmate de stap kleiner is. Dat kost wel meer rekenwerk.</p>
<div data-uh-anim="nw-lus"></div>`
  },
  'cm-verval': {
    snap: `<p>Het verschil met de vorige stap: de verandering per stap is niet meer steeds even groot. Ze hangt af van hoeveel er nog is.</p>
<p>Een voorbeeld. Er zijn 1000 kernen. In elke stap vervalt 10 procent van wat er dan nog is.</p>
<div class="tabelvak"><table><thead><tr><th>stap</th><th>vervallen in deze stap</th><th>over</th></tr></thead><tbody>
<tr><td>begin</td><td></td><td>1000</td></tr>
<tr><td>1</td><td>100</td><td>900</td></tr>
<tr><td>2</td><td>90</td><td>810</td></tr>
<tr><td>3</td><td>81</td><td>729</td></tr></tbody></table></div>
<p>Er vervallen er per stap steeds minder, want er zijn er steeds minder over. De grafiek daalt eerst snel en dan steeds langzamer.</p>
<p>Wat gelijk blijft, is de <b>factor</b>: na elke stap is er 0,9 keer zo veel als ervoor. Dat is het kenmerk van een exponentieel verband.</p>
<div data-uh-anim="nw-tien"></div>`,
    meer: `<p>Het model geeft een gladde kromme. Een echte meting met een geigerteller doet dat niet. Die tikt onregelmatig.</p>
<p>Dat komt doordat verval toeval is. Voor elke kern is er in elke seconde een vaste kans dat hij vervalt. Wanneer het precies gebeurt, ligt niet vast.</p>
<ul><li>Bij heel veel kernen middelt het toeval uit. De meting volgt de kromme van het model bijna precies.</li>
<li>Bij weinig kernen zie je het toeval goed. De meetpunten springen om de kromme heen.</li></ul>
<p>Je kunt het toeval in een model bouwen. Je laat de computer dan in elke stap voor elke kern een willekeurig getal trekken. Is het getal klein genoeg, dan vervalt de kern. Draai je zo’n model twee keer, dan krijg je twee verschillende uitkomsten.</p>
<div data-uh-anim="nw-toeval"></div>`,
    voorkennis: [{ naar: '../radioactief-verval/index.html', tekst: 'Radioactief verval', waarom: 'Daar zie je wat er bij verval in een kern gebeurt en wat een halveringstijd is.' }]
  },
  'cm-krachten': {
    snap: `<p>Bij een kracht verandert de snelheid ook. Er zijn dus meer regels per stap. De volgorde is steeds dezelfde keten.</p>
<ol><li><b>Kracht:</b> hoe groot is F op dit moment?</li>
<li><b>Versnelling:</b> a := F/m.</li>
<li><b>Snelheid:</b> v := v + a·dt.</li>
<li><b>Plaats:</b> u := u + v·dt.</li></ol>
<p>Daarna begint het opnieuw, met de nieuwe plaats.</p>
<p>Bij een veer hangt de kracht af van de plaats: F = −C·u. Het minteken betekent: de kracht wijst terug naar het midden.</p>
<ul><li>Is het blokje rechts van het midden, dan duwt de veer naar links.</li>
<li>Is het links van het midden, dan duwt de veer naar rechts.</li></ul>
<p>Het blokje wordt dus steeds teruggestuurd. Het schiet door het midden heen en wordt weer teruggestuurd.</p>
<div data-uh-anim="nw-veer"></div>`,
    meer: `<p>De versnelling is de afgeleide van de snelheid. De snelheid is de afgeleide van de plaats. De versnelling is dus de <b>tweede afgeleide</b> van de plaats.</p>
<p>Het model zegt: a = −(C/m)·u. In woorden: de tweede afgeleide van u is u zelf, keer een negatief getal.</p>
<p>Welke functie doet dat? De sinus.</p>
<ul><li>De afgeleide van sin is cos.</li>
<li>De afgeleide van cos is −sin.</li></ul>
<p>Twee keer de afgeleide nemen van sin geeft −sin. Dat is precies wat het model vraagt.</p>
<p>Het bijzondere is dat je de sinus nergens in het model hebt gezet. Er staan alleen vier regels met optellen en vermenigvuldigen. De sinus komt er vanzelf uit.</p>
<div data-uh-anim="nw-sinus"></div>`,
    voorkennis: [{ stap: 'ra-afgeleide', tekst: 'Stap: De afgeleide', waarom: 'Daar zie je de afgeleide van een sinus.' }]
  },
  'cm-teken-als': {
    snap: `<p>In deze stap staan twee nieuwe dingen.</p>
<p><b>Teken(v)</b> geeft alleen het plus- of minteken van v.</p>
<div class="tabelvak"><table><thead><tr><th>de bal gaat</th><th>Teken(v)</th><th>de weerstand wijst</th></tr></thead><tbody>
<tr><td>omhoog (v positief)</td><td>+1</td><td>omlaag</td></tr>
<tr><td>omlaag (v negatief)</td><td>−1</td><td>omhoog</td></tr></tbody></table></div>
<p>Waarom is dat nodig? In de formule staat v². Een kwadraat is altijd positief. Zonder Teken zou de weerstand altijd dezelfde kant op wijzen, ook als de bal omkeert.</p>
<p><b>Als … Dan</b> is een voorwaarde. Het model rekent in stapjes. De hoogte gaat bijvoorbeeld van 0,03 m naar −0,02 m. De waarde 0 slaat het over. Een voorwaarde “h = 0” wordt dan nooit waar, en het model stopt nooit.</p>
<div data-uh-anim="nw-teken"></div>`,
    meer: `<p>De functie Teken bestaat niet in elk programma. Er zijn andere manieren om hetzelfde te bereiken.</p>
<p><b>Met de absolute waarde.</b> Schrijf v² als v·|v|. Het deel |v| is altijd positief. Het deel v heeft het goede teken.</p>
<p class="uh-som">F<sub>w</sub> := −k·v·|v|</p>
<p><b>Met een voorwaarde.</b> Als v &gt; 0, dan is de weerstand −k·v². Anders is hij +k·v². In Excel doe je dat met de functie ALS.</p>
<p>Alle drie geven dezelfde uitkomst.</p>
<p>Bij langzame bewegingen in een vloeistof is de weerstand evenredig met v, niet met v². Dan heb je geen truc nodig. De formule −k·v heeft vanzelf het goede teken, want v zelf wisselt van teken.</p>`
  },
  'cm-twee-dim': {
    snap: `<p>De versnelling wijst van de planeet naar de zon. Het model rekent apart in de x-richting en in de y-richting. Je moet de versnelling dus in twee stukken verdelen.</p>
<p>Dat gaat met gelijkvormige driehoeken. De driehoek van de afstanden (x, y, r) heeft dezelfde vorm als de driehoek van de versnellingen.</p>
<p>Een voorbeeld. De planeet staat op x = 3 en y = 4. De zon staat in de oorsprong.</p>
<ol><li>De afstand is r = √(3² + 4²) = 5.</li>
<li>Stel dat de versnelling a = 10 is.</li>
<li>a<sub>x</sub> = −(3/5) × 10 = −6.</li>
<li>a<sub>y</sub> = −(4/5) × 10 = −8.</li></ol>
<p>De mintekens betekenen: terug naar de zon. Controleer: √(6² + 8²) = 10.</p>
<p>Daarna reken je in elke richting gewoon verder met v en de plaats.</p>
<div data-uh-anim="nw-driehoek"></div>`,
    meer: `<p>Het model kent alleen de kracht. Toch komen de drie wetten van Kepler er vanzelf uit.</p>
<ul><li>De baan is een ellips met de zon in een brandpunt.</li>
<li>Dicht bij de zon gaat de planeet sneller, ver weg langzamer.</li>
<li>Een grotere baan geeft een langere omlooptijd, met de verhouding r³/T².</li></ul>
<p>Kepler vond deze wetten rond 1610 door jarenlang in meetgegevens te zoeken. Waarom ze golden, wist hij niet. Newton liet zeventig jaar later zien dat ze alle drie uit één krachtwet volgen.</p>
<p>Met een model doe je in een paar seconden wat Newton met de hand moest bewijzen. En je kunt verder gaan: voeg een tweede planeet toe en kijk hoe de banen elkaar verstoren. Daar bestaat geen formule meer voor.</p>
<div data-uh-anim="nw-kepler"></div>`,
    voorkennis: [{ naar: '../gravitatielab/index.html', tekst: 'Gravitatie', waarom: 'Daar zie je de gravitatiekracht en de wetten van Kepler.' }]
  },
  'cm-anders': {
    snap: `<p>In een model kun je iets doen wat in het echt niet kan: een natuurwet een klein beetje veranderen.</p>
<p>Hier is alleen de macht in de krachtwet veranderd, van −2 naar −1,96. Dat lijkt bijna niets. Kijk in het beeld wat er gebeurt.</p>
<ul><li>Bij −2 komt de planeet na één rondje precies op zijn beginpunt terug. De baan sluit.</li>
<li>Bij −1,96 komt hij er net naast uit. Elk rondje ligt een stukje gedraaid. Na veel rondjes zie je een soort bloem.</li></ul>
<p>Zo test je een natuurwet. De echte planeten draaien al miljoenen jaren in bijna dezelfde ellips. De macht in de echte gravitatiewet moet dus heel dicht bij −2 liggen.</p>
<div data-uh-anim="nw-bloem"></div>`,
    meer: `<p>De baan van Mercurius draait in het echt wel een beetje. De ellips schuift elke eeuw een klein stukje op.</p>
<p>Het grootste deel daarvan komt door de andere planeten. Zij trekken ook aan Mercurius. Dat is met de wet van Newton precies uit te rekenen.</p>
<p>Maar er bleef een klein stukje over dat niet te verklaren was: 43 boogseconden per eeuw. Dat is ongeveer een honderdste graad.</p>
<p>Sommigen dachten aan een onbekende planeet dicht bij de zon. Anderen stelden voor om de macht −2 een heel klein beetje te veranderen, precies zoals in dit model.</p>
<p>Het bleek geen van beide. In 1915 liet Einstein zien dat zijn algemene relativiteitstheorie de 43 boogseconden precies oplevert. Dicht bij de zon is de wet van Newton net niet goed genoeg.</p>
<div data-uh-anim="nw-mercurius"></div>`
  },

  /* ---------- Modellen en hun grenzen ---------- */
  'mg-cyclus': {
    snap: `<p>De stappen worden duidelijker met een voorbeeld. De vraag: hoe lang duurt het voordat een kop thee is afgekoeld tot drinktemperatuur?</p>
<ol><li><b>Probleem.</b> De thee is te heet. Wanneer kan ik hem drinken?</li>
<li><b>Begrijpen.</b> Wat speelt mee? De temperatuur van de thee en van de kamer, de kop, de lucht.</li>
<li><b>Vereenvoudigen.</b> Ik neem aan: de thee verliest warmte in een tempo dat evenredig is met het temperatuurverschil met de kamer.</li>
<li><b>Vergelijkingen.</b> dT := −k·(T − T<sub>kamer</sub>)·dt.</li>
<li><b>Oplossen.</b> Het model doorrekenen.</li>
<li><b>Beoordelen.</b> Klopt de uitkomst met een meting met een thermometer?</li>
<li><b>Nieuwe vraag.</b> Wat verandert er als ik melk toevoeg?</li></ol>
<p>Klopt de uitkomst bij stap 6 niet, dan ga je terug naar stap 3 en kies je betere aannamen.</p>
<div data-uh-anim="nw-thee"></div>`
  },
  'mg-aannamen': {
    snap: `<p>Waar komt de formule voor d vandaan? Elke aanname levert een stap op.</p>
<ol><li><b>Constante snelheid.</b> Dan is de totale kracht nul. De luchtweerstand is even groot als de zwaartekracht.</li>
<li><b>De zwaartekracht.</b> F<sub>z</sub> = m·g. De massa is dichtheid keer volume. Het volume van een plat blad is oppervlak keer dikte: m = ρ<sub>blad</sub>·A·d.</li>
<li><b>De luchtweerstand.</b> F<sub>w</sub> = ½·C<sub>w</sub>·ρ<sub>lucht</sub>·A·v². De aanname “horizontaal” zegt dat A het hele oppervlak van het blad is.</li>
<li><b>Gelijkstellen.</b> ρ<sub>blad</sub>·A·d·g = ½·C<sub>w</sub>·ρ<sub>lucht</sub>·A·v².</li>
<li>Links en rechts staat A. Die valt weg. Maak d vrij.</li></ol>
<p>Haal je één aanname weg, dan vervalt een stap. Dwarrelt het blad, dan kloppen stap 1 en stap 3 niet meer.</p>
<div data-uh-anim="nw-blad"></div>`,
    meer: `<p>Een goed model doet voorspellingen die je kunt controleren. Dit model doet er twee.</p>
<p><b>De grootte van het blad doet er niet toe.</b> Het oppervlak A viel weg uit de vergelijking. Een groot en een klein blad van dezelfde dikte vallen even snel.</p>
<p><b>Een dikker blad valt sneller.</b> Uit de formule volgt dat v groeit met de wortel van d. Vier keer zo dik geeft twee keer zo snel.</p>
<p>Je kunt dat thuis testen met papier. Laat een vel vlak vallen. Leg daarna vier vellen op elkaar en doe het opnieuw.</p>
<p>Je zult merken dat het vel gaat schommelen en wegglijdt. Dan zit je buiten het geldigheidsgebied. Het model is daar niet fout. Het is daar gewoon niet voor gemaakt.</p>
<div data-uh-anim="nw-vellen"></div>`
  },
  'mg-zonnecel': {
    snap: `<p>Een zonnecel moet twee dingen goed doen. Die twee eisen werken tegen elkaar in.</p>
<div class="tabelvak"><table><thead><tr><th>gap</th><th>voordeel</th><th>nadeel</th></tr></thead><tbody>
<tr><td>klein</td><td>bijna alle fotonen hebben genoeg energie: veel elektronen</td><td>elk elektron levert weinig energie</td></tr>
<tr><td>groot</td><td>elk elektron levert veel energie</td><td>weinig fotonen hebben genoeg energie</td></tr></tbody></table></div>
<p>De energie per elektron bepaalt de spanning. Het aantal elektronen per seconde bepaalt de stroom.</p>
<p>Het vermogen is spanning keer stroom. Is één van de twee bijna nul, dan is het product ook bijna nul. Het grootste vermogen ligt dus ergens in het midden.</p>
<p>Bij Vrij proberen kun je met de gap schuiven en zien waar de top ligt.</p>
<div data-uh-anim="nw-gap"></div>`,
    meer: `<p>Dit model is een goed voorbeeld van hoe natuurkunde werkt. Het gebruikt twee ideeën uit verschillende hoeken.</p>
<ul><li>Uit de vastestoffysica: elektronen in een vaste stof zitten in banden, met een gap ertussen.</li>
<li>Uit de quantumfysica: licht komt in fotonen met energie h·f.</li></ul>
<p>Geen van beide is voor zonnecellen bedacht. Samen voorspellen ze dat er een beste gap bestaat.</p>
<p>Het model is grof. Het kijkt niet naar spiegeling, naar warmte in de cel of naar elektronen die terugvallen. Toch wijst het de goede richting aan. Een preciezer model geeft een beste gap tussen ongeveer 1,1 en 1,4 eV. Silicium zit daar met 1,1 eV dicht bij. Dat is één reden dat bijna alle zonnepanelen van silicium zijn.</p>
<div data-uh-anim="nw-twee-ideeen"></div>`,
    voorkennis: [{ naar: '../energiebanden/index.html', tekst: 'Energiebanden en halfgeleiders', waarom: 'Daar zie je wat een gap is en wat er met een foton in een zonnecel gebeurt.' }]
  },
  'mg-atoommodellen': {
    snap: `<p>Het model van Rutherford had een groot probleem. Volgens de natuurkunde van die tijd kon het niet bestaan.</p>
<ol><li>Een elektron dat om de kern draait, verandert steeds van richting.</li>
<li>Een lading die van richting verandert, zendt straling uit.</li>
<li>Het elektron verliest daardoor energie.</li>
<li>Het komt steeds dichter bij de kern en stort erin, binnen een fractie van een seconde.</li></ol>
<p>Atomen storten niet in. Het model miste dus iets.</p>
<p>Bohr voegde een regel toe. Het elektron kan alleen op bepaalde banen zitten, met vaste energieën. Op zo’n baan zendt het geen straling uit. Alleen bij een sprong van de ene baan naar de andere komt er licht vrij, met precies het verschil in energie.</p>
<p>Daarmee waren twee dingen verklaard: atomen zijn stabiel, en gassen zenden alleen bepaalde kleuren uit.</p>
<div data-uh-anim="nw-instorten"></div>`,
    meer: `<p>Het model van Bohr was een tussenstap. Bohr wist dat zelf.</p>
<p>Hij nam de banen uit de oude natuurkunde. Daar plakte hij een nieuwe regel op die er niet bij paste: alleen sommige banen mogen. Waarom, kon hij niet zeggen. Het werkte, en dat was voorlopig genoeg.</p>
<p>Tien jaar later kwam de reden. De Broglie stelde voor dat een elektron ook een golf is. Op een baan rond de kern past zo’n golf alleen als hij na één rondje op zichzelf aansluit. Dat lukt bij een beperkt aantal banen.</p>
<p>Zo gaat het vaak. Eerst komt een regel die werkt, zonder verklaring. Later komt een dieper model waaruit die regel volgt. De regel van Bohr was niet fout. Hij was een aanwijzing voor wat nog moest komen.</p>
<div data-uh-anim="nw-golfbaan"></div>`,
    voorkennis: [{ naar: '../spectrumlab/index.html', tekst: 'Spectrum van waterstof', waarom: 'Daar zie je de energieniveaus van Bohr en het licht dat bij een sprong hoort.' }]
  },
  'mg-beste-model': {
    snap: `<p>Vergelijk modellen met kaarten.</p>
<ul><li>Een plattegrond van je stad is plat. De aarde is rond. Toch is de plattegrond niet fout. Voor een fietstocht door de stad is hij precies goed.</li>
<li>Voor een vlucht naar Australië heb je er niets aan. Dan heb je een wereldbol nodig.</li></ul>
<p>Het <b>geldigheidsgebied</b> is het gebied waarin een model goed voorspelt. De plattegrond is geldig binnen de stad.</p>
<p>Zo is het ook met atoommodellen. Wil je de druk van een gas uitrekenen, dan zijn bolletjes genoeg. Wil je de lijnen van waterstof, dan is het model van Bohr genoeg. Voor een chemische binding heb je het golfmodel nodig.</p>
<p>Kies het eenvoudigste model dat jouw vraag kan beantwoorden.</p>
<div data-uh-anim="nw-plattegrond"></div>`,
    meer: `<p>Een nieuw model mag het oude niet tegenspreken op de plek waar het oude goed werkte. Daar moet het dezelfde uitkomst geven.</p>
<ul><li>De relativiteitstheorie geeft bij lage snelheden dezelfde uitkomsten als de mechanica van Newton.</li>
<li>De quantummechanica geeft voor grote voorwerpen dezelfde uitkomsten als de gewone mechanica.</li></ul>
<p>Zo passen de modellen in elkaar, zoals de plattegrond van een stad op de wereldbol past.</p>
<p>Ook het model van Schrödinger is niet het eind. Het houdt geen rekening met de relativiteitstheorie. Voor zware atomen, waar de binnenste elektronen heel snel gaan, wijkt het af. Daar is weer een uitgebreider model voor.</p>
<p>Niemand verwacht dat er ooit een laatste model komt. Elk model is het beste dat we nu hebben, binnen zijn gebied.</p>
<div data-uh-anim="nw-past"></div>`
  },
  'mg-veel-deeltjes': {
    snap: `<p>Waar komt N·(N − 1) vandaan? Tel het voor één ster en dan voor allemaal.</p>
<ol><li>Eén ster voelt de kracht van alle andere. Dat zijn er N − 1.</li>
<li>Er zijn N sterren. Voor elk moet je dat doen.</li>
<li>Samen: N × (N − 1) krachten.</li></ol>
<div class="tabelvak"><table><thead><tr><th>aantal sterren</th><th>krachten per stap</th></tr></thead><tbody>
<tr><td>3</td><td>3 × 2 = 6</td></tr>
<tr><td>10</td><td>10 × 9 = 90</td></tr>
<tr><td>100</td><td>100 × 99 = 9900</td></tr></tbody></table></div>
<p>Bij grote aantallen is N − 1 bijna hetzelfde als N. Het aantal krachten groeit dan met N². Dat is weer een schaalwet, nu voor rekenwerk.</p>
<p>Een melkwegstelsel heeft honderden miljarden sterren. Zo rechtstreeks rekenen kan dan niet meer.</p>
<div data-uh-anim="nw-krachten"></div>`,
    meer: `<p>Hoe rekenen sterrenkundigen dan toch aan melkwegstelsels? Met slimme vereenvoudigingen.</p>
<p><b>Halveren.</b> De kracht van ster A op ster B is even groot als die van B op A. Je hoeft elk paar maar één keer uit te rekenen. Dat scheelt de helft.</p>
<p><b>Groeperen.</b> Een groep sterren die ver weg staat, trekt bijna net zo als één zware ster in het midden van die groep. Je vervangt de hele groep door één punt. Alleen sterren dichtbij reken je apart uit.</p>
<p>Met groeperen groeit het rekenwerk niet meer met N², maar ongeveer met N. Daardoor kunnen computers nu de vorming van melkwegstelsels narekenen met miljarden deeltjes.</p>
<p>De prijs is een kleine fout. Ook hier kies je een model dat goed genoeg is voor de vraag.</p>
<div data-uh-anim="nw-groep"></div>`
  },

  vervolg: [
    { naar: '../gravitatielab/index.html', tekst: 'Gravitatie', waarom: 'Daar gebruik je de kwadratenwet en computermodellen voor banen van planeten en satellieten.' },
    { naar: '../impuls-botsingen/index.html', tekst: 'Impuls en botsingen', waarom: 'Daar werk je behoud van impuls en energie verder uit.' },
    { naar: '../energiebanden/index.html', tekst: 'Energiebanden en halfgeleiders', waarom: 'Daar zie je het model achter de zonnecel in detail.' }
  ]
};

/* ---------- animatie: twee punten schuiven naar elkaar toe (bij De raaklijn) ----------
   Het rekenmodel en de tekening staan in raaklijn.js; de steilheden zijn vastgelegd in bronnen/tests/raaklijn.test.mjs. */
raaklijnAnimatie('raaklijn-twee-punten');
