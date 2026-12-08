/* Zuren en basen (scheikunde, vmbo-TL leerjaar 4).
   Leerdoelen: dezelfde id's en teksten als de Toetslab-bank zuren-basen.
   Gegevens (stoffen, pH, indicatoren, reacties, toepassingen, titratie) volgen
   scheikunde/zuren-basen/kern.js en gedeeld/indicatoren.js. De bewegende beelden
   komen live uit het lab Zuren en basen (niveau 4TL). */
(function () {
'use strict';
var LAB = '../scheikunde/zuren-basen/index.html';
var UITLEG = [LAB + '?tab=uitleg&niveau=4tl', 'Uitleg bij Zuren en basen'];
var OEFEN = [LAB + '?tab=oefen&niveau=4tl', 'Oefen dit bij Zuren en basen'];
var dias = [];
function dia(ld, titel, inhoud) { dias.push(Object.assign({ld: ld, titel: titel}, inhoud)); }
function vraag(ld, titel, q, a) { dia(ld, titel, {vraag: [q, a]}); }
/* Het lab live op de dia, zonder kop, docentenblok en "Over dit onderdeel". */
function live(ld, titel, tekst, tab) {
  var url = LAB + '?tab=' + tab + '&niveau=4tl';
  dia(ld, titel, {tekst: tekst, live: {
    src: url, open: url, titel: titel + ' bij Zuren en basen', h: 640, breed: true,
    kaal: 'header.top,details.docent,details.over-onderdeel'
  }});
}

/* ---------- pH ---------- */
dia('ph', 'De pH-schaal', {stap: true, punten: [
  'De pH loopt van 0 tot 14.',
  '<b>pH lager dan 7:</b> zuur. Hoe lager, hoe zuurder.',
  '<b>pH = 7:</b> neutraal, zoals zuiver water.',
  '<b>pH hoger dan 7:</b> basisch. Hoe hoger, hoe basischer.'
]});
dia('ph', 'pH van bekende oplossingen', {tabel: {kop: ['Oplossing', 'pH', 'Soort'], rijen: [
  ['zoutzuur', '1', 'zuur'], ['citroensap', '2,4', 'zuur'], ['schoonmaakazijn', '2,5', 'zuur'],
  ['gedestilleerd water', '7', 'neutraal'], ['keukenzoutoplossing', '7', 'neutraal'],
  ['ammonia', '11', 'basisch'], ['sodaoplossing', '11,5', 'basisch'], ['natronloog', '13', 'basisch']
]}});
vraag('ph', 'Welke is het zuurst?', 'Cola heeft pH 2,6. Citroensap heeft pH 2,4. Welke oplossing is het zuurst?', 'Citroensap. Hoe lager de pH, hoe zuurder.');

/* ---------- indicatoren ---------- */
dia('indicator', 'Indicatoren', {tabel: {kop: ['Indicator', 'Zuur', 'Neutraal', 'Basisch'], rijen: [
  ['blauw lakmoespapier', 'rood', 'blauw', 'blauw'],
  ['rood lakmoespapier', 'rood', 'rood', 'blauw'],
  ['fenolftaleïne', 'kleurloos', 'kleurloos', 'paars (vanaf pH 8,2–10)'],
  ['broomthymolblauw', 'geel', 'groen', 'blauw'],
  ['rodekoolsap', 'rood tot paars', 'paars/blauw', 'blauw, groen, geel']
]}, na: 'Universeel indicatorpapier geeft bij elke pH een andere kleur. Daarmee bepaal je de pH zelf.'});
dia('indicator', 'Welke indicator kies je?', {stap: true, punten: [
  'Wil je weten <b>hoe</b> zuur of basisch? Gebruik universeel indicatorpapier.',
  'Wil je alleen weten of iets <b>zuur</b> is? Gebruik blauw lakmoespapier.',
  'Wil je alleen weten of iets <b>basisch</b> is? Gebruik rood lakmoespapier of fenolftaleïne.',
  'Bij <b>titreren</b> gebruik je een indicator met een duidelijke kleuromslag, zoals fenolftaleïne of broomthymolblauw.'
]});
live('indicator', 'Test met een indicator', 'Kies een oplossing en voeg een indicator toe. Laat de klas eerst de kleur voorspellen met de tabel.', 'vrij');
vraag('indicator', 'Wat weet je nu?', 'Je doet fenolftaleïne in een oplossing. De oplossing blijft kleurloos. Is de oplossing zuur?', 'Dat weet je niet zeker. Fenolftaleïne is kleurloos bij zuur én bij neutraal. De oplossing is zuur of neutraal.');

/* ---------- eigenschappen zuren ---------- */
dia('zeig', 'Eigenschappen van zure oplossingen', {stap: true, punten: [
  'Ze bevatten <b>H⁺-ionen</b>.',
  'Ze hebben een <b>pH lager dan 7</b>.',
  'Ze <b>geleiden stroom</b>.',
  'Ze <b>reageren met onedele metalen</b>, zoals magnesium, zink en ijzer.'
], regel: 'Een zuur is een deeltje dat H⁺ kan afstaan.'});
vraag('zeig', 'Niet proeven!', 'Je mag in het lokaal nooit proeven. Noem twee andere manieren om te laten zien dat een oplossing zuur is.', 'Bijvoorbeeld: blauw lakmoespapier wordt rood (of universeel indicatorpapier geeft pH onder 7). Of: doe er een stukje magnesium in; er ontstaan gasbelletjes van waterstof.');

/* ---------- formules zuren ---------- */
dia('zform', 'Vier zuren die je moet kennen', {tabel: {kop: ['Zuur', 'Formule', 'Zit in', 'Zuurrest-ion'], rijen: [
  ['azijnzuur', 'HAc', 'azijn', 'Ac⁻ (acetaat)'],
  ['salpeterzuur', 'HNO₃', 'zure regen', 'NO₃⁻ (nitraat)'],
  ['waterstofchloride', 'HCl', 'maagsap, zoutzuur', 'Cl⁻ (chloride)'],
  ['zwavelzuur', 'H₂SO₄', 'accuzuur', 'SO₄²⁻ (sulfaat)']
]}, na: 'Alle zuren beginnen met H. Haal je de H⁺ eraf, dan blijft het zuurrest-ion over.'});
vraag('zform', 'Schrijf op je wisbordje', 'Welk zuur heeft de formule HNO₃? Welk zuurrest-ion blijft over als het zijn H⁺ heeft afgestaan?', 'Salpeterzuur. Er blijft het nitraat-ion NO₃⁻ over.');

/* ---------- oplossen van zuren ---------- */
dia('zopl', 'Een zuur lost op in water', {punten: [
  'Een zuiver zuur bestaat uit <b>moleculen</b>.',
  'In water splitst het zuur in <b>H⁺-ionen</b> en <b>zuurrest-ionen</b>.',
  'Zo ontstaat een zure oplossing.'
], som: [
  ['HCl(g) → H⁺(aq) + Cl⁻(aq)', '', 'waterstofchloride wordt zoutzuur'],
  ['HNO₃(l) → H⁺(aq) + NO₃⁻(aq)', '', 'salpeterzuur'],
  ['H₂SO₄(l) → 2 H⁺(aq) + SO₄²⁻(aq)', '', 'zwavelzuur: twee H⁺ per molecuul']
]});
vraag('zopl', 'Schrijf op je wisbordje', 'Geef de vergelijking van het oplossen van azijnzuur (HAc) in water.', 'HAc(l) → H⁺(aq) + Ac⁻(aq)');

/* ---------- geleiding ---------- */
dia('zgeleid', 'Waarom geleidt een zure oplossing?', {stap: true, punten: [
  'Stroom kan alleen door een stof als er <b>vrij bewegende geladen deeltjes</b> zijn.',
  'Zuiver waterstofchloride (gas) bestaat uit moleculen: <b>geen geleiding</b>.',
  'In zoutzuur zitten vrij bewegende <b>H⁺- en Cl⁻-ionen</b>: <b>geleiding</b>.'
]});
live('zgeleid', 'Brandt het lampje?', 'Kies zoutzuur en klik op Lampje. Kies daarna een suikeroplossing. Wissel naar het deeltjesbeeld: welke deeltjes zie je?', 'vrij');
vraag('zgeleid', 'Leg uit', 'Zuiver zwavelzuur geleidt geen stroom. Een oplossing van zwavelzuur in water wel. Hoe kan dat?', 'Zuiver zwavelzuur bestaat uit ongeladen moleculen. In water splitsen ze in H⁺- en SO₄²⁻-ionen. Die vrij bewegende ionen geleiden de stroom.');

/* ---------- elektrolyse ---------- */
dia('zelektr', 'Elektrolyse van een zure oplossing', {stap: true, punten: [
  'De positieve H⁺-ionen bewegen naar de <b>negatieve</b> elektrode.',
  'Daar worden twee H⁺-ionen samen één molecuul <b>waterstof (H₂)</b>.',
  'Je ziet gasbelletjes aan de negatieve elektrode.'
], regel: 'Bij elektrolyse van een zure oplossing ontstaat waterstof aan de negatieve elektrode.'});
vraag('zelektr', 'Plus of min?', 'Je elektrolyseert verdund zwavelzuur. Aan welke elektrode ontstaat waterstof? Waarom daar?', 'Aan de negatieve elektrode. De H⁺-ionen zijn positief en worden door de negatieve elektrode aangetrokken.');

/* ---------- etsen ---------- */
dia('etsen', 'Etsen', {punten: [
  'Bij etsen tast een zure oplossing een <b>onedel metaal</b> aan.',
  'Zo maak je bijvoorbeeld een patroon in een metalen plaat.',
  'Onedel: magnesium, zink, ijzer. <b>Edel</b> (reageert niet): koper, zilver, goud.',
  'Er ontstaat <b>waterstofgas</b>.'
], som: [['Mg(s) + 2 H⁺(aq) → Mg²⁺(aq) + H₂(g)', '', 'het metaal lost op als ionen']]});
live('etsen', 'Metaal in zuur', 'Kies zoutzuur en klik op Magnesium erin. Wat zie je? Wat gebeurt er met de H⁺-ionen in het deeltjesbeeld?', 'vrij');
vraag('etsen', 'Bol blik', 'Een blik ananas staat bol. Het beschermlaagje aan de binnenkant van het ijzeren blik is kapot. Hoe kan het blik bol gaan staan?', 'Ananas bevat zuren. Het zuur reageert met het ijzer (een onedel metaal). Daarbij ontstaat waterstofgas. Dat gas drukt het blik bol.');

/* ---------- eigenschappen basen ---------- */
dia('beig', 'Eigenschappen van basische oplossingen', {stap: true, punten: [
  'Ze bevatten een <b>base</b>: een deeltje dat H⁺ kan opnemen.',
  'Ze hebben een <b>pH hoger dan 7</b>.',
  'Ze <b>geleiden stroom</b> (bijna altijd).',
  'Ze <b>reageren met zuren</b>.'
], na: 'Basische oplossingen voelen zeepachtig aan en werken ontvettend. Ze zijn irriterend voor je huid.'});
vraag('beig', 'Klopt het?', 'Een leerling zegt: "Een basische oplossing reageert net als een zuur met magnesium." Klopt dat?', 'Nee. Onedele metalen reageren met zuren, niet met basen. Een basische oplossing reageert wél met een zuur.');

/* ---------- concentratie en pH ---------- */
dia('bconc', 'Concentratie en pH', {stap: true, punten: [
  'Hoe <b>meer base</b> in de oplossing, hoe <b>hoger</b> de pH.',
  'Verdun je een basische oplossing, dan <b>daalt</b> de pH richting 7.',
  'De pH komt nooit onder 7: er komt geen zuur bij.',
  'Voor een zure oplossing geldt het omgekeerde: verdunnen laat de pH stijgen richting 7.'
]});
live('bconc', 'Verdunnen', 'Kies natronloog en meet de pH. Klik een paar keer op Verdun 10× met water. Wat doet de pH? Komt hij onder 7?', 'vrij');
vraag('bconc', 'Lisa verdunt', 'Lisa verdunt een sodaoplossing steeds verder. Ze zegt: "Met genoeg water wordt de oplossing zuur." Klopt dat?', 'Nee. De pH daalt richting 7, maar er komt geen zuur bij. De oplossing wordt hooguit bijna neutraal.');

/* ---------- vier basen ---------- */
dia('bform', 'Vier basen die je moet kennen', {tabel: {kop: ['Base', 'Formule', 'Zit in'], rijen: [
  ['hydroxide-ion', 'OH⁻', 'gootsteenontstopper (natriumhydroxide)'],
  ['oxide-ion', 'O²⁻', 'ongebluste kalk (calciumoxide), ijzerroest'],
  ['carbonaat-ion', 'CO₃²⁻', 'soda, kalksteen, ketelsteen'],
  ['ammoniak', 'NH₃', 'ammonia']
]}});
dia('bform', 'Triviale namen', {tabel: {kop: ['Naam', 'Wat is het?', 'Notatie'], rijen: [
  ['natronloog', 'oplossing van natriumhydroxide', 'Na⁺(aq) + OH⁻(aq)'],
  ['kalkwater', 'oplossing van calciumhydroxide', 'Ca²⁺(aq) + 2 OH⁻(aq)'],
  ['ammonia', 'oplossing van ammoniak', 'NH₃(aq)'],
  ['zoutzuur', 'oplossing van waterstofchloride', 'H⁺(aq) + Cl⁻(aq)']
]}});
vraag('bform', 'Wat is de base?', 'Welk deeltje is de base in natriumcarbonaat (Na₂CO₃)? En in natriumchloride?', 'In natriumcarbonaat is CO₃²⁻ de base. Natriumchloride bevat geen base: Na⁺ en Cl⁻ nemen geen H⁺ op.');

/* ---------- ammonia en ammoniak ---------- */
dia('ammonia', 'Ammoniak of ammonia?', {stap: true, punten: [
  '<b>Ammoniak</b> (NH₃) is een gas met een scherpe geur.',
  '<b>Ammonia</b> is ammoniak opgelost in water: NH₃(aq).',
  'Ammonia is een schoonmaakmiddel uit de supermarkt.'
], regel: 'Ammoniak is de stof, ammonia is de oplossing.'});
vraag('ammonia', 'Welke bedoel je?', 'In de stal ruikt het naar mest. Welk gas ruik je: ammoniak of ammonia?', 'Ammoniak. Dat is het gas. Ammonia is de oplossing in water.');

/* ---------- zuur-basereactie ---------- */
dia('zbgedrag', 'Wat gebeurt er bij een zuur-basereactie?', {stap: true, punten: [
  'Het <b>zuur</b> staat H⁺ af.',
  'De <b>base</b> neemt H⁺ op.',
  'De H⁺-ionen gaan dus van het zuur naar de base.',
  'Wordt de pH precies 7? Dan heet het een <b>neutralisatie</b>.'
]});
live('zbgedrag', 'Zuur en base mengen', 'Kies zoutzuur. Kies natronloog bij Druppel erbij en druppel een paar keer. Volg de pH en het deeltjesbeeld: wat gebeurt er met de H⁺- en OH⁻-ionen?', 'vrij');
vraag('zbgedrag', 'Wie geeft, wie neemt?', 'Bij een reactie tussen zoutzuur en ammonia: welk deeltje staat H⁺ af, en welk deeltje neemt H⁺ op?', 'H⁺ uit zoutzuur gaat naar NH₃. NH₃ neemt H⁺ op en wordt NH₄⁺.');

/* ---------- reactievergelijkingen ---------- */
dia('zbverg', 'De vier reacties met H⁺', {som: [
  ['H⁺(aq) + OH⁻(aq) → H₂O(l)', '', 'met hydroxide'],
  ['2 H⁺(aq) + O²⁻ → H₂O(l)', '', 'met oxide'],
  ['2 H⁺(aq) + CO₃²⁻ → H₂O(l) + CO₂(g)', '', 'met carbonaat: er ontstaat gas'],
  ['H⁺(aq) + NH₃(aq) → NH₄⁺(aq)', '', 'met ammoniak']
]});
dia('zbverg', 'Stappenplan', {stap: true, som: [
  ['H⁺ Cl⁻ + Na⁺ CO₃²⁻', '', '1. Welke deeltjes zijn er?'],
  ['zuur: H⁺ · base: CO₃²⁻', '', '2. Wat is het zuur en wat is de base?'],
  ['2 H⁺(aq) + CO₃²⁻(aq) → H₂O(l) + CO₂(g)', '', '3. Schrijf de reactie op.'],
  ['Na⁺ en Cl⁻: tribune', '', '4. Ontstaat er een neerslag? Hier niet.']
]});
dia('zbverg', 'Vaste stoffen als base', {som: [
  ['2 H⁺(aq) + CaO(s) → H₂O(l) + Ca²⁺(aq)', '', 'ongebluste kalk'],
  ['2 H⁺(aq) + CaCO₃(s) → H₂O(l) + CO₂(g) + Ca²⁺(aq)', '', 'kalksteen']
], na: 'Bij een vaste base noteer je de hele stof met (s). Het positieve ion komt vrij in de oplossing.'});
vraag('zbverg', 'Schrijf op je wisbordje', 'Geef de reactievergelijking van salpeterzuur met kalkwater. Welke ionen zijn tribune-ionen?', 'H⁺(aq) + OH⁻(aq) → H₂O(l). Tribune-ionen: Ca²⁺ en NO₃⁻.');
vraag('zbverg', 'Met een neerslag', 'Je voegt verdund zwavelzuur bij barietwater (Ba²⁺ en OH⁻). Welke twee reacties gebeuren er?', 'H⁺(aq) + OH⁻(aq) → H₂O(l). En Ba²⁺ vormt met SO₄²⁻ een neerslag: Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s).');

/* ---------- toepassingen ---------- */
dia('zbtoep', 'Toepassingen', {tabel: {kop: ['Toepassing', 'Zuur', 'Base'], rijen: [
  ['waterkoker ontkalken', 'schoonmaakazijn', 'kalkaanslag (CO₃²⁻)'],
  ['verzuurde bosgrond bekalken', 'zure regen', 'ongebluste kalk (O²⁻)'],
  ['maagzuurtablet', 'maagzuur (zoutzuur)', 'calciumcarbonaat (CO₃²⁻)'],
  ['ammoniak uit stallucht halen', 'verdund zwavelzuur', 'ammoniak (NH₃)'],
  ['kunstmest maken', 'salpeterzuur', 'ammoniak (NH₃)'],
  ['gemorst zuur ontzuren', 'zoutzuur', 'natronloog (OH⁻)']
]}});
vraag('zbtoep', 'Waar komen de belletjes vandaan?', 'Je kookt schoonmaakazijn in een waterkoker met kalkaanslag. Er ontstaan belletjes. Welk gas is dat? Waarom ontstaat het?', 'Koolstofdioxide. Kalkaanslag bevat carbonaat-ionen. Die nemen H⁺ op uit de azijn: 2 H⁺ + CO₃²⁻ → H₂O + CO₂.');

/* ---------- titreren ---------- */
dia('tituit', 'Een titratie uitvoeren', {stap: true, punten: [
  'Pipetteer de oplossing die je onderzoekt in een erlenmeyer.',
  'Doe een paar druppels indicator in de erlenmeyer.',
  'Vul de buret en lees de beginstand af.',
  'Laat de vloeistof uit de buret druppelen en zwenk de erlenmeyer.',
  'Stop bij de kleuromslag en lees de eindstand af.'
], na: 'Verbruik = eindstand − beginstand.'});
dia('tituit', 'Titreer zelf', {tekst: 'Open het Titreerlab op het bord. Laat een leerling druppelen en stop precies bij de kleuromslag.', lab: ['../scheikunde/titreerlab.html', 'Naar het Titreerlab']});
vraag('tituit', 'Lees de buret af', 'De beginstand is 2,4 mL. Bij de kleuromslag is de stand 17,9 mL. Hoeveel mL heb je toegevoegd?', '17,9 − 2,4 = 15,5 mL.');
vraag('tituit', 'Welke kleuromslag?', 'In de erlenmeyer zit azijn met fenolftaleïne. In de buret zit natronloog. Welke kleuromslag zie je bij het eindpunt?', 'Van kleurloos naar (licht)paars. Zodra er net te veel natronloog is, wordt de oplossing basisch.');

dia('titrek', 'Rekenen aan een titratie', {stap: true, som: [
  ['15,0 mL natronloog', '', 'Gegeven: verbruik bij de kleuromslag.'],
  ['15,0 × 48 = 720 mg azijnzuur', '', 'Gegeven: 1 mL natronloog ≙ 48 mg azijnzuur.'],
  ['720 mg in 20,0 mL azijn', '', 'Zoveel azijn zat er in de erlenmeyer.'],
  ['720 : 20,0 = 36 mg per mL', '', 'Concentratie: 36 mg/mL = 36 g/L.'],
  ['36 × 100 = 3600 mg = 3,6 g', '', 'Per 100 mL azijn.']
], regel: 'Verbruik × mg per mL = hoeveelheid stof. Deel door het volume dat je titreerde.'});
vraag('titrek', 'Reken uit', 'Je titreert 10,0 mL huishoudammonia met zoutzuur. Het verbruik is 12,5 mL. 1 mL zoutzuur ≙ 30 mg ammoniak. Hoeveel gram ammoniak zit er per liter ammonia?', '12,5 × 30 = 375 mg in 10,0 mL. 375 : 10,0 = 37,5 mg/mL = 37,5 g/L.');

PRESENTATIELAB.add({
  id: 'zuren-basen', vak: 'scheikunde', titel: 'Zuren en basen', jaren: [4],
  omschrijving: 'pH en indicatoren, eigenschappen en formules van zuren en basen, geleiding, elektrolyse en etsen, ammonia, zuur-basereacties met reactievergelijkingen, toepassingen en titreren. Met het lab Zuren en basen live op het bord.',
  toets: 'zuren-basen',
  leerdoelen: [
    {id:'ph',t:'Je kunt aan de hand van de pH uitleggen of een oplossing zuur, neutraal of basisch is.',lab:UITLEG},
    {id:'indicator',t:'Je kunt uitleggen hoe je verschillende indicatoren gebruikt om de zuurgraad van een oplossing te bepalen.',lab:UITLEG},
    {id:'zeig',t:'Je kunt vier algemene eigenschappen van zure oplossingen beschrijven.',lab:UITLEG},
    {id:'zform',t:'Je kunt vier bekende zuren en hun formule noemen.',lab:OEFEN},
    {id:'zgeleid',t:'Je kunt de relatie beschrijven tussen een zure oplossing, vrij bewegende H⁺-ionen en stroomgeleiding.',lab:UITLEG},
    {id:'zelektr',t:'Je kunt uitleggen welke stof er bij de elektrolyse van een zure oplossing aan de negatieve elektrode ontstaat.',lab:OEFEN},
    {id:'zopl',t:'Je kunt beschrijven hoe zure stoffen oplossen in water en dit in een reactievergelijking noteren.',lab:OEFEN},
    {id:'etsen',t:'Je kunt het proces van etsen uitleggen.',lab:OEFEN},
    {id:'beig',t:'Je kunt vier algemene eigenschappen van basische oplossingen beschrijven.',lab:UITLEG},
    {id:'bconc',t:'Je kunt uitleggen hoe de concentratie van een basische oplossing de hoogte van de pH beïnvloedt.',lab:UITLEG},
    {id:'bform',t:'Je kunt vier bekende basen en hun formule geven.',lab:OEFEN},
    {id:'ammonia',t:'Je kunt het verschil uitleggen tussen ammonia en ammoniak.',lab:OEFEN},
    {id:'zbgedrag',t:'Je kunt uitleggen hoe een zuur en een base zich gedragen bij een zuur-basereactie.',lab:UITLEG},
    {id:'zbtoep',t:'Je kunt een aantal belangrijke toepassingen van zuur-basereacties beschrijven.',lab:OEFEN},
    {id:'zbverg',t:'Je kunt de reactievergelijkingen van een aantal zuur-basereacties opstellen.',lab:OEFEN},
    {id:'tituit',t:'Je kunt uitleggen hoe je een titratie moet uitvoeren.',lab:UITLEG},
    {id:'titrek',t:'Je kunt met een titratie de concentratie van een zure of basische oplossing berekenen.',lab:OEFEN}
  ],
  dias: dias
});
})();
