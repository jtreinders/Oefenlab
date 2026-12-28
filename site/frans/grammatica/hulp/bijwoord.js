/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, vloer, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('fr');

export default {
  wat: {
    snap: P(`Vraag je af waar het woord over gaat. Gaat het over een <b>ding</b>? ${e('Un bus lent')}: de bus is traag. Gaat het over wat iemand <b>doet</b>? ${e('Le bus avance lentement')}: het rijden gaat traag.`, 'In het Nederlands is dat twee keer <i>langzaam</i>. In het Frans hoor je het verschil.')
      + anim('fr-bw-bus', 'Lent hoort bij de bus zelf, lentement bij het rijden.', [
        ['Un bus lent. Lent zegt iets over de bus.', { ...Z(45, 'un bus*3 lent*3'), b: ['bus', 80, 180, { z: 1.4 }], ...vloer(182) }],
        ['Nu gaat het over het rijden. Hoe rijdt de bus?', { ...Z(45, 'un:le bus*0 avance*2 …*g'), b: ['bus', 80, 180, { z: 1.4 }], q: ['vraag', 180, 175], ...vloer(182) }],
        ['Lentement zegt iets over avance.', { ...Z(45, 'un:le bus*0 avance*2 …:lentement*2'), b: ['bus', 200, 180, { z: 1.4 }], ...vloer(182) }]
      ])
  },
  'vb-bien': {
    snap: P(`${e('Bon')} en ${e('bien')} zijn allebei <i>goed</i>. ${e('Bon')} plak je op een ding: ${e('un bon gâteau')}. ${e('Bien')} plak je op wat iemand doet: ${e('il cuisine bien')}.`, `Zo gaat het ook met slecht: ${e('un mauvais gâteau')}, maar ${e('il cuisine mal')}.`)
      + anim('fr-bw-bon', 'Bon hoort bij de taart, bien bij het bakken.', [
        ['De taart is goed. Een ding: bon.', { ...Z(45, 'un bon*3 gâteau*3'), t: ['taart', 230, 180, { z: 1.5 }], r: ['kring', 230, 152, { b: 90, h: 70 }] }],
        ['Wie heeft hem gemaakt? Hij kan goed koken.', { ...Z(45, 'un:il cuisine*2 …*g'), t: ['taart', 230, 180, { z: 1.5 }], p: ['pop', 130, 182, { wijst: 1 }] }],
        ['Dat gaat over het doen: il cuisine bien.', { ...Z(45, 'un:il cuisine*2 …:bien*2'), t: ['taart', 230, 180, { z: 1.5 }], p: ['pop', 130, 182, { arm: 1 }], r: ['kring', 130, 158, { b: 56, h: 74 }] }]
      ])
  },
  ...geen({ 'vb-lentement': 'Zelfde punt als bij de uitleg bovenaan; de vorm maken staat bij Zo doe je het.', 'vb-patiemment': 'Een vaste vorm voor woorden op -ent; dat staat er al.' }),
  'zo-doe-je-het': {
    snap: P(`Waarom ga je via de vrouwelijke vorm? Omdat ${e('-ment')} een klinker nodig heeft om aan vast te haken. ${e('Actif')} eindigt op een medeklinker. De vrouwelijke vorm ${e('active')} heeft een ${e('e')}.`, `Daar past ${e('-ment')} precies achter: ${e('activement')}. Bij ${e('vrai')} staat er al een klinker. Dan hoeft het niet: ${e('vraiment')}.`)
      + anim('fr-bw-haak', 'Actif wordt active en daarna activement.', [
        ['Actif eindigt op een medeklinker. -ment past er niet aan.', { ...Z(60, 'acti*3 +f*5 ment*2'), k: ['kruis', 180, 150] }],
        ['Neem eerst de vrouwelijke vorm: active.', { ...Z(60, 'acti*3 +f:v*6 +e*6 ment*2'), d: ['puzzel', 180, 165, { z: 1.3 }] }],
        ['Nu klikt -ment vast: activement.', { ...Z(60, 'acti*3 +f:v*6 +e*6 +ment*2'), k: ['vink', 180, 150] }]
      ]),
    voorkennis: [{ naar: 'bijvoeglijk-naamwoord.html?tab=uitleg', tekst: 'Bijvoeglijk naamwoord', waarom: 'Daar leer je de vrouwelijke vorm maken.' }]
  },
  vervolg: [{ naar: 'vergelijken.html?tab=uitleg', tekst: 'Vergelijken', waarom: 'Daar komen bon en bien terug als meilleur en mieux.' }]
}
