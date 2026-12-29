/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('de');

export default {
  wat: {
    snap: P(`Een modaal werkwoord duwt het andere werkwoord naar het einde van de zin. Het Nederlands doet dat ook: <i>ik wil morgen een taart bakken</i>.`, `${e('Ich will morgen einen Kuchen backen.')} Het modale werkwoord past zich aan. Het werkwoord achteraan blijft heel: ${e('backen')}.`)
      + anim('de-mo-duw', 'Will komt op plaats twee en duwt backen naar het einde. Daar wordt het backen.', [
        ['Een gewone zin: ich backe einen Kuchen.', { ...Z(50, 'ich back*3 +u:e*3 einen_Kuchen'), t: ['taart', 180, 178, { z: 1.4 }] }],
        ['Will wil op die plek staan. Backen springt naar het einde.', { ...Z(50, 'ich will*2 einen_Kuchen back*3 +u:en*3'), t: ['taart', 180, 178, { z: 1.4 }] }],
        ['Achteraan blijft het heel: backen. Ook bij du.', { ...Z(50, 'ich:du will:willst*2 einen_Kuchen back*3 +u:en*3'), t: ['taart', 180, 178, { z: 1.4 }] }]
      ]),
    voorkennis: [{ naar: 'praesens.html?tab=uitleg', tekst: 'Präsens: regelmatige werkwoorden', waarom: 'Daar leer je de gewone uitgangen. Hier wijken er een paar af.' }]
  },
  'vb-musst': {
    snap: P(`Let op het verschil tussen enkelvoud en meervoud. In het enkelvoud is de klinker anders: ${e('ich muss, du musst')}, maar ${e('wir müssen')}. De puntjes komen er pas bij als er meer mensen zijn.`, `Zo ook ${e('ich darf')} en ${e('wir dürfen')}, ${e('ich kann')} en ${e('wir können')}.`)
      + anim('de-mo-puntjes', 'Bij één persoon muss, bij meer personen müssen met puntjes.', [
        ['Eén persoon: ich muss. Geen puntjes.', { ...Z(50, 'o:ich m +k:u*3 +ss warten'), p: ['pop', 180, 182] }],
        ['Er komt iemand bij: wir.', { ...Z(50, 'o:wir m +k:u*3 +ss warten'), p: ['pop', 160, 182], q: ['pop', 205, 182, { k: 6 }] }],
        ['Nu komen de puntjes erop: wir müssen.', { ...Z(50, 'o:wir m +k:ü*1 +ss +en*2 warten'), p: ['pop', 160, 182], q: ['pop', 205, 182, { k: 6 }], k: ['klok', 290, 180] }]
      ])
  },
  ...geen({ 'vb-kann': 'De plaats van het tweede werkwoord staat bij de uitleg.', 'vb-durfen': 'Een vorm uit de tabel; de puntjes worden uitgelegd bij musst.', 'vb-sollt': 'Een vorm uit de tabel.', 'vb-weiss': 'Een vorm uit de tabel.' }),
  'vb-mochte': {
    snap: P(`${e('Mögen')} en ${e('möchte')} lijken op elkaar, maar ze zeggen iets anders. ${e('Ich mag Pizza')}: ik vind pizza lekker, altijd. ${e('Ich möchte eine Pizza')}: ik wil er nu graag een.`, `Sta je bij de bakker? Dan zeg je dus ${e('ich möchte')}. ${e('Ich will')} kan ook, maar dat klinkt als een klein kind dat stampvoet.`)
      + anim('de-mo-pizza', 'Mag: pizza lekker vinden. Möchte: nu een pizza willen hebben.', [
        ['Ich mag Pizza: pizza is lekker. Je hebt er nu geen nodig.', { ...Z(45, 'ich w:mag*3 Pizza'), p: ['pop', 120, 182], h: ['hart', 170, 165], z: ['pizza', 260, 180] }],
        ['Ich möchte eine Pizza: je wilt er nu een.', { ...Z(45, 'ich w:möchte*2 eine Pizza'), p: ['pop', 120, 182, { wijst: 1 }], z: ['pizza', 260, 180] }],
        ['Je krijgt hem.', { ...Z(45, 'ich w:möchte*2 eine Pizza'), p: ['pop', 120, 182, { arm: 1 }], z: ['pizza', 170, 180] }]
      ])
  },
  'zo-doe-je-het': {
    snap: P(`${e('Müssen')} en ${e('sollen')} betekenen allebei <i>moeten</i>. Vraag je af: van wie moet het?`, `Kun je echt niet anders? Dan ${e('müssen')}: ${e('Ich muss niesen')} (ik moet niezen). Wil iemand anders het van je? Dan ${e('sollen')}: ${e('Ich soll aufräumen')} (ik moet opruimen, van mijn moeder).`)
      + anim('de-mo-sollen', 'Niezen moet vanzelf. Opruimen moet van iemand anders.', [
        ['Je moet niezen. Dat houd je niet tegen: ich muss niesen.', { ...Z(35, 'ich muss*2 niesen'), p: ['pop', 180, 182, { arm: 1 }], b: ['ballon', 192, 138, { t: 'Hatschi!' }] }],
        ['Nu wil iemand anders iets van je.', { q: ['pop', 80, 182, { k: 6, wijst: 1 }], p: ['pop', 220, 182, { boos: 1 }], b: ['ballon', 92, 138, { t: 'Räum auf!' }], d: ['doos', 290, 182, { z: .9 }] }],
        ['Het moet van een ander: ich soll aufräumen.', { ...Z(35, 'ich soll*3 aufräumen'), q: ['pop', 80, 182, { k: 6, wijst: 1 }], p: ['pop', 220, 182, { boos: 1 }], b: ['ballon', 92, 138, { t: 'Räum auf!' }], d: ['doos', 290, 182, { z: .9 }] }]
      ]),
    meer: P(`Pas op met de ontkenning. ${e('Du musst nicht warten')} betekent: je <b>hoeft</b> niet te wachten. Het mag wel.`, `Is iets verboden? Dan gebruik je ${e('dürfen')}: ${e('Du darfst nicht warten')}, je mag niet wachten. Dit verschil bestaat in het Nederlands niet zo, dus het gaat vaak mis.`)
      + anim('de-mo-nicht', 'Muss nicht: de deur staat open. Darf nicht: er staat een hek.', [
        ['Du musst nicht: je hoeft niet. De deur staat gewoon open.', { ...Z(35, 'du k:musst*3 nicht warten'), p: ['pop', 100, 182], d: ['deur', 250, 182, { z: 1.6, open: 1 }] }],
        ['Er komt een hek voor.', { ...Z(35, 'du k:…*g nicht warten'), p: ['pop', 100, 182], d: ['deur', 250, 182, { z: 1.6 }], h: ['hek', 175, 182] }],
        ['Du darfst nicht: het is verboden.', { ...Z(35, 'du k:darfst*2 nicht warten'), p: ['pop', 100, 182, { boos: 1 }], d: ['deur', 250, 182, { z: 1.6 }], h: ['hek', 175, 182], x: ['kruis', 175, 138] }]
      ])
  },
  vervolg: [
    { naar: 'scheidbare-werkwoorden.html?tab=uitleg', tekst: 'Scheidbare werkwoorden', waarom: 'Na een modaal werkwoord blijven die aan elkaar.' },
    { naar: 'praeteritum-modaal.html?tab=uitleg', tekst: 'Verleden tijd: konnte, musste, wusste', waarom: 'Daar leer je de verleden tijd ervan.' }
  ]
}
