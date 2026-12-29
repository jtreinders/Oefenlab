/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('fr');

export default {
  wat: {
    snap: P(`Zo'n voornaamwoord is een invaller. ${e('Je cherche le chat. Je le cherche.')} Het woord ${e('le chat')} gaat van het veld en ${e('le')} komt erin.`, `Het lastige: de invaller gaat op een <b>andere plek</b> staan. In het Nederlands zeg je: ik zoek <b>hem</b>. In het Frans: ik <b>hem</b> zoek.`)
      + anim('fr-vw-inval', 'Le chat gaat weg en le komt voor cherche te staan.', [
        ['Je cherche le chat.', { ...Z(45, 'je cherche*3 o:le_chat*2'), p: ['pop', 100, 182], l: ['loep', 135, 170], a: ['kat', 260, 182, { z: 1.2 }] }],
        ['Le chat ken je al. Er komt een invaller: le.', { ...Z(45, 'je cherche*3 o:le*2'), p: ['pop', 100, 182], l: ['loep', 135, 170], a: ['kat', 260, 182, { z: 1.2 }] }],
        ['De invaller springt vóór het werkwoord: je le cherche.', { ...Z(45, 'je o:le*2 cherche*3'), p: ['pop', 180, 182], l: ['loep', 215, 170], a: ['kat', 260, 182, { z: 1.2 }] }]
      ]),
    voorkennis: [{ naar: 'lidwoorden.html?tab=uitleg', tekst: 'Lidwoorden: le, la, les, un, une, des', waarom: 'Daar leer je le, la en les als lidwoord.' }]
  },
  'vb-lui': {
    snap: P(`Let op het kleine woordje ${e('à')}. Een cadeau <b>geef</b> je: dat is ${e('le')} of ${e('la')}. Maar je geeft het <b>aan</b> iemand: dat is ${e('lui')} of ${e('leur')}.`, `Bij ${e('lui')} zie je niet of het een man of een vrouw is. ${e('Je lui donne un livre')}: ik geef hem óf haar een boek.`)
      + anim('fr-vw-lui', 'Het boek gaat naar iemand toe. Aan die persoon is lui.', [
        ['Je donne un livre à Sophie. Aan wie? À Sophie.', { ...Z(45, 'je donne*3 un_livre o:à_Sophie*6'), p: ['pop', 80, 182, { wijst: 1 }], b: ['boek', 125, 170], s: ['pop', 280, 182, { k: 6 }] }],
        ['À + een persoon wordt lui.', { ...Z(45, 'je donne*3 un_livre o:lui*6'), p: ['pop', 80, 182, { wijst: 1 }], b: ['boek', 185, 170], s: ['pop', 280, 182, { k: 6 }] }],
        ['Lui springt vóór donne: je lui donne un livre.', { ...Z(45, 'je o:lui*6 donne*3 un_livre'), p: ['pop', 80, 182], b: ['boek', 240, 170], s: ['pop', 280, 182, { k: 6, arm: 1 }] }]
      ])
  },
  ...geen({ 'vb-la': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-les': 'De plaats bij een heel werkwoord staat al in stap 3.', 'zo-doe-je-het': 'De stappen zijn klein; de lastige punten staan bij de uitleg en bij lui.' }),
  vervolg: [
    { naar: 'wederkerend.html?tab=uitleg', tekst: 'Wederkerende werkwoorden: se laver', waarom: 'Ook me, te en se staan voor het werkwoord.' }
  ]
}
