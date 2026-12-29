/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('fr');

export default {
  wat: {
    snap: P(`${e('Y')} is een invaller voor een <b>plaats</b>. Je noemt het zwembad één keer. Daarna zeg je alleen nog <i>erheen</i> of <i>daar</i>: ${e('y')}.`, `${e('Tu vas à la piscine? Oui, j’y vais à vélo.')} In het Nederlands staat <i>erheen</i> achteraan. In het Frans springt ${e('y')} naar voren.`)
      + anim('fr-y-huis', 'À la maison wordt y en springt voor vais.', [
        ['Je vais à la maison. Een plaats.', { ...Z(45, 'je vais*3 o:à_la_maison*2'), p: ['pop', 70, 182], h: ['huis', 270, 182, { z: 1.5 }] }],
        ['De plaats ken je al. De invaller is y.', { ...Z(45, 'je vais*3 o:y*2'), p: ['pop', 130, 182], h: ['huis', 270, 182, { z: 1.5 }] }],
        ["Y springt voor vais. Je wordt j': j'y vais.", { ...Z(45, "je:j' +o:y*2 vais*3"), p: ['pop', 215, 182], h: ['huis', 270, 182, { z: 1.5 }] }]
      ]),
    voorkennis: [{ naar: 'a-de-lidwoord.html?tab=uitleg', tekst: 'au, aux, du, des: à en de met een lidwoord', waarom: 'Daar leer je au, à la en aux. Zo herken je de plaats.' }]
  },
  ...geen({ 'vb-y': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-n-y': 'De ontkenning gaat om y en het werkwoord heen; dat staat er al.', 'vb-y-2': 'De plaats bij een heel werkwoord staat al in stap 3.' }),
  'zo-doe-je-het': {
    snap: P(`${e('Y')} en ${e('en')} zijn twee pijlen. ${e('Y')} wijst <b>ernaartoe</b> of zegt dat je er <b>bent</b>. ${e('En')} wijst <b>ervandaan</b>.`, `${e('Tu vas au marché? J’y vais.')} Ik ga erheen. ${e('Tu viens du marché? J’en viens.')} Ik kom ervandaan. Zie je ${e('de, du')} of ${e('des')}? Dan is het niet ${e('y')}.`)
      + anim('fr-y-pijlen', 'Y wijst naar de plaats toe, en wijst ervandaan.', [
        ["J'y vais: ik ga erheen.", { ...Z(45, "j' +y*3 vais"), p: ['pop', 80, 182], h: ['school', 260, 182, { z: 1.5 }], q: ['pijl', 105, 160, { dx: 100, dy: 0 }] }],
        ["J'y suis: ik ben er.", { ...Z(45, "j' +y*3 vais:suis"), p: ['pop', 210, 182], h: ['school', 260, 182, { z: 1.5 }] }],
        ["J'en viens: ik kom ervandaan.", { ...Z(45, "j' +y:en*2 vais:viens"), p: ['pop', 80, 182], h: ['school', 260, 182, { z: 1.5 }], q: ['pijl', 205, 160, { dx: -100, dy: 0 }] }]
      ])
  },
  vervolg: [{ naar: 'voorwerp.html?tab=uitleg', tekst: 'Le, la, les, lui en leur', waarom: 'Dat zijn de invallers voor personen en dingen.' }]
}
