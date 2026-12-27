/* Bloedsomlooplab – uitleg per onderwerp, stap voor stap.
   Leerdoelen naar Vivo Biologie 2 kgt, hoofdstuk 8 (Hart en bloedvaten), plus gaswisseling uit 9.3.
   fig: naam van een tekening uit TK.fig, of 'plaat' (het schema; opties: stroom, hl, nummers, namen).
   niv: (mag weg) stap alleen voor deze niveaus, bijvoorbeeld 'k tl'. */
// Zelfcheck: dezelfde stroomrichting vóór en na het zichtbaar maken van de zuurstoftoestand.
function bloedsomloopRichtingBeeld(kleur) {
  var a = kleur ? '#2464ab' : '#333333', b = kleur ? '#ac2438' : '#333333';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 226" role="img" aria-label="Schema: pijl A van rechterkamer naar longen; pijl B van longen naar linkerboezem.' + (kleur ? ' A zuurstofarm, B zuurstofrijk.' : '') + '" style="width:100%;max-width:420px;height:auto;display:block;margin:8px 0">' +
  '<rect x="22" y="12" width="296" height="48" rx="8" fill="#eef0f2" stroke="#333333" stroke-width="2"/><text x="170" y="41" font-size="17" font-weight="bold" text-anchor="middle" fill="#222222">Longen</text>' +
  '<rect x="22" y="164" width="296" height="52" rx="8" fill="#eef0f2" stroke="#333333" stroke-width="2"/><path d="M170 165V192" stroke="#333333" stroke-width="2"/><g fill="#222222" font-size="15" text-anchor="middle"><text x="96" y="186">Rechterkamer</text><text x="244" y="186">Linkerboezem</text><text x="170" y="207" font-weight="bold">Hart</text></g>' +
  '<path d="M96 164V61" stroke="' + a + '" stroke-width="8" fill="none"/><path d="M244 61V164" stroke="' + b + '" stroke-width="8" fill="none"/>' +
  '<path d="M84 91L96 71L108 91Z" fill="' + a + '"/><path d="M232 133L244 153L256 133Z" fill="' + b + '"/>' +
  '<g fill="#222222" font-size="18" font-weight="bold"><text x="48" y="119">A</text><text x="276" y="119">B</text></g></svg>';
}
window.UITLEG = [
{
  id: 'nodig', nr: '8.1', kort: 'Waarom?', titel: 'Hoe krijgt elk deel van je lichaam wat nodig is?',
  leerdoelen: ['uitleggen waarvoor organismen een bloedsomloop hebben.', 'uitleggen hoe het bloed op alle plaatsen in je lichaam komt.', 'benoemen dat het ademhalingsstelsel, het verteringsstelsel en het bloedvatenstelsel samenwerken.'],
  stappen: [
    {id: 'rond', titel: 'Bloed gaat rond', fig: 'plaat', opt: {stroom: 'alles'},
      tekst: '<p>Je hart pompt bloed door een groot netwerk van buizen: je <b>bloedvaten</b>. Zo komt het bloed overal in je lichaam. Daarna komt het weer terug bij je hart.</p><p>Daarom heet dit de <b>bloedsomloop</b>. De bloedsomloop bestaat uit drie delen: het <b>hart</b>, de <b>bloedvaten</b> en het <b>bloed</b>.</p>'},
    {id: 'waarom', titel: 'Waarom heb je een bloedsomloop?', fig: 'stelsels',
      tekst: '<p>Al je cellen hebben <b>zuurstof</b> en <b>voedingsstoffen</b> nodig. Ze maken ook <b>afvalstoffen</b> en koolstofdioxide. Die moeten weg.</p><p>Je lichaam is groot. Stoffen komen niet vanzelf bij elke cel. Het bloed brengt ze erheen en neemt het afval mee.</p><p class="kader">Een pantoffeldiertje bestaat uit één cel. Het heeft geen bloedsomloop nodig: stoffen gaan direct de cel in en uit.</p>'},
    {id: 'stelsels', titel: 'Stelsels werken samen', fig: 'stelsels',
      tekst: '<ul><li>Het <b>ademhalingsstelsel</b> neemt zuurstof op in het bloed. Koolstofdioxide adem je uit.</li><li>Het <b>verteringsstelsel</b> neemt voedingsstoffen op in het bloed.</li><li>Het <b>bloedvatenstelsel</b> brengt die stoffen naar alle cellen, bijvoorbeeld naar je spieren.</li><li>In de spiercellen komt energie vrij. Dan kun je bewegen. De afvalstoffen gaan terug het bloed in.</li><li>De <b>nieren</b> halen afvalstoffen uit het bloed. De <b>longen</b> geven koolstofdioxide af.</li></ul>'},
    {id: 'vijf-liter', titel: '5 liter per minuut', fig: 'emmer',
      tekst: '<p>Je hart pompt elke minuut ongeveer <b>4 tot 5 liter</b> bloed rond. Bij elke slag ongeveer 70 milliliter: een klein kopje.</p><p>Je hart slaat in rust ongeveer 70 keer per minuut. 70 × 70 mL = bijna 5 liter. Het bloed is dus altijd in beweging.</p>'},
    {id: 'helpt-afweer', titel: 'Bloed helpt bij afweer', fig: 'cellen',
      tekst: '<p>Het bloed vervoert ook cellen die je gezond houden. Sommige bloedcellen eten alles op wat niet in je lichaam thuishoort. Andere maken stoffen die ziekteverwekkers onschadelijk maken.</p><p>Daar leer je meer over bij <b>Afweer</b>.</p>'}
  ]
},
{
  id: 'omloop', nr: '8.2', kort: 'Bloedsomloop', titel: 'Bloedsomloop',
  leerdoelen: ['beschrijven hoe het bloed door het lichaam stroomt.', 'de functies van aders, slagaders en haarvaten benoemen.', 'de belangrijkste aders en slagaders aanwijzen en benoemen.'],
  stappen: [
    {id: 'kleine-omloop', titel: 'De kleine bloedsomloop', fig: 'plaat', opt: {stroom: 'klein', hl: ['rechterkamer', 'longslagader', 'longen', 'longader', 'linkerboezem']},
      tekst: '<p>Het bloed gaat vanuit je hart naar je <b>longen</b> en weer terug naar je hart. Dat is maar een klein stukje. Dit heet de <b>kleine bloedsomloop</b>.</p><p>Route: rechterkamer → longslagader → longen → longader → linkerboezem.</p>' +
        '<p><b>Slagader of ader? Volg de pijl, niet de kleur.</b> Gaat de pijl van het hart weg, dan is het een slagader. Gaat de pijl terug naar het hart, dan is het een ader. Bekijk in dit eenvoudige routeschema eerst A en B zonder kleur.</p>' +
        bloedsomloopRichtingBeeld(false) + '<p>Welke pijl hoort bij de longslagader?</p><details class="kader"><summary>Bekijk het antwoord en de zuurstoftoestand</summary>' +
        bloedsomloopRichtingBeeld(true) + '<p><b>A is de longslagader:</b> van het hart naar de longen, met <span class="arm">zuurstofarm</span> bloed. <b>B is de longader:</b> van de longen terug naar het hart, met <span class="rijk">zuurstofrijk</span> bloed. De pijlen zijn ongewijzigd. De kleur vertelt hoeveel zuurstof het bloed bevat, niet of het een slagader of ader is.</p></details>'},
    {id: 'grote-omloop', titel: 'De grote bloedsomloop', fig: 'plaat', opt: {stroom: 'groot'},
      tekst: '<p>Het bloed gaat vanuit je hart naar <b>alle andere organen</b> en daarna terug naar je hart. Dit heet de <b>grote bloedsomloop</b>.</p><p>Route: linkerkamer → aorta → een orgaan → holle ader → rechterboezem.</p><p class="kader">De kleine en de grote bloedsomloop samen heten de <b>dubbele bloedsomloop</b>. Het bloed komt bij één rondje twee keer door je hart.</p>'},
    {id: 'rijk-en-arm', titel: 'Zuurstofrijk en zuurstofarm', fig: 'plaat', opt: {stroom: 'alles'},
      tekst: '<p>In je <b>longen</b> komt zuurstof in het bloed. Koolstofdioxide gaat eruit. Het bloed is nu <span class="rijk">zuurstofrijk</span>.</p><p>In de <b>organen</b> geeft het bloed zuurstof af aan de cellen. Het neemt koolstofdioxide op. Het bloed is nu <span class="arm">zuurstofarm</span>.</p><p>In tekeningen is zuurstofrijk bloed meestal <span class="rijk">rood</span> en zuurstofarm bloed <span class="arm">blauw</span>. Echt bloed is altijd rood.</p>'},
    {id: 'drie-vaten', titel: 'Slagaders, haarvaten en aders', fig: 'netwerk',
      tekst: '<p>Er zijn drie soorten bloedvaten.</p><ul><li><b>Slagaders</b> vervoeren bloed <b>van het hart naar</b> de organen.</li><li><b>Haarvaten</b> zijn heel dunne bloedvaten <b>in</b> de organen. Ze vormen een netwerk. Hier worden stoffen afgegeven en opgenomen.</li><li><b>Aders</b> vervoeren bloed <b>uit</b> de organen <b>terug naar het hart</b>.</li></ul>'},
    {id: 'langzaam', titel: 'Langzaam door de haarvaten', fig: 'netwerk',
      tekst: '<p>Kijk naar de bloedcellen. In de slagader stromen ze <b>snel</b>. In de haarvaten stromen ze <b>langzaam</b> en achter elkaar.</p><p>Hoe kan dat? Eén slagader splitst in heel veel haarvaten. Elk haarvat is heel dun, maar <b>samen</b> hebben ze veel meer ruimte dan de slagader. Het bloed verdeelt zich en gaat langzamer.</p><p>Dat is handig: zo is er genoeg tijd om stoffen uit te wisselen met de cellen. In de ader komt het bloed weer bij elkaar. Daar stroomt het weer sneller.</p>'},
    {id: 'bouw-vaten', titel: 'Hoe zien ze eruit?', fig: 'vaten',
      tekst: '<ul><li>Een <b>slagader</b> heeft een dikke, stevige wand met spierweefsel en elastisch weefsel. De wand rekt uit bij elke hartslag en veert weer terug. Zo stroomt het bloed verder. Bij je pols en je hals voel je de golf van het bloed: je <b>polsslag</b>.</li><li>Een <b>haarvat</b> heeft een wand van maar één laag platte cellen. Zo kunnen stoffen er makkelijk doorheen.</li><li>Een <b>ader</b> heeft een dunne wand en een grote holte. In aders zitten <b>kleppen</b>.</li></ul>'},
    {id: 'aderkleppen', titel: 'Kleppen in de aders', fig: 'klepader',
      tekst: '<p>De meeste aders vervoeren bloed omhoog, tegen de zwaartekracht in. Bijvoorbeeld uit je benen.</p><p><b>Kleppen</b> in de aders zorgen dat het bloed niet terug kan stromen. Stroomt het bloed omhoog, dan gaan de kleppen open. Zakt het terug, dan gaan ze dicht.</p><p class="kader">Een giraf heeft zeven kleppen in zijn halsader. Zo stroomt het bloed niet naar zijn kop als hij drinkt.</p>'},
    {id: 'namen', titel: 'Namen van bloedvaten', fig: 'plaat', opt: {namen: true},
      tekst: '<p>Elk orgaan heeft een eigen slagader en ader. Je herkent ze aan hun naam.</p><div class="tabelwrap"><table class="tabel"><tr><th>bloedvat</th><th>naam</th><th>voorbeeld</th></tr><tr><td>slagader</td><td>naar het orgaan <b>waar het bloed naartoe</b> stroomt</td><td>nierslagader</td></tr><tr><td>ader</td><td>naar het orgaan <b>waar het bloed vandaan</b> komt</td><td>longader</td></tr></table></div><p><b>Uitzonderingen:</b> de <b>aorta</b>, de <b>holle ader</b> en de <b>poortader</b>.</p>', ttekst: {bb: '<p>Elk orgaan heeft een eigen slagader en ader. Een slagader heet naar het orgaan waar het bloed <b>naartoe</b> stroomt. Een ader heet naar het orgaan waar het bloed <b>vandaan</b> komt.</p><p>Voorbeeld: de <b>longslagader</b> gaat naar de longen. De <b>longader</b> komt van de longen.</p><p><b>Uitzonderingen:</b> de <b>aorta</b> en de <b>holle ader</b>.</p>'}},
    {id: 'uitzonderingen', titel: 'Uitzonderingen', fig: 'plaat', opt: {hl: ['longslagader', 'longader', 'poortader', 'aorta', 'holle-ader']},
      tekst: '<p>Het bloed in slagaders is meestal zuurstofrijk. Het bloed in aders is meestal zuurstofarm. Twee uitzonderingen:</p><ul><li>de <b>longslagader</b> bevat <span class="arm">zuurstofarm</span> bloed;</li><li>de <b>longader</b> bevat <span class="rijk">zuurstofrijk</span> bloed.</li></ul><p>In aders zit meestal ook meer koolstofdioxide dan in slagaders.</p><p>De <b>poortader</b> is bijzonder: hij vervoert bloed vol voedingsstoffen van de darm naar de lever. Het bloed gaat dus eerst naar de lever en pas daarna terug naar het hart.</p>', ttekst: {bb: '<p>Het bloed in slagaders is meestal zuurstofrijk. Het bloed in aders is meestal zuurstofarm. Twee uitzonderingen:</p><ul><li>de <b>longslagader</b> bevat <span class="arm">zuurstofarm</span> bloed;</li><li>de <b>longader</b> bevat <span class="rijk">zuurstofrijk</span> bloed.</li></ul>'}}
  ]
},
{
  id: 'hart', nr: '8.3', kort: 'Hart', titel: 'Hart',
  leerdoelen: ['de functie en de onderdelen van het hart benoemen.', 'beschrijven hoe bloed door het hart stroomt.', 'de functie van kransslagaders en kransaders benoemen.'],
  stappen: [
    {id: 'holle-spier', titel: 'Een holle spier', fig: 'hart', opt: {hl: ['rechterboezem', 'linkerboezem', 'rechterkamer', 'linkerkamer']},
      tekst: '<p>Je hart ligt in je <b>borstholte</b>, tussen je longen. Het is een holle spier, zo groot als je vuist.</p><p>Je hart heeft vier ruimtes: twee <b>boezems</b> (boven) en twee <b>kamers</b> (onder). De boezems pompen het bloed naar de kamers. De kamers pompen het bloed door slagaders naar alle organen.</p><p class="let-op"><b>Let op!</b> In een tekening van het hart staan de linkerboezem en de linkerkamer aan de <b>rechterkant</b>. Je kijkt naar iemand die tegenover je staat.</p>'},
    {id: 'dikke-wanden', titel: 'Dikke wanden', fig: 'hart', opt: {hl: ['wand', 'linkerkamer']},
      tekst: '<p>De kamers hebben dikke, gespierde wanden. Er is veel kracht nodig om het bloed rond te pompen.</p><p>De wand van de <b>linkerkamer</b> is het dikst. De linkerkamer pompt het bloed door je hele lichaam. De rechterkamer pompt het alleen naar de longen, vlakbij.</p>'},
    {id: 'hartkleppen', titel: 'Kleppen in het hart', fig: 'hart', opt: {hl: ['hartklep', 'halvemaanklep']},
      tekst: '<ul><li>Tussen de boezems en de kamers zitten <b>hartkleppen</b>. Als de kamers samentrekken, zorgen ze dat het bloed niet terug kan naar de boezems.</li><li>Waar het bloed de kamers uitgaat, zitten de <b>halvemaanvormige kleppen</b>. Zij zorgen dat het bloed na het pompen niet terugstroomt naar de kamers.</li></ul><p>Door de kleppen stroomt het bloed maar één kant op.</p>'},
    {id: 'weg-door-hart', titel: 'De weg door het hart', fig: 'hart', opt: {route: true},
      tekst: '<p>Volg de bloedcel:</p><ol class="ol-steps" style="padding-left:1.3em"><li>holle ader</li><li>rechterboezem</li><li>rechterkamer</li><li>longslagader → longen</li><li>longaders</li><li>linkerboezem</li><li>linkerkamer</li><li>aorta → lichaam</li></ol><p>Tussen de longslagader en de longader zit het bloed in de longen.</p>'},
    {id: 'hartslag-stappen', titel: 'Een hartslag in drie stappen', fig: 'hart', opt: {cyclus: true, traag: true},
      tekst: '<ol class="ol-steps" style="padding-left:1.3em"><li><b>De boezems trekken samen.</b> De hartkleppen staan open. Het bloed stroomt naar de kamers.</li><li><b>De kamers trekken samen.</b> De hartkleppen gaan dicht. De halvemaanvormige kleppen worden opengeduwd. Het bloed gaat de longslagader en de aorta in.</li><li><b>Het hart ontspant.</b> De halvemaanvormige kleppen gaan dicht. De hartkleppen gaan open. Bloed stroomt de boezems in.</li></ol><p>Het aantal keer dat dit per minuut gebeurt, is je <b>hartslag</b>.</p>'},
    {id: 'polsslag', titel: 'Hartslag en polsslag', fig: 'pols',
      tekst: '<p>Waar een slagader vlak onder je huid ligt, voel je je hart kloppen. Bijvoorbeeld bij je pols. Dat is je <b>polsslag</b>.</p><p>In rust is de hartslag bij de meeste mensen tussen de <b>60 en 100</b> slagen per minuut.</p><p>Als je je inspant, hebben je spieren meer zuurstof en voedingsstoffen nodig. Je hart klopt dan sneller. Ook bij ziekte of stress, en als iemand rookt, alcohol drinkt of drugs gebruikt, gaat de hartslag omhoog.</p><p class="kader">Meten: tel 15 seconden je polsslag. Doe dat keer 4.</p>'},
    {id: 'kransvaten', titel: 'Kransslagaders en kransaders', fig: 'krans',
      tekst: '<p>De hartspier werkt je hele leven. Hij heeft zelf ook steeds zuurstof en voedingsstoffen nodig.</p><p>De <b>kransslagaders</b> brengen die aan. Het zijn twee aftakkingen van de aorta, vlak bij het hart. Ze vertakken zich in haarvaten in de hartspier.</p><p>De <b>kransaders</b> voeren koolstofdioxide en afvalstoffen af.</p>'},
    {id: 'verkalking', titel: 'Aderverkalking en hartinfarct', fig: 'verkalking',
      tekst: '<p>Bij <b>aderverkalking</b> plakken stukjes vet aan de binnenkant van een bloedvat. Het bloedvat wordt steeds nauwer. Soms zit het helemaal dicht door een bloedprop.</p><p>Gebeurt dat in een kransslagader, dan krijgt een deel van de hartspier geen zuurstof meer. Dat deel sterft af. Dat is een <b>hartinfarct</b> (hartaanval). Het hart kan daardoor onregelmatig gaan pompen of zelfs stoppen.</p><p>Roken en ongezond eten vergroten de kans op aderverkalking.</p>'}
  ]
},
{
  id: 'bloed', nr: '8.4', kort: 'Bloed', titel: 'Bloed',
  leerdoelen: ['benoemen waar bloed uit bestaat.', 'functies van de verschillende bestanddelen van bloed benoemen.', 'uitleggen hoe zuurstof door het bloed wordt vervoerd.'],
  stappen: [
    {id: 'bestanddelen', titel: 'Waar bestaat bloed uit?', fig: 'micro',
      tekst: '<p>Een volwassene heeft gemiddeld <b>5 liter</b> bloed. Dat is ongeveer 7% van je lichaamsgewicht.</p><p>Bloed bestaat uit vier bestanddelen:</p><ul><li><b>bloedplasma</b> (de vloeistof)</li><li><b>rode bloedcellen</b></li><li><b>witte bloedcellen</b></li><li><b>bloedplaatjes</b></li></ul>'},
    {id: 'hoeveel', titel: 'Hoeveel van elk?', fig: 'buis',
      tekst: '<p>Laat je bloed een tijdje staan, dan zakken de cellen naar beneden.</p><ul><li>Iets meer dan de helft (<b>55%</b>) is <b>bloedplasma</b>: een lichtgele vloeistof.</li><li>De rest (<b>45%</b>) zijn bloedcellen en bloedplaatjes. Daarvan is <b>99%</b> rode bloedcel.</li></ul><p>Rode bloedcellen zijn er dus het meest. Daarna bloedplaatjes, en witte bloedcellen het minst.</p>'},
    {id: 'wat-doen', titel: 'Wat doen ze?', fig: 'cellen',
      tekst: '<ul><li><b>Rode bloedcellen</b> vervoeren zuurstof. Ze zijn plat en rond, met een deuk in het midden. Ze zijn buigzaam en hebben geen kern.</li><li><b>Witte bloedcellen</b> bestrijden ziekteverwekkers. Ze hebben een kern en kunnen van vorm veranderen. Zo kunnen ze door de wand van een haarvat naar buiten.</li><li><b>Bloedplaatjes</b> helpen bij de bloedstolling. Het zijn geen hele cellen, maar stukjes van grote cellen uit het beenmerg.</li><li><b>Bloedplasma</b> is voor 90% water. Het vervoert voedingsstoffen, afvalstoffen en hormonen.</li></ul><p>De meeste bloedcellen en bloedplaatjes worden gemaakt in het <b>rode beenmerg</b> in je botten.</p>'},
    {id: 'stolling', titel: 'Bloedstolling', fig: 'stolling',
      tekst: '<ol class="ol-steps" style="padding-left:1.3em"><li>Er komt bloed uit de wond.</li><li>Bloedplaatjes plakken vast aan de wand van de wond.</li><li>Er ontstaat een prop van bloedplaatjes. Dit stopt de bloeding.</li><li>Bloedplaatjes geven stofjes af. Daardoor ontstaan eiwitdraden. De draden trekken samen. Zo ontstaat een korstje.</li></ol><p>Het korstje sluit de wond af. Zo komen er minder snel bacteriën in je lichaam.</p>'},
    {id: 'hemoglobine', titel: 'Zo reist zuurstof mee', fig: 'hemo',
      tekst: '<p>In rode bloedcellen zit de stof <b>hemoglobine</b>. Hemoglobine bevat ijzer en geeft bloed de rode kleur.</p><p>In de longen gaat zuurstof aan de hemoglobine vastzitten. Via het hart en de grote bloedsomloop komt de zuurstof bij alle organen. Daar laat de zuurstof weer los.</p><p>Met zuurstof is bloed <b>helderrood</b>. Zonder zuurstof is het <b>donkerrood</b>.</p><p class="kader">Bij <b>bloedarmoede</b> zit er te weinig hemoglobine in het bloed. Het bloed kan dan niet genoeg zuurstof vervoeren.</p>'},
    {id: 'gaswisseling', titel: 'Gaswisseling (hoofdstuk 9)', fig: 'gaswisseling',
      tekst: '<p>Rond elk longblaasje ligt een netje van haarvaten. Zuurstof gaat van het longblaasje naar het bloed. Koolstofdioxide gaat van het bloed naar het longblaasje.</p><p>In de organen gaat het andersom: zuurstof gaat van het bloed naar de cellen, koolstofdioxide van de cellen naar het bloed.</p><p>Dit uitwisselen van gassen heet <b>gaswisseling</b>.</p>'}
  ]
},
{
  id: 'transport', nr: '8.5', kort: 'Transport', titel: 'Transport van stoffen',
  leerdoelen: ['uitleggen hoe stoffen vanuit het bloed naar de cellen gaan.', 'uitleggen hoe afvalstoffen vanuit de cellen het lichaam verlaten.', 'de verschillende functies van de lever benoemen.'],
  stappen: [
    {id: 'naar-je-cellen', titel: 'Van het bloed naar je cellen', fig: 'transport',
      tekst: '<ol class="ol-steps" id="tr-lijst" style="padding-left:1.3em"></ol>'},
    {id: 'drie-vloeistoffen', titel: 'Drie vloeistoffen', fig: 'transport', opt: {stap: 6},
      tekst: '<div class="tabelwrap"><table class="tabel"><tr><th>waar?</th><th>naam</th></tr><tr><td>in een bloedvat</td><td><b>bloedplasma</b></td></tr><tr><td>tussen de cellen</td><td><b>weefselvloeistof</b></td></tr><tr><td>in een lymfevat</td><td><b>lymfe</b></td></tr></table></div><p>Het is steeds bijna dezelfde vloeistof. Hij krijgt een andere naam als hij op een andere plek is.</p>'},
    {id: 'lymfevaten', titel: 'Lymfevaten', fig: 'transport', opt: {stap: 7},
      tekst: '<p>Overal in je lichaam lopen <b>lymfevaten</b>. Ze vervoeren de vloeistof <b>lymfe</b>.</p><p>In lymfe zitten veel <b>witte bloedcellen</b>. Zij beschermen je lichaam tegen ziekteverwekkers. Rode bloedcellen zitten niet in lymfe.</p><p>Vlak bij het hart komt de lymfe weer terug in de bloedsomloop.</p>'},
    {id: 'lever', titel: 'De lever', fig: 'lever',
      tekst: '<p>Voedingsstoffen uit je maag en darmen gaan via de <b>poortader</b> naar de lever. De lever is dag en nacht actief:</p><ul><li>Ze controleert of er genoeg van bepaalde stoffen in het bloed zit. Stoffen worden opgeslagen of bijgemaakt.</li><li>Ze maakt giftige stoffen onschadelijk, zoals alcohol en medicijnen.</li><li>Ze maakt <b>gal</b> voor de spijsvertering.</li><li>Ze breekt oude rode bloedcellen af.</li></ul>'},
    {id: 'nieren', titel: 'De nieren', fig: 'nieren',
      tekst: '<p>Je nieren liggen in de buikholte, aan de kant van je rug. Ze <b>filteren</b> afvalstoffen en overtollige stoffen uit je bloed. Bijvoorbeeld zout en water.</p><p>Daar maken de nieren <b>urine</b> van. De urine gaat via de <b>urineleider</b> naar de <b>blaas</b>. Via de <b>plasbuis</b> plas je ongeveer 1,5 liter urine per dag uit.</p><p>Drink je veel, dan halen je nieren meer water uit het bloed. Je moet dan vaker plassen.</p><p class="kader">Lever en nieren zijn de twee belangrijkste organen die overbodige en schadelijke stoffen uit je bloed halen. Koolstofdioxide gaat via de longen naar buiten.</p>'}
  ]
},
{
  id: 'afweer', nr: '8.6', kort: 'Afweer', titel: 'Afweersysteem',
  leerdoelen: ['benoemen hoe je lichaam indringers afweert of uitschakelt.', 'uitleggen wat je kunt doen om ziekten te voorkomen.', 'beschrijven hoe witte bloedcellen indringers herkennen en uitschakelen.'],
  stappen: [
    {id: 'ziekteverwekkers', titel: 'Ziekteverwekkers', fig: 'verwekkers',
      tekst: '<p><b>Bacteriën</b>, <b>virussen</b> en <b>schimmels</b> kunnen je ziek maken. Het zijn ziekteverwekkers. Komen ze in je lichaam, dan heb je een <b>infectie</b>.</p><ul><li>longontsteking: door bacteriën</li><li>griep: door een virus</li><li>zwemmerseczeem: door schimmels</li></ul><p>Je lichaam beschermt je op verschillende manieren. Samen heet dat het <b>afweersysteem</b>. Het heeft drie <b>verdedigingslinies</b>.</p>'},
    {id: 'linie-1', titel: 'Eerste verdedigingslinie', fig: 'linie1',
      tekst: '<p>De eerste linie zit aan de <b>buitenkant</b> van je lichaam: je <b>huid</b>, <b>slijmvliezen</b>, <b>maagzuur</b>, <b>traanvocht</b> en <b>speeksel</b>.</p><p>Ze werken tegen veel verschillende ziekteverwekkers, maar houden niet alles tegen. Je hebt deze aangeboren bescherming al vanaf je geboorte.</p>'},
    {id: 'linie-2', titel: 'Tweede verdedigingslinie', fig: 'vreetcel',
      tekst: '<p>Heb je een wondje? Dan komen ziekteverwekkers toch naar binnen. Dan komt de tweede linie in actie: <b>witte bloedcellen</b>.</p><ul><li>Sommige witte bloedcellen sluiten ziekteverwekkers in en eten ze op.</li><li>Andere herkennen cellen waar een virus in zit. Ze doden die besmette cellen.</li></ul><p>Ook de tweede linie heb je vanaf je geboorte. Hij werkt tegen alle soorten ziekteverwekkers.</p>'},
    {id: 'linie-3', titel: 'Derde verdedigingslinie', fig: 'antistoffen',
      tekst: '<p>In de derde linie maken witte bloedcellen <b>antistoffen</b>. Elke antistof past maar op één soort ziekteverwekker.</p><p>De antistoffen verspreiden zich door het bloed en maken de ziekteverwekker onschadelijk.</p><p>Het maken van antistoffen kost een paar dagen. In die tijd kun je toch een beetje ziek worden.</p>'},
    {id: 'geheugen', titel: 'Het geheugen van je afweer', fig: 'grafiek', opt: {ev: [{t: 10, soort: 'ziek', label: 'P: 1e keer'}, {t: 70, soort: 'ziek', label: 'Q: 2e keer'}], alt: 'Grafiek van de hoeveelheid antistof. Na de eerste besmetting op tijdstip P stijgt de antistof pas na een paar dagen, en niet zo hoog. Na de tweede besmetting op tijdstip Q stijgt de antistof veel sneller en veel hoger.'},
      tekst: '<p>Speciale witte bloedcellen <b>onthouden</b> hoe ze de antistof moeten maken.</p><p>Komt dezelfde ziekteverwekker nog eens binnen, soms jaren later? Dan maken ze <b>snel</b> en <b>veel</b> antistoffen. Je wordt dan niet ziek.</p><p>Zo krijg je bijvoorbeeld maar één keer in je leven waterpokken.</p>'},
    {id: 'vaccinatie', titel: 'Vaccinatie', fig: 'grafiek', opt: {ev: [{t: 10, soort: 'prik', label: 'prik'}, {t: 70, soort: 'ziek', label: 'besmetting'}], alt: 'Grafiek van de hoeveelheid antistof. Na de prik maakt het lichaam langzaam wat antistof. Bij de echte besmetting later stijgt de antistof meteen snel en hoog.'},
      tekst: '<p>Bij een <b>vaccinatie</b> (inenting) krijg je een prik met een klein beetje van een (verzwakte) ziekteverwekker. Je wordt er niet echt ziek van. Hooguit krijg je een beetje koorts of een pijnlijke plek.</p><p>Je afweersysteem maakt antistoffen en <b>onthoudt</b> hoe dat moet. Komt de echte ziekteverwekker later binnen, dan word je niet of nauwelijks ziek.</p><p class="kader">Sinds 1957 worden kinderen in Nederland ingeënt. Het is niet verplicht, maar de meeste kinderen zijn gevaccineerd. Daardoor komen kinderziekten veel minder voor.</p>'},
    {id: 'voorkomen', titel: 'Ziekten voorkomen', fig: 'hygiene',
      tekst: '<p>Je kunt zelf zorgen dat infectieziekten zich minder verspreiden:</p><ul><li>was je handen, zeker na het toilet;</li><li>hoest in je elleboog;</li><li>gebruik papieren zakdoekjes;</li><li>werk hygiënisch als je eten klaarmaakt.</li></ul>'}
  ]
},
{
  id: 'ehbo', nr: '8.7', nrVwo: '', kort: 'EHBO', titel: 'Extra: Eerste hulp bij ongelukken',
  leerdoelen: ['uitleggen hoe je kleine ongevallen (zelf) behandelt.', 'uitleggen hoe je moet handelen bij een ongeval.', 'uitleggen welke hulpmiddelen je gebruikt bij een ongeval.'],
  stappen: [
    {id: 'kleine-ongelukjes', titel: 'Kleine ongelukjes', fig: 'bloedneus',
      tekst: '<p>Bij een omgezwikte enkel, een bloedneus of een schaafwond kun je het meestal zelf oplossen. De gratis <b>EHBO-app</b> van het Rode Kruis helpt je daarbij.</p><p><b>Bloedneus:</b> ga zitten met je hoofd een beetje <b>voorover</b>. Knijp je neus dicht onder het neusbeen, op het zachte deel. Doe dat ongeveer tien minuten. Houd je hoofd <b>niet</b> achterover: dan loopt het bloed je keel in.</p>'},
    {id: 'vier-stappen', titel: 'Vier vaste stappen', fig: 'ehbo4',
      tekst: '<ol class="ol-steps" style="padding-left:1.3em"><li><b>Zorg voor veiligheid.</b> Je eigen veiligheid komt altijd eerst.</li><li><b>Beoordeel de toestand van het slachtoffer.</b> Luister, kijk, voel en ruik.</li><li><b>Is het ernstig? Bel 1-1-2</b>, ook bij twijfel. Doe dit vóór je verder helpt. Zet de luidspreker aan.</li><li><b>Verleen eerste hulp.</b> Verplaats het slachtoffer niet. Volg de adviezen van de meldkamer.</li></ol>'},
    {id: 'snijwond', titel: 'Een kleine snijwond', fig: 'snijwond',
      tekst: '<ol class="ol-steps" style="padding-left:1.3em"><li>Spoel de wond schoon met water.</li><li>Maak de huid rondom de wond schoon met een ontsmettingsmiddel.</li><li>Trek de wondranden naar elkaar toe met hechtstrips.</li><li>Bedek de wond met steriel verband.</li><li>Twijfel je? Neem contact op met de huisarts.</li></ol>'},
    {id: 'verbanddoos', titel: 'De verbanddoos', fig: 'verbanddoos',
      tekst: '<ul><li><b>Pleisters:</b> wondpleister, kleefpleister (om verband vast te plakken) en hechtstrips.</li><li><b>Verband:</b> steriel gaas dat niet aan de wond plakt, snelverband en een zwachtel.</li><li><b>Pincet:</b> om een splinter of teek eruit te halen.</li><li><b>Verbandschaar:</b> met een scherpe en een stompe punt.</li><li><b>Ontsmettingsmiddel</b>, zoals jodium: doodt ziekteverwekkers bij de wond.</li></ul>'},
    {id: 'aed', titel: 'Een AED gebruiken', fig: 'aed',
      tekst: '<p>Reageert een slachtoffer helemaal niet? Dan is hij <b>bewusteloos</b>. Bel direct 1-1-2 en zet de luidspreker aan. Laat iemand anders een <b>AED</b> halen.</p><p>Een AED herkent storingen in de hartslag. Bij een hartstilstand geeft hij het hart een elektrische schok. Hij test altijd eerst of een schok nodig is. Het apparaat vertelt precies wat je moet doen.</p><p class="kader">Wil je leren reanimeren? Volg dan een reanimatiecursus.</p>'}
  ]
}
];
