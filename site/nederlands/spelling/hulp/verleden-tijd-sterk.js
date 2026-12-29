/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen } from '../../../gedeeld/taalbeeld.js';

export default {
  'vb-werd': { voorkennis: [{ naar: 'sterk-zwak.html?tab=uitleg', tekst: 'Sterk of zwak?', waarom: 'Daar leer je het verschil tussen sterk en zwak.' }],
    snap: P('Je hoort <i>vont</i>. Schrijf je dan <i>vont</i>, <i>vond</i> of <i>vondt</i>? Maak er <b>wij</b> van: <i>wij von<b>d</b>en</i>. Nu hoor je de d.', 'Die ene d schrijf je ook bij <i>ik</i> en <i>hij</i>: <i>vond</i>. Er komt in de verleden tijd <b>nooit</b> nog een t achter. <i>Hij vondt</i> bestaat niet.')
      + anim('nl-vs-vond', 'Hij vond: het meervoud vonden laat de d horen.', [
        ['Hij von… de sleutel. D, t of dt?', { ...Z(45, 'hij von*3 +d:…*g'), p: ['pop', 110, 182], s: ['sleutel', 230, 178, { z: 1.3 }] }],
        ['Maak er wij van: wij vonden. Je hoort een d.', { ...Z(45, 'hij:wij von*3 +d*2 +en'), p: ['pop', 110, 182], q: ['pop', 145, 182, { k: 4 }], s: ['sleutel', 230, 178, { z: 1.3 }], g: ['geluid', 180, 170] }],
        ['Dus: hij vond. Alleen een d, nooit een t erbij.', { ...Z(45, 'hij von*3 +d*2'), p: ['pop', 150, 182, { arm: 1 }], s: ['sleutel', 190, 150, { z: 1.3 }], k: ['vink', 290, 150] }]
      ])
  },
  ...geen({ wat: 'Het verschil tussen sterk en zwak heeft hulp bij het onderdeel Sterk of zwak.', 'vb-keek': 'Zelfde vorm als je hem hoort, zo kort mogelijk.', 'vb-keken': 'De regel voor enkele letters staat met hulp bij Meervouden.', 'vb-schrok': 'Zo kort mogelijk; dat staat er al.', 'vb-schrokken': 'De regel voor dubbele letters staat met hulp bij Meervouden.', boom: 'De beslisboom is zelf al hulp in kleine stappen.' }),
  'zo-doe-je-het': {
    snap: P('Bij zwakke werkwoorden plak je er iets achter: <i>kookte</i>. Doe dat hier <b>niet</b>. De klank is al veranderd, en dat is genoeg: <i>ik slie<b>p</b></i>, niet <i>sliepte</i>.', 'Enkelvoud? Klaar. Meervoud? Alleen <i>-en</i> erachter: <i>wij sliepen</i>.')
      + anim('nl-vs-sliep', 'Slaap wordt sliep. Bij wij komt er alleen en achter.', [
        ['Nu: ik slaap.', { ...Z(45, 'ik sl +kl:aa*3 +p'), b: ['bed', 180, 182, { z: 1.8 }] }],
        ['Toen: ik sliep. De klank verandert. Klaar.', { ...Z(45, 'ik sl +kl:ie*2 +p'), b: ['bed', 180, 182, { z: 1.8 }], m: ['maan', 300, 120] }],
        ['Met meer mensen: wij sliepen. Alleen -en erbij.', { ...Z(45, 'ik:wij sl +kl:ie*2 +p +en*4'), b: ['bed', 110, 182, { z: 1.8 }], c: ['bed', 250, 182, { z: 1.8 }], m: ['maan', 320, 110] }]
      ])
  },
  vervolg: [{ naar: 'voltooid-deelwoord.html?tab=uitleg', tekst: 'Voltooid deelwoord', waarom: 'Daar maak je de vorm na heb of ben.' }]
}
