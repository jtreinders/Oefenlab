/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen } from '../../../gedeeld/taalbeeld.js';

export default {
  wat: { voorkennis: [{ naar: 'beeldspraak.html?tab=uitleg', tekst: 'Beeldspraak', waarom: 'Daar leer je eerst wat beeldspraak is.' }],
    snap: P('Drie dingen op een rij kunnen van alles zijn. Kijk of er een <b>trap</b> in zit. <i>Warm, heet, gloeiend.</i> Elk woord is sterker dan het vorige. Je klimt omhoog: een climax.', '<i>Sokken, schoenen, jassen.</i> Geen van de drie is sterker. Je kunt ze ook door elkaar zetten. Dat is een gewone opsomming.')
      + anim('nl-sf-trap', 'Een climax loopt op als een trap, een opsomming blijft gelijk.', [
        ['Tas, jas, schoen: een rij. Niets is sterker.', { ...Z(40, 'tas jas schoen'), a: ['tas', 90, 180], b: ['jas', 180, 180], c: ['schoen', 270, 180] }],
        ['Warm, heet, gloeiend: het wordt steeds sterker.', { 'w.warm': ['woord', 80, 150, { t: 'warm', k: 0, b: 60, m: 17 }], 'w.heet': ['woord', 175, 110, { t: 'heet', k: 2, b: 54, m: 17 }], 'w.gloeiend': ['woord', 285, 70, { t: 'gloeiend', k: 6, b: 90, m: 17 }], z: ['zon', 80, 130, { z: .8 }] }],
        ['Je klimt een trap op: een climax.', { 'w.warm': ['woord', 80, 150, { t: 'warm', k: 0, b: 60, m: 17 }], 'w.heet': ['woord', 175, 110, { t: 'heet', k: 2, b: 54, m: 17 }], 'w.gloeiend': ['woord', 285, 70, { t: 'gloeiend', k: 6, b: 90, m: 17 }], z: ['zon', 285, 48, { z: 1 }], p: ['pijl', 110, 185, { dx: 190, dy: -85 }] }]
      ])
  },
  ...geen({ 'vb-zin': 'Drie dingen op een rij; dat staat er al.', 'vb-zin-2': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-klein': 'Klein tegenover groot; dat staat er al.', 'zo-doe-je-het': 'De stappen zijn vragen die je één voor één beantwoordt.' }),
  vervolg: [{ naar: '../stijlfiguren-in-gedichten/index.html', tekst: 'Stijlfiguren in gedichten', waarom: 'Daar zoek je beelden en stijlfiguren in echte gedichten.' }]
}
