/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('fr');

export default {
  'vb-j-ouvre': {
    snap: P(`${e('Ouvrir')} is een vermomd werkwoord. Het eindigt op -ir, dus je verwacht de uitgangen van ${e('finir')}. Maar het gebruikt stiekem de uitgangen van -er.`, `Vergelijk: ${e('je porte')} en ${e("j'ouvre")}. ${e('Tu portes')} en ${e('tu ouvres')}. ${e('Offrir')} en ${e('découvrir')} doen precies hetzelfde.`)
      + anim('fr-o2-masker', 'Ouvrir draagt het masker van ir, maar krijgt de uitgangen van er.', [
        ['Ouvrir eindigt op -ir.', { ...Z(45, 'ouvr*3 +ir*5'), p: ['pop', 180, 184, { z: 1.7 }], m: ['masker', 180, 140, { z: .8 }] }],
        ['Je verwacht dus ouvris, zoals bij finir. Dat is fout.', { ...Z(45, 'tu*0 ouvr*3 +ir:is*5'), p: ['pop', 180, 184, { z: 1.7 }], m: ['masker', 180, 140, { z: .8 }], k: ['kruis', 260, 150] }],
        ['Het masker gaat af. De uitgang komt van -er: tu ouvres.', { ...Z(45, 'tu*0 ouvr*3 +ir:es*2'), p: ['pop', 180, 184, { z: 1.7, arm: 1 }], m: ['masker', 90, 180, { rot: -20 }], k: ['vink', 260, 150] }]
      ]),
    voorkennis: [{ naar: 'werkwoorden-er.html?tab=uitleg', tekst: 'Werkwoorden op -er', waarom: 'Daar leer je de uitgangen die ouvrir ook krijgt.' }]
  },
  ...geen({ wat: 'Een tabel om te leren; hoe je dat handig doet, staat in de stappen.', 'vb-dites': 'Eén bijzondere vorm; dat staat er al.', 'vb-croyons': 'Eén letter die verandert bij nous en vous; dat staat er al.' }),
  'zo-doe-je-het': {
    meer: P(`Voor <i>weten</i> en <i>kennen</i> heeft het Frans ook twee woorden. ${e('Connaître')} gebruik je bij een mens, een plaats of een ding: ${e('Je connais cette ville.')} Je bent er geweest.`, `${e('Savoir')} gebruik je bij een feit: ${e('Je sais où est la gare.')} Het zit in je hoofd.`)
      + anim('fr-o2-connaitre', 'Een stad ken je met connaître, een feit weet je met savoir.', [
        ['Je connais cette ville: ik ken de stad.', { ...Z(45, 'je connais*3 cette_ville'), p: ['pop', 70, 182], a: ['huis', 190, 182, { z: 1.2 }], b: ['school', 255, 182, { z: 1.2 }] }],
        ['Waar is het station? Dat is een feit.', { ...Z(45, 'je …*g où_est_la_gare'), p: ['pop', 70, 182], v: ['vraag', 70, 125], t: ['trein', 230, 182, { z: 1.3 }] }],
        ['Je weet het: je sais où est la gare.', { ...Z(45, 'je …:sais*2 où_est_la_gare'), p: ['pop', 70, 182, { wijst: 1 }], v: ['lamp', 70, 130], t: ['trein', 230, 182, { z: 1.3 }] }]
      ])
  },
  vervolg: [
    { naar: 'passe-compose-avoir.html?tab=uitleg', tekst: 'Passé composé met avoir', waarom: 'Daar maak je er de verleden tijd van.' }
  ]
}
