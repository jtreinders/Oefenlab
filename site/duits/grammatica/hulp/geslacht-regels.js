/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('de');

export default {
  wat: {
    snap: P(`Zie het eind van het woord als een staart. Aan de staart herken je het dier. Zie je de staart ${e('-ung')}? Dan is het altijd een ${e('die')}-woord, ook als je het woord nog nooit zag.`, `Probeer het met een woord dat je niet kent: ${e('Verschmutzung')} (vervuiling). Je weet nu al dat het ${e('die')} is.`)
      + anim('de-ge-staart', 'Drie woorden met de staart ung krijgen alle drie die.', [
        ['Kijk naar de staart van het woord.', { ...Z(45, 'l:…*g heiz:Heiz +ung*2'), k: ['kat', 180, 180, { z: 1.3 }] }],
        ['-ung is altijd die: die Heizung (de verwarming).', { ...Z(45, 'l:die*6 heiz:Heiz +ung*2'), k: ['kat', 180, 180, { z: 1.3 }] }],
        ['Ander woord, zelfde staart: weer die.', { ...Z(45, 'l:die*6 heiz:Verschmutz +ung*2'), k: ['kat', 180, 180, { z: 1.3 }] }]
      ]),
    voorkennis: [{ naar: 'lidwoorden.html?tab=uitleg', tekst: 'Lidwoorden: der, die, das, ein, eine', waarom: 'Daar leer je der, die en das.' }]
  },
  'vb-chen': {
    snap: P(`Een meisje is toch vrouwelijk? In het echt wel, maar het woord luistert naar zijn staart. ${e('-chen')} maakt iets klein, en alles wat klein gemaakt is, wordt ${e('das')}.`, `Het Nederlands doet hetzelfde: <i>de hond</i>, maar <i>het hondje</i>. En ook <i>het meisje</i>.`)
      + anim('de-ge-chen', 'De hond wordt een hondje en krijgt das.', [
        ['der Hund: een grote hond.', { ...Z(45, 'l:der*3 h:H +u:u +nd'), h: ['hond', 180, 180, { z: 1.8 }] }],
        ['Je maakt hem klein: er komt -chen achter.', { ...Z(45, 'l:…*g h:H +u:ü +nd +chen*2'), h: ['hond', 180, 180, { z: .8 }] }],
        ['Klein gemaakt is altijd das: das Hündchen.', { ...Z(45, 'l:das*4 h:H +u:ü +nd +chen*2'), h: ['hond', 180, 180, { z: .8 }] }]
      ])
  },
  ...geen({ 'vb-ung': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-tag': 'Een rijtje om te leren; het staat in de tabel.', 'vb-samen': 'Woorden uit twee delen staan bij Zo doe je het.' }),
  'zo-doe-je-het': {
    snap: P(`Een Duits woord kan heel lang zijn. Kijk dan alleen naar de laatste wagon. De voorste wagons zeggen er iets over, maar de laatste zegt <b>wat</b> het is.`, `${e('Die Schokolade')} + ${e('das Eis')}: het is ijs, dus ${e('das Schokoladeneis')}. In het Nederlands is dat ook zo: <i>de appel</i> + <i>het sap</i> = <i>het appelsap</i>.`)
      + anim('de-ge-wagon', 'Kartoffel en Salat worden samen der Kartoffelsalat.', [
        ['die Kartoffel en der Salat.', { ...Z(45, 'a:die*6 b:Kartoffel c:der*3 d:Salat'), k: ['trein', 180, 180, { z: 1.3 }] }],
        ['Haak ze aan elkaar.', { ...Z(45, 'b:Kartoffel +d:salat*2'), k: ['trein', 180, 180, { z: 1.3 }] }],
        ['Het laatste deel beslist: der Kartoffelsalat.', { ...Z(45, 'c:der*3 b:Kartoffel +d:salat*2'), k: ['trein', 180, 180, { z: 1.3 }] }]
      ])
  },
  vervolg: [{ naar: 'nominativ-akkusativ.html?tab=uitleg', tekst: 'Nominativ en Akkusativ', waarom: 'Je hebt het geslacht nodig om daar het lidwoord te kiezen.' }]
}
