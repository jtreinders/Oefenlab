/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('fr');

export default {
  wat: {
    snap: P(`Zie ${e('à')} en ${e('le')} als twee druppels water. Komen ze naast elkaar, dan worden ze één druppel: ${e('au')}. Net zo worden ${e('de')} en ${e('le')} samen ${e('du')}.`, `Met ${e('la')} en ${e("l'")} gebeurt dat niet. Die blijven gewoon los staan: ${e('à la gare')}.`)
      + anim('fr-ad-smelt', 'À en le schuiven naar elkaar toe en worden samen au.', [
        ['Je vais à … le parc: twee losse woordjes.', { ...Z(45, 'je vais à*2 le*3 parc'), p: ['pop', 60, 180], b: ['boom', 270, 180, { z: 1.6 }] }],
        ['Ze schuiven tegen elkaar aan.', { ...Z(45, 'je vais à*2 +le*3 parc'), p: ['pop', 110, 180], b: ['boom', 270, 180, { z: 1.6 }] }],
        ['Samen worden ze één woord: au.', { ...Z(45, 'je vais à:au*4 parc'), p: ['pop', 210, 180], b: ['boom', 270, 180, { z: 1.6 }] }]
      ]),
    voorkennis: [{ naar: 'lidwoorden.html?tab=uitleg', tekst: 'Lidwoorden: le, la, les, un, une, des', waarom: 'Daar leer je le, la, l’ en les.' }]
  },
  'vb-du': {
    snap: P(`Haal je ${e('au')} en ${e('du')} door elkaar? Kijk naar de richting. ${e('Au')} is ergens <b>naartoe</b>. ${e('Du')} is ergens <b>vandaan</b>.`, `${e('Il va au parc')}: het park is het doel. ${e('Il vient du parc')}: het park is het begin.`)
      + anim('fr-ad-richting', 'Iemand loopt naar het park met au en komt er vandaan met du.', [
        ['Il va … parc. Welke kant gaat hij op?', { ...Z(45, 'il va …*g parc'), p: ['pop', 80, 180, { wijst: 1 }], b: ['boom', 270, 180, { z: 1.6 }] }],
        ['Naar het park toe: au.', { ...Z(45, 'il va …:au*4 parc'), p: ['pop', 220, 180], b: ['boom', 270, 180, { z: 1.6 }], q: ['pijl', 90, 125, { dx: 110, dy: 0 }] }],
        ['Van het park vandaan: du.', { ...Z(45, 'il va:vient …:du*2 parc'), p: ['pop', 80, 180], b: ['boom', 270, 180, { z: 1.6 }], q: ['pijl', 210, 125, { dx: -110, dy: 0 }] }]
      ])
  },
  ...geen({ 'vb-au': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-zin': 'Hier verandert er niets; dat staat al in het voorbeeld.' }),
  'zo-doe-je-het': {
    meer: P(`${e('Jouer')} kiest zelf zijn voorzetsel. Bij een spel of een sport hoort ${e('à')}. Bij een muziekinstrument hoort ${e('de')}.`, `Je speelt dus ${e('au ballon')}, maar je speelt ${e('de la guitare')}. In het Nederlands zeg je in beide gevallen gewoon <i>spelen</i>.`)
      + anim('fr-ad-jouer', 'Bij een bal hoort jouer au, bij een gitaar jouer de la.', [
        ['Een spel: jouer à.', { ...Z(45, 'jouer à*3 le*5 ballon'), p: ['pop', 120, 180, { wijst: 1 }], b: ['bal', 165, 180, { z: 1.3 }] }],
        ['À + le wordt au: jouer au ballon.', { ...Z(45, 'jouer à:au*3 ballon'), p: ['pop', 120, 180, { wijst: 1 }], b: ['bal', 270, 180, { z: 1.3, rot: 360 }] }],
        ['Een instrument: jouer de. Dus jouer de la guitare.', { ...Z(45, 'jouer à:de*2 la*5 guitare'), p: ['pop', 150, 180, { arm: 1 }], g: ['gitaar', 200, 180, { z: 1.3 }] }]
      ])
  },
  vervolg: [{ naar: 'voorzetsels-landen.html?tab=uitleg', tekst: 'Voorzetsels bij landen', waarom: 'Daar kom je au en aux weer tegen.' }]
}
