/* Presentatie Reactiemechanismen (vwo) (scheikunde). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp) { return { lab: '../scheikunde/reactiemechanismen/index.html', stap: stap, alt: alt, hulp: hulp }; };
PRESENTATIELAB.add({
  id: 'reactiemechanismen-vwo', vak: 'scheikunde', titel: 'Reactiemechanismen (vwo)', jaren: [5, 6], bank: 'reactiemechanismen-vwo', toets: 'reactiemechanismen-vwo',
  lab: ['../scheikunde/reactiemechanismen/index.html?tab=oefen', 'Oefen bij Reactiemechanismen'],
  omschrijving: 'Elektronenpijlen, radicaalreacties, ionaire additie en nucleofiele substitutie, stap voor stap. Met de structuren uit het lab.',
  niveaus: [['vwo','vwo','vwo']],
  leerdoelen: [{ id: 'radicaal' }, { id: 'pijlen' }, { id: 'additie' }, { id: 'substitutie' }],
  dias: [
    { ld: 'radicaal', titel: 'Wat is een mechanisme?', stap: true, punten: ['De vergelijking: <b>wat</b> er gebeurt', 'Het mechanisme: <b>hoe</b> het gebeurt, stap voor stap', 'Je tekent lewisstructuren met de vrije paren.'],
      beeld: b('m-wat', 'Lewisstructuren van de deeltjes in een reactiestap.') },
    { ld: 'radicaal', titel: 'Een binding breekt', stap: true, punten: ['<b>Homolytisch</b>: elk 1 elektron, radicalen', '<b>Heterolytisch</b>: één krijgt allebei, ionen'],
      beeld: b('m-splitsing', 'Een binding breekt. De pijlen laten zien waar de elektronen blijven.') },
    { ld: 'radicaal', titel: '1. Initiatie', stap: true, punten: ['Licht splitst Cl₂.', 'Er ontstaan <b>twee</b> radicalen.', 'Een radicaal heeft een <b>ongepaard</b> elektron.'],
      beeld: b('r-initiatie', 'Een chloormolecuul splitst in twee chloorradicalen.') },
    { ld: 'radicaal', titel: '2. Propagatie', stap: true, punten: ['Radicaal + molecuul', '→ <b>nieuw</b> radicaal + product', 'Zo loopt een <b>kettingreactie</b>.'],
      beeld: b('r-propagatie', 'De twee propagatiestappen als een rondje. Het ongepaarde elektron gaat als een stokje heen en weer.', 'estafette') },
    { ld: 'radicaal', titel: '3. Terminatie', stap: true, punten: ['Radicaal + radicaal', 'Het aantal radicalen <b>daalt</b>.', 'Zo ontstaan bijproducten, zoals ethaan.'],
      beeld: b('r-terminatie', 'Twee radicalen vormen samen een molecuul.') },
    { ld: 'radicaal', bankvraag: 'rm03' },
    { ld: 'pijlen', titel: 'Elektronenpijlen', stap: true, punten: ['Begin: een <b>vrij paar</b> of een <b>binding</b>', 'Eind: een <b>atoom</b> of een nieuwe <b>binding</b>', 'Hele punt: 2 elektronen', 'Halve punt: 1 elektron'],
      beeld: b('m-pijlen', 'Een gebogen pijl van een vrij elektronenpaar naar een positief koolstofatoom.') },
    { ld: 'pijlen', titel: 'Nucleofiel en elektrofiel', stap: true, punten: ['<b>Nucleofiel</b>: heeft elektronen te bieden', '<b>Elektrofiel</b>: heeft een tekort, + of δ+', 'De pijl gaat <b>altijd</b> van nucleofiel naar elektrofiel.'],
      beeld: b('i-nucleofiel', 'Een nucleofiel en een elektrofiel met een elektronenpijl ertussen.') },
    { ld: 'pijlen', bankvraag: 'bij4' },
    { ld: 'additie', titel: 'Stap 1', stap: true, punten: ['De C=C valt een <b>Br</b> aan.', 'Br–Br splitst <b>heterolytisch</b>.', 'Er ontstaan een <b>carbokation</b> en Br⁻.'],
      beeld: b('i-stap1', 'De dubbele binding valt een broomatoom aan. Er ontstaan een carbokation en een bromide-ion.') },
    { ld: 'additie', titel: 'Stap 2', stap: true, punten: ['Br⁻ valt het carbokation aan.', 'Product: 1,2-dibroomethaan', 'Zijn er ook andere nucleofielen? Dan <b>ook andere producten</b>.'],
      beeld: b('i-stap2', 'Het bromide-ion valt het carbokation aan.') },
    { ld: 'additie', titel: '1,4-additie', stap: true, punten: ['De lading ligt naast een C=C.', 'De lading kan <b>verschuiven</b> naar C4.', 'Daarom twee producten: <b>1,2</b> en <b>1,4</b>'],
      beeld: b('i-14', 'Een pijl laat zien hoe de positieve lading van C2 naar C4 verschuift.') },
    { ld: 'additie', bankvraag: 'bij6' },
    { ld: 'substitutie', titel: 'Nucleofiele substitutie', stap: true, punten: ['Een nucleofiel vervangt een <b>halogeen</b>.', 'In <b>één</b> stap (SN2)', 'Of via een <b>carbokation</b> (SN1)'],
      beeld: b('s-substitutie', 'Een nucleofiel vervangt een halogeenatoom.') },
    { ld: 'substitutie', titel: 'De langzaamste stap', stap: true, punten: ['Heet de <b>snelheidsbepalende stap</b>.', 'Alleen de deeltjes in die stap bepalen de snelheid.'],
      beeld: b('s-substitutie', 'Een winkel met één kassa. Meer pakkers maken de rij langer, alleen een snellere kassa helpt meer klanten.', 'kassa') },
    { ld: 'substitutie', titel: 'SN1 of SN2?', stap: true, tabel: { kop: ['', 'SN1', 'SN2'], rijen: [['stappen', '2', '1'], ['tussenproduct', 'carbokation', 'geen'], ['snelheid hangt af van', '[RX]', '[RX] en [Nu]']] } },
    { ld: 'substitutie', bankvraag: 'rm11' },
  ]
});
})();
