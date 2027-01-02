/* Presentatie Zouten (havo/vwo) (scheikunde). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp) { return { lab: '../scheikunde/zouten/vwo.html', stap: stap, alt: alt, hulp: hulp, niveau: 'vwo' }; };
PRESENTATIELAB.add({
  id: 'zouten-vwo', vak: 'scheikunde', titel: 'Zouten (havo/vwo)', jaren: [4, 5], bank: 'zouten-vwo', toets: 'zouten-vwo',
  lab: ['../scheikunde/zouten/vwo.html?tab=oefen', 'Oefen bij Zouten'],
  omschrijving: 'Hydraten en kristalwater, de concentratie van ionen en voor vwo rekenen aan een neerslag. Met de bewegende beelden uit het lab.',
  niveaus: [['havo','havo','havo'],['vwo','vwo','havo']],
  leerdoelen: [{ id: 'hydraat' }, { id: 'kristal' }, { id: 'conc' }, { id: 'neerslag', alleen: ['vwo'] }],
  dias: [
    { ld: 'hydraat', titel: 'Kristalwater', stap: true, punten: ['Water zit vast in het ionrooster.', 'Zo’n zout heet een <b>hydraat</b>.', 'Schrijf het met een <b>punt</b>: CuSO₄·5H₂O', 'De punt betekent niet ‘keer’.'],
      beeld: b('zv-hydraten', 'Een kroes met blauw kopersulfaat op een balans, en dezelfde kroes na het verhitten met wit kopersulfaat.') },
    { ld: 'hydraat', titel: 'De naam', stap: true, punten: ['CuSO₄·5H₂O: kopersulfaat-<b>5-water</b>', 'Of: kopersulfaat<b>penta</b>hydraat', 'MgSO₄·7H₂O: magnesiumsulfaat-7-water'],
      foto: { src: '../img/mengsels/vergelijkingen/oplossing-kopersulfaat-vergelijking.webp', w: 1280, h: 640, alt: 'Een blauwe kopersulfaatoplossing en blauwe kristallen kopersulfaat-5-water.', bron: 'Beeld: afbeeldingenbank van Oefenlab' } },
    { ld: 'hydraat', titel: 'Oplossen van een hydraat', stap: true, punten: ['Het kristalwater komt vrij als gewoon water.', 'CuSO₄·5H₂O(s) → Cu²⁺(aq) + SO₄²⁻(aq) + <b>5 H₂O(l)</b>'],
      beeld: b('zv-oplossen', 'Een maatkolf met koperionen en sulfaationen in water.') },
    { ld: 'hydraat', bankvraag: 'zv03' },
    { ld: 'kristal', titel: 'Tel het water mee', stap: true, punten: ['M(CuSO₄) = 159,61 g/mol', '5 × M(H₂O) = 5 × 18,02 = 90,10 g/mol', 'Samen: <b>249,71 g/mol</b>'],
      beeld: b('zv-molair', 'Kopersulfaat met en zonder kristalwater op een balans.') },
    { ld: 'kristal', titel: 'Kristalwater bepalen', stap: true, punten: ['Verhit het hydraat: het water verdampt.', 'Massaverlies → mol <b>water</b>', 'Wat overblijft → mol <b>watervrij zout</b>', 'De verhouding is <b>x</b>.'],
      beeld: b('zv-kristalwater', 'De balans geeft 2,497 gram voor en 1,596 gram na het verhitten.') },
    { ld: 'kristal', titel: 'Zo reken je', stap: true, tekst: '2,497 g CuSO₄·xH₂O wordt verhit. Er blijft 1,596 g over. Bereken x.', som: [['water: 2,497 − 1,596 = 0,901 g', '', 'Het massaverlies.'], ['0,901 : 18,02 = 0,0500 mol', '', 'Mol water.'], ['1,596 : 159,61 = 0,01000 mol', '', 'Mol CuSO₄.'], ['x = 0,0500 : 0,01000 = 5', '', '']] },
    { ld: 'kristal', bankvraag: 'bij9' },
    { ld: 'conc', titel: 'Concentratie van ionen', stap: true, punten: ['CaCl₂(s) → Ca²⁺(aq) + <b>2</b> Cl⁻(aq)', '[CaCl₂] = 0,100 M', '[Ca²⁺] = 0,100 M', '[Cl⁻] = <b>0,200 M</b>'],
      beeld: b('zv-concentratie', 'Een maatkolf met calciumionen en twee keer zoveel chloride-ionen.') },
    { ld: 'conc', titel: 'Net als fietsen', stap: true, punten: ['3 fietsen geven 3 frames en <b>6 wielen</b>.', 'De coëfficiënten zeggen hoeveel je van elk krijgt.'],
      beeld: b('zv-concentratie', 'Drie fietsen worden uit elkaar gehaald. Dat geeft drie frames en zes wielen.', 'zv-fietsen') },
    { ld: 'conc', titel: 'Een oplossing maken', stap: true, punten: ['500,0 mL 0,100 M NaCl', 'n = 0,500 × 0,100 = <b>0,0500 mol</b>', 'm = 0,0500 × 58,44 = <b>2,92 g</b>', 'Los op in de maatkolf en vul aan tot de streep.'],
      beeld: b('zv-maken', 'Een maatkolf van 500 mL met een oplossing van natriumchloride.') },
    { ld: 'conc', bankvraag: 'bij10' },
    { ld: 'neerslag', lv: ['vwo'], titel: 'Rekenen aan een neerslag', stap: true, punten: ['Reken eerst de <b>mmol</b> van beide ionen uit.', 'Wat het eerst opraakt, is <b>beperkend</b>.', 'Zet het in een tabel: begin, reactie, eind.'],
      beeld: b('zv-neerslag', 'Twee bekerglazen met oplossingen worden gemengd. Eronder staat een tabel met begin, reactie en eind.') },
    { ld: 'neerslag', lv: ['vwo'], titel: 'Welke is op?', stap: true, punten: ['5 frames en 6 wielen', 'Je maakt <b>3</b> fietsen.', 'De wielen zijn op: beperkend.', 'Er blijven 2 frames over: <b>overmaat</b>.'],
      beeld: b('zv-neerslag', 'Vijf frames en zes wielen geven drie fietsen. Er blijven twee frames over.', 'zv-overmaat') },
    { ld: 'neerslag', lv: ['vwo'], titel: 'Wat blijft er over?', stap: true, punten: ['Het ion in overmaat blijft in oplossing.', 'De tribune-ionen ook.', 'Gebruik het <b>totale volume</b>.', '1,5 mmol in 65 mL = 0,023 M'],
      beeld: b('zv-over', 'Een glas met een beetje siroop wordt aangevuld met water. Het aantal deeltjes blijft gelijk, maar ze zitten verder uit elkaar.', 'zv-siroop') },
    { ld: 'neerslag', lv: ['vwo'], bankvraag: 'bij7' },
  ]
});
})();
