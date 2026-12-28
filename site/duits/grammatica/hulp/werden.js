/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('de');

export default {
  wat: {
    snap: P(`${e('Sein')} is een foto: ${e('der Apfel ist rot')}. Zo is het nu. ${e('Werden')} is een filmpje: ${e('der Apfel wird rot')}. Je ziet het gebeuren.`, `Verandert er iets? Dan heb je ${e('werden')} nodig. Het Nederlands maakt hetzelfde verschil met <i>is</i> en <i>wordt</i>.`)
      + anim('de-we-appel', 'Een groene tomaat wordt langzaam rood.', [
        ['De appel is nog groen: ist grün.', { ...Z(45, 'der Apfel w:ist*3 k:grün*4'), a: ['appel', 180, 180, { k: 4, z: 1.7 }] }],
        ['Er verandert iets: wird.', { ...Z(45, 'der Apfel w:wird*2 k:rot*6'), a: ['appel', 180, 180, { k: 2, z: 1.7 }] }],
        ['Klaar: nu is hij rood. ist rot.', { ...Z(45, 'der Apfel w:ist*3 k:rot*6'), a: ['appel', 180, 180, { k: '#e0594f', z: 1.7 }] }]
      ])
  },
  'vb-wird': {
    snap: P(`Bij ${e('wird')} hoor je een t, maar je schrijft een d. De d komt van ${e('werden')}. Maak het langer: ${e('werden')}, dan hoor je de d wel.`, `De i staat alleen bij ${e('du wirst')} en ${e('er wird')}. Bij ${e('ihr')} blijft de e: ${e('ihr werdet')}.`)
      + anim('de-we-dt', 'In werden hoor je de d, in wird schrijf je hem ook.', [
        ['Je hoort: wirt. Met een t.', { ...Z(45, 'er w +i*3 +r +d:t*6'), o: ['oor', 180, 180, { z: 1.6 }] }],
        ['Maak het langer: werden. Daar hoor je een d.', { ...Z(45, 'er:wir w +i:e*3 +r +d:d*4 +en'), o: ['oor', 180, 180, { z: 1.6 }] }],
        ['Dus schrijf je ook hier een d: er wird.', { ...Z(45, 'er w +i*3 +r +d:d*4'), v: ['vink', 180, 180, { z: 1.4 }] }]
      ])
  },
  ...geen({ 'vb-wurde': 'De vormen staan in de tabel; het verschil met würde staat bij Zo doe je het.', 'vb-geworden': 'Sein bij het Perfekt heeft een eigen lab.' }),
  'zo-doe-je-het': {
    snap: P(`Twee puntjes maken een groot verschil. ${e('Wurde')} is echt gebeurd: ${e('ich wurde reich')} (ik werd rijk). ${e('Würde')} gebeurt alleen in je hoofd: <i>ik zou</i>.`, `Denk aan de puntjes als twee sterretjes in een droomwolk. Zonder puntjes: verleden tijd. Met puntjes: een droom.`)
      + anim('de-we-droom', 'Wurde is echt gebeurd, würde is een droom.', [
        ['Ich wurde reich: het is echt gebeurd.', { ...Z(45, 'ich w +k:u*3 +rde reich'), p: ['pop', 130, 182, { arm: 1 }], g: ['geld', 210, 180, { z: 1.3 }] }],
        ['Met puntjes is het een droom.', { ...Z(45, 'ich w +k:ü*2 +rde …*g'), p: ['pop', 130, 182], w: ['wolk', 225, 160, { z: 1.9 }], g: ['geld', 225, 146, { z: .9 }] }],
        ['Zonder puntjes: verleden tijd. Met puntjes: ik zou.', { ...Z(45, 'ich w +k:u*3 +rde'), ...Z(95, 'i2:ich w2:w +k2:ü*2 +r2:rde'), p: ['pop', 180, 186] }]
      ]),
    voorkennis: [{ naar: 'perfekt.html?tab=uitleg', tekst: 'Perfekt', waarom: 'Daar leer je wanneer je sein gebruikt en waar het deelwoord staat.' }]
  },
  vervolg: [{ naar: 'praeteritum-sein-haben.html?tab=uitleg', tekst: 'Präteritum van sein en haben', waarom: 'War en hatte zijn net zo belangrijk als wurde.' }]
}
