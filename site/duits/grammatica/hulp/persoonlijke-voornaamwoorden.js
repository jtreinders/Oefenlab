/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('de');

export default {
  wat: {
    snap: P(`Eén persoon heeft drie petten. Doe je iets, dan ben je ${e('ich')}. Ziet iemand je, dan ${e('mich')}. Krijg je iets, dan ${e('mir')}.`, 'Het Nederlands heeft maar twee petten: <i>ik</i> en <i>mij</i>. Daarom moet je bij <i>mij</i> goed kijken welke van de twee Duitse het is.')
      + anim('de-pv-petten', 'Dezelfde persoon is ich, mich of mir.', [
        ['Je doet iets: ich winke (ik zwaai).', { ...Z(45, 'x:ich*3 winke'), p: ['pop', 180, 182, { arm: 1 }] }],
        ['Iemand ziet je: sie sieht mich. 4e naamval.', { ...Z(45, 'sie sieht x:mich*2'), p: ['pop', 240, 182], q: ['pop', 110, 182, { k: 6, wijst: 1 }] }],
        ['Je krijgt iets: sie gibt mir … 3e naamval.', { ...Z(45, 'sie gibt x:mir*4 ein_Eis'), p: ['pop', 240, 182], q: ['pop', 110, 182, { k: 6, wijst: 1 }], i: ['ijs', 145, 162] }],
        ['Het ijsje is van eigenaar gewisseld.', { ...Z(45, 'sie gibt x:mir*4 ein_Eis'), p: ['pop', 240, 182, { arm: 1 }], q: ['pop', 110, 182, { k: 6 }], i: ['ijs', 205, 162] }]
      ])
  },
  ...geen({ 'vb-mich': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-dich': 'Voorzetsels met een vaste naamval hebben een eigen lab.' }),
  'vb-mir': {
    snap: P(`<i>Ik help jou</i> lijkt op <i>ik zie jou</i>. In het Duits is er verschil: ${e('ich helfe dir')}, maar ${e('ich sehe dich')}.`, `Vertaal ${e('helfen')} in je hoofd als <i>hulp geven aan</i>. Dan hoor je de krijger: hulp geven aan jou. Dat werkt ook bij ${e('danken')}: <i>dank zeggen aan</i>.`)
      + anim('de-pv-helfen', 'Helfen wordt hulp geven aan. Daar hoort dir bij.', [
        ['ich helfe … Dich of dir?', { ...Z(45, 'ich helfe …*g'), p: ['pop', 100, 182, { wijst: 1 }], q: ['pop', 260, 182, { k: 6, boos: 1 }], d: ['doos', 220, 182, { z: .9 }] }],
        ['Helfen is: hulp geven aan. Er is een krijger.', { ...Z(45, 'ich helfe …*g'), p: ['pop', 100, 182, { wijst: 1 }], h: ['hart', 170, 165], q: ['pop', 260, 182, { k: 6, boos: 1 }], d: ['doos', 220, 182, { z: .9 }] }],
        ['Dus de 3e naamval: ich helfe dir.', { ...Z(45, 'ich helfe …:dir*4'), p: ['pop', 180, 182, { wijst: 1 }], h: ['hart', 300, 165], q: ['pop', 260, 182, { k: 6, arm: 1 }], d: ['doos', 220, 182, { z: .9 }] }]
      ])
  },
  'vb-ihnen': {
    snap: P(`Voor <i>u</i> leent het Duits het woord voor <i>zij</i> (meervoud). Alleen krijgt het een hoofdletter, uit respect. ${e('sie')} wordt ${e('Sie')} en ${e('ihnen')} wordt ${e('Ihnen')}.`, `Je hoeft dus niets nieuws te leren. Zoek de vorm van <i>zij</i> (meervoud) in de tabel en maak de eerste letter groot.`)
      + anim('de-pv-u', 'Het woord voor zij, meervoud, krijgt een hoofdletter en wordt u.', [
        ['Een groep: mit ihnen (met hen).', { ...Z(45, 'mit i:i*3 +hnen'), a: ['pop', 140, 182, { k: 2 }], b: ['pop', 180, 182, { k: 4 }], c: ['pop', 220, 182, { k: 6 }] }],
        ['Eén deftige mevrouw. Je zegt u.', { ...Z(45, 'mit …*g'), b: ['pop', 180, 182, { k: 4 }], h: ['hoed', 180, 137, { z: .7 }] }],
        ['Zelfde woord, met een hoofdletter: mit Ihnen (met u).', { ...Z(45, 'mit i:I*2 +hnen'), b: ['pop', 180, 182, { k: 4 }], h: ['hoed', 180, 137, { z: .7 }] }]
      ])
  },
  'zo-doe-je-het': {
    snap: P(`Er zit een patroon in. In de 3e naamval hoor je vaak een r of m aan het eind: ${e('mir, dir, ihr, ihm')}. In de 4e naamval vaak ch of n: ${e('mich, dich, ihn')}.`, `Vergelijk met de lidwoorden: ${e('dem – ihm')}, ${e('der – ihr')}, ${e('den – ihn')}. De laatste letters zijn gelijk.`)
      + anim('de-pv-patroon', 'De slotletters van dem, der en den zijn gelijk aan die van ihm, ihr en ihn.', [
        ['Drie lidwoorden: dem, der, den.', { ...Z(40, 'de +m*4', { x: 110 }), ...Z(85, 'd2:de +r*6', { x: 110 }), ...Z(130, 'd3:de +n*2', { x: 110 }) }],
        ['Drie voornaamwoorden: ihm, ihr, ihn.', { ...Z(40, 'de +m*4', { x: 110 }), ...Z(85, 'd2:de +r*6', { x: 110 }), ...Z(130, 'd3:de +n*2', { x: 110 }), ...Z(40, 'ih +m2:m*4', { x: 250 }), ...Z(85, 'i2:ih +r2:r*6', { x: 250 }), ...Z(130, 'i3:ih +n2:n*2', { x: 250 }) }],
        ['De laatste letter is steeds gelijk.', { ...Z(40, 'de +m*4', { x: 110 }), ...Z(85, 'd2:de +r*6', { x: 110 }), ...Z(130, 'd3:de +n*2', { x: 110 }), ...Z(40, 'ih +m2:m*4', { x: 250 }), ...Z(85, 'i2:ih +r2:r*6', { x: 250 }), ...Z(130, 'i3:ih +n2:n*2', { x: 250 }), l1: ['lijn', 145, 40, { dx: 80, dy: 0, streep: 1 }], l2: ['lijn', 145, 85, { dx: 80, dy: 0, streep: 1 }], l3: ['lijn', 145, 130, { dx: 80, dy: 0, streep: 1 }] }]
      ], { hoog: 165 }),
    voorkennis: [{ naar: 'dativ.html?tab=uitleg', tekst: 'Dativ', waarom: 'Daar leer je wanneer je de 3e naamval nodig hebt.' }]
  },
  vervolg: [{ naar: 'bezittelijk.html?tab=uitleg', tekst: 'Bezittelijk: mein, dein, sein', waarom: 'Daar zeg je van wie iets is.' }]
}
