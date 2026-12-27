/* Materialen — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit WALK in app.js. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js.
   De rekenvoorbeelden gebruiken verzonnen materialen, zodat ze geen oefenvraag verklappen. */
import '../../gedeeld/uitleghulp.js';
import { schuifAnimatie } from './laag-schuiven.js';
import { rekAnimatie } from './rekken.js';

/* Animaties (issue #2266). */
schuifAnimatie('laag-schuiven');
rekAnimatie('rekken');

export const HULP = {
  'soorten': {
    snap: `<p><b>Opbouw</b> betekent hier: uit welke deeltjes bestaat het materiaal, en hoe zitten die aan elkaar vast? Dat is voor elke soort anders.</p>
<div class="tabelvak"><table><thead><tr><th>Soort</th><th>Opbouw</th></tr></thead><tbody>
<tr><td>metaal</td><td>atoomresten met vrije elektronen ertussen (metaalbinding)</td></tr>
<tr><td>keramiek</td><td>ionen of atomen in één groot rooster (ionbinding of atoombinding)</td></tr>
<tr><td>kunststof</td><td>lange moleculen: atoombindingen in de keten, zwakke krachten tussen de ketens</td></tr></tbody></table></div>
<p>Een composiet is geen vierde soort binding. Het is een combinatie van twee materialen uit de rijen hierboven.</p>
<p>Zo lees je de materiaalkaart: naar rechts wordt een materiaal zwaarder (grotere dichtheid). Naar boven wordt het stijver: het buigt of rekt minder. Linksboven staat dus wat stijf én licht is.</p>`,
    meer: `<p>Een kaart zoals deze heet een Ashby-kaart, naar de Britse ingenieur Michael Ashby. Ontwerpers gebruiken ze om uit duizenden materialen snel een eerste keuze te maken.</p>
<p>Let op de assen. De stapjes zijn niet 1, 2, 3, maar 1, 10, 100. Dat heet een logaritmische schaal. Die is nodig omdat de verschillen enorm zijn: staal is ongeveer honderdduizend keer zo stijf als rubber. Op een gewone schaal zou alles behalve de stijfste materialen op de onderste lijn liggen.</p>
<p>Dat elke soort een eigen gebied heeft, is geen toeval. De stijfheid hangt af van hoe sterk de bindingen zijn. De dichtheid hangt af van hoe zwaar de atomen zijn en hoe dicht ze op elkaar zitten. Materialen met dezelfde soort binding komen daardoor bij elkaar in de buurt uit.</p>`,
    voorkennis: [{ naar: '../bindingen/', tekst: 'Bindingen en roosters', waarom: 'Daar herhaal je de metaalbinding, de ionbinding en de atoombinding.' }]
  },
  'metalen': {
    snap: `<p>Een metaalatoom laat zijn buitenste elektronen los. Wat overblijft is positief geladen: de <b>atoomrest</b>. De losgelaten elektronen zijn van geen enkel atoom meer. Ze bewegen vrij tussen alle atoomresten door.</p>
<p>Zie het als knikkers in stroop. De knikkers zijn de atoomresten, netjes gestapeld. De stroop is de wolk van elektronen. De negatieve stroop houdt de positieve knikkers bij elkaar. Dat is de metaalbinding.</p>
<p>Daaruit volgen de twee eigenschappen:</p>
<ul><li><b>Geleiden.</b> De elektronen kunnen door het hele metaal bewegen. Zet je er een spanning op, dan stromen ze één kant op.</li>
<li><b>Vervormen.</b> Duw je een laag knikkers een plek opzij, dan zit de stroop er nog steeds omheen. De lijm verhuist mee. Er breekt niets.</li></ul>`,
    meer: `<p>Zuivere metalen zijn vaak te zacht. Zuiver ijzer kun je buigen, zuiver goud kun je met je nagel krassen. De lagen schuiven te gemakkelijk.</p>
<p>De oplossing is een <b>legering</b>: een metaal met een beetje van een ander element erin. De vreemde atomen hebben een andere grootte. Ze zitten als hobbels tussen de lagen. De lagen kunnen niet meer soepel langs elkaar schuiven. Het materiaal wordt harder en sterker.</p>
<ul><li><b>Staal</b> is ijzer met een beetje koolstof.</li>
<li><b>Brons</b> is koper met tin.</li>
<li><b>Messing</b> is koper met zink.</li></ul>
<p>De metaalbinding blijft bestaan. Een legering geleidt dus nog steeds, al is het vaak iets minder goed: de hobbels hinderen ook de elektronen.</p>`,
    voorkennis: [{ naar: '../metalen/', tekst: 'Metalen', waarom: 'Daar staan de eigenschappen en het gebruik van metalen op een rij.' }]
  },
  'keramiek': {
    snap: `<p>Bij keramiek denk je misschien aan een koffiemok. In de materiaalkunde is het woord breder: elk hard, niet-metalen materiaal dat uit één groot rooster bestaat.</p>
<p>Er zijn geen losse moleculen. Het hele stuk is één bouwwerk waarin elk deeltje aan al zijn buren vastzit:</p>
<ul><li>in een <b>ionrooster</b> zijn het positieve en negatieve ionen die elkaar aantrekken;</li>
<li>in een <b>covalent netwerk</b> zijn het atomen die met atoombindingen aan elkaar zitten.</li></ul>
<p>Vergelijk met een metaal. Daar zijn de buitenste elektronen vrij. In keramiek zit elk elektron vast: bij een ion of in een binding. Er is niets dat kan stromen. Daarom geleidt keramiek niet.</p>
<p>Om het te smelten moet je al die sterke bindingen losmaken. Daarom is het smeltpunt zo hoog.</p>`,
    meer: `<p>Glas hoort bij keramiek, maar is een bijzonder geval. De atomen zitten met dezelfde sterke bindingen aan elkaar, maar <b>zonder regelmaat</b>. Er is geen net rooster. Zo'n stof heet amorf.</p>
<p>Dat merk je bij verwarmen. Een kristal smelt bij één temperatuur. Glas heeft geen smeltpunt: het wordt geleidelijk zachter. Daardoor kun je het blazen en buigen.</p>
<p>Technische keramiek kom je vaker tegen dan je denkt:</p>
<ul><li>een kroon op een tand: hard en slijtvast;</li>
<li>de isolator rond een bougie in een motor: bestand tegen hitte en hoge spanning;</li>
<li>remschijven van sportwagens: ze blijven werken als ze roodgloeiend zijn;</li>
<li>de tegels onder een ruimteveer.</li></ul>`,
    voorkennis: [{ naar: '../bindingen/', tekst: 'Bindingen en roosters', waarom: 'Daar staan het ionrooster en het atoomrooster uitgelegd.' }]
  },
  'bros': {
    snap: `<p>Leg het naast het metaal uit de vorige stap. In allebei probeer je een laag een plekje op te schuiven.</p>
<ul><li><b>Metaal.</b> Vóór het schuiven zitten de atoomresten in een wolk van elektronen. Na het schuiven is dat nog steeds zo. Het metaal buigt.</li>
<li><b>Ionrooster.</b> Vóór het schuiven staat plus naast min: ze trekken elkaar aan. Na het schuiven staat plus naast plus en min naast min: ze stoten elkaar af. Het kristal splijt.</li></ul>
<div data-uh-anim="laag-schuiven"></div>
<p>In een ionrooster wisselen plus en min elkaar af, als de velden van een dambord. Schuif één rij een veld op en overal staan gelijke kleuren tegen elkaar. De aantrekking wordt in één keer afstoting.</p>
<p><b>Bros</b> is niet hetzelfde als zwak. Keramiek is juist heel sterk. Bros betekent: het breekt zonder eerst te vervormen. Er is geen waarschuwing.</p>`,
    meer: `<p>In de praktijk breekt keramiek al bij een veel kleinere kracht dan je uit de sterkte van de bindingen zou verwachten. Dat komt door <b>scheurtjes</b>.</p>
<p>Elk stuk glas of keramiek heeft kleine krasjes in het oppervlak. Aan de punt van zo'n krasje komt alle kracht samen op een paar bindingen. Die breken. De scheur wordt langer, de punt blijft scherp, en de volgende bindingen breken. In een metaal zou de punt van de scheur vervormen en bot worden. In keramiek kan dat niet.</p>
<p>Een glassnijder gebruikt dit: hij maakt één kras, en het glas breekt daar netjes langs.</p>
<p>Duw je keramiek juist samen, dan worden scheurtjes dichtgedrukt. Daarom is keramiek sterk bij <b>druk</b> en zwak bij <b>trek</b>. Beton is daar het bekendste voorbeeld van.</p>`,
    voorkennis: [{ stap: 'metalen', tekst: 'Metalen', waarom: 'Daar staat waarom lagen in een metaal wel kunnen schuiven.' }]
  },
  'kunststoffen': {
    snap: `<p>Alle kunststoffen bestaan uit lange ketens. Het verschil zit in hoe de ketens aan elkaar vastzitten. Denk aan spaghetti.</p>
<div class="tabelvak"><table><thead><tr><th>Soort</th><th>Beeld</th><th>Warm</th></tr></thead><tbody>
<tr><td>thermoplast</td><td>losse spaghetti</td><td>wordt zacht</td></tr>
<tr><td>elastomeer</td><td>spaghetti met een paar knopen</td><td>smelt niet</td></tr>
<tr><td>thermoharder</td><td>visnet</td><td>blijft hard</td></tr></tbody></table></div>
<p>Bij een thermoplast kunnen de ketens langs elkaar glijden als het warm wordt. Bij de andere twee houden de knopen de ketens op hun plek. Een thermoharder verkoolt uiteindelijk, zonder eerst te smelten.</p>
<p>De knopen zijn <b>dwarsverbindingen</b>: atoombindingen tussen twee ketens. Die gaan door warmte niet los.</p>
<p>Voorbeelden: een boodschappentas is een thermoplast, de behuizing van een stopcontact een thermoharder en een autoband een elastomeer.</p>
<p>Recyclen door omsmelten kan alleen als de ketens los van elkaar kunnen komen.</p>`,
    meer: `<p>Waarom veert een elastomeer terug? De ketens liggen in rust niet recht, maar als kluwens door elkaar.</p>
<ol><li>Trek je aan het rubber, dan worden de kluwens uitgerekt. De ketens komen rechter te liggen.</li>
<li>De paar dwarsverbindingen zorgen dat de ketens niet van elkaar af glijden.</li>
<li>Laat je los, dan krullen de ketens terug naar hun kluwen. Het rubber krijgt zijn oude vorm.</li></ol>
<div data-uh-anim="rekken"></div>
<p>Zonder dwarsverbindingen werkt het niet. Natuurrubber uit de rubberboom is in de zomer plakkerig en vloeit langzaam uit. In 1839 ontdekte Charles Goodyear dat rubber stevig en veerkrachtig wordt als je het verhit met zwavel. De zwavelatomen vormen bruggetjes tussen de ketens. Dat heet <b>vulkaniseren</b>.</p>
<p>Voeg je steeds meer zwavel toe, dan komen er steeds meer bruggetjes. Het rubber wordt dan hard: je hebt er een thermoharder van gemaakt.</p>`,
    voorkennis: [{ naar: '../polymeren/', tekst: 'Polymeren', waarom: 'Daar zie je hoe de lange ketens uit kleine moleculen worden gemaakt.' }]
  },
  'composieten': {
    snap: `<p>Een composiet is een team waarin elk materiaal doet waar het goed in is.</p>
<ul><li>De <b>vezels</b> zijn heel sterk als je eraan trekt. Maar een losse vezel is slap, zoals een touw. Je kunt eraan hangen, maar er niet op leunen.</li>
<li>De <b>matrix</b> is het materiaal eromheen. Die houdt de vezels op hun plek, geeft het geheel zijn vorm en verdeelt de kracht over alle vezels.</li></ul>
<p>Gewapend beton werkt zo. Beton kan goed tegen druk, maar scheurt als je eraan trekt. Staal kan goed tegen trek. De stalen staven liggen daarom op de plek waar de balk wordt uitgerekt.</p>
<p>Hout is een composiet uit de natuur: lange vezels van cellulose in een matrix van lignine. Daarom splijt hout gemakkelijk langs de draad en moeilijk dwars erop.</p>`,
    meer: `<p>Een composiet is alleen sterk in de richting van de vezels. Dat lijkt een nadeel, maar een ontwerper maakt er gebruik van. Hij legt vezels precies in de richtingen waar de krachten komen, en nergens anders. Zo bespaart hij gewicht.</p>
<p>Moet een plaat in alle richtingen sterk zijn, dan stapelt men dunne lagen op elkaar, elk met de vezels in een andere richting. Multiplex is op dezelfde manier gemaakt van laagjes hout.</p>
<p>Composieten hebben ook nadelen:</p>
<ul><li>Schade zit vaak binnenin, tussen de lagen, en is van buiten niet te zien.</li>
<li>Vezels en matrix zijn bijna niet meer van elkaar te scheiden. Recyclen is daardoor moeilijk. Afgedankte wieken van windmolens zijn om die reden een probleem.</li></ul>`,
    voorkennis: [{ stap: 'bros', tekst: 'Waarom is keramiek bros?', waarom: 'Daar staat waarom een materiaal als beton zwak is bij trek.' }]
  },
  'mengregel': {
    snap: `<p>De mengregel is een <b>gewogen gemiddelde</b>. Elk materiaal telt mee naar het deel dat het inneemt.</p>
<p>f is de volumefractie van de vezels: een getal tussen 0 en 1. Bij f = 0,30 bestaat 30% van het volume uit vezels. De rest, 1 − f = 0,70, is matrix.</p>
<p>Een voorbeeld met een verzonnen vezel (E = 100 GPa) in een verzonnen hars (E = 4 GPa), met f = 0,30:</p>
<p class="uh-som">E = 0,30 × 100 + 0,70 × 4 = 30 + 2,8 = 32,8 GPa</p>
<p>Voor de dichtheid reken je precies zo. Vezel 2,0 g/cm³, hars 1,0 g/cm³:</p>
<p class="uh-som">ρ = 0,30 × 2,0 + 0,70 × 1,0 = 1,3 g/cm³</p>
<p>Controleer je antwoord: de uitkomst moet altijd tussen de waarden van de twee materialen in liggen.</p>`,
    meer: `<p>Waarom is het composiet dwars op de vezels zoveel slapper? Het hangt ervan af wie de rek opvangt.</p>
<p><b>Langs de vezels</b> worden vezel en matrix even ver uitgerekt. Ze zitten naast elkaar, als twee veren die je samen vastpakt. De stijve vezel neemt dan bijna alle kracht op zich.</p>
<p><b>Dwars op de vezels</b> zitten vezel en matrix achter elkaar, als twee veren aan elkaar geknoopt. Ze voelen dezelfde kracht. De slappe matrix rekt dan veel uit en de stijve vezel bijna niet. De matrix bepaalt het resultaat.</p>
<p>Daar hoort een andere formule bij:</p>
<p class="uh-som">1/E = f/E<sub>vezel</sub> + (1 − f)/E<sub>matrix</sub></p>
<p>Voor het voorbeeld: 1/E = 0,30/100 + 0,70/4 = 0,178, dus E = 5,6 GPa. Dat is nauwelijks meer dan de hars alleen, en zes keer zo slap als langs de vezels.</p>`,
    voorkennis: [{ stap: 'composieten', tekst: 'Composieten', waarom: 'Daar staat wat de vezels en de matrix doen.' }]
  },
  'kiezen': {
    snap: `<p>Kiezen gaat in twee rondes.</p>
<ol><li><b>Afvallers.</b> Maak een lijst van eisen waar het materiaal aan <b>moet</b> voldoen. Elk materiaal dat één eis niet haalt, valt af. Moet het stroom geleiden, dan vallen keramiek en kunststof af.</li>
<li><b>De beste van de rest.</b> Vergelijk wat overblijft op de eigenschap die het meest telt.</li></ol>
<p>Vaak telt een <b>verhouding</b>. Stijfheid per gram is E gedeeld door ρ. Je deelt de stijfheid door de dichtheid.</p>
<p>Voorbeeld met twee verzonnen materialen:</p>
<div class="tabelvak"><table><thead><tr><th>Materiaal</th><th>E en ρ</th><th>E&nbsp;:&nbsp;ρ</th></tr></thead><tbody>
<tr><td>A</td><td>200 en 8,0</td><td>25</td></tr>
<tr><td>B</td><td>60 en 2,0</td><td>30</td></tr></tbody></table></div>
<p>E staat in GPa en ρ in g/cm³.</p>
<p>A is veel stijver. Toch wint B: voor hetzelfde gewicht krijg je van B meer stijfheid.</p>`,
    meer: `<p>Het beste materiaal op papier is niet altijd de beste keuze. Naast de technische eisen spelen altijd andere dingen mee.</p>
<ul><li><b>Prijs.</b> Niet alleen van het materiaal, ook van het maken. Staal kun je lassen en persen met machines. Een onderdeel van koolstofvezel wordt vaak met de hand laag voor laag opgebouwd.</li>
<li><b>Hoe het kapotgaat.</b> Een stalen frame deukt of buigt eerst. Een frame van koolstofvezel kan zonder waarschuwing breken.</li>
<li><b>Repareren.</b> Een deuk in metaal kun je uitkloppen of lassen. Een scheur in een composiet is lastig te herstellen.</li>
<li><b>Het einde.</b> Metalen smelt je om tot nieuw metaal, vrijwel zonder verlies van kwaliteit.</li></ul>
<p>Daarom is een stadsfiets van staal of aluminium, en alleen een wedstrijdfiets van koolstofvezel.</p>`,
    voorkennis: [{ naar: '../../natuurkunde/materialenlab.html', tekst: 'Materiaaleigenschappen', waarom: 'Daar oefen je met stijfheid, sterkte en dichtheid van materialen.' }]
  },
  'vezelfractie': {
    snap: `<p>Dit is de mengregel, omgekeerd gebruikt. Eerst wist je f en zocht je E. Nu weet je welke E je wilt en zoek je f.</p>
<p>Zo kom je aan de formule:</p>
<ol><li>Begin bij E = f·E<sub>vezel</sub> + (1 − f)·E<sub>matrix</sub>.</li>
<li>Werk de haakjes weg: E = f·E<sub>vezel</sub> + E<sub>matrix</sub> − f·E<sub>matrix</sub>.</li>
<li>Haal E<sub>matrix</sub> naar links en neem f buiten haakjes: E − E<sub>matrix</sub> = f·(E<sub>vezel</sub> − E<sub>matrix</sub>).</li>
<li>Deel door wat tussen haakjes staat.</li></ol>
<p>Voorbeeld: verzonnen vezel 100 GPa, hars 4 GPa, gewenste stijfheid 52 GPa.</p>
<p class="uh-som">f = (52 − 4) / (100 − 4) = 48 / 96 = 0,50</p>
<p>Controleer door terug in te vullen: 0,50 × 100 + 0,50 × 4 = 52 GPa. Klopt.</p>
<p>Komt er een f boven 1 uit, dan is de gewenste stijfheid met deze vezel niet haalbaar.</p>`,
    meer: `<p>Waar komt de grens van ongeveer 70% vandaan? Uit meetkunde.</p>
<p>Vezels zijn ronde staafjes. Ronde staafjes kun je niet zonder gaten tegen elkaar leggen, zoals je ook ronde potloden in een doos nooit helemaal aansluitend krijgt.</p>
<ul><li>Leg je ze in een vierkant patroon, dan vullen ze 79% van de ruimte.</li>
<li>In het dichtste patroon, als een honingraat, is dat 91%.</li></ul>
<p>Dat zijn maxima waarbij de vezels elkaar raken. In een goed composiet mag dat niet. Elke vezel moet rondom in de matrix zitten. Raken twee vezels elkaar, dan kan de matrix daar de kracht niet doorgeven en ontstaat er een zwakke plek. Bovendien moet de vloeibare hars bij het maken nog overal tussen kunnen stromen.</p>
<p>In de praktijk blijft men daarom rond 60 tot 70% steken.</p>`,
    voorkennis: [{ stap: 'mengregel', tekst: 'Mengregel', waarom: 'Daar staat de formule die je hier omrekent.' }]
  },

  vervolg: [
    { naar: '../bindingen/', tekst: 'Bindingen en roosters', waarom: 'Daar ga je dieper in op de bindingen die de eigenschappen van een materiaal bepalen.' },
    { naar: '../polymeren/', tekst: 'Polymeren', waarom: 'Daar zie je hoe kunststoffen worden gemaakt en hoe de bouw van de ketens de eigenschappen bepaalt.' },
    { naar: '../../natuurkunde/materialenlab.html', tekst: 'Materiaaleigenschappen', waarom: 'Daar reken je aan stijfheid en sterkte met spanning en rek.' }
  ]
};
