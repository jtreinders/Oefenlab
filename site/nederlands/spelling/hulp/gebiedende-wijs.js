/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen } from '../../../gedeeld/taalbeeld.js';

export default {
  wat: { voorkennis: [{ naar: '../grammaticalab/onderwerp.html?tab=uitleg', tekst: 'Onderwerp', waarom: 'Daar leer je wat het onderwerp is. In de gebiedende wijs ontbreekt dat.' }],
    snap: P('Vergelijk <i>Jij loopt door</i> met <i>Loop door!</i> In de opdracht is <i>jij</i> verdwenen. De <b>t</b> hoorde bij <i>jij</i>. Dus die gaat mee.', 'Wat overblijft is de kale ik-vorm: <i>loop</i>. Geen onderwerp, geen t.')
      + anim('nl-gw-loop', 'Jij verdwijnt en neemt de t mee.', [
        ['Jij loopt door. Een gewone zin.', { ...Z(45, 'jij*2 loop*3 +t*2 door'), p: ['pop', 80, 182] }],
        ['Jij gaat weg en neemt de t mee.', { ...Z(45, 'loop*3 door'), ...Z(95, 'jij*2 t*2'), p: ['pop', 80, 182] }],
        ['Loop door! Alleen de ik-vorm blijft over.', { ...Z(45, 'loop*3 door +!*t'), p: ['pop', 260, 182] }]
      ])
  },
  'vb-komt': {
    snap: P('Bij beleefd praten staat er wel iemand in de zin: <b>u</b>. <i>Loopt u maar door.</i> Is er een onderwerp, dan is er ook weer een t.', 'Vergelijk: <i>Loop maar door</i> (niemand genoemd, geen t). <i>Loopt u maar door</i> (u staat erbij, wel een t).')
      + anim('nl-gw-u', 'Met u erbij komt de t terug.', [
        ['Loop maar door. Geen onderwerp, geen t.', { ...Z(45, 'loop*3 maar_door'), p: ['pop', 90, 182, { wijst: 1 }], d: ['deur', 270, 182, { z: 1.6, open: 1 }] }],
        ['Er komt een u bij. Dat is beleefd.', { ...Z(45, 'loop*3 u*2 maar_door'), p: ['pop', 90, 182, { wijst: 1 }], q: ['pop', 180, 182, { k: 5 }], h: ['hoed', 180, 136, { z: .8 }], d: ['deur', 270, 182, { z: 1.6, open: 1 }] }],
        ['De u brengt een t mee: Loopt u maar door.', { ...Z(45, 'loop*3 +t*2 u*2 maar_door'), p: ['pop', 90, 182, { wijst: 1 }], q: ['pop', 225, 182, { k: 5 }], h: ['hoed', 225, 136, { z: .8 }], d: ['deur', 270, 182, { z: 1.6, open: 1 }] }]
      ])
  },
  ...geen({ 'vb-kom': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-word': 'Geen jij, dus geen t; dat staat in beeld bij de uitleg bovenaan.', 'vb-wees': 'Een eigen vorm om te onthouden; dat staat er al.', 'vb-houd': 'Geen jij, dus geen t; dat staat in beeld bij de uitleg bovenaan.', 'zo-doe-je-het': 'Korte stappen; de lastige punten staan bij de uitleg en bij komt.' }),
  vervolg: [{ naar: 'pv-tegenwoordige-tijd.html?tab=uitleg', tekst: 'Persoonsvorm: tegenwoordige tijd', waarom: 'Daar leer je de andere vormen van de tegenwoordige tijd.' }]
}
