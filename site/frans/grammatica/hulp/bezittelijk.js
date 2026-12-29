/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('fr');

export default {
  wat: {
    snap: P(`In het Nederlands kijk je naar de eigenaar: <i>zijn</i> hoed of <i>haar</i> hoed. In het Frans kijk je naar de hoed. ${e('Chapeau')} is mannelijk, dus altijd ${e('son chapeau')}. Van wie de hoed is, maakt niet uit.`, `${e('Lampe')} is vrouwelijk. Dus altijd ${e('sa lampe')}.`)
      + anim('fr-bz-hoed', 'Paul en Julie hebben allebei son chapeau. Bij een lamp wordt het sa.', [
        ['De hoed van Paul: son chapeau.', { ...Z(40, 'son*3 chapeau'), a: ['pop', 100, 182, { l: 'Paul' }], b: ['pop', 260, 182, { k: 6, l: 'Julie' }], h: ['hoed', 100, 135] }],
        ['De hoed van Julie: ook son chapeau. De hoed is dezelfde.', { ...Z(40, 'son*3 chapeau'), a: ['pop', 100, 182, { l: 'Paul' }], b: ['pop', 260, 182, { k: 6, l: 'Julie' }], h: ['hoed', 260, 135] }],
        ['Een lamp is vrouwelijk: sa lampe. Ook bij Paul.', { ...Z(40, 'son:sa*6 chapeau:lampe'), a: ['pop', 100, 182, { l: 'Paul' }], b: ['pop', 260, 182, { k: 6, l: 'Julie' }], h: ['lamp', 150, 182] }]
      ]),
    voorkennis: [{ naar: 'lidwoorden.html?tab=uitleg', tekst: 'Lidwoorden: le, la, les, un, une, des', waarom: 'Daar leer je mannelijk, vrouwelijk en meervoud. Die heb je hier nodig.' }]
  },
  ...geen({ 'vb-mon': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-ma': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-mes': 'Meervoud is altijd mes; dat staat er al.' }),
  'zo-doe-je-het': {
    snap: P(`${e('Idée')} is vrouwelijk. Toch zeg je ${e('mon idée')}. Waarom? ${e('Ma idée')} heeft twee klinkers naast elkaar, en die botsen.`, `Daarom leent het woord even ${e('mon')}. De ${e('n')} zit er als een kussentje tussen. ${e('Idée')} blijft wel vrouwelijk: ${e('mon idée est bonne')}.`)
      + anim('fr-bz-idee', 'Ma en idée botsen. Mon past ertussen met een n.', [
        ['Idée is vrouwelijk. Je verwacht ma.', { ...Z(45, 'm +a*2 idée*6'), l: ['lamp', 180, 180, { z: 1.4 }] }],
        ['De a en de i botsen.', { ...Z(45, 'm +a*2 +idée*6'), l: ['lamp', 180, 180, { z: 1.4 }], k: ['kruis', 270, 150] }],
        ['Met de n van mon gaat het soepel: mon idée.', { ...Z(45, 'm +a:on*3 idée*6'), l: ['lamp', 180, 180, { z: 1.4 }], k: ['vink', 270, 150] }]
      ])
  },
  vervolg: [
    { naar: 'bijvoeglijk-naamwoord.html?tab=uitleg', tekst: 'Bijvoeglijk naamwoord', waarom: 'Ook dat woord past zich aan het zelfstandig naamwoord aan.' }
  ]
}
