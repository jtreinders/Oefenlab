/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('de');

export default {
  wat: {
    snap: P(`Stel je een cadeautje voor. Er zijn drie rollen. Iemand <b>geeft</b> (onderwerp), iets <b>wordt gegeven</b> (lijdend voorwerp) en iemand <b>krijgt</b> het. De krijger staat in de Dativ.`, `${e('Der Mann gibt dem Kind einen Ball.')} Aan wie geeft hij de bal? ${e('Dem Kind')}.`)
      + anim('de-da-cadeau', 'De man geeft een bal aan het kind. Wie krijgt, staat in de Dativ.', [
        ['Wie geeft? Der Mann.', { ...Z(40, 'der_Mann*3 gibt'), a: ['pop', 80, 182, { wijst: 1 }], b: ['bal', 125, 165], c: ['pop', 280, 182, { k: 4, z: .75 }] }],
        ['Wat geeft hij? Einen Ball.', { ...Z(40, 'der_Mann*3 gibt einen_Ball*2'), a: ['pop', 80, 182, { wijst: 1 }], b: ['bal', 185, 165], c: ['pop', 280, 182, { k: 4, z: .75 }] }],
        ['Aan wie? Dem Kind. De krijger staat in de Dativ.', { ...Z(40, 'der_Mann*3 gibt dem_Kind*4 einen_Ball*2'), a: ['pop', 80, 182], b: ['bal', 252, 182], c: ['pop', 280, 182, { k: 4, z: .75, arm: 1 }] }]
      ]),
    voorkennis: [{ naar: 'nominativ-akkusativ.html?tab=uitleg', tekst: 'Nominativ en Akkusativ', waarom: 'Daar leer je eerst de eerste twee naamvallen.' }]
  },
  'vb-der': {
    snap: P(`Je kent ${e('der')} als mannelijk. In de Dativ is ${e('der')} juist <b>vrouwelijk</b>. Dat voelt als een verkleedpartij.`, `Vraag dus altijd eerst: wat is het gewone lidwoord? ${e('Die Oma')} is vrouwelijk. In de Dativ wordt dat ${e('der')}: ${e('Ich helfe der Oma.')}`)
      + anim('de-da-verkleed', 'Die Oma wordt in de Dativ der Oma, der Opa wordt dem Opa.', [
        ['Gewoon: die Oma en der Opa.', { ...Z(50, 'die*6 Oma', { x: 95 }), ...Z(50, 'der*3 Opa', { x: 265 }), a: ['pop', 95, 180, { k: 6 }], b: ['pop', 265, 180, { k: 3 }] }],
        ['De Dativ komt. Iedereen wisselt van lidwoord.', { ...Z(50, 'die:…*g Oma', { x: 95 }), ...Z(50, 'der:…*g Opa', { x: 265 }), a: ['pop', 95, 180, { k: 6 }], b: ['pop', 265, 180, { k: 3 }] }],
        ['der Oma: vrouwelijk. dem Opa: mannelijk.', { ...Z(50, 'die:der*6 Oma', { x: 95 }), ...Z(50, 'der:dem*3 Opa', { x: 265 }), a: ['pop', 95, 180, { k: 6 }], b: ['pop', 265, 180, { k: 3 }] }]
      ])
  },
  ...geen({ 'vb-dem': 'Bij helfen helpt de vraag aan wie of voor wie; dat staat bij de uitleg.', 'vb-den': 'De -n in het meervoud wordt uitgelegd bij Zo doe je het.' }),
  'zo-doe-je-het': {
    snap: P(`In het meervoud wil de Dativ twee keer een n: één aan het lidwoord en één aan het woord. ${e('die Hunde')} wordt ${e('den Hunden')}.`, `Eindigt het woord al op een n of op een s? Dan komt er niets bij: ${e('den Katzen, den Autos')}.`)
      + anim('de-da-n', 'Den Hunden krijgt twee keer een n.', [
        ['Gewoon meervoud: die Hunde.', { ...Z(50, 'l:die Hunde'), a: ['hond', 130, 180], b: ['hond', 230, 180] }],
        ['Dativ: het lidwoord krijgt een n: den.', { ...Z(50, 'l:de +n*2 Hunde'), a: ['hond', 130, 180], b: ['hond', 230, 180] }],
        ['En het woord ook: den Hunden.', { ...Z(50, 'l:de +n*2 Hunde +n2:n*2'), a: ['hond', 130, 180], b: ['hond', 230, 180] }]
      ])
  },
  vervolg: [
    { naar: 'voorzetsels-vaste-naamval.html?tab=uitleg', tekst: 'Voorzetsels met een vaste naamval', waarom: 'Daar zie je na welke voorzetsels de Dativ komt.' }
  ]
}
