/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('fr');

export default {
  wat: {
    snap: P(`Waarom ${e("j'ai")} en niet ${e('je ai')}? Zeg ${e('je ai')} maar eens hardop. Je mond moet twee klinkers achter elkaar maken, en dat hapert.`, `Het Frans lost dat op. De ${e('e')} van ${e('je')} valt weg en er komt een komma boven de regel: ${e("j'ai")}. Het klinkt als één woord: <i>zjee</i>.`)
      + anim('fr-av-jai', 'De e van je botst op de a van ai en valt weg.', [
        ['Je + ai: twee klinkers naast elkaar.', { ...Z(45, 'j +e*2 ai*3'), m: ['mond', 180, 160, { z: 1.6 }] }],
        ['Ze botsen. Dat zegt niet lekker.', { ...Z(45, 'j +e*2 +ai*3'), m: ['mond', 180, 160, { z: 1.6, open: 1 }], k: ['kruis', 240, 160] }],
        ["De e valt weg: j'ai.", { ...Z(45, "j:j' +ai*3"), m: ['mond', 180, 160, { z: 1.6 }], k: ['vink', 240, 160] }]
      ]),
    voorkennis: [{ naar: 'etre.html?tab=uitleg', tekst: 'être: je suis, tu es, il est …', waarom: 'Daar leer je je, tu, il en de andere personen.' }]
  },
  'vb-ont': {
    snap: P(`${e('Ont')} en ${e('sont')} schelen maar één letter. ${e('Ont')} is <b>hebben</b>. ${e('Sont')} is <b>zijn</b>.`, `Vul het Nederlands in. ${e('Ils ont un vélo')}: zij <b>hebben</b> een fiets. ${e('Ils sont petits')}: zij <b>zijn</b> klein.`)
      + anim('fr-av-ont', 'Met ont hebben twee mensen een fiets, met sont zijn ze klein.', [
        ['Ils … un vélo. Zij hebben een fiets.', { ...Z(45, 'ils …*g un_vélo'), a: ['pop', 80, 180], b: ['pop', 115, 180, { k: 4 }], f: ['fiets', 240, 180, { z: 1.6 }] }],
        ['Hebben is ont.', { ...Z(45, 'ils …:ont*2^hebben un_vélo'), a: ['pop', 80, 180], b: ['pop', 115, 180, { k: 4 }], f: ['fiets', 170, 180, { z: 1.6 }] }],
        ['Zij zijn klein. Zijn is sont, met een s.', { ...Z(45, 'ils …:sont*3^zijn un_vélo:petits'), a: ['pop', 160, 180, { z: .6 }], b: ['pop', 190, 180, { k: 4, z: .6 }], c: ['boom', 260, 180, { z: 2 }] }]
      ])
  },
  'vb-j-ai-2': {
    snap: P(`Elk jaar krijg je er een jaar bij, alsof je ze spaart. In het Frans <b>heb</b> je dus jaren: ${e("J'ai dix ans.")} Ik heb tien jaren.`, `Dat geldt ook voor honger en dorst. ${e("J'ai soif")} is letterlijk: ik heb dorst. Dat zeg je in het Nederlands net zo.`)
      + anim('fr-av-jaren', 'Een kind verzamelt jaren, elk jaar een ster.', [
        ["J'ai un an. Je hebt één jaar.", { ...Z(45, "j'ai*1 n:un an"), p: ['pop', 80, 182, { z: .6 }], s1: ['ster', 170, 180] }],
        ["J'ai trois ans. Je hebt er al drie.", { ...Z(45, "j'ai*1 n:trois an +s"), p: ['pop', 80, 182, { z: .8 }], s1: ['ster', 170, 180], s2: ['ster', 212, 180], s3: ['ster', 254, 180] }],
        ["J'ai cinq ans. Je hebt jaren. Je bent ze niet.", { ...Z(45, "j'ai*1 n:cinq an +s"), p: ['pop', 80, 182], s1: ['ster', 170, 180], s2: ['ster', 212, 180], s3: ['ster', 254, 180], s4: ['ster', 191, 135], s5: ['ster', 233, 135] }]
      ])
  },
  ...geen({ 'vb-j-ai': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-a': 'De vorm komt rechtstreeks uit de tabel.', 'vb-avons': 'De vorm komt rechtstreeks uit de tabel.', 'vb-as': 'Hoe oud ben je werkt als ik ben dertien jaar; de hulp staat bij dat voorbeeld.', 'zo-doe-je-het': 'Korte stappen; de lastige punten staan bij de voorbeelden.' }),
  vervolg: [{ naar: 'passe-compose-avoir.html?tab=uitleg', tekst: 'Passé composé met avoir', waarom: 'Daar gebruik je avoir om over vroeger te vertellen.' }]
}
