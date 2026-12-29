/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen } from '../../../gedeeld/taalbeeld.js';

export default {
  wat: { voorkennis: [{ naar: 'samengestelde-zin.html?tab=uitleg', tekst: 'Samengestelde zin', waarom: 'Daar leer je wat een hoofdzin en een bijzin zijn.' }],
    snap: P('Een zinsdeel is een stoel in de zin. Op de stoel van het lijdend voorwerp kan één woord zitten: <i>Ik weet <b>het</b>.</i> Maar er past ook een hele zin op: <i>Ik weet <b>dat de winkel dicht is</b>.</i>', 'De stoel blijft dezelfde. Alleen wie erop zit, is groter geworden. Vervang de bijzin dus door <i>het, hij</i> of <i>dan</i>. Dan zie je welke stoel het is.')
      + anim('nl-zz-stoel', 'Op de stoel van het lijdend voorwerp past een woord, maar ook een hele zin.', [
        ['Ik weet het. Het = lijdend voorwerp.', { ...Z(45, 'ik weet x:het*2'), a: ['stoel', 180, 182, { z: 1.4 }] }],
        ['Er gaat iets groters op die stoel zitten.', { ...Z(45, 'ik weet x:…*g'), a: ['stoel', 180, 182, { z: 1.4 }] }],
        ['Een hele zin, zelfde stoel: een lv-zin.', { ...Z(45, 'ik weet x:dat_de_winkel_dicht_is*2'), a: ['stoel', 180, 182, { z: 1.4 }], v: ['vink', 250, 160] }]
      ])
  },
  ...geen({ 'vb-wie': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-dat': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-als': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'zo-doe-je-het': 'De stappen zijn klein; het vervangen staat in beeld bij de uitleg.' }),
  vervolg: [{ naar: 'leestekens.html?tab=uitleg', tekst: 'Komma, dubbele punt en aanhalingstekens', waarom: 'Daar leer je waar de komma komt tussen twee zinnen.' }]
}
