/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('fr');

export default {
  wat: {
    snap: P(`Denk aan een spiegel. Je wast iets: ${e('je lave le chien')}. De hond wordt schoon. Wijst de actie terug naar jezelf? Dan zet je er een spiegelwoordje bij: ${e('je me lave')}.`, `Elke persoon heeft een eigen spiegelwoordje: ${e('je me, tu te, il se')}.`)
      + anim('fr-we-spiegel', 'Eerst wast iemand de hond, daarna zichzelf.', [
        ['Je lave le chien. Ik was de hond.', { ...Z(45, 'je lave*3 le_chien'), p: ['pop', 110, 182, { wijst: 1 }], h: ['hond', 230, 182, { z: 1.2 }], q: ['pijl', 135, 150, { dx: 60, dy: 0 }] }],
        ['De hond gaat weg. Ik was mezelf.', { ...Z(45, 'je …*g lave*3'), p: ['pop', 180, 182, { z: 1.2 }], h: ['hond', 335, 182, { z: .7 }] }],
        ['De actie komt terug bij mij: je me lave.', { ...Z(45, 'je …:me*2 lave*3'), p: ['pop', 180, 182, { z: 1.2 }], r: ['regen', 180, 125], q: ['pijl', 240, 150, { dx: -38, dy: 0 }] }]
      ]),
    voorkennis: [{ naar: 'werkwoorden-er.html?tab=uitleg', tekst: 'Werkwoorden op -er', waarom: 'Laver en appeler eindigen op -er. Daar leer je de uitgangen.' }]
  },
  'vb-nous': {
    snap: P(`Twee keer ${e('nous')} lijkt een tikfout, maar het klopt. De eerste ${e('nous')} is <b>wij</b>: het onderwerp. De tweede is <b>ons</b>: het spiegelwoordje.`, `${e('Nous nous reposons')}: wij rusten uit. Bij ${e('vous')} gaat het net zo: ${e('vous vous préparez')}.`)
      + anim('fr-we-nous', 'De eerste nous is wij, de tweede nous is ons.', [
        ['Wij: het onderwerp.', { ...Z(45, 'n1:nous*3^wij …*g reposons'), a: ['pop', 120, 182], b: ['pop', 155, 182, { k: 4 }], z: ['bed', 260, 182, { z: 1.2 }] }],
        ['Welk spiegelwoordje hoort bij wij? Ons.', { ...Z(45, 'n1:nous*3^wij …:ons*2 reposons'), a: ['pop', 120, 182], b: ['pop', 155, 182, { k: 4 }], z: ['bed', 260, 182, { z: 1.2 }] }],
        ['Ons is ook nous: nous nous reposons.', { ...Z(45, 'n1:nous*3^wij …:nous*2^ons reposons'), a: ['pop', 175, 182], b: ['pop', 210, 182, { k: 4 }], z: ['bed', 260, 182, { z: 1.2 }] }]
      ])
  },
  ...geen({ 'vb-me': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-s-habille': 'De e valt weg voor een klinker; dat staat er al.', 'zo-doe-je-het': 'Korte stappen; de lastige punten staan bij de uitleg en bij nous.' }),
  vervolg: [{ naar: 'wederkerend-verleden.html?tab=uitleg', tekst: 'Wederkerend: verleden tijd', waarom: 'Daar vertel je wat je vanochtend hebt gedaan.' }]
}
