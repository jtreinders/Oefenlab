/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen } from '../../../gedeeld/taalbeeld.js';

export default {
  wat: { voorkennis: [{ naar: '../grammaticalab/lidwoord.html?tab=uitleg', tekst: 'Lidwoord', waarom: 'Daar leer je wat een lidwoord is.' }],
    snap: P('Waarom is het <i>de tafel</i> en <i>het bed</i>? Daar is meestal geen reden voor. Je leert het per woord. Maar twee groepen kun je <b>altijd</b> goed hebben.', 'Klein gemaakt: altijd <b>het</b>. <i>De hond, het hondje.</i> Meer dan één: altijd <b>de</b>. <i>De honden, de hondjes.</i>')
      + anim('nl-dh-hondje', 'De hond wordt klein: het hondje. Meer hondjes: de hondjes.', [
        ['De hond.', { ...Z(45, 'l:de*3 w:hond'), a: ['hond', 180, 182, { z: 1.8 }] }],
        ['Klein gemaakt: het hondje.', { ...Z(45, 'l:het*2 w:hondje'), a: ['hond', 180, 182, { z: .8 }] }],
        ['Meer dan één: de hondjes. Meervoud wint.', { ...Z(45, 'l:de*3 w:hondjes'), a: ['hond', 180, 182, { z: .8 }], b: ['hond', 125, 182, { z: .8 }], c: ['hond', 235, 182, { z: .8 }] }]
      ])
  },
  ...geen({ 'vb-de': 'Dit moet je per woord leren of opzoeken.', 'vb-het': 'Dit moet je per woord leren of opzoeken.', 'vb-de-2': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-het-2': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-de-3': 'Een vaste regel voor woorden op -ing; dat staat er al.' }),
  'zo-doe-je-het': {
    meer: P('Een paar woorden kunnen <b>allebei</b>, maar dan verandert de betekenis. <i>Het bos</i> is een plek met bomen. <i>De bos</i> is een bundel, zoals een bos bloemen.', 'Zo is <i>de bal</i> om mee te voetballen en <i>het bal</i> een feest waar je danst. Eén klein woordje maakt dus een groot verschil.')
      + anim('nl-dh-bos', 'Het bos is een plek met bomen. De bos is een bundel bloemen.', [
        ['Bos. Wat bedoel je?', { ...Z(45, 'l:…*g bos'), v: ['vraag', 180, 170, { z: 1.4 }] }],
        ['Het bos: een plek met bomen.', { ...Z(45, 'l:het*2 bos'), a: ['boom', 130, 182, { z: 1.4 }], b: ['boom', 180, 182, { z: 1.6 }], c: ['boom', 230, 182, { z: 1.4 }] }],
        ['De bos: een bundel bloemen.', { ...Z(45, 'l:de*3 bos'), a: ['bloem', 165, 182, { rot: -14, z: 1.2 }], b: ['bloem', 180, 182, { z: 1.3, k: 2 }], c: ['bloem', 195, 182, { rot: 14, z: 1.2 }] }]
      ])
  },
  vervolg: [{ naar: 'verwijswoorden.html?tab=uitleg', tekst: 'Verwijswoorden: die, dat, deze, dit', waarom: 'Daar kies je die of dat bij een de-woord of een het-woord.' }]
}
