/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen } from '../../../gedeeld/taalbeeld.js';

export default {
  'vb-zonnetje': { voorkennis: [{ naar: 'meervouden.html?tab=uitleg', tekst: 'Meervouden', waarom: 'Daar oefen je eerst met dubbele letters en open lettergrepen.' }],
    snap: P('Zie de n als een muurtje achter de o. <i>Zon</i>: de o is kort. Bij <i>pannetje, sterretje, balletje</i> gaat het net zo. Er staan steeds <b>twee</b> medeklinkers, anders wordt de klank ervoor lang.', '<i>Baletje</i> met één l zou klinken als <i>baaletje</i>. Dat bedoel je niet.')
      + anim('nl-vk-bal', 'Bal wordt balletje, met twee keer een l.', [
        ['Een bal. De a is kort.', { ...Z(45, 'ba*3 +l*2'), a: ['bal', 180, 182, { z: 2 }] }],
        ['Met één l: ba-letje. Dat klinkt als baaletje.', { ...Z(45, 'ba*3 l*2 +etje'), a: ['bal', 180, 182, { z: 1 }], k: ['kruis', 250, 160] }],
        ['Twee l’en houden de a kort: balletje.', { ...Z(45, 'ba*3 +l2:l*4 l*2 +etje'), a: ['bal', 180, 182, { z: 1 }], k: ['vink', 250, 160] }]
      ])
  },
  'vb-fotootje': {
    snap: P('In <i>auto</i> staat de o achteraan. Daar klinkt hij vanzelf lang. Zet je er <i>tje</i> achter, dan komt de t eraan vast: <i>autotje</i>. Nu lijkt de o kort, zoals in <i>potje</i>.', 'Schrijf hem daarom dubbel: <i>aut<b>oo</b>tje</i>. Dan blijft de klank lang.')
      + anim('nl-vk-auto', 'Auto wordt autootje, met dubbel o.', [
        ['Auto. De o klinkt lang.', { ...Z(45, 'aut*3 +o*2'), a: ['auto', 180, 182, { z: 2 }] }],
        ['Autotje lijkt op potje. De o wordt kort.', { ...Z(45, 'aut*3 +o*2 +tje'), a: ['auto', 180, 182, { z: 1 }], k: ['kruis', 250, 160] }],
        ['Een extra o houdt hem lang: autootje.', { ...Z(45, 'aut*3 +o*2 +o2:o*4 +tje'), a: ['auto', 180, 182, { z: 1 }], k: ['vink', 250, 160] }]
      ])
  },
  ...geen({ wat: 'De regels staan kort in de tabel; de lastige hebben hulp bij het voorbeeld.', 'vb-stoeltje': 'Je hoort gewoon -tje; dat staat er al.', 'vb-kettinkje': 'Een vaste regel voor woorden op -ng; dat staat er al.', 'vb-blaadje': 'Een klein groepje woorden om te onthouden; dat staat er al.', 'zo-doe-je-het': 'De stappen horen bij de voorbeelden; daar staat de hulp.' }),
  vervolg: [{ naar: 'woordvorming.html?tab=uitleg', tekst: 'Woordvorming', waarom: 'Daar maak je nieuwe woorden met een stukje ervoor of erachter.' }]
}
