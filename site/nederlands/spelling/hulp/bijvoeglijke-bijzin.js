/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen } from '../../../gedeeld/taalbeeld.js';

export default {
  wat: { voorkennis: [{ naar: 'betrekkelijk-voornaamwoord.html?tab=uitleg', tekst: 'Betrekkelijk voornaamwoord', waarom: 'Daar leer je het woord waarmee deze bijzin begint.' }],
    snap: P('Je kunt hetzelfde kort of lang zeggen. Kort: <i>een kapotte lamp</i>. Lang: <i>een lamp die kapot is</i>. Beide zeggen iets over de lamp.', 'In de lange vorm zit een werkwoord: <b>is</b>. Dat is de persoonsvorm. Daarom heet het een bijz<b>in</b>. Zonder persoonsvorm is het gewoon een bijvoeglijke bepaling.')
      + anim('nl-bz-lamp', 'Kapotte staat voor lamp. Die kapot is staat erachter en heeft een werkwoord.', [
        ['Kort: een kapotte lamp. Geen werkwoord.', { ...Z(45, 'een kapotte*2 lamp*3'), a: ['lamp', 180, 182, { z: 1.7, k: 5 }] }],
        ['Kapotte gaat naar achteren en wordt langer.', { ...Z(45, 'een lamp*3 …*g kapotte:kapot*2'), a: ['lamp', 180, 182, { z: 1.7, k: 5 }] }],
        ['Lang: een lamp die kapot is. Met een persoonsvorm.', { ...Z(45, 'een lamp*3 …:die*2 kapotte:kapot*2 is*4'), a: ['lamp', 180, 182, { z: 1.7, k: 5 }], p: ['pijl', 270, 100, { dx: 0, dy: -30 }] }]
      ])
  },
  ...geen({ 'vb-die': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-bronzen': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'zo-doe-je-het': 'De stappen zijn klein; het weglaten kun je bij elke zin zelf proberen.' }),
  vervolg: [{ naar: 'zinsdeelzinnen.html?tab=uitleg', tekst: 'Zinsdeelzinnen', waarom: 'Daar leer je bijzinnen die een heel zinsdeel zijn.' }]
}
