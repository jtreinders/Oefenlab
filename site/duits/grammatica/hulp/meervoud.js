/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, T, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('de');

export default {
  wat: {
    snap: P('Het Nederlands heeft vooral twee uitgangen: <i>-en</i> en <i>-s</i>. Het Duits heeft er meer, en soms komen er puntjes op de klinker bij.', `Zie die puntjes als twee nieuwe hoofden die erbij komen: ${e('ein Baum')}, ${e('zwei Bäume')}. Zeg een nieuw woord altijd in tweeën: ${e('der Baum, die Bäume')}.`)
      + anim('de-mv-bomen', 'Eén Baum wordt twee Bäume, met puntjes en een e.', [
        ['Eén boom: der Baum.', { ...Z(45, 'l:der B +k:a*3 +um'), a: ['boom', 130, 180, { z: 1.2 }] }],
        ['Er komt een boom bij. Der wordt die.', { ...Z(45, 'l:die*1 B +k:a*3 +um'), a: ['boom', 130, 180, { z: 1.2 }], b: ['boom', 230, 180, { z: 1.2 }] }],
        ['Puntjes op de a en een e erachter: die Bäume.', { ...Z(45, 'l:die*1 B +k:ä*2 +um +e*2'), a: ['boom', 130, 180, { z: 1.2 }], b: ['boom', 230, 180, { z: 1.2 }] }]
      ]),
    voorkennis: [{ naar: 'lidwoorden.html?tab=uitleg', tekst: 'Lidwoorden: der, die, das, ein, eine', waarom: 'Daar leer je der, die en das.' }, { naar: 'hoofdletters-umlaut.html?tab=uitleg', tekst: 'Hoofdletters, umlaut en ß', waarom: 'Daar leer je wat een umlaut is.' }]
  },
  ...geen({ 'vb-hunde': 'Gewone vorm met een duidelijk voorbeeld.', 'vb-kinder': 'Gewone vorm met een duidelijk voorbeeld.', 'vb-schwestern': 'De regel voor vrouwelijke woorden staat bij Zo doe je het.' }),
  'zo-doe-je-het': {
    snap: P(`De handigste vuistregel: eindigt een woord op ${e('-e')}, dan komt er bijna altijd ${e('-n')} bij. ${e('die Blume – die Blumen')}, ${e('die Tasche – die Taschen')}.`, `Eindigt het op ${e('-chen')}? Dan verandert er niets aan het woord. Alleen het lidwoord zegt dan hoeveel het er zijn: ${e('das Kätzchen, die Kätzchen')}.`)
      + anim('de-mv-regel', 'Blume krijgt een n. Kätzchen verandert niet, alleen het lidwoord.', [
        ['die Blume: eindigt op een e.', { ...Z(45, 'die Blume'), a: ['bloem', 180, 178, { z: 1.2 }] }],
        ['Dan komt er een n bij: die Blumen.', { ...Z(45, 'die Blume +n*2'), a: ['bloem', 150, 178, { z: 1.2 }], b: ['bloem', 210, 178, { z: 1.2 }] }],
        ['das Kätzchen: eindigt op -chen.', { ...Z(45, 'die:das*4 Blume:Kätzchen'), k: ['kat', 150, 178, { z: .9 }] }],
        ['Alleen het lidwoord verandert: die Kätzchen.', { ...Z(45, 'die:die*1 Blume:Kätzchen'), k: ['kat', 150, 178, { z: .9 }], l: ['kat', 215, 178, { z: .9, k: 2 }] }]
      ]),
    meer: P(`Waar komen die puntjes vandaan? Vroeger schreven mensen een kleine e boven de letter: a met een e erop. In het oude handschrift leek die e op twee streepjes. Daar bleven twee puntjes van over.`, `Kan je toetsenbord geen ä maken? Dan mag je nog steeds ${e('ae')} schrijven: ${e('Baeume')}. In een internetadres zie je dat vaak.`)
      + anim('de-mv-umlaut', 'Een kleine e boven de a krimpt tot twee puntjes.', [
        ['Vroeger: een kleine e boven de a.', { a: T(180, 130, 'a', { m: 90 }), e: T(180, 66, 'e', { m: 26 }) }],
        ['In handschrift werd de e twee streepjes.', { a: T(180, 130, 'a', { m: 90 }), l1: ['lijn', 170, 52, { dx: 0, dy: 14, d: 4 }], l2: ['lijn', 190, 52, { dx: 0, dy: 14, d: 4 }] }],
        ['Nu zijn het twee puntjes: ä.', { a: T(180, 130, 'a', { m: 90 }), l1: ['lijn', 170, 62, { dx: 0, dy: 1, d: 10 }], l2: ['lijn', 190, 62, { dx: 0, dy: 1, d: 10 }] }]
      ], { hoog: 160 })
  },
  vervolg: [
    { naar: 'dativ.html?tab=uitleg', tekst: 'Dativ: dem, der, den', waarom: 'Daar krijgt het meervoud vaak nog een n erbij.' }
  ]
}
