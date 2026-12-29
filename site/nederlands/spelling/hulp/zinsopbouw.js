/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen } from '../../../gedeeld/taalbeeld.js';

export default {
  wat: { voorkennis: [{ naar: 'volledige-zinnen.html?tab=uitleg', tekst: 'Volledige zinnen', waarom: 'Daar leer je wanneer een zin af is.' }],
    snap: P('De persoonsvorm staat vast op <b>plek 2</b>, als een paal in de grond. De andere delen draaien eromheen. <i>Finn leest vaak een boek. Vaak leest Finn een boek.</i>', 'Beginnen met het onderwerp heet OPA. Iets anders vooraan heet APO: dan schuift het onderwerp achter de paal. Zo klinkt je tekst afwisselend.')
      + anim('nl-zo-paal', 'Leest blijft op plek 2 staan. De andere delen wisselen van plek.', [
        ['OPA: het onderwerp vooraan.', { ...Z(45, 'finn:Finn*3 leest*2 vaak een_boek'), a: ['boek', 180, 178, { z: 1.4 }], p: ['pijl', 143, 110, { dx: 0, dy: -38 }] }],
        ['Zet vaak vooraan. Leest blijft op plek 2.', { ...Z(45, 'vaak*4 leest*2 finn:Finn*3 een_boek'), a: ['boek', 180, 178, { z: 1.4 }], p: ['pijl', 143, 110, { dx: 0, dy: -38 }] }],
        ['Een vraag: nu gaat leest zelf naar voren.', { ...Z(45, 'leest*2 finn:Finn*3 vaak een_boek +?*t'), a: ['boek', 180, 178, { z: 1.4 }], v: ['vraag', 260, 165] }]
      ])
  },
  ...geen({ 'vb-om': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-vertrekt': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-regent': 'Tel de persoonsvormen; dat staat er al.', 'zo-doe-je-het': 'De stappen zijn klein; in beeld staan ze bij de uitleg.' }),
  vervolg: [{ naar: 'beter-formuleren.html?tab=uitleg', tekst: 'Beter formuleren', waarom: 'Daar maak je je zinnen korter en duidelijker.' }]
}
