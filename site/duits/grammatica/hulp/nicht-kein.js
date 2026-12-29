/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('de');

export default {
  wat: {
    snap: P(`Zoek het woordje <i>een</i>. Staat er ${e('ein')} in de zin zonder ontkenning? Plak er dan een k voor: ${e('ein Hut')} wordt ${e('kein Hut')}.`, `Geen <i>ein</i> te zien? Vertaal dan: zeg je in het Nederlands <i>geen</i>, dan ook ${e('kein')}. Zeg je <i>niet</i>, dan ${e('nicht')}.`)
      + anim('de-nk-k', 'De letter k schuift voor ein. De hoed verdwijnt.', [
        ['ein Hut: een hoed.', { ...Z(50, 'ein*3 Hut'), h: ['hoed', 180, 172, { z: 1.7 }] }],
        ['Er komt een k voor …', { ...Z(50, 'k*2 +ein*3 Hut'), h: ['hoed', 180, 172, { z: 1.7 }] }],
        ['… en de hoed is weg: kein Hut.', { ...Z(50, 'k*2 +ein*3 Hut'), x: ['kruis', 180, 172, { z: 1.4 }] }]
      ]),
    voorkennis: [{ naar: 'lidwoorden.html?tab=uitleg', tekst: 'Lidwoorden: der, die, das, ein, eine', waarom: 'Kein lijkt op ein. Dat leer je daar.' }]
  },
  ...geen({ 'vb-keine': 'De uitgang werkt als bij eine; dat staat bij Bezittelijk en Lidwoorden.', 'vb-nicht': 'De plaats van nicht wordt uitgelegd bij Zo doe je het.' }),
  'vb-kein': {
    snap: P(`Ontken je het ding, of wat je ermee doet?`, `${e('Ich kaufe keinen Hut')}: er komt helemaal geen hoed. ${e('Ich kaufe den Hut nicht')}: die ene hoed is er wel, maar ik koop hem niet. Bij ${e('den, die, das')} gebruik je dus ${e('nicht')}.`)
      + anim('de-nk-hoed', 'Bij kein is er geen hoed. Bij nicht is de hoed er wel, maar koop je hem niet.', [
        ['Ich kaufe keinen Hut: er is geen hoed in de tas.', { ...Z(40, 'ich kaufe a:keinen*2 Hut'), p: ['pop', 100, 182], t: ['tas', 150, 182] }],
        ['Nu wijs je één hoed aan: den Hut.', { ...Z(40, 'ich kaufe a:den*3 Hut'), p: ['pop', 100, 182, { wijst: 1 }], t: ['tas', 60, 182], s: ['tafel', 260, 182, { z: 1.3 }], h: ['hoed', 260, 151] }],
        ['Je koopt hem niet: ich kaufe den Hut nicht.', { ...Z(40, 'ich kaufe a:den*3 Hut nicht*2'), p: ['pop', 100, 182, { boos: 1 }], t: ['tas', 60, 182], s: ['tafel', 260, 182, { z: 1.3 }], h: ['hoed', 260, 151] }]
      ])
  },
  'zo-doe-je-het': {
    snap: P(`Waar zet je ${e('nicht')}? Denk aan het Nederlandse <i>niet</i>. Dat staat bijna altijd op dezelfde plek.`, `<i>Ik slaap niet</i>: ${e('ich schlafe nicht')}. <i>De soep is niet warm</i>: ${e('die Suppe ist nicht warm')}. Vertaal de zin en neem de plek over.`)
      + anim('de-nk-plek', 'Niet en nicht staan op dezelfde plek in de zin.', [
        ['Nederlands: de soep is niet warm.', { ...Z(50, 'de_soep is niet*2 warm'), nl: ['vlag', 25, 70, { t: 'nl' }] }],
        ['Duits: dezelfde volgorde.', { ...Z(50, 'de_soep is niet*2 warm'), nl: ['vlag', 25, 70, { t: 'nl' }], ...Z(130, 'die_Suppe ist nicht*2 warm2:warm'), de: ['vlag', 25, 150, { t: 'de' }] }],
        ['Nicht staat precies onder niet.', { ...Z(50, 'de_soep is niet*2 warm'), nl: ['vlag', 25, 70, { t: 'nl' }], ...Z(130, 'die_Suppe ist nicht*2 warm2:warm'), de: ['vlag', 25, 150, { t: 'de' }], l: ['lijn', 203, 68, { dx: 8, dy: 44, streep: 1 }] }]
      ], { hoog: 170 })
  },
  vervolg: [{ naar: 'nominativ-akkusativ.html?tab=uitleg', tekst: 'Nominativ en Akkusativ', waarom: 'Daar zie je waarom kein soms keinen wordt.' }]
}
