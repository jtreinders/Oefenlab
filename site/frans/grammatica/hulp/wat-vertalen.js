/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('fr');

export default {
  wat: {
    snap: P(`Je hoeft geen vijf woorden tegelijk te leren. Begin met de twee die je het meest nodig hebt. Kijk alleen naar de <b>laatste letter</b>: ${e('qui')} of ${e('que')}.`, `Doet <i>wat</i> zelf iets? ${e("Qu'est-ce qui brille?")} Wat glimt er? Doet iemand anders iets? ${e("Qu'est-ce que tu dessines?")} Wat teken jij?`)
      + anim('fr-wv-glimt', 'Iets glimt zelf: qui. Iemand tekent iets: que.', [
        ['Iets glimt. Het doet dat zelf.', { ...Z(45, "qu'est-ce …*g brille"), s: ['ster', 180, 180, { z: 1.6 }] }],
        ["Wat is het onderwerp: qu'est-ce qui.", { ...Z(45, "qu'est-ce …:qui*2 brille"), s: ['ster', 180, 180, { z: 1.9 }] }],
        ["Jij tekent iets. Tu is het onderwerp: qu'est-ce que.", { ...Z(45, "qu'est-ce …:que*3 tu dessines"), p: ['pop', 110, 182, { wijst: 1 }], t: ['potlood', 150, 170], v: ['vraag', 230, 170] }]
      ]),
    voorkennis: [{ naar: 'vragen.html?tab=uitleg', tekst: 'Vragen stellen: est-ce que', waarom: 'Daar leer je eerst een gewone vraag stellen.' }]
  },
  'vb-quelle': {
    snap: P(`${e('Quel')} is eigenlijk <i>welk</i>. ${e('Quel est ton sport?')} is: welk is jouw sport? Wij zeggen <i>wat is jouw sport</i>, maar het Frans vraagt <i>welk</i>.`, `Omdat het <i>welk</i> is, past het zich aan het woord erachter aan. ${e('Chanson')} is vrouwelijk: ${e('Quelle est ta chanson préférée?')}`)
      + anim('fr-wv-quel', 'Quel kiest uit een rij. Het past zich aan het woord aan.', [
        ['Welk sport kies je? Quel est ton sport?', { ...Z(45, 'quel*3 est ton sport'), a: ['bal', 120, 180, { z: 1.2 }], b: ['fiets', 190, 180], c: ['boot', 260, 180] }],
        ['Je wijst er één aan uit de rij.', { ...Z(45, 'quel*3 est ton sport'), a: ['bal', 120, 180, { z: 1.2 }], b: ['fiets', 190, 180], c: ['boot', 260, 180], k: ['kring', 120, 166, { b: 50, h: 50 }] }],
        ['Chanson is vrouwelijk: quelle est ta chanson?', { ...Z(45, 'quel*6 +le*6 est ton:ta*6 sport:chanson*6'), a: ['gitaar', 180, 180, { z: 1.3 }], g: ['geluid', 225, 170] }]
      ])
  },
  ...geen({ 'vb-qu-est-ce': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-qu-est-ce-2': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'zo-doe-je-het': 'De stappen sluiten één voor één een vertaling uit.' }),
  vervolg: [{ naar: 'qui-que.html?tab=uitleg', tekst: 'Qui of que', waarom: 'Daar oefen je hetzelfde verschil in een langere zin.' }]
}
