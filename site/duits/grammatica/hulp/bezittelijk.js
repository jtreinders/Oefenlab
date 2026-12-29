/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('de');

export default {
  wat: {
    snap: P(`Let op twee mensen of dingen tegelijk. De <b>eigenaar</b> bepaalt het woord: ${e('mein, dein, sein')}. Het <b>ding</b> bepaalt het staartje: wel of geen ${e('-e')}.`, `Een jongen met een tas: ${e('seine Tasche')}. ${e('sein')} komt van hem. De ${e('-e')} komt van ${e('die Tasche')}, want dat is vrouwelijk.`)
      + anim('de-be-twee', 'Sein komt van de jongen, de e komt van het woord Tasche.', [
        ['De eigenaar is een jongen: sein.', { ...Z(45, 'sein*3'), p: ['pop', 130, 180], l: ['pijl', 136, 128, { dx: 28, dy: -58 }] }],
        ['Het ding is die Tasche, vrouwelijk. Dat geeft een -e.', { ...Z(45, 'sein*3 +e*6 Tasche'), p: ['pop', 130, 180], t: ['tas', 210, 180], l: ['pijl', 210, 134, { dx: -32, dy: -62 }] }],
        ['Is het ding mannelijk? Dan geen -e: sein Ball.', { ...Z(45, 'sein*3 Tasche:Ball'), p: ['pop', 130, 180], t: ['bal', 210, 180, { z: 1.3 }] }]
      ]),
    voorkennis: [{ naar: 'lidwoorden.html?tab=uitleg', tekst: 'Lidwoorden: der, die, das, ein, eine', waarom: 'Mein krijgt dezelfde uitgangen als ein. Dat leer je daar.' }]
  },
  ...geen({ 'vb-mein': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-meine': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-unsere': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-ihr': 'De hoofdletter staat bij Let op.' }),
  'vb-eure': {
    snap: P(`${e('Euer')} heeft al twee keer een e. Komt er nog een ${e('-e')} achter, dan wordt het te veel: <i>eu-e-re</i>. De middelste e springt eruit: ${e('eure')}.`, `Achter ${e('euer')} zonder uitgang gebeurt niets: ${e('euer Boot')}. Bij ${e('eure Boote')} (meervoud) dus wel.`)
      + anim('de-be-euer', 'Uit euer plus e valt de middelste e weg.', [
        ['Eén boot van jullie: euer Boot.', { ...Z(45, 'eu*3 +e*1 +r*3 Boot'), b: ['boot', 180, 180, { z: 1.2 }] }],
        ['Meer boten: er komt een -e achter. Nu zijn er te veel e\'s.', { ...Z(45, 'eu*3 +e*1 +r*3 +u:e*2 Boot:Boote'), b: ['boot', 130, 180, { z: 1.2 }], c: ['boot', 235, 180, { z: 1.2 }] }],
        ['De middelste e springt eruit: eure Boote.', { ...Z(45, 'eu*3 +r*3 +u:e*2 Boot:Boote'), 'w.e': ['woord', 180, 100, { t: 'e', k: 1, b: 27, m: 17 }], b: ['boot', 130, 180, { z: 1.2 }], c: ['boot', 235, 180, { z: 1.2 }] }]
      ])
  },
  'zo-doe-je-het': {
    snap: P(`${e('Sein')} of ${e('ihr')}? Kijk naar de eigenaar. Is de fiets van een jongen: ${e('sein Fahrrad')}. Van een meisje: ${e('ihr Fahrrad')}. Van een hele groep: ook ${e('ihr Fahrrad')}.`, `Het Nederlands doet dat ook met <i>zijn</i> en <i>haar</i>. Alleen gebruikt het Duits voor <i>haar</i> en <i>hun</i> hetzelfde woord.`)
      + anim('de-be-eigenaar', 'De fiets krijgt een andere eigenaar: sein wordt ihr.', [
        ['De fiets is van hem: sein.', { ...Z(45, 'w:sein*3 Fahrrad'), f: ['fiets', 230, 180, { z: 1.3 }], a: ['pop', 130, 182, { k: 3 }] }],
        ['De fiets is van haar: ihr.', { ...Z(45, 'w:ihr*6 Fahrrad'), f: ['fiets', 230, 180, { z: 1.3 }], a: ['pop', 130, 182, { k: 6 }] }],
        ['De fiets is van hen samen: ook ihr.', { ...Z(45, 'w:ihr*4 Fahrrad'), f: ['fiets', 230, 180, { z: 1.3 }], a: ['pop', 130, 182, { k: 6 }], b: ['pop', 95, 182, { k: 3 }], c: ['pop', 60, 182, { k: 4 }] }]
      ])
  },
  vervolg: [
    { naar: 'nicht-kein.html?tab=uitleg', tekst: 'nicht of kein', waarom: 'Kein krijgt dezelfde uitgangen als mein.' },
    { naar: 'mein-kein-naamvallen.html?tab=uitleg', tekst: 'Mein en kein in elke naamval', waarom: 'Daar oefen je mein in alle naamvallen.' }
  ]
}
