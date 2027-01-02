/* Presentatie Kernsplijting en kernfusie (natuurkunde, vmbo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var HV = ['kf-binding', 'kf-behoud', 'kf-massa'];   /* deze stappen staan in het lab alleen bij havo/vwo */
var b = function (stap, alt, hulp) { return { lab: '../natuurkunde/kernsplijting-kernfusie/index.html', stap: stap, alt: alt, hulp: hulp, niveau: HV.indexOf(stap) < 0 ? 'vmbo' : 'havo' }; };
PRESENTATIELAB.add({
  id: 'kernsplijting', vak: 'natuurkunde', titel: 'Kernsplijting en kernfusie', jaren: [3, 4, 5, 6], bank: 'kernsplijting', toets: 'kernsplijting',
  lab: ['../natuurkunde/kernsplijting-kernfusie/index.html?tab=oefen', 'Oefen bij Kernsplijting en kernfusie'],
  omschrijving: 'Energie uit de atoomkern: splijting, de kettingreactie, de kerncentrale, kernafval en fusie in de zon. Met de bewegende beelden uit het lab.',
  niveaus: [['vmbo', 'vmbo', 'vmbo-kgt'], ['havo', 'havo/vwo', 'havo']],
  leerdoelen: [{ id: 'splijting' }, { id: 'keten' }, { id: 'centrale' }, { id: 'behoud' }, { id: 'binding' }],
  dias: [
    { ld: 'splijting', titel: 'Energie uit de kern', stap: true, punten: ['<b>Splijting</b>: een zware kern breekt in tweeën.', '<b>Fusie</b>: twee lichte kernen smelten samen.', 'Bij allebei komt veel energie vrij.'],
      beeld: b('kf-energie', 'Links breekt een grote kern in twee stukken. Rechts smelten twee kleine kernen samen.', 'kf-twee') },
    { ld: 'splijting', titel: 'Uraan splijten', stap: true, punten: ['Een <b>neutron</b> raakt uraan-235.', 'De kern gaat trillen en breekt.', 'Er komen 2 of 3 nieuwe neutronen vrij.'],
      beeld: b('kf-splijting', 'Een kern gedraagt zich als een druppel. Een neutron laat hem trillen, uitrekken en breken.', 'kf-druppel') },
    { ld: 'splijting', titel: 'Fusie in de zon', stap: true, punten: ['Binnenin is het ongeveer <b>15 miljoen °C</b>.', 'Waterstofkernen botsen heel hard.', 'Ze smelten samen tot <b>helium</b>.'],
      beeld: b('kf-zon', 'De zon met een vergroting van de kern. Vier protonen botsen en vormen helium.') },
    { ld: 'splijting', titel: 'Waarom zo heet?', stap: true, punten: ['Kernen zijn positief: ze <b>stoten elkaar af</b>.', 'Alleen heel snelle kernen komen dicht genoeg bij elkaar.', 'Daarom is fusie op aarde moeilijk.'],
      beeld: b('kf-zon', 'Een balletje rolt een heuvel op. Langzaam rolt het terug. Snel genoeg gaat het eroverheen.', 'kf-heuvel') },
    { ld: 'splijting', bankvraag: 'ks02' },

    { ld: 'keten', titel: 'De kettingreactie', stap: true, punten: ['Nieuwe neutronen splijten weer andere kernen.', '1, 2, 4, 8, …', 'Dat heet een <b>kettingreactie</b>.'],
      beeld: b('kf-ketting', 'Eén splijting geeft er twee, dan vier, dan acht.') },
    { ld: 'keten', titel: 'Net als een doorgestuurd appje', stap: true, punten: ['Stuurt iedereen het naar <b>twee</b> mensen? Het groeit snel.', 'Stuurt iedereen het naar <b>één</b>? Het blijft gelijk.', 'In een centrale wil je precies één: <b>kritisch</b>.'],
      beeld: b('kf-ketting', 'Een bericht wordt doorgestuurd. Stuurt iedereen het naar twee mensen, dan groeit het snel.', 'kf-appje') },
    { ld: 'keten', titel: 'Regelen met staven', stap: true, punten: ['<b>Regelstaven</b> vangen neutronen weg.', 'Staven dieper: de reactie wordt trager.', '<b>Water</b> remt de neutronen af. Dat heet de moderator.'],
      beeld: b('kf-centrale', 'Neutronen vliegen door een vat. Regelstaven zakken erin en vangen neutronen weg.', 'kf-staven') },
    { ld: 'keten', bankvraag: 'ks04' },

    { ld: 'centrale', titel: 'De kerncentrale', stap: true, punten: ['De reactor maakt <b>warmte</b>.', 'Water wordt <b>stoom</b>.', 'Stoom draait de <b>turbine</b>.', 'De <b>generator</b> maakt stroom.'],
      beeld: b('kf-centrale', 'Een kerncentrale met reactor, stoomgenerator, turbine, generator en condensor.') },
    { ld: 'centrale', titel: 'Hoeveel stroom levert hij?', stap: true, tekst: 'Een reactor levert 1500 MW warmte. Het rendement is 33 %.', som: [['1500 · 33 : 100', '', '33 procent van de warmte.'], ['= 495 MW', '', 'Dit wordt elektrisch vermogen.']] },
    { ld: 'centrale', titel: 'Kernafval', stap: true, punten: ['De brokstukken zijn <b>radioactief</b>.', 'Elke 30 jaar is van sommige stoffen de helft over.', 'Ander afval straalt veel langer.', 'Je moet het dus lang <b>veilig opslaan</b>.'],
      beeld: b('kf-afval', 'Staven die steeds halveren: elke 30 jaar is de helft over.', 'kf-afval') },
    { ld: 'centrale', bankvraag: 'bij6' },

    { ld: 'behoud', titel: 'Alles blijft kloppen', lv: ['havo'], stap: true, punten: ['Het totale <b>massagetal</b> blijft gelijk.', 'De totale <b>lading</b> blijft gelijk.', 'Tel dus voor en na de pijl.'],
      beeld: b('kf-behoud', 'Een stapel blokjes en één los blokje. Na het breken tel je evenveel blokjes.', 'kf-lego') },
    { ld: 'behoud', titel: 'Tel de neutronen', lv: ['havo'], stap: true, tekst: '²³⁵U + ¹n → ¹⁴¹Ba + ⁹²Kr + x ¹n', som: [['235 + 1 = 236', '', 'Massagetal vóór de pijl.'], ['236 − 141 − 92 = 3', '', 'Wat er nog over is.'], ['x = 3', '', 'Er komen 3 neutronen vrij.']] },
    { ld: 'behoud', bankvraag: 'bij7', lv: ['havo'] },

    { ld: 'binding', titel: 'Steviger gebonden', lv: ['havo'], stap: true, punten: ['Rond <b>ijzer</b> zitten kerndeeltjes het stevigst vast.', 'Lichte kernen komen daar met <b>fusie</b>.', 'Zware kernen komen daar met <b>splijting</b>.', 'Daarbij komt energie vrij.'],
      beeld: b('kf-binding', 'Een dal met ijzer op de bodem. Van links rollen lichte kernen erin, van rechts zware.', 'kf-dal') },
    { ld: 'binding', titel: 'Massa wordt energie', lv: ['havo'], stap: true, punten: ['Na de reactie is de massa iets <b>kleiner</b>.', 'Die massa is energie geworden.', '<b>E = m · c²</b>', '1 u is 931,5 MeV.'],
      beeld: b('kf-massa', 'Eén gram massa wordt energie: genoeg stroom voor tienduizend huizen, een jaar lang.', 'kf-gram') },
    { ld: 'binding', bankvraag: 'ks14', lv: ['havo'] },
  ]
});
})();
