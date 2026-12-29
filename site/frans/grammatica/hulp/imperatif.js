/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('fr');

export default {
  wat: {
    snap: P(`Je roept iets naar iemand. Je zegt dan niet <i>jij</i>, want die ander weet dat al. ${e('Tu manges la pomme')} wordt ${e('mange la pomme!')}`, `Er vallen dus twee dingen weg: het onderwerp ${e('tu')} en bij werkwoorden op -er ook de ${e('s')}. In het Nederlands gaat dat net zo: <i>jij eet</i> wordt <i>eet!</i>`)
      + anim('fr-ip-appel', 'Bij een opdracht vallen tu en de s weg.', [
        ['Tu manges la pomme. Een gewone zin.', { ...Z(45, 'tu*5 mange*3 +s*2 la_pomme'), a: ['pop', 90, 182], b: ['pop', 240, 182, { k: 4 }], c: ['appel', 270, 160, { z: .8 }] }],
        ['Een opdracht: tu gaat weg.', { ...Z(45, 'mange*3 +s*2 la_pomme'), a: ['pop', 90, 182, { wijst: 1 }], b: ['pop', 240, 182, { k: 4 }], c: ['appel', 270, 160, { z: .8 }] }],
        ['De s ook: mange la pomme!', { ...Z(45, 'mange*3 la_pomme +!'), a: ['pop', 90, 182, { wijst: 1 }], b: ['pop', 240, 182, { k: 4, arm: 1 }], c: ['appel', 260, 160, { z: .6 }] }]
      ]),
    voorkennis: [{ naar: 'werkwoorden-er.html?tab=uitleg', tekst: 'Werkwoorden op -er', waarom: 'Je begint met de vorm bij tu, nous of vous. Die leer je daar.' }]
  },
  'vb-asseyez-vous': {
    snap: P(`Een zin mag niet beginnen met een klein woordje als ${e('te')}. Dus springt het erachter, met een streepje. Daar achteraan krijgt het klemtoon en wordt het langer: ${e('te')} wordt ${e('toi')}.`, `${e('Tu te laves')} wordt ${e('lave-toi!')} Bij ${e('nous')} en ${e('vous')} verandert het woordje niet.`)
      + anim('fr-ip-toi', 'Te springt achter het werkwoord en wordt toi.', [
        ['Tu te laves. Je wast je.', { ...Z(45, 'tu te*2 lave*3 +s*5'), p: ['pop', 180, 182, { z: 1.2 }] }],
        ['Tu en de s vallen weg. Te kan niet vooraan blijven.', { ...Z(45, 'te*2 lave*3'), p: ['pop', 180, 182, { z: 1.2 }], k: ['kruis', 110, 110] }],
        ['Te springt naar achteren en wordt toi: lave-toi!', { ...Z(45, 'lave*3 +-*t +te:toi*2 +!*t'), p: ['pop', 180, 182, { z: 1.2, arm: 1 }], r: ['regen', 180, 125] }]
      ])
  },
  ...geen({ 'vb-ecoute': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-allons': 'Laten we: de nous-vorm zonder nous; dat staat er al.' }),
  'zo-doe-je-het': {
    meer: P(`Ga! is ${e('va!')} Maar ga erheen! is ${e('vas-y!')} Waar komt die ${e('s')} opeens vandaan? ${e('Va y')} heeft twee klinkers naast elkaar.`, `De ${e('s')} komt terug om ze uit elkaar te houden. Je spreekt hem uit als een ${e('z')}: <i>va-zie</i>. Zo gaat het ook bij ${e('manges-en!')}: neem er wat van.`)
      + anim('fr-ip-vasy', 'Tussen va en y komt een s, die klinkt als z.', [
        ['Va! Ga! Zonder s.', { ...Z(45, 'va*3 +!*t'), p: ['pop', 80, 182], h: ['huis', 270, 182, { z: 1.4 }] }],
        ['Ga erheen: va + y. De klinkers botsen.', { ...Z(45, 'va*3 y*2'), p: ['pop', 80, 182], h: ['huis', 270, 182, { z: 1.4 }], k: ['kruis', 180, 120] }],
        ['De s komt terug: vas-y!', { ...Z(45, 'va*3 +s*4 +-*t +y*2 +!*t'), p: ['pop', 215, 182], h: ['huis', 270, 182, { z: 1.4 }] }]
      ])
  },
  vervolg: [{ naar: 'wederkerend.html?tab=uitleg', tekst: 'Wederkerende werkwoorden', waarom: 'Daar leer je me, te en se.' }]
}
