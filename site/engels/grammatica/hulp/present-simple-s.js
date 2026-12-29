/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('en');

export default {
  wat: {
    snap: P(`Denk aan een rugzak met een ${e('s')}. Praat je over één ander, dan krijgt het werkwoord die rugzak om: ${e('she sings')}.`, `Praat je over jezelf, tegen iemand of over een groep, dan is de rugzak niet nodig: ${e('I sing, you sing, they sing')}.`)
      + anim('en-s-rugzak', 'Bij she krijgt het werkwoord een s, bij I en they niet.', [
        ['Ik over mezelf: I sing. Geen s.', { ...Z(50, 'o:I sing'), a: ['pop', 180, 180, { k: 3, wijst: 0 }] }],
        ['Over één ander: she sings. De s komt erbij.', { ...Z(50, 'o:she*1 sing +s*2'), a: ['pop', 100, 180, { k: 3, wijst: 1 }], b: ['pop', 235, 180, { k: 6 }] }],
        ['Over een groep: they sing. De s gaat weer weg.', { ...Z(50, 'o:they sing'), a: ['pop', 100, 180, { k: 3, wijst: 1 }], b: ['pop', 205, 180, { k: 6 }], c: ['pop', 240, 180, { k: 4 }], d: ['pop', 275, 180, { k: 2 }] }]
      ]),
    voorkennis: [{ naar: 'voornaamwoorden.html?tab=uitleg', tekst: 'Voornaamwoorden: I, me, my …', waarom: 'Daar leer je he, she en it.' }]
  },
  'vb-watches': {
    snap: P(`Probeer het maar te zeggen: <i>brushs</i>. De sj-klank en de s plakken aan elkaar. Je tong kan het niet.`, `Daarom komt er een ${e('e')} tussen. Die geeft je mond even lucht: ${e('brushes')}. Dat doe je na elke sis-klank, zoals ch, sh, x en s.`)
      + anim('en-s-lucht', 'Tussen brush en s schuift een e.', [
        ['brush + s: twee sis-klanken achter elkaar. Dat plakt.', { ...Z(60, 'brush +s*2'), m: ['mond', 180, 165, { z: 1.7 }] }],
        ['Een e schuift ertussen. Je mond gaat even open.', { ...Z(60, 'brush +e*1 +s*2'), m: ['mond', 180, 165, { z: 1.7, open: 1 }] }],
        ['Nu kun je het goed zeggen: she brushes.', { ...Z(60, 'she brush +e*1 +s*2'), m: ['mond', 180, 165, { z: 1.7, open: .4 }], g: ['geluid', 235, 170] }]
      ])
  },
  'vb-studies': {
    snap: P(`Kijk naar de letter vóór de y. Is dat een medeklinker, zoals de r in ${e('carry')}? Dan ruilt de y van plaats met ${e('ie')} en komt de s erachter: ${e('carries')}.`, `Staat er een klinker voor, zoals de a in ${e('say')}? Dan gebeurt er niets: ${e('says')}.`)
      + anim('en-s-y', 'De y van carry wordt ie. De y van say blijft staan.', [
        ['carry: vóór de y staat een r, een medeklinker.', { ...Z(60, 'car +r*3 +y*2'), t: ['tas', 180, 172, { z: 1.4 }] }],
        ['De y gaat eruit. Er komt ie voor in de plaats.', { ...Z(60, 'car +r*3 +ie*1'), 'w.y': ['woord', 300, 130, { t: 'y', k: 2, b: 28, m: 17 }], t: ['tas', 180, 172, { z: 1.4 }] }],
        ['Nu de s erachter: he carries.', { ...Z(60, 'he car +r*3 +ie*1 +s*2'), t: ['tas', 180, 172, { z: 1.4 }] }],
        ['say: vóór de y staat een a, een klinker. De y blijft: he says.', { ...Z(60, 'he sa:s +a*3 +y*2 +s*2'), p: ['pop', 150, 182], b: ['ballon', 168, 148, { t: 'hi!' }] }]
      ])
  },
  ...geen({ 'vb-play': 'Bij I verandert er niets.', 'vb-plays': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-has': 'Eén vorm om te onthouden: has.', 'zo-doe-je-het': 'Het stappenplan is al klein; de spelling wordt uitgelegd bij watches en studies.' }),
  vervolg: [{ naar: 'present-simple-vragen.html?tab=uitleg', tekst: 'Present simple: do en does', waarom: 'Daar zie je waar de s blijft als je een vraag maakt.' }]
}
