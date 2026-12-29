/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, T, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('en');

export default {
  wat: {
    snap: P(`Lees ${e('have got')} als één blokje: <i>heeft/hebben</i>. Het woordje ${e('got')} vertaal je niet.`, `Alleen het eerste deel van het blokje verandert. Bij één ander persoon of ding wordt ${e('have')} korter: ${e('has')}. ${e('Got')} blijft altijd hetzelfde.`)
      + anim('en-got-blok', 'Have got is één blokje. Bij he wordt have has, got blijft staan.', [
        ['Have got hoort bij elkaar: samen betekent het hebben.', { ...Z(45, 'o:I have*1 +got*3 a_ball'), a: ['pop', 150, 180, { k: 3 }], b: ['bal', 200, 180, { z: 1.2 }] }],
        ['Nu heeft hij de bal. Have wordt has.', { ...Z(45, 'o:he have:has*2 +got*3 a_ball'), a: ['pop', 100, 180, { k: 3 }], c: ['pop', 235, 180, { k: 4 }], b: ['bal', 280, 180, { z: 1.2 }] }],
        ['Got is niet veranderd. Dat gebeurt nooit.', { ...Z(45, 'o:he have:has*2 +got*3 a_ball'), c: ['pop', 155, 180, { k: 4, arm: 1 }], b: ['bal', 200, 180, { z: 1.2 }] }]
      ]),
    voorkennis: [{ naar: 'voornaamwoorden.html?tab=uitleg', tekst: 'Voornaamwoorden: I, me, my …', waarom: 'Daar leer je I, you, he en she.' }]
  },
  'vb-have-2': {
    snap: P(`Bij een vraag valt het blokje uit elkaar. Alleen ${e('have')} of ${e('has')} springt naar voren. ${e('Got')} blijft achter op zijn plek.`, `Gewone zin: ${e('She has got a dog.')} Vraag: ${e('Has she got a dog?')} Het onderwerp staat dan tussen de twee delen.`)
      + anim('en-got-vraag', 'Has springt over she naar voren. Got blijft staan.', [
        ['Een gewone zin: She has got a dog.', { ...Z(60, 'She has*1 got*3 a_dog .*t'), p: ['pop', 130, 182, { k: 6 }], h: ['hond', 215, 182] }],
        ['Alleen has springt naar voren. Got blijft achter.', { ...Z(60, 'has*1 she got*3 a_dog .*t'), p: ['pop', 130, 182, { k: 6 }], h: ['hond', 215, 182] }],
        ['Dat is de vraag: Has she got a dog?', { ...Z(60, 'has:Has*1 she got*3 a_dog ?*t'), p: ['pop', 130, 182, { k: 6 }], h: ['hond', 215, 182], v: ['vraag', 290, 178] }]
      ])
  },
  ...geen({ 'vb-have': 'Eén duidelijke regel met een voorbeeld.', 'vb-has': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.' }),
  'zo-doe-je-het': {
    meer: P(`Waarom staat er ${e('got')}? Eerst betekende ${e('have got')} <i>gekregen hebben</i>. Wie iets gekregen heeft, heeft het nu. Zo werd het <i>hebben</i>.`, `Je hoort het vooral in Groot-Brittannië. In Amerika zeggen mensen vaker gewoon ${e('I have a dog')}. Allebei is goed Engels.`)
      + anim('en-got-gekregen', 'Iemand krijgt een cadeau. Daarna heeft die persoon het.', [
        ['Eerst krijg je iets: got.', { ...Z(45, 'got*3^gekregen'), a: ['pop', 80, 180, { k: 4, wijst: 1 }], c: ['pop', 270, 180, { k: 3 }], b: ['doos', 135, 180, { k: 6 }] }],
        ['Het pakje gaat naar de ander.', { ...Z(45, 'got*3^gekregen'), a: ['pop', 80, 180, { k: 4, wijst: 1 }], c: ['pop', 270, 180, { k: 3 }], b: ['doos', 215, 180, { k: 6 }] }],
        ['Wie het gekregen heeft, heeft het nu: have got.', { ...Z(45, 'have*1 got*3'), h: T(180, 84, 'hebben'), a: ['pop', 80, 180, { k: 4 }], c: ['pop', 270, 180, { k: 3, arm: 1 }], b: ['doos', 215, 180, { k: 6 }] }]
      ])
  },
  vervolg: [
    { naar: 'some-any.html?tab=uitleg', tekst: 'some en any', waarom: 'Daar zeg je dat je wat of een paar dingen hebt.' },
    { naar: 'present-perfect.html?tab=uitleg', tekst: 'Present perfect: have/has + voltooid deelwoord', waarom: 'Daar gebruik je have en has voor iets wat al gebeurd is.' }
  ]
}
