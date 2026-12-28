/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('de');

export default {
  wat: {
    snap: P(`Zie een voorzetsel als een stopcontact. In ${e('mit')} past alleen een Dativ-stekker, in ${e('für')} alleen een Akkusativ-stekker. De betekenis van de zin maakt niet uit.`, `Je hoeft dus niet na te denken over lijdend of meewerkend voorwerp. Zie je ${e('mit')}, dan is het klaar: Dativ. ${e('Mit dem Zug, für den Zug')}.`)
      + anim('de-vv-stekker', 'Mit trekt dem aan, für trekt den aan.', [
        ['der Zug: de trein, mannelijk.', { ...Z(50, '…*g l:der*3 Zug'), t: ['trein', 180, 178, { z: 1.4 }] }],
        ['Mit ervoor: der wordt meteen dem.', { ...Z(50, '…:mit*4 l:dem*4 Zug'), t: ['trein', 180, 178, { z: 1.4 }] }],
        ['Für ervoor: der wordt meteen den.', { ...Z(50, '…:für*2 l:den*2 Zug'), t: ['trein', 180, 178, { z: 1.4 }], g: ['geld', 280, 176] }]
      ])
  },
  ...geen({ 'vb-fur': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-mit': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-aus': 'Dat der hier vrouwelijk is, staat bij Dativ.', 'vb-gegenuber': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.' }),
  'vb-entlang': {
    snap: P(`Bijna elk voorzetsel loopt voorop. ${e('Entlang')} loopt achteraan, als de wagon die het laatst komt. Het Nederlands kan dat ook: <i>het hek langs</i>.`, `De naamval verandert daar niet door. Je kijkt gewoon wat er achter het woord staat: ${e('den Zaun entlang')} is Akkusativ.`)
      + anim('de-vv-entlang', 'Durch staat vooraan. Entlang gaat achteraan staan.', [
        ['Durch staat vooraan: durch den Garten.', { ...Z(45, 'v:durch*2 den*3 Garten'), p: ['pop', 100, 182], h: ['hek', 230, 182] }],
        ['Entlang gaat achteraan staan.', { ...Z(45, 'den*3 Garten:Zaun v:entlang*2'), p: ['pop', 150, 182], h: ['hek', 230, 182] }],
        ['Den Zaun entlang: langs het hek. Nog steeds den.', { ...Z(45, 'den*3 Garten:Zaun v:entlang*2'), p: ['pop', 310, 182], h: ['hek', 230, 182] }]
      ])
  },
  'zo-doe-je-het': {
    snap: P(`Twee kleine woorden achter elkaar smelten vaak samen, omdat je ze snel uitspreekt. ${e('zu dem')} wordt ${e('zum')}. De laatste letter blijft over.`, `${e('zu der Post')} wordt ${e('zur Post')}: r van ${e('der')}. ${e('zu dem Arzt')} wordt ${e('zum Arzt')}: m van ${e('dem')}. Zo kun je de naamval nog steeds zien.`)
      + anim('de-vv-smelt', 'Zu en dem schuiven in elkaar tot zum.', [
        ['zu + dem: twee kleine woorden.', { ...Z(50, 'zu*4 de*5 +m*2 Bahnhof'), t: ['trein', 230, 178, { z: 1.2 }], p: ['pop', 100, 182] }],
        ['De letters de vallen weg.', { ...Z(50, 'zu*4 m*2 Bahnhof'), 'w.de': ['woord', 40, 120, { t: 'de', k: 5, b: 34, m: 17 }], t: ['trein', 230, 178, { z: 1.2 }], p: ['pop', 100, 182] }],
        ['Het klikt vast: zum Bahnhof.', { ...Z(50, 'zu*4 +m*2 Bahnhof'), t: ['trein', 230, 178, { z: 1.2 }], p: ['pop', 165, 182] }]
      ]),
    voorkennis: [{ naar: 'dativ.html?tab=uitleg', tekst: 'Dativ', waarom: 'Daar staat welk lidwoord in de Dativ hoort.' }]
  },
  vervolg: [{ naar: 'keuzevoorzetsels.html?tab=uitleg', tekst: 'Keuzevoorzetsels', waarom: 'Bij die negen voorzetsels ligt de naamval niet vast.' }]
}
