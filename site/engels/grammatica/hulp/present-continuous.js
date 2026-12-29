/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('en');

export default {
  wat: {
    snap: P(`Denk aan een foto die je nú maakt. Wat iemand op de foto doet, is bezig. In het Nederlands zeg je dan vaak <i>aan het</i>: <i>hij is aan het zingen</i>.`, `Het Engels gebruikt ook twee delen: ${e('is')} en ${e('-ing')}. ${e('He is singing.')} Vergeet je een van de twee, dan is de zin stuk.`)
      + anim('en-ing-foto', 'Iemand zingt op dit moment. Is en -ing horen bij elkaar.', [
        ['Op dit moment zingt hij. Het is bezig.', { ...Z(45, 'he sing'), p: ['pop', 180, 182, { k: 3, arm: 1 }], g: ['geluid', 225, 160], g2: ['geluid', 135, 160, { flip: 1 }] }],
        ['Deel 1: is. Hij is …', { ...Z(45, 'he is*1 sing'), p: ['pop', 180, 182, { k: 3, arm: 1 }], g: ['geluid', 225, 160], g2: ['geluid', 135, 160, { flip: 1 }] }],
        ['Deel 2: -ing. He is singing: hij is aan het zingen.', { ...Z(45, 'he is*1 sing +ing*2'), p: ['pop', 180, 182, { k: 3, arm: 1 }], g: ['geluid', 225, 160], g2: ['geluid', 135, 160, { flip: 1 }] }]
      ]),
    voorkennis: [{ naar: 'to-be.html?tab=uitleg', tekst: 'to be: am, is, are', waarom: 'Je hebt am, is of are nodig. Dat oefen je daar.' }]
  },
  'vb-is': {
    snap: P(`Een stille e aan het eind maakt plaats. Denk aan een stoel in de bus: ${e('-ing')} wil zitten en de e staat op.`, `${e('dance')} wordt ${e('dancing')}, ${e('drive')} wordt ${e('driving')}. Schrijf dus nooit <i>danceing</i>.`)
      + anim('en-ing-e', 'De e van drive stapt eruit en ing neemt de plaats in.', [
        ['drive eindigt op een e die je niet hoort.', { ...Z(60, 'driv +e*2'), a: ['auto', 150, 178, { z: 1.5, k: 3 }] }],
        ['De e stapt uit.', { ...Z(60, 'driv'), 'w.e': ['woord', 320, 130, { t: 'e', k: 2, b: 28, m: 17 }], a: ['auto', 180, 178, { z: 1.5, k: 3 }] }],
        ['-ing neemt de plaats in: driving.', { ...Z(60, 'driv +ing*1'), a: ['auto', 230, 178, { z: 1.5, k: 3 }] }]
      ])
  },
  'vb-are': {
    snap: P(`Een extra letter beschermt de korte klank. Bij ${e('hop')} (springen) komt er een p bij: ${e('hopping')}.`, `Zou je die p vergeten, dan staat er ${e('hoping')}. Dat komt van ${e('hope')} en betekent hopen. Eén letter maakt dus een ander woord.`)
      + anim('en-ing-dubbel', 'Hop krijgt een extra p voor ing. Zonder die p staat er hoping.', [
        ['hop: een korte o en één p.', { ...Z(50, 'ho +p*3'), v: ['vogel', 180, 180, { z: 1.4 }] }],
        ['Er komt een tweede p bij. Die houdt de o kort.', { ...Z(50, 'ho +p*3 +p*2 +ing*1'), v: ['vogel', 180, 150, { z: 1.4 }] }],
        ['hopping: aan het springen.', { ...Z(50, 'ho +p*3 +p*2 +ing*1'), v: ['vogel', 180, 180, { z: 1.4, l: 'springen' }] }],
        ['Met één p is het hoping: aan het hopen.', { ...Z(50, 'ho +p*3 +ing*1'), h: ['ster', 180, 178, { z: 1.2, l: 'hopen' }] }]
      ])
  },
  ...geen({ 'vb-am': 'Gewone vorm zonder spellingverandering.', 'zo-doe-je-het': 'De stappen zijn klein; de spelling staat bij making en running.' }),
  vervolg: [{ naar: 'simple-of-continuous.html?tab=uitleg', tekst: 'Present simple of continuous?', waarom: 'Daar leer je kiezen tussen een gewoonte en iets dat nu bezig is.' }]
}
