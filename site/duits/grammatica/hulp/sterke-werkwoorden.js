/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('de');

export default {
  wat: {
    snap: P(`Twee dingen gebeuren tegelijk bij ${e('du')} en ${e('er')}: de uitgang verandert én de klinker springt om. ${e('Helfen')} wordt ${e('du hilfst, er hilft')}.`, `De andere personen doen niet mee. Zie ${e('du')} en ${e('er')} als de twee dwarsliggers in het rijtje.`)
      + anim('de-st-om', 'In helfen springt de e om naar i, alleen bij du en er.', [
        ['ich helfe: de e van helfen blijft staan.', { ...Z(50, 'o:ich h +k:e*3 +lf +u:e*2'), p: ['pop', 180, 182] }],
        ['du: de e springt om naar een i.', { ...Z(50, 'o:du h +k:i*1 +lf +u:st*2'), p: ['pop', 110, 182, { wijst: 1 }], q: ['pop', 240, 182, { k: 6 }] }],
        ['er: ook een i.', { ...Z(50, 'o:er h +k:i*1 +lf +u:t*2'), p: ['pop', 90, 182], q: ['pop', 270, 182, { k: 6 }], r: ['pop', 130, 182, { k: 4 }] }],
        ['wir: de e is weer terug.', { ...Z(50, 'o:wir h +k:e*3 +lf +u:en*2'), p: ['pop', 145, 182], q: ['pop', 215, 182, { k: 6 }], r: ['pop', 180, 182, { k: 4 }] }]
      ]),
    voorkennis: [{ naar: 'praesens.html?tab=uitleg', tekst: 'Präsens: regelmatige werkwoorden', waarom: 'Daar leer je eerst de gewone uitgangen.' }]
  },
  'vb-fahrt': {
    snap: P(`De puntjes op de ä zijn geen versiering. Ze zeggen: hier is iets veranderd. ${e('Schlafen')} wordt ${e('er schläft')}.`, `Je hoort het ook. De a klinkt open, de ä klinkt als de e in <i>pet</i> of de ee in <i>beer</i>.`)
      + anim('de-st-puntjes', 'De a van schlafen krijgt twee puntjes bij er.', [
        ['wir schlafen: een gewone a.', { ...Z(50, 'o:wir schl +k:a*3 +f +u:en*2'), b: ['bed', 180, 178, { z: 1.6 }], m: ['maan', 300, 120] }],
        ['Bij er landen er twee puntjes op de a.', { ...Z(50, 'o:er schl +k:ä*1 +f +u:t*2'), b: ['bed', 180, 178, { z: 1.6 }], m: ['maan', 300, 120] }],
        ['Je hoort het verschil: a, maar ä.', { ...Z(50, 'o:er schl +k:ä*1 +f +u:t*2'), b: ['mond', 180, 170, { z: 1.6, open: .6 }], g: ['geluid', 235, 172] }]
      ])
  },
  ...geen({ 'vb-gibst': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-liest': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-essen': 'Dat wir niet meedoet, laat de animatie bij de uitleg zien.' }),
  'zo-doe-je-het': {
    snap: P(`${e('Er')} en ${e('ihr')} krijgen allebei een t. Toch zijn ze niet gelijk. Alleen bij ${e('er')} springt de klinker om.`, `${e('Er schläft')} is één slaper. ${e('Ihr schlaft')} zijn er meer. Zie je puntjes, dan gaat het dus over één persoon.`)
      + anim('de-st-er-ihr', 'Eén slaper met puntjes, een groep slapers zonder puntjes.', [
        ['Eén slaper: er schläft, met puntjes.', { ...Z(45, 'er schl +ä*1 +f +t*2', { x: 95 }), a: ['bed', 95, 170, { z: 1.2 }] }],
        ['Een groep: ihr schlaft, zonder puntjes.', { ...Z(45, 'er schl +ä*1 +f +t*2', { x: 95 }), a: ['bed', 95, 170, { z: 1.2 }], ...Z(45, 'ihr s2:schl +a*3 +f2:f +t2:t*2', { x: 265 }), b: ['bed', 230, 150], c: ['bed', 300, 150], d: ['bed', 265, 182] }],
        ['De t is gelijk. De klinker maakt het verschil.', { ...Z(45, 'er schl +ä*1 +f +t*2', { x: 95 }), a: ['bed', 95, 170, { z: 1.2 }], ...Z(45, 'ihr s2:schl +a*3 +f2:f +t2:t*2', { x: 265 }), b: ['bed', 230, 150], c: ['bed', 300, 150], d: ['bed', 265, 182], k1: ['kring', 117, 45, { b: 36, h: 40 }], k2: ['kring', 288, 45, { b: 36, h: 40 }] }]
      ])
  },
  vervolg: [{ naar: 'modale-werkwoorden.html?tab=uitleg', tekst: 'Modale werkwoorden', waarom: 'Ook daar verandert de klinker, maar dan bij ich, du en er.' }]
}
