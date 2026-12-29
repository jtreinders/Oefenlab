/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('en');

export default {
  wat: {
    snap: P(`In het Nederlands wisselen het onderwerp en het werkwoord vaak van plaats: <i>ik zing</i>, <i>vandaag zing ik</i>. In het Engels zitten ze aan elkaar vast, als twee treinwagons.`, `Zet je iets vooraan, dan schuift de hele trein op: ${e('Today I sing')}.`)
      + anim('en-wv-trein', 'In het Nederlands ruilen ik en zing. In het Engels blijven I en sing aan elkaar.', [
        ['Nederlands en Engels lijken eerst hetzelfde.', { ...Z(40, 'ik*2 zing*3 vandaag'), nl: ['vlag', 30, 60, { t: 'nl' }], ...Z(130, 'I*2 sing*3 today'), en: ['vlag', 30, 150, { t: 'en' }] }],
        ['Vandaag gaat vooraan. In het Nederlands ruilen ik en zing.', { ...Z(40, 'vandaag zing*3 ik*2'), nl: ['vlag', 30, 60, { t: 'nl' }], ...Z(130, 'I*2 sing*3 today'), en: ['vlag', 30, 150, { t: 'en' }] }],
        ['In het Engels blijft I sing aan elkaar vast.', { ...Z(40, 'vandaag zing*3 ik*2'), nl: ['vlag', 30, 60, { t: 'nl' }], ...Z(130, 'today I*2 sing*3'), en: ['vlag', 30, 150, { t: 'en' }] }]
      ]),
    voorkennis: [{ naar: 'present-simple-s.html?tab=uitleg', tekst: 'Present simple: he, she, it + s', waarom: 'Daar oefen je eerst korte zinnen.' }]
  },
  'vb-always': {
    snap: P(`Woorden als ${e('always')} en ${e('never')} zoeken een plekje bij het werkwoord. Meestal gaan ze ervoor staan: ${e('I never cry')}.`, `Alleen ${e('am, is')} en ${e('are')} laten zich niet inhalen. Dan gaat het woord erachter staan: ${e('I am never sad')}.`)
      + anim('en-wv-never', 'Never staat voor cry, maar achter am.', [
        ['Een gewoon werkwoord: cry.', { ...Z(60, 'I cry*3'), 'w.n': ['woord', 180, 130, { t: 'never', k: 2, b: 60, m: 17 }] }],
        ['Never gaat ervoor staan: I never cry.', { ...Z(60, 'I n:never*2 cry*3') }],
        ['Bij am mag dat niet …', { ...Z(60, 'I am*3 sad'), 'w.n': ['woord', 180, 130, { t: 'never', k: 2, b: 60, m: 17 }] }],
        ['… dan gaat never erachter: I am never sad.', { ...Z(60, 'I am*3 n:never*2 sad') }]
      ], { hoog: 160 })
  },
  'vb-zin': {
    snap: P(`Eerst <b>waar</b>, dan <b>wanneer</b>. In het Nederlands is dat precies andersom: <i>ik zwem elke dag in zee</i>.`, `Ezelsbrug: de p van plaats komt in het alfabet vóór de t van tijd. Dus ${e('I swim in the sea every day')}.`)
      + anim('en-wv-plaats-tijd', 'Plaats en tijd ruilen van plek.', [
        ['Zoals in het Nederlands: eerst de tijd. Dat klinkt vreemd.', { ...Z(60, 'I swim every_day*2^tijd in_the_sea*3^plaats'), k: ['klok', 200, 178], b: ['boot', 290, 178], x: ['kruis', 60, 170] }],
        ['De plaats springt naar voren.', { ...Z(60, 'I swim in_the_sea*3^plaats every_day*2^tijd'), k: ['klok', 290, 178], b: ['boot', 200, 178] }],
        ['Plaats voor tijd: I swim in the sea every day.', { ...Z(60, 'I swim in_the_sea*3^plaats every_day*2^tijd'), k: ['klok', 290, 178], b: ['boot', 200, 178], x: ['vink', 60, 170] }]
      ])
  },
  ...geen({ 'vb-often': 'Zelfde punt als bij always; daar staat de hulp.', 'zo-doe-je-het': 'De vier stappen worden een voor een getoond bij de uitleg en de voorbeelden.' }),
  vervolg: [{ naar: 'present-simple-vragen.html?tab=uitleg', tekst: 'Present simple: do en does', waarom: 'Daar zie je de volgorde in een vraag.' }]
}
