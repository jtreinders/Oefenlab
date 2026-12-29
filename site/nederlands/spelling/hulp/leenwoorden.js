/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, T, P, geen } from '../../../gedeeld/taalbeeld.js';

export default {
  'vb-back-up': { voorkennis: [{ naar: 'koppelteken.html?tab=uitleg', tekst: 'Koppelteken en weglatingsstreepje', waarom: 'Daar leer je wanneer er een streepje in een woord komt.' }],
    snap: P('Knip het woord in tweeën en kijk naar het <b>laatste</b> stuk. Is dat een klein Engels richtingwoordje, zoals <i>up, in, out</i> of <i>off</i>? Dan komt er een streepje: <i>make-up</i>.', 'Is het laatste stuk een gewoon ding? Dan schrijf je alles aan elkaar: <i>skateboard</i>.')
      + anim('nl-lw-up', 'Bij make-up komt een streepje, bij skateboard niet.', [
        ['Make + up. Up is een richtingwoordje.', { ...Z(45, 'make*3 up*2'), a: ['pijl', 180, 170, { dx: 0, dy: -60 }] }],
        ['Dan komt er een streepje: make-up.', { ...Z(45, 'make*3 +-*4 +up*2'), a: ['pijl', 180, 170, { dx: 0, dy: -60 }], k: ['vink', 250, 150] }],
        ['Board is een ding. Dus aan elkaar: skateboard.', { ...Z(45, 'make:skate*3 +up:board*3'), b: ['balk', 130, 160, { b: 100, k: 2 }], c: ['bal', 150, 182, { z: .5, k: 5 }], d: ['bal', 210, 182, { z: .5, k: 5 }] }]
      ])
  },
  'vb-cafe': {
    snap: P('Lees <i>cafe</i> zonder streepje eens als een Nederlands woord. Dan rijmt het op <i>giraffe</i>: de e is bijna stil. Het accent zegt: <b>spreek deze e uit als ee</b>.', 'Bij <i>hotel</i> gaat het vanzelf goed. Daar heb je geen accent nodig.')
      + anim('nl-lw-accent', 'Met een accent klinkt de e van café als ee.', [
        ['Zonder accent: caf-e. De e is bijna stil.', { ...Z(45, 'caf*3 +e*5'), o: ['oor', 110, 180, { z: 1.4 }], t: T(230, 160, '“kaffe”', { m: 20 }), k: ['kruis', 300, 165] }],
        ['Er komt een accent op.', { ...Z(45, 'caf*3 +e:é*2'), o: ['oor', 110, 180, { z: 1.4 }], g: ['geluid', 148, 180] }],
        ['Nu klinkt het goed: café.', { ...Z(45, 'caf*3 +e:é*2'), o: ['oor', 110, 180, { z: 1.4 }], g: ['geluid', 148, 180], t: T(230, 160, '“kaffee”', { m: 20 }), k: ['vink', 300, 165] }]
      ])
  },
  ...geen({ wat: 'Elke groep heeft een eigen regel; de lastige hebben hulp bij het voorbeeld.', 'vb-babysitter': 'Gewoon aan elkaar, net als een Nederlandse samenstelling.', 'vb-intensive': 'Een vaste woordgroep moet je leren of opzoeken.', 'vb-hotel': 'Geen accent nodig; het verschil staat bij café.', 'zo-doe-je-het': 'De stappen lopen de groepen één voor één na.' }),
  vervolg: [{ naar: 'engelse-werkwoorden.html?tab=uitleg', tekst: 'Engelse werkwoorden', waarom: 'Daar vervoeg je werkwoorden uit het Engels.' }]
}
