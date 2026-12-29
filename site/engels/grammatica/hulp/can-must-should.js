/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('en');

export default {
  wat: {
    snap: P(`Zie de drie woorden als drie borden langs de weg. ${e('Can')}: de weg is open, het kan. ${e('Must')}: een stopbord, je hebt geen keus. ${e('Should')}: een wegwijzer. Het is slim om te volgen, maar je mag zelf kiezen.`, `Achter alle drie staat het hele werkwoord: ${e('can drive, must stop, should turn')}.`)
      + anim('en-can-borden', 'Een auto rijdt langs een open deur, een stopbord en een wegwijzer.', [
        ['Can: de weg is open. Het kan.', { ...Z(35, 'can*1 drive'), v: ['lijn', 14, 180, { dx: 332, dy: 0 }], a: ['auto', 60, 180, { z: 1.4 }], l: ['zon', 300, 90] }],
        ['Must: een stopbord. Je hebt geen keus.', { ...Z(35, 'must*2 stop'), v: ['lijn', 14, 180, { dx: 332, dy: 0 }], a: ['auto', 150, 180, { z: 1.4 }], l: ['zon', 300, 90], b: ['bord', 215, 180, { z: 1.3 }] }],
        ['Should: een wegwijzer. Dit is slim, maar je kiest zelf.', { ...Z(35, 'should*3 turn'), v: ['lijn', 14, 180, { dx: 332, dy: 0 }], a: ['auto', 150, 180, { z: 1.4 }], l: ['zon', 300, 90], w: ['wegwijzer', 230, 180, { z: 1.3, k: 3 }] }]
      ]),
    voorkennis: [{ naar: 'present-simple-s.html?tab=uitleg', tekst: 'Present simple: he, she, it + s', waarom: 'Daar leer je de s bij he, she en it. Bij can, must en should komt die er juist niet.' }]
  },
  ...geen({ 'vb-can': 'Een kort voorbeeld bij de tabel.', 'vb-must': 'Een kort voorbeeld bij de tabel; het beeld staat bij de uitleg.', 'vb-should': 'Een kort voorbeeld bij de tabel; het beeld staat bij de uitleg.' }),
  'zo-doe-je-het': {
    snap: P(`${e("Mustn't")} is een valkuil. Het lijkt op <i>moet niet</i> in de zin van <i>hoeft niet</i>. Maar het is een verbod: er staat een hek voor.`, `Hoef je iets niet te doen? Dan zeg je ${e("don't have to")}. ${e("You mustn't open it")}: blijf eraf. ${e("You don't have to open it")}: het mag, maar het hoeft niet.`)
      + anim('en-can-verbod', 'Een gesloten hek voor de deur bij mustn’t, en een vrije deur bij don’t have to.', [
        ["You mustn't open it: er staat een hek voor. Het is verboden.", { ...Z(35, "you mustn't*2 open it"), p: ['pop', 90, 182], d: ['deur', 260, 182, { z: 1.6 }], h: ['hek', 185, 182, { z: 1.2 }], k: ['kruis', 185, 135] }],
        ['Het hek gaat weg.', { ...Z(35, "you …*g open it"), p: ['pop', 90, 182], d: ['deur', 260, 182, { z: 1.6 }] }],
        ["You don't have to open it: het mag, maar het hoeft niet.", { ...Z(35, "you …:don't_have_to*3 open it"), p: ['pop', 90, 182], d: ['deur', 260, 182, { z: 1.6, open: 1 }], v: ['vraag', 160, 160] }]
      ]),
    meer: P(`${e('Can')} heeft twee gezichten. ${e('I can cook')} betekent dat je het kunt. ${e('You can go now')} betekent dat het mag.`, `Wil je iets beleefd vragen, dan is ${e('could')} vriendelijker: ${e('Could you open the window?')} Dat werkt net als <i>zou je kunnen</i> in het Nederlands.`)
      + anim('en-can-beleefd', 'Iemand vraagt met could of het raam open mag.', [
        ['Can you …? Dat is een gewone vraag.', { a: ['pop', 90, 182, { k: 4 }], b: ['pop', 210, 182, { k: 6 }], r: ['raam', 295, 150, { z: 1.4 }], s: ['ballon', 102, 138, { t: 'Can you open it?' }] }],
        ['Could you …? Dat klinkt beleefder.', { a: ['pop', 90, 182, { k: 4 }], b: ['pop', 210, 182, { k: 6 }], r: ['raam', 295, 150, { z: 1.4 }], s: ['ballon', 102, 138, { t: 'Could you open it?', k: 1 }] }],
        ['Dat doet iemand met plezier.', { a: ['pop', 90, 182, { k: 4 }], b: ['pop', 250, 182, { k: 6, wijst: 1 }], r: ['raam', 305, 140, { z: 1.4 }], h: ['hart', 170, 160] }]
      ])
  },
  vervolg: [
    { naar: 'woordvolgorde.html?tab=uitleg', tekst: 'Woordvolgorde', waarom: 'Daar oefen je waar elk stukje van de zin hoort.' }
  ]
}
