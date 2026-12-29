/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, tijdlijn, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('en');

export default {
  wat: {
    snap: P(`Denk aan voetstappen in de sneeuw. Iemand liep er eerder, en <b>nu</b> zie je het resultaat nog.`, `Zo werkt de present perfect. ${e('She has cleaned the kitchen.')} Wanneer? Dat zeg je niet. Het gaat erom dat de keuken nu schoon is.`)
      + anim('en-pp-sneeuw', 'Iemand maakte een sneeuwpop. Nu staat hij er nog.', [
        ['Eerder: iemand maakt een sneeuwpop.', { ...tijdlijn(150, 240, { zonderLater: 1 }), p: ['pop', 90, 140, { wijst: 1 }], s: ['sneeuw', 130, 140] }],
        ['De maker is weg. Wanneer het was, weet je niet.', { ...tijdlijn(150, 240, { zonderLater: 1 }), s: ['sneeuw', 130, 140], v: ['vraag', 90, 135] }],
        ['Maar nu staat hij er nog. Dat telt.', { ...tijdlijn(150, 240, { zonderLater: 1 }), s: ['sneeuw', 240, 140, { z: 1.2 }] }],
        ['He has made a snowman.', { ...tijdlijn(150, 240, { zonderLater: 1 }), s: ['sneeuw', 240, 140, { z: 1.2 }], ...Z(40, 'he has*1 made*2 a_snowman') }]
      ]),
    voorkennis: [{ naar: 'past-simple-regelmatig.html?tab=uitleg', tekst: 'Past simple: regelmatig (-ed)', waarom: 'Bij regelmatige werkwoorden is het voltooid deelwoord hetzelfde als de vorm met -ed.' }]
  },
  'vb-have': {
    snap: P(`In het Nederlands mag je zeggen: <i>ik heb gisteren gekookt</i>. In het Engels niet. Staat er een moment bij dat voorbij is, dan gaat de deur naar nu dicht.`, `Dus ${e('I have cooked')} zonder moment, en ${e('I cooked last night')} met een moment.`)
      + anim('en-pp-deur', 'Met last night gaat de deur naar nu dicht en verdwijnt have.', [
        ['I have cooked: de deur naar nu staat open. Het eten is klaar.', { ...Z(40, 'I have*1 cooked'), d: ['deur', 180, 180, { z: 1.6, open: 1 }], p: ['pop', 100, 180], k: ['pizza', 280, 180] }],
        ['Zeg je er last night bij? Dat moment is voorbij.', { ...Z(40, 'I have*1 cooked last_night*2'), d: ['deur', 180, 180, { z: 1.6, open: 1 }], p: ['pop', 100, 180], m: ['maan', 40, 130] }],
        ['De deur gaat dicht en have verdwijnt: I cooked last night.', { ...Z(40, 'I cooked last_night*2'), d: ['deur', 180, 180, { z: 1.6 }], p: ['pop', 100, 180], m: ['maan', 40, 130] }]
      ])
  },
  ...geen({ 'vb-has': 'De keuze tussen have en has staat bij have got; seen is een vorm om te onthouden.', 'vb-have-2': 'De vraagvorm is dezelfde als bij have got.' }),
  'zo-doe-je-het': {
    snap: P(`Je kiest in twee stappen, net als bij een trein: eerst de locomotief, dan de wagon.`, `De locomotief is ${e('have')} of ${e('has')}. Die past bij het onderwerp. De wagon is het voltooid deelwoord en verandert niet: ${e('I have painted')}, ${e('she has painted')}.`)
      + anim('en-pp-trein', 'Have en has wisselen, painted blijft gelijk.', [
        ['I + have + painted.', { ...Z(45, 'o:I have*1 painted*3'), t: ['trein', 110, 178, { z: 1.3 }], p: ['potlood', 250, 175, { z: 1.4 }] }],
        ['Ander onderwerp: she. Alleen have wordt has.', { ...Z(45, 'o:she have:has*2 painted*3'), t: ['trein', 180, 178, { z: 1.3 }], p: ['potlood', 280, 175, { z: 1.4 }] }],
        ['Painted is hetzelfde gebleven.', { ...Z(45, 'o:they have:have*1 painted*3'), t: ['trein', 250, 178, { z: 1.3 }], p: ['potlood', 100, 175, { z: 1.4 }] }]
      ]),
    voorkennis: [{ naar: 'have-got.html?tab=uitleg', tekst: 'have got / has got', waarom: 'Daar oefen je alleen de keuze tussen have en has.' }]
  },
  vervolg: [
    { naar: 'woordvolgorde.html?tab=uitleg', tekst: 'Woordvolgorde', waarom: 'Daar oefen je waar elk stukje van de zin hoort.' }
  ]
}
