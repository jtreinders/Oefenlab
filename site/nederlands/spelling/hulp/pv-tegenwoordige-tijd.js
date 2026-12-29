/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, tijdlijn } from '../../../gedeeld/taalbeeld.js';

export default {
  'vb-vindt': { voorkennis: [{ naar: '../grammaticalab/persoonsvorm.html?tab=uitleg', tekst: 'Persoonsvorm', waarom: 'Daar leer je hoe je de persoonsvorm vindt.' }],
    snap: P('Je hoort bij <i>hij wordt</i> maar één t. Toch staat er <b>dt</b>. Gebruik je oor hier niet. Vervang het werkwoord door <i>lopen</i>: hij loop<b>t</b>.', 'Hoor je bij <i>lopen</i> een t? Dan krijgt <i>word</i> hem ook: word + t = <i>wordt</i>. De d was er al.')
      + anim('nl-pt-lopen', 'Hij loopt heeft een t, dus hij wordt ook.', [
        ['Hij word… Komt er een t bij?', { ...Z(45, 'hij word*3 +…*g ziek'), p: ['pop', 100, 182], b: ['bed', 260, 182, { z: 1.3 }] }],
        ['Vul lopen in: hij loopt. Je hoort een t.', { ...Z(45, 'hij word:loop*5 +…:t*2'), p: ['pop', 160, 182], g: ['geluid', 200, 170] }],
        ['Dan ook bij word: hij wordt ziek. D én t.', { ...Z(45, 'hij word*3 +…:t*2 ziek'), p: ['pop', 210, 182], b: ['bed', 260, 182, { z: 1.3 }] }]
      ])
  },
  'vb-word': {
    snap: P('<i>Jij</i> is een buitenbeentje. Staat het voor het werkwoord, dan hoort er een t bij: <i>jij rijd<b>t</b></i>. Springt het erachter, dan valt de t weg: <i>rijd jij?</i>', 'Ook hier helpt <i>lopen</i>: <i>jij loopt</i>, <i>loop jij?</i> Je zegt nooit <i>loopt jij</i>.')
      + anim('nl-pt-jij', 'Jij rijdt heeft een t. Springt jij naar achteren, dan valt de t weg.', [
        ['Jij rijdt hard. Jij staat ervoor: met een t.', { ...Z(45, 'jij*2 rijd*3 +t*4 hard'), a: ['fiets', 120, 182, { z: 1.4 }] }],
        ['Jij springt naar achteren.', { ...Z(45, 'rijd*3 +t*4 jij*2 hard'), a: ['fiets', 180, 182, { z: 1.4 }] }],
        ['De t valt weg: Rijd jij hard?', { ...Z(45, 'rijd*3 jij*2 hard +?*t'), a: ['fiets', 250, 182, { z: 1.4 }] }]
      ])
  },
  ...geen({ wat: 'De regels staan kort in de tabel; de lastige hebben hulp bij het voorbeeld.', 'vb-fiets': 'Bij ik schrijf je altijd de ik-vorm.', 'vb-fietst': 'De gewone regel: ik-vorm + t.', 'vb-wordt': 'Zelfde punt als bij het voorbeeld ervoor, waar de hulp staat.', 'vb-vinden': 'Meervoud is altijd het hele werkwoord.', boom: 'De beslisboom is zelf al hulp in kleine stappen.' }),
  'zo-doe-je-het': {
    snap: P('De persoonsvorm vind je met een tijdmachine. Reis naar <b>gisteren</b>. <i>Vandaag bakt Lisa een brood. Gisteren <b>bakte</b> Lisa een brood.</i>', 'Eén woord veranderde: <i>bakt</i>. Dat is de persoonsvorm. Alle andere woorden bleven hetzelfde.')
      + anim('nl-pt-tijd', 'Van vandaag naar gisteren verandert alleen bakt.', [
        ['Vandaag bakt Lisa een brood.', { ...Z(40, 'vandaag pv:bakt Lisa een_brood'), ...tijdlijn(160, 270), p: ['pop', 270, 150, { k: 6 }], b: ['brood', 305, 150, { z: .7 }] }],
        ['Reis naar gisteren. Welk woord verandert?', { ...Z(40, 'vandaag:gisteren pv:…*g Lisa een_brood'), ...tijdlijn(160, 270), p: ['pop', 130, 150, { k: 6 }], b: ['brood', 165, 150, { z: .7 }] }],
        ['Bakt werd bakte. Dat is de persoonsvorm.', { ...Z(40, 'vandaag:gisteren pv:bakte*2 Lisa een_brood'), ...tijdlijn(160, 270), p: ['pop', 130, 150, { k: 6 }], b: ['brood', 165, 150, { z: .7 }] }]
      ])
  },
  vervolg: [{ naar: 'onregelmatige-werkwoorden.html?tab=uitleg', tekst: 'Onregelmatige werkwoorden', waarom: 'Daar leer je werkwoorden die anders gaan, zoals kunnen.' }, { naar: 'verleden-tijd-zwak.html?tab=uitleg', tekst: 'Verleden tijd: zwakke werkwoorden', waarom: 'Daar kies je tussen -de en -te.' }]
}
