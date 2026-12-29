/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen } from '../../../gedeeld/taalbeeld.js';

export default {
  wat: { voorkennis: [{ naar: '../grammaticalab/voornaamwoord.html?tab=uitleg', tekst: 'Voornaamwoord', waarom: 'Daar leer je wat een voornaamwoord is.' }],
    snap: P('Zie het woord als een pijl die <b>terugwijst</b>. <i>De kat die op het bed slaapt, is van mij.</i> Welke kat? De kat op het bed. <i>Die</i> wijst terug naar <i>de kat</i>.', 'Is er niets om naar terug te wijzen? <i>Ik denk dat het lukt.</i> Dan is <i>dat</i> geen pijl, maar lijm tussen twee zinnen: een voegwoord.')
      + anim('nl-bv-pijl', 'Die wijst met een pijl terug naar de kat.', [
        ['De kat … Welke kat?', { ...Z(75, 'de_kat*3 …*g'), a: ['kat', 90, 182, { z: 1.1 }], b: ['bed', 250, 182, { z: 1.4 }], c: ['kat', 250, 165, { z: 1.1 }] }],
        ['De kat die op bed slaapt.', { ...Z(75, 'de_kat*3 …:die*2 op_bed_slaapt'), a: ['kat', 90, 182, { z: 1.1 }], b: ['bed', 250, 182, { z: 1.4 }], c: ['kat', 250, 165, { z: 1.1 }], k: ['kring', 250, 145, { b: 80, h: 60 }] }],
        ['Die wijst terug naar de kat.', { ...Z(75, 'de_kat*3 …:die*2 op_bed_slaapt'), p: ['pijl', 170, 40, { dx: -60, dy: 0 }], b: ['bed', 250, 182, { z: 1.4 }], c: ['kat', 250, 165, { z: 1.1 }] }]
      ])
  },
  ...geen({ 'vb-die': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-dat': 'Het kiezen tussen die en dat staat bij Zo doe je het.', 'vb-dat-2': 'Het voegwoord dat komt aan bod in de hulp bovenaan.', 'vb-waarmee': 'Ook waarmee wijst terug, net als die; de hulp staat bovenaan.' }),
  'zo-doe-je-het': {
    snap: P('Twijfel je tussen <i>die</i> en <i>dat</i>? Kijk naar het lidwoord van het woord ervoor. De laatste letters lijken op elkaar: <b>het</b> hoort bij <b>dat</b> (allebei een t). <b>De</b> hoort bij <b>die</b>.', '<b>Het</b> hondje <b>dat</b> blaft. <b>De</b> hond <b>die</b> blaft. Meervoud heeft altijd <i>de</i>, dus ook altijd <i>die</i>.')
      + anim('nl-bv-dedat', 'De hoort bij die, het hoort bij dat.', [
        ['De hond: dus die.', { ...Z(45, 'l:de*3 w:hond v:die*3 blaft'), a: ['hond', 180, 182, { z: 1.7 }], g: ['geluid', 240, 172] }],
        ['Hij wordt een hondje: het hondje.', { ...Z(45, 'l:het*2 w:hondje v:…*g blaft'), a: ['hond', 180, 182, { z: .8 }] }],
        ['Het hoort bij dat, allebei met een t.', { ...Z(45, 'l:het*2 w:hondje v:dat*2 blaft'), a: ['hond', 180, 182, { z: .8 }], g: ['geluid', 215, 178, { z: .7 }] }]
      ])
  },
  vervolg: [{ naar: 'bijvoeglijke-bijzin.html?tab=uitleg', tekst: 'Bijvoeglijke bijzin', waarom: 'Daar zie je de hele bijzin die ermee begint.' }]
}
