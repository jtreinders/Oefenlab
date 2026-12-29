/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, vloer } from '../../../gedeeld/taalbeeld.js';

export default {
  wat: { voorkennis: [{ naar: 'soorten-werkwoorden.html?tab=uitleg', tekst: 'Soorten werkwoorden', waarom: 'Daar leer je wat een koppelwerkwoord is.' }],
    snap: P('Vervang het werkwoord door <b>=</b>. <i>De lucht is grijs</i> wordt: lucht <b>=</b> grijs. Dat klopt! Dan is het een naamwoordelijk gezegde.', '<i>De lucht trekt open.</i> Lucht = open? Nee, er <b>gebeurt</b> iets. Dan is het een werkwoordelijk gezegde.')
      + anim('nl-ng-is', 'Bij is kun je een isgelijkteken zetten. Bij rolt gebeurt er iets.', [
        ['De bal is rood.', { ...Z(45, 'de_bal*3 is*2 rood*2'), a: ['bal', 180, 182, { z: 2, k: '#e0594f' }] }],
        ['Bal = rood. Dat klopt: naamwoordelijk gezegde.', { ...Z(45, 'de_bal*3 is:=*2 rood*2'), a: ['bal', 180, 182, { z: 2, k: '#e0594f' }], k: ['vink', 250, 160] }],
        ['De bal rolt weg. Er gebeurt iets: werkwoordelijk.', { ...Z(45, 'de_bal*3 rolt*4 weg'), a: ['bal', 310, 182, { z: 1.4, k: '#e0594f', rot: 400 }], ...vloer(184) }]
      ])
  },
  'vb-wordt': {
    snap: P('<i>Worden</i> heeft twee gezichten. <i>De thee wordt koud.</i> Thee = koud, straks. Dat is een eigenschap: naamwoordelijk.', '<i>De thee wordt gedronken.</i> Hier doet <b>iemand</b> iets met de thee. <i>Gedronken</i> is een werkwoord, geen eigenschap. Dus werkwoordelijk.')
      + anim('nl-ng-worden', 'De deur wordt groen is een eigenschap. De deur wordt geopend is een handeling.', [
        ['Wordt … Wat komt erachter?', { ...Z(45, 'de_deur*3 wordt*2 …*g'), a: ['deur', 180, 184, { z: 1.8 }] }],
        ['Groen is een eigenschap: naamwoordelijk.', { ...Z(45, 'de_deur*3 wordt*2 …:groen*2'), a: ['deur', 180, 184, { z: 1.8, k: 4 }] }],
        ['Geopend: iemand doet iets. Werkwoordelijk.', { ...Z(45, 'de_deur*3 wordt*4 …:geopend*4'), a: ['deur', 180, 184, { z: 1.8, k: 4, open: 1 }], p: ['pop', 100, 184, { wijst: 1 }] }]
      ])
  },
  ...geen({ 'vb-is': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-wil': 'De hulpwerkwoorden horen bij het gezegde; dat staat er al.', 'vb-zijn': 'Een plaats is geen eigenschap; dat staat er al.', 'zo-doe-je-het': 'De stappen zijn vragen; in beeld staan ze bij de uitleg en bij wordt.' }),
  vervolg: [{ naar: 'samengestelde-zin.html?tab=uitleg', tekst: 'Samengestelde zin', waarom: 'Daar ontleed je zinnen met meer dan één gezegde.' }]
}
