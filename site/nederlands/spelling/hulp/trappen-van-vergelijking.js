/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen } from '../../../gedeeld/taalbeeld.js';

export default {
  'vb-als': { voorkennis: [{ naar: 'bijvoeglijk-naamwoord.html?tab=uitleg', tekst: 'Bijvoeglijk naamwoord', waarom: 'Daar leer je eerst hoe je een bijvoeglijk naamwoord schrijft.' }],
    snap: P('Zet twee dingen naast elkaar. Zijn ze <b>gelijk</b>? Dan <i>als</i>: <i>even zwaar als, net zo oud als</i>. Is er een <b>verschil</b>? Dan <i>dan</i>: <i>zwaarder dan, ouder dan</i>.', 'Ezelsbrug: hoor je <b>-er</b> aan het eind? Dan volgt er <i>dan</i>. Ook bij <i>anders</i>: anders <b>dan</b> ik dacht.')
      + anim('nl-tv-hoog', 'Even hoog als bij gelijk, hoger dan bij verschil.', [
        ['Twee bomen, gelijk: even groot als.', { ...Z(45, 'even*4 groot als*4'), a: ['boom', 130, 182, { z: 1.6 }], b: ['boom', 230, 182, { z: 1.6 }], l: ['lijn', 90, 111, { dx: 180, dy: 0 }] }],
        ['Eén boom groeit. Nu is er een verschil.', { ...Z(45, 'groot +er*2 …*g'), a: ['boom', 130, 182, { z: 2.4 }], b: ['boom', 250, 182, { z: 1.3 }] }],
        ['Groter: je hoort -er. Dus dan.', { ...Z(45, 'groot +er*2 …:dan*2'), a: ['boom', 130, 182, { z: 2.4 }], b: ['boom', 250, 182, { z: 1.3 }] }]
      ], { hoog: 200 })
  },
  'vb-ik': {
    snap: P('De zin stopt te vroeg. Er hoort nog een werkwoord achter. Denk het erbij: <i>Yara is langer dan ik <b>ben</b>.</i> Dat klinkt goed. <i>Langer dan mij ben</i> klinkt gek.', 'Dus: <i>langer dan <b>ik</b></i>. Zo gaat het ook met <i>hij</i> en <i>zij</i>: ouder dan <b>hij</b> (is).')
      + anim('nl-tv-ik', 'Achter langer dan ik hoort ben. Daarom is het ik en niet mij.', [
        ['Yara is langer dan … ik of mij?', { ...Z(45, 'Yara is langer dan x:…*g'), a: ['pop', 130, 184, { k: 6, z: 1.6 }], b: ['pop', 220, 184, { z: 1.1 }] }],
        ['Denk er ben achter. Mij ben? Nee.', { ...Z(45, 'Yara is langer dan x:mij*2 ben*5'), a: ['pop', 130, 184, { k: 6, z: 1.6 }], b: ['pop', 220, 184, { z: 1.1 }], k: ['kruis', 270, 100] }],
        ['Ik ben. Dat klopt: langer dan ik.', { ...Z(45, 'Yara is langer dan x:ik*4 ben*5'), a: ['pop', 130, 184, { k: 6, z: 1.6 }], b: ['pop', 220, 184, { z: 1.1, arm: 1 }], k: ['vink', 270, 100] }]
      ])
  },
  ...geen({ wat: 'De drie trappen staan duidelijk in de tabel.', 'vb-dieper': 'De keuze tussen als en dan staat bij het voorbeeld met even hoog.', 'vb-duurder': 'Een vaste regel voor woorden op een r; dat staat er al.', 'vb-diepst': 'Een vaste regel; dat staat er al.', 'zo-doe-je-het': 'De stappen horen bij de voorbeelden; daar staat de hulp.' }),
  vervolg: [{ naar: 'stijlfouten.html?tab=uitleg', tekst: 'Stijlfouten', waarom: 'Daar haal je veelgemaakte fouten uit een zin.' }]
}
