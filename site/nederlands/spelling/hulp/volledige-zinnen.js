/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, vloer } from '../../../gedeeld/taalbeeld.js';

export default {
  wat: { voorkennis: [{ naar: '../grammaticalab/persoonsvorm.html?tab=uitleg', tekst: 'Persoonsvorm', waarom: 'Daar leer je hoe je de persoonsvorm vindt.' }],
    snap: P('Een zin is als een fiets. Je hebt twee wielen nodig: een <b>onderwerp</b> en een <b>persoonsvorm</b>. Mist er één, dan rijdt hij niet.', '<i>Naar het strand.</i> Wie? En wat doet die? Twee wielen kwijt. <i>Wij gaan naar het strand.</i> Nu kan hij rijden.')
      + anim('nl-vo-fiets', 'Pas met een onderwerp en een persoonsvorm rijdt de fiets.', [
        ['Naar het strand. Er ontbreken twee dingen.', { ...Z(45, 'o:…*g p:…*g naar_het_strand'), a: ['kader', 120, 165, { b: 36, h: 36, streep: 1 }], b: ['kader', 190, 165, { b: 36, h: 36, streep: 1 }], ...vloer(184) }],
        ['Wie? Wij. Het onderwerp.', { ...Z(45, 'o:wij*3 p:…*g naar_het_strand'), c: ['kring', 120, 165, { b: 36, h: 36 }], b: ['kader', 190, 165, { b: 36, h: 36, streep: 1 }], ...vloer(184) }],
        ['Wat doen we? Gaan. Nu rijdt de zin.', { ...Z(45, 'o:wij*3 p:gaan*2 naar_het_strand'), f: ['fiets', 260, 182, { z: 1.5 }], ...vloer(184) }]
      ])
  },
  ...geen({ 'vb-ik': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-niek': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-vitesse': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-ik-2': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'zo-doe-je-het': 'De stappen zijn klein; in beeld staan ze bij de uitleg.' }),
  vervolg: [{ naar: 'zinsopbouw.html?tab=uitleg', tekst: 'Zinsopbouw en zinslengte', waarom: 'Daar bouw je zinnen die prettig lezen.' }, { naar: 'hoofdletters-leestekens.html?tab=uitleg', tekst: 'Hoofdletters en leestekens', waarom: 'Daar leer je hoe je een zin begint en afsluit.' }]
}
