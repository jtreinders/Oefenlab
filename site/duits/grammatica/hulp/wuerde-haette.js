/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('de');

export default {
  wat: {
    snap: P(`Stel je een droomwolk voor. Alles in de wolk is niet echt: je zou het willen, je zou het kunnen. In die wolk zweven twee puntjes, en die zie je terug op het werkwoord.`, `Buiten de wolk is het echt gebeurd. Daar staan geen puntjes: ${e('hatte')} is had, ${e('hätte')} is zou hebben.`)
      + anim('de-wu-wolk', 'In de droomwolk krijgt hatte puntjes.', [
        ['Vorig jaar had ik een hond: hatte. Echt waar.', { ...Z(45, 'h +k:a*3 +tte'), p: ['pop', 120, 182], h: ['hond', 215, 182, { z: 1.2 }] }],
        ['Nu droom ik van een hond.', { ...Z(45, 'h +k:a*3 +tte'), p: ['pop', 120, 182], w: ['wolk', 225, 182, { z: 2.4 }], h: ['hond', 222, 158, { z: .9 }] }],
        ['In de droom staan puntjes: hätte.', { ...Z(45, 'h +k:ä*2 +tte'), p: ['pop', 120, 182, { arm: 1 }], w: ['wolk', 225, 182, { z: 2.4 }], h: ['hond', 222, 158, { z: .9 }] }]
      ])
  },
  'vb-haette': {
    snap: P(`Vergelijk drie klanten in een café. De eerste zegt: ${e('ich will')}. Dat klinkt bot. De tweede zegt: ${e('ich möchte')}. Dat is netjes. De derde zegt: ${e('ich hätte gern')}. Dat is het beleefdst.`, `${e('Ich hätte gern')} is een vast begin. Leer het als één blok en zet erachter wat je wilt hebben.`)
      + anim('de-wu-cafe', 'Van bot naar beleefd in een café.', [
        ['Ich will: dat klinkt bot.', { ...Z(45, 'ich will*6'), p: ['pop', 130, 182, { boos: 1 }], t: ['tafel', 215, 182, { z: 1.2 }] }],
        ['Ich möchte: netjes.', { ...Z(45, 'ich will:möchte*3'), p: ['pop', 130, 182], t: ['tafel', 215, 182, { z: 1.2 }] }],
        ['Ich hätte gern: heel beleefd. Alsjeblieft!', { ...Z(45, 'ich will:hätte*4 gern*4'), p: ['pop', 130, 182, { arm: 1 }], t: ['tafel', 215, 182, { z: 1.2 }], k: ['kop', 215, 150] }]
      ])
  },
  'vb-koennten': {
    snap: P(`Met puntjes maak je een vraag zachter. ${e('Können Sie')} is <i>kunt u</i>. ${e('Könnten Sie')} is <i>zou u kunnen</i>. De ander kan dan makkelijker nee zeggen.`, `Haal je de puntjes weg, dan vraag je naar vroeger: ${e('konnten Sie')} betekent <i>kon u</i>.`)
      + anim('de-wu-vraag', 'Könnten Sie is zachter dan können Sie.', [
        ['Kunt u? Een gewone vraag.', { ...Z(45, 'k +k:ö*3 +nn +en Sie:Sie ?*t'), p: ['pop', 140, 182], q: ['pop', 220, 182, { k: 6 }] }],
        ['Zou u kunnen? Er komt een t bij: zachter.', { ...Z(45, 'k +k:ö*3 +nn +t*4 +en Sie:Sie ?*t'), p: ['pop', 140, 182], q: ['pop', 220, 182, { k: 6 }], h: ['hart', 180, 130, { z: .7 }] }],
        ['Zonder puntjes gaat het over vroeger: kon u?', { ...Z(45, 'k +k:o*2 +nn +t +en Sie:Sie ?*t'), p: ['pop', 140, 182], q: ['pop', 220, 182, { k: 6 }], o: ['klok', 180, 135, { z: .7 }] }]
      ])
  },
  ...geen({ 'vb-wuerde': 'Dezelfde bouw als bij de modale werkwoorden: het hele werkwoord staat achteraan.' }),
  'zo-doe-je-het': {
    snap: P(`Heb je de verleden tijd? Dan ben je er bijna. Zet puntjes op de klinker: ${e('hatte')} wordt ${e('hätte')}, ${e('konnte')} wordt ${e('könnte')}, ${e('wurde')} wordt ${e('würde')}.`, `Alleen bij ${e('war')} komt er nog een e bij: ${e('wäre')}. Bij ${e('wollte')} en ${e('sollte')} komen er geen puntjes.`)
      + anim('de-wu-bouw', 'Verleden tijd plus puntjes geeft de wensvorm.', [
        ['Begin met de verleden tijd.', { ...Z(45, 'w +k:u*3 +rde'), ...Z(105, 'w2:w +k2:a*3 +r2:r') }],
        ['Zet er puntjes op.', { ...Z(45, 'w +k:ü*2 +rde'), ...Z(105, 'w2:w +k2:ä*2 +r2:r') }],
        ['Bij wäre komt er nog een e bij.', { ...Z(45, 'w +k:ü*2 +rde'), ...Z(105, 'w2:w +k2:ä*2 +r2:r +e2:e*4'), v: ['vink', 180, 182] }]
      ]),
    voorkennis: [{ naar: 'praeteritum-modaal.html?tab=uitleg', tekst: 'Verleden tijd: konnte, musste', waarom: 'De vorm met puntjes begint bij deze verleden tijd.' }]
  },
  vervolg: [
    { naar: 'persoonlijke-voornaamwoorden.html?tab=uitleg', tekst: 'Persoonlijke voornaamwoorden: ich, mich, mir …', waarom: 'In een beleefde vraag staat vaak mir of mich. Die oefen je daar.' }
  ]
};
