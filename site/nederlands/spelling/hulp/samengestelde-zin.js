/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, vloer } from '../../../gedeeld/taalbeeld.js';

export default {
  wat: { voorkennis: [{ naar: '../grammaticalab/voegwoord.html?tab=uitleg', tekst: 'Voegwoord', waarom: 'Daar leer je de woorden die twee zinnen aan elkaar plakken.' }],
    snap: P('Zie een hoofdzin als een auto: hij rijdt zelf. Een bijzin is een aanhanger: die kan niet alleen rijden. <i>Ik neem een jas mee | omdat het waait.</i>', 'Zeg de tweede helft los: <i>Omdat het waait.</i> Dat klinkt niet af. Je wacht op meer. Dus een bijzin.')
      + anim('nl-sz-trein', 'De hoofdzin kan alleen rijden, de bijzin niet.', [
        ['Een hoofdzin rijdt zelf.', { ...Z(45, 'ik_neem_een_jas_mee*3'), a: ['auto', 200, 182, { z: 1.4 }], ...vloer(184) }],
        ['Een bijzin hangt eraan.', { ...Z(45, 'ik_neem_een_jas_mee*3 omdat_het_waait*2', { m: 16 }), a: ['auto', 240, 182, { z: 1.4 }], b: ['doos', 160, 180, { z: 1.1 }], c: ['lijn', 185, 172, { dx: 24, dy: 0 }], ...vloer(184) }],
        ['Los komt hij niet vooruit: Omdat het waait … en toen?', { ...Z(45, 'omdat_het_waait*2 …*g'), b: ['doos', 120, 180, { z: 1.1 }], v: ['vraag', 190, 175], ...vloer(184) }]
      ])
  },
  'vb-want': {
    snap: P('<i>Want</i> en <i>omdat</i> betekenen hetzelfde. Kijk waar het werkwoord staat. <i>Ik ga slapen, want ik <b>ben</b> moe.</i> <i>Ik ga slapen omdat ik moe <b>ben</b>.</i>', 'Bij <i>omdat</i> wordt het werkwoord naar achteren geduwd. Dat is het teken van een bijzin. Bij <i>want</i> blijft het op zijn plek: een hoofdzin.')
      + anim('nl-sz-want', 'Na want staat ben vooraan, na omdat springt ben naar achteren.', [
        ['Want ik ben moe. Ben staat op de gewone plek.', { ...Z(45, 'v:want*3 ik ben*2 moe'), p: ['pop', 130, 182], b: ['bed', 230, 182, { z: 1.3 }] }],
        ['Maak er omdat van.', { ...Z(45, 'v:omdat*4 ik ben*2 moe'), p: ['pop', 130, 182], b: ['bed', 230, 182, { z: 1.3 }] }],
        ['Ben springt naar achteren: een bijzin.', { ...Z(45, 'v:omdat*4 ik moe ben*2'), p: ['pop', 180, 182], b: ['bed', 230, 182, { z: 1.3 }] }]
      ])
  },
  ...geen({ 'vb-omdat': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-die': 'Het terugwijzen wordt uitgelegd bij Betrekkelijk voornaamwoord.', 'vb-als': 'Een bijzin mag ook vooraan staan; dat staat er al.', 'zo-doe-je-het': 'De stappen zijn vragen; in beeld staan ze bij de uitleg en bij want.' }),
  vervolg: [{ naar: 'pv-samengestelde-zin.html?tab=uitleg', tekst: 'Persoonsvorm in een samengestelde zin', waarom: 'Daar vind je elke persoonsvorm in zo’n zin.' }, { naar: 'leestekens.html?tab=uitleg', tekst: 'Komma, dubbele punt en aanhalingstekens', waarom: 'Daar leer je waar de komma komt.' }, { naar: 'zinsdeelzinnen.html?tab=uitleg', tekst: 'Zinsdeelzinnen', waarom: 'Daar leer je bijzinnen die een heel zinsdeel zijn.' }]
}
