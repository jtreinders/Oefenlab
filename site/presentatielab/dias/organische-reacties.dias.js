/* Presentatie Organische reacties (scheikunde). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp, deel) { return { lab: '../scheikunde/organische-reacties/index.html', stap: stap, alt: alt, hulp: hulp, deel: deel || (hulp ? undefined : '.or-schema,.or-vgl'), niveau: 'vwo' }; };
var s = function (stap, alt, hulp, deel) { return { lab: '../scheikunde/organische-reacties/index.html', stap: stap, alt: alt, hulp: hulp, deel: deel, niveau: 'vwo' }; };
PRESENTATIELAB.add({
  id: 'organische-reacties', vak: 'scheikunde', titel: 'Organische reacties', jaren: [4, 5, 6], bank: 'organische-reacties', toets: 'organische-reacties',
  lab: ['../scheikunde/organische-reacties/index.html?tab=oefen', 'Oefen bij Organische reacties'],
  omschrijving: 'Substitutie, additie, eliminatie, kraken en verbranding herkennen en opschrijven. Voor vwo ook de oxidatie van alkanolen. Met de structuren uit het lab.',
  niveaus: [['havo','havo','havo'],['vwo','vwo','havo']],
  leerdoelen: [{ id: 'type' }, { id: 'add' }, { id: 'krak' }, { id: 'ox', alleen: ['vwo'] }],
  dias: [
    { ld: 'type', titel: 'Welk type is het?', stap: true, punten: ['Kijk naar de <b>beginstof</b> en de <b>producten</b>.', 'Is er een C=C bij of juist weg?', 'Komt er een klein molecuul vrij?'],
      beeld: b('t-typen', 'De reactie van etheen met broom in structuurformules.') },
    { ld: 'type', titel: 'De reactietypen', stap: true, tabel: { kop: ['Type', 'Herken je aan'], rijen: [['substitutie', 'H wordt vervangen door een ander atoom'], ['additie', 'C=C weg, 2 moleculen worden er 1'], ['eliminatie', 'C=C erbij, klein molecuul eraf'], ['condensatie', '2 moleculen koppelen, meestal H₂O eraf'], ['hydrolyse', 'water splitst het molecuul']] } },
    { ld: 'type', titel: 'Condensatie', stap: true, punten: ['Twee moleculen koppelen.', 'Er komt een <b>klein molecuul</b> vrij, meestal water.', 'Verestering is een condensatie.', 'Andersom: <b>hydrolyse</b>'],
      beeld: s('t-condensatie', 'De vorming van een ester en water uit een zuur en een alkanol.') },
    { ld: 'type', bankvraag: 'or03' },
    { ld: 'add', titel: 'Substitutie', stap: true, punten: ['Alkaan + Cl₂ of Br₂, met <b>licht</b>', 'H wordt vervangen.', 'Er ontstaat ook <b>HCl</b> of <b>HBr</b>.', 'Vaak meer producten mogelijk'],
      beeld: b('t-substitutie', 'De reactie van propaan met chloor in structuurformules.') },
    { ld: 'add', titel: 'Additie', stap: true, punten: ['Aan een <b>C=C</b>', 'Geen bijproduct', 'Broomwater <b>ontkleurt</b>: zo toon je een C=C aan.'],
      beeld: b('t-additie', 'De additie van broom aan een alkeen in structuurformules.') },
    { ld: 'add', titel: 'Additie van water', stap: true, punten: ['Propeen + H₂O: twee producten mogelijk', 'Vooral <b>propaan-2-ol</b>', 'OH gaat vooral naar de C met de <b>meeste</b> C-buren.'],
      beeld: b('t-hx', 'Propeen met water geeft propaan-1-ol of propaan-2-ol.') },
    { ld: 'add', titel: 'Eliminatie', stap: true, punten: ['Het omgekeerde van additie', 'Alkanol → alkeen + <b>H₂O</b>', 'Butaan-2-ol → but-1-een of but-2-een'],
      beeld: b('t-eliminatie', 'Uit een alkanol wordt water afgesplitst. Er ontstaat een dubbele binding.') },
    { ld: 'add', bankvraag: 'bij7' },
    { ld: 'krak', titel: 'Kraken', stap: true, punten: ['Lang alkaan, hoge temperatuur', '→ korter alkaan + <b>alkeen</b>', 'C₁₀H₂₂ → C₇H₁₆ + C₃H₆', 'Er zijn te weinig H-atomen voor twee alkanen.'],
      beeld: b('t-kraken', 'Een lang alkaan wordt doorgeknipt. In het rechterstuk ontstaat een dubbele binding.', 'knip') },
    { ld: 'krak', titel: 'Waarvoor?', stap: true, punten: ['Ruwe olie bevat veel lange ketens.', 'Benzine heeft <b>korte</b> ketens nodig.', 'Alkenen: grondstof voor <b>plastic</b>'],
      foto: { src: '../scheikunde/verbranding/beelden/brandstof-benzine.webp', w: 760, h: 507, alt: 'Iemand tankt een auto bij een benzinepomp.', bron: 'Beeld: afbeeldingenbank van Oefenlab' } },
    { ld: 'krak', titel: 'Verbranding', stap: true, punten: ['Volledig: <b>CO₂</b> en <b>H₂O</b>', 'Te weinig zuurstof: <b>CO</b> of roet (C)', 'Kloppend maken: eerst C, dan H, dan O'],
      beeld: s('t-verbranding', 'De verbranding van propaan in structuurformules.') },
    { ld: 'krak', titel: 'Zo maak je het kloppend', stap: true, tekst: 'C₃H₈ + … O₂ → … CO₂ + … H₂O', som: [['3 C → 3 CO₂', '', ''], ['8 H → 4 H₂O', '', ''], ['rechts: 3 × 2 + 4 × 1 = 10 O → 5 O₂', '', ''], ['C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O', '', '']] },
    { ld: 'krak', bankvraag: 'or09' },
    { ld: 'ox', lv: ['vwo'], titel: 'Oxidatie van alkanolen', stap: true, punten: ['Met een oxidator, zoals aangezuurd kaliumdichromaat', 'De C met de OH moet een <b>H</b> hebben.'],
      beeld: b('t-oxidatie', 'De oxidatie van een alkanol in structuurformules.') },
    { ld: 'ox', lv: ['vwo'], titel: 'Welk product?', stap: true, tabel: { kop: ['Alkanol', 'Product'], rijen: [['primair', 'aldehyde, daarna alkaanzuur'], ['secundair', 'keton'], ['tertiair', 'geen reactie']] }, na: 'Wil je het aldehyde? Destilleer het dan meteen af.' },
    { ld: 'ox', lv: ['vwo'], bankvraag: 'or14' },
  ]
});
})();
