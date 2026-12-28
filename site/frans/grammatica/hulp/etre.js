/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('fr');

export default {
  'vb-sommes': {
    meer: P(`Fransen zeggen in een gesprek bijna nooit ${e('nous')}. Ze zeggen ${e('on')}. ${e('On est prêts')} betekent gewoon: we zijn klaar.`, `Het gekke is dat ${e('on')} over meer mensen gaat, maar de vorm van <b>één</b> persoon krijgt: ${e('est')}. Het lijkt op <i>men</i>: men <b>is</b>.`)
      + anim('fr-et-on', 'Drie mensen zeggen nous sommes of on est. Dat betekent hetzelfde.', [
        ['Wij drieën: nous sommes prêts.', { ...Z(45, 'nous*3 sommes*3 prêts'), a: ['pop', 140, 180], b: ['pop', 180, 180, { k: 4 }], c: ['pop', 220, 180, { k: 6 }] }],
        ['In een gesprek zeg je on.', { ...Z(45, 'nous:on*2 sommes:…*g prêts'), a: ['pop', 140, 180], b: ['pop', 180, 180, { k: 4, arm: 1 }], c: ['pop', 220, 180, { k: 6 }] }],
        ['Drie mensen, maar de vorm van één: on est.', { ...Z(45, 'nous:on*2 sommes:est*2 prêts'), a: ['pop', 140, 180, { arm: 1 }], b: ['pop', 180, 180, { k: 4, arm: 1 }], c: ['pop', 220, 180, { k: 6, arm: 1 }] }]
      ])
  },
  ...geen({ wat: 'Eén tabel om te leren; in het Nederlands is zijn net zo onregelmatig.', 'vb-suis': 'De vorm komt rechtstreeks uit de tabel.', 'vb-est': 'Het vervangen door elle staat bij Zo doe je het.', 'vb-sont': 'Het vervangen door ils staat bij Zo doe je het.' }),
  'zo-doe-je-het': {
    snap: P(`Staat er een naam of een ding in plaats van een voornaamwoord? Vervang het. ${e('Le chat')} wordt ${e('il')}. ${e('Le chat et le chien')} worden ${e('ils')}.`, `Hoor je er zelf bij? Dan is het ${e('nous')}: ${e('Papa et moi')} zijn samen wij. Daarna kijk je in de tabel.`)
      + anim('fr-et-vervang', 'De kat wordt il, de kat en de hond worden ils.', [
        ['Le chat … petit. Wie is dat?', { ...Z(45, 'le_chat …*g petit'), a: ['kat', 150, 180, { z: 1.3 }] }],
        ['Eén dier: il. Dus est.', { ...Z(45, 'le_chat:il*3 …:est*3 petit'), a: ['kat', 150, 180, { z: 1.3 }] }],
        ['De hond komt erbij: ils. Dus sont.', { ...Z(45, 'le_chat:ils*2 …:sont*2 petit +s'), a: ['kat', 130, 180, { z: 1.3 }], b: ['hond', 220, 180, { z: 1.3 }] }]
      ])
  },
  vervolg: [{ naar: 'avoir.html?tab=uitleg', tekst: 'Avoir', waarom: 'Het andere werkwoord dat je overal nodig hebt.' }]
}
