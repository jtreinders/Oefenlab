/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen } from '../../../gedeeld/taalbeeld.js';

export default {
  wat: { voorkennis: [{ naar: '../grammaticalab/werkwoord.html?tab=uitleg', tekst: 'Werkwoord', waarom: 'Daar leer je hoe je een werkwoord herkent.' }],
    snap: P('Drie soorten, drie banen. Het <b>zelfstandig werkwoord</b> doet het echte werk: <i>zwemmen, koken</i>. Het <b>hulpwerkwoord</b> is de assistent: het helpt en kan niet alleen. Het <b>koppelwerkwoord</b> is de lijm: het plakt een eigenschap aan het onderwerp.', 'Kijk dus altijd wat het werkwoord <b>in deze zin</b> doet.')
      + anim('nl-sw-banen', 'Koken doet het werk, wil helpt en is plakt.', [
        ['Omar kookt: het echte werk.', { ...Z(45, 'Omar kookt*3'), p: ['pop', 130, 182], a: ['taart', 200, 182, { z: 1.2 }] }],
        ['Omar wil koken: wil helpt.', { ...Z(45, 'Omar wil*4 koken*3'), p: ['pop', 130, 182, { wijst: 1 }], a: ['taart', 200, 182, { z: 1.2 }] }],
        ['Omar is trots: is plakt trots aan Omar.', { ...Z(45, 'Omar +is*2 +trots'), p: ['pop', 130, 182, { arm: 1 }], l: ['lijm', 220, 182, { z: 1.2 }] }]
      ])
  },
  'vb-is-2': {
    snap: P('<i>Zijn</i> speelt drie rollen. Kijk wat erachter staat. Een <b>eigenschap</b>: <i>Nina is blij</i>, koppelwerkwoord. Een <b>voltooid deelwoord</b>: <i>Nina is vertrokken</i>, hulpwerkwoord.', 'Een <b>plaats</b>: <i>Nina is in het park</i>. Dan betekent <i>is</i> iets als <i>bevindt zich</i>. Dat is een eigen betekenis: zelfstandig werkwoord.')
      + anim('nl-sw-zijn', 'Is bij een eigenschap, een voltooid deelwoord en een plaats.', [
        ['Een eigenschap: koppelwerkwoord.', { ...Z(45, 'Nina is*2 x:blij'), p: ['pop', 100, 182, { k: 6, arm: 1 }] }],
        ['Een voltooid deelwoord: hulpwerkwoord.', { ...Z(45, 'Nina is*4 x:vertrokken*4'), p: ['pop', 190, 182, { k: 6 }], q: ['pijl', 105, 165, { dx: 60, dy: 0 }] }],
        ['Een plaats: zelfstandig werkwoord.', { ...Z(45, 'Nina is*3 x:in_het_park'), p: ['pop', 250, 182, { k: 6 }], a: ['boom', 300, 182, { z: 1.4 }], b: ['bloem', 205, 182] }]
      ])
  },
  ...geen({ 'vb-heb': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-is': 'De drie rollen van zijn staan bij het volgende voorbeeld.', 'vb-worden': 'De twee rollen van worden staan bij Naamwoordelijk gezegde.', 'vb-wordt': 'De twee rollen van worden staan bij Naamwoordelijk gezegde.', 'zo-doe-je-het': 'De stappen zijn vragen; in beeld staan ze bij de uitleg.' }),
  vervolg: [{ naar: 'naamwoordelijk-gezegde.html?tab=uitleg', tekst: 'Naamwoordelijk gezegde', waarom: 'Daar gebruik je het koppelwerkwoord.' }]
}
