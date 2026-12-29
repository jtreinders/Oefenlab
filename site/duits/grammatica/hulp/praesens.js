/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('de');

export default {
  wat: {
    snap: P(`Denk aan een locomotief met een losse wagon. De locomotief is de stam: ${e('lach-')}. Die verandert niet. Je wisselt alleen de wagon erachter.`, `${e('ich lache, du lachst, er lacht')}. Luister naar het rijtje: <i>e, st, t, en, t, en</i>.`)
      + anim('de-pr-wagon', 'De stam lach blijft staan. De uitgang wisselt mee met de persoon.', [
        ['Haal -en van lachen af. Over blijft de stam: lach-.', { ...Z(50, 'o:…*g lach*3 +u:en*2'), t: ['trein', 180, 178, { z: 1.4 }] }],
        ['Bij ich komt de wagon -e.', { ...Z(50, 'o:ich lach*3 +u:e*2'), p: ['pop', 180, 182, { arm: 1 }] }],
        ['Bij du komt de wagon -st.', { ...Z(50, 'o:du lach*3 +u:st*2'), q: ['pop', 110, 182, { wijst: 1, k: 4 }], p: ['pop', 230, 182, { arm: 1 }] }],
        ['Bij er of sie komt de wagon -t. De stam is hetzelfde gebleven.', { ...Z(50, 'o:sie lach*3 +u:t*2'), q: ['pop', 80, 182, { k: 4 }], r: ['pop', 120, 182, { k: 2 }], p: ['pop', 260, 182, { arm: 1 }] }]
      ]),
    voorkennis: [{ naar: 'sein-haben.html?tab=uitleg', tekst: 'sein en haben', waarom: 'Daar leer je ich, du, er en de andere personen.' }]
  },
  'vb-arbeitet': {
    snap: P(`Probeer het te zeggen: <i>er wartt</i>. Je hoort de tweede t niet. Hij plakt aan de eerste vast.`, `Een ${e('e')} ertussen geeft lucht: ${e('er wartet')}. Dat doe je als de stam op een t of d eindigt: ${e('sie redet, du findest')}.`)
      + anim('de-pr-lucht', 'Tussen wart en t schuift een e.', [
        ['wart + t: twee keer een t. Die hoor je niet los.', { ...Z(60, 'er war +t*3 +u:t*2'), m: ['mond', 180, 165, { z: 1.6 }] }],
        ['Een e schuift ertussen. Je mond gaat open.', { ...Z(60, 'er war +t*3 +e*1 +u:t*2'), m: ['mond', 180, 165, { z: 1.6, open: 1 }] }],
        ['Nu hoor je alles: er wartet (hij wacht).', { ...Z(60, 'er war +t*3 +e*1 +u:t*2'), k: ['klok', 180, 178, { u: 10, min: 20 }] }]
      ])
  },
  ...geen({ 'vb-spiele': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-wohnst': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-macht': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-tanzt': 'Waarom de s wegvalt, staat bij Zo doe je het.' }),
  'vb-angle': {
    snap: P(`Zeg snel achter elkaar: <i>ich klingele</i>. Je tong struikelt over al die e's. Daarom laat het Duits er een vallen: ${e('ich klingle')} (ik bel aan).`, `Bij de anderen blijft die e staan: ${e('du klingelst, wir klingeln')}. Bij ${e('wir')} komt er alleen een ${e('-n')} achter, geen ${e('-en')}.`)
      + anim('de-pr-klingel', 'Bij ich valt de e uit klingel weg.', [
        ['Haal alleen de -n van klingeln af.', { ...Z(50, 'o:…*g klinge +l +u:n*2'), d: ['deur', 180, 182, { z: 1.4 }] }],
        ['Bij ich komt er een -e achter. Twee keer een e: dat struikelt.', { ...Z(50, 'o:ich kling +e*6 +l +u:e*2'), d: ['deur', 220, 182, { z: 1.4 }], p: ['pop', 150, 182, { wijst: 1 }] }],
        ['De eerste e valt weg: ich klingle.', { ...Z(50, 'o:ich kling +l +u:e*2'), 'w.e': ['woord', 60, 125, { t: 'e', k: 6, b: 27, m: 17 }], d: ['deur', 220, 182, { z: 1.4 }], p: ['pop', 150, 182, { wijst: 1 }], g: ['geluid', 185, 150] }]
      ])
  },
  'zo-doe-je-het': {
    meer: P(`Eindigt de stam op een sis-klank, zoals s, ß of z? Dan slikt die sis de s van ${e('-st')} op. ${e('tanzen')} (dansen) wordt ${e('du tanzt')}, niet <i>du tanzst</i>.`, `Zo lijken ${e('du tanzt')} en ${e('er tanzt')} op elkaar. Aan het onderwerp zie je wie het doet.`)
      + anim('de-pr-sis', 'Na tanz valt de s van st weg.', [
        ['tanz + st: de z klinkt al als ts.', { ...Z(50, 'o:du tanz*3 +s*2 +t*1'), p: ['pop', 180, 182, { arm: 1, k: 6 }] }],
        ['De s is te veel en valt weg.', { ...Z(50, 'o:du tanz*3 +t*1'), 'w.s': ['woord', 300, 130, { t: 's', k: 2, b: 27, m: 17 }], p: ['pop', 180, 182, { arm: 1, k: 6 }] }],
        ['Bij er staat hetzelfde: er tanzt.', { ...Z(50, 'o:er tanz*3 +t*1'), p: ['pop', 180, 182, { arm: 1, k: 3 }] }]
      ])
  },
  vervolg: [{ naar: 'sterke-werkwoorden.html?tab=uitleg', tekst: 'Sterke werkwoorden', waarom: 'Dezelfde uitgangen, maar met een klinker die verandert.' }]
}
