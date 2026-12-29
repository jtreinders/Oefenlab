/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen } from '../../../gedeeld/taalbeeld.js';

export default {
  wat: { voorkennis: [{ naar: '../taal-herkennen/index.html', tekst: 'Taal herkennen', waarom: 'Daar leer je het verschil tussen letterlijk en figuurlijk.' }],
    snap: P('Bij beeldspraak zijn er twee dingen: het <b>echte ding</b> en het <b>plaatje</b> dat erop lijkt. Kijk welke van de twee je in de zin ziet.', '<i>Sam is zo stil als een muis.</i> Sam en de muis staan er allebei: vergelijking. <i>Daar komt onze muis binnen.</i> Alleen de muis staat er. Dat het om Sam gaat, moet je raden: metafoor.')
      + anim('nl-bs-muis', 'Bij een vergelijking zie je Sam en de muis. Bij een metafoor zie je alleen de muis.', [
        ['Sam is heel stil. Dat is het echte ding.', { ...Z(40, 'Sam*3 is stil'), a: ['pop', 110, 182, { z: 1.2 }] }],
        ['Sam en het plaatje staan er allebei: vergelijking.', { ...Z(40, 'Sam*3 is stil als een_muis*2'), a: ['pop', 110, 182, { z: 1.2 }], b: ['muis', 250, 180, { z: 1.5 }] }],
        ['Alleen het plaatje blijft over: metafoor.', { ...Z(40, 'daar_komt onze:onze_muis*2'), b: ['muis', 180, 180, { z: 1.5 }], k: ['kader', 90, 158, { b: 50, h: 54, streep: 1 }], v: ['vraag', 90, 175] }]
      ])
  },
  'vb-huilt': {
    snap: P('In het woord <i>personificatie</i> zit <b>persoon</b>. Een ding doet alsof het een persoon is. <i>De boom zwaait naar me.</i> Een boom heeft geen hand. Alleen mensen zwaaien.', 'Vraag dus: kan dit ding dat echt? Nee? En een mens wel? Dan is het een personificatie.')
      + anim('nl-bs-zwaai', 'Een mens zwaait. Een boom in de wind lijkt ook te zwaaien.', [
        ['Een mens zwaait.', { ...Z(40, 'Ali*3 zwaait'), p: ['pop', 100, 182, { z: 1.4, arm: 1 }] }],
        ['De wind beweegt een boom heen en weer.', { ...Z(40, 'de_boom*4 …*g'), p: ['pop', 100, 182, { z: 1.4 }], b: ['boom', 250, 182, { z: 1.6, rot: 14 }] }],
        ['Het lijkt of hij zwaait, net als een mens: personificatie.', { ...Z(40, 'de_boom*4 …:zwaait'), p: ['pop', 100, 182, { z: 1.4, arm: 1 }], b: ['boom', 250, 182, { z: 1.6, rot: -14 }] }]
      ])
  },
  ...geen({ 'vb-beer': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-schip': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'zo-doe-je-het': 'De stappen zijn vragen die je één voor één beantwoordt; in beeld staan ze bij de uitleg.' }),
  vervolg: [{ naar: 'stijlfiguren.html?tab=uitleg', tekst: 'Stijlfiguren', waarom: 'Daar leer je andere manieren om taal sterker te maken.' }]
}
