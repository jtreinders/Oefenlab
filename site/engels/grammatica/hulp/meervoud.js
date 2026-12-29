/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('en');

export default {
  wat: {
    snap: P(`Eén ding, twee dingen: er komt een ${e('s')} bij, als een karretje achter het woord. In het Nederlands is dat vaak <i>-en</i>: <i>stoelen</i>. In het Engels is het bijna altijd ${e('-s')}: ${e('chairs')}.`, 'Soms past het karretje niet meteen. Dan verandert het eind van het woord een beetje.')
      + anim('en-mv-stoelen', 'Eén stoel wordt drie stoelen en het woord krijgt een s.', [
        ['Eén stoel: a chair.', { ...Z(45, 'a chair'), a: ['stoel', 100, 180, { z: 1.4 }] }],
        ['Er komt een stoel bij. Het woord krijgt een s.', { ...Z(45, 'a:two chair +s*2'), a: ['stoel', 100, 180, { z: 1.4 }], b: ['stoel', 175, 180, { z: 1.4 }] }],
        ['Drie stoelen: nog steeds één s.', { ...Z(45, 'a:three chair +s*2'), a: ['stoel', 100, 180, { z: 1.4 }], b: ['stoel', 175, 180, { z: 1.4 }], c: ['stoel', 250, 180, { z: 1.4 }] }]
      ]),
    voorkennis: [{ naar: 'a-an.html?tab=uitleg', tekst: 'a of an', waarom: 'Daar leer je wat je bij één ding zegt.' }]
  },
  'vb-boxes': {
    snap: P(`Zeg eens <i>dishs</i>. Dat gaat niet: twee sis-klanken achter elkaar. Er moet lucht tussen.`, `De ${e('e')} geeft die lucht: ${e('dishes')}. Je hoort dan ook een extra lettergreep: di-shes. Hoor je die extra lettergreep, dan schrijf je ${e('-es')}.`)
      + anim('en-mv-es', 'Tussen dish en s schuift een e.', [
        ['dish + s: sis op sis. Je mond loopt vast.', { ...Z(60, 'dish +s*2'), m: ['mond', 180, 165, { z: 1.7 }] }],
        ['De e schuift ertussen. Je mond gaat open.', { ...Z(60, 'dish +e*1 +s*2'), m: ['mond', 180, 165, { z: 1.7, open: 1 }] }],
        ['Je hoort twee stukjes: di – shes.', { ...Z(60, 'di di2:sh*3 +e*1 +s*2'), m: ['mond', 180, 165, { z: 1.7, open: .4 }], g: ['geluid', 235, 170] }]
      ])
  },
  'vb-babies': {
    snap: P(`Kijk naar de letter vóór de y. In ${e('strawberry')} staat een r, een medeklinker. Dan gaat de y eruit en komt er ${e('ies')}: ${e('strawberries')}.`, `In ${e('key')} staat een e, een klinker. Dan houdt die klinker de y vast: ${e('keys')}.`)
      + anim('en-mv-y', 'Bij berry gaat de y eruit, bij key blijft de y staan.', [
        ['berry en key: allebei een y aan het eind.', { ...Z(50, 'ber +r*3 +y*2', { x: 95 }), ...Z(50, 'k +k2:e*4 +k3:y*2', { x: 265 }), a: ['appel', 95, 170, { z: 1.1 }], s: ['sleutel', 265, 170, { z: 1.3 }] }],
        ['Na een medeklinker gaat de y eruit: ies.', { ...Z(50, 'ber +r*3 +y:ies*1', { x: 95 }), ...Z(50, 'k +k2:e*4 +k3:y*2', { x: 265 }), a: ['appel', 75, 170, { z: 1.1 }], a2: ['appel', 115, 170, { z: 1.1 }], s: ['sleutel', 265, 170, { z: 1.3 }] }],
        ['Na een klinker blijft de y staan: keys.', { ...Z(50, 'ber +r*3 +y:ies*1', { x: 95 }), ...Z(50, 'k +k2:e*4 +k3:y*2 +k4:s*1', { x: 265 }), a: ['appel', 75, 170, { z: 1.1 }], a2: ['appel', 115, 170, { z: 1.1 }], s: ['sleutel', 265, 170, { z: 1.3 }], s2: ['sleutel', 265, 140, { z: 1.3 }] }]
      ])
  },
  'vb-children': {
    meer: P(`Waarom ${e('goose')} en ${e('geese')}? Heel vroeger zat er een uitgang achter het woord met een i-klank. Mensen maakten hun mond daar alvast klaar voor. Zo schoof de klinker in het midden mee.`, `Later viel die uitgang weg, maar de veranderde klinker bleef. Het Nederlands kent zoiets ook: <i>stad</i> en <i>steden</i>.`)
      + anim('en-mv-gans', 'In goose verandert oo in ee: geese.', [
        ['Eén gans: goose.', { ...Z(50, 'g +oo*2 +se'), a: ['vogel', 130, 178, { z: 1.7, k: 0 }] }],
        ['Lang geleden stond er een uitgang achter het woord.', { ...Z(50, 'g +oo*2 +se +i*3'), a: ['vogel', 130, 178, { z: 1.7, k: 0 }], b: ['vogel', 230, 178, { z: 1.7, k: 0 }] }],
        ['De uitgang trok de klinker mee: oo werd ee.', { ...Z(50, 'g +oo:ee*1 +se +i*3'), a: ['vogel', 130, 178, { z: 1.7, k: 0 }], b: ['vogel', 230, 178, { z: 1.7, k: 0 }] }],
        ['De uitgang viel weg. Over bleef: geese.', { ...Z(50, 'g +oo:ee*1 +se'), a: ['vogel', 130, 178, { z: 1.7, k: 0 }], b: ['vogel', 230, 178, { z: 1.7, k: 0 }] }]
      ])
  },
  ...geen({ 'vb-books': 'De gewone regel, met het beeld bij de uitleg bovenaan.', 'zo-doe-je-het': 'De stappen verwijzen naar de voorbeelden, waar de hulp staat.' }),
  vervolg: [
    { naar: 'much-many.html?tab=uitleg', tekst: 'much en many', waarom: 'Daar zie je welke woorden geen meervoud hebben.' }
  ]
}
