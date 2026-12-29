/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen } from '../../../gedeeld/taalbeeld.js';

export default {
  wat: { voorkennis: [{ naar: 'beter-formuleren.html?tab=uitleg', tekst: 'Beter formuleren', waarom: 'Daar leer je eerst hoe je duidelijk schrijft.' }],
    snap: P('Pleonasme of tautologie? Stel één vraag: <b>zit het ene woord al in het andere</b>? In <i>witte sneeuw</i> zit wit al in sneeuw. Dat is een pleonasme.', 'In <i>stil en geluidloos</i> zit niets in elkaar. Er staan twee woorden naast elkaar die hetzelfde betekenen. Dat is een tautologie.')
      + anim('nl-so-sneeuw', 'Wit zit al in sneeuw. Stil en geluidloos staan naast elkaar.', [
        ['Witte sneeuw. Is sneeuw ooit niet wit?', { ...Z(45, 'witte*2 sneeuw*3'), a: ['sneeuw', 180, 182, { z: 1.4 }] }],
        ['Wit zit al in sneeuw: pleonasme.', { ...Z(45, 'sneeuw*3'), 'w.witte': ['woord', 180, 95, { t: 'witte', k: 2, b: 52, m: 15 }], a: ['sneeuw', 180, 182, { z: 1.4 }], k: ['kring', 180, 90, { b: 90, h: 44 }] }],
        ['Stil = geluidloos: twee keer hetzelfde. Tautologie.', { ...Z(45, 'stil*4 =*t geluidloos*4'), a: ['pop', 180, 182, { z: 1.2 }] }]
      ])
  },
  'vb-kost': {
    snap: P('Een contaminatie is een botsing. Je hoofd kiest tussen twee uitdrukkingen en pakt van elk de helft. <i>Hij <b>irriteert</b> me</i> en <i>ik <b>erger me</b> aan hem</i>.', 'Dat wordt: <i>ik irriteer me aan hem</i>. Fout! Knip hem weer in twee goede zinnen en kies er één.')
      + anim('nl-so-botsing', 'Twee goede zinnen botsen en worden één foute zin.', [
        ['Twee goede zinnen.', { ...Z(40, 'a:hij b:irriteert*2 c:mij'), ...Z(85, 'd:ik e:erger*3 f:me*3 g:aan_hem*3'), p: ['auto', 70, 180, { z: 1.2 }], q: ['auto', 290, 180, { z: 1.2, flip: 1, k: 3 }] }],
        ['Ze botsen: ik irriteer me aan hem. Fout.', { ...Z(60, 'd:ik b:irriteer*2 f:me*3 g:aan_hem*3'), p: ['auto', 150, 180, { z: 1.2 }], q: ['auto', 212, 180, { z: 1.2, flip: 1, k: 3 }], k: ['kruis', 181, 120] }],
        ['Kies er één: ik erger me aan hem.', { ...Z(60, 'd:ik e:erger*3 f:me*3 g:aan_hem*3'), q: ['auto', 180, 180, { z: 1.2, flip: 1, k: 3 }], k: ['vink', 181, 120] }]
      ])
  },
  ...geen({ 'vb-ronde': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-blij': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'zo-doe-je-het': 'De stappen zijn vragen; in beeld staan ze bij de uitleg en bij kost duur.' }),
  vervolg: [{ naar: 'zakelijke-email.html?tab=uitleg', tekst: 'Zakelijke e-mail', waarom: 'Daar gebruik je alles in een echte e-mail.' }]
}
