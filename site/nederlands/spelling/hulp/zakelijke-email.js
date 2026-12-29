/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen } from '../../../gedeeld/taalbeeld.js';

export default {
  wat: { voorkennis: [{ naar: '../taal-herkennen/index.html', tekst: 'Taal herkennen', waarom: 'Daar leer je het verschil tussen formele en informele taal.' }],
    snap: P('Zie een zakelijke e-mail als een bezoek. Je belt aan (<b>onderwerpregel</b>). Je geeft een hand (<b>aanhef</b>). Je zegt waarvoor je komt (<b>eerste zin</b>). Je vertelt de details (<b>kern</b>).', 'Je vraagt of het kan (<b>afsluitende zin</b>) en je zegt netjes gedag (<b>groet</b> en <b>naam</b>). Sla je iets over, dan voelt dat onbeleefd.')
      + anim('nl-em-bezoek', 'Een e-mail volgt dezelfde stappen als een bezoek.', [
        ['Je begroet iemand: de aanhef.', { ...Z(40, 'aanhef*3'), a: ['pop', 110, 184], b: ['pop', 260, 184, { k: 5 }], h: ['hoed', 260, 138, { z: .8 }], c: ['ballon', 122, 138, { t: 'Geachte mevrouw' }] }],
        ['Je zegt waarvoor je komt: de eerste zin.', { ...Z(40, 'aanhef*3 eerste_zin*2'), a: ['pop', 110, 184, { wijst: 1 }], b: ['pop', 260, 184, { k: 5 }], h: ['hoed', 260, 138, { z: .8 }], c: ['ballon', 122, 138, { t: 'Ik heb een vraag' }] }],
        ['Je zegt netjes gedag: de groet.', { ...Z(40, 'aanhef*3 eerste_zin*2 kern groet*4'), a: ['pop', 80, 184, { arm: 1 }], b: ['pop', 260, 184, { k: 5 }], h: ['hoed', 260, 138, { z: .8 }], d: ['brief', 180, 180, { z: 1.2 }] }]
      ])
  },
  ...geen({ 'vb-geachte': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-omdat': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-kunt': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-ff': 'De betere zin staat er al bij.', 'vb-met': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'zo-doe-je-het': 'De stappen volgen de e-mail van boven naar beneden, met voorbeelden.' }),
  vervolg: [{ naar: 'schooltaalwoorden.html?tab=uitleg', tekst: 'Schooltaalwoorden', waarom: 'Daar leer je woorden die goed passen in nette teksten.' }]
}
