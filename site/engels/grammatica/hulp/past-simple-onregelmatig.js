/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('en');

export default {
  wat: {
    snap: P(`Regelmatige werkwoorden dragen een jas over hun kleren: ${e('-ed')}. Onregelmatige werkwoorden kleden zich helemaal om. ${e('Drink')} wordt ${e('drank')}.`, `Dat ken je uit het Nederlands: <i>drink</i>, <i>dronk</i>. Veel Engelse vormen lijken op de Nederlandse. Gebruik dat om ze te onthouden.`)
      + anim('en-onr-jas', 'Walk krijgt ed als een jas eromheen. In drink zelf verandert een letter.', [
        ['walk trekt een jas aan: + ed.', { ...Z(50, 'walk +ed*2', { x: 95 }), p: ['pop', 80, 180], j: ['jas', 125, 175, { k: 2 }] }],
        ['drink trekt geen jas aan.', { ...Z(50, 'walk +ed*2', { x: 95 }), p: ['pop', 80, 180], j: ['jas', 125, 175, { k: 2 }], ...Z(50, 'dr +i*3 +nk', { x: 265 }), q: ['pop', 265, 180, { k: 6 }] }],
        ['Het verandert vanbinnen: drank.', { ...Z(50, 'walk +ed*2', { x: 95 }), p: ['pop', 80, 180], j: ['jas', 125, 175, { k: 2 }], ...Z(50, 'dr +i:a*1 +nk', { x: 265 }), q: ['pop', 265, 180, { k: 4, arm: 1 }] }]
      ]),
    voorkennis: [{ naar: 'past-simple-regelmatig.html?tab=uitleg', tekst: 'Past simple: regelmatig (-ed)', waarom: 'Daar leer je eerst de gewone regel met -ed.' }]
  },
  ...geen({ 'vb-went': 'Een vorm om te onthouden; er is niets uit te leggen.', 'vb-saw': 'Een vorm om te onthouden; er is niets uit te leggen.', 'vb-bought': 'Een vorm om te onthouden; er is niets uit te leggen.' }),
  'zo-doe-je-het': {
    snap: P(`Leer ze in groepjes die op elkaar lijken. Dan onthoud je er drie voor de prijs van één.`, `${e('sing – sang')}, ${e('ring – rang')}, ${e('drink – drank')}: de i wordt een a. ${e('Think – thought')}, ${e('bring – brought')}: ze eindigen op -ought.`)
      + anim('en-onr-groep', 'Drie werkwoorden met een i krijgen tegelijk een a.', [
        ['Drie werkwoorden met een i in het midden.', { ...Z(35, 's +i*3 +ng', { x: 110 }), ...Z(80, 'r +i2:i*3 +n2:ng', { x: 110 }), ...Z(125, 'dr +i3:i*3 +nk', { x: 110 }) }],
        ['Vroeger wordt de i overal een a.', { ...Z(35, 's +i:a*1 +ng', { x: 110 }), ...Z(80, 'r +i2:a*1 +n2:ng', { x: 110 }), ...Z(125, 'dr +i3:a*1 +nk', { x: 110 }) }],
        ['Eén regel, drie werkwoorden: sang, rang, drank.', { ...Z(35, 's +i:a*1 +ng', { x: 110 }), ...Z(80, 'r +i2:a*1 +n2:ng', { x: 110 }), ...Z(125, 'dr +i3:a*1 +nk', { x: 110 }), g: ['geluid', 210, 55], t: ['telefoon', 215, 103, { z: .9 }], w: ['glas', 215, 145] }]
      ], { hoog: 160 }),
    meer: P(`In een vraag gaat de verleden tijd naar het hulpje. ${e('She drank tea')} wordt ${e('Did she drink tea?')}`, `${e('Did')} zegt al dat het vroeger was. Het werkwoord kan dan weer gewoon worden: ${e('drink')}. Twee keer verleden tijd is te veel.`)
      + anim('en-onr-did', 'Did komt vooraan. Drank wordt weer drink.', [
        ['She drank tea: de verleden tijd zit in drank.', { ...Z(50, 'she drank*2 tea'), k: ['kop', 180, 178, { z: 1.5 }] }],
        ['Did komt vooraan en neemt de verleden tijd over.', { ...Z(50, 'did:Did*2 she drank*2 tea'), k: ['kop', 180, 178, { z: 1.5 }] }],
        ['Drank wordt weer gewoon drink: Did she drink tea?', { ...Z(50, 'did:Did*2 she drank:drink tea ?*t'), k: ['kop', 180, 178, { z: 1.5 }], v: ['vraag', 240, 172] }]
      ])
  },
  vervolg: [{ naar: 'present-perfect.html?tab=uitleg', tekst: 'Present perfect', waarom: 'Daar gebruik je de derde vorm: drink, drank, drunk.' }]
}
