/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('de');
export default {
  wat: {
    snap: P(`De klok is een fietstocht van het ene uur naar het volgende. In het begin kijk je achterom: vijf minuten ${e('nach drei')}. Halverwege kijk je al vooruit: ${e('halb vier')}.`, `Je bent dan nog niet bij vier, maar je bent er half. Een Engelsman kijkt wel achterom: <i lang="en">half past three</i>. Duits en Nederlands doen hetzelfde.`)
      + anim('de-kl-halb', 'Een fietser is onderweg van drie naar vier uur. Halverwege is het halb vier.', [
        ['Drie uur: je vertrekt. drei Uhr.', { ...Z(45, 't:drei_Uhr*3'), w: ['lijn', 50, 170, { dx: 260, dy: 0, d: 3 }], a: ['bord', 50, 168, { t: '3', z: .8 }], b: ['bord', 310, 168, { t: '4', z: .8 }], f: ['fiets', 85, 168, { z: .9 }] }],
        ['Net vertrokken, je kijkt achterom: nach drei.', { ...Z(45, 't:Viertel_nach_drei*3'), w: ['lijn', 50, 170, { dx: 260, dy: 0, d: 3 }], a: ['bord', 50, 168, { t: '3', z: .8 }], b: ['bord', 310, 168, { t: '4', z: .8 }], f: ['fiets', 125, 168, { z: .9 }] }],
        ['Halverwege kijk je vooruit: halb vier.', { ...Z(45, 't:halb_vier*2'), w: ['lijn', 50, 170, { dx: 260, dy: 0, d: 3 }], a: ['bord', 50, 168, { t: '3', z: .8 }], b: ['bord', 310, 168, { t: '4', z: .8 }], f: ['fiets', 180, 168, { z: .9 }] }]
      ]),
    voorkennis: [{ naar: 'getallen-en-data.html?tab=uitleg', tekst: 'Getallen en data', waarom: 'Daar leer je de getallen.' }]
  },
  'vb-bijhalf': {
    snap: P(`Rond het halve uur doe je twee stappen. Eerst: welk half uur is dichtbij? Dan: zit je ervoor of erna?`, `Op 11.25 is het bijna ${e('halb zwölf')}. Nog vijf minuten: ${e('fünf vor halb zwölf')}. Op 11.35 is ${e('halb zwölf')} net voorbij: ${e('fünf nach halb zwölf')}.`)
      + anim('de-kl-rondhalf', 'De wijzer staat vlak voor, op en vlak na het halve uur.', [
        ['11.25: nog vijf minuten. fünf vor halb zwölf.', { ...Z(40, 'w:fünf_vor*6 halb_zwölf*2'), k: ['klok', 180, 190, { u: 11, min: 25, z: 2.6 }] }],
        ['11.30: halb zwölf.', { ...Z(40, 'halb_zwölf*2'), k: ['klok', 180, 190, { u: 11, min: 30, z: 2.6 }] }],
        ['11.35: net voorbij. fünf nach halb zwölf.', { ...Z(40, 'w:fünf_nach*4 halb_zwölf*2'), k: ['klok', 180, 190, { u: 11, min: 35, z: 2.6 }] }]
      ])
  },
  ...geen({ 'vb-heel': 'Een heel uur gaat net als in het Nederlands.', 'vb-halb': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-um': 'Het verschil tussen es ist en um staat bij Zo doe je het.' }),
  'zo-doe-je-het': {
    meer: P(`In een gesprek zeg je ${e('zehn vor neun')}. In een dienstregeling staat 20.50 en dat lees je hardop als ${e('zwanzig Uhr fünfzig')}. Dat klinkt deftig, maar je kunt je niet vergissen.`, `Zo weet iedereen dat het avond is en geen ochtend. In een gesprek zeg je dan ${e('abends')} (’s avonds) of ${e('morgens')} (’s ochtends) erbij.`)
      + anim('de-kl-station', 'Op het station zeg je alle cijfers, onder vrienden kort.', [
        ['Op het station: zwanzig Uhr fünfzig.', { ...Z(40, 'zwanzig*3 Uhr fünfzig*3'), t: ['trein', 250, 182, { z: 1.3 }], k: ['klok', 90, 185, { u: 8, min: 50, z: 1.6 }] }],
        ['Tegen een vriend zeg je het korter.', { ...Z(40, 'zehn*2 vor*2 neun*2'), p: ['pop', 225, 182], q: ['pop', 275, 182, { k: 6 }], k: ['klok', 90, 185, { u: 8, min: 50, z: 1.6 }] }],
        ['Ochtend of avond? Zeg abends erbij.', { ...Z(40, 'zehn*2 vor*2 neun*2 abends*5'), p: ['pop', 225, 182], q: ['pop', 275, 182, { k: 6 }], k: ['klok', 90, 185, { u: 8, min: 50, z: 1.6 }], m: ['maan', 325, 120] }]
      ])
  },
  vervolg: [
    { naar: 'woordvolgorde.html?tab=uitleg', tekst: 'Woordvolgorde: werkwoord op plaats twee', waarom: 'Begint een zin met de tijd? Daar zie je waar het werkwoord dan komt.' }
  ]
}
