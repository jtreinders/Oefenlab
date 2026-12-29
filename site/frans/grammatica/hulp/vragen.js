/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('fr');

export default {
  wat: {
    snap: P(`${e('Est-ce que')} ziet er moeilijk uit, maar het is gewoon een vraagteken dat je hardop zegt. Je zet het voor een zin en klaar: het is een vraag. Je hoeft niets om te draaien.`, `${e('Tu as un chat')} wordt ${e('Est-ce que tu as un chat?')} Je zegt het als <i>esk</i>.`)
      + anim('fr-vr-esk', 'Est-ce que schuift voor de zin. De zin zelf verandert niet.', [
        ['Tu as un chat. Een gewone zin.', { ...Z(45, 'tu as un chat'), a: ['kat', 180, 182, { z: 1.5 }] }],
        ['Zet est-ce que ervoor.', { ...Z(45, 'est-ce_que*2 tu as un chat'), a: ['kat', 180, 182, { z: 1.5 }] }],
        ['Klaar. De zin erachter is niet veranderd.', { ...Z(45, 'est-ce_que*2 tu*3 as*3 un*3 chat*3 +?*t'), a: ['kat', 180, 182, { z: 1.5 }], v: ['vraag', 250, 165] }]
      ]),
    voorkennis: [{ naar: 'woordvolgorde.html?tab=uitleg', tekst: 'Woordvolgorde', waarom: 'Daar leer je de gewone volgorde. Die blijft na est-ce que hetzelfde.' }]
  },
  ...geen({ 'vb-zin': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-ou': 'Het vraagwoord vooraan staat bij Zo doe je het.', 'vb-quand': 'Het vraagwoord vooraan staat bij Zo doe je het.' }),
  'zo-doe-je-het': {
    snap: P(`Bouw de vraag van achter naar voren. Begin met de zin: ${e('tu manges')}. Zet ${e('est-ce que')} ervoor. Wil je meer weten? Zet dan het vraagwoord <b>helemaal</b> vooraan.`, `Je krijgt drie blokken: vraagwoord, ${e('est-ce que')}, zin. ${e('Quand est-ce que tu manges?')}`)
      + anim('fr-vr-blokken', 'Drie blokken achter elkaar: vraagwoord, est-ce que en de zin.', [
        ['Blok 1: de zin.', { ...Z(45, 'tu_manges*3'), p: ['pop', 150, 182], a: ['appel', 185, 170] }],
        ['Blok 2 ervoor: est-ce que.', { ...Z(45, 'est-ce_que*2 tu_manges*3'), p: ['pop', 150, 182], a: ['appel', 185, 170] }],
        ['Blok 3 helemaal vooraan: quand, wanneer.', { ...Z(45, 'quand*4 est-ce_que*2 tu_manges*3'), p: ['pop', 150, 182], a: ['appel', 185, 170], k: ['klok', 250, 180, { u: 12 }] }]
      ]),
    meer: P(`Er zijn drie manieren om iets te vragen. Met vrienden: je laat je stem omhooggaan. ${e('Tu as faim?')} Overal goed: ${e('Est-ce que tu as faim?')} Netjes en geschreven: omdraaien. ${e('As-tu faim?')}`, 'Ze betekenen precies hetzelfde. In een les of een toets zit je met de middelste altijd goed.')
      + anim('fr-vr-drie', 'Dezelfde vraag op drie manieren: met je stem, met est-ce que en omgedraaid.', [
        ['Met vrienden: alleen je stem gaat omhoog.', { ...Z(45, 'tu as faim +?*t'), p: ['pop', 130, 182], q: ['pijl', 170, 160, { dx: 70, dy: -40 }] }],
        ['Overal goed: est-ce que ervoor.', { ...Z(45, 'est-ce_que*2 tu as faim +?*t'), p: ['pop', 130, 182, { k: 4 }] }],
        ['Netjes: draai het om. As-tu faim?', { ...Z(45, 'as*3 +-*t +tu*3 faim +?*t'), p: ['pop', 130, 182, { k: 5 }], h: ['hoed', 130, 136, { z: .8 }] }]
      ])
  },
  vervolg: [{ naar: 'wat-vertalen.html?tab=uitleg', tekst: 'Wat vertalen', waarom: 'Daar leer je de vragen met wat.' }]
}
