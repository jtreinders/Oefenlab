/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, vloer, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('fr');

export default {
  wat: {
    snap: P(`Met de conditionnel praat je over iets wat alleen in je hoofd bestaat. ${e('Je mangerais une glace')}: ik <b>zou</b> een ijsje eten. Er is nog geen ijsje.`, `Staat er in het Nederlands <i>zou</i> of <i>zouden</i>? Dan heb je bijna altijd de conditionnel nodig.`)
      + anim('fr-co-wolk', 'Iemand droomt van een ijsje. Dat zou is de conditionnel.', [
        ['Je mange une glace. Het ijsje is er echt.', { ...Z(40, 'je mange*3 une_glace'), p: ['pop', 90, 182, { wijst: 1 }], i: ['ijs', 130, 165] }],
        ['Nu is er geen ijsje. Je denkt er alleen aan.', { ...Z(40, 'je mange:…*g une_glace'), p: ['pop', 90, 182], w: ['kring', 220, 125, { b: 90, h: 86 }], i: ['ijs', 220, 145], a: ['bal', 125, 140, { z: .3, k: 0 }], b: ['bal', 148, 132, { z: .45, k: 0 }] }],
        ['Je mangerais une glace: ik zou een ijsje eten.', { ...Z(40, 'je mange:mangerais*2 une_glace'), p: ['pop', 90, 182], w: ['kring', 220, 125, { b: 90, h: 86 }], i: ['ijs', 220, 145], a: ['bal', 125, 140, { z: .3, k: 0 }], b: ['bal', 148, 132, { z: .45, k: 0 }] }]
      ])
  },
  'vb-voyagerais': {
    snap: P(`De zin heeft twee kamers. In de kamer met ${e('si')} staat hoe het zou moeten zijn: ${e("si j'avais un bateau")}. In de andere kamer staat wat er dan gebeurt: ${e('je partirais loin')}.`, `Alleen in de tweede kamer woont de conditionnel. Bij ${e('si')} mag hij niet naar binnen.`)
      + anim('fr-co-si', 'Een zin met si heeft twee delen: eerst imparfait, dan conditionnel.', [
        ["Si j'avais un bateau: de voorwaarde. Imparfait.", { ...Z(40, "si*1 j'avais*3 un_bateau"), p: ['pop', 80, 180], q: ['kring', 220, 130, { b: 80, h: 70 }], b: ['boot', 220, 150], ...vloer(182) }],
        ['Wat gebeurt er dan? Conditionnel.', { ...Z(40, "si*1 j'avais*3 un_bateau"), ...Z(80, 'je partirais*2 loin'), p: ['pop', 240, 165], b: ['boot', 240, 180, { z: 1.4 }], ...vloer(182) }],
        ['Dus nooit een conditionnel in het stuk met si.', { ...Z(40, "si*1 j'avais*3 un_bateau"), ...Z(80, 'je partirais*2 loin'), p: ['pop', 310, 165], b: ['boot', 310, 180, { z: 1.4 }], ...vloer(182) }]
      ])
  },
  ...geen({ 'vb-voudrais': 'Beleefd vragen gaat net als ik zou graag willen; de hulp staat bij de uitleg bovenaan.', 'vb-devrais': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.' }),
  'zo-doe-je-het': {
    snap: P(`Je hoeft bijna niets nieuws te leren. De conditionnel is een knutselwerk van twee tijden die je al kent. De <b>voorkant</b> komt van de futur: ${e('je chanterai')}. De <b>achterkant</b> komt van de imparfait: ${e('je chantais')}.`, `Knip en plak: ${e('chanter-')} + ${e('-ais')} = ${e('je chanterais')}.`)
      + anim('fr-co-knip', 'De voorkant van de futur en de achterkant van de imparfait worden samen de conditionnel.', [
        ['Je kent deze twee al: futur en imparfait.', { ...Z(40, 'je a:chanter*2 +b:ai*5^futur'), ...Z(105, 'j2:je c:chant*5 +d:ais*3^imparfait') }],
        ['Knip: de voorkant van de futur, de achterkant van de imparfait.', { ...Z(40, 'je a:chanter*2 b:ai*5'), ...Z(105, 'j2:je c:chant*5 d:ais*3'), s: ['schaar', 300, 90, { z: 1.4 }] }],
        ['Plak ze aan elkaar: je chanterais.', Z(75, 'je a:chanter*2 +d:ais*3')]
      ]),
    voorkennis: [{ naar: 'futur-simple.html?tab=uitleg', tekst: 'Futur simple', waarom: 'Daar leer je de stam met de r.' }, { naar: 'imparfait.html?tab=uitleg', tekst: 'Imparfait', waarom: 'Daar leer je de uitgangen.' }]
  },
  vervolg: [
    { naar: 'vragen.html?tab=uitleg', tekst: 'Vragen stellen: est-ce que', waarom: 'Met je voudrais ben je beleefd. Daar leer je vragen stellen.' }
  ]
}
