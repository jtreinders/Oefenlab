/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen } from '../../../gedeeld/taalbeeld.js';

export default {
  wat: { voorkennis: [{ naar: '../grammaticalab/bijvoeglijk-naamwoord.html?tab=uitleg', tekst: 'Bijvoeglijk naamwoord', waarom: 'Daar leer je welk woord iets vertelt over een zelfstandig naamwoord.' }],
    snap: P('Zie de kern als een kapstok. De bijvoeglijke bepalingen zijn de jassen die eraan hangen. Haal je de jassen weg, dan blijft de kapstok staan en klopt de zin nog steeds.', '<i>De <b>gele</b> bus <b>uit Zwolle</b> stopt.</i> Haal weg wat extra is: <i>De bus stopt.</i> De kern is dus <i>bus</i>.')
      + anim('nl-bb-kapstok', 'Gele en uit Zwolle gaan weg. De bus stopt blijft over.', [
        ['De gele bus uit Zwolle stopt.', { ...Z(45, 'de gele*2 bus*3 uit_Zwolle*2 stopt'), a: ['bus', 180, 182, { z: 1.6 }] }],
        ['Haal weg wat extra is.', { ...Z(45, 'de bus*3 stopt'), ...Z(90, 'gele*2 uit_Zwolle*2'), a: ['bus', 180, 182, { z: 1.4 }] }],
        ['De bus stopt. De zin klopt nog. Bus is de kern.', { ...Z(45, 'de bus*3 stopt'), a: ['bus', 180, 182, { z: 1.6 }], k: ['vink', 270, 160] }]
      ])
  },
  ...geen({ 'vb-enorme': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-oude': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-naar': 'Achter de kern: het verschil met een los zinsdeel staat bij Zo doe je het.' }),
  'zo-doe-je-het': {
    snap: P('<i>In de boom</i> kan twee dingen zijn. Probeer het <b>vooraan</b> te zetten. <i>De vogel zit in de boom.</i> Wordt: <i>In de boom zit de vogel.</i> Dat kan. Het is een eigen zinsdeel.', '<i>De vogel in de boom zingt.</i> Hier zegt het <b>welke</b> vogel. Het blijft aan <i>vogel</i> vastzitten: een bijvoeglijke bepaling.')
      + anim('nl-bb-boom', 'In de boom kan los vooraan staan, of vastzitten aan de vogel.', [
        ['De vogel zit in de boom.', { ...Z(40, 'de_vogel*3 zit in_de_boom*2'), b: ['boom', 230, 182, { z: 1.7 }], v: ['vogel', 230, 118] }],
        ['Vooraan zetten lukt: een eigen zinsdeel.', { ...Z(40, 'in_de_boom*2 zit de_vogel*3'), b: ['boom', 230, 182, { z: 1.7 }], v: ['vogel', 230, 118] }],
        ['Welke vogel zingt? Die in de boom. Nu zit het vast.', { ...Z(40, 'de_vogel*3 +in_de_boom*2 zingt'), b: ['boom', 230, 182, { z: 1.7 }], v: ['vogel', 230, 118], w: ['vogel', 90, 182, { k: 5 }], g: ['geluid', 268, 115] }]
      ])
  },
  vervolg: [{ naar: 'bijvoeglijke-bijzin.html?tab=uitleg', tekst: 'Bijvoeglijke bijzin', waarom: 'Daar vertelt een hele bijzin iets over een woord.' }]
}
