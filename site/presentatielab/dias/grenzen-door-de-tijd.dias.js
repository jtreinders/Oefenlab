/* Presentatie Grenzen door de tijd (geschiedenis). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp) { return { lab: '../geschiedenis/tijdreislab/index.html', stap: stap, alt: alt, hulp: hulp }; };
PRESENTATIELAB.add({
  id: 'grenzen-door-de-tijd', vak: 'geschiedenis', titel: 'Grenzen door de tijd', jaren: [1, 2, 3, 4], bank: 'grenzen-door-de-tijd', toets: 'grenzen-door-de-tijd',
  lab: ['../geschiedenis/tijdreislab/index.html?tab=oefen', 'Oefen bij Grenzen door de tijd'],
  omschrijving: 'Nederland en Europa op de kaart, van de Romeinen tot de Europese Unie, en hoe je zo’n kaart leest. Met de kaarten uit het lab.',
  niveaus: [['vm','vmbo','vmbo-gt'],['hv','havo/vwo','havo']],
  leerdoelen: [{ id: 'volgorde' }, { id: 'nederland' }, { id: 'europa' }, { id: 'kaart' }],
  dias: [
    { ld: 'volgorde', titel: 'Zes kaarten, één plek', stap: true, punten: ['Grenzen veranderen steeds.', 'We kijken naar zes jaren: <b>125, 1000, 1648, 1815, 1923 en 1993</b>.'],
      beeld: b('gt-vergelijken', 'Een kaart van de Lage Landen in 1815 met de grenzen van 1648 eroverheen.') },
    { ld: 'volgorde', titel: 'In volgorde', stap: true, tabel: { kop: ['Jaar', 'Wat zie je?'], rijen: [['125', 'Het Romeinse Rijk'], ['1000', 'De Lage Landen in het Heilige Roomse Rijk'], ['1648', 'De Republiek'], ['1815', 'Nederland en België samen'], ['1923', 'Polen is terug'], ['1993', 'De Europese Unie']] } },
    { ld: 'volgorde', titel: 'Een kaart is een momentopname', stap: true, punten: ['Zo zag het er in <b>één jaar</b> uit.', 'Dat jaar heet het <b>peiljaar</b>.'],
      beeld: b('gt-peiljaar', 'Twee klassenfoto’s van dezelfde groep. In de tussentijd is er veel gebeurd.', 'gt-klassenfoto') },
    { ld: 'volgorde', bankvraag: 'gt04' },
    { ld: 'nederland', titel: 'De Rijn als grens', stap: true, punten: ['Rond <b>125</b>', 'De noordgrens van het Romeinse Rijk', 'Die grens heet de <b>limes</b>.'],
      beeld: b('gt-limes', 'Een kaart van de Lage Landen rond 125. Het Romeinse Rijk loopt tot aan de Rijn.') },
    { ld: 'nederland', titel: 'De Unie van Utrecht', stap: true, punten: ['<b>1579</b>: gewesten in het noorden helpen elkaar tegen Spanje.', 'Steden en gewesten in het zuiden gaan terug naar de koning.'] },
    { ld: 'nederland', titel: 'De Vrede van Münster', stap: true, punten: ['<b>1648</b>: Spanje erkent de Republiek.', 'Het zuiden blijft Spaans.', 'Luik is een apart gebied.'],
      beeld: b('gt-republiek', 'Een kaart van 1648 met de Republiek, de Spaanse Nederlanden en Luik.') },
    { ld: 'nederland', titel: 'De vrede in een schilderij', stap: true, punten: ['Afgezanten zweren een eed.', 'De Republiek is nu officieel een <b>eigen land</b>.'],
      foto: { src: '../geschiedenis/opstand-en-republiek/img/munster.jpg', w: 960, h: 739, alt: 'Een schilderij van een volle zaal. Mannen in het zwart staan rond een tafel. Sommigen steken twee vingers op', bron: 'Beeld: Gerard ter Borch, Rijksmuseum (publiek domein)' } },
    { ld: 'nederland', titel: 'Eén koninkrijk', stap: true, punten: ['<b>1815</b>: Nederland en België samen', 'Koning <b>Willem I</b>', 'In 1830 begint België voor zichzelf.'],
      beeld: b('gt-vergelijken', 'Een kaart van 1815: Nederland en België vormen samen één koninkrijk.') },
    { ld: 'nederland', bankvraag: 'bij1' },
    { ld: 'europa', titel: 'Na de Eerste Wereldoorlog', stap: true, punten: ['<b>Polen</b> is weer een eigen staat.', 'Duitsland verliest gebied.', 'Oost-Pruisen ligt los van de rest.'],
      beeld: b('gt-interbellum', 'Een kaart van Europa in 1923 met Duitsland, Oost-Pruisen en Polen.') },
    { ld: 'europa', titel: 'Een los stuk', stap: true, punten: ['Stel: een stuk schoolplein ligt aan de <b>overkant</b> van de straat.', 'Je moet eerst oversteken.', 'Zo lag Oost-Pruisen achter Polen.'],
      beeld: b('gt-interbellum', 'Een schoolplein waarvan een stuk los ligt, aan de andere kant van de straat.', 'gt-los') },
    { ld: 'europa', titel: 'Na de Tweede Wereldoorlog', stap: true, punten: ['De oostgrens van Duitsland schuift naar het <b>westen</b>.', 'Duitsland wordt twee landen.', 'In 1990 wordt het weer één land.'],
      beeld: b('gt-eu', 'Een kaart van Europa in 1993 met de Duitse grenzen van 1923 eroverheen.') },
    { ld: 'europa', titel: 'De Europese Unie', stap: true, punten: ['<b>1993</b>: het Verdrag van Maastricht', 'Eerst twaalf landen', 'Het blijven <b>aparte staten</b>.'],
      beeld: b('gt-eu', 'Bewoners van een flat maken samen regels, maar houden hun eigen voordeur.', 'gt-flat') },
    { ld: 'europa', bankvraag: 'bij3' },
    { ld: 'kaart', titel: 'Zo lees je een kaart', stap: true, punten: ['1. Titel en <b>jaartal</b>', '2. <b>Legenda</b>: wat betekenen de kleuren?', '3. <b>Schaal</b>: een land of de hele wereld?'],
      beeld: b('gt-legenda', 'Een kaart van 1648 met een titel, een jaartal en een legenda.') },
    { ld: 'kaart', titel: 'Strepen in twee kleuren', stap: true, punten: ['Het gebied had <b>twee heren</b>.', 'Of landen hadden er ruzie over.', 'Kijk altijd in de legenda.'],
      beeld: b('gt-republiek', 'Een kaart van 1648. Maastricht is gestreept, want de stad had twee heren.') },
    { ld: 'kaart', titel: 'Ver weg of dichtbij', stap: true, punten: ['Een <b>wereldkaart</b> toont een lange route.', 'Details zoals een haven zie je dan niet.'],
      beeld: b('gt-schaal', 'Een wereldkaart met de zeeroute van de Republiek naar Java.') },
    { ld: 'kaart', titel: 'Uitzoomen', stap: true, punten: ['Hoe hoger de drone, hoe meer je ziet.', 'Maar elk ding wordt <b>kleiner</b>.'],
      beeld: b('gt-schaal', 'Een drone stijgt op. Je ziet meer gebied, maar minder details.', 'gt-drone') },
    { ld: 'kaart', titel: 'Wat laat een kaart niet zien?', stap: true, punten: ['Wat er <b>tussen</b> twee jaren gebeurde', 'Welke talen mensen spraken', 'Of mensen blij waren met de grens'] },
    { ld: 'kaart', bankvraag: 'bij4' },
  ]
});
})();
