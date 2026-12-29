/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('fr');

export default {
  wat: {
    snap: P(`Bij ${e('aller')} horen twee families. Vier vormen beginnen met een <b>v</b>: ${e('vais, vas, va, vont')}. Alleen ${e('nous')} en ${e('vous')} houden ${e('all-')} van het hele werkwoord: ${e('allons, allez')}.`, `Leer dus eerst de vier met een v. De andere twee herken je zo.`)
      + anim('fr-af-familie', 'De vormen van aller gaan in twee groepen: vier met een v en twee met all.', [
        ['Zes vormen van aller door elkaar.', { ...Z(40, 'vais allons vas'), ...Z(80, 'allez va vont') }],
        ['Vier vormen beginnen met een v: je, tu, il en ils.', { ...Z(40, 'vais*3^je vas*3^tu va*3^il vont*3^ils', { x: 115, max: 200 }), ...Z(125, 'allons allez', { x: 260 }) }],
        ['Nous en vous houden all- van aller.', { ...Z(40, 'vais*3^je vas*3^tu va*3^il vont*3^ils', { x: 115, max: 200 }), ...Z(125, 'allons*2^nous allez*2^vous', { x: 260 }) }]
      ]),
    voorkennis: [{ naar: 'etre.html?tab=uitleg', tekst: 'être: je suis, tu es, il est …', waarom: 'Daar leer je een ander werkwoord dat je uit je hoofd leert.' }]
  },
  ...geen({ 'vb-vais': 'De vorm komt rechtstreeks uit de tabel.', 'vb-fait': 'De vorm komt rechtstreeks uit de tabel.', 'vb-allons': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-font': 'De vorm komt rechtstreeks uit de tabel.' }),
  'zo-doe-je-het': {
    meer: P(`In het Frans <b>maakt</b> het weer iets. ${e('Il fait froid')} is letterlijk: het maakt koud. Wij zeggen: het <b>is</b> koud.`, `Wie is die ${e('il')}? Niemand. Het is net als <i>het</i> in <i>het regent</i>. Het woord vult alleen de plek van het onderwerp.`)
      + anim('fr-af-weer', 'Eerst schijnt de zon, dan sneeuwt het. In het Frans maakt het weer dat.', [
        ['Il fait chaud: het is warm.', { ...Z(45, 'il fait*2 chaud*2'), z: ['zon', 180, 150, { z: 1.4 }], p: ['pop', 90, 182] }],
        ['Er komt een wolk aan.', { ...Z(45, 'il fait*2 …*g'), z: ['zon', 180, 150, { z: 1.4 }], w: ['wolk', 215, 150, { z: 1.6 }], p: ['pop', 90, 182] }],
        ['Il fait froid: het is koud. Letterlijk: het maakt koud.', { ...Z(45, 'il fait*2 …:froid*3'), w: ['sneeuw', 200, 160, { z: 1.8 }], p: ['pop', 90, 182, { tril: 1 }] }]
      ])
  },
  vervolg: [{ naar: 'futur-proche.html?tab=uitleg', tekst: 'Futur proche', waarom: 'Daar gebruik je aller om over de toekomst te praten.' }]
}
