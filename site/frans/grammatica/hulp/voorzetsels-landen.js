/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('fr');

export default {
  wat: {
    snap: P('Zie het als inzoomen op een kaart. Een <b>stad</b> is een puntje: ' + e('à Rome') + '. Een <b>land</b> is een gebied waar je in gaat. Dan kijk je naar het lidwoord van het land.', `${e('La Suisse')} is vrouwelijk: ${e('en Suisse')}. ${e('Le Japon')} is mannelijk: ${e('au Japon')}. ${e('Les États-Unis')} is meervoud: ${e('aux États-Unis')}.`)
      + anim('fr-vl-kaart', 'Een stad is een punt met à, een land is een gebied met en, au of aux.', [
        ['Een stad: een punt op de kaart. À Rome.', { ...Z(45, 'je vais v:à*2 p:Rome'), s: ['ster', 200, 165, { z: .6 }], p: ['pop', 80, 180] }],
        ['Een vrouwelijk land: een gebied. En Suisse.', { ...Z(45, 'je vais v:en*6 p:Suisse'), k: ['kader', 200, 140, { b: 130, h: 84, k: 6, t: '' }], p: ['pop', 200, 176] }],
        ['Een mannelijk land: au Japon.', { ...Z(45, 'je vais v:au*3 p:Japon'), k: ['kader', 200, 140, { b: 130, h: 84, k: 3, t: '' }], p: ['pop', 200, 176] }]
      ])
  },
  ...geen({ 'vb-a': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-en': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-aux': 'De samentrekking à + les staat bij Zo doe je het.' }),
  'zo-doe-je-het': {
    snap: P(`${e('Au')} en ${e('aux')} heb je al eerder gezien. Het is gewoon ${e('à')} + ${e('le')} en ${e('à')} + ${e('les')}. Ken je het lidwoord van het land, dan weet je het dus meteen.`, `${e('Le Portugal')}: ${e('à + le = au Portugal')}. Alleen vrouwelijke landen doen niet mee. Die krijgen ${e('en')}, zonder lidwoord.`)
      + anim('fr-vl-som', 'À en le worden au, à en les worden aux.', [
        ['Le Portugal is mannelijk. À + le …', { ...Z(45, 'à*2 le*3 p:Portugal'), v: ['vliegtuig', 70, 170, { z: 1.2 }] }],
        ['… wordt au Portugal.', { ...Z(45, 'à:au*4 p:Portugal'), v: ['vliegtuig', 180, 140, { z: 1.2 }] }],
        ['À + les wordt aux: aux États-Unis.', { ...Z(45, 'à:aux*4 p:États-Unis'), v: ['vliegtuig', 290, 170, { z: 1.2 }] }]
      ]),
    voorkennis: [{ naar: 'a-de-lidwoord.html?tab=uitleg', tekst: 'Au, aux, du, des', waarom: 'Daar zie je hoe à en le samensmelten.' }]
  },
  vervolg: [{ naar: 'y.html?tab=uitleg', tekst: 'Het woordje y', waarom: 'Daarmee hoef je de plaats niet te herhalen.' }]
}
