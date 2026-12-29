/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen } from '../../../gedeeld/taalbeeld.js';

export default {
  wat: { voorkennis: [{ naar: 'pv-tegenwoordige-tijd.html?tab=uitleg', tekst: 'Persoonsvorm: tegenwoordige tijd', waarom: 'Daar leer je eerst de gewone regel.' }],
    snap: P('Bij een gewoon werkwoord krijgt <i>hij</i> een t: hij loop<b>t</b>. Bij deze werkwoorden niet: hij <b>wil</b>, hij <b>kan</b>, hij <b>mag</b>, hij <b>zal</b>. De ik-vorm en de hij-vorm zijn gelijk.', 'Dus niet <i>hij wilt</i>. Zeg <i>ik wil, hij wil</i> een paar keer achter elkaar. Dan blijft het hangen.')
      + anim('nl-ow-wil', 'Hij loopt heeft een t, hij wil niet.', [
        ['Gewoon werkwoord: hij loopt, met een t.', { ...Z(45, 'hij loop*3 +t*2'), p: ['pop', 140, 182] }],
        ['Komt er bij willen ook een t?', { ...Z(45, 'hij wil*3 +t:…*g'), p: ['pop', 140, 182, { wijst: 1 }], i: ['ijs', 220, 180, { z: 1.3 }] }],
        ['Nee. Ik wil, hij wil. Precies gelijk.', { ...Z(45, 'hij wil*3'), ...Z(90, 'ik wil2:wil*3'), p: ['pop', 140, 182, { wijst: 1 }], i: ['ijs', 220, 180, { z: 1.3 }] }]
      ])
  },
  'vb-kun': {
    snap: P('<i>Jij kunt het.</i> Draai de zin om: <i>Kun jij het?</i> Zodra <i>jij</i> naar achteren gaat, valt de t eraf.', 'Dat gaat bij gewone werkwoorden net zo: <i>jij loopt</i>, maar <i>loop jij?</i> Alleen <i>hij</i> doet hier niet aan mee.')
      + anim('nl-ow-kun', 'Jij springt achter kun en de t valt weg.', [
        ['Jij kunt dansen. Jij staat vooraan: met een t.', { ...Z(45, 'jij*2 kun*3 +t*4 dansen'), p: ['pop', 180, 182, { arm: 1 }], g: ['geluid', 215, 170] }],
        ['Maak er een vraag van. Jij springt naar achteren.', { ...Z(45, 'kun*3 +t*4 jij*2 dansen'), p: ['pop', 180, 182], v: ['vraag', 225, 160] }],
        ['De t valt weg: Kun jij dansen?', { ...Z(45, 'kun*3 jij*2 dansen +?*t'), p: ['pop', 180, 182], v: ['vraag', 225, 160] }]
      ])
  },
  ...geen({ 'vb-ben': 'De vorm komt rechtstreeks uit de tabel.', 'vb-heeft': 'De vorm komt rechtstreeks uit de tabel.', 'vb-kunt': 'Wat er gebeurt als jij achteraan staat, zie je bij kun.', 'vb-wilden': 'De vorm komt rechtstreeks uit de tabel.', 'vb-mag': 'De vorm komt rechtstreeks uit de tabel.', 'vb-kocht': 'De vorm komt rechtstreeks uit de tabel.', 'zo-doe-je-het': 'De stappen wijzen de weg in de tabel.', boom: 'De beslisboom is zelf al hulp in kleine stappen.' }),
  vervolg: [{ naar: 'sterk-zwak.html?tab=uitleg', tekst: 'Sterk of zwak?', waarom: 'Daar leer je hoe een werkwoord in de verleden tijd verandert.' }]
}
