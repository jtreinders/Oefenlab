/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('fr');

export default {
  wat: {
    snap: P(`Kun je het tellen? ${e('Une pizza')} is een hele pizza. Neem je er een stuk van, dan heb je <b>wat</b> pizza: ${e('de la pizza')}.`, `Zie ${e('du')} en ${e('de la')} als <i>een beetje van</i>. In het Nederlands laat je dat weg: ik eet pizza. In het Frans mag dat niet.`)
      + anim('fr-dl-pizza', 'Een hele pizza is une pizza, een stuk ervan is de la pizza.', [
        ['Een hele pizza. Je telt: één.', { ...Z(45, 'une*3 pizza'), a: ['pizza', 180, 185, { z: 2.1 }] }],
        ['Er gaan stukken weg. Tellen kan niet meer.', { ...Z(45, 'une:…*g pizza'), a: ['pizza', 180, 185, { z: 2.1, n: 5 }], p: ['pop', 90, 182] }],
        ['Wat pizza: de la pizza.', { ...Z(45, 'une:de_la*2 pizza'), a: ['pizza', 180, 185, { z: 2.1, n: 1 }], p: ['pop', 90, 182, { arm: 1 }] }]
      ]),
    voorkennis: [{ naar: 'lidwoorden.html?tab=uitleg', tekst: 'Lidwoorden: le, la, les, un, une, des', waarom: 'Daar leer je eerst de gewone lidwoorden.' }]
  },
  ...geen({ 'vb-du': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-de': 'Vrouwelijk: de la. De hulp staat bij de uitleg bovenaan.', 'vb-des': 'De drie vergelijkingen staan al onder het voorbeeld.' }),
  'zo-doe-je-het': {
    meer: P(`Wat gebeurt er bij niets? Zolang er sap is, zeg je ${e('du')}. Is er helemaal niets, dan hoef je ook niet meer te weten of het woord mannelijk of vrouwelijk is.`, `Na ${e('pas')} wordt alles ${e('de')}: ${e("Il n'y a pas de jus.")} Dat krijg je bij de ontkenning.`)
      + anim('fr-dl-leeg', 'Het glas sap loopt leeg. Dan verandert du in de.', [
        ['Il y a du jus. Er is sap.', { ...Z(45, 'il y_a du*3 jus'), g: ['glas', 180, 182, { z: 2, v: .8, k: 2 }] }],
        ['Het glas gaat leeg.', { ...Z(45, 'il y_a du:…*g jus'), g: ['glas', 180, 182, { z: 2, v: .3, k: 2 }] }],
        ["Niets meer: il n'y a pas de jus.", { ...Z(45, "il y_a:n'y_a pas*1 du:de*2 jus"), g: ['glas', 180, 182, { z: 2, v: 0, k: 2 }] }]
      ])
  },
  vervolg: [{ naar: 'ontkenning.html?tab=uitleg', tekst: 'Ontkenning', waarom: 'Daar leer je de zinnen met ne … pas de.' }]
}
