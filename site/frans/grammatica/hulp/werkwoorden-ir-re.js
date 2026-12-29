/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('fr');

export default {
  wat: {
    snap: P(`Zie het als drie laden: -er, -ir en -re. Kijk eerst in welke la het werkwoord ligt. ${e('Grandir')} ligt in de la -ir. ${e('Rendre')} ligt in de la -re.`, `Elke la heeft eigen uitgangen. Pak je de verkeerde la, dan krijg je een vorm die niet bestaat.`)
      + anim('fr-ir-laden', 'Grandir gaat in de doos ir, rendre in de doos re.', [
        ['Twee dozen: -ir en -re. Waar hoort grandir?', { ...Z(45, 'grandir*3'), a: ['doos', 110, 182, { z: 1.5, t: '-ir', k: 3 }], b: ['doos', 250, 182, { z: 1.5, t: '-re', k: 2 }] }],
        ['Grandir hoort bij -ir: nous grandissons.', { 'w.grandir': ['woord', 110, 110, { t: 'grandir', k: 3, b: 76, m: 17 }], ...Z(45, 'nous grand +issons*3'), a: ['doos', 110, 182, { z: 1.5, t: '-ir', k: 3 }], b: ['doos', 250, 182, { z: 1.5, t: '-re', k: 2 }] }],
        ['Rendre hoort bij -re: nous rendons.', { 'w.grandir': ['woord', 110, 110, { t: 'grandir', k: 3, b: 76, m: 17 }], 'w.rendre': ['woord', 250, 110, { t: 'rendre', k: 2, b: 72, m: 17 }], ...Z(45, 'nous grand:rend +issons:ons*2'), a: ['doos', 110, 182, { z: 1.5, t: '-ir', k: 3 }], b: ['doos', 250, 182, { z: 1.5, t: '-re', k: 2 }] }]
      ]),
    voorkennis: [{ naar: 'werkwoorden-er.html?tab=uitleg', tekst: 'Werkwoorden op -er', waarom: 'Daar leer je wat een stam en een uitgang zijn.' }]
  },
  'vb-attend': {
    snap: P(`Bij ${e('il')} verwacht je een ${e('t')} aan het eind, zoals in ${e('il finit')}. Maar de stam ${e('vend-')} eindigt al op een ${e('d')}. Die ${e('d')} doet het werk al.`, `Er is geen plek meer voor een ${e('t')}. Dus: ${e('il rend, il perd, il vend')}. De ${e('d')} hoor je trouwens niet.`)
      + anim('fr-ir-d', 'Achter de d van perd past geen t meer.', [
        ['Il perd … Komt er een t achter?', { ...Z(45, 'il per +d*3 +t*g'), p: ['pop', 130, 182], s: ['sleutel', 230, 178, { z: 1.3 }] }],
        ['De d zit er al. Een t past er niet bij.', { ...Z(45, 'il per +d*3 t*5'), p: ['pop', 130, 182], s: ['sleutel', 230, 178, { z: 1.3 }], k: ['kruis', 260, 105] }],
        ['Dus gewoon: il perd.', { ...Z(45, 'il per +d*3'), p: ['pop', 130, 182, { boos: 1 }], s: ['sleutel', 230, 178, { z: 1.3 }], v: ['vraag', 130, 128] }]
      ])
  },
  ...geen({ 'vb-choisissons': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-finissent': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'zo-doe-je-het': 'Drie korte stappen; ze staan in beeld bij de uitleg bovenaan.' }),
  vervolg: [{ naar: 'onregelmatig-1.html?tab=uitleg', tekst: 'Onregelmatig 1', waarom: 'Daar staan prendre en venir, die niet meedoen.' }]
}
