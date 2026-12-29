/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, T, P } from '../../../gedeeld/taalbeeld.js';

export const HULP = {
  'tong-voor': { voorkennis: [{ naar: '../uitspraak/index.html?tab=uitleg', tekst: 'Uitspraak', waarom: 'Daar hoor je eerst echte woorden met deze klanken.' }],
    snap: P('Blaas over een fles. Zit er veel water in? Dan is er weinig ruimte voor de lucht en klinkt de toon <b>hoog</b>. Is de fles bijna leeg? Dan klinkt hij <b>laag</b>.', 'Je mond werkt net zo. Bij <i>ie</i> ligt je tong voorin. Vóór je tong is weinig ruimte: je hoort hoge tonen. Bij <i>oe</i> ligt je tong achterin en is er veel ruimte.')
      + anim('km-fles', 'Weinig lucht in de fles geeft een hoge toon, veel lucht een lage toon.', [
        ['Volle fles: weinig lucht. De toon is hoog.', { f: ['fles', 180, 170, { z: 2, v: 1 }], g: ['geluid', 230, 120], t: T(290, 105, 'hoog', { m: 20 }) }],
        ['Lege fles: veel lucht. De toon is laag.', { f: ['fles', 180, 170, { z: 2, v: .15 }], g: ['geluid', 230, 120], t: T(290, 165, 'laag', { m: 20 }) }],
        ['Je mond: weinig ruimte bij ie, veel ruimte bij oe.', { ...Z(40, 'ie*2 oe*3', { m: 22 }), a: ['fles', 110, 180, { z: 1.6, v: 1 }], b: ['fles', 250, 180, { z: 1.6, v: .15 }] }]
      ])
  },
  'tong-hoog': {
    snap: P('De dokter wil in je keel kijken. Dan moet je <i>aaa</i> zeggen, en niet <i>iee</i>. Bij <i>aa</i> zakt je tong naar beneden en gaat je mond ver open. De dokter kan er zo langs kijken.', 'Leg een vinger onder je kin. Zeg <i>ie</i> en dan <i>aa</i>. Je voelt je kaak zakken.')
      + anim('km-dokter', 'Bij ie is de mond bijna dicht, bij aa gaat hij ver open.', [
        ['Zeg ie. De mond is bijna dicht.', { ...Z(40, 'k:ie*2', { m: 24 }), m: ['mond', 180, 165, { z: 2.6, open: .08 }] }],
        ['Je tong en je kaak zakken.', { ...Z(40, 'k:…*g', { m: 24 }), m: ['mond', 180, 165, { z: 2.6, open: .5 }], p: ['pijl', 290, 105, { dx: 0, dy: 60 }] }],
        ['Zeg aa. De mond is ver open.', { ...Z(40, 'k:aa*3', { m: 24 }), m: ['mond', 180, 165, { z: 2.6, open: 1 }] }]
      ])
  },
  lippen: {
    snap: P('Lach breed en zeg <i>ie</i>. Je lippen zijn gespreid. Maak nu een tuitje, alsof je een kaars uitblaast. Laat je tong precies liggen waar hij lag.', 'Je hoort nu <i>uu</i>. Je tong deed niets, alleen je lippen. Daarom zeggen fotografen dat je een woord met <i>ie</i> moet zeggen: dan lijkt het of je lacht.')
      + anim('km-kaars', 'Met gespreide lippen hoor je ie, met een tuitje uu.', [
        ['Lach en zeg ie. De lippen zijn breed.', { ...Z(40, 'k:ie*2', { m: 24 }), p: ['pop', 110, 186, { z: 1.8 }], t: ['taart', 250, 184, { z: 1.4 }], g: ['geluid', 145, 135] }],
        ['Maak een tuitje, alsof je een kaars uitblaast.', { ...Z(40, 'k:…*g', { m: 24 }), p: ['pop', 110, 186, { z: 1.8 }], t: ['taart', 250, 184, { z: 1.4 }], q: ['pijl', 145, 125, { dx: 75, dy: 5 }] }],
        ['De tong bleef liggen. Je hoort uu.', { ...Z(40, 'k:uu*3', { m: 24 }), p: ['pop', 110, 186, { z: 1.8 }], t: ['taart', 250, 184, { z: 1.4 }], g: ['geluid', 145, 135] }]
      ])
  },
  vervolg: [{ naar: '../gesprek/index.html?tab=uitleg', tekst: 'Gesprekken voeren', waarom: 'Gebruik je uitspraak in een gesprek.' }]
};
