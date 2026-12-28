/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('de');
export default {
  wat: {
    snap: P(`Je kunt dit al. In het Nederlands zeg je bij 34 ook eerst de vier: <i>vier-en-dertig</i>. Het Duits doet precies hetzelfde: ${e('vier-und-dreißig')}.`, `Schrijf het getal dus van achter naar voren op, en plak ${e('und')} ertussen. Bij een heel lang woord hak je het in stukjes.`)
      + anim('de-gt-omdraaien', 'De cijfers 5 en 8 wisselen van plaats en worden achtundfünfzig.', [
        ['58: eerst zie je de vijf, dan de acht.', { ...Z(60, 'v:5*2 a:8*3', { m: 24 }) }],
        ['Je zegt eerst de acht. De cijfers wisselen van plek.', { ...Z(60, 'a:8*3 v:5*2', { m: 24 }) }],
        ['Und ertussen, en aan elkaar: achtundfünfzig.', { ...Z(60, 'a:acht*3 +und*5 +v:fünfzig*2', { m: 24 }) }]
      ], { hoog: 120 })
  },
  'vb-tien': {
    meer: P(`De tientallen eindigen op ${e('-zig')}. Alleen 30 doet niet mee: ${e('dreißig')}, met ß. Dat komt door de lange klank voor de s: na een lange klank of een tweeklank (ei) schrijft het Duits ß.`, `Bij 60 en 70 valt er iets weg, omdat het anders niet lekker praat: ${e('sechzig')} zonder s, ${e('siebzig')} zonder ${e('-en')}.`)
      + anim('de-gt-weg', 'Bij sechzig valt de s weg, bij siebzig valt en weg.', [
        ['sechs + zig, sieben + zig.', { ...Z(50, 'sech +s*6 +zig*2'), ...Z(110, 'sieb +en*6 +z2:zig*2') }],
        ['Probeer het snel te zeggen: je tong struikelt.', { ...Z(50, 'sech +s*6 +zig*2'), ...Z(110, 'sieb +en*6 +z2:zig*2'), m: ['mond', 320, 95, { open: 1 }] }],
        ['De stukjes vallen weg: sechzig en siebzig.', { ...Z(50, 'sech +zig*2'), ...Z(110, 'sieb +z2:zig*2'), m: ['mond', 320, 95] }]
      ], { hoog: 150 })
  },
  ...geen({ 'vb-honderd': 'Van links naar rechts lezen staat bij Zo doe je het.', 'vb-der': 'De onregelmatige rangtelwoorden staan in de tabel.', 'vb-am': 'De -n na am staat in de hulp bij Zo doe je het.' }),
  'zo-doe-je-het': {
    snap: P(`Kijk bij een datum naar het woordje ervoor. ${e('Der')} wijst de dag aan: ${e('der sechste Juni')}. ${e('Am')} zegt <b>wanneer</b>: ${e('am sechsten Juni')}. Dan plakt er een ${e('-n')} achter.`, `${e('Am')} is ${e('an dem')}. Dat is de derde naamval, en daarin eindigt zo'n woord op ${e('-en')}.`)
      + anim('de-gt-am', 'Na der staat sechste, na am staat sechsten.', [
        ['De kalender wijst de dag aan: der sechste Juni.', { ...Z(45, 'l:der*3 sechste Juni'), z: ['zon', 180, 180] }],
        ['Wanneer is het feest? Dan komt am ervoor.', { ...Z(45, 'l:am*4 sechste Juni'), z: ['taart', 180, 180, { z: 1.3 }] }],
        ['Er plakt een -n achter: am sechsten Juni.', { ...Z(45, 'l:am*4 sechste +n*4 Juni'), z: ['taart', 180, 180, { z: 1.3 }] }]
      ])
  },
  vervolg: [{ naar: 'kloktijden.html?tab=uitleg', tekst: 'Hoe laat is het?', waarom: 'Daar gebruik je de getallen om de tijd te zeggen.' }]
}
