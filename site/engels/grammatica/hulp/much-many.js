/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('en');

export default {
  wat: {
    snap: P(`Doe de teltest: zet er <i>één, twee, drie</i> voor. Kan dat, dan is het ${e('many')}. Eén ei, twee eieren: ${e('many eggs')}.`, `Eén rijst, twee rijsten? Dat zeg je niet. Rijst schep je, die tel je niet. Dan is het ${e('much')}: ${e('much rice')}.`)
      + anim('en-mm-teltest', 'Eieren kun je tellen, water in een glas niet.', [
        ['Eieren: één, twee, drie. Je kunt ze tellen.', { e1: ['ei', 50, 165, { z: 1.2, l: '1' }], e2: ['ei', 90, 165, { z: 1.2, l: '2' }], e3: ['ei', 130, 165, { z: 1.2, l: '3' }] }],
        ['Kun je tellen? Dan many eggs.', { e1: ['ei', 50, 165, { z: 1.2, l: '1' }], e2: ['ei', 90, 165, { z: 1.2, l: '2' }], e3: ['ei', 130, 165, { z: 1.2, l: '3' }], ...Z(60, 'many*1 eggs', { x: 90 }) }],
        ['Melk giet je. Je zegt niet: één melk, twee melken.', { e1: ['ei', 50, 165, { z: 1.2, l: '1' }], e2: ['ei', 90, 165, { z: 1.2, l: '2' }], e3: ['ei', 130, 165, { z: 1.2, l: '3' }], ...Z(60, 'many*1 eggs', { x: 90 }), g: ['glas', 265, 165, { z: 1.6, v: .2, k: '#eef3f8' }] }],
        ['Kun je niet tellen? Dan much milk.', { e1: ['ei', 50, 165, { z: 1.2, l: '1' }], e2: ['ei', 90, 165, { z: 1.2, l: '2' }], e3: ['ei', 130, 165, { z: 1.2, l: '3' }], ...Z(60, 'many*1 eggs', { x: 90 }), g: ['glas', 265, 165, { z: 1.6, v: .9, k: '#eef3f8' }], ...Z(60, 'much*2 milk', { x: 265 }) }]
      ]),
    voorkennis: [{ naar: 'meervoud.html?tab=uitleg', tekst: 'Meervoud', waarom: 'Bij many staat altijd een meervoud. Daar leer je hoe je dat maakt.' }]
  },
  ...geen({ 'vb-books': 'De teltest bij de uitleg past hier direct.', 'vb-time': 'De teltest bij de uitleg past hier direct.', 'vb-people': 'People is al meervoud; de teltest bij de uitleg past hier.' }),
  'zo-doe-je-het': {
    snap: P(`Geld is een valkuil. Je telt toch euro's? Ja: ${e('euros')} kun je tellen, dus ${e('many euros')}. Maar ${e('money')} is de hele berg. ${e('One money, two moneys')} zegt niemand. Dus ${e('much money')}.`, 'Kijk dus naar het woord, niet naar het ding.')
      + anim('en-mm-geld', 'Losse euro’s kun je tellen, een berg geld niet.', [
        ['Losse munten: één euro, twee euro’s. Many euros.', { a: ['munt', 110, 170], b: ['munt', 180, 170], c: ['munt', 250, 170], ...Z(60, 'many*1 euros') }],
        ['Schuif ze op een hoop …', { a: ['munt', 165, 170], b: ['munt', 180, 150], c: ['munt', 195, 170], ...Z(60, '…*g') }],
        ['… en noem de hele hoop: money. Much money.', { a: ['munt', 165, 170], b: ['munt', 180, 150], c: ['munt', 195, 170], ...Z(60, '…:much*2 money') }]
      ]),
    meer: P(`In een gewone zin klinkt ${e('much')} stijf. Een Engelsman zegt dan liever ${e('a lot of')}. Dat past bij allebei: ${e('a lot of eggs, a lot of milk')}.`, `Zo hoef je in een gewone zin niet te kiezen. Bij vragen en ontkenningen gebruik je ${e('much')} en ${e('many')} wel.`)
      + anim('en-mm-lot', 'A lot of past bij eieren en bij melk.', [
        ['Eieren en melk. Tellen en niet tellen.', { e1: ['ei', 70, 170, { z: 1.2 }], e2: ['ei', 105, 170, { z: 1.2 }], g: ['glas', 260, 170, { z: 1.4, v: .9, k: '#eef3f8' }], ...Z(100, 'eggs', { x: 88 }), ...Z(100, 'milk', { x: 260 }) }],
        ['A lot of past bij allebei.', { e1: ['ei', 70, 170, { z: 1.2 }], e2: ['ei', 105, 170, { z: 1.2 }], g: ['glas', 260, 170, { z: 1.4, v: .9, k: '#eef3f8' }], ...Z(100, 'eggs', { x: 88 }), ...Z(100, 'milk', { x: 260 }), ...Z(30, 'a_lot_of*4') }],
        ['a lot of eggs, a lot of milk', { e1: ['ei', 70, 170, { z: 1.2 }], e2: ['ei', 105, 170, { z: 1.2 }], g: ['glas', 260, 170, { z: 1.4, v: .9, k: '#eef3f8' }], ...Z(100, 'eggs', { x: 88 }), ...Z(100, 'milk', { x: 260 }), ...Z(65, 'a_lot_of*4', { x: 88 }), ...Z(65, 'al2:a_lot_of*4', { x: 260 }) }]
      ])
  },
  vervolg: [
    { naar: 'some-any.html?tab=uitleg', tekst: 'some en any', waarom: 'Nog twee woorden voor een hoeveelheid, die afhangen van de soort zin.' }
  ]
}
