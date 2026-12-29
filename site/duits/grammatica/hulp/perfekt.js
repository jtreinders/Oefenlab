/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('de');

export default {
  wat: {
    snap: P(`Het Perfekt is een sandwich. Het hulpwerkwoord en het voltooid deelwoord zijn de twee boterhammen. Alles wat je nog wilt zeggen, is het beleg.`, `${e('Ich habe')} … ${e('gekocht')}: ik heb … gekookt. Ertussen past van alles: ${e('Ich habe gestern Suppe gekocht.')}`)
      + anim('de-pe-sandwich', 'Habe en gekocht zijn de buitenkanten. De rest schuift ertussen.', [
        ['Twee boterhammen: habe en gekocht.', { ...Z(50, 'ich habe*2 gekocht*2'), a: ['brood', 180, 130, { z: 1.5 }], b: ['brood', 180, 180, { z: 1.5 }] }],
        ['Het beleg komt ertussen: Suppe.', { ...Z(50, 'ich habe*2 Suppe*4 gekocht*2'), a: ['brood', 180, 118, { z: 1.5 }], b: ['brood', 180, 180, { z: 1.5 }], c: ['kader', 180, 138, { b: 74, h: 12, k: 4 }] }],
        ['Nog meer beleg. De boterhammen blijven buitenom.', { ...Z(50, 'ich habe*2 gestern*3 Suppe*4 gekocht*2'), a: ['brood', 180, 108, { z: 1.5 }], b: ['brood', 180, 184, { z: 1.5 }], c: ['kader', 180, 143, { b: 74, h: 12, k: 4 }], d: ['kader', 180, 127, { b: 74, h: 12, k: 3 }] }]
      ]),
    voorkennis: [{ naar: 'sein-haben.html?tab=uitleg', tekst: 'sein en haben', waarom: 'Je hebt habe en bin nodig. Die oefen je daar.' }]
  },
  'vb-habe': {
    snap: P(`Het voltooid deelwoord bouw je om de stam heen, met een stukje ervoor en een stukje erachter: ${e('ge')} + stam + ${e('t')}.`, `${e('lachen')}: stam ${e('lach')}, dus ${e('gelacht')}. In het Nederlands bouw je <i>ge-werk-t</i> op dezelfde manier.`)
      + anim('de-pe-ge', 'Ge komt voor de stam en t erachter.', [
        ['lachen: haal -en eraf.', { ...Z(50, 'lach*3 +en'), p: ['pop', 180, 182, { arm: 1 }] }],
        ['De stam is lach-.', { ...Z(50, 'lach*3'), 'w.en': ['woord', 310, 130, { t: 'en', k: 0, b: 33, m: 17 }], p: ['pop', 180, 182, { arm: 1 }] }],
        ['Ge ervoor, t erachter: gelacht.', { ...Z(50, 'ge*2 +lach*3 +t*2'), p: ['pop', 180, 182, { arm: 1 }] }]
      ])
  },
  'vb-sind': {
    snap: P(`Ga je van A naar B, of verandert er iets met je? Dan ${e('sein')}. Anders bijna altijd ${e('haben')}.`, `${e('Sie ist nach Hause gelaufen')}: ze begon op school en eindigde thuis. ${e('Sie hat gelacht')}: ze bleef waar ze was. Het Nederlands helpt vaak: <i>zij is gelopen</i>, <i>zij heeft gelachen</i>.`)
      + anim('de-pe-sein', 'Van school naar huis lopen gaat met ist, lachen op één plek met hat.', [
        ['Ze staat bij school: A.', { s: ['school', 60, 180], h: ['huis', 300, 180], p: ['pop', 105, 182, { k: 6 }] }],
        ['Ze loopt naar huis: B. Van A naar B: ist gelaufen.', { ...Z(45, 'sie h:ist*2 d:gelaufen'), s: ['school', 60, 180], h: ['huis', 300, 180], p: ['pop', 255, 182, { k: 6 }], q: ['pijl', 105, 130, { dx: 145, dy: 0 }] }],
        ['Ze lacht en blijft op haar plek: hat gelacht.', { ...Z(45, 'sie h:hat*3 d:gelacht'), s: ['school', 60, 180], h: ['huis', 300, 180], p: ['pop', 255, 182, { k: 6, arm: 1 }] }]
      ])
  },
  ...geen({ 'vb-hat': 'Een onregelmatige vorm om te onthouden.', 'zo-doe-je-het': 'De drie stappen worden een voor een getoond bij de voorbeelden.' }),
  vervolg: [
    { naar: 'praeteritum-sein-haben.html?tab=uitleg', tekst: 'Präteritum: war en hatte', waarom: 'Voor zijn en hebben gebruik je liever die kortere verleden tijd.' },
    { naar: 'sterke-werkwoorden-vormen.html?tab=uitleg', tekst: 'Sterke werkwoorden: fahren, fuhr, gefahren', waarom: 'Daar leer je onregelmatige vormen zoals gefahren.' }
  ]
}
