/* Presentatie Energie bij reacties (scheikunde). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp) { return { lab: '../scheikunde/energie/index.html', stap: stap, alt: alt, hulp: hulp, niveau: 'havo' }; };
PRESENTATIELAB.add({
  id: 'energie-bij-reacties', vak: 'scheikunde', titel: 'Energie bij reacties', jaren: [4, 5], bank: 'energie-bij-reacties', toets: 'energie-bij-reacties',
  lab: ['../scheikunde/energie/index.html?tab=oefen', 'Oefen bij Energie bij reacties'],
  omschrijving: 'Exotherm en endotherm, het energiediagram, vormingswarmte, CO₂-emissie, de calorimeter en rendement. Met de bewegende diagrammen uit het lab.',
  niveaus: [['havo','havo/vwo','havo']],
  leerdoelen: [{ id: 'exoendo' }, { id: 'diagram' }, { id: 'reactiewarmte' }, { id: 'co2' }, { id: 'calorimeter' }, { id: 'rendement' }],
  dias: [
    { ld: 'exoendo', titel: 'Verbreken en vormen', stap: true, punten: ['Bindingen <b>verbreken</b> kost energie.', 'Bindingen <b>vormen</b> levert energie op.', 'Het verschil is het <b>energie-effect</b>.'],
      beeld: b('b-effect', 'Een energiediagram van de verbranding van methaan. Een bol loopt over de lijn.') },
    { ld: 'exoendo', titel: 'Exotherm', stap: true, punten: ['Er komt energie <b>vrij</b>, meestal als warmte.', 'De producten liggen <b>lager</b>.', 'ΔE is <b>negatief</b>.'],
      beeld: b('b-exo', 'Een energiediagram waarin de producten lager liggen dan de beginstoffen.') },
    { ld: 'exoendo', titel: 'Endotherm', stap: true, punten: ['Er is energie <b>nodig</b>.', 'De producten liggen <b>hoger</b>.', 'ΔE is <b>positief</b>.', 'Voorbeeld: kalk branden in een hete oven'],
      beeld: b('b-endo', 'Een energiediagram waarin de producten hoger liggen dan de beginstoffen.') },
    { ld: 'exoendo', bankvraag: 'en02' },
    { ld: 'diagram', titel: 'Over de drempel', stap: true, punten: ['Aardgas brandt pas na een <b>vonk</b>.', 'Eerst naar de <b>geactiveerde toestand</b>', 'De energie daarvoor: <b>activeringsenergie Eₐ</b>'],
      beeld: b('b-activering', 'Een energiediagram met een top. De hoogte van de top boven de beginstoffen is de activeringsenergie.') },
    { ld: 'diagram', titel: 'Een katalysator', stap: true, punten: ['Andere route, <b>lagere Eₐ</b>', 'De reactie gaat sneller.', 'ΔE blijft <b>gelijk</b>.'],
      beeld: b('b-kat', 'Een energiediagram met een tweede, lagere lijn voor de reactie met katalysator.') },
    { ld: 'diagram', titel: 'Zo teken je het', stap: true, punten: ['1. Zet ‘chemische energie’ bij de verticale as.', '2. Teken de niveaus van beginstoffen en producten.', '3. Teken de top: de geactiveerde toestand.', '4. Zet pijlen bij <b>Eₐ</b> en <b>ΔE</b>.'] },
    { ld: 'diagram', bankvraag: 'bij9' },
    { ld: 'reactiewarmte', titel: 'Vormingswarmte', stap: true, punten: ['Energie als <b>1 mol</b> ontstaat uit de <b>elementen</b>', 'Voor elementen (O₂, H₂, Cu): <b>0</b>', 'CuO: −1,57·10⁵ J mol⁻¹'],
      beeld: b('w-vorming', 'Het energiediagram van de vorming van koper(II)oxide uit koper en zuurstof.') },
    { ld: 'reactiewarmte', titel: 'Via een omweg', stap: true, punten: ['Eerst terug naar de elementen, dan naar de producten', '<b>ΔE = ΣE<sub>f</sub>(producten) − ΣE<sub>f</sub>(beginstoffen)</b>', 'Vergeet de coëfficiënten niet.'],
      beeld: b('w-hess', 'Twee dorpen op verschillende hoogte. De directe weg en de omweg via zeeniveau geven hetzelfde hoogteverschil.', 'omweg') },
    { ld: 'reactiewarmte', titel: 'Zo reken je', stap: true, tekst: '2 H₂S + 3 O₂ → 2 SO₂ + 2 H₂O(g). Bereken ΔE per mol H₂S.', som: [['producten: 2 × −2,97 + 2 × −2,42 = −10,78', '', 'Alles × 10⁵ J.'], ['beginstoffen: 2 × −0,206 = −0,412', '', 'O₂ is een element: 0.'], ['−10,78 − (−0,412) = −10,37', '', 'Voor 2 mol H₂S.'], ['ΔE = −5,18·10⁵ J per mol H₂S', '', '']] },
    { ld: 'reactiewarmte', titel: 'Vloeistof of gas?', stap: true, punten: ['H₂O(l): −2,86·10⁵ J mol⁻¹', 'H₂O(g): −2,42·10⁵ J mol⁻¹', 'Bij condenseren komt <b>nog</b> energie vrij.', 'Kijk dus altijd naar de toestand.'],
      beeld: b('w-water', 'Het energiediagram van de verbranding van methaan met waterdamp als product.') },
    { ld: 'reactiewarmte', bankvraag: 'en12' },
    { ld: 'co2', titel: 'Specifieke CO₂-emissie', stap: true, punten: ['Gram CO₂ per <b>MJ</b> energie', 'Methaan: 44,01 g per 0,890 MJ', '= <b>49 g/MJ</b>', 'Lager is beter voor het klimaat.'],
      beeld: b('w-co2', 'Het energiediagram van de verbranding van methaan.') },
    { ld: 'co2', titel: 'Zo reken je', stap: true, tekst: 'Propaan geeft 22,2·10⁵ J en 3 mol CO₂ per mol.', som: [['3 × 44,01 = 132,0 g CO₂', '', ''], ['22,2·10⁵ J = 2,22 MJ', '', '1 MJ = 10⁶ J.'], ['132,0 : 2,22 = 59,5 g/MJ', '', '']] },
    { ld: 'co2', bankvraag: 'en16' },
    { ld: 'calorimeter', titel: 'De calorimeter', stap: true, punten: ['De reactie verwarmt (of koelt) het <b>water</b>.', '<b>Q = c · m · ΔT</b>', 'c = 4,18·10³ J kg⁻¹ K⁻¹', 'm in <b>kg</b>'] },
    { ld: 'calorimeter', titel: 'Zo reken je', stap: true, tekst: '0,100 mol stof reageert in 100,0 g water. De temperatuur stijgt 6,0 °C.', som: [['Q = 4,18·10³ × 0,1000 × 6,0 = 2,5·10³ J', '', 'De massa in kg.'], ['2,5·10³ : 0,100 = 2,5·10⁴ J per mol', '', ''], ['ΔE = −2,5·10⁴ J mol⁻¹', '', 'Temperatuur stijgt: ΔE is negatief.']] },
    { ld: 'calorimeter', bankvraag: 'en17' },
    { ld: 'rendement', titel: 'Rendement', stap: true, punten: ['Nooit wordt alle energie nuttig gebruikt.', 'De rest wordt meestal <b>warmte</b>.', '<b>η = nuttig : totaal × 100 %</b>'] },
    { ld: 'rendement', titel: 'Vergelijk', stap: true, tabel: { kop: ['Omzetting', 'Rendement'], rijen: [['gasturbine', 'ongeveer 40 %'], ['elektromotor', 'ongeveer 90 %']] }, na: 'Zitten er meer stappen achter elkaar? Vermenigvuldig dan de rendementen: 0,40 × 0,90 = 0,36.' },
    { ld: 'rendement', bankvraag: 'bij8' },
  ]
});
})();
