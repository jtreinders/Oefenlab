/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, tijdlijn } from '../../../gedeeld/taalbeeld.js';

export default {
  wat: { voorkennis: [{ naar: 'pv-tegenwoordige-tijd.html?tab=uitleg', tekst: 'Persoonsvorm: tegenwoordige tijd', waarom: 'Daar oefen je eerst de tegenwoordige tijd.' }],
    snap: P('Een <b>sterk</b> werkwoord is sterk genoeg om zelf te veranderen: <i>zwemmen, zwom</i>. Het heeft geen hulp nodig.', 'Een <b>zwak</b> werkwoord kan dat niet. Het blijft hetzelfde en heeft een steuntje nodig: <b>-de</b> of <b>-te</b>. <i>Koken, kook<b>te</b>. Bouwen, bouw<b>de</b>.</i>')
      + anim('nl-sz2-vis', 'Zwemmen verandert zelf in zwom. Bouwen krijgt een steuntje: bouwde.', [
        ['Nu: zwemmen en bouwen.', { ...Z(45, 'zw +e:e*2 +m bouw*3'), a: ['vis', 110, 175, { z: 1.3 }], b: ['huis', 250, 182, { z: 1.3 }] }],
        ['Gisteren: zwom. De klank verandert zelf. Sterk!', { ...Z(45, 'zw +e:o*2 +m bouw*3'), a: ['vis', 60, 175, { z: 1.3 }], b: ['huis', 250, 182, { z: 1.3 }] }],
        ['Bouwde: de klank blijft, er komt -de bij. Zwak.', { ...Z(45, 'zw +e:o*2 +m bouw*3 +de*4'), a: ['vis', 60, 175, { z: 1.3 }], b: ['huis', 225, 182, { z: 1.3 }], c: ['huis', 295, 182, { z: 1.3 }] }]
      ])
  },
  ...geen({ 'vb-liep': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-speelde': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-dronk': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-werkten': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-schreef': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', boom: 'De beslisboom is zelf al hulp in kleine stappen.' }),
  'zo-doe-je-het': {
    meer: P('Waarom zijn er twee soorten? De sterke werkwoorden zijn heel oud. Het zijn vaak dingen die mensen altijd al deden: <i>eten, slapen, lopen, zingen</i>.', 'Komt er een nieuw woord bij, dan is het zwak: <i>googelen, googelde</i>. Soms wordt een sterk woord zwak. Vroeger zei men <i>hij loech</i>. Nu is het <i>hij lachte</i>.')
      + anim('nl-sz2-oud', 'Oude werkwoorden zijn vaak sterk, nieuwe zijn zwak.', [
        ['Lang geleden al: eten, slapen, zingen. Sterk.', { ...Z(40, 'at*2 sliep*2 zong*2'), ...tijdlijn(160, 290), a: ['appel', 60, 148], b: ['bed', 130, 148] }],
        ['Lachen was ook sterk: hij loech.', { ...Z(40, 'hij loech*2'), ...tijdlijn(160, 290), p: ['pop', 130, 148] }],
        ['Nu: hij lachte. En nieuwe woorden zijn altijd zwak.', { ...Z(40, 'hij loech:lachte*4 googelde*4'), ...tijdlijn(160, 290), p: ['pop', 255, 148], t: ['telefoon', 300, 148] }]
      ])
  },
  vervolg: [{ naar: 'verleden-tijd-sterk.html?tab=uitleg', tekst: 'Verleden tijd: sterke werkwoorden', waarom: 'Daar oefen je de vormen met een nieuwe klank.' }, { naar: 'verleden-tijd-zwak.html?tab=uitleg', tekst: 'Verleden tijd: zwakke werkwoorden', waarom: 'Daar kies je tussen -de en -te.' }]
}
