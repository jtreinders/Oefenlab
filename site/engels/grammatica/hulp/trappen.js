/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('en');

export default {
  wat: {
    snap: P(`Zie het als een podium. Op de grond staat het gewone woord: ${e('small')}. Vergelijk je er twee, dan ga je een tree omhoog: ${e('smaller')}. De winnaar van allemaal staat bovenaan: ${e('the smallest')}.`, `Bij twee hoort ${e('than')}. Bij de winnaar hoort ${e('the')}, want er is er maar één.`)
      + anim('en-trap-podium', 'Drie bomen, steeds hoger: high, higher, the highest.', [
        ['Eén boom: high.', { a: ['boom', 70, 160, { z: .9 }], ...Z(182, 'high', { x: 70 }) }],
        ['Twee bomen vergelijken: higher than.', { a: ['boom', 70, 160, { z: .9 }], b: ['boom', 170, 160, { z: 1.7 }], ...Z(182, 'high', { x: 70 }), ...Z(182, 'h2:high +er*1', { x: 170 }) }],
        ['De winnaar van allemaal: the highest.', { a: ['boom', 70, 160, { z: .9 }], b: ['boom', 170, 160, { z: 1.7 }], c: ['boom', 285, 160, { z: 3 }], ...Z(182, 'high', { x: 70 }), ...Z(182, 'h2:high +er*1', { x: 170 }), ...Z(182, 'the*3 h3:high +est*2', { x: 285 }) }]
      ]),
    voorkennis: [{ naar: 'to-be.html?tab=uitleg', tekst: 'to be: am, is, are', waarom: 'Je hebt is en are nodig in een zin als: He is taller.' }]
  },
  'vb-most': {
    snap: P(`Een lang woord kan geen extra staart dragen. <i>Dangerouser</i> struikel je over. Daarom zet je er een hulpje voor: ${e('more dangerous')}, ${e('the most dangerous')}.`, 'Tel de lettergrepen. Drie of meer? Dan het hulpje. Eén? Dan de staart.')
      + anim('en-trap-lang', 'Een kort woord krijgt er een staart bij, een lang woord een hulpje ervoor.', [
        ['cold: één lettergreep. De staart past: colder.', { ...Z(50, 'cold +er*1'), s: ['sneeuw', 180, 180, { z: 1.4 }] }],
        ['dan-ger-ous: drie lettergrepen. Een staart erbij is te lang.', { ...Z(50, 'dan dan2:ger ous er*1'), k: ['kruis', 180, 175] }],
        ['Een hulpje ervoor: more dangerous.', { ...Z(50, 'er:more*1 dangerous'), k: ['vink', 180, 175] }]
      ])
  },
  ...geen({ 'vb-taller': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-better': 'Een vorm om te onthouden: good, better, best. Dat lijkt op goed, beter, best.' }),
  'zo-doe-je-het': {
    snap: P(`Er kan maar één ding tegelijk: de staart óf het hulpje. ${e('More colder')} is dubbelop, net als <i>meer kouder</i> in het Nederlands.`, `Kies dus: kort woord met ${e('-er')}, lang woord met ${e('more')}. Nooit allebei.`)
      + anim('en-trap-dubbel', 'More en er samen is te veel. More valt weg.', [
        ['more colder: twee keer hetzelfde gezegd.', { ...Z(60, 'more*2 cold +er*1'), k: ['kruis', 180, 170] }],
        ['More gaat weg.', { ...Z(60, 'cold +er*1'), k: ['vink', 180, 170] }],
        ['Bij een lang woord blijft juist more staan.', { ...Z(60, 'more*2 cold:beautiful'), k: ['bloem', 180, 178, { z: 1.4 }] }]
      ])
  },
  vervolg: [{ naar: 'much-many.html?tab=uitleg', tekst: 'much en many', waarom: 'De trappen daarvan zijn more en most.' }]
}
