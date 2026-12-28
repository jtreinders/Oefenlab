/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('en');

export default {
  wat: {
    snap: P(`Zeg eens hardop: <i>a apple</i>. Je mond blijft open tussen de twee klinkers en je stokt even. Daarom schuift er een ${e('n')} tussen: ${e('an apple')}. De n is de brug.`, `Begint het woord met een medeklinkerklank, dan sluit je mond vanzelf. Een brug is niet nodig: ${e('a banana')}.`)
      + anim('en-a-brug', 'Tussen a en apple schuift de letter n als een brug.', [
        ['a en apple: twee klinkers botsen. Dat praat lastig.', { ...Z(60, 'a*2 apple*3'), m: ['mond', 90, 170, { open: 1, z: 1.5 }], p: ['appel', 260, 172, { z: 1.4 }] }],
        ['De n schuift ertussen, als een brug: an apple.', { ...Z(60, 'a*2 +n*1 apple*3'), m: ['mond', 90, 170, { open: .4, z: 1.5 }], p: ['appel', 260, 172, { z: 1.4 }] }],
        ['Bij ball sluiten je lippen vanzelf. De n is niet nodig: a ball.', { ...Z(60, 'a*2 ball'), m: ['mond', 90, 170, { z: 1.5 }], b: ['bal', 260, 172, { z: 1.5 }] }]
      ])
  },
  'vb-old': {
    snap: P(`Het gaat om het woord dat er <b>direct</b> achter staat. Dat is niet altijd het ding zelf.`, `${e('A car')}, want car begint met een k-klank. Schuif ${e('orange')} ertussen en de buurman van het lidwoord verandert. Nu hoor je een o: ${e('an orange car')}.`)
      + anim('en-a-buurman', 'Het woord orange schuift tussen a en car. Daardoor wordt a an.', [
        ['De buurman van a is car. Je hoort een k: a car.', { ...Z(60, 'a*2 car*3'), c: ['auto', 180, 170, { z: 1.7, k: 5 }] }],
        ['Orange schuift ertussen. Nu is orange de buurman.', { ...Z(60, 'a*2 orange*3 car'), c: ['auto', 180, 170, { z: 1.7, k: '#ee8a34' }] }],
        ['Orange begint met een klinker. Dus an orange car.', { ...Z(60, 'a*2 +n*1 orange*3 car'), c: ['auto', 180, 170, { z: 1.7, k: '#ee8a34' }] }]
      ])
  },
  'vb-hour': {
    snap: P(`Je oren beslissen, niet je ogen. In ${e('honest')} staat vooraan een h, maar niemand zegt hem. Je hoort als eerste een o.`, `Denk de stille letter weg: <i>onest</i>. Dan is het makkelijk: ${e('an honest man')}. Bij ${e('house')} hoor je de h wel. Dus ${e('a house')}.`)
      + anim('en-a-stil', 'De h van honest vervaagt, want je hoort hem niet. De h van house blijft.', [
        ['Je ogen zien een h aan het begin.', { ...Z(50, '…*g h*3 +onest man'), o: ['bril', 180, 160, { z: 1.8 }] }],
        ['Je oren horen de h niet. Je hoort als eerste een o.', { ...Z(50, '…*g h*g +onest*3 man'), o: ['oor', 165, 172, { z: 1.6 }], g: ['geluid', 215, 166, { flip: 1 }] }],
        ['Een klinkerklank, dus an honest man.', { ...Z(50, '…:an*1 h*g +onest*3 man'), o: ['oor', 165, 172, { z: 1.6 }], g: ['geluid', 215, 166, { flip: 1 }] }],
        ['Bij house hoor je de h wel: a house.', { ...Z(50, '…:a*1 h*3 +ouse'), o: ['oor', 95, 172, { z: 1.6 }], g: ['geluid', 145, 166, { flip: 1 }], hu: ['huis', 260, 172, { z: 1.5 }] }]
      ])
  },
  ...geen({ 'vb-dog': 'Gewone regel met een duidelijk voorbeeld.', 'vb-apple': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-uniform': 'De j-klank staat er al, met een voorbeeldwoord; het luisteren wordt uitgelegd bij hour.', 'zo-doe-je-het': 'Vier korte stappen; de lastige punten staan bij de uitleg en de voorbeelden.' }),
  vervolg: [{ naar: 'some-any.html?tab=uitleg', tekst: 'some en any', waarom: 'Wat je gebruikt als het er meer dan één zijn.' }]
}
