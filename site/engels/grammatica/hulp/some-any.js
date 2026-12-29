/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('en');

export default {
  wat: {
    snap: P(`Kijk of je zeker weet dat er iets is. Zie je koekjes liggen? Dan zijn ze er: ${e('There are some biscuits.')}`, `Is de trommel leeg, of weet je het niet? Dan is het ${e('any')}: ${e("There aren't any biscuits")} en ${e('Are there any biscuits?')}`)
      + anim('en-some-trommel', 'Een volle doos hoort bij some, een lege of dichte doos bij any.', [
        ['Je ziet appels. Ze zijn er: some.', { d: ['mand', 180, 180, { z: 1.7 }], a: ['appel', 160, 150], b: ['appel', 198, 150], ...Z(40, 'there_are some*1 red_apples') }],
        ['De mand is leeg: not … any.', { d: ['mand', 180, 180, { z: 1.7 }], ...Z(40, "there_are:there_aren't some:any*2 red_apples") }],
        ['Er ligt een doek overheen. Je vraagt het: any?', { d: ['mand', 180, 180, { z: 1.7 }], k: ['kader', 180, 143, { b: 86, h: 14, k: 3 }], v: ['vraag', 260, 170], ...Z(40, "there_are:are_there some:any*2 red_apples ?*t") }]
      ]),
    voorkennis: [{ naar: 'much-many.html?tab=uitleg', tekst: 'much en many', waarom: 'Daar leer je wat je wel en niet kunt tellen.' }]
  },
  ...geen({ 'vb-some': 'Gewone zin; het beeld staat bij de uitleg.', 'vb-any': 'Ontkenning; het beeld staat bij de uitleg.', 'vb-any-2': 'Vraag; het beeld staat bij de uitleg.' }),
  'zo-doe-je-het': {
    meer: P(`Bied je iemand iets aan? Dan gebruik je toch ${e('some')} in de vraag: ${e('Would you like some cake?')}`, `Dat is logisch. De taart staat er al, en je hoopt op een ja. Met ${e('any')} klink je alsof je twijfelt of er wel taart is.`)
      + anim('en-some-aanbod', 'Iemand biedt taart aan en vraagt met some.', [
        ['De taart staat klaar. Je weet dat hij er is.', { a: ['pop', 80, 182, { k: 4, wijst: 1 }], t: ['taart', 130, 182], b: ['pop', 280, 182, { k: 6 }] }],
        ['Je biedt aan: Would you like some cake?', { a: ['pop', 80, 182, { k: 4, wijst: 1 }], t: ['taart', 130, 182], b: ['pop', 280, 182, { k: 6 }], s: ['ballon', 92, 138, { t: 'Would you like some cake?', k: 1 }] }],
        ['Je hoopt op een ja.', { a: ['pop', 80, 182, { k: 4 }], t: ['taart', 240, 182], b: ['pop', 280, 182, { k: 6, arm: 1 }], s: ['ballon', 268, 136, { t: 'Yes, please!', naar: -1 }] }]
      ])
  },
  vervolg: [
    { naar: 'present-simple-vragen.html?tab=uitleg', tekst: 'Present simple: do, does, don’t, doesn’t', waarom: 'Any staat vaak in vragen en ontkenningen. Daar leer je die maken.' }
  ]
}
