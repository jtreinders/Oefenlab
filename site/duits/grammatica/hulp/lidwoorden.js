/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('de');

export default {
  wat: {
    snap: P(`In het Nederlands heb je twee bakken voor woorden: <i>de</i> en <i>het</i>. Het Duits heeft er drie: ${e('der, die, das')}. Elk woord zit vast in één bak.`, `Je kunt niet beredeneren waarom een lepel mannelijk is (${e('der Löffel')}) en een vork vrouwelijk (${e('die Gabel')}). Leer het lidwoord dus samen met het woord, als één blokje.`)
      + anim('de-lw-bakken', 'Drie bakken: der, die en das. Drie woorden vallen elk in hun eigen bak.', [
        ['Drie bakken: der, die en das.', { a: ['mand', 60, 170, { z: 1.7, l: 'der' }], b: ['mand', 180, 170, { z: 1.7, l: 'die' }], c: ['mand', 300, 170, { z: 1.7, l: 'das' }], ...Z(30, 'Baum Blume Haus') }],
        ['Baum hoort bij der. Dat is afgesproken.', { a: ['mand', 60, 170, { z: 1.7, l: 'der' }], b: ['mand', 180, 170, { z: 1.7, l: 'die' }], c: ['mand', 300, 170, { z: 1.7, l: 'das' }], ...Z(30, 'Blume Haus'), ...Z(75, 'Baum*3', { x: 60 }), i: ['boom', 60, 140, { z: .9 }] }],
        ['Blume hoort bij die, Haus hoort bij das.', { a: ['mand', 60, 170, { z: 1.7, l: 'der' }], b: ['mand', 180, 170, { z: 1.7, l: 'die' }], c: ['mand', 300, 170, { z: 1.7, l: 'das' }], ...Z(75, 'Baum*3', { x: 60 }), i: ['boom', 60, 140, { z: .9 }], ...Z(75, 'Blume*6', { x: 180 }), j: ['bloem', 180, 140, { z: .9 }], ...Z(75, 'Haus*4', { x: 300 }), k: ['huis', 300, 140, { z: .9 }] }]
      ])
  },
  'vb-die-2': {
    snap: P('Zijn er meer dan één? Dan gaan alle drie de bakken leeg in één grote bak. In het meervoud is het altijd <i lang="de">die</i>.', `${e('der Baum')} wordt ${e('die Bäume')}, ${e('das Haus')} wordt ${e('die Häuser')}. Zo werkt het Nederlands ook: <i>het huis</i>, maar <i>de huizen</i>.`)
      + anim('de-lw-meervoud', 'Der Baum en das Haus worden in het meervoud allebei die.', [
        ['Eén boom, één huis: der en das.', { ...Z(45, 'der*3 Baum', { x: 95 }), ...Z(45, 'das*4 Haus', { x: 265 }), a: ['boom', 95, 175], b: ['huis', 265, 175] }],
        ['Er komen er meer bij.', { ...Z(45, 'der*3 Bäume', { x: 95 }), ...Z(45, 'das*4 Häuser', { x: 265 }), a: ['boom', 75, 175], a2: ['boom', 115, 175], b: ['huis', 240, 175], b2: ['huis', 290, 175] }],
        ['Meervoud: overal die.', { ...Z(45, 'der:die*6 Bäume', { x: 95 }), ...Z(45, 'das:die*6 Häuser', { x: 265 }), a: ['boom', 75, 175], a2: ['boom', 115, 175], b: ['huis', 240, 175], b2: ['huis', 290, 175] }]
      ])
  },
  ...geen({ 'vb-der': 'De regel staat er al; het beeld van de bakken staat bij de uitleg.', 'vb-die': 'De regel staat er al; het beeld van de bakken staat bij de uitleg.', 'vb-das': 'De regel staat er al; het beeld van de bakken staat bij de uitleg.' }),
  'zo-doe-je-het': {
    meer: P('Soms verraadt het einde van het woord het geslacht. Dan hoef je niet te gokken.', `Op ${e('-ung, -heit')} en ${e('-keit')}: altijd ${e('die')}, zoals ${e('die Zeitung')}. Op ${e('-chen')}: altijd ${e('das')}. Daarom is het ${e('das Mädchen')}, ook al is een meisje een vrouw. Het staartje wint.`)
      + anim('de-lw-staart', 'De uitgang van een woord trekt het lidwoord aan: ung hoort bij die, chen bij das.', [
        ['Kijk naar het staartje: -ung.', { ...Z(50, '…*g Zeit +ung*2'), m: ['magneet', 180, 175, { z: 1.3 }] }],
        ['-ung trekt altijd die aan: die Zeitung (de krant).', { ...Z(50, '…:die*6 Zeit +ung*2'), m: ['magneet', 180, 175, { z: 1.3 }] }],
        ['-chen trekt altijd das aan: das Kätzchen (het katje).', { ...Z(50, '…:das*4 Zeit:Kätz +ung:chen*2'), m: ['magneet', 110, 175, { z: 1.3 }], k: ['kat', 230, 175, { z: .8 }] }]
      ])
  },
  vervolg: [
    { naar: 'nominativ-akkusativ.html?tab=uitleg', tekst: 'Nominativ en Akkusativ', waarom: 'Daar zie je wanneer der verandert in den.' },
    { naar: 'geslacht-regels.html?tab=uitleg', tekst: 'Der, die of das: de regels', waarom: 'Daar leer je trucs om der, die of das te kiezen.' }
  ]
}
