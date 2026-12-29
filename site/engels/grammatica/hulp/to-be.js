/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('en');

export default {
  wat: {
    snap: P('In het Nederlands heb je <i>ben, bent, is</i> en <i>zijn</i>. Het Engels heeft er maar drie. Denk aan drie huizen. Elk woord voor een persoon woont in één huis.', `In het huis ${e('am')} woont alleen ${e('I')}. Bij ${e('is')} wonen ${e('he, she')} en ${e('it')}. De rest woont bij ${e('are')}.`)
      + anim('en-be-huizen', 'Drie huizen: am, is en are. Elk woord loopt naar zijn eigen huis.', [
        ['Zes woorden zoeken hun huis: am, is of are.', { ...Z(30, 'I he she you we they'), a: ['huis', 60, 150, { z: 1.5, k: 2, l: 'am' }], b: ['huis', 180, 150, { z: 1.5, k: 1, l: 'is' }], c: ['huis', 300, 150, { z: 1.5, k: 3, l: 'are' }] }],
        ['I woont alleen: I am.', { ...Z(30, 'he she you we they'), 'w.i': ['woord', 60, 70, { t: 'I', k: 2, b: 30, m: 17 }], a: ['huis', 60, 150, { z: 1.5, k: 2, l: 'am' }], b: ['huis', 180, 150, { z: 1.5, k: 1, l: 'is' }], c: ['huis', 300, 150, { z: 1.5, k: 3, l: 'are' }] }],
        ['Eén persoon of ding woont bij is: he is, she is.', { ...Z(30, 'you we they'), ...Z(70, 'he*1 she*1'), 'w.i': ['woord', 60, 70, { t: 'I', k: 2, b: 30, m: 17 }], a: ['huis', 60, 150, { z: 1.5, k: 2, l: 'am' }], b: ['huis', 180, 150, { z: 1.5, k: 1, l: 'is' }], c: ['huis', 300, 150, { z: 1.5, k: 3, l: 'are' }] }],
        ['De anderen wonen bij are: you are, we are, they are.', { ...Z(70, 'he*1 she*1'), ...Z(36, 'you*3 we*3', { x: 300 }), ...Z(70, 'they*3', { x: 300 }), 'w.i': ['woord', 60, 70, { t: 'I', k: 2, b: 30, m: 17 }], a: ['huis', 60, 150, { z: 1.5, k: 2, l: 'am' }], b: ['huis', 180, 150, { z: 1.5, k: 1, l: 'is' }], c: ['huis', 300, 150, { z: 1.5, k: 3, l: 'are' }] }]
      ]),
    voorkennis: [{ naar: 'voornaamwoorden.html?tab=uitleg', tekst: 'Voornaamwoorden: I, me, my …', waarom: 'Daar leer je I, you, he en she.' }]
  },
  'vb-are-2': {
    snap: P(`Je maakt een vraag door twee woorden te laten ruilen. De vorm van ${e('to be')} springt over het onderwerp heen. Meer verandert er niet.`, `Gewone zin: ${e('She is late.')} Vraag: ${e('Is she late?')}`, 'Precies zo gaat het in het Nederlands: <i>zij is laat</i>, <i>is zij laat?</i>')
      + anim('en-be-vraag', 'Het woord is springt over she heen. Zo wordt de zin een vraag.', [
        ['Een gewone zin: She is late.', { ...Z(70, 'She is*1 late .*t'), p: ['pop', 110, 180, { k: 6 }], k: ['klok', 230, 178, { u: 9, min: 10 }] }],
        ['Is springt naar voren, over she heen.', { ...Z(70, 'is*1 she late .*t'), p: ['pop', 110, 180, { k: 6 }], k: ['klok', 230, 178, { u: 9, min: 10 }] }],
        ['Nu is het een vraag: Is she late?', { ...Z(70, 'is:Is*1 she late ?*t'), p: ['pop', 110, 180, { k: 6 }], k: ['vraag', 230, 172, {}] }]
      ])
  },
  ...geen({ 'vb-am': 'Eén regel: bij I hoort am. Dat staat er al.', 'vb-is': 'Zelfde regel als in Uitleg; het omzetten naar she staat bij Zo doe je het.', 'vb-are': 'Het omzetten naar they staat bij Zo doe je het.' }),
  'zo-doe-je-het': {
    snap: P(`Is het onderwerp lang? Ruil het in voor een kort woord. Dan zie je meteen welke vorm erbij hoort.`, `${e('My little brother')} is één jongen, dus ${e('he')}. Dan is het ${e('he is')}. Komt zijn vriend erbij, dan zijn het er twee: ${e('they')}. Dan is het ${e('they are')}.`)
      + anim('en-be-ruil', 'Een lang onderwerp wordt ingeruild voor he of they.', [
        ['Een lang onderwerp: my little brother.', { ...Z(45, 'o:my_little_brother …*g happy'), a: ['pop', 180, 180, { k: 3 }] }],
        ['Dat is één jongen: he. Dus he is.', { ...Z(45, 'o:he*2 …:is*1 happy'), a: ['pop', 180, 180, { k: 3 }] }],
        ['Zijn vriend komt erbij. Nu zijn het er twee.', { ...Z(45, 'o:my_brother_and_his_friend …*g happy'), a: ['pop', 155, 180, { k: 3 }], b: ['pop', 205, 180, { k: 4 }] }],
        ['Twee personen: they. Dus they are.', { ...Z(45, 'o:they*2 …:are*1 happy'), a: ['pop', 155, 180, { k: 3 }], b: ['pop', 205, 180, { k: 4 }] }]
      ])
  },
  vervolg: [
    { naar: 'present-continuous.html?tab=uitleg', tekst: 'Present continuous', waarom: 'Daar gebruik je am, is en are om te zeggen wat nu bezig is.' },
    { naar: 'have-got.html?tab=uitleg', tekst: 'have got / has got', waarom: 'Daar leer je een ander werkwoord dat verandert bij he, she en it.' }
  ]
}
