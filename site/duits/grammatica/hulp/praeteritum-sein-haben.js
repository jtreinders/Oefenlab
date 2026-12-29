/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, tijdlijn, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('de');

export default {
  wat: {
    snap: P(`De twee vormen lijken op het Nederlands: <i>was</i> wordt ${e('war')} en <i>had</i> wordt ${e('hatte')}. De s wordt een r, de d wordt tt.`, `Een Duitser zegt liever ${e('ich war müde')} dan ${e('ich bin müde gewesen')}. Allebei klopt, maar de eerste is lekker kort.`)
      + anim('de-pt-kort', 'Bin gewesen krimpt tot war.', [
        ['Nu: ich bin müde.', { ...Z(35, 'ich v:bin*3 müde'), ...tijdlijn(160, 260, { zonderLater: 1 }), p: ['pop', 260, 150] }],
        ['Gisteren, lang: ich bin müde gewesen.', { ...Z(35, 'ich v:bin*3 müde gewesen*3'), ...tijdlijn(160, 260, { zonderLater: 1 }), p: ['pop', 90, 150], m: ['maan', 130, 120] }],
        ['Gisteren, kort: ich war müde.', { ...Z(35, 'ich v:war*2 müde'), ...tijdlijn(160, 260, { zonderLater: 1 }), p: ['pop', 90, 150], m: ['maan', 130, 120] }]
      ]),
    voorkennis: [{ naar: 'sein-haben.html?tab=uitleg', tekst: 'sein en haben', waarom: 'Daar leer je de tegenwoordige tijd.' }]
  },
  ...geen({ 'vb-war': 'Een vorm uit de tabel.', 'vb-hattest': 'De uitgangen worden uitgelegd bij Zo doe je het.', 'vb-waren': 'De uitgangen worden uitgelegd bij Zo doe je het.' }),
  'zo-doe-je-het': {
    snap: P(`Leer alleen ${e('war')} en ${e('hatte')}. De uitgangen ken je al van de tegenwoordige tijd: ${e('du')} krijgt ${e('-st')}, ${e('wir')} krijgt ${e('-(e)n')}, ${e('ihr')} krijgt ${e('-t')}.`, `Alleen ${e('ich')} en ${e('er')} krijgen niets erbij. Die twee zijn dus gelijk.`)
      + anim('de-pt-uitgang', 'War blijft staan en krijgt per persoon een andere uitgang.', [
        ['ich war: niets erachter.', { ...Z(50, 'o:ich war*3'), p: ['pop', 180, 182] }],
        ['du warst: + st.', { ...Z(50, 'o:du war*3 +u:st*2'), p: ['pop', 110, 182, { wijst: 1 }], q: ['pop', 240, 182, { k: 6 }] }],
        ['ihr wart: + t.', { ...Z(50, 'o:ihr war*3 +u:t*2'), p: ['pop', 90, 182, { wijst: 1 }], q: ['pop', 240, 182, { k: 6 }], r: ['pop', 275, 182, { k: 4 }] }],
        ['sie waren: + en.', { ...Z(50, 'o:sie war*3 +u:en*2'), q: ['pop', 145, 182, { k: 6 }], r: ['pop', 180, 182, { k: 4 }], s: ['pop', 215, 182, { k: 2 }] }]
      ])
  },
  vervolg: [
    { naar: 'praeteritum-regelmatig.html?tab=uitleg', tekst: 'Verleden tijd: wohnte, arbeitete', waarom: 'Daar leer je de verleden tijd van gewone werkwoorden.' }
  ]
}
