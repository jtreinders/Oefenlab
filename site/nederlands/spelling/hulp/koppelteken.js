/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen } from '../../../gedeeld/taalbeeld.js';

export default {
  'vb-zee-egel': { voorkennis: [{ naar: 'aan-elkaar-of-los.html?tab=uitleg', tekst: 'Aan elkaar of los?', waarom: 'Daar leer je eerst welke woorden je aan elkaar schrijft.' }],
    snap: P('Lees <i>zeeegel</i> eens snel. Je struikelt. Je ogen zien drie e\'s en weten niet waar het ene woord ophoudt. De klinkers botsen.', 'Zet er een streepje tussen als een hekje: <i>zee-eend</i>. Nu zie je meteen: zee en eend.')
      + anim('nl-kt-hek', 'Tussen zee en eend komt een streepje, omdat de klinkers botsen.', [
        ['Zee en eend: twee woorden.', { ...Z(45, 'zee*3 eend*2'), a: ['vogel', 180, 178, { z: 1.4, k: 2 }], g: ['lijn', 100, 180, { dx: 160, dy: 0 }] }],
        ['Aan elkaar: zeeeend. Vier e’s! De klinkers botsen.', { ...Z(45, 'zee*3 +eend*2'), a: ['vogel', 180, 178, { z: 1.4, k: 2 }], g: ['lijn', 100, 180, { dx: 160, dy: 0 }], k: ['kruis', 260, 120] }],
        ['Een streepje ertussen: zee-eend.', { ...Z(45, 'zee*3 +-*4 +eend*2'), a: ['vogel', 180, 178, { z: 1.4, k: 2 }], g: ['lijn', 100, 180, { dx: 160, dy: 0 }], k: ['vink', 260, 120] }]
      ])
  },
  'vb-in': {
    snap: P('Je wilt niet twee keer hetzelfde schrijven. <i>Appelsap en perensap</i>: het stuk <i>sap</i> staat er dubbel. Laat het bij de eerste weg. Het streepje houdt de plek bezet: <i>appel- en perensap</i>.', 'Zie het streepje als een jas over een stoel: hier hoort nog iets.')
      + anim('nl-kt-sap', 'Het eerste stuk sap valt weg. Op die plek komt een streepje.', [
        ['Appelsap en perensap. Twee keer sap.', { ...Z(45, 'appel +sap*2 en peren +sap2:sap*2'), a: ['appel', 90, 180], b: ['peer', 270, 180], g: ['glas', 180, 182, { z: 1.2, k: 2 }] }],
        ['De eerste keer mag sap weg.', { ...Z(45, 'appel +sap:…*g en peren +sap2:sap*2'), a: ['appel', 90, 180], b: ['peer', 270, 180], g: ['glas', 180, 182, { z: 1.2, k: 2 }] }],
        ['Het streepje houdt de plek bezet: appel- en perensap.', { ...Z(45, 'appel +sap:-*4 en peren +sap2:sap*2'), a: ['appel', 90, 180], b: ['peer', 270, 180], g: ['glas', 180, 182, { z: 1.2, k: 2 }] }]
      ])
  },
  ...geen({ wat: 'De twee streepjes hebben elk hulp bij het voorbeeld.', 'vb-rijexamen': 'Geen botsing, dus geen streepje; het botsen staat bij zee-egel.', 'vb-noord-italie': 'Een vaste regel voor windrichting en plaats; dat staat er al.', 'vb-hoge': 'Een heel woord weglaten geeft geen streepje; dat staat er al.', 'zo-doe-je-het': 'De stappen sluiten één voor één een geval uit.' }),
  vervolg: [{ naar: 'leenwoorden.html?tab=uitleg', tekst: 'Leenwoorden', waarom: 'Daar schrijf je woorden als back-up.' }]
}
