/* Voortplanting (biologie, onderbouw). Leerdoelen gelijk aan de Toetslab-bank voortplanting.
   Beelden en teksten komen uit het lab Voortplanting (biologie/voortplanting/). De nummers op de
   tekeningen zijn hetzelfde als in de oefentoets, zodat leerlingen kunnen oefenen met benoemen.
   Paden gezien vanuit presentatielab/index.html. */
(function () {
'use strict';
var LAB = '../biologie/voortplanting/voortplantingslab.html';
var VP = '../biologie/voortplanting/';
var NAMEN = {puberteit: 'Puberteit', organen: 'Geslachtsorganen', bevruchting: 'Bevruchting', cyclus: 'Menstruatiecyclus',
  zwangerschap: 'Zwangerschap', geboorte: 'Bevalling', voorbehoed: 'Voorbehoedsmiddelen', soa: 'Soa’s'};
function link(id) { return [LAB + '?onderwerp=' + id + '#uitleg', NAMEN[id] + ' in het lab Voortplanting']; }

var BRON = {
  ana: 'Tekening: Tsaitgaist, bewerkt door Sciencia58 (Wikimedia Commons), CC BY-SA 4.0. Uitsnede en nummers: Oefenlab.',
  placenta: 'Tekening: OpenStax College, “The Placenta”, CC BY 3.0, via General Human Anatomy (LibreTexts). Nummers: Oefenlab.',
  bevrucht: 'Tekening: Blausen.com staff (2014), “Blausen 0404 – Fertilization”, CC BY 3.0. Nummers: Oefenlab.',
  bevalling: 'Tekening: OpenStax, “Stages of Childbirth”, CC BY 4.0. Uitsnede: Oefenlab.',
  cyclus: 'Schema: Chris 73 e.a. (Wikimedia Commons), CC BY-SA 3.0. Vertaald naar het Nederlands: Oefenlab.'
};
function bron(t) { return '<span style="font-size:14px;color:var(--ol-soft)">' + t + '</span>'; }

/* Een tekening uit het lab met genummerde punten. nrs: [nummer, x, y, (puntX, puntY)] */
function plaat(o) {
  var g = o.g || 1, k = '#15803d';
  var s = '<image href="' + VP + o.beeld + '" x="0" y="0" width="' + o.iw + '" height="' + o.ih + '"/>';
  (o.nrs || []).forEach(function (n) {
    if (n[3] != null) s += '<path d="M' + n[1] + ' ' + n[2] + 'L' + n[3] + ' ' + n[4] + '" stroke="' + k + '" stroke-width="' + 4 * g + '"/><circle cx="' + n[3] + '" cy="' + n[4] + '" r="' + 8 * g + '" fill="' + k + '" stroke="#fff" stroke-width="' + 2 * g + '"/>';
  });
  (o.nrs || []).forEach(function (n) {
    s += '<circle cx="' + n[1] + '" cy="' + n[2] + '" r="' + 30 * g + '" fill="#fff" stroke="' + k + '" stroke-width="' + 4 * g + '"/>' +
      '<text x="' + n[1] + '" y="' + n[2] + '" dy=".35em" text-anchor="middle" style="font-size:' + 36 * g + 'px">' + n[0] + '</text>';
  });
  return {viewBox: o.vb.join(' '), svg: s, alt: o.alt, groot: true};
}
var MAN = plaat({beeld: 'vp-anatomie-man.jpg', iw: 900, ih: 934, vb: [-110, 250, 1120, 660],
  alt: 'Mannelijke geslachtsorganen van opzij gezien, als doorsnede. De voorkant van het lichaam is links. Tien organen hebben een nummer.',
  nrs: [[1, -50, 300, 305, 430], [2, -50, 510, 230, 515], [3, -50, 600, 330, 568], [4, -50, 770, 150, 748], [5, -50, 850, 250, 800],
    [6, 950, 300, 470, 375], [7, 950, 390, 597, 412], [8, 950, 480, 480, 485], [9, 950, 660, 325, 668], [10, 950, 790, 300, 745]]});
var VROUW = plaat({beeld: 'vp-anatomie-vrouw.jpg', iw: 900, ih: 934, vb: [-110, 110, 1120, 640],
  alt: 'Vrouwelijke geslachtsorganen van opzij gezien, als doorsnede. De voorkant van het lichaam is links. Negen delen hebben een nummer.',
  nrs: [[1, -50, 200, 345, 212], [2, -50, 380, 380, 455], [3, -50, 580, 256, 602], [4, -50, 680, 330, 648],
    [5, 950, 160, 415, 232], [6, 950, 260, 452, 322], [7, 950, 340, 520, 345], [8, 950, 420, 540, 425], [9, 950, 500, 470, 535]]});
var PLACENTA = plaat({beeld: 'vp-placenta.webp', iw: 1735, ih: 900, vb: [0, 120, 820, 700],
  alt: 'Een jong embryo in de baarmoeder. Vijf delen hebben een nummer: de placenta, het vruchtwater, de baarmoederwand, de navelstreng en het vruchtvlies.',
  nrs: [[1, 762, 181], [2, 725, 326], [3, 772, 534], [4, 720, 686], [5, 767, 772]]});
var BEVRUCHT = plaat({beeld: 'vp-bevrucht.webp', iw: 1165, ih: 900, vb: [80, 40, 1000, 700],
  alt: 'Eierstok, eileider en baarmoeder. Rechtsboven is ingezoomd op één eicel met zaadcellen eromheen. Zes plekken hebben een nummer.',
  nrs: [[1, 135, 228], [2, 145, 373], [3, 402, 490], [4, 533, 572], [5, 1015, 108], [6, 1018, 240]]});
var CYCLUS = plaat({beeld: 'vp-cyclus-schema.webp', iw: 1100, ih: 1387, vb: [0, 0, 1100, 1387],
  alt: 'Schema van een menstruatiecyclus van 28 dagen: de eierstok, de lichaamstemperatuur, de hormonen en de dikte van het baarmoederslijmvlies. De eisprong is rond dag 14.'});
var BEV = {beeld: 'vp-bevalling.webp', iw: 1150, ih: 1800};
var FASE1 = plaat(Object.assign({}, BEV, {vb: [0, 0, 1150, 600], g: 1.3, nrs: [[1, 498, 342], [2, 498, 462], [3, 498, 540]],
  alt: 'Links is de baarmoedermond dicht, rechts staat hij wijd open. Nummer 1 is het vruchtwater, 2 de baarmoedermond, 3 de vagina.'}));
var FASE2 = plaat(Object.assign({}, BEV, {vb: [0, 640, 1150, 800],
  alt: 'Vier tekeningen na elkaar: het hoofd van het kind komt naar buiten, het kind draait, de schouders komen en dan de rest van het lichaam.'}));
var FASE3 = plaat(Object.assign({}, BEV, {vb: [40, 1420, 560, 380],
  alt: 'Het kind is geboren. Een pijl laat zien dat de placenta loslaat en via de vagina naar buiten komt.'}));

var dias = [];
function dia(ld, titel, inhoud) { dias.push(Object.assign({ld: ld, titel: titel}, inhoud)); }
function vraag(ld, titel, q, a, extra) { dia(ld, titel, Object.assign({vraag: [q, a]}, extra || {})); }

/* ---------- puberteit ---------- */
dia('puberteit', 'Je lichaam verandert', {stap: true, punten: [
  'Tussen je 9e en 15e jaar begint de puberteit. Je kinderlichaam wordt een volwassen lichaam.',
  'Na de puberteit kun je kinderen krijgen: je bent vruchtbaar.',
  'Bij meisjes begint het meestal eerder dan bij jongens. Het gaat niet bij iedereen even snel. Dat is normaal.'
], lab: link('puberteit')});
dia('puberteit', 'Geslachtskenmerken', {tabel: {kop: ['Soort', 'Wanneer?', 'Voorbeelden'], rijen: [
  ['primair', 'al bij de geboorte', 'penis en balzak, vulva'],
  ['secundair', 'ontstaan in de puberteit', 'schaamhaar, borstgroei, lagere stem, baard'],
  ['tertiair', 'geen lichaamskenmerk', 'kleding en gedrag; hangt af van de cultuur']
]}});
dia('puberteit', 'Hormonen regelen het', {stap: true, punten: [
  'Hormonen zijn regelstoffen. Ze gaan via het bloed naar hun doelorgaan.',
  'De hypofyse, onder je hersenen, zet de teelballen of de eierstokken aan.',
  'Teelballen maken vooral testosteron. Eierstokken maken vooral oestrogeen.',
  'Deze geslachtshormonen zorgen voor de secundaire geslachtskenmerken.'
]});
dia('puberteit', 'De groeispurt', {tekst: 'In de puberteit groei je ineens veel sneller. Je botten groeien vanuit de groeischijven. Aan het eind van de puberteit verbenen die, en dan stop je met groeien.',
  regel: 'Meisjes hebben hun groeispurt meestal eerder dan jongens.'});
vraag('puberteit', 'Primair of secundair?', 'Is een baard een primair of een secundair geslachtskenmerk? Leg uit.', 'Secundair. Een baard ontstaat pas in de puberteit, door testosteron.');

/* ---------- geslachtsorganen ---------- */
dia('organen', 'De man, van opzij', {figuur: MAN, stap: true, punten: [
  '10 teelbal: maakt zaadcellen en testosteron',
  '9 bijbal: bewaart de zaadcellen',
  '1 zaadleider: van de bijbal naar de plasbuis',
  '7 zaadblaasje en 8 prostaat: maken vocht voor het sperma',
  '3 plasbuis: voor urine én sperma, nooit tegelijk',
  '2 zwellichaam, 4 eikel, 5 balzak; 6 is de urineblaas'
], na: bron(BRON.ana), lab: link('organen')});
vraag('organen', 'Welk nummer?', 'Welk nummer is de bijbal? En welk nummer maakt de zaadcellen?', 'De bijbal is 9. De teelbal (10) maakt de zaadcellen.', {figuur: MAN, na: bron(BRON.ana)});
vraag('organen', 'Welk nummer?', 'Welke twee nummers maken vocht voor het sperma?', '7 (zaadblaasje) en 8 (prostaat).', {figuur: MAN, na: bron(BRON.ana)});
dia('organen', 'De weg van de zaadcellen', {figuur: MAN, stap: true, punten: [
  'teelbal (10)', 'bijbal (9)', 'zaadleider (1)', 'plasbuis (3)', 'naar buiten'
], na: 'Onderweg komt er vocht bij uit het zaadblaasje en de prostaat. Zaadcellen met dit vocht heet sperma. ' + bron(BRON.ana)});
dia('organen', 'De vrouw, van opzij', {figuur: VROUW, stap: true, punten: [
  '5 eierstok: hier rijpen de eicellen',
  '1 eileider: vangt de eicel op; hier vindt de bevruchting plaats',
  '7 baarmoeder: hier groeit een baby',
  '6 baarmoederslijmvlies: hierin nestelt een embryo zich',
  '8 baarmoederhals en 9 vagina',
  '3 clitoris, 4 schaamlippen; 2 is de urineblaas'
], na: bron(BRON.ana), lab: link('organen')});
vraag('organen', 'Welk nummer?', 'Waar vindt de bevruchting plaats? En waar nestelt het embryo zich?', 'De bevruchting is in de eileider (1). Het embryo nestelt zich in het baarmoederslijmvlies (6).', {figuur: VROUW, na: bron(BRON.ana)});
vraag('organen', 'Wat is het?', 'Hoe heten nummer 5, 8 en 9?', '5 eierstok, 8 baarmoederhals, 9 vagina.', {figuur: VROUW, na: bron(BRON.ana)});
dia('organen', 'Zelf benoemen', {tekst: 'Klik op Benoemen en zet de namen bij de goede organen. Met de knoppen bovenaan wissel je tussen vrouw en man.',
  live: {src: LAB + '?tab=vrij&deel=organen', open: LAB + '?tab=vrij&deel=organen', titel: 'Geslachtsorganen in het lab Voortplanting', h: 640, breed: true,
    kaal: 'header.ol-head,footer,.wrap>a,.wrap>details,#v-delen', klik: '#o-ana button[data-a="1"]'}});

/* ---------- bevruchting ---------- */
dia('bevruchting', 'Eicel en zaadcel', {tabel: {kop: ['', 'Eicel', 'Zaadcel'], rijen: [
  ['gemaakt in', 'eierstok', 'teelbal'],
  ['grootte', 'groot (net zichtbaar)', 'heel klein'],
  ['bewegen', 'kan niet zelf bewegen', 'zwemt met een staart'],
  ['aantal', 'meestal één per maand', 'miljoenen per zaadlozing']
]}, lab: link('bevruchting')});
dia('bevruchting', 'Van eisprong tot bevruchting', {figuur: BEVRUCHT, stap: true, punten: [
  '1 eisprong: een rijpe eicel komt uit de eierstok (2).',
  'De eileider (3) vangt de eicel op.',
  'Zaadcellen (5) zwemmen door de baarmoeder (4) naar de eileider.',
  'In de eileider versmelt één zaadcel met de eicel (6): de bevruchting.'
], na: bron(BRON.bevrucht)});
dia('bevruchting', 'Innesteling', {tekst: 'De bevruchte eicel deelt zich steeds. Na ongeveer een week komt het klompje cellen in de baarmoeder. Het zet zich vast in het baarmoederslijmvlies: de innesteling.',
  regel: 'Bevruchting in de eileider, innesteling in de baarmoeder.'});
vraag('bevruchting', 'Denk – overleg – deel', 'Waarom heeft een zaadcel een staart nodig, maar een eicel niet?', 'De zaadcel moet zelf naar de eicel zwemmen. De eicel wordt door de eileider naar de baarmoeder vervoerd.');

/* ---------- cyclus ---------- */
dia('cyclus', 'De menstruatiecyclus', {figuur: CYCLUS, stap: true, punten: [
  'Dag 1 is de eerste dag van de menstruatie.',
  'In de eierstok rijpt een eicel. Het slijmvlies wordt dikker.',
  'Rond dag 14 is de eisprong.',
  'Geen bevruchting? Dan wordt het slijmvlies afgestoten: de menstruatie.'
], na: bron(BRON.cyclus), lab: link('cyclus')});
dia('cyclus', 'Wanneer is de eisprong?', {regel: 'eisprong ≈ lengte van de cyclus − 14', stap: true, som: [
  ['cyclus van 28 dagen', '', 'een gemiddelde cyclus'],
  ['28 − 14 = 14', '', 'eisprong rond dag 14'],
  ['cyclus van 32 dagen: 32 − 14 = 18', '', 'eisprong rond dag 18']
], na: 'De eisprong is ongeveer 14 dagen vóór de volgende menstruatie. De dagen rond de eisprong zijn de vruchtbare dagen.'});
vraag('cyclus', 'Reken het uit', 'Een cyclus duurt 30 dagen. Rond welke dag is de eisprong?', '30 − 14 = 16. De eisprong is rond dag 16.');

/* ---------- zwangerschap ---------- */
dia('zwangerschap', 'Het kind in de baarmoeder', {figuur: PLACENTA, stap: true, punten: [
  '1 placenta: stoffen gaan van moeder naar kind en afvalstoffen terug. Het bloed mengt niet.',
  '4 navelstreng: verbindt het kind met de placenta.',
  '2 vruchtwater en 5 vruchtvlies: beschermen tegen stoten.',
  '3 baarmoederwand: hier zit de placenta vast.'
], na: bron(BRON.placenta), lab: link('zwangerschap')});
vraag('zwangerschap', 'Welk nummer?', 'Welk nummer is de navelstreng? En welk nummer beschermt het kind tegen stoten?', 'De navelstreng is 4. Het vruchtwater (2) beschermt tegen stoten.', {figuur: PLACENTA, na: bron(BRON.placenta)});
dia('zwangerschap', 'Embryo en foetus', {stap: true, punten: [
  'Embryo: de organen worden aangelegd.',
  'Na ongeveer 8 weken zijn alle organen aangelegd: nu heet het een foetus.',
  'Een zwangerschap duurt ongeveer 40 weken.',
  'Alcohol, roken en drugs gaan via de placenta naar het kind en kunnen het beschadigen.'
]});
dia('zwangerschap', 'Tweelingen', {tabel: {kop: ['', 'Hoe ontstaat het?', 'Lijken ze op elkaar?'], rijen: [
  ['eeneiig', 'één bevruchte eicel splitst in tweeën', 'heel erg'],
  ['twee-eiig', 'twee eicellen, elk bevrucht door een andere zaadcel', 'zoals broers en zussen']
]}});

/* ---------- bevalling ---------- */
dia('geboorte', 'Fase 1: ontsluiting', {figuur: FASE1, tekst: 'Weeën zijn samentrekkingen van de baarmoederspieren. Ze duwen het kind omlaag. De baarmoedermond (2) gaat open tot ruim 10 cm.',
  na: bron(BRON.bevalling), lab: link('geboorte')});
dia('geboorte', 'Fase 2: uitdrijving', {figuur: FASE2, tekst: 'De moeder perst mee. Meestal komt eerst het hoofd, dan draait het kind en komen de schouders. Daarna de rest van het lichaam.',
  na: bron(BRON.bevalling)});
dia('geboorte', 'Fase 3: nageboorte', {figuur: FASE3, tekst: 'Na het kind laat de placenta los van de baarmoederwand. Die komt met de vliezen naar buiten: de nageboorte.',
  na: bron(BRON.bevalling)});
vraag('geboorte', 'Op volgorde', 'Zet de fasen van de bevalling op volgorde: nageboorte, ontsluiting, uitdrijving.', 'Ontsluiting → uitdrijving → nageboorte.');

/* ---------- voorbehoedsmiddelen ---------- */
dia('voorbehoed', 'Een goed voorbehoedsmiddel', {stap: true, punten: [
  'voorkomt een zwangerschap: het is betrouwbaar;',
  'is makkelijk te gebruiken;',
  'is niet schadelijk voor je gezondheid.'
], lab: link('voorbehoed')});
dia('voorbehoed', 'Hoe werken ze?', {tabel: {kop: ['Middel', 'Hoe werkt het?', 'Ook tegen soa’s?'], rijen: [
  ['condoom', 'vangt het sperma op', 'ja'],
  ['pil', 'hormonen: geen eisprong', 'nee'],
  ['spiraaltje', 'in de baarmoeder: voorkomt bevruchting of innesteling', 'nee'],
  ['sterilisatie', 'zaadleiders of eileiders worden afgesloten', 'nee']
]}, regel: 'Alleen het condoom beschermt ook tegen soa’s.'});
dia('voorbehoed', 'Als het misgaat', {tekst: 'Condoom gescheurd of pil vergeten? Neem zo snel mogelijk de morning-afterpil. Die stelt de eisprong uit. Je koopt hem zonder recept bij de drogist of apotheek.',
  regel: 'De morning-afterpil is een noodmiddel, geen gewoon voorbehoedsmiddel.'});
vraag('voorbehoed', 'Stem en leg uit', 'Iemand zegt: “Ik slik de pil, dus ik hoef geen condoom.” Klopt dat?', 'Tegen zwangerschap beschermt de pil goed. Tegen soa’s niet. Daarvoor heb je een condoom nodig.');

/* ---------- soa's ---------- */
dia('soa', 'Wat is een soa?', {tekst: 'Een soa is een seksueel overdraagbare aandoening: een infectie die je bij seks kunt oplopen. Bacteriën of virussen veroorzaken een soa.',
  regel: 'Vaak merk je niets van een soa. Toch kun je anderen besmetten.', lab: link('soa')});
dia('soa', 'Bacterie of virus?', {tabel: {kop: ['Veroorzaker', 'Voorbeelden', 'Behandeling'], rijen: [
  ['bacterie', 'chlamydia, gonorroe, syfilis', 'te genezen met antibiotica'],
  ['virus', 'herpes, hiv, HPV', 'moeilijk te bestrijden of gaat nooit meer weg']
]}});
dia('soa', 'Voorkomen en testen', {stap: true, punten: [
  'Gebruik een condoom.',
  'Tegen HPV kun je je laten vaccineren.',
  'Twijfel of klachten? Laat je testen bij de huisarts of de GGD. Dat is vertrouwelijk.'
]});
vraag('soa', 'Denk – overleg – deel', 'Waarom helpen antibiotica niet tegen hiv?', 'Hiv is een virus. Antibiotica werken alleen tegen bacteriën.');

PRESENTATIELAB.add({
  id: 'voortplanting', vak: 'biologie', titel: 'Voortplanting', jaren: [1, 2],
  omschrijving: 'Puberteit, geslachtsorganen van opzij benoemen, bevruchting, de menstruatiecyclus, zwangerschap en bevalling, voorbehoedsmiddelen en soa’s.',
  toets: 'voortplanting',
  leerdoelen: [
    {id: 'puberteit', t: 'Je kunt uitleggen hoe je lichaam verandert in de puberteit en welke hormonen daarbij horen.', lab: link('puberteit')},
    {id: 'organen', t: 'Je kunt de geslachtsorganen van man en vrouw en hun functie noemen.', lab: link('organen')},
    {id: 'bevruchting', t: 'Je kunt eicellen en zaadcellen vergelijken en uitleggen wat bevruchting en innesteling zijn.', lab: link('bevruchting')},
    {id: 'cyclus', t: 'Je kunt uitleggen wat er gebeurt in de menstruatiecyclus.', lab: link('cyclus')},
    {id: 'zwangerschap', t: 'Je kunt uitleggen hoe een embryo uitgroeit tot een foetus en wat de placenta doet.', lab: link('zwangerschap')},
    {id: 'geboorte', t: 'Je kunt de drie fasen van de bevalling beschrijven.', lab: link('geboorte')},
    {id: 'voorbehoed', t: 'Je kunt voorbehoedsmiddelen noemen en uitleggen hoe ze werken.', lab: link('voorbehoed')},
    {id: 'soa', t: 'Je kunt uitleggen wat een soa is, hoe je die krijgt en hoe je die voorkomt.', lab: link('soa')}
  ],
  dias: dias
});
})();
