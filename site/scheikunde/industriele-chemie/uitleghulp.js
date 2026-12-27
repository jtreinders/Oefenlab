/* Industriële chemie — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit WALK in app.js. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js. */
import { startAnimatie } from './opstarten.js';
import { stapAnimatie } from './stap-voor-stap.js';
/* Animaties (issue #2266, ronde 6) */
startAnimatie('opstarten');
stapAnimatie('stap-voor-stap');

export const HULP = {
  'b-schema': {
    snap: `<p>Een blokschema is een plattegrond. Je ziet geen buizen of ketels, alleen <b>wat er gebeurt</b> en <b>wat waarheen gaat</b>.</p>
<p>Lees het met je vinger, van links naar rechts. Stel bij elk blok twee vragen.</p>
<ul><li>Wat gaat erin?</li><li>Wat gebeurt er met die stoffen?</li></ul>
<p>Het verschil tussen de twee soorten blokken:</p>
<div class="tabelvak"><table><thead><tr><th>blok</th><th>verandert</th></tr></thead><tbody>
<tr><td>reactor</td><td>de stoffen: oude verdwijnen, nieuwe ontstaan</td></tr>
<tr><td>scheiding</td><td>alleen de verdeling: elke stof gaat zijn eigen pijl in</td></tr></tbody></table></div>
<p>Na een reactor zit dus alles nog door elkaar: het product, maar ook wat niet heeft gereageerd.</p>`,
    meer: `<p>Een scheiding werkt altijd met een <b>verschil in eigenschap</b>. Zoek dat verschil, dan weet je welke methode past.</p>
<div class="tabelvak"><table><thead><tr><th>verschil in</th><th>methode</th></tr></thead><tbody>
<tr><td>kookpunt</td><td>destilleren of condenseren</td></tr><tr><td>oplosbaarheid</td><td>extraheren, absorberen</td></tr>
<tr><td>deeltjesgrootte</td><td>filtreren</td></tr><tr><td>dichtheid</td><td>bezinken, centrifugeren</td></tr></tbody></table></div>
<p>In een echte fabriek kost het scheiden vaak meer energie en geld dan de reactie zelf. Daarom kiest een ontwerper soms een reactie met iets minder opbrengst, als het product daarna makkelijker te scheiden is.</p>`
  },
  'b-continu': {
    snap: `<p>Vergelijk twee manieren om pannenkoeken te bakken.</p>
<ul><li><b>Batch:</b> je doet beslag in de pan, wacht, haalt de pannenkoek eruit en begint opnieuw. Tussendoor staat de pan leeg.</li>
<li><b>Continu:</b> een lopende band. Er gaat steeds beslag op en er komen steeds pannenkoeken af. De band staat nooit stil.</li></ul>
<div class="tabelvak"><table><thead><tr><th>batch</th><th>continu</th></tr></thead><tbody>
<tr><td>kleine hoeveelheden</td><td>heel grote hoeveelheden</td></tr>
<tr><td>vandaag dit, morgen iets anders</td><td>altijd hetzelfde product</td></tr></tbody></table></div>
<p>Het gaat dus om de vraag: wil je veel van één ding, of een beetje van veel dingen?</p>`,
    meer: `<p>Een continue fabriek draait dag en nacht, soms jaren achter elkaar. Stilleggen is duur. Alles moet afkoelen, en bij het opstarten klopt de temperatuur pas na uren of dagen. Het product van die tijd is vaak niet goed genoeg.</p>
<p>Als hij draait, is hij heel gelijkmatig. Op elke plek zijn temperatuur en concentratie steeds hetzelfde. Bij een batch verandert alles tijdens de reactie.</p>
<p>Voor medicijnen heeft een batch een ander voordeel. Elke portie krijgt een nummer. Is er iets mis, dan weet de fabrikant precies welke doosjes terug moeten.</p>`
  },
  'b-recycling': {
    snap: `<p>Waarom reageert niet alles in één keer? Bij een evenwicht loopt de reactie ook terug. Er blijft altijd een deel van de beginstoffen over.</p>
<p>Reken mee met verzonnen getallen. Per doorgang reageert 20%, en je begint met 100 moleculen.</p>
<ul><li>ronde 1: 20 reageren, 80 over</li><li>ronde 2: 16 reageren, 64 over</li><li>ronde 3: ongeveer 13 reageren, 51 over</li></ul>
<p>Na drie rondes is al bijna de helft omgezet. Na tien rondes is dat bijna 90%.</p>
<p>In de fabriek gaat er intussen steeds nieuwe grondstof bij. De lege plekken worden dus direct aangevuld.</p>`,
    meer: `<p>Recycling heeft een valkuil. In de grondstof zit altijd een beetje van een stof die niet meedoet. Lucht bevat bijvoorbeeld ook argon. Dat reageert niet en gaat niet weg met het product. Het draait mee in de kring, en elke ronde komt er iets bij.</p>
<p>Na een tijd zou de kring vol argon zitten. De reactor krijgt dan steeds minder van de stoffen die wel reageren.</p>
<p>De oplossing heet een <b>spui</b>: je laat steeds een klein deel van de recyclestroom weg. Je verliest daarbij ook wat grondstof. De kunst is om precies genoeg te spuien.</p>`,
    voorkennis: [{ naar: '../evenwicht/index.html', tekst: 'Chemisch evenwicht', waarom: 'Daar zie je waarom een evenwichtsreactie nooit helemaal afloopt.' }]
  },
  'b-massabalans': {
    snap: `<p>Teken in gedachten één grote doos om de hele fabriek. Kijk alleen naar de pijlen die door de wand gaan.</p>
<p class="uh-som">wat naar binnen gaat = wat naar buiten gaat</p>
<p>De recyclestroom blijft binnen de doos. Daarom tel je hem niet mee. Vergelijk het met geld dat je van je ene naar je andere broekzak doet: je wordt er niet rijker van.</p>
<p>Een voorbeeld: er gaat 30 ton per uur in en er komt 8 ton per uur bijproduct uit.</p>
<p class="uh-som">product = 30 − 8 = 22 ton per uur</p>
<p>Je kunt ook een doos om één blok tekenen. Dan telt de recyclestroom wél mee, want die gaat dan door de wand.</p>`,
    meer: `<p>Massa blijft behouden, <b>mol</b> niet. Bij A + B → C gaan er twee mol in en komt er één uit. Maak een balans dus altijd in kilogram of ton, of per soort atoom.</p>
<p>Een balans per atoomsoort is een sterk hulpmiddel. Alle C-atomen die erin gaan, moeten er ook weer uitkomen, in het product, het bijproduct of het afval. Klopt de som niet, dan is er een lek, een meetfout of een bijproduct dat niemand had opgemerkt.</p>
<p>Zo ontdekken inspecteurs ook uitstoot. Ze vergelijken wat een fabriek inkoopt met wat ze verkoopt en afvoert.</p>`
  },
  'g-rendement': {
    snap: `<p>De moeilijkheid zit in de <b>theoretische opbrengst</b>. Die reken je in drie stappen uit. Een voorbeeld: uit 100 kg NaHCO₃ maak je Na₂CO₃.</p>
<p class="uh-som">2 NaHCO₃ → Na₂CO₃ + H₂O + CO₂</p>
<ol><li><b>Kilogram naar kmol:</b> 100 / 84,01 = 1,190 kmol.</li>
<li><b>Molverhouding</b> 2 : 1, dus delen door 2: 0,595 kmol Na₂CO₃.</li>
<li><b>Kmol naar kilogram:</b> 0,595 × 105,99 = 63,1 kg.</li></ol>
<p>Meer dan 63,1 kg kan er nooit uitkomen. Krijg je in het echt 56,8 kg:</p>
<p class="uh-som">56,8 / 63,1 × 100% = 90,0%</p>
<p>Deel dus niet door de 100 kg waarmee je begon.</p>`,
    meer: `<p>Waar blijft de rest? Er zijn verschillende oorzaken, en elke oorzaak heeft een eigen oplossing.</p>
<ul><li><b>Evenwicht:</b> de reactie stopt halverwege. Haal het product weg of voer terug.</li>
<li><b>Nevenreacties:</b> een deel wordt een andere stof. Zoek een katalysator die de goede reactie voortrekt.</li>
<li><b>Verlies bij het scheiden:</b> product blijft achter in een filter of een oplossing.</li></ul>
<p>Is het rendement meer dan 100%? Dan is het product niet zuiver of niet droog. Je weegt dan ook water of een andere stof mee.</p>`,
    voorkennis: [{ naar: '../chemisch-rekenlab/index.html', tekst: 'Chemisch rekenen', waarom: 'Daar oefen je het rekenen met molverhoudingen stap voor stap.' }]
  },
  'g-atoomeconomie': {
    snap: `<p>Rendement en atoomeconomie lijken op elkaar. Het verschil zit in wat je bekijkt.</p>
<ul><li><b>Atoomeconomie</b>: wat zegt de reactievergelijking? Hoeveel van de atomen komt in het goede product, ook als alles perfect gaat?</li>
<li><b>Rendement</b>: hoe goed ging het in het echt?</li></ul>
<p>Een voorbeeld: CH₄ + Cl₂ → CH₃Cl + HCl. Je wilt CH₃Cl.</p>
<p class="uh-som">beginstoffen: 16,04 + 70,90 = 86,94 u<br>gewenst: 50,48 u<br>50,48 / 86,94 × 100% = 58,1%</p>
<p>De andere 41,9% zit in HCl. Daar kan de beste fabriek niets aan veranderen. Alleen een andere reactie helpt.</p>`,
    meer: `<p>Een bijproduct is niet altijd afval. Kun je HCl verkopen, dan mag je het bij de gewenste producten tellen. De atoomeconomie wordt dan 100%. Veel fabrieken staan daarom bij elkaar op één terrein: wat voor de een restproduct is, is voor de buurman grondstof.</p>
<p>Je kunt aan het reactietype al zien wat je mag verwachten.</p>
<ul><li>Bij een <b>additie</b> worden twee moleculen één. Alles komt in het product.</li>
<li>Bij een <b>substitutie</b> of <b>eliminatie</b> valt er altijd een stukje af.</li></ul>
<p>Kijk ook naar de grootte. Verlies je een klein molecuul naast een groot product, dan blijft de atoomeconomie hoog.</p>`,
    voorkennis: [{ naar: '../organische-reacties/index.html', tekst: 'Organische reacties', waarom: 'Daar staan additie, substitutie en eliminatie naast elkaar.' }]
  },
  'g-efactor': {
    snap: `<p>De E-factor kijkt naar de <b>vuilnisbak</b>. Hoeveel kilo gaat erin voor elke kilo product?</p>
<p>Vaak krijg je niet de massa van het afval, maar wat er in totaal in ging. Trek dan eerst het product eraf.</p>
<p>Een voorbeeld: er gaat 110 kg in en er komt 40 kg product uit.</p>
<p class="uh-som">afval: 110 − 40 = 70 kg<br>E = 70 / 40 = 1,75</p>
<p>Per kilo product is er dus 1,75 kg afval. Er is geen procentteken, en het getal kan groter zijn dan 1. Bij atoomeconomie is hoog goed. Bij de E-factor is <b>laag</b> goed.</p>`,
    meer: `<p>De twee maten hangen samen. Is de atoomeconomie 58,1% en gaat verder alles perfect, dan is er toch afval:</p>
<p class="uh-som">laagst mogelijke E = 100 / 58,1 − 1 = 0,72</p>
<p>In het echt komt daar alles bij wat niet in de vergelijking staat: oplosmiddel, een overmaat van een beginstof, spoelwater met chemicaliën, filters. Bij medicijnen is dat het grootste deel. Die worden in veel stappen gemaakt, en na elke stap wordt er gezuiverd.</p>
<p>Een laag getal is niet het hele verhaal. Een kilo zout is minder erg dan een kilo giftig afval. De E-factor telt alleen kilo's.</p>`
  },
  'g-groen': {
    snap: `<p>De maatregelen lijken een losse lijst. Je kunt ze indelen in drie vragen.</p>
<div class="tabelvak"><table><thead><tr><th>vraag</th><th>groener is</th></tr></thead><tbody>
<tr><td>Wat gaat erin?</td><td>hernieuwbaar, niet giftig</td></tr>
<tr><td>Hoe maak je het?</td><td>weinig energie, met een katalysator, in weinig stappen</td></tr>
<tr><td>Wat komt eruit?</td><td>weinig afval, een product dat later afbreekt</td></tr></tbody></table></div>
<p>Het uitgangspunt: afval <b>voorkomen</b> is beter dan afval opruimen.</p>
<p>Bij een vergelijking wint de ene route vaak niet op alle punten. Noem dan beide kanten en zeg welk punt jij het zwaarst laat wegen.</p>`,
    meer: `<p>De ideeën zijn in 1998 opgeschreven als twaalf principes. Een voorbeeld dat vaak wordt genoemd, is de pijnstiller ibuprofen.</p>
<ul><li>De oude route had zes stappen. Van de gebruikte atomen kwam ongeveer 40% in het medicijn terecht.</li>
<li>De nieuwe route heeft drie stappen, elk met een katalysator. De atoomeconomie is ongeveer 77%.</li></ul>
<p>Een ander middel is het oplosmiddel. Koffie zonder cafeïne werd vroeger gemaakt met een oplosmiddel dat schadelijk is. Nu gebruikt men vaak CO₂ onder hoge druk. Laat je de druk zakken, dan wordt het weer gas en blijft er niets achter.</p>`,
    voorkennis: [{ stap: 'g-atoomeconomie', tekst: 'Stap: Atoomeconomie', waarom: 'Daar staat hoe je twee routes met een getal vergelijkt.' }]
  },
  'v-stappen': {
    snap: `<p>Waarom vermenigvuldigen en niet het gemiddelde nemen? Volg 100 kg door de fabriek. Neem twee stappen van 50%.</p>
<ul><li>Na stap 1 is er 50 kg over.</li><li>Stap 2 geeft 50% van die <b>50 kg</b>, niet van de 100. Er blijft 25 kg over.</li></ul>
<p class="uh-som">0,50 × 0,50 = 0,25 → 25%</p>
<div data-uh-anim="stap-voor-stap"></div>
<p>Elke stap werkt met wat de vorige heeft overgelaten. De uitkomst is daarom altijd lager dan de slechtste stap.</p>
<p>Zo gaat het snel achteruit. Vijf stappen van 80%, elk op zich best goed:</p>
<p class="uh-som">0,80⁵ = 0,33 → 33%</p>`,
    meer: `<p>Een slimme ontwerper hoeft niet alles achter elkaar te doen. Stel dat je zeven stappen van 80% nodig hebt.</p>
<ul><li><b>In één rij:</b> 0,80⁷ = 0,21. Er blijft 21% over.</li>
<li><b>In twee takken:</b> je maakt twee helften los van elkaar, elk in drie stappen, en koppelt ze in de laatste stap. Elke grondstof gaat nu maar door vier stappen: 0,80⁴ = 0,41.</li></ul>
<p>Het aantal stappen is gelijk, de opbrengst bijna het dubbele. Dit heet een convergente route. Grote, ingewikkelde medicijnen worden bijna altijd zo gemaakt.</p>`,
    voorkennis: [{ stap: 'g-rendement', tekst: 'Stap: Rendement', waarom: 'Daar staat hoe je het rendement van één stap berekent.' }]
  },
  'v-recycle': {
    snap: `<p>Het sleutelidee: in een stabiele fabriek reageert er per uur <b>precies evenveel</b> als er vers bij komt. Anders zou de kring vol- of leeglopen.</p>
<p>Een voorbeeld: er komt 12 ton per uur vers bij, en per doorgang reageert 30%.</p>
<ol><li>Er moet dus 12 ton per uur reageren.</li>
<li>Die 12 ton is 30% van wat de reactor in gaat.</li>
<li>De reactor in: 12 / 0,30 = 40 ton per uur.</li>
<li>Terug: 40 − 12 = 28 ton per uur.</li></ol>
<p>Controle: van de 40 ton reageert 30%, dat is 12. De andere 28 gaat terug. Bij het mengpunt komen 12 en 28 weer samen tot 40.</p>
<p>Hoe komt een fabriek daar? Kijk hoe de kring zich vult na de start.</p>
<div data-uh-anim="opstarten"></div>`,
    meer: `<p>Hoe lager de omzetting, hoe groter de kring. Per ton vers draait er mee:</p>
<div class="tabelvak"><table><thead><tr><th>omzetting</th><th>recycle per ton vers</th></tr></thead><tbody>
<tr><td>80%</td><td>0,25 ton</td></tr><tr><td>30%</td><td>2,3 ton</td></tr><tr><td>5%</td><td>19 ton</td></tr></tbody></table></div>
<p>Dat vraagt grote buizen, sterke pompen en steeds opnieuw verwarmen en koelen. Waarom kiest men dan soms toch een lage omzetting?</p>
<p>Bij een exotherme evenwichtsreactie geeft een hogere temperatuur een lagere omzetting, maar wel een snellere reactie. Een klein beetje product per doorgang, heel vaak achter elkaar, kan per dag meer opleveren.</p>`,
    voorkennis: [{ stap: 'b-recycling', tekst: 'Stap: Recycling', waarom: 'Daar staat waarom een deel van de stoffen terug de reactor in gaat.' }]
  },

  vervolg: [
    { naar: '../evenwicht/index.html', tekst: 'Chemisch evenwicht', waarom: 'Daar zie je hoe druk en temperatuur de opbrengst van een fabriek bepalen.' },
    { naar: '../energie/index.html', tekst: 'Energie bij reacties', waarom: 'Daar reken je uit hoeveel warmte een proces kost of oplevert.' },
    { naar: '../../techniek/procesindustrielab/index.html', tekst: 'Procestechniek', waarom: 'Daar zie je de apparaten achter de blokken van het schema.' }
  ]
};
