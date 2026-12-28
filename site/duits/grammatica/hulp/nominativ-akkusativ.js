/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('de');

export default {
  wat: {
    snap: P(`Denk aan toneel. Een woord kan een andere rol spelen. Speelt ${e('der Ball')} de hoofdrol, dan doet hij iets: ${e('Der Ball rollt.')} Wordt er iets met hem gedaan, dan trekt hij een ander jasje aan: ${e('Ich werfe den Ball.')}`, 'De mannelijke woorden zijn de enige die zich omkleden.')
      + anim('de-na-rol', 'Der Ball rolt zelf. Gooit iemand hem, dan wordt het den Ball.', [
        ['De bal doet iets: hij rolt. Der Ball.', { ...Z(45, 'der*3 Ball rollt'), b: ['bal', 60, 180, { z: 1.4 }], v: ['lijn', 14, 182, { dx: 332, dy: 0 }] }],
        ['Hij rolt door. Nog steeds de hoofdrol: Nominativ.', { ...Z(45, 'der*3 Ball rollt'), b: ['bal', 280, 180, { z: 1.4, rot: 360 }], v: ['lijn', 14, 182, { dx: 332, dy: 0 }] }],
        ['Nu gooit iemand de bal. De bal doet zelf niets.', { ...Z(45, 'ich werfe der:…*g Ball'), p: ['pop', 100, 182, { wijst: 1 }], b: ['bal', 140, 150, { z: 1.4, rot: 360 }], v: ['lijn', 14, 182, { dx: 332, dy: 0 }] }],
        ['Der wordt den: ich werfe den Ball. Akkusativ.', { ...Z(45, 'ich werfe der:den*2 Ball'), p: ['pop', 100, 182, { wijst: 1 }], b: ['bal', 260, 120, { z: 1.4, rot: 500 }], v: ['lijn', 14, 182, { dx: 332, dy: 0 }] }]
      ])
  },
  'vb-den': {
    snap: P(`Zo vind je het lijdend voorwerp: vraag <i>wie of wat</i> + werkwoord + onderwerp. ${e('Ich schäle den Apfel.')} Wat schil ik? De appel.`, `${e('Apfel')} is mannelijk en is hier het lijdend voorwerp. Dus ${e('den')}.`)
      + anim('de-na-vraag', 'De vraag wat schil ik wijst de appel aan. Daardoor wordt der den.', [
        ['Ich schäle … Apfel. Wie doet het? Ich.', { ...Z(45, 'ich*3^onderwerp schäle …*g Apfel'), p: ['pop', 130, 182, { wijst: 1 }], a: ['appel', 175, 165] }],
        ['Wat schil ik? De appel. Dat is het lijdend voorwerp.', { ...Z(45, 'ich*3^onderwerp schäle …*g Apfel*2^lijdend_voorwerp'), p: ['pop', 130, 182, { wijst: 1 }], a: ['appel', 175, 165], k: ['kring', 175, 148, { b: 54, h: 54 }] }],
        ['Apfel is mannelijk. Dus den Apfel.', { ...Z(45, 'ich*3^onderwerp schäle …:den*2 Apfel*2^lijdend_voorwerp'), p: ['pop', 130, 182, { wijst: 1 }], a: ['appel', 175, 165] }]
      ])
  },
  ...geen({ 'vb-der': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-die': 'Alleen mannelijke woorden veranderen; dat staat bij de uitleg.' }),
  'zo-doe-je-het': {
    snap: P(`Na ${e('sein')} is er geen lijdend voorwerp. ${e('Das ist der Bus.')} Je doet niets met de bus. Je zegt alleen wat het is. Zie ${e('ist')} als een =-teken: links en rechts zijn gelijk, dus allebei Nominativ.`, `${e('Ich sehe den Bus')}: nu doe je wel iets, je ziet hem.`)
      + anim('de-na-is', 'Ist werkt als een isgelijkteken. Bij sehen kijkt iemand naar de bus.', [
        ['Das ist der Bus.', { ...Z(45, 'das ist*1 der*3 Bus'), b: ['bus', 180, 180, { z: 1.5 }] }],
        ['Ist werkt als een =. Er gebeurt niets met de bus.', { ...Z(45, 'das ist:=*1 der*3 Bus'), b: ['bus', 180, 180, { z: 1.5 }] }],
        ['Nu kijkt iemand naar de bus: ich sehe den Bus.', { ...Z(45, 'das:ich ist:sehe der:den*2 Bus'), b: ['bus', 250, 180, { z: 1.5 }], p: ['pop', 80, 182, { wijst: 1 }] }]
      ]),
    voorkennis: [{ naar: 'lidwoorden.html?tab=uitleg', tekst: 'Lidwoorden', waarom: 'Je moet eerst weten of een woord mannelijk is.' }]
  },
  vervolg: [{ naar: 'dativ.html?tab=uitleg', tekst: 'Dativ', waarom: 'Dat is de naamval voor aan wie of voor wie.' }]
}
