/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, T, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('fr');

export default {
  wat: {
    snap: P('In het Nederlands zeg je: de tas is groen, de deuren zijn groen. <i>Groen</i> blijft gelijk. In het Frans kleurt het woord mee met het ding.', `Zie het als blokjes. Begin met ${e('vert')}. Vrouwelijk? Klik een ${e('e')} vast. Meervoud? Klik een ${e('s')} vast.`)
      + anim('fr-bn-blokjes', 'Aan vert komt een e bij een vrouwelijk woord en een s bij meervoud.', [
        ['Le sac est vert. Mannelijk: niets erbij.', { ...Z(45, 'le sac est vert*4'), a: ['tas', 180, 180, { z: 1.4, k: 4 }] }],
        ['La porte est verte. Vrouwelijk: een e erbij.', { ...Z(45, 'le:la sac:porte est vert*4 +e*6'), b: ['deur', 180, 182, { z: 1.4, k: 4 }] }],
        ['Les portes sont vertes. Ook meervoud: nog een s erbij.', { ...Z(45, 'le:les sac:portes est:sont vert*4 +e*6 +s*2'), b: ['deur', 140, 182, { z: 1.4, k: 4 }], c: ['deur', 220, 182, { z: 1.4, k: 4 }] }]
      ]),
    voorkennis: [{ naar: 'lidwoorden.html?tab=uitleg', tekst: 'Lidwoorden: le, la, les, un, une, des', waarom: 'Daar leer je of een woord mannelijk of vrouwelijk is.' }, { naar: 'meervoud.html?tab=uitleg', tekst: 'Meervoud', waarom: 'Daar leer je hoe je een meervoud maakt.' }]
  },
  'vb-petite': {
    snap: P(`De ${e('e')} achteraan hoor je zelf niet. Maar hij maakt de letter ervoor wakker. Bij ${e('petit')} slaapt de laatste ${e('t')}: je zegt <i>peti</i>. Komt er een ${e('e')} achter, dan hoor je de ${e('t')} wel: <i>petiet</i>.`, `Zo hoor je vaak of iemand over een man of een vrouw praat.`)
      + anim('fr-bn-hoor', 'De laatste t van petit hoor je pas als er een e achter staat.', [
        ['Petit: de laatste t slaapt. Je hoort hem niet.', { ...Z(45, 'peti*3 +t*5'), o: ['oor', 110, 175, { z: 1.5 }], h: T(230, 155, '“peti”', { m: 20 }) }],
        ['Er komt een e achter.', { ...Z(45, 'peti*3 +t*2 +e*6'), o: ['oor', 110, 175, { z: 1.5 }] }],
        ['De t wordt wakker: petite.', { ...Z(45, 'peti*3 +t*2 +e*6'), o: ['oor', 110, 175, { z: 1.5 }], g: ['geluid', 150, 175, { z: 1.2 }], h: T(240, 155, '“petiet”', { m: 20 }) }]
      ])
  },
  ...geen({ 'vb-petit': 'Mannelijk enkelvoud: er verandert niets.', 'vb-contentes': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.' }),
  'zo-doe-je-het': {
    meer: P(`Kleuren staan in het Frans <b>achter</b> het ding: ${e('une fleur rose')}. Eerst noem je wat het is, dan hoe het eruitziet.`, `Een paar korte, veelgebruikte woorden staan er wel vóór: ${e('petit, grand, bon, beau')}. Dus: ${e('une petite fleur rose')}.`)
      + anim('fr-bn-plaats', 'Bij een roze bloem springt rose achter het woord fleur.', [
        ['Een roze bloem. In het Nederlands staat de kleur ervoor.', { ...Z(45, 'une:een rose:roze*6 fleur:bloem'), b: ['bloem', 180, 182, { z: 1.6 }] }],
        ['In het Frans springt de kleur naar achteren.', { ...Z(45, 'une fleur rose*6'), b: ['bloem', 180, 182, { z: 1.6 }] }],
        ['Petit blijft wel vooraan staan.', { ...Z(45, 'une petite*3 fleur rose*6'), b: ['bloem', 180, 182, { z: .9 }] }]
      ])
  },
  vervolg: [
    { naar: 'vergelijken.html?tab=uitleg', tekst: 'Vergelijken', waarom: 'Daar zeg je dat iets groter of kleiner is.' },
    { naar: 'bijwoord.html?tab=uitleg', tekst: 'Bijwoord', waarom: 'Van een bijvoeglijk naamwoord maak je daar een bijwoord.' }
  ]
}
