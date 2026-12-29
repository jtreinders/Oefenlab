/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('de');

export default {
  wat: {
    snap: P(`Elke persoon heeft een eigen sleutel. Bij ${e('ich')} past alleen ${e('bin')} of ${e('habe')}. Bij ${e('du')} past ${e('bist')} of ${e('hast')}.`, `Veel vormen lijken op het Nederlands: <i>ben – ${e('bin')}</i>, <i>bent – ${e('bist')}</i>, <i>is – ${e('ist')}</i>. Alleen ${e('sind')} en ${e('seid')} zijn echt nieuw.`)
      + anim('de-sh-sleutel', 'Elke persoon krijgt zijn eigen vorm van sein.', [
        ['Ich zoekt een vorm van sein.', { ...Z(45, 'o:ich …*g nett'), p: ['pop', 130, 182], s: ['sleutel', 230, 170, { z: 1.4 }] }],
        ['Bij ich past bin.', { ...Z(45, 'o:ich …:bin*2 nett'), p: ['pop', 180, 182, { arm: 1 }] }],
        ['Praat je tegen iemand? Du: dan past bist.', { ...Z(45, 'o:du …:bist*3 nett'), p: ['pop', 110, 182, { wijst: 1 }], q: ['pop', 240, 182, { k: 6 }] }],
        ['Over één ander: er of sie. Dan past ist.', { ...Z(45, 'o:sie …:ist*4 nett'), p: ['pop', 80, 182], r: ['pop', 120, 182, { k: 4 }], q: ['pop', 270, 182, { k: 6 }] }]
      ])
  },
  'vb-seid': {
    snap: P(`${e('Ihr')} betekent <i>jullie</i>. Je praat dus tegen een groepje. Het Nederlands zegt dan <i>jullie zijn</i>, met dezelfde vorm als bij <i>wij</i>.`, `Het Duits heeft voor ${e('ihr')} een eigen vorm: ${e('ihr seid')}. Zit je zelf in het groepje? Dan is het ${e('wir sind')}.`)
      + anim('de-sh-ihr', 'Tegen een groepje zeg je ihr seid. Sta je er zelf bij, dan wir sind.', [
        ['Je praat tegen een groepje: ihr.', { ...Z(40, 'o:ihr …*g toll'), p: ['pop', 80, 182, { wijst: 1 }], a: ['pop', 220, 182, { k: 6 }], b: ['pop', 255, 182, { k: 4 }], c: ['pop', 290, 182, { k: 2 }] }],
        ['Daar hoort seid bij: ihr seid toll.', { ...Z(40, 'o:ihr …:seid*2 toll'), p: ['pop', 80, 182, { wijst: 1 }], a: ['pop', 220, 182, { k: 6 }], b: ['pop', 255, 182, { k: 4 }], c: ['pop', 290, 182, { k: 2 }] }],
        ['Ga je er zelf bij staan? Dan is het wir sind.', { ...Z(40, 'o:wir …:sind*3 toll'), p: ['pop', 185, 182], a: ['pop', 220, 182, { k: 6 }], b: ['pop', 255, 182, { k: 4 }], c: ['pop', 290, 182, { k: 2 }] }]
      ])
  },
  ...geen({ 'vb-bin': 'Een vorm uit de tabel.', 'vb-hast': 'Een vorm uit de tabel; de weggevallen b staat bij Zo doe je het.', 'vb-haben': 'Een vorm uit de tabel.' }),
  'zo-doe-je-het': {
    snap: P(`Bij ${e('haben')} hoef je maar één ding te onthouden: bij ${e('du')} en ${e('er')} valt de b eruit.`, `Zonder die b zijn ze bijna Nederlands: <i>jij hebt</i> is ${e('du hast')}, <i>hij heeft</i> is ${e('er hat')}. Bij alle andere personen blijft de b staan.`)
      + anim('de-sh-b', 'Bij du en er valt de b uit haben.', [
        ['ich habe: met een b.', { ...Z(50, 'o:ich ha +b*2 +uit:e'), k: ['kop', 180, 178, { z: 1.4 }] }],
        ['Bij du valt de b eruit …', { ...Z(50, 'o:du ha +uit:st*3'), 'w.b': ['woord', 300, 130, { t: 'b', k: 2, b: 27, m: 17 }], k: ['kop', 180, 178, { z: 1.4 }] }],
        ['… en bij er ook: er hat.', { ...Z(50, 'o:er ha +uit:t*3'), 'w.b': ['woord', 300, 130, { t: 'b', k: 2, b: 27, m: 17 }], k: ['kop', 180, 178, { z: 1.4 }] }],
        ['Bij ihr is de b weer terug: ihr habt.', { ...Z(50, 'o:ihr ha +b*2 +uit:t*3'), k: ['kop', 180, 178, { z: 1.4 }] }]
      ])
  },
  vervolg: [
    { naar: 'perfekt.html?tab=uitleg', tekst: 'Perfekt', waarom: 'Daar heb je sein en haben nodig voor de verleden tijd.' },
    { naar: 'praesens.html?tab=uitleg', tekst: 'Präsens: regelmatige werkwoorden', waarom: 'Daar leer je de uitgangen van gewone werkwoorden.' }
  ]
}
