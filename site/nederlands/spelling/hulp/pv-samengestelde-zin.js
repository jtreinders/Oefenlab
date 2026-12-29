/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen } from '../../../gedeeld/taalbeeld.js';

export default {
  'vb-vindt': { voorkennis: [{ naar: 'samengestelde-zin.html?tab=uitleg', tekst: 'Samengestelde zin', waarom: 'Daar leer je eerst hoe een samengestelde zin in elkaar zit.' }],
    snap: P('In een vraag valt de t weg: <i>Word jij rijk?</i> Dat komt doordat <i>jij</i> <b>achter</b> het werkwoord staat. In een bijzin staat <i>jij</i> altijd <b>ervoor</b>: <i>Ik hoop dat jij rijk wordt.</i>', 'Tussen <i>jij</i> en <i>wordt</i> kan van alles staan. Dat maakt niet uit. Jij staat ervoor, dus wel een t.')
      + anim('nl-ps-jij', 'In de vraag staat jij achter word. In de bijzin staat jij ervoor en komt er een t.', [
        ['Word jij rijk? Jij staat erachter: geen t.', { ...Z(45, 'word*3 jij*2 rijk +?*t'), p: ['pop', 150, 182], m: ['geld', 215, 180, { z: 1.2 }] }],
        ['Nu een bijzin: … dat jij rijk … Word springt naar achteren.', { ...Z(45, 'dat*5 jij*2 rijk word*3'), p: ['pop', 150, 182], m: ['geld', 215, 180, { z: 1.2 }] }],
        ['Jij staat nu ervoor. Dus met een t: wordt.', { ...Z(45, 'dat*5 jij*2 rijk word*3 +t*4'), p: ['pop', 150, 182, { arm: 1 }], m: ['geld', 215, 180, { z: 1.2 }] }]
      ])
  },
  ...geen({ wat: 'Dezelfde regels als bij een gewone zin; de lastige punten hebben hulp bij de voorbeelden.', 'vb-ben': 'Bij ik schrijf je altijd de ik-vorm.', 'vb-leest': 'Zelfde punt als bij het eerste voorbeeld, waar de hulp staat.', 'vb-wachtten': 'De dubbele t wordt uitgelegd bij Homofone werkwoordsvormen.', 'vb-regent': 'De gewone regel: het onderwerp is het.', boom: 'De beslisboom is zelf al hulp in kleine stappen.' }),
  'zo-doe-je-het': {
    snap: P('Een lange zin maakt je onzeker. Knip hem in tweeën. <i>Ik denk | dat Milan zijn sleutel zoekt.</i> Gooi de eerste helft weg.', 'Zet de tweede helft in de gewone volgorde: <i>Milan zoekt zijn sleutel.</i> Nu is het een makkelijke zin. Wie zoekt? Milan. Dus ik-vorm + t.')
      + anim('nl-ps-knip', 'De lange zin wordt doorgeknipt. De bijzin wordt een korte zin.', [
        ['Ik denk dat Milan zijn sleutel zoek…', { ...Z(45, 'ik_denk*5 dat Milan*2 zijn_sleutel zoek*3 +…*g'), a: ['sleutel', 180, 178, { z: 1.4 }] }],
        ['Knip. Weg met het eerste stuk.', { ...Z(45, 'Milan*2 zijn_sleutel zoek*3 +…*g'), s: ['schaar', 60, 100, { z: 1.3 }], a: ['sleutel', 180, 178, { z: 1.4 }] }],
        ['Gewone volgorde: Milan zoekt zijn sleutel. Met een t.', { ...Z(45, 'Milan*2 zoek*3 +…:t*4 zijn_sleutel'), a: ['sleutel', 230, 178, { z: 1.4 }], p: ['pop', 130, 182], l: ['loep', 170, 170] }]
      ])
  },
  vervolg: [{ naar: 'zinsdeelzinnen.html?tab=uitleg', tekst: 'Zinsdeelzinnen', waarom: 'Daar leer je bijzinnen die een heel zinsdeel zijn.' }]
}
