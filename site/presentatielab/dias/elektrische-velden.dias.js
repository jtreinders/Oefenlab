/* Presentatie Elektrische velden (natuurkunde, havo/vwo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
/* klas 3 en vwo bovenbouw staan in het lab op twee pagina's */
var b = function (stap, alt, hulp) { return { lab: '../natuurkunde/elektrische-velden/index.html', stap: stap, alt: alt, hulp: hulp, niveau: 'klas3' }; };
var v = function (stap, alt, hulp) { return { lab: '../natuurkunde/elektrische-velden/vwo.html', stap: stap, alt: alt, hulp: hulp, niveau: 'vwo' }; };
var V = ['vwo'];
PRESENTATIELAB.add({
  id: 'elektrische-velden', vak: 'natuurkunde', titel: 'Elektrische velden', jaren: [3, 5, 6], bank: 'elektrische-velden', toets: 'elektrische-velden',
  lab: ['../natuurkunde/elektrische-velden/index.html?tab=oefen', 'Oefen bij Elektrische velden'],
  omschrijving: 'Statische elektriciteit voor klas 3 havo/vwo. Voor vwo bovenbouw ook de wet van Coulomb, veldsterkte, het veld tussen twee platen en de elektronvolt. Met de bewegende beelden uit het lab.',
  niveaus: [['klas3', 'havo/vwo klas 3', 'havo'], ['vwo', 'vwo bovenbouw', 'vwo']],
  leerdoelen: [{ id: 'lading' }, { id: 'influentie' }, { id: 'kracht' }, { id: 'coulomb' }, { id: 'veld' }, { id: 'platen' }, { id: 'versnellen' }],
  dias: [
    { ld: 'lading', titel: 'Plus en min', stap: true, punten: ['In elk atoom zitten <b>protonen</b> (plus) en <b>elektronen</b> (min).', 'Evenveel van allebei? Dan is het voorwerp <b>neutraal</b>.', 'Alleen de elektronen kunnen makkelijk weg.'],
      beeld: b('wrijven', 'Een ballon wrijft over een trui. Elektronen gaan van de trui naar de ballon.') },
    { ld: 'lading', titel: 'Lading door wrijven', stap: true, punten: ['De ballon krijgt er elektronen bij: <b>negatief</b>.', 'De trui raakt ze kwijt: <b>positief</b>.', 'Net als knikkers: er komt niets bij, ze verhuizen.'],
      beeld: b('wrijven', 'Twee kinderen met evenveel knikkers. Er gaan er drie van de een naar de ander.', 'ev-knikkers') },
    { ld: 'lading', bankvraag: 'ev03' },

    { ld: 'influentie', titel: 'Waarom blijft een ballon plakken?', stap: true, punten: ['De muur is <b>neutraal</b>.', 'De min van de ballon duwt elektronen in de muur iets weg.', 'Dichtbij zit dan <b>plus</b>: die trekt het hardst.', 'Dit heet <b>influentie</b>.'],
      beeld: b('neutraal', 'Een geladen staaf bij een neutraal voorwerp. De elektronen schuiven een klein stukje op.') },
    { ld: 'influentie', titel: 'Aarden', stap: true, punten: ['Verbind een geladen voorwerp met de aarde.', 'Elektronen stromen weg of komen erbij.', 'Het voorwerp wordt <b>neutraal</b>.', 'Gaat dat door de lucht? Dan zie je een <b>vonk</b>.'],
      beeld: b('aarden', 'Een geladen bol is verbonden met de aarde. De extra lading stroomt weg.') },
    { ld: 'influentie', titel: 'Een beker water in zee', stap: true, punten: ['De beker loopt leeg.', 'De zee merkt er niets van.', 'Zo kan de aarde <b>altijd</b> lading opnemen of geven.'],
      beeld: b('aarden', 'Een beker water loopt leeg in de zee. De zee merkt er niets van.', 'ev-zee') },
    { ld: 'influentie', bankvraag: 'ev06' },

    { ld: 'kracht', titel: 'Aantrekken en afstoten', stap: true, punten: ['Gelijke ladingen <b>stoten af</b>.', 'Ongelijke ladingen <b>trekken aan</b>.', 'Meer lading of dichterbij: grotere kracht.', 'De kracht is op allebei <b>even groot</b>.'],
      beeld: b('krachten', 'Twee geladen voorwerpen met krachtpijlen. De pijlen zijn even lang.') },
    { ld: 'kracht', bankvraag: 'ev08' },

    { ld: 'coulomb', lv: V, titel: 'De wet van Coulomb', stap: true, punten: ['<b>F = k · q · Q/r²</b>', 'k = 8,99 · 10⁹ N·m²/C²', 'r loopt van midden tot midden.', '2 × zo ver: kracht <b>4 ×</b> zo klein.'],
      beeld: v('coulomb', 'Twee ladingen met krachtpijlen. Een grafiek laat zien dat de kracht snel kleiner wordt bij een grotere afstand.') },
    { ld: 'coulomb', lv: V, titel: 'Een verfspuit', stap: true, punten: ['2 × zo ver: dezelfde verf over <b>4 ×</b> zoveel oppervlak.', 'De laag wordt 4 × zo dun.', 'Zo werkt elke <b>kwadratenwet</b>.'],
      beeld: v('coulomb', 'Een verfspuit op twee keer zo grote afstand: dezelfde verf over vier keer zoveel oppervlak.', 'ev-spuit') },
    { ld: 'coulomb', lv: V, titel: 'Zo reken je', stap: true, tekst: 'Twee ladingen van 2,0 nC en 5,0 nC liggen 4,0 cm uit elkaar.', som: [['r = 0,040 m', '', 'Eerst naar meter.'], ['F = 8,99·10⁹ · 2,0·10⁻⁹ · 5,0·10⁻⁹/0,040²', '', 'nC is 10⁻⁹ C.'], ['F = 5,6 · 10⁻⁵ N', '', '']] },
    { ld: 'coulomb', lv: V, bankvraag: 'ev20' },

    { ld: 'veld', lv: V, titel: 'Het elektrische veld', stap: true, punten: ['Een lading voelt een kracht in het veld.', '<b>E = F/q</b>, in N/C.', 'Het veld wijst mee met de kracht op een <b>positieve</b> lading.', 'Op een elektron: precies andersom.'],
      beeld: v('veld', 'Rond een lading staan pijlen die de richting en de sterkte van het veld laten zien.') },
    { ld: 'veld', lv: V, titel: 'Vlaggetjes in de wind', stap: true, punten: ['Elk vlaggetje toont de wind op <b>die plek</b>.', 'De wind is er ook zonder vlaggetje.', 'Zo is er op elke plek een veld.'],
      beeld: v('veld', 'Vlaggetjes laten op elke plek zien waar de wind naartoe gaat.', 'ev-vlaggen') },
    { ld: 'veld', lv: V, titel: 'Veldlijnen', stap: true, punten: ['Van <b>plus naar min</b>.', 'Ze kruisen elkaar nooit.', 'Dicht bij elkaar: <b>sterk</b> veld.', 'Twee velden tel je op als vectoren.'],
      beeld: v('veldlijnen', 'Veldlijnen lopen van de positieve naar de negatieve lading.') },
    { ld: 'veld', lv: V, bankvraag: 'ev11' },

    { ld: 'platen', lv: V, titel: 'Tussen twee platen', stap: true, punten: ['De veldlijnen zijn evenwijdig.', 'Overal even sterk: een <b>homogeen veld</b>.', '<b>E = U/d</b>, in V/m.', 'V/m is hetzelfde als N/C.'],
      beeld: v('homogeen', 'Tussen twee geladen platen liggen de veldlijnen evenwijdig en even ver uit elkaar.') },
    { ld: 'platen', lv: V, titel: 'Steil of flauw', stap: true, punten: ['De hellingen zijn <b>even hoog</b>.', 'Onderaan is de bal even snel.', 'Zo telt ook alleen de <b>spanning</b>, niet de afstand.'],
      beeld: v('homogeen', 'Twee hellingen van dezelfde hoogte. Onderaan gaat de bal op beide hellingen even snel.', 'ev-helling') },
    { ld: 'platen', lv: V, bankvraag: 'bij11' },

    { ld: 'versnellen', lv: V, titel: 'De elektronvolt', stap: true, punten: ['Het veld verricht arbeid: <b>q · U</b>.', 'Lading e door 1 volt: <b>1 eV</b>.', '1 eV = 1,602 · 10⁻¹⁹ J'],
      beeld: v('ev', 'Een elektron gaat van de ene naar de andere plaat en krijgt steeds meer energie.') },
    { ld: 'versnellen', lv: V, titel: 'Hoe snel gaat het deeltje?', stap: true, punten: ['<b>q · U = ½ · m · v²</b>', 'Dus v = √(2·q·U/m).', 'Reken de energie eerst om naar <b>joule</b>.', 'Zelfde spanning: het lichte elektron gaat veel sneller.'],
      beeld: v('snelheid', 'Een elektron en een proton worden door dezelfde spanning versneld. Het elektron gaat veel sneller.') },
    { ld: 'versnellen', lv: V, titel: 'Een bundel afbuigen', stap: true, punten: ['Dwars door het veld: steeds dezelfde kracht opzij.', 'De baan is een <b>parabool</b>, net als bij een worp.', 'Buiten de platen gaat het rechtdoor.'],
      beeld: v('afbuigen', 'Een elektron vliegt tussen twee platen door. De baan buigt af en gaat daarna rechtdoor.') },
    { ld: 'versnellen', lv: V, bankvraag: 'ev18' },
  ]
});
})();
