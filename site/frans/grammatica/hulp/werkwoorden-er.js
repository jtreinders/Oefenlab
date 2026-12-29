/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, T, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('fr');

export default {
  wat: {
    snap: P(`Zie de stam als een steel en de uitgang als een opzetstuk. Van ${e('danser')} haal je ${e('-er')} af. De steel ${e('dans-')} blijft altijd hetzelfde.`, `Bij elke persoon klik je een ander opzetstuk vast: ${e('je danse, tu danses, nous dansons')}.`)
      + anim('fr-er-klik', 'Van danser gaat er eraf. Bij elke persoon klikt een andere uitgang vast.', [
        ['Danser: haal -er eraf.', { ...Z(45, 'dans*3 +er*5'), p: ['pop', 150, 182, { arm: 1 }], g: ['geluid', 190, 170] }],
        ['Tu? Klik -es vast.', { ...Z(45, 'tu dans*3 +er:es*2'), p: ['pop', 150, 182, { arm: 1, k: 4 }], g: ['geluid', 190, 170] }],
        ['Nous? Klik -ons vast.', { ...Z(45, 'tu:nous dans*3 +er:ons*2'), p: ['pop', 150, 182, { arm: 1, k: 4 }], q: ['pop', 190, 182, { arm: 1 }], g: ['geluid', 230, 170] }]
      ]),
    voorkennis: [{ naar: 'etre.html?tab=uitleg', tekst: 'être: je suis, tu es, il est …', waarom: 'Daar leer je je, tu, il en de andere personen.' }]
  },
  'vb-ecoutent': {
    snap: P(`Je oor bedriegt je. ${e('Je danse, tu danses, ils dansent')}: je hoort drie keer precies hetzelfde. De uitgangen ${e('-e, -es')} en ${e('-ent')} zijn stil.`, `Luister dus niet, maar kijk naar het onderwerp. Staat er ${e('ils')} of zijn het er meer? Schrijf ${e('-ent')}, ook al hoor je niets.`)
      + anim('fr-er-stil', 'Danse, danses en dansent klinken hetzelfde, maar je schrijft ze anders.', [
        ['Je danse. Je hoort ongeveer: dans.', { ...Z(45, 'je dans*3 +e*5'), o: ['oor', 110, 175, { z: 1.4 }], g: ['geluid', 150, 175] , t: T(230, 160, '“dans”', { m: 22 }) }],
        ['Tu danses. Je hoort hetzelfde.', { ...Z(45, 'je:tu dans*3 +e:es*5'), o: ['oor', 110, 175, { z: 1.4 }], g: ['geluid', 150, 175], t: T(230, 160, '“dans”', { m: 22 }) }],
        ['Ils dansent. Weer hetzelfde. Kijk dus naar ils.', { ...Z(45, 'je:ils*2 dans*3 +e:ent*2'), o: ['oor', 110, 175, { z: 1.4 }], g: ['geluid', 150, 175], t: T(230, 160, '“dans”', { m: 22 }) }]
      ])
  },
  ...geen({ 'vb-parle': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-regardes': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-habitons': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'zo-doe-je-het': 'Drie korte stappen; ze staan in beeld bij de uitleg bovenaan.' }),
  vervolg: [{ naar: 'werkwoorden-ir-re.html?tab=uitleg', tekst: 'Werkwoorden op -ir en -re', waarom: 'De twee andere groepen, met eigen uitgangen.' }]
}
