/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen } from '../../../gedeeld/taalbeeld.js';

export default {
  wat: { voorkennis: [{ naar: 'woordvorming.html?tab=uitleg', tekst: 'Woordvorming', waarom: 'Daar leer je hoe een woord uit delen is gebouwd.' }],
    snap: P('Je hebt thuis verschillende kleren: een trainingspak, een net pak, een pyjama. Welke je draagt, hangt af van waar je heen gaat. Met taal gaat het net zo.', 'Tegen vrienden praat je anders dan tegen de directeur. Geen van beide is fout. Je kiest de taal die <b>past</b>.')
      + anim('nl-nt-kleren', 'Bij een vriend gebruik je andere taal dan bij een directeur.', [
        ['Tegen een vriend: jongerentaal.', { a: ['pop', 110, 184, { k: 2 }], b: ['pop', 250, 184, { k: 4 }], c: ['ballon', 122, 138, { t: 'Yo, chill!' }] }],
        ['Er komt iemand anders. Even omschakelen.', { a: ['pop', 110, 184, { k: 2 }], b: ['pop', 250, 184, { k: 5 }], h: ['hoed', 250, 138, { z: .8 }], v: ['vraag', 110, 130] }],
        ['Tegen de directeur: standaardtaal.', { a: ['pop', 110, 184, { k: 2 }], b: ['pop', 250, 184, { k: 5 }], h: ['hoed', 250, 138, { z: .8 }], c: ['ballon', 122, 138, { t: 'Goedemorgen.' }] }]
      ], { hoog: 200 })
  },
  'vb-muis': {
    meer: P('Waarom kreeg een apparaat de naam van een dier? Omdat het erop <b>lijkt</b>: klein, grijs, met een staart. Zo krijgt een oud woord een nieuw leven.', 'Het gebeurt vaker. Een <i>venster</i> op je scherm is geen echt raam. Een <i>virus</i> in je computer maakt je niet ziek. Bijna altijd is er een gelijkenis.')
      + anim('nl-nt-virus', 'Een venster was eerst alleen een raam. Nu is het ook een kader op je scherm.', [
        ['Venster betekende altijd: raam.', { ...Z(40, 'venster*3'), a: ['raam', 110, 182, { z: 1.5 }] }],
        ['Een computer kwam. Op het scherm staat een kader.', { ...Z(40, 'venster*3'), a: ['raam', 110, 182, { z: 1.5 }], b: ['tv', 250, 182, { z: 1.7 }] }],
        ['Het lijkt op een raam. Dus kreeg het dezelfde naam.', { ...Z(40, 'venster*2'), a: ['raam', 110, 182, { z: 1.5 }], b: ['tv', 250, 182, { z: 1.7 }], p: ['pijl', 145, 150, { dx: 60, dy: 0 }] }]
      ])
  },
  ...geen({ 'vb-doekoe': 'Een woord uit een andere taal; dat staat er al.', 'vb-ontvolgen': 'Hoe je zo\'n woord bouwt, staat bij het onderdeel Woordvorming.', 'zo-doe-je-het': 'De stappen zijn vragen die je één voor één beantwoordt.' }),
  vervolg: [{ naar: 'leenwoorden.html?tab=uitleg', tekst: 'Leenwoorden', waarom: 'Daar schrijf je woorden uit andere talen.' }]
}
