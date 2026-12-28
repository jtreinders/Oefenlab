/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('en');

export default {
  wat: {
    snap: P(`Kijk wanneer je het hebt bedacht. Zit je koffer al dicht? Dan had je een plan: ${e("I'm going to travel.")}`, `Gaat de telefoon en zeg je snel: ik neem wel op? Dat bedenk je op dat moment: ${e('I will answer it.')}`)
      + anim('en-will-koffer', 'Een ingepakte koffer hoort bij going to, een rinkelende telefoon bij will.', [
        ['De koffer staat klaar. Het plan was er al.', { p: ['pop', 60, 182], k: ['koffer', 115, 182] }],
        ['Een plan: going to.', { p: ['pop', 60, 182], k: ['koffer', 115, 182], ...Z(45, "I'm going_to*1 travel", { x: 95, m: 15, max: 176 }) }],
        ['De telefoon gaat! Dat had niemand gepland.', { p: ['pop', 60, 182], k: ['koffer', 115, 182], ...Z(45, "I'm going_to*1 travel", { x: 95, m: 15, max: 176 }), t: ['telefoon', 300, 170, { tril: 3, snel: 4 }], g: ['geluid', 325, 165, { z: .8 }], q: ['pop', 240, 182, { k: 6 }] }],
        ['Je besluit het nu: will.', { p: ['pop', 60, 182], k: ['koffer', 115, 182], ...Z(45, "I'm going_to*1 travel", { x: 95, m: 15, max: 176 }), t: ['telefoon', 272, 160], q: ['pop', 240, 182, { k: 6, wijst: 1 }], ...Z(45, "I2:I will*2 answer", { x: 270, m: 15, max: 150 }) }]
      ])
  },
  ...geen({ 'vb-will': 'Will is voor iedereen gelijk; dat staat er al.', 'vb-are': 'Zelfde punt als bij she; dat wordt uitgelegd bij Zo doe je het.', 'vb-is': 'De drie delen worden uitgelegd bij Zo doe je het.' }),
  'zo-doe-je-het': {
    snap: P(`${e('Going to')} bestaat uit drie delen. Alleen het eerste deel past zich aan: ${e('am, is')} of ${e('are')}. ${e('Going')} en ${e('to')} blijven altijd staan.`, `Vergeet dat eerste deel niet. <i>He going to cook</i> is stuk. Goed is ${e('He is going to cook')}.`)
      + anim('en-will-delen', 'Tussen he en going ontbreekt een deel. Is schuift in het gat.', [
        ['Hier mist iets: he … going to cook.', { ...Z(60, 'he …*g going*3 to*3 cook'), p: ['pop', 150, 182], z: ['pizza', 210, 180] }],
        ['Is schuift in het gat: he is going to cook.', { ...Z(60, 'he …:is*2 going*3 to*3 cook'), p: ['pop', 150, 182], z: ['pizza', 210, 180] }],
        ['Zijn het er meer? Dan are. De rest blijft gelijk.', { ...Z(60, 'he:they …:are*1 going*3 to*3 cook'), p: ['pop', 150, 182], q: ['pop', 115, 182, { k: 6 }], z: ['pizza', 210, 180] }]
      ]),
    voorkennis: [{ naar: 'to-be.html?tab=uitleg', tekst: 'to be: am, is, are', waarom: 'Daar oefen je welke vorm bij welk onderwerp hoort.' }],
    meer: P(`Zie je nu al dat iets gaat gebeuren? Dan gebruik je ook ${e('going to')}. Donkere wolken: ${e("It's going to rain.")}`, `Denk of hoop je het alleen? Dan is het ${e('will')}: ${e('I think it will snow tomorrow.')} Je hebt dan geen bewijs in beeld.`)
      + anim('en-will-wolk', 'Bij donkere wolken hoort going to, bij een gedachte will.', [
        ['Donkere wolken, nu al. Je ziet het aankomen.', { w: ['wolk', 100, 100, { z: 1.8, k: 5 }], p: ['pop', 180, 182] }],
        ["It's going to rain: je hebt bewijs.", { w: ['wolk', 105, 110, { z: 1.8, k: 5 }], p: ['pop', 180, 182], ...Z(30, "it's going_to*1 rain", { x: 250, m: 15, max: 180 }) }],
        ['Mooi weer. Je denkt alleen maar dat het morgen gaat sneeuwen.', { z: ['zon', 80, 100, { z: 1.4 }], p: ['pop', 180, 182], b: ['ballon', 192, 138, { t: 'I think …' }] }],
        ['It will snow tomorrow: een voorspelling.', { z: ['zon', 80, 100, { z: 1.4 }], p: ['pop', 180, 182], b: ['ballon', 192, 138, { t: 'I think …' }], ...Z(30, 'it will*2 snow tomorrow', { x: 235, m: 15, max: 220 }) }]
      ])
  },
  vervolg: [{ naar: 'can-must-should.html?tab=uitleg', tekst: 'can, must, should', waarom: 'Nog drie woorden waar het hele werkwoord achter komt.' }]
}
