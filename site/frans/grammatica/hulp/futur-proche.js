/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('fr');

export default {
  wat: {
    snap: P(`Zie de zin als een trein. De locomotief is ${e('aller')}. Die past zich aan het onderwerp aan: ${e('vais, vas, va')}. De wagon erachter is het hele werkwoord. Die wordt alleen meegetrokken en verandert niet.`, `${e('Je vais dormir. Tu vas dormir.')} Alleen de locomotief verandert.`)
      + anim('fr-fp-bed', 'Iemand gaat slapen. Alleen vais verandert, dormir blijft gelijk.', [
        ['Je vais dormir. Ik ga slapen. Het is nog niet zover.', { ...Z(45, 'je vais*2 dormir*3'), p: ['pop', 70, 182], b: ['bed', 270, 182, { z: 1.4 }] }],
        ['Een ander onderwerp: tu vas dormir.', { ...Z(45, 'je:tu vais:vas*2 dormir*3'), p: ['pop', 140, 182, { k: 4 }], b: ['bed', 270, 182, { z: 1.4 }] }],
        ['Il va dormir. Dormir bleef steeds hetzelfde.', { ...Z(45, 'je:il vais:va*2 dormir*3'), p: ['pop', 210, 182, { k: 2 }], b: ['bed', 270, 182, { z: 1.4 }] }]
      ]),
    voorkennis: [{ naar: 'aller-faire.html?tab=uitleg', tekst: 'aller en faire', waarom: 'Je hebt vais, vas en va nodig. Die oefen je daar.' }]
  },
  ...geen({ 'vb-vais': 'De vergelijking tussen gaan naar en gaan doen staat al onder het voorbeeld.', 'vb-allons': 'De vorm komt rechtstreeks uit de tabel.', 'vb-vont': 'De vorm komt rechtstreeks uit de tabel.' }),
  'zo-doe-je-het': {
    snap: P(`Bij een ontkenning zet je ${e('ne')} en ${e('pas')} als twee boekensteunen om <b>één</b> woord: de vorm van ${e('aller')}. Het hele werkwoord staat er los achter.`, `Dus ${e('je ne vais pas dormir')} en niet ${e('je ne vais dormir pas')}.`)
      + anim('fr-fp-ne', 'Ne en pas gaan om vais heen, niet om dormir.', [
        ['Je vais dormir.', { ...Z(45, 'je vais*2 dormir*3'), p: ['pop', 130, 182], b: ['bed', 230, 182, { z: 1.4 }] }],
        ['Ne en pas zoeken het vervoegde werkwoord: vais.', { ...Z(45, 'je …*g vais*2 …2:…*g dormir*3'), p: ['pop', 130, 182], b: ['bed', 230, 182, { z: 1.4 }] }],
        ['Je ne vais pas dormir. Dormir staat erbuiten.', { ...Z(45, 'je …:ne*1 vais*2 …2:pas*1 dormir*3'), p: ['pop', 70, 182, { arm: 1 }], b: ['bed', 230, 182, { z: 1.4 }], k: ['kruis', 230, 125] }]
      ])
  },
  vervolg: [{ naar: 'futur-simple.html?tab=uitleg', tekst: 'Futur simple', waarom: 'De andere manier om over de toekomst te praten.' }]
}
