/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen } from '../../../gedeeld/taalbeeld.js';

export default {
  'vb-regent': { voorkennis: [{ naar: 'hoofdletters-leestekens.html?tab=uitleg', tekst: 'Hoofdletters en leestekens', waarom: 'Daar leer je eerst de punt, het vraagteken en de hoofdletter.' }],
    snap: P('Twee persoonsvormen naast elkaar zijn als twee auto\'s op een kruispunt. Ze horen elk bij een andere zin. De <b>komma</b> is het stoplicht: even wachten, dan de volgende.', '<i>Wie wint<b>,</b> krijgt een beker.</i> Bij <i>wint</i> hoort: wie wint. Bij <i>krijgt</i> hoort: krijgt een beker.')
      + anim('nl-lt-stop', 'Tussen wint en krijgt komt een komma.', [
        ['Wie wint krijgt een beker. Zoek de persoonsvormen.', { ...Z(45, 'wie wint*2 krijgt*3 een_beker'), b: ['beker', 180, 182, { z: 1.4 }] }],
        ['Wint en krijgt staan naast elkaar. Ze botsen.', { ...Z(45, 'wie wint*2 +krijgt*3 een_beker'), b: ['beker', 180, 182, { z: 1.4 }], k: ['kruis', 170, 100] }],
        ['Een komma ertussen: Wie wint, krijgt een beker.', { ...Z(45, 'wie wint*2 +,*4 krijgt*3 een_beker'), b: ['beker', 240, 182, { z: 1.4 }], p: ['pop', 190, 182, { arm: 1 }] }]
      ])
  },
  'vb-ik': {
    snap: P('Zie de aanhalingstekens als een tekstballon in een strip. Alles wat iemand <b>echt zegt</b>, staat in de ballon: <i>Eva riep: ‘Wacht op mij!’</i>', 'Vertel je het na? Dan is er geen ballon en zijn er geen aanhalingstekens: <i>Eva riep dat we moesten wachten.</i>')
      + anim('nl-lt-ballon', 'Wat Eva echt zegt, staat in een tekstballon en tussen aanhalingstekens.', [
        ['Eva roept iets. Het staat in de ballon.', { ...Z(40, 'Eva riep …*g'), p: ['pop', 130, 184, { k: 6 }], b: ['ballon', 142, 140, { t: 'Wacht op mij!' }] }],
        ['Letterlijk: dubbele punt en aanhalingstekens.', { ...Z(40, 'Eva riep +:*4 ‘Wacht_op_mij!’*2'), p: ['pop', 130, 184, { k: 6 }], b: ['ballon', 142, 140, { t: 'Wacht op mij!' }] }],
        ['Navertellen: geen ballon, geen aanhalingstekens.', { ...Z(40, 'Eva riep dat we_moesten_wachten*5'), p: ['pop', 130, 184, { k: 6 }] }]
      ])
  },
  ...geen({ wat: 'Drie tekens, elk met een eigen voorbeeld; de lastige hebben daar hulp.', 'vb-trein': 'Hier mag het allebei; dat staat er al.', 'vb-landen': 'De dubbele punt kondigt iets aan; dat staat er al.', 'vb-elektriciteit': 'Een woord dat je zelf bedoelt; dat staat er al.', 'zo-doe-je-het': 'De stappen zijn vragen die je één voor één beantwoordt.' }),
  vervolg: [{ naar: 'zinsopbouw.html?tab=uitleg', tekst: 'Zinsopbouw en zinslengte', waarom: 'Daar kies je zelf tussen korte en lange zinnen.' }]
}
