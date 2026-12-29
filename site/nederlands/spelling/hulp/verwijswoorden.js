/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, vloer } from '../../../gedeeld/taalbeeld.js';

export default {
  wat: { voorkennis: [{ naar: 'de-het.html?tab=uitleg', tekst: 'De- en het-woorden', waarom: 'Daar leer je of een woord een de-woord of een het-woord is.' }],
    snap: P('Een verwijswoord is een pijl naar iets wat al genoemd is. De pijl moet bij het lidwoord passen. <b>De</b> hoort bij <b>die</b> en <b>deze</b>. <b>Het</b> hoort bij <b>dat</b> en <b>dit</b>.', 'Kijk naar de laatste letter: he<b>t</b>, da<b>t</b>, di<b>t</b>. Alle drie met een t. <i>De gitaar? Die is van mij. Het mes? Dat is scherp.</i>')
      + anim('nl-vw2-pijl', 'De gitaar: die. Het mes: dat.', [
        ['De gitaar. Welk verwijswoord past erbij?', { ...Z(45, 'l:de*3 gitaar v:…*g'), a: ['gitaar', 180, 182, { z: 1.6 }] }],
        ['De hoort bij die.', { ...Z(45, 'l:de*3 gitaar v:die*3'), a: ['gitaar', 180, 182, { z: 1.6 }], p: ['pijl', 225, 85, { dx: -80, dy: 0 }] }],
        ['Het mes: het hoort bij dat, allebei met een t.', { ...Z(45, 'l:het*2 gitaar:mes v:dat*2'), a: ['mes', 180, 175, { z: 1.8 }], p: ['pijl', 215, 85, { dx: -70, dy: 0 }] }]
      ])
  },
  'vb-dat-2': {
    snap: P('Soms wijst de pijl niet naar één woord, maar naar <b>alles wat er gebeurt</b>. <i>De boot zinkt. Dat is erg.</i> Wat is erg? Niet de boot, maar dat hij zinkt.', 'Een gebeurtenis heeft geen lidwoord. Dan kies je altijd <b>dat</b> of <b>dit</b>. Zeg je <i>Die is oud</i>? Dan bedoel je de boot zelf.')
      + anim('nl-vw2-boot', 'Dat wijst naar de hele gebeurtenis, die wijst naar de boot.', [
        ['De boot zinkt.', { ...Z(45, 'de_boot*3 zinkt'), a: ['boot', 180, 185, { rot: 20, z: 1.5 }], ...vloer(180) }],
        ['Dat is erg. Dat = het hele gebeuren.', { ...Z(45, 'de_boot*3 zinkt x:dat*2 is_erg'), a: ['boot', 180, 185, { rot: 20, z: 1.5 }], ...vloer(180), k: ['kader', 180, 148, { b: 330, h: 90 }] }],
        ['Die is oud. Die = alleen de boot.', { ...Z(45, 'de_boot*3 zinkt x:die*3 is_oud'), a: ['boot', 180, 185, { rot: 20, z: 1.5 }], ...vloer(180), k: ['kring', 180, 155, { b: 90, h: 80 }] }]
      ])
  },
  ...geen({ 'vb-die': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-dat': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-die-2': 'Meervoud heeft altijd de, dus altijd die.', 'vb-dit': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'zo-doe-je-het': 'De stappen zijn klein; in beeld staan ze bij de uitleg.' }),
  vervolg: [{ naar: 'betrekkelijk-voornaamwoord.html?tab=uitleg', tekst: 'Betrekkelijk voornaamwoord', waarom: 'Daar gebruik je die en dat in een bijzin.' }]
}
