/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, T, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('de');

export default {
  wat: {
    snap: P(`Stel je een rij stoelen voor. Op stoel twee zit altijd de persoonsvorm. Op stoel één mag iedereen zitten: het onderwerp, de tijd of de plaats.`, `Gaat ${e('morgen')} op stoel één zitten? Dan moet ${e('ich')} plaatsmaken en schuift naar stoel drie: ${e('Morgen koche ich.')}`)
      + anim('de-wv-stoelen', 'Koche blijft op stoel twee. Ich en morgen wisselen van stoel.', [
        ['Stoel 1: ich. Stoel 2: koche.', { a: ['stoel', 75, 175, { z: 1.3, l: '1' }], b: ['stoel', 180, 175, { z: 1.3, l: '2' }], c: ['stoel', 285, 175, { z: 1.3, l: '3' }], ...Z(80, 'ich*3', { x: 80 }), ...Z(80, 'koche*2', { x: 185 }), ...Z(80, 'morgen*4', { x: 290 }) }],
        ['Morgen wil op stoel 1. Ich maakt plaats.', { a: ['stoel', 75, 175, { z: 1.3, l: '1' }], b: ['stoel', 180, 175, { z: 1.3, l: '2' }], c: ['stoel', 285, 175, { z: 1.3, l: '3' }], ...Z(80, 'morgen*4', { x: 80 }), ...Z(80, 'koche*2', { x: 185 }), ...Z(80, 'ich*3', { x: 290 }) }],
        ['Koche is blijven zitten: Morgen koche ich.', { a: ['stoel', 75, 175, { z: 1.3, l: '1' }], b: ['stoel', 180, 175, { z: 1.3, l: '2' }], c: ['stoel', 285, 175, { z: 1.3, l: '3' }], ...Z(80, 'morgen*4', { x: 80 }), ...Z(80, 'koche*2', { x: 185 }), ...Z(80, 'ich*3', { x: 290 }), k: ['kring', 185, 80, { b: 84, h: 48 }] }]
      ]),
    voorkennis: [{ naar: 'praesens.html?tab=uitleg', tekst: 'Präsens: regelmatige werkwoorden', waarom: 'Daar leer je het werkwoord vervoegen.' }]
  },
  'vb-spielen': {
    snap: P(`Een stoel is niet hetzelfde als een woord. Op één stoel past een heel groepje woorden dat bij elkaar hoort.`, `Test: kun je het groepje in één keer verplaatsen? ${e('In der großen Pause')} (in de grote pauze) gaat altijd samen. Het is dus één zinsdeel. Daarna komt het werkwoord: ${e('In der großen Pause essen wir.')}`)
      + anim('de-wv-groepje', 'Vier woorden schuiven samen tot één blok op plaats één.', [
        ['Vier losse woorden?', { ...Z(50, 'in der großen Pause'), k: ['klok', 180, 178, { u: 10, min: 30 }] }],
        ['Ze horen bij elkaar. Samen één blok: plaats 1.', { ...Z(50, 'in*4 +der*4 +großen*4 +Pause*4'), k: ['klok', 180, 178, { u: 10, min: 30 }], a: T(180, 92, 'plaats 1') }],
        ['Dan plaats 2: essen.', { ...Z(50, 'in*4 +der*4 +großen*4 +Pause*4 essen*2 wir'), k: ['klok', 180, 178, { u: 10, min: 30 }], a: T(115, 92, 'plaats 1'), b: T(270, 92, 'plaats 2') }]
      ])
  },
  'vb-bin': {
    snap: P(`Woorden als ${e('weil')} duwen de persoonsvorm helemaal naar achteren. In het Nederlands doet <i>omdat</i> precies hetzelfde.`, `<i>Ik lach</i>, maar <i>omdat ik blij ben</i>. ${e('Ich lache, weil ich froh bin.')} Vertaal je de zin woord voor woord, dan staat het werkwoord meestal goed.`)
      + anim('de-wv-weil', 'Door weil springt bin naar het einde.', [
        ['Een hoofdzin: ich bin froh.', { ...Z(50, 'ich bin*2 froh'), p: ['pop', 180, 182, { arm: 1 }] }],
        ['Weil komt ervoor …', { ...Z(50, 'weil*3 ich bin*2 froh'), p: ['pop', 180, 182, { arm: 1 }] }],
        ['… en duwt bin naar het einde: weil ich froh bin.', { ...Z(50, 'weil*3 ich froh bin*2'), p: ['pop', 180, 182, { arm: 1 }] }]
      ])
  },
  ...geen({ 'vb-gehe': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'zo-doe-je-het': 'De stappen worden een voor een getoond bij de uitleg en de voorbeelden.' }),
  vervolg: [{ naar: 'scheidbare-werkwoorden.html?tab=uitleg', tekst: 'Scheidbare werkwoorden', waarom: 'Daar gaat een deel van het werkwoord naar het einde.' }]
}
