/* Organische reacties — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit WALK in app.js. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js. */
import { knipAnimatie } from './knip.js';
/* Animatie (issue #2266, ronde 6) */
knipAnimatie('knip');

export const HULP = {
  't-typen': {
    snap: `<p>Je hoeft de namen niet te raden. <b>Tel</b> eerst de moleculen vóór en na de pijl en kijk dan naar C=C.</p>
<div class="tabelvak"><table><thead><tr><th>type</th><th>voor → na</th></tr></thead><tbody>
<tr><td>additie</td><td>2 → 1</td></tr><tr><td>eliminatie</td><td>1 → 2, er komt een klein molecuul vrij</td></tr>
<tr><td>kraken</td><td>1 → 2, de keten breekt</td></tr><tr><td>substitutie</td><td>2 → 2, H wordt geruild</td></tr>
<tr><td>condensatie</td><td>2 → 2, er komt water vrij</td></tr></tbody></table></div>
<p>Staat er O₂ bij de beginstoffen en ontstaan er CO₂ en H₂O, dan is het een verbranding.</p>
<p>Substitutie en condensatie lijken op elkaar. Bij een condensatie zitten in beide beginstoffen karakteristieke groepen.</p>`,
    meer: `<p>De namen komen uit het Latijn en helpen bij het onthouden.</p>
<ul><li><b>Addere</b>: toevoegen.</li><li><b>Substituere</b>: in de plaats stellen.</li><li><b>Eliminare</b>: de deur uit zetten.</li></ul>
<p>Met een paar typen kom je ver. Een chemicus die een ingewikkeld molecuul wil maken, werkt vaak van achter naar voren. Hij begint bij het product en vraagt: uit welke eenvoudigere stof kan ik dit in één stap maken? Dan weer dezelfde vraag, tot hij bij stoffen komt die je kunt kopen.</p>`,
    voorkennis: [{ naar: '../naamgeving/index.html', tekst: 'Organische naamgeving', waarom: 'Daar leer je de stofklassen herkennen die hier reageren.' }]
  },
  't-substitutie': {
    snap: `<p>Substitutie is wisselen, zoals bij voetbal: één speler eraf, één erin. Het aantal spelers blijft gelijk.</p>
<p>Het halogeenmolecuul heeft twee atomen. Het ene neemt de plaats van H in. Het andere neemt die H mee en vormt HCl of HBr. Er zijn dus altijd <b>twee</b> producten.</p>
<p>Welke producten kunnen er ontstaan? Zoek de C-atomen die echt verschillend zijn. Bij pentaan:</p>
<p class="uh-som">C1 – C2 – C3 – C4 – C5</p>
<p>C5 is van de andere kant ook C1, en C4 is ook C2. Er blijven drie plekken over: 1-, 2- en 3-chloorpentaan.</p>`,
    meer: `<p>De reactie stopt niet vanzelf na één keer. Het product heeft nog H-atomen, en ook die kunnen worden vervangen. Je krijgt een mengsel met één, twee en meer halogeenatomen. Wil je vooral het product met één halogeen, dan gebruik je een grote overmaat alkaan. De kans dat een halogeen een nog onveranderd molecuul treft, is dan het grootst.</p>
<p>Waarom is er licht nodig? Alkanen hebben sterke, apolaire bindingen. Er is geen plek waar een ander deeltje graag aanvalt. Licht splitst eerst het halogeenmolecuul in losse atomen. Die zijn zo reactief dat ze een H uit het alkaan kunnen trekken.</p>`,
    voorkennis: [{ naar: '../reactiemechanismen/index.html', tekst: 'Reactiemechanismen', waarom: 'Daar zie je stap voor stap wat het licht op gang brengt.' }]
  },
  't-additie': {
    snap: `<p>Een dubbele binding is een plek waar nog iets bij kan. Denk aan twee mensen die elkaar met beide handen vasthouden. Laten ze één hand los, dan kan elk van hen iemand anders een hand geven.</p>
<p>Een voorbeeld: hex-1-een met broom.</p>
<ol><li>Van C1=C2 gaat één van de twee bindingen open.</li><li>C1 krijgt een hand vrij en pakt een Br.</li><li>C2 ook.</li></ol>
<p class="uh-som">CH₂=CH–C₄H₉ + Br₂ → CH₂Br–CHBr–C₄H₉</p>
<p>Het product is 1,2-dibroomhexaan. De twee nieuwe atomen zitten dus altijd op de C-atomen van de oude C=C, <b>naast elkaar</b>. Er valt niets af.</p>`,
    meer: `<p>Bij een proef gebruik je meestal geen zuiver broom maar <b>broomwater</b>. Daarin zitten veel meer watermoleculen dan broommoleculen. Vaak bindt een water op de tweede plek. Er ontstaat dan vooral een stof met één Br en één OH. De oranjebruine kleur verdwijnt toch, want het broom wordt verbruikt.</p>
<p>Ook een alkaan kan broomwater ontkleuren, maar alleen langzaam en met licht. Bij de proef let je dus op de snelheid: met C=C verdwijnt de kleur direct, ook in het donker.</p>
<p>Zo kun je zelfs meten hoe onverzadigd een olie is: hoe meer broom of jood hij opneemt, hoe meer C=C.</p>`
  },
  't-hx': {
    snap: `<p>Knip het kleine molecuul in twee stukken. Het ene stuk is altijd H.</p>
<div class="tabelvak"><table><thead><tr><th>molecuul</th><th>stukken</th></tr></thead><tbody>
<tr><td>H₂</td><td>H en H</td></tr><tr><td>HBr</td><td>H en Br</td></tr><tr><td>H₂O</td><td>H en OH</td></tr></tbody></table></div>
<p>Zijn de stukken verschillend, dan kun je ze op twee manieren neerzetten. Bij hex-1-een met HBr:</p>
<ul><li>H op C1 en Br op C2: 2-broomhexaan.</li><li>Br op C1 en H op C2: 1-broomhexaan.</li></ul>
<p>Beide kunnen. Het eerste ontstaat het meest: C2 zit aan twee andere C-atomen vast, C1 aan één. Ezelsbruggetje: wie al veel H heeft, krijgt er nog een bij.</p>`,
    meer: `<p>Met H₂ maak je van olie een vast vet. In vloeibare olie zitten vetzuren met dubbele bindingen. Met een nikkelkatalysator adderen daar H₂-moleculen aan. De ketens worden recht en stapelen beter. Zo werd margarine smeerbaar gemaakt.</p>
<p>Er was een nadeel. De reactie loopt ook een beetje terug. Daarbij klapt een deel van de overgebleven dubbele bindingen om van cis naar trans. Zulke transvetten zijn slecht voor hart en vaten.</p>
<p>Tegenwoordig hardt men helemaal door, zodat er geen C=C meer over is. Dat harde vet mengt men met olie tot het smeerbaar is.</p>`,
    voorkennis: [{ stap: 't-additie', tekst: 'Stap: Additie', waarom: 'Daar staat wat er met de dubbele binding gebeurt.' }]
  },
  't-eliminatie': {
    snap: `<p>Er moet H₂O uit het molecuul. De OH is er al. De bijpassende H komt van een C-atoom <b>ernaast</b>. Waar die twee weg zijn, komt de dubbele binding.</p>
<p>Een voorbeeld: hexaan-3-ol.</p>
<ol><li>OH zit op C3.</li><li>De buren zijn C2 en C4. Hebben ze een H? Ja, allebei.</li>
<li>H van C2: de dubbele binding komt tussen C2 en C3, hex-2-een.</li>
<li>H van C4: tussen C3 en C4, hex-3-een.</li></ol>
<p>Loop dus altijd beide buren na. Zit OH aan het eind, dan is er maar één buur. En controleer of de twee uitkomsten echt verschillend zijn, door ze een naam te geven.</p>`,
    meer: `<p>Additie en eliminatie zijn dezelfde reactie in twee richtingen:</p>
<p class="uh-som">alkeen + H₂O ⇌ alkanol</p>
<p>Welke kant op gaat het? Dat stuur je met de omstandigheden. Veel water en een hoge druk: richting alkanol. Heet, met geconcentreerd zwavelzuur dat het water wegneemt: richting alkeen.</p>
<p>Zijn er twee alkenen mogelijk, dan ontstaat er van de ene vaak meer. Meestal is dat het alkeen waarbij aan de C=C de meeste andere C-atomen zitten. Dat is het stabielst.</p>
<p>In een plant werkt het ook zo: enzymen halen water uit een molecuul om een dubbele binding te maken.</p>`,
    voorkennis: [{ stap: 't-hx', tekst: 'Stap: Additie van H₂, HX en H₂O', waarom: 'Daar zie je de omgekeerde reactie.' }]
  },
  't-kraken': {
    snap: `<p>Knip een alkaan in twee stukken. Tel daarna de H-atomen. Een voorbeeld: C₁₆H₃₄ wordt een stuk met 9 C en een stuk met 7 C.</p>
<ol><li>Het alkaan met 9 C heeft 2 × 9 + 2 = 20 H nodig: C₉H₂₀.</li>
<li>Over: 34 − 20 = 14 H.</li><li>Het andere stuk is C₇H₁₄.</li></ol>
<p>Voor een alkaan met 7 C zijn 16 H nodig. Er zijn er 14. Twee tekort: precies één dubbele binding. Dus een alkeen.</p>
<p>Waarom is er tekort? Er ontstaan bij het knippen twee nieuwe uiteinden. Elk uiteinde wil een extra H, en die zijn er niet.</p>
<div data-uh-anim="knip"></div>`,
    meer: `<p>Aardolie levert te veel lange moleculen en te weinig korte. Naar stookolie is weinig vraag, naar benzine en grondstoffen voor plastic veel. Kraken lost dat op.</p>
<ul><li><b>Katalytisch kraken</b> gaat bij ongeveer 500 °C en levert vooral benzine.</li>
<li><b>Stoomkraken</b> gaat bij ruim 800 °C. De moleculen zijn minder dan een seconde in de oven. Er ontstaat vooral etheen en propeen, de bouwstenen van polyetheen en polypropeen.</li></ul>
<p>De moleculen breken op willekeurige plekken. Uit een kraker komt daarom altijd een mengsel, dat door destillatie wordt gescheiden.</p>`
  },
  't-verbranding': {
    snap: `<p>Werk in de volgorde C, H, O. O₂ komt als laatste, want alleen daar kun je O aanpassen zonder de rest te verstoren.</p>
<p>Een voorbeeld met een O-atoom in de brandstof: pentaan-1-ol, C₅H₁₂O.</p>
<ol><li><b>C:</b> 5 C, dus 5 CO₂.</li><li><b>H:</b> 12 H, dus 6 H₂O.</li>
<li><b>O:</b> rechts 5 × 2 + 6 = 16. Links zit er al 1 in de brandstof. Nog 15 nodig, dus 7½ O₂.</li>
<li>Geen halven: alles keer 2.</li></ol>
<p class="uh-som">2 C₅H₁₂O + 15 O₂ → 10 CO₂ + 12 H₂O</p>
<p>Vergeet je de O in de brandstof, dan kom je te hoog uit.</p>`,
    meer: `<p>Aan de vlam zie je of er genoeg zuurstof is. Een blauwe vlam wijst op volledige verbranding. Een gele vlam bevat gloeiende roetdeeltjes: daar was te weinig zuurstof.</p>
<p>Koolstofmonoxide is gevaarlijk omdat je het niet ziet en niet ruikt. Het bindt ruim tweehonderd keer zo sterk aan hemoglobine als zuurstof. Je bloed vervoert dan steeds minder zuurstof, ook als er genoeg lucht is. Daarom hoort er bij een geiser of kachel een CO-melder en moet er altijd verse lucht bij kunnen.</p>
<p>Hoe meer C-atomen een molecuul heeft, hoe meer O₂ het nodig heeft. Daarom roet een kaars eerder dan een gasbrander.</p>`
  },
  't-condensatie': {
    snap: `<p>Twee moleculen geven allebei een stukje op. Samen vormen die stukjes water. Op de open plek koppelen de moleculen.</p>
<p>Een voorbeeld: propaanzuur en pentaan-1-ol.</p>
<p class="uh-som">C₂H₅–CO–<b>OH</b> + <b>H</b>–O–C₅H₁₁ → C₂H₅–CO–O–C₅H₁₁ + H₂O</p>
<ul><li>Het zuur geeft OH op.</li><li>Het alkanol geeft H op.</li><li>De O van het alkanol wordt de brug.</li></ul>
<p>Het product is een ester: pentylpropanoaat.</p>
<p>Het verschil met additie: daar passen alle atomen in het ene product. Hier blijft er altijd een klein molecuul over.</p>`,
    meer: `<p>Hoe weet men dat het zuur de OH opgeeft en niet het alkanol? Dat zie je niet aan de vergelijking: het water is in beide gevallen gelijk.</p>
<p>Onderzoekers gebruikten een alkanol met een zwaardere soort zuurstof, ¹⁸O. Na de reactie zochten ze waar dat atoom was gebleven. Het zat in de ester en niet in het water. De brug-O komt dus van het alkanol.</p>
<p>De reactie is een evenwicht. Een beetje zwavelzuur helpt twee keer: het is katalysator en het bindt het water dat ontstaat. Daardoor schuift het evenwicht naar de kant van de ester.</p>`,
    voorkennis: [{ naar: '../naamgeving/index.html', tekst: 'Organische naamgeving', waarom: 'Daar staat hoe je de naam van een ester maakt.' }]
  },
  't-oxidatie': {
    snap: `<p>Kijk naar het C-atoom met de OH-groep en tel hoeveel <b>H-atomen</b> daaraan vastzitten. Bij elke oxidatiestap gaat er één weg.</p>
<div class="tabelvak"><table><thead><tr><th>H aan C–OH</th><th>dus</th></tr></thead><tbody>
<tr><td>2 (primair)</td><td>twee stappen</td></tr><tr><td>1 (secundair)</td><td>één stap</td></tr><tr><td>0 (tertiair)</td><td>geen reactie</td></tr></tbody></table></div>
<p>Twee voorbeelden met 6 C-atomen:</p>
<ul><li>hexaan-1-ol → hexanal → hexaanzuur</li><li>hexaan-3-ol → hexaan-3-on, en dan stopt het</li></ul>
<p>De keten blijft steeds even lang. Er verandert alleen iets aan het C-atoom met de O. Methanol heeft drie H-atomen aan dat C-atoom en doet mee als primair alkanol.</p>`,
    meer: `<p>Wil je het aldehyde overhouden, dan moet je het weghalen voordat het verder reageert. Een aldehyde heeft een lager kookpunt dan het alkanol, want het heeft geen OH-groep. Je verwarmt het mengsel zo dat het aldehyde meteen verdampt en vang het apart op. Wil je juist het zuur, dan laat je alles lang koken met een koeler erboven.</p>
<p>De kleur verraadt de reactie. Dichromaat is oranje. Tijdens de reactie ontstaan groene chroomionen. Oude blaastests van de politie werkten zo: hoe groener het buisje, hoe meer ethanol er in de adem zat.</p>
<p>In een open fles wijn doen bacteriën met zuurstof uit de lucht hetzelfde. De wijn wordt zuur.</p>`,
    voorkennis: [{ naar: '../redox/index.html', tekst: 'Redoxreacties', waarom: 'Daar staat wat een oxidator doet.' }]
  },

  vervolg: [
    { naar: '../reactiemechanismen/index.html', tekst: 'Reactiemechanismen', waarom: 'Daar zie je hoe substitutie en additie stap voor stap verlopen.' },
    { naar: '../polymeren/index.html', tekst: 'Polymeren', waarom: 'Daar worden additie en condensatie gebruikt om kunststoffen te maken.' },
    { naar: '../industriele-chemie/index.html', tekst: 'Industriële chemie', waarom: 'Daar vergelijk je hoeveel van de atomen bij elk reactietype in het product komt.' }
  ]
};
