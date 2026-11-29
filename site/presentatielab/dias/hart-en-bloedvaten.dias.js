/* Hart en bloedvaten. Leerdoelen en niveaus volgen de gelijknamige Toetslab-bank.
   Alle bewegende beelden en schema's komen uit het actuele Bloedsomlooplab.
   Havo gebruikt het TL-beeld, net als de bank; vwo is een aparte labuitbreiding. */
(function () {
'use strict';
var LAB = '../biologie/bloedsomloop/bloedsomlooplab.html';
function link(id) {
  var namen = {nodig:'Waarom een bloedsomloop?', omloop:'Bloedsomloop', hart:'Hart', bloed:'Bloed', transport:'Transport', afweer:'Afweer', ehbo:'EHBO'};
  return [LAB + '?tab=uitleg&onderwerp=' + id, namen[id] + ' bij Hart en bloedsomloop'];
}
var dias = [];
function dia(ld, titel, inhoud) { dias.push(Object.assign({ld: ld, titel: titel}, inhoud)); }
function vraag(ld, titel, q, a, lv) { dia(ld, titel, {vraag: [q, a], lv: lv}); }
/* Een eigen iframe per niveau: geen kopieën van tekeningen, hartcode of animatiedata.
   De bestaande pauze-, fase-, namen- en hartslagbediening blijft zichtbaar. */
function live(ld, titel, tekst, keuze) {
  [['b', 'bb'], ['k', 'k'], ['t', 'tl'], ['h', 'tl']].forEach(function (n) {
    var url = LAB + '?niveau=' + n[1] + '&onderwerp=' + ld + '&' + keuze;
    dia(ld, titel, {lv: n[0], tekst: tekst, live: {
      src: url, open: url, titel: titel + ' bij Hart en bloedsomloop', h: 640, breed: true,
      kaal: 'header.ol-head,footer,.wrap>a,#v-delen,#u-onderwerpen,#p-uitleg>.ol-card>.ld'
    }});
  });
}
dia('nodig', 'Een vervoerssysteem', {stap: true, punten: [
  'De longen geven zuurstof aan het bloed. De darmen geven voedingsstoffen aan het bloed.',
  'Het hart pompt bloed door de bloedvaten naar alle cellen.',
  'Cellen gebruiken zuurstof en voedingsstoffen om energie vrij te maken. Het bloed voert afvalstoffen af.'
]});
vraag('nodig', 'Denk – overleg – deel', 'Waarom heeft een mens een bloedsomloop nodig, maar een eencellig dier niet? Denk eerst zelf. Vergelijk daarna je uitleg met je buur.', 'Bij een eencellig dier gaan stoffen direct de cel in en uit. Bij een mens liggen veel cellen diep in het lichaam. Het bloed brengt stoffen naar die cellen en voert stoffen af.');
dia('nodig', 'Hoeveel bloed per minuut?', {stap: true, som: [
  ['70 slagen per minuut × 70 mL per slag', '', 'Gegeven voorbeeld in rust.'],
  ['= 4900 mL per minuut', '', 'Vermenigvuldig.'],
  ['= 4,9 liter per minuut', '', 'Deel milliliters door 1000.']
], na: 'Hetzelfde bloed stroomt steeds opnieuw rond.'});

live('omloop', 'Volg samen een bloedcel', 'Wijs de rechterkamer aan. Volg de kleine bloedsomloop. Volg daarna de grote bloedsomloop. Gebruik ook Stuur een bloedcel of Zelf kleuren.', 'tab=vrij&deel=kaart');
dia('omloop', 'Twee routes, één hart', {stap: true, punten: [
  'Kleine bloedsomloop: rechterkamer → longslagader → longen → longader → linkerboezem.',
  'Grote bloedsomloop: linkerkamer → aorta → organen → holle ader → rechterboezem.',
  'Bij één volledige ronde komt het bloed twee keer door het hart: een dubbele bloedsomloop.'
]});
dia('omloop', 'De richting bepaalt de naam', {tabel: {kop: ['Bloedvat', 'Richting en bouw'], rijen: [
  ['Slagader', 'Van het hart af. Dikke, gespierde en elastische wand.'],
  ['Haarvat', 'In organen. Een dunne wand voor uitwisseling van stoffen.'],
  ['Ader', 'Naar het hart toe. Lage druk; kleppen helpen terugstromen voorkomen.']
]}, regel: 'Slagader betekent niet automatisch zuurstofrijk.'});
vraag('omloop', 'Stem en leg uit', 'Een leerling zegt: “In alle slagaders zit zuurstofrijk bloed.” Eens of oneens? Noem een tegenvoorbeeld.', 'Oneens. De longslagader vervoert zuurstofarm bloed van de rechterkamer naar de longen. De longader brengt juist zuurstofrijk bloed terug. Rood en blauw zijn schemakleuren; echt bloed is altijd rood.');
vraag('omloop', 'Van darm naar lever', 'Welk bloedvat brengt opgenomen voedingsstoffen rechtstreeks van de darm naar de lever?', 'De poortader: darm → poortader → lever → leverader → holle ader.', 'kth');

live('hart', 'Zet het hart stil en voorspel', 'Klik op Pauze. Voorspel welke holtes bij de volgende fase kleiner worden en welke kleppen openstaan. Klik op Volgende fase. Vergelijk daarna rust en inspanning met de hartslagschuif.', 'tab=vrij&deel=hart');
dia('hart', 'Een hartslag in drie fasen', {stap: true, punten: [
  'A: de boezems trekken samen. Bloed stroomt door open hartkleppen naar de kamers.',
  'B: de kamers trekken samen. Hartkleppen zijn dicht; bloed stroomt door de halvemaanvormige kleppen naar longslagader en aorta.',
  'C: het hart ontspant. Bloed stroomt vanuit de aders naar de boezems en verder naar de kamers. De halvemaanvormige kleppen zijn dicht.'
], na: 'Het beeld en het hartfilmpje zijn een vereenvoudigd model. Gebruik de faseknop om de drie fasen te vergelijken.'});
vraag('hart', 'Links staat rechts', 'Wijs de linkerkamer aan. Waarom heeft die een dikkere spierwand dan de rechterkamer?', 'De linkerkamer staat rechts in de tekening: je kijkt naar iemand tegenover je. Hij pompt door het hele lichaam. Daarvoor is meer kracht nodig dan voor de korte route naar de longen.');
vraag('hart', 'Wat verandert bij inspanning?', 'Waarom klopt het hart sneller tijdens hardlopen? Wat gebeurt er bij een vernauwde kransslagader?', 'Spiercellen hebben meer zuurstof en voedingsstoffen nodig. Sneller pompen vergroot de aanvoer. Kransslagaders verzorgen de hartspier zelf; bij vernauwing kan die te weinig zuurstof krijgen.');

live('bloed', 'Kijk samen door de microscoop', 'Klik op de verschillende bestanddelen. Laat leerlingen eerst de functie noemen. Bekijk daarna In een buisje en Een wondje.', 'tab=vrij&deel=bloed');
dia('bloed', 'Vier bestanddelen', {tabel: {kop: ['Bestanddeel', 'Functie'], rijen: [
  ['Bloedplasma', 'Vooral water met opgeloste stoffen; vervoert onder andere voedingsstoffen en afvalstoffen.'],
  ['Rode bloedcellen', 'Vervoeren zuurstof met hemoglobine.'],
  ['Witte bloedcellen', 'Bestrijden ziekteverwekkers.'],
  ['Bloedplaatjes', 'Helpen een wond afsluiten door bloedstolling.']
]}, na: 'Ongeveer 55% van het bloed is plasma. De overige 45% bestaat vooral uit rode bloedcellen.'});
vraag('bloed', 'Leg het verband', 'Iemand heeft weinig hemoglobine. Waarom kan die persoon sneller moe worden?', 'Hemoglobine bindt zuurstof. Met minder hemoglobine kan het bloed minder zuurstof vervoeren. Spiercellen kunnen daardoor minder energie vrijmaken.');
dia('bloed', 'Een wond gaat dicht', {stap: true, punten: [
  'Bij beschadiging komt bloed uit een bloedvat.',
  'Bloedplaatjes hechten aan de wond en vormen een prop.',
  'Stollingseiwitten vormen een netwerk van draden. Bloedcellen blijven erin hangen; de wond wordt afgesloten.'
]});

live('transport', 'Van haarvat naar cel', 'Volg de uitleg met Volgende. Laat de klas bij elke stap zeggen waar de vloeistof nu is: bloedvat, tussen de cellen of lymfevat.', 'tab=uitleg&stap=1');
dia('transport', 'Gaswisseling op twee plekken', {stap: true, punten: [
  'Bij de longblaasjes gaat zuurstof naar het bloed. Koolstofdioxide gaat uit het bloed naar de lucht in de longblaasjes.',
  'Bij de organen gaat zuurstof vanuit het bloed naar de cellen. Koolstofdioxide gaat vanuit de cellen naar het bloed.',
  'De dunne wanden van haarvaten maken uitwisseling mogelijk. Gassen bewegen van een hoge naar een lage concentratie: diffusie.'
], regel: 'Longen: zuurstof erin, koolstofdioxide eruit. Cellen: zuurstof eruit, koolstofdioxide erin.'});
vraag('transport', 'Teken de route op het bord', 'Hoe komt een voedingsstof uit het bloed bij een cel? Hoe komt overtollig vocht weer terug?', 'Bloedplasma verlaat het haarvat en heet tussen de cellen weefselvloeistof. De cel neemt voedingsstoffen op. Veel vocht keert terug in het bloed; een deel gaat via lymfevaten terug. In een lymfevat heet het lymfe.');
vraag('transport', 'Lever of nieren?', 'Welk orgaan maakt alcohol onschadelijk? Welk orgaan voert overtollig water met urine af?', 'De lever maakt alcohol onschadelijk. De nieren halen overtollig water en afvalstoffen uit het bloed. Urine gaat via urineleiders naar de blaas en via de plasbuis naar buiten.');

live('afweer', 'Bekijk de eerste verdedigingslinie', 'Klik op de plekken in het overzicht. Laat leerlingen voorspellen hoe huid, slijm, trilhaartjes of maagzuur helpen tegen ziekteverwekkers.', 'tab=uitleg&stap=2');
dia('afweer', 'Drie verdedigingslinies', {stap: true, punten: [
  'Eerste linie: huid en slijmvliezen helpen ziekteverwekkers buitenhouden; maagzuur doodt veel ziekteverwekkers.',
  'Tweede linie: witte bloedcellen ruimen binnengedrongen ziekteverwekkers op door ze op te eten.',
  'Derde linie: andere witte bloedcellen maken passende antistoffen. Geheugencellen zorgen bij hernieuwd contact vaak voor een snellere reactie.'
]});
live('afweer', 'Voorspel de tweede besmetting', 'Voeg een besmetting toe en ga een maand verder. Voorspel de reactie op een tweede besmetting. Vergelijk de antistoffen met de strook ziekteverschijnselen. Begin opnieuw en vergelijk met vaccinatie.', 'tab=vrij&deel=afweer');
vraag('afweer', 'Denk – overleg – deel', 'Waarom kan vaccinatie helpen voordat je de echte ziekteverwekker tegenkomt?', 'Door vaccinatie leert de afweer een kenmerk van de ziekteverwekker herkennen. Er ontstaan onder andere geheugencellen. Bij later contact kan de afweer sneller reageren. Bescherming is niet bij elke ziekte volledig of levenslang.');
vraag('afweer', 'Wat kun je zelf doen?', 'Noem drie manieren om verspreiding van ziekteverwekkers te beperken.', 'Was je handen, hoest in je elleboog en gebruik papieren zakdoekjes die je weggooit.');

dia('ehbo', 'Veilig helpen', {stap: true, punten: [
  'Zorg eerst voor veiligheid voor jezelf en anderen.',
  'Beoordeel de toestand van het slachtoffer. Vraag hulp van een volwassene.',
  'Bel 112 bij een ernstige noodsituatie en volg de aanwijzingen.',
  'Verleen eerste hulp die je veilig kunt geven.'
], lab: link('ehbo')});
vraag('ehbo', 'Wat doe je bij een bloedneus?', 'Een leerling heeft een bloedneus. Hoofd voorover of achterover? Wat doe je daarna?', 'Laat de leerling rechtop zitten, iets voorover. Knijp de neus onder het neusbeen ongeveer tien minuten dicht. Vraag een volwassene om hulp; zoek medische hulp als het bloeden niet stopt.');

PRESENTATIELAB.add({
  id: 'hart-en-bloedvaten', vak: 'biologie', titel: 'Hart en bloedvaten', jaren: [2],
  omschrijving: 'Bloedsomloop, hart, bloed, transport en gaswisseling, afweer en eerste hulp. Met klassikale vragen en het onderdeel Hart en bloedsomloop live op het bord.',
  niveaus: [['b', 'BB (vmbo-bk)'], ['k', 'Kader (vmbo-kgt)'], ['t', 'TL (vmbo-gt)'], ['h', 'havo']],
  toets: 'hart-en-bloedvaten',
  leerdoelen: [
    {id:'nodig',t:'Je kunt uitleggen waarvoor je een bloedsomloop hebt en hoe stelsels samenwerken.',lab:link('nodig')},
    {id:'omloop',t:'Je kunt beschrijven hoe het bloed door het lichaam stroomt, en slagaders, aders en haarvaten benoemen.',lab:link('omloop')},
    {id:'hart',t:'Je kunt de delen van het hart benoemen en beschrijven hoe het bloed erdoor stroomt.',lab:link('hart')},
    {id:'bloed',t:'Je kunt benoemen waar bloed uit bestaat, wat elk deel doet en hoe zuurstof vervoerd wordt.',lab:link('bloed')},
    {id:'transport',t:'Je kunt uitleggen hoe stoffen bij je cellen komen en weer afgevoerd worden, en wat de lever en de nieren doen.',lab:link('transport')},
    {id:'afweer',t:'Je kunt uitleggen hoe je lichaam ziekteverwekkers afweert en hoe je ziekten voorkomt.',lab:link('afweer')},
    {id:'ehbo',t:'Je kunt uitleggen wat je doet bij een klein ongeluk en bij een noodsituatie.',lab:link('ehbo')}
  ],
  dias: dias
});
})();
