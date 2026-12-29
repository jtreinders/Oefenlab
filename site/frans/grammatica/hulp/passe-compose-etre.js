/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('fr');

export default {
  wat: {
    snap: P(`Denk aan een huis. Je komt aan, gaat naar binnen, gaat de trap op, valt van de trap, gaat naar buiten en vertrekt. Al die werkwoorden krijgen ${e('être')}.`, `Het Nederlands helpt vaak mee: je <b>bent</b> aangekomen, je <b>bent</b> gevallen, je <b>bent</b> vertrokken. Ook daar gebruik je <i>zijn</i>.`)
      + anim('fr-pe-huis', 'Iemand komt aan bij een huis, gaat naar binnen en vertrekt weer.', [
        ['Il est arrivé: hij is aangekomen.', { ...Z(40, 'il est*2 arrivé*3'), h: ['huis', 200, 182, { z: 2.4 }], p: ['pop', 110, 182] }],
        ['Il est entré: hij is naar binnen gegaan.', { ...Z(40, 'il est*2 arrivé:entré*3'), h: ['huis', 200, 182, { z: 2.4 }], p: ['pop', 200, 182, { z: .7 }] }],
        ['Il est parti: hij is vertrokken.', { ...Z(40, 'il est*2 arrivé:parti*3'), h: ['huis', 200, 182, { z: 2.4 }], p: ['pop', 310, 182] }]
      ]),
    voorkennis: [{ naar: 'etre.html?tab=uitleg', tekst: 'être: je suis, tu es, il est …', waarom: 'Je hebt suis, es en est nodig. Die oefen je daar.' }]
  },
  'vb-sont': {
    snap: P(`Bij ${e('être')} werkt het deelwoord als een bijvoeglijk naamwoord. Vergelijk ${e('elles sont petites')} met ${e('elles sont tombées')}. Je kijkt twee keer naar het onderwerp.`, `Vrouwelijk? Zet er een ${e('e')} bij. Meer dan één? Zet er een ${e('s')} bij. Bij ${e('elles')} dus allebei: ${e('-es')}.`)
      + anim('fr-pe-es', 'Bij elle komt er een e achter tombé, bij elles ook een s.', [
        ['Il est tombé. Niets erbij.', { ...Z(45, 'il est tombé*3'), p: ['pop', 180, 182, { k: 3, rot: 80 }] }],
        ['Elle est tombée. Vrouwelijk: een e.', { ...Z(45, 'il:elle est tombé*3 +e*6'), p: ['pop', 180, 182, { k: 6, rot: 80 }] }],
        ['Elles sont tombées. Meer dan één: ook een s.', { ...Z(45, 'il:elles est:sont tombé*3 +e*6 +s*2'), p: ['pop', 130, 182, { k: 6, rot: 80 }], q: ['pop', 230, 182, { k: 6, rot: 80 }] }]
      ]),
    voorkennis: [{ naar: 'bijvoeglijk-naamwoord.html?tab=uitleg', tekst: 'Bijvoeglijk naamwoord', waarom: 'Daar oefen je de -e en de -s.' }]
  },
  ...geen({ 'vb-est': 'Mannelijk enkelvoud: er verandert niets.', 'vb-est-2': 'De extra e wordt uitgelegd bij het laatste voorbeeld.' }),
  'zo-doe-je-het': {
    meer: P(`Let op: niet elk werkwoord van bewegen krijgt ${e('être')}. ${e('Il a marché, il a couru, il a nagé')} krijgen ${e('avoir')}.`, `Het verschil: bij ${e('arriver')} en ${e('partir')} ben je daarna op een <b>andere plek</b>. ${e('Nager')} zegt alleen <b>hoe</b> je beweegt. In het Nederlands zeg je ook: ik <b>heb</b> gezwommen.`)
      + anim('fr-pe-vis', 'Rondzwemmen krijgt avoir, vertrekken krijgt être.', [
        ['De vis zwemt rond. Alleen hoe hij beweegt.', { ...Z(40, 'il …*g nagé*3'), k: ['kader', 120, 135, { b: 170, h: 90 }], v: ['vis', 80, 150, { flip: 1 }] }],
        ['Hij is nog op dezelfde plek: il a nagé.', { ...Z(40, 'il …:a*4 nagé*3'), k: ['kader', 120, 135, { b: 170, h: 90 }], v: ['vis', 160, 150, { flip: 1 }] }],
        ['Nu is hij weg, op een andere plek: il est parti.', { ...Z(40, 'il …:est*2 nagé:parti*3'), k: ['kader', 120, 135, { b: 170, h: 90 }], v: ['vis', 290, 150, { flip: 1 }] }]
      ])
  },
  vervolg: [{ naar: 'wederkerend-verleden.html?tab=uitleg', tekst: 'Wederkerend: verleden tijd', waarom: 'Ook die werkwoorden krijgen être.' }]
}
