/* Enzymen — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit WALK in index.html. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js. */
import { kassaAnimatie } from './kassas.js';
import { pasAnimatie } from './bergpas.js';
import { snoerAnimatie } from '../biochemie/telefoonsnoer.js';

kassaAnimatie('kassas');
pasAnimatie('bergpas');
snoerAnimatie('enzym-snoer-vouwen', { soort: 'vouwen' });
snoerAnimatie('enzym-snoer-los', { soort: 'denatureren' });

export const HULP = {
  'ez-katalysator': {
    snap: `<p>Haal drie woorden uit elkaar. Neem het enzym lipase, dat vetten splitst.</p>
<ul><li><b>Enzym:</b> lipase. Dat doet het werk.</li><li><b>Substraat:</b> het vet. Daar gebeurt iets mee.</li><li><b>Product:</b> glycerol en vetzuren. Die komen eruit.</li></ul>
<p>Schrijf je de reactie op, dan staat het substraat vóór de pijl en het product erna. Het enzym staat er niet bij, of boven de pijl. Het is na afloop namelijk nog steeds lipase.</p>
<p>Eén molecuul lipase werkt dus niet één keer, maar vele keren achter elkaar. Daarom is een klein beetje enzym vaak genoeg.</p>`,
    meer: `<p>Bijna alle enzymen zijn eiwitten, maar niet allemaal. Sommige stukken RNA kunnen ook een reactie versnellen. Zo'n RNA-molecuul heet een <b>ribozym</b>. In het ribosoom, waar je cellen eiwitten maken, koppelt RNA de aminozuren aan elkaar.</p>
<p>Veel enzymen herken je aan hun naam. Die eindigt vaak op <b>-ase</b>. Het eerste deel zegt dan wat het substraat is of wat er gebeurt. Lipase werkt op lipiden (vetten). Een dehydrogenase haalt waterstof weg. Oude namen, zoals pepsine, volgen die regel niet.</p>`,
    voorkennis: [{ naar: '../reactiesnelheid/index.html', tekst: 'Reactiesnelheid', waarom: 'Daar staat wat een katalysator is.' }]
  },
  'ez-cofactor': {
    snap: `<p>Er zijn drie woorden die op elkaar lijken. Zo hangen ze samen:</p>
<div class="tabelvak"><table><thead><tr><th>woord</th><th>wat is het?</th></tr></thead><tbody>
<tr><td>cofactor</td><td>de verzamelnaam: elk hulpstuk dat geen eiwit is</td></tr>
<tr><td>metaalion</td><td>de ene soort cofactor, zoals Fe²⁺</td></tr>
<tr><td>co-enzym</td><td>de andere soort: een klein koolstofmolecuul</td></tr></tbody></table></div>
<p>Een co-enzym is dus altijd een cofactor. Andersom hoeft dat niet: Fe²⁺ is een cofactor, maar geen co-enzym.</p>
<p>Een voorbeeld: het enzym koolzuuranhydrase heeft een Zn²⁺-ion in het actieve centrum. Dat ion houdt een watermolecuul op de goede plek vast.</p>`,
    meer: `<p>Van vitamines heb je maar heel weinig nodig. Toch word je ziek als ze ontbreken. Een cofactor wordt steeds opnieuw gebruikt. Een kleine hoeveelheid is genoeg, maar zonder staat het enzym stil.</p>
<p>Een bekend voorbeeld is vitamine C. Een enzym dat collageen stevig maakt, heeft Fe²⁺ nodig. Vitamine C houdt dat ijzer in de goede vorm. Zeelieden zonder vers fruit kregen vroeger scheurbuik: hun collageen werd zwak, het tandvlees bloedde en wonden heelden slecht.</p>`,
    voorkennis: [{ stap: 'ez-katalysator', tekst: 'Stap: Een enzym is een biokatalysator', waarom: 'Daar staat wat het verschil is tussen enzym en substraat.' }]
  },
  'ez-centrum': {
    snap: `<p>Passen gaat om twee dingen tegelijk:</p>
<ol><li><b>Vorm.</b> Het deeltje moet in de holte passen, zonder te botsen.</li><li><b>Lading.</b> Een min in het deeltje moet tegenover een plus in de holte komen, en andersom.</li></ol>
<p>Een deeltje met de goede vorm en de verkeerde lading wordt dus afgestoten.</p>
<p>Waarom past een spiegelbeeld niet? Stel dat het substraat op drie plekken vastzit: links, rechts en achter. In het spiegelbeeld zijn links en rechts verwisseld. Hoe je het ook draait, hoogstens twee van de drie plekken kloppen dan nog.</p>`,
    meer: `<p>Een enzym is zelf ook niet gelijk aan zijn spiegelbeeld. Het is gebouwd uit L-aminozuren. Daardoor is ook de holte 'links' of 'rechts'.</p>
<p>In je lichaam merk je dat. Melkzuur bestaat in twee spiegelbeelden. Je spieren maken L-melkzuur, en het enzym L-lactaatdehydrogenase kan alleen die vorm weer omzetten. Voor D-melkzuur, dat sommige bacteriën maken, is een ander enzym nodig.</p>
<p>Voor medicijnen is dit belangrijk. Van twee spiegelbeelden past er vaak maar één goed op het enzym.</p>`,
    voorkennis: [{ naar: '../biochemie/index.html', tekst: 'Chemie van het leven', waarom: 'Daar staat hoe een eiwit is opgebouwd uit aminozuren.' }]
  },
  'ez-toestanden': {
    snap: `<p>Tel de <b>pijlen</b>, niet de lettergroepen. Bij elke pijl gebeurt er één ding:</p>
<div class="tabelvak"><table><thead><tr><th>pijl</th><th>wat gebeurt er?</th><th>daarna</th></tr></thead><tbody>
<tr><td>1</td><td>binden</td><td>ES</td></tr><tr><td>2</td><td>omzetten</td><td>EP</td></tr><tr><td>3</td><td>loslaten</td><td>E + P</td></tr></tbody></table></div>
<p>Er zijn dus drie stappen en vier toestanden. Alleen bij pijl 2 verandert er een atoombinding in het substraat. Bij pijl 1 en 3 gaat het om de zwakke bindingen met het enzym.</p>
<p>Kijk ook naar de E. Die staat links en rechts. Na pijl 3 kan het enzym dus opnieuw beginnen.</p>`,
    meer: `<p>De dubbele pijl betekent dat elke stap ook terug kan. Een substraat dat net gebonden is, laat vaak weer los voordat er iets is gebeurd. Niet elke binding levert dus product op.</p>
<p>De drie stappen gaan niet even snel. De traagste bepaalt het tempo. Vaak is dat het omzetten. Maar bij sommige enzymen is het loslaten de rem: het product blijft dan even plakken.</p>
<p>Een enzym mag het product dus niet te stevig vasthouden. Anders blijft het actieve centrum bezet, en dan werkt het product als een remmer.</p>`,
    voorkennis: [{ stap: 'ez-centrum', tekst: 'Stap: Het actieve centrum', waarom: 'Daar staat waar het substraat bindt.' }, { naar: '../evenwicht/index.html', tekst: 'Chemisch evenwicht', waarom: 'Daar staat wat de dubbele pijl betekent.' }]
  },
  'ez-vast': {
    snap: `<p>De drie bindingen horen bij verschillende stukjes van het substraat. Kijk dus per stukje wat er tegenover zit.</p>
<div class="tabelvak"><table><thead><tr><th>stukje substraat</th><th>binding</th></tr></thead><tbody>
<tr><td>een geladen groep</td><td>ionbinding met een tegengestelde lading</td></tr>
<tr><td>een groep met O–H of N–H</td><td>waterstofbrug met een O of N</td></tr>
<tr><td>elk ander stukje, ook CH₃</td><td>vanderwaalsbinding, als het dichtbij genoeg is</td></tr></tbody></table></div>
<p>Elke binding apart is zwak. Samen houden ze het substraat even vast. En juist omdat ze zwak zijn, kan het product daarna weer weg.</p>`,
    meer: `<p>Hoe kunnen zwakke bindingen een sterke atoombinding helpen breken? Het actieve centrum past niet het best bij het substraat zelf. Het past het best bij de <b>overgangstoestand</b>: de vorm halverwege de reactie, waarin de oude binding al wordt uitgerekt.</p>
<p>Onderweg naar die vorm worden de zwakke bindingen dus sterker. De energie die daarbij vrijkomt, helpt om over de top te komen. Een stof die op de overgangstoestand lijkt, bindt daarom vaak heel stevig. Onderzoekers gebruiken dat als ze een remmer ontwerpen.</p>`,
    voorkennis: [{ naar: '../bindingen/index.html', tekst: 'Bindingen en roosters', waarom: 'Daar staan vanderwaalsbinding, waterstofbrug en ionbinding naast elkaar.' }]
  },
  'ez-sluit': {
    snap: `<p>Vergelijk de twee vormen in het beeld.</p>
<ol><li><b>Zonder substraat:</b> de twee delen staan open. Het substraat kan erin.</li><li><b>Met substraat:</b> de delen liggen eroverheen. Nu raakt het enzym het substraat aan meer kanten.</li></ol>
<p>De oorzaak is het substraat zelf. Het trekt aan groepen in beide delen, en die komen daardoor naar elkaar toe.</p>
<p>Het woord zegt het ook: <i>induced</i> betekent veroorzaakt, <i>fit</i> betekent pasvorm. De pasvorm is er dus niet helemaal vooraf. Ze ontstaat door het binden.</p>`,
    meer: `<p>Adenylaatkinase verplaatst een fosfaatgroep: ATP + AMP ⇄ 2 ADP. Daar zit een gevaar in. Overal in de cel is water, en water kan de fosfaatgroep ook overnemen. Dan gaat de energie van ATP verloren.</p>
<p>Door dicht te klappen sluit het enzym het water buiten. En het sluit pas goed als de juiste substraten er zijn. De vormverandering zorgt dus niet alleen voor een betere pasvorm. Ze voorkomt ook een verkeerde reactie.</p>`,
    voorkennis: [{ stap: 'ez-centrum', tekst: 'Stap: Het actieve centrum', waarom: 'Daar staat wat er in de holte gebeurt.' }]
  },
  'ez-veel': {
    snap: `<p>Lees de grafiek in drie stukken:</p>
<ol><li><b>Begin:</b> er is veel substraat. Elk enzym heeft snel een nieuw deeltje te pakken. De lijn is steil.</li><li><b>Midden:</b> er is minder substraat. Een enzym moet langer wachten op het volgende deeltje. De lijn wordt minder steil.</li><li><b>Eind:</b> het substraat is op. De lijn loopt vlak.</li></ol>
<p>Let op bij het laatste stuk. De enzymen zijn niet moe of versleten. Doe je er nieuw substraat bij, dan gaat de lijn weer omhoog.</p>`,
    meer: `<p>Hoe vaak per seconde kan één enzym zijn werk doen? Dat heet het <b>wisselgetal</b>. Het verschilt enorm per enzym:</p>
<ul><li>Koolzuuranhydrase zet ongeveer een miljoen moleculen CO₂ per seconde om.</li><li>Een enzym dat DNA kopieert in een bacterie, bouwt ongeveer duizend nucleotiden per seconde in.</li></ul>
<p>Bij de snelste enzymen is het omzetten niet meer de rem. Dan bepaalt de botsing het tempo: hoe snel komt het volgende substraatdeeltje aan? Sneller dan dat kan geen enkel enzym werken.</p>`,
    voorkennis: [{ naar: '../reactiesnelheid/index.html', tekst: 'Reactiesnelheid', waarom: 'Daar lees je meer grafieken van hoeveelheid tegen tijd.' }]
  },
  'ez-energie': {
    snap: `<p>Vergelijk de reactie met een wandeling van het ene dal naar het andere. De hoogte staat voor de energie.</p>
<div data-uh-anim="bergpas"></div>
<p>Vertaal het terug:</p>
<ul><li>de klim vanaf het begin = de activeringsenergie</li><li>het hoogteverschil tussen begin en eind = de reactie-energie</li><li>de lagere route = de route met enzym</li></ul>
<p>Meet de klim altijd vanaf het <b>begin</b>, niet vanaf nul. Dat gaat bij het aflezen vaak mis.</p>`,
    meer: `<p>Waarom maakt een lagere top zo veel uit? De energie is niet eerlijk verdeeld over de moleculen. De meeste hebben weinig, een klein deel heeft veel. Alleen moleculen met genoeg energie komen over de top.</p>
<p>Wordt de top lager, dan groeit dat kleine deel heel snel. Een vuistregel bij 25 °C: elke 5,7 kJ/mol minder activeringsenergie maakt de reactie ongeveer 10 keer zo snel. Een verlaging van 40 kJ/mol geeft dan een factor van ongeveer 10 miljoen.</p>`,
    voorkennis: [{ naar: '../energie/index.html', tekst: 'Energie bij reacties', waarom: 'Daar oefen je het energiediagram.' }]
  },
  'ez-temperatuur': {
    snap: `<p>Er gebeuren twee dingen tegelijk als het warmer wordt. Ze werken elkaar tegen.</p>
<div class="tabelvak"><table><thead><tr><th>bij opwarmen</th><th>gevolg</th></tr></thead><tbody>
<tr><td>deeltjes bewegen sneller</td><td>meer botsingen, dus sneller</td></tr>
<tr><td>enzymen verliezen hun vorm</td><td>minder werkende enzymen, dus trager</td></tr></tbody></table></div>
<p>Links van het optimum merk je alleen het eerste. Rechts ervan wint het tweede, en dat gaat snel. Daarom is de grafiek niet symmetrisch: links loopt hij rustig omhoog, rechts valt hij steil.</p>`,
    meer: `<p>Het optimum is geen vast getal van een enzym. Het hangt ook af van hoe lang je meet. Bij een hoge temperatuur start de reactie snel, maar de enzymen gaan één voor één kapot. Meet je 1 minuut, dan lijkt die temperatuur gunstig. Meet je een uur, dan komt het optimum lager uit.</p>
<p>Sommige bacteriën leven in heetwaterbronnen. Hun enzymen werken het best rond 70 tot 80 °C. In het lab gebruikt men zo'n enzym om DNA te kopiëren (PCR). Het blijft heel, ook als het mengsel telkens heel heet wordt.</p>`,
    voorkennis: [{ naar: '../reactiesnelheid/index.html', tekst: 'Reactiesnelheid', waarom: 'Daar staat het botsende-deeltjesmodel.' }]
  },
  'ez-denaturatie': {
    snap: `<p>Een eiwit heeft twee soorten bindingen. Ze zijn niet even sterk.</p>
<ul><li><b>Sterk:</b> de atoombindingen die de keten bij elkaar houden.</li><li><b>Zwak:</b> de bindingen tussen stukken van de keten. Die houden de vorm vast.</li></ul>
<p>Bij verhitten laten de zwakke bindingen los. De keten blijft heel, maar de vorm verdwijnt. Vergelijk het met een opgerold telefoonsnoer dat losraakt.</p>
<div data-uh-anim="enzym-snoer-los"></div>
<p>Het actieve centrum bestaat uit stukken keten die alleen in de goede vorm bij elkaar liggen. Is de vorm weg, dan is de holte weg.</p>`,
    meer: `<p>Is denaturatie altijd blijvend? Nee. In een beroemde proef maakte de onderzoeker Anfinsen het enzym ribonuclease helemaal los met bepaalde stoffen. Toen hij die stoffen weghaalde, vouwde het eiwit zichzelf weer op en werkte het weer.</p>
<p>De informatie voor de vorm zit dus in de volgorde van de aminozuren. Bij koken lukt terugvouwen meestal niet. De losse ketens liggen dan dicht op elkaar en klonteren samen. Ze raken elkaar niet meer kwijt.</p>`,
    voorkennis: [{ stap: 'ez-centrum', tekst: 'Stap: Het actieve centrum', waarom: 'De vorm van die holte raakt het enzym hier kwijt.' }]
  },
  'ez-ph': {
    snap: `<p>Neem een verzonnen enzym met een optimum bij pH 5.</p>
<ol><li>Bij pH 5 staat de top van de grafiek: hier werkt het 't snelst.</li><li>Bij pH 4 is de oplossing zuurder. Het enzym werkt trager.</li><li>Bij pH 6 is ze minder zuur. Ook dan werkt het trager.</li></ol>
<p>Een pH-grafiek daalt dus naar <b>twee kanten</b>. 'Zuurder is slechter' klopt niet, en 'minder zuur is beter' ook niet.</p>
<p>Een kleine stap in pH is een grote stap voor het enzym. Van pH 5 naar pH 3 wordt de concentratie H₃O⁺ 100 keer zo groot.</p>`,
    meer: `<p>De cel maakt gebruik van het pH-optimum. In een cel zitten blaasjes met enzymen die afval afbreken: de <b>lysosomen</b>. Daarbinnen is de pH ongeveer 5. In de rest van de cel is hij ongeveer 7.</p>
<p>De enzymen in zo'n blaasje werken het best bij pH 5. Lekt er een blaasje, dan komen ze in een omgeving met pH 7. Daar werken ze nauwelijks. Zo breekt de cel zichzelf niet af. Het pH-optimum is hier dus een beveiliging.</p>`,
    voorkennis: [{ naar: '../zuren-basen/index.html', tekst: 'Zuren en basen', waarom: 'Daar staat wat de pH zegt over de hoeveelheid H⁺.' }]
  },
  'ez-zijgroepen': {
    snap: `<p>Onthoud één regel voor elke zijgroep:</p>
<ul><li>pH <b>lager</b> dan de pKz: de groep heeft zijn H⁺ <b>wel</b>.</li><li>pH <b>hoger</b> dan de pKz: de groep is zijn H⁺ <b>kwijt</b>.</li></ul>
<p>Pas daarna kijk je naar de lading. Een verzonnen enzym heeft –COOH met pKz 4,5 en –NH₃⁺ met pKz 9,5:</p>
<div class="tabelvak"><table><thead><tr><th>pH</th><th>groep 1</th><th>groep 2</th></tr></thead><tbody>
<tr><td>2</td><td>–COOH</td><td>–NH₃⁺</td></tr><tr><td>7</td><td>–COO⁻</td><td>–NH₃⁺</td></tr><tr><td>12</td><td>–COO⁻</td><td>–NH₂</td></tr></tbody></table></div>
<p>Alleen bij pH 7 staat er een min tegenover een plus. Alleen daar is er een ionbinding.</p>`,
    meer: `<p>De omslag gaat niet in één klap. Bij pH = pKz heeft de helft van de moleculen de H⁺ nog. Een halve eenheid erboven is de verhouding zonder : met al 10<sup>0,5</sup> ≈ 3,2 op 1. Dat is 76 % zonder H⁺. Daardoor heeft een pH-grafiek een ronde top en geen scherpe randen.</p>
<p>De pKz in een tabel geldt voor een los aminozuur in water. Diep in een enzym kan hij flink anders zijn. Naast een groep met een plus staat –COOH zijn H⁺ makkelijker af. De min die dan ontstaat, trekt de plus immers aan. De pKz wordt lager.</p>`,
    voorkennis: [{ stap: 'ez-vast', tekst: 'Stap: Hoe zit het substraat vast?', waarom: 'Daar staat wat een ionbinding in het enzym doet.' }, { naar: '../buffers/index.html', tekst: 'Buffers', waarom: 'Daar reken je met pH en pKz.' }]
  },
  'ez-remmers': {
    snap: `<p>Hoe kan een stof wel passen en toch niet reageren? Splits het in twee vragen:</p>
<ol><li><b>Past het in de holte?</b> Ja. De buitenkant lijkt genoeg op het substraat.</li><li><b>Zit er een binding in die het enzym kan omzetten?</b> Nee. Er gebeurt dus niets.</li></ol>
<p>De remmer houdt de plek alleen bezet. Zolang hij er zit, kan er geen substraat in.</p>
<p>Het woord <i>competitief</i> betekent: in wedstrijd. Substraat en remmer strijden om dezelfde plek. Er bestaan ook remmers die ergens anders binden. Die komen verderop.</p>`,
    meer: `<p>Remmers verschillen ook in hoe lang ze blijven.</p>
<ul><li><b>Omkeerbaar:</b> de remmer zit vast met zwakke bindingen en laat weer los. Zo werken veel middelen tegen hoge bloeddruk.</li><li><b>Onomkeerbaar:</b> de remmer reageert met het enzym en maakt er een atoombinding mee. Zo werkt aspirine.</li></ul>
<p>Aspirine zet een groepje vast op een enzym dat je bloedplaatjes nodig hebben om te klonteren. Bloedplaatjes hebben geen celkern en maken het enzym niet opnieuw. Eén kleine dosis werkt daarom nog dagen door in je bloed.</p>`,
    voorkennis: [{ stap: 'ez-centrum', tekst: 'Stap: Het actieve centrum', waarom: 'Daar staat wat er nodig is om te passen.' }]
  },
  'ez-hiv': {
    snap: `<p>Zoek in het beeld drie dingen:</p>
<ol><li>De bolletjes eromheen: het enzym. Elk bolletje is een atoom.</li><li>De holte in het midden: het actieve centrum.</li><li>De gele stof: de remmer. Die vult de holte bijna helemaal.</li></ol>
<p>Een protease knipt eiwitten in stukken. Het eiwit moet daarvoor in de holte liggen. Dat kan nu niet, want de plek is bezet.</p>
<p>Je kijkt naar een doorsnede: de voorkant is weggehaald. In het echt zit de remmer dus midden in het enzym en niet erbovenop.</p>`,
    meer: `<p>Waarom is juist dit enzym een doelwit? Het virus laat je cellen lange eiwitten maken waar de onderdelen nog aan elkaar vastzitten. HIV-protease knipt ze los. Lukt dat niet, dan ontstaan er wel virusdeeltjes, maar die zijn niet af. Ze kunnen geen nieuwe cellen besmetten.</p>
<p>Het virus verandert snel. Soms wordt de holte net iets anders, zodat een remmer minder goed past. Daarom krijgen patiënten altijd een combinatie van middelen. Het virus moet dan op een paar plekken tegelijk veranderen, en die kans is heel klein.</p>`,
    voorkennis: [{ stap: 'ez-remmers', tekst: 'Stap: Remmers', waarom: 'Daar staat wat een remmer doet.' }]
  },
  'ez-competitief': {
    snap: `<p>Zie het als een kans. Een leeg actief centrum pakt het eerste passende deeltje dat langskomt. Stel dat substraat (S) en remmer (R) even goed binden. In de tabel staat hoeveel er van elk in de buurt zijn.</p>
<div class="tabelvak"><table><thead><tr><th>S</th><th>R</th><th>kans op S</th></tr></thead><tbody>
<tr><td>10</td><td>10</td><td>10 van de 20: 50&nbsp;%</td></tr><tr><td>90</td><td>10</td><td>90 van de 100: 90&nbsp;%</td></tr><tr><td>990</td><td>10</td><td>990 van de 1000: 99&nbsp;%</td></tr></tbody></table></div>
<p>Er is steeds evenveel remmer. Toch merk je er steeds minder van. De remmer gaat niet weg, hij komt alleen minder vaak aan de beurt.</p>`,
    meer: `<p>In een grafiek van snelheid tegen [S] zie je dit terug. Met een competitieve remmer loopt de lijn lager, maar bij heel veel substraat komt hij bij <b>hetzelfde maximum</b> uit. Je hebt alleen meer substraat nodig om daar te komen.</p>
<p>Veel medicijnen werken zo. Statines verlagen het cholesterol. Ze lijken op het substraat van een enzym waarmee je lever cholesterol maakt. Ze bezetten het actieve centrum en laten daarna weer los. Daarom moet je zo'n medicijn elke dag innemen.</p>`,
    voorkennis: [{ stap: 'ez-verzadiging', tekst: 'Stap: Verzadiging', waarom: 'Daar staat waarom er een maximum is.' }]
  },
  'ez-penicilline': {
    snap: `<p>Splits het in twee momenten:</p>
<ol><li><b>Binnenkomen.</b> Penicilline en het substraat willen dezelfde plek. Tot hier lijkt het op een gewone competitieve remmer.</li><li><b>Blijven.</b> Een gewone remmer laat na een tijdje los. Penicilline vormt een <b>atoombinding</b> met het enzym. Die is veel sterker.</li></ol>
<p>Zo'n enzym doet daarna niet meer mee. Met elk nieuw molecuul penicilline valt er een enzym uit. Extra substraat haalt een bezet enzym niet meer vrij. De bacterie moet dan nieuwe enzymen maken.</p>`,
    meer: `<p>Sommige bacteriën zijn <b>resistent</b>. Zij maken zelf een enzym, bèta-lactamase, dat penicilline kapotmaakt voordat het zijn werk kan doen. In penicilline zit een ring van vier atomen. Het bacterie-enzym breekt die ring open. Dan kan penicilline niet meer aan het celwandenzym vastgroeien.</p>
<p>Artsen hebben daar iets op gevonden: een tweede stof erbij, zoals clavulaanzuur. Die blokkeert het bèta-lactamase. Je remt dan dus het enzym dat jouw remmer afbreekt.</p>`,
    voorkennis: [{ stap: 'ez-competitief', tekst: 'Stap: Een competitieve remmer van dichtbij', waarom: 'Vergelijk penicilline met die remmer.' }]
  },
  'ez-allosterisch': {
    snap: `<p>Vergelijk de twee soorten remmers op drie punten:</p>
<div class="tabelvak"><table><thead><tr><th></th><th>competitief</th><th>allosterisch</th></tr></thead><tbody>
<tr><th>bindt</th><td>in het actieve centrum</td><td>op een andere plek</td></tr>
<tr><th>lijkt op</th><td>het substraat</td><td>meestal iets heel anders</td></tr>
<tr><th>doet</th><td>zit in de weg</td><td>verandert de vorm</td></tr></tbody></table></div>
<p>Hoe kan binden op de ene plek iets doen op een andere plek? Een eiwit is één keten in één vouwing. Duw je aan de ene kant een stuk opzij, dan schuiven andere stukken mee.</p>
<p><i>Allo</i> betekent anders, <i>sterisch</i> gaat over ruimte: de andere plek.</p>`,
    meer: `<p>In het echt klapt een enzym niet één keer om. Het wisselt steeds tussen twee vormen: een vorm die werkt en een vorm die niet werkt. Dat is een evenwicht. De remmer past alleen op de vorm die niet werkt en houdt die vast. Zo schuift het evenwicht naar de kant die niet werkt.</p>
<p>Daardoor is de remming vaak niet volledig. Er is altijd een deel van de enzymen in de werkende vorm. Veel allosterische enzymen bestaan uit een paar eiwitketens samen. Verandert er één van vorm, dan gaan de andere makkelijker mee.</p>`,
    voorkennis: [{ stap: 'ez-competitief', tekst: 'Stap: Een competitieve remmer van dichtbij', waarom: 'Dat is de remmer waarmee je hier vergelijkt.' }]
  },
  'ez-activatie': {
    snap: `<p>De plek is dezelfde als bij de vorige stap. Alleen het gevolg is omgekeerd.</p>
<ul><li><b>Allosterische remmer</b> bindt → vorm wordt slechter → enzym uit.</li><li><b>Allosterische activator</b> bindt → vorm wordt beter → enzym aan.</li></ul>
<p>Zonder activator is dit enzym er dus wel, maar het doet bijna niets. De cel hoeft geen nieuw enzym te maken om te beginnen. Ze heeft alleen het signaalstofje nodig. Dat gaat veel sneller.</p>
<p>Verwar de activator niet met een substraat. De activator wordt niet omgezet.</p>`,
    meer: `<p>Een mooi voorbeeld is een enzym uit de afbraak van glucose: fosfofructokinase. De cel breekt glucose af om ATP te maken.</p>
<ul><li>Is er weinig energie, dan is er veel <b>AMP</b>. AMP bindt aan een allosterische plek en zet het enzym <b>aan</b>.</li><li>Is er veel energie, dan is er veel <b>ATP</b>. Dat bindt aan een andere allosterische plek en zet het enzym <b>uit</b>.</li></ul>
<p>Eén enzym leest zo de energievoorraad van de cel af. ATP is hier ook nog een substraat. Het heeft dus twee plekken op hetzelfde enzym.</p>`,
    voorkennis: [{ stap: 'ez-allosterisch', tekst: 'Stap: Allosterische remming', waarom: 'Daar staat hoe een stof op afstand de vorm verandert.' }]
  },
  'ez-eindproduct': {
    snap: `<p>Loop de keten één keer rond. S wordt A, A wordt B, B wordt P.</p>
<ol><li>De cel gebruikt weinig P. P blijft over.</li><li>Meer P-deeltjes botsen tegen het eerste enzym en binden op de allosterische plek.</li><li>Dat enzym werkt minder. Er komt minder A.</li><li>Zonder A komt er ook minder B, en dus minder P.</li></ol>
<p>Het begon met te veel P en het eindigt met minder nieuw P. Het gevolg werkt dus tegen de oorzaak in. Dat bedoelt men met <b>negatief</b>. Het woord zegt niet dat het slecht is.</p>`,
    meer: `<p>Vaak splitst een keten zich. Uit stof B ontstaan dan twee eindproducten, P en Q. Zou P het allereerste enzym helemaal stilzetten, dan kreeg de cel ook geen Q meer.</p>
<p>Daarom remt elk eindproduct meestal vooral het eerste enzym van <b>zijn eigen tak</b>, na de splitsing. Het enzym aan het begin wordt pas sterk geremd als er van allebei genoeg is. Zo krijgt de cel van elk product precies wat ze nodig heeft, zonder dat iemand de leiding heeft.</p>`,
    voorkennis: [{ stap: 'ez-allosterisch', tekst: 'Stap: Allosterische remming', waarom: 'Dat is de manier waarop P het enzym remt.' }]
  },
  'ez-snelheid': {
    snap: `<p>Kijk naar twee verschillende dingen in de grafiek:</p>
<ul><li><b>Hoe steil?</b> Dat is de snelheid.</li><li><b>Hoe hoog aan het eind?</b> Dat is de hoeveelheid product.</li></ul>
<p>Steilheid bereken je met een stuk van de lijn. Na 12 s is er 9 mL gas, en dat stuk is recht:</p>
<p class="uh-som">9 mL : 12 s = 0,75 mL per seconde</p>
<p>Met twee keer zo veel enzym is het begin twee keer zo steil. Het eind ligt even hoog. Het substraat is alleen eerder op.</p>`,
    meer: `<p>Onderzoekers meten bijna altijd de <b>beginsnelheid</b>, vlak na de start. Dat heeft drie redenen:</p>
<ol><li>Je weet precies hoeveel substraat er is. Later is dat minder, en je weet niet hoeveel.</li><li>Er is nog bijna geen product. Product kan de reactie remmen, of weer terug reageren.</li><li>Het enzym heeft nog geen tijd gehad om kapot te gaan.</li></ol>
<p>Zo vergelijk je alleen wat je wilt vergelijken. Wil je de snelheid bij verschillende [S] weten, dan doe je dus steeds een nieuwe proef en meet je alleen het begin.</p>`,
    voorkennis: [{ stap: 'ez-veel', tekst: 'Stap: Veel enzymen tegelijk', waarom: 'Daar staat waarom de lijn langzaam vlakker wordt.' }]
  },
  'ez-verzadiging': {
    snap: `<p>Vergelijk het met kassa's in een supermarkt. Een kassa is een enzym. Een klant is een substraatdeeltje.</p>
<div data-uh-anim="kassas"></div>
<p>Zijn alle kassa's bezet, dan maakt een langere rij het niet sneller. Alleen meer kassa's helpen nog.</p>
<p>Op één punt klopt de vergelijking niet helemaal. Deeltjes botsen toevallig. Bij een enzym gaat de overgang daarom geleidelijk: de lijn buigt langzaam af en heeft geen knik.</p>`,
    meer: `<p>De lijn heeft een formule. V<sub>max</sub> is de maximale snelheid:</p>
<p class="uh-som">v = V<sub>max</sub> · [S] / (K<sub>m</sub> + [S])</p>
<p>K<sub>m</sub> is de concentratie substraat waarbij de snelheid precies de <b>helft</b> van het maximum is. Vul maar in: [S] = K<sub>m</sub> geeft een half. Bij [S] = 9 · K<sub>m</sub> zit je op 9/10, dus 90 %.</p>
<p>Een kleine K<sub>m</sub> betekent dat het enzym al bij weinig substraat goed gevuld is. Het maximum zelf bereik je nooit helemaal. Je komt er alleen steeds dichter bij.</p>`,
    voorkennis: [{ stap: 'ez-snelheid', tekst: 'Stap: Reactiesnelheid', waarom: 'Daar staat hoe je de snelheid uit een grafiek haalt.' }]
  },
  'ez-structuur': {
    snap: `<p>Het gaat steeds om dezelfde keten. Je kijkt alleen steeds van verder weg.</p>
<div data-uh-anim="enzym-snoer-vouwen"></div>
<ol><li><b>Primair:</b> welke aminozuren, in welke volgorde?</li><li><b>Secundair:</b> welke krul of plaat vormt een stukje keten?</li><li><b>Tertiair:</b> hoe ligt de hele keten in de ruimte?</li></ol>
<p>Let op waar de bindingen zitten. De krul wordt vastgehouden door de keten zelf (C=O en N–H). De knoedel wordt vastgehouden door de zijgroepen.</p>`,
    meer: `<p>Sommige enzymen hebben nog een vierde niveau: de <b>quaternaire structuur</b>. Dan werken twee of meer eiwitketens samen als één geheel.</p>
<p>HIV-protease, het enzym uit een eerdere stap, is daar een voorbeeld van. Het bestaat uit twee precies gelijke ketens van elk 99 aminozuren. Het actieve centrum ligt op de grens. Elke keten levert de helft. Eén losse keten kan dus niets.</p>
<p>Het virus hoeft zo maar één keten in zijn erfelijk materiaal te zetten en krijgt toch een groot enzym.</p>`,
    voorkennis: [{ naar: '../biochemie/index.html', tekst: 'Chemie van het leven', waarom: 'Daar worden aminozuren en peptidebindingen stap voor stap opgebouwd.' }]
  },
  vervolg: [
    { naar: '../../biologie/eiwitten-in-de-cel/index.html', tekst: 'Eiwitten in de cel', waarom: 'Daar zie je hoe de cel eiwitten vouwt, verplaatst en afbreekt.' },
    { naar: '../../biologie/dissimilatie/index.html', tekst: 'Dissimilatie', waarom: 'Daar zie je een lange keten van enzymen die energie vrijmaakt uit glucose.' },
    { naar: '../../koken/ei/index.html', tekst: 'Het ei', waarom: 'Daar zie je wat er met eiwitten gebeurt als je een ei kookt of klopt.' }
  ]
};
