/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('de');

export default {
  wat: {
    snap: P(`Je kent de Genitiv ook uit het Nederlands: <i>de dag <b>des</b> oordeels</i>, <i>’s morgens</i> en <i>vaders auto</i>. Dat zijn resten van dezelfde naamval. In het Duits leeft hij nog.`, `Het woordje <i>van</i> zit er al in. Zet dus geen ${e('von')} voor ${e('des Vaters')}.`)
      + anim('de-ge2-van', 'Het woord van verdwijnt: des Vaters.', [
        ['Nederlands: de auto van de vader.', { ...Z(45, 'das:de auto:auto van*6 lw:de vader:vader'), a: ['auto', 120, 182, { z: 1.3 }], p: ['pop', 240, 182, { z: 1.1 }] }],
        ['In het Duits heb je van niet nodig.', { ...Z(45, 'das:das auto:Auto van:…*g lw:der vader:Vater'), a: ['auto', 120, 182, { z: 1.3 }], p: ['pop', 240, 182, { z: 1.1 }] }],
        ['De naamval zegt het: des Vaters.', { ...Z(45, 'das:das auto:Auto lw:des*2 vader:Vater +s*2'), a: ['auto', 120, 182, { z: 1.3 }], p: ['pop', 240, 182, { z: 1.1 }] }]
      ])
  },
  'vb-des': {
    snap: P(`Bij mannelijk en onzijdig zie je de s twee keer: één keer in ${e('des')} en één keer achter het woord. Denk aan twee boekensteunen met een s erop.`, `Vergeet de tweede s niet. Bij korte woorden komt er vaak een e voor, omdat dat makkelijker praat: ${e('des Kindes')}.`)
      + anim('de-ge2-steunen', 'De s staat aan twee kanten: des Lehrers.', [
        ['Mannelijk: der Lehrer.', { ...Z(50, 'de +k:r Lehrer:Lehrer'), p: ['pop', 180, 182, { z: 1.2 }] }],
        ['Van de leraar: de eerste s.', { ...Z(50, 'de +k:s*2 Lehrer:Lehrer'), p: ['pop', 180, 182, { z: 1.2 }] }],
        ['En de tweede s: des Lehrers.', { ...Z(50, 'de +k:s*2 Lehrer:Lehrer +s2:s*2'), p: ['pop', 180, 182, { z: 1.2 }], b: ['boek', 250, 182] }]
      ])
  },
  'vb-der': {
    snap: P(`Schrik niet van ${e('der')} bij een vrouwelijk woord. In de Genitiv is ${e('die')} veranderd in ${e('der')}, net als in de Dativ. Het woord erachter blijft kaal.`, `De regel is dus simpel: bij ${e('des')} hoort een s achter het woord, bij ${e('der')} niet.`)
      + anim('de-ge2-kaal', 'Bij der blijft het woord kaal.', [
        ['die Lehrerin: vrouwelijk.', { ...Z(50, 'lw:die*6 Lehrerin:Lehrerin'), t: ['tas', 215, 182], p: ['pop', 160, 182, { z: 1.2, k: 6 }] }],
        ['Van de lerares: der Lehrerin.', { ...Z(50, 'lw:der*6 Lehrerin:Lehrerin'), t: ['tas', 215, 182], p: ['pop', 160, 182, { z: 1.2, k: 6 }] }],
        ['Geen s erachter. Klaar.', { ...Z(50, 'lw:der*6 Lehrerin:Lehrerin'), t: ['tas', 215, 182], p: ['pop', 160, 182, { z: 1.2, k: 6 }], v: ['vink', 270, 182] }]
      ])
  },
  'vb-naam': {
    snap: P(`Een naam werkt andersom. Die staat vooraan, net als in <i>Lisa’s fiets</i>. Het verschil is de apostrof: het Duits schrijft hem niet. De s zit vast aan de naam: ${e('Lisas')}.`, `Alleen als de naam al op een s-klank eindigt, komt er een apostrof en geen extra s: ${e('Max’ Rad')}.`)
      + anim('de-ge2-apostrof', 'De apostrof verdwijnt: Majas.', [
        ['Nederlands: Maja’s fiets.', { ...Z(50, 'Maja:Maja +k:’*6 +s*2 fiets'), f: ['fiets', 180, 182, { z: 1.3 }] }],
        ['Duits: de apostrof gaat weg.', { ...Z(50, 'Maja:Maja +s*2 fiets:Rad'), f: ['fiets', 180, 182, { z: 1.3 }] }]
      ])
  },
  'zo-doe-je-het': {
    snap: P(`Begin met het ding en vraag dan: van wie? Het antwoord komt erachter. Bij ${e('das Haus')} hoort de vraag <i>van wie?</i> en het antwoord ${e('des Onkels')}.`, `Kijk daarna pas naar het geslacht van de eigenaar. Het geslacht van het ding doet niet mee.`)
      + anim('de-ge2-vraag', 'Eerst het ding, dan de eigenaar.', [
        ['Eerst het ding: das Haus.', { ...Z(50, 'das*3 Haus:Haus*3'), h: ['huis', 130, 182, { z: 1.4 }] }],
        ['Van wie? Van de oom, mannelijk.', { ...Z(50, 'das*3 Haus:Haus*3 …*g'), h: ['huis', 130, 182, { z: 1.4 }], v: ['vraag', 235, 182, { z: 1.2 }] }],
        ['Dus: des Onkels.', { ...Z(50, 'das*3 Haus:Haus*3 des*2 Onkel:Onkel*2 +s*2'), h: ['huis', 130, 182, { z: 1.4 }], v: ['pop', 235, 182, { z: 1.2 }] }]
      ]),
    voorkennis: [{ naar: 'geslacht-regels.html?tab=uitleg', tekst: 'Der, die of das: de regels', waarom: 'Je moet weten of de eigenaar mannelijk, vrouwelijk of onzijdig is.' }]
  },
  vervolg: [{ naar: 'naamval-kiezen.html?tab=uitleg', tekst: 'Welke naamval hoort hier?', waarom: 'Zet de vier naamvallen op een rij.' }]
};
