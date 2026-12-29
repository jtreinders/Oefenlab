/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('fr');

export default {
  wat: {
    snap: P(`Zie het werkwoord als het beleg op een broodje. ${e('Ne')} is de onderkant en ${e('pas')} is de bovenkant. Samen zitten ze eromheen: ${e('je ne danse pas')}.`, 'In het Nederlands heb je maar één woord nodig: niet. In het Frans zijn het er twee. Vergeet je er één, dan is het broodje niet af.')
      + anim('fr-on-broodje', 'Ne en pas gaan als een broodje om danse heen.', [
        ['Je danse. Ik dans.', { ...Z(45, 'je danse*2'), p: ['pop', 180, 182, { arm: 1, z: 1.2 }], n: ['geluid', 215, 170] }],
        ['Ne komt ervoor.', { ...Z(45, 'je ne*3 danse*2'), p: ['pop', 180, 182, { arm: 1, z: 1.2 }] }],
        ['Pas komt erachter: je ne danse pas.', { ...Z(45, 'je ne*3 danse*2 pas*3'), p: ['pop', 180, 182, { z: 1.2 }], k: ['kruis', 225, 150] }]
      ]),
    voorkennis: [{ naar: 'woordvolgorde.html?tab=uitleg', tekst: 'Woordvolgorde', waarom: 'Daar leer je waar het werkwoord staat. Daar komt ne … pas omheen.' }]
  },
  ...geen({ 'vb-ne': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-ne-2': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-ne-3': 'Ook in een vraag blijft de plaats gelijk; dat staat er al.', 'vb-ne-4': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.' }),
  'zo-doe-je-het': {
    snap: P(`Het Nederlands kent <i>niet</i> en <i>geen</i>. Voor <i>geen</i> verandert er nog iets: ${e('un, une')} en ${e('des')} worden ${e('de')}. ${e("J'ai une voiture")} wordt ${e("je n'ai pas de voiture")}.`, `Logisch: bij nul auto's hoef je niet meer te zeggen of het er één of meer zijn.`)
      + anim('fr-on-auto', 'De auto verdwijnt en une wordt de.', [
        ["J'ai une voiture: ik heb een auto.", { ...Z(45, "je:j'ai une*3 voiture"), p: ['pop', 100, 182], a: ['auto', 220, 182, { z: 1.5 }] }],
        ['De auto rijdt weg. Hoeveel zijn het er nu?', { ...Z(45, "je n'ai pas une:…*g voiture"), p: ['pop', 100, 182], a: ['auto', 325, 182, { z: 1.2 }] }],
        ["Nul. Dan wordt une de: je n'ai pas de voiture.", { ...Z(45, "je n'ai pas une:de*2 voiture"), p: ['pop', 100, 182], b: ['kader', 220, 160, { b: 76, h: 44, streep: 1 }] }]
      ])
  },
  vervolg: [
    { naar: 'vragen.html?tab=uitleg', tekst: 'Vragen stellen: est-ce que', waarom: 'Na nee zeggen leer je daar vragen stellen.' }
  ]
}
