/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('fr');

export default {
  wat: {
    snap: P(`Je hebt drie knoppen: meer (${e('plus')}), minder (${e('moins')}) en even (${e('aussi')}). Het woord erachter verandert niet, zoals in <i>groter</i>. Je zegt gewoon: <i>meer groot</i>.`, `Daarna komt altijd ${e('que')}: ${e('plus haut que')}. Ook bij <i>even hoog als</i>: ${e('aussi haut que')}.`)
      + anim('fr-ve-boom', 'De boom is hoger dan het huis, daarna even hoog en daarna minder hoog.', [
        ["Plus: L'arbre est plus haut que la maison.", { ...Z(45, "l'arbre est p:plus*2 haut que la_maison"), a: ['boom', 120, 182, { z: 2 }], b: ['huis', 240, 182, { z: 1.3 }] }],
        ['Aussi: even hoog.', { ...Z(45, "l'arbre est p:aussi*4 haut que la_maison"), a: ['boom', 120, 182, { z: 1.25 }], b: ['huis', 240, 182, { z: 1.3 }] }],
        ['Moins: minder hoog.', { ...Z(45, "l'arbre est p:moins*3 haut que la_maison"), a: ['boom', 120, 182, { z: .7 }], b: ['huis', 240, 182, { z: 1.3 }] }]
      ]),
    voorkennis: [{ naar: 'bijvoeglijk-naamwoord.html?tab=uitleg', tekst: 'Bijvoeglijk naamwoord', waarom: 'Daar leer je grand, grande en grands.' }]
  },
  'vb-meilleur': {
    snap: P(`In het Nederlands zeg je ook niet <i>goeder</i>, maar <i>beter</i>. Het Frans doet hetzelfde: niet ${e('plus bon')}, maar ${e('meilleur')}.`, `Gaat het om wat iemand <b>doet</b>? Dan is het ${e('mieux')}: ${e('Elle nage mieux que moi.')} Gaat het om een <b>ding</b>? Dan ${e('meilleur')}: ${e('un meilleur livre')}.`)
      + anim('fr-ve-beter', 'Een beter ding is meilleur, iets beter doen is mieux.', [
        ['Een goed boek: bon. En een beter boek?', { ...Z(45, 'ce_livre est bon*3'), a: ['boek', 180, 175, { z: 1.4 }] }],
        ['Een ding: meilleur. Niet plus bon.', { ...Z(45, 'ce_livre est bon:meilleur*2'), a: ['boek', 180, 175, { z: 1.4 }], s: ['ster', 240, 165] }],
        ['Iets doen: mieux. Elle nage mieux.', { ...Z(45, 'ce_livre:elle est:nage bon:mieux*4'), a: ['vis', 180, 170, { z: 1.4, flip: 1 }], s: ['ster', 240, 165] }]
      ]),
    voorkennis: [{ naar: 'bijwoord.html?tab=uitleg', tekst: 'Bijwoord', waarom: 'Daar leer je het verschil tussen bon en bien.' }]
  },
  ...geen({ 'vb-plus': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-autant': 'Het verschil met een aantal staat bij Zo doe je het.' }),
  'zo-doe-je-het': {
    snap: P(`Kun je het <b>tellen</b> of afmeten, zoals appels of geld? Dan komt er ${e('de')} bij: ${e('plus de pommes')}. Zeg je hoe iets <b>is</b>? Dan geen ${e('de')}: ${e('plus rapide')}.`, `Bij even kies je ook een ander woord: ${e('aussi')} bij een eigenschap, ${e('autant de')} bij een aantal.`)
      + anim('fr-ve-aantal', 'Bij een aantal appels komt er de bij, bij snel niet.', [
        ['Appels kun je tellen: plus de pommes.', { ...Z(45, 'plus*2 de*4 pommes'), a: ['appel', 90, 180], x: ['lijn', 150, 125, { dx: 0, dy: 60 }], b: ['appel', 200, 180], c: ['appel', 240, 180], d: ['appel', 280, 180] }],
        ['Hoe snel iets is, is een eigenschap.', { ...Z(45, 'plus*2 …*g rapide'), a: ['fiets', 70, 180], b: ['auto', 90, 125, { z: 1.2 }] }],
        ['Dan geen de: plus rapide.', { ...Z(45, 'plus*2 rapide'), a: ['fiets', 130, 180], b: ['auto', 290, 125, { z: 1.2 }] }]
      ])
  },
  vervolg: [
    { naar: 'qui-que.html?tab=uitleg', tekst: 'Qui of que', waarom: 'Daar maak je op een andere manier langere zinnen over iemand of iets.' }
  ]
}
