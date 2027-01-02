/* Presentatie Chemisch evenwicht (scheikunde). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp, deel) { return { lab: '../scheikunde/evenwicht/index.html', stap: stap, alt: alt, hulp: hulp, deel: deel || (hulp ? undefined : '#stage,#legenda'), niveau: 'havo' }; };
var g = function (stap, alt, hulp, deel) { return { lab: '../scheikunde/evenwicht/index.html', stap: stap, alt: alt, hulp: hulp, deel: deel, niveau: 'havo', wacht: 12000 }; };
PRESENTATIELAB.add({
  id: 'evenwicht', vak: 'scheikunde', titel: 'Chemisch evenwicht', jaren: [5, 6], bank: 'evenwicht', toets: 'evenwicht',
  lab: ['../scheikunde/evenwicht/index.html?tab=oefen', 'Oefen bij Chemisch evenwicht'],
  omschrijving: 'Omkeerbare reacties, de evenwichtsvoorwaarde, K en Q, de omzettingstabel en verschuiven. Met het bewegende deeltjesvat uit het lab.',
  niveaus: [['havo','havo/vwo','havo']],
  leerdoelen: [{ id: 'begrip' }, { id: 'voorwaarde' }, { id: 'kq' }, { id: 'tabel' }, { id: 'ksv' }, { id: 'beschouwing' }],
  dias: [
    { ld: 'begrip', titel: 'Omkeerbaar', stap: true, punten: ['2 NO₂ ⇌ N₂O₄', 'NO₂ is <b>bruin</b>, N₂O₄ is kleurloos.', 'De reactie kan <b>heen én terug</b>.', 'Aflopend: door tot een beginstof op is'],
      beeld: b('ev-omkeerbaar', 'Een vat met bruin stikstofdioxide. Steeds twee moleculen vormen samen één N₂O₄.') },
    { ld: 'begrip', titel: 'Van de andere kant', stap: true, punten: ['Begin je met alleen N₂O₄?', 'Dan ontstaat er toch NO₂.', 'Je komt bij <b>hetzelfde mengsel</b> uit.'],
      beeld: b('ev-terug', 'Een vat met N₂O₄. Een deel valt uiteen in NO₂.') },
    { ld: 'begrip', titel: 'Chemisch evenwicht', stap: true, punten: ['De concentraties veranderen <b>niet meer</b>.', 'De reacties gaan wél <b>door</b>.', 'Heen en terug zijn <b>even snel</b>.', 'De tijd ernaartoe: <b>insteltijd</b>'],
      beeld: b('ev-evenwicht', 'Een vat in evenwicht. Er reageren nog steeds moleculen, maar de concentraties blijven gelijk.') },
    { ld: 'begrip', titel: 'Twee snelheden', stap: true, punten: ['Heen begint snel en wordt langzamer.', 'Terug begint bij nul en wordt sneller.', 'Evenwicht: <b>even groot</b>, niet nul.'],
      beeld: g('ev-snelheden', 'Een grafiek: de reactiesnelheden heen en terug komen bij elkaar.', '', '#graf') },
    { ld: 'begrip', bankvraag: 'bij1' },
    { ld: 'voorwaarde', titel: 'De evenwichtsvoorwaarde', stap: true, punten: ['<b>[N₂O₄] : [NO₂]² = K</b>', 'Producten <b>boven</b> de streep', 'Coëfficiënt wordt <b>macht</b>.', '(s) en (l) laat je weg.'],
      beeld: b('ev-voorwaarde', 'Een vat in evenwicht met NO₂ en N₂O₄.') },
    { ld: 'voorwaarde', titel: 'Drie voorbeelden', stap: true, tabel: { kop: ['Evenwicht', 'Voorwaarde'], rijen: [['N₂ + 3 H₂ ⇌ 2 NH₃', 'K = [NH₃]² : ([N₂] · [H₂]³)'], ['C(s) + CO₂ ⇌ 2 CO', 'K = [CO]² : [CO₂]'], ['HF + H₂O(l) ⇌ F⁻ + H₃O⁺', 'K = [F⁻] · [H₃O⁺] : [HF]']] } },
    { ld: 'voorwaarde', bankvraag: 'ev06' },
    { ld: 'kq', titel: 'Waar ligt het evenwicht?', stap: true, punten: ['<b>K veel groter dan 1</b>: rechts, veel product', '<b>K veel kleiner dan 1</b>: links, veel beginstof', 'NO₂/N₂O₄ bij 25 °C: K ≈ 170'],
      beeld: b('ev-ligging', 'Een vat bij 25 graden met bijna alleen N₂O₄.') },
    { ld: 'kq', titel: 'Vergelijk Q met K', stap: true, tabel: { kop: ['Q en K', 'Wat gebeurt er?'], rijen: [['Q = K', 'evenwicht'], ['Q kleiner dan K', 'verschuift naar rechts'], ['Q groter dan K', 'verschuift naar links']] }, na: 'Q is de concentratiebreuk op dit moment. Alleen bij evenwicht is Q gelijk aan K.' },
    { ld: 'kq', bankvraag: 'ev11' },
    { ld: 'tabel', titel: 'De omzettingstabel', stap: true, punten: ['<b>B</b>egin: wat zit erin?', '<b>O</b>mzetting: in de molverhouding', '<b>E</b>venwicht: begin + omzetting', 'Vul de laatste rij in bij K.'] },
    { ld: 'tabel', titel: 'Zo reken je', stap: true, tekst: '1,00 L met 0,10 mol N₂O₄. Bij evenwicht is 0,040 mol N₂O₄ omgezet in NO₂.', som: [['[N₂O₄] = 0,10 − 0,040 = 0,060 M', '', 'Er verdwijnt 0,040.'], ['[NO₂] = 0 + 2 × 0,040 = 0,080 M', '', 'Molverhouding 1 : 2.'], ['K = [NO₂]² : [N₂O₄]', '', 'N₂O₄ ⇌ 2 NO₂.'], ['K = 0,080² : 0,060 = 0,11', '', '']] },
    { ld: 'tabel', titel: 'Dezelfde som in de tabel', stap: true, tabel: { kop: ['mol/L', 'N₂O₄', 'NO₂'], rijen: [['begin', '0,10', '0'], ['omzetting', '−0,040', '+0,080'], ['evenwicht', '0,060', '0,080']] } },
    { ld: 'tabel', bankvraag: 'ev15' },
    { ld: 'ksv', titel: 'Oplosbaarheidsproduct', stap: true, punten: ['PbCl₂(s) ⇌ Pb²⁺ + 2 Cl⁻', '<b>K<sub>s</sub> = [Pb²⁺] · [Cl⁻]²</b>', 'De vaste stof staat er niet in.', 'Kleine K<sub>s</sub>: slecht oplosbaar'] },
    { ld: 'ksv', titel: 'Verdelingsconstante', stap: true, punten: ['Een stof verdeelt zich over twee vloeistoflagen.', '<b>K<sub>v</sub> = [stof] in laag 1 : [stof] in laag 2</b>', 'Zo werkt extraheren.'] },
    { ld: 'ksv', bankvraag: 'bij4' },
    { ld: 'beschouwing', titel: 'Meer beginstof erbij', stap: true, punten: ['Q wordt <b>kleiner</b> dan K.', 'De reactie naar rechts wint tijdelijk.', 'Het evenwicht verschuift naar <b>rechts</b>.', 'K blijft gelijk.'],
      beeld: b('ev-concentratie', 'Er komt NO₂ bij in het vat. Er ontstaat meer N₂O₄.') },
    { ld: 'beschouwing', titel: 'Volume kleiner', stap: true, punten: ['Alle concentraties gaan omhoog.', 'Het evenwicht verschuift naar de kant met de <b>minste gasdeeltjes</b>.', 'Eerst donkerder, daarna iets lichter'],
      beeld: b('ev-volume', 'Een afgesloten spuit met bruin gas. De zuiger gaat erin: het gas wordt eerst donkerder en daarna iets lichter.', 'spuit-no2') },
    { ld: 'beschouwing', titel: 'Evenveel gasdeeltjes', stap: true, punten: ['H₂ + I₂ ⇌ 2 HI', 'Links 2 mol, rechts 2 mol gas', 'Q blijft gelijk: <b>geen verschuiving</b>'],
      beeld: b('ev-evenveel', 'Een vat met waterstof, jood en waterstofjodide. De zuiger maakt het volume kleiner.') },
    { ld: 'beschouwing', titel: 'Temperatuur hoger', stap: true, punten: ['Verschuift naar de <b>endotherme</b> kant', 'Alleen de temperatuur verandert <b>K</b>.'],
      beeld: b('ev-temperatuur', 'Een warm vat. Er is meer bruin NO₂ dan bij een lagere temperatuur.') },
    { ld: 'beschouwing', titel: 'Katalysator', stap: true, punten: ['Heen én terug gaan evenveel sneller.', '<b>Geen</b> verschuiving', 'Wel een kortere <b>insteltijd</b>'],
      beeld: b('ev-katalysator', 'Een vat met katalysator. Het evenwicht is er sneller.') },
    { ld: 'beschouwing', titel: 'Verdunnen', stap: true, punten: ['Fe³⁺ + SCN⁻ ⇌ FeSCN²⁺ (rood)', 'Verschuift naar de kant met de <b>meeste</b> opgeloste deeltjes', 'De kleur wordt extra licht.'],
      beeld: b('ev-verdunnen', 'Een rode oplossing wordt verdund en wordt lichter.') },
    { ld: 'beschouwing', bankvraag: 'ev25' },
  ]
});
})();
