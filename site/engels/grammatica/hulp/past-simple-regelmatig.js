/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, T, P, geen, tijdlijn, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('en');

export default {
  wat: {
    snap: P(`Stel je een tijdlijn voor. Alles wat links van <i>nu</i> ligt, is voorbij. Het werkwoord krijgt dan een stempel: ${e('-ed')}.`, `In het Nederlands doe je hetzelfde met -de of -te: <i>ik wandelde</i>, ${e('I walked')}. Het Engels is makkelijker: één stempel voor iedereen, ook voor we en they.`)
      + anim('en-ed-tijdlijn', 'Wat links van nu ligt, krijgt het stempel ed.', [
        ['Nu: I walk.', { ...tijdlijn(150, 200), p: ['pop', 200, 140], ...Z(35, 'I walk') }],
        ['Gisteren ligt links van nu. Het is voorbij.', { ...tijdlijn(150, 200), p: ['pop', 80, 140], ...Z(35, 'I walk'), g: T(80, 172, '') }],
        ['Het werkwoord krijgt een stempel: walked.', { ...tijdlijn(150, 200), p: ['pop', 80, 140], ...Z(35, 'I walk +ed*2') }],
        ['Hetzelfde stempel voor iedereen: they walked.', { ...tijdlijn(150, 200), p: ['pop', 80, 140], q: ['pop', 110, 140, { k: 6 }], r: ['pop', 50, 140, { k: 4 }], ...Z(35, 'i:they walk +ed*2') }]
      ]),
    voorkennis: [{ naar: 'present-simple-s.html?tab=uitleg', tekst: 'Present simple: he, she, it + s', waarom: 'Daar leer je eerst de tegenwoordige tijd.' }]
  },
  'vb-studied': {
    snap: P(`Kijk weer naar de letter vóór de y. Bij ${e('cry')} staat er een r: de y wordt een i, en dan ${e('ed')}: ${e('cried')}.`, `Bij ${e('enjoy')} staat er een o, een klinker. Dan blijft de y: ${e('enjoyed')}. Het is dezelfde regel als bij ${e('cries')} en ${e('enjoys')}.`)
      + anim('en-ed-y', 'De y van cry wordt een i. De y van enjoy blijft.', [
        ['cry: vóór de y staat een r, een medeklinker.', { ...Z(60, 'c +r*3 +y*2'), p: ['pop', 180, 180, { boos: 1, k: 6 }] }],
        ['De y wordt een i en ed komt erachter: cried.', { ...Z(60, 'c +r*3 +y:i*1 +ed*2'), p: ['pop', 180, 180, { boos: 1, k: 6 }], r: ['regen', 235, 150, { z: .8 }] }],
        ['enjoy: vóór de y staat een o. De y blijft: enjoyed.', { ...Z(60, 'c:enj +r:o*4 +y*2 +ed*2'), p: ['pop', 180, 180, { arm: 1, k: 6 }], z: ['zon', 245, 160] }]
      ])
  },
  'vb-stopped': {
    snap: P(`Eén klinker en dan één medeklinker, zoals in ${e('plan')}? Dan komt er een extra letter bij: ${e('planned')}. Die houdt de a kort.`, `Bij ${e('rain')} staan er twee klinkers. Dan is er niets te beschermen: ${e('rained')}.`)
      + anim('en-ed-dubbel', 'Plan krijgt een extra n, rain niet.', [
        ['plan: één klinker en één n.', { ...Z(60, 'pl +a*4 +n*3'), b: ['brief', 180, 178, { z: 1.4 }] }],
        ['Er komt een n bij. Zo blijft de a kort: planned.', { ...Z(60, 'pl +a*4 +n*3 +n*2 +ed*1'), b: ['brief', 180, 178, { z: 1.4 }] }],
        ['rain: twee klinkers. Geen extra letter: rained.', { ...Z(60, 'pl:r +a:ai*4 +n*3 +ed*1'), b: ['regen', 180, 178, { z: 1.5 }] }]
      ])
  },
  'zo-doe-je-het': {
    meer: P(`Je schrijft altijd ${e('-ed')}, maar je hoort drie klanken. ${e('Walked')} klinkt als <i>wookt</i>, met een t. ${e('Opened')} eindigt op een d.`, `Alleen na een t of d hoor je een extra lettergreep: ${e('wanted')} klinkt als <i>wontid</i>. Zeg dus nooit <i>wook-ed</i> in twee stukken.`)
      + anim('en-ed-klank', 'Dezelfde letters ed klinken als t, d of id.', [
        ['Je schrijft drie keer ed.', { ...Z(40, 'walk +ed*2', { x: 100 }), ...Z(85, 'open +e2:ed*2', { x: 100 }), ...Z(130, 'want +e3:ed*2', { x: 100 }) }],
        ['Bij walked hoor je een t.', { ...Z(40, 'walk +ed*2', { x: 100 }), ...Z(85, 'open +e2:ed*2', { x: 100 }), ...Z(130, 'want +e3:ed*2', { x: 100 }), g: ['geluid', 190, 60, { z: .8 }], a: T(250, 46, 't', { m: 20 }) }],
        ['Bij opened hoor je een d.', { ...Z(40, 'walk +ed*2', { x: 100 }), ...Z(85, 'open +e2:ed*2', { x: 100 }), ...Z(130, 'want +e3:ed*2', { x: 100 }), g: ['geluid', 190, 105, { z: .8 }], a: T(250, 46, 't', { m: 20 }), b: T(250, 91, 'd', { m: 20 }) }],
        ['Na een t of d hoor je een extra stukje: id.', { ...Z(40, 'walk +ed*2', { x: 100 }), ...Z(85, 'open +e2:ed*2', { x: 100 }), ...Z(130, 'want +e3:ed*2', { x: 100 }), g: ['geluid', 190, 150, { z: .8 }], a: T(250, 46, 't', { m: 20 }), b: T(250, 91, 'd', { m: 20 }), c: T(250, 136, 'id', { m: 20 }) }]
      ], { hoog: 160 })
  },
  ...geen({ 'vb-played': 'De gewone regel, met het beeld bij de uitleg bovenaan.', 'vb-liked': 'Eén duidelijke regel: er staat al een e.' }),
  vervolg: [{ naar: 'past-simple-onregelmatig.html?tab=uitleg', tekst: 'Past simple: onregelmatig', waarom: 'Daar leer je de werkwoorden die geen -ed krijgen.' }]
}
