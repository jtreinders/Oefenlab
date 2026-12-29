/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('fr');

export default {
  wat: {
    snap: P(`Waarom is een bed mannelijk en een lamp vrouwelijk? Daar is geen reden voor. Het heeft niets met jongens of meisjes te maken. Zie het als een jasje dat bij het woord hoort: ${e('le lit, la lampe')}.`, `Leer het jasje meteen mee. Dus niet <i>lampe</i>, maar <i>la lampe</i>.`)
      + anim('fr-li-jasje', 'Elk woord krijgt een eigen jasje: le of la.', [
        ['Lit en lampe. Aan het ding zie je niets.', { ...Z(45, 'le:…*g lit', { x: 100 }), ...Z(45, 'la:…*g lampe', { x: 260 }), a: ['bed', 100, 180, { z: 1.3 }], b: ['lamp', 260, 180, { z: 1.4 }] }],
        ['Lit draagt le. Lampe draagt la.', { ...Z(45, 'le*3 lit*3', { x: 100 }), ...Z(45, 'la*6 lampe*6', { x: 260 }), a: ['bed', 100, 180, { z: 1.3 }], b: ['lamp', 260, 180, { z: 1.4 }] }],
        ['Dat blijft zo. Een bed: un lit. Een lamp: une lampe.', { ...Z(45, 'le:un*3 lit*3', { x: 100 }), ...Z(45, 'la:une*6 lampe*6', { x: 260 }), a: ['bed', 100, 180, { z: 1.3 }], b: ['lamp', 260, 180, { z: 1.4 }] }]
      ])
  },
  ...geen({ 'vb-le': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-la': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-une': 'Een is un of une; dat staat er al.', 'vb-les': 'Meervoud is altijd les; dat staat er al.' }),
  'zo-doe-je-het': {
    snap: P(`Bij ${e('le arbre')} staan twee klinkers naast elkaar. Die botsen. Daarom valt de ${e('e')} weg: ${e("l'arbre")}.`, `Nu zie je niet meer of het woord mannelijk of vrouwelijk is. Leer zulke woorden dus met ${e('un')} of ${e('une')}: ${e('un arbre')}. Dan weet je het wel.`)
      + anim('fr-li-elisie', 'De e van le valt weg voor arbre.', [
        ['Le + arbre: de e en de a staan naast elkaar.', { ...Z(45, 'l*3 +e*2 arbre'), b: ['boom', 180, 182, { z: 1.7 }] }],
        ["De e valt weg: l'arbre.", { ...Z(45, "l:l'*3 +arbre"), b: ['boom', 180, 182, { z: 1.7 }] }],
        ['Is arbre nu le of la? Met un zie je het wel: mannelijk.', { ...Z(45, 'l:un*3 arbre'), b: ['boom', 180, 182, { z: 1.7 }], v: ['vink', 260, 140] }]
      ])
  },
  vervolg: [
    { naar: 'delend-lidwoord.html?tab=uitleg', tekst: 'Delend lidwoord', waarom: 'Daar leer je du en de la.' },
    { naar: 'meervoud.html?tab=uitleg', tekst: 'Meervoud', waarom: 'Daar leer je wat er met het woord zelf gebeurt na les en des.' }
  ]
}
